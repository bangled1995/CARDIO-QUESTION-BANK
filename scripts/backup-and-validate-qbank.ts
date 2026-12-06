import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { INITIAL_QUESTIONS } from '../src/data/questions';
import { PATHOLOGY_QUESTIONS, type PathologyQuestion } from '../src/data/pathologyQuestions';
import {
  ESENEPH_TOPICS,
  isQuestionExamEligible,
  isQuestionRejected,
  type Question,
  type QuestionDifficulty,
  type QuestionVerificationStatus,
} from '../src/types/nephrology';

type SourceKey =
  | 'src/data/questions.ts'
  | 'src/data/pathologyQuestions.ts'
  | 'server/data/curated-eseneph-bank.json'
  | 'data/curated-eseneph-bank.json'
  | 'data/question-bank-store.json'
  | 'data/qbank-expansion-state.json'
  | 'data/evidence-surveillance-state.json';

interface StoredQuestionEntry {
  question: Question;
  createdAtIso?: string;
  updatedAtIso?: string;
}

interface SourceInspection {
  source: SourceKey;
  exists: boolean;
  bytes: number | null;
  sha256: string | null;
  recordCount: number | null;
  parseError: string | null;
  notes: string[];
}

interface ValidationIssue {
  severity: 'error' | 'warning';
  code: string;
  source: string;
  questionId?: string;
  message: string;
}

interface StatusBreakdown {
  total: number;
  examEligibleApprovedPublished: number;
  verifiedAndApproved: number;
  needsExpertReview: number;
  pendingMedicalVerification: number;
  requiresGuidelineReview: number;
  aiGeneratedDraft: number;
  draftOrUnverified: number;
  rejectedOrHeld: number;
  withApprovalHistory: number;
  withGuidelineReferences: number;
  withExplanationReferences: number;
  withClinicalTrialReferences: number;
  withEvidenceProvenance: number;
}

interface ChecksumEntry {
  relativePath: string;
  bytes: number;
  sha256: string;
}

const FIRESTORE_DOC_MAX_BYTES = 1_048_576;
const FIRESTORE_DOC_WARN_BYTES = 900_000;
const FIRESTORE_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

const VALID_DIFFICULTIES = new Set<QuestionDifficulty>([
  'Basic',
  'Intermediate',
  'Advanced',
  'Expert / Consultant',
]);

const VALID_VERIFICATION_STATUSES = new Set<QuestionVerificationStatus>([
  'Verified & Approved',
  'Requires Guideline Review',
  'Pending Medical Verification',
  'Needs Expert Review',
  'Draft / Unverified',
  'AI-Generated Draft',
]);

const FIRESTORE_CUSTOM_QUESTION_ALLOWED_KEYS = new Set([
  'id',
  'topic',
  'subtopic',
  'difficulty',
  'stem',
  'labs',
  'options',
  'correctIndex',
  'explanation',
  'guidelineReferences',
  'clinicalTrialReferences',
  'lastReviewedDate',
  'verificationStatus',
  'reviewedBy',
  'reviewNotes',
  'published',
  'isAiGenerated',
  'evidenceVersion',
  'generationMetadata',
  'evidenceProvenance',
  'qualityReport',
  'approvalHistory',
  'createdBy',
  'createdAt',
  'updatedAt',
]);

const PATHOLOGY_EXTENSION_KEYS = new Set([
  'pathologyDisease',
  'pathologyTechnique',
  'linkedAtlasPlateId',
  'stainingTechnique',
  'histopathologyDescription',
  'histopathologyLearningPoints',
  'clinicalCorrelation',
  'classificationVsTreatmentNote',
]);

const ESENEPH_TOPIC_SET = new Set<string>(ESENEPH_TOPICS);

function sha256Buffer(buf: Buffer): string {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function sha256File(filePath: string): { bytes: number; sha256: string } {
  const buf = fs.readFileSync(filePath);
  return { bytes: buf.length, sha256: sha256Buffer(buf) };
}

function createUniqueBackupDir(rootDir: string, now: Date): string {
  const backupsRoot = path.resolve(rootDir, 'backups');
  fs.mkdirSync(backupsRoot, { recursive: true });
  const stamp = now.toISOString().replace(/[:.]/g, '-');
  let candidate = path.join(backupsRoot, `qbank-backup-${stamp}`);
  let suffix = 1;
  while (fs.existsSync(candidate)) {
    candidate = path.join(backupsRoot, `qbank-backup-${stamp}-${String(suffix).padStart(2, '0')}`);
    suffix += 1;
  }
  fs.mkdirSync(candidate, { recursive: false });
  fs.mkdirSync(path.join(candidate, 'raw'), { recursive: false });
  fs.mkdirSync(path.join(candidate, 'structured'), { recursive: false });
  return candidate;
}

function extractQuestionsFromJsonPayload(raw: unknown): {
  questions: Question[];
  formatNote: string;
} {
  if (Array.isArray(raw)) {
    const out: Question[] = [];
    let wrappedCount = 0;
    for (const item of raw) {
      if (item && typeof item === 'object' && 'question' in item && (item as StoredQuestionEntry).question) {
        out.push((item as StoredQuestionEntry).question);
        wrappedCount += 1;
      } else if (item && typeof item === 'object') {
        out.push(item as Question);
      }
    }
    return {
      questions: out,
      formatNote: wrappedCount > 0 ? 'array-of-stored-entries' : 'array-of-questions',
    };
  }

  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    if (Array.isArray(obj.questions)) {
      return {
        questions: obj.questions as Question[],
        formatNote: 'object-with-questions-array',
      };
    }
    if (Array.isArray(obj.entries)) {
      const entries = obj.entries as Array<StoredQuestionEntry | Question>;
      return {
        questions: entries.map((e) =>
          e && typeof e === 'object' && 'question' in e && e.question ? e.question : (e as Question)
        ),
        formatNote: 'object-with-entries-array',
      };
    }
  }

  throw new Error('Unsupported JSON structure: expected array or { questions | entries } object.');
}

function buildSimulatedFirestorePayload(q: Question): Record<string, unknown> {
  // Mirrors StudyContext.saveCustomQuestion payload structure (plus server metadata placeholder sizes)
  const payload: Record<string, unknown> = {
    id: q.id,
    topic: q.topic,
    ...(q.subtopic !== undefined ? { subtopic: q.subtopic } : {}),
    difficulty: q.difficulty,
    stem: q.stem,
    ...(q.labs !== undefined ? { labs: q.labs } : {}),
    options: q.options,
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    ...(q.guidelineReferences !== undefined ? { guidelineReferences: q.guidelineReferences } : {}),
    ...(q.clinicalTrialReferences !== undefined
      ? { clinicalTrialReferences: q.clinicalTrialReferences }
      : {}),
    ...(q.lastReviewedDate !== undefined ? { lastReviewedDate: q.lastReviewedDate } : {}),
    ...(q.verificationStatus !== undefined ? { verificationStatus: q.verificationStatus } : {}),
    ...(q.reviewedBy !== undefined ? { reviewedBy: q.reviewedBy } : {}),
    ...(q.reviewNotes !== undefined ? { reviewNotes: q.reviewNotes } : {}),
    published: q.published !== false,
    ...(q.isAiGenerated !== undefined ? { isAiGenerated: Boolean(q.isAiGenerated) } : {}),
    ...(q.evidenceVersion !== undefined ? { evidenceVersion: q.evidenceVersion } : {}),
    ...(q.generationMetadata !== undefined ? { generationMetadata: q.generationMetadata } : {}),
    ...(q.evidenceProvenance !== undefined ? { evidenceProvenance: q.evidenceProvenance } : {}),
    ...(q.qualityReport !== undefined ? { qualityReport: q.qualityReport } : {}),
    ...(q.approvalHistory !== undefined ? { approvalHistory: q.approvalHistory } : {}),
    createdBy: 'migration_admin_uid_placeholder',
    createdAt: '2026-11-23T00:00:00.000Z',
    updatedAt: '2026-11-23T00:00:00.000Z',
  };
  return payload;
}

function validateQuestionRecord(
  q: Question,
  source: string,
  issues: ValidationIssue[]
): { simulatedBytes: number; schemaReady: boolean } {
  const qid = typeof q?.id === 'string' ? q.id : '<missing-id>';
  let hasError = false;

  const pushIssue = (severity: 'error' | 'warning', code: string, message: string) => {
    if (severity === 'error') hasError = true;
    issues.push({ severity, code, source, questionId: qid, message });
  };

  if (typeof q?.id !== 'string' || !FIRESTORE_ID_REGEX.test(q.id)) {
    pushIssue(
      'error',
      'INVALID_FIRESTORE_ID',
      `Document ID "${String(q?.id)}" fails Firestore rule isValidId (^[a-zA-Z0-9_-]{1,128}$).`
    );
  }

  if (typeof q?.topic !== 'string' || q.topic.trim().length < 1 || q.topic.length > 100) {
    pushIssue('error', 'INVALID_TOPIC', 'Missing or oversized topic (must be 1..100 chars).');
  } else if (!ESENEPH_TOPIC_SET.has(q.topic)) {
    pushIssue(
      'warning',
      'NON_CANONICAL_TOPIC',
      `Topic "${q.topic}" is not in canonical ESENEPH_TOPICS.`
    );
  }

  if (q?.subtopic !== undefined && (typeof q.subtopic !== 'string' || q.subtopic.length > 150)) {
    pushIssue('error', 'INVALID_SUBTOPIC', 'subtopic exceeds 150 chars or is not a string.');
  }

  if (!VALID_DIFFICULTIES.has(q?.difficulty)) {
    pushIssue(
      'error',
      'INVALID_DIFFICULTY',
      `Difficulty "${String(q?.difficulty)}" is not in Firestore enum.`
    );
  }

  if (typeof q?.stem !== 'string' || q.stem.trim().length < 10 || q.stem.length > 4000) {
    pushIssue(
      'error',
      'INVALID_STEM',
      `stem length (${typeof q?.stem === 'string' ? q.stem.length : 0}) must be 10..4000 chars.`
    );
  }

  if (!Array.isArray(q?.options) || q.options.length !== 5) {
    pushIssue('error', 'INVALID_OPTIONS_COUNT', 'options must be an array of exactly 5 strings.');
  } else {
    q.options.forEach((opt, idx) => {
      if (typeof opt !== 'string' || opt.trim().length < 1 || opt.length > 600) {
        pushIssue(
          'error',
          'INVALID_OPTION_ITEM',
          `options[${idx}] must be 1..600 chars (got ${typeof opt === 'string' ? opt.length : typeof opt}).`
        );
      }
    });
  }

  if (
    typeof q?.correctIndex !== 'number' ||
    !Number.isInteger(q.correctIndex) ||
    q.correctIndex < 0 ||
    q.correctIndex > 4
  ) {
    pushIssue('error', 'INVALID_CORRECT_INDEX', 'correctIndex must be an integer between 0 and 4.');
  }

  if (!q?.explanation || typeof q.explanation !== 'object' || Array.isArray(q.explanation)) {
    pushIssue('error', 'MISSING_EXPLANATION', 'explanation must be a non-null object.');
  } else {
    const expKeys = Object.keys(q.explanation);
    if (expKeys.length > 20) {
      pushIssue(
        'error',
        'EXPLANATION_TOO_MANY_KEYS',
        `explanation has ${expKeys.length} keys (Firestore rule max is 20).`
      );
    }
    if (typeof q.explanation.correctRationale !== 'string' || !q.explanation.correctRationale.trim()) {
      pushIssue('error', 'MISSING_RATIONALE', 'explanation.correctRationale is empty.');
    }
    if (!Array.isArray(q.explanation.optionBreakdowns) || q.explanation.optionBreakdowns.length !== 5) {
      pushIssue(
        'error',
        'INVALID_OPTION_BREAKDOWNS',
        'explanation.optionBreakdowns must have length 5.'
      );
    }
    if (!Array.isArray(q.explanation.references) || q.explanation.references.length === 0) {
      pushIssue(
        'warning',
        'EMPTY_EXPLANATION_REFERENCES',
        'explanation.references is empty.'
      );
    }
  }

  if (q?.labs !== undefined) {
    if (!Array.isArray(q.labs) || q.labs.length > 20) {
      pushIssue('error', 'INVALID_LABS', 'labs must be an array of <= 20 items.');
    }
  }

  if (q?.guidelineReferences !== undefined) {
    if (!Array.isArray(q.guidelineReferences) || q.guidelineReferences.length > 20) {
      pushIssue('error', 'INVALID_GUIDELINE_REFS', 'guidelineReferences must be <= 20 items.');
    } else {
      const tooLong = q.guidelineReferences.find((g) => typeof g !== 'string' || g.length > 300);
      if (tooLong !== undefined) {
        pushIssue('error', 'GUIDELINE_REF_TOO_LONG', 'A guidelineReferences entry exceeds 300 chars.');
      }
    }
  }

  if (q?.clinicalTrialReferences !== undefined) {
    if (!Array.isArray(q.clinicalTrialReferences) || q.clinicalTrialReferences.length > 20) {
      pushIssue('error', 'INVALID_TRIAL_REFS', 'clinicalTrialReferences must be <= 20 items.');
    } else {
      const tooLong = q.clinicalTrialReferences.find((t) => typeof t !== 'string' || t.length > 300);
      if (tooLong !== undefined) {
        pushIssue('error', 'TRIAL_REF_TOO_LONG', 'A clinicalTrialReferences entry exceeds 300 chars.');
      }
    }
  }

  if (
    q?.lastReviewedDate !== undefined &&
    (typeof q.lastReviewedDate !== 'string' || q.lastReviewedDate.length > 32)
  ) {
    pushIssue('error', 'INVALID_LAST_REVIEWED_DATE', 'lastReviewedDate exceeds 32 chars.');
  }

  if (q?.verificationStatus !== undefined && !VALID_VERIFICATION_STATUSES.has(q.verificationStatus)) {
    pushIssue(
      'error',
      'INVALID_VERIFICATION_STATUS',
      `verificationStatus "${String(q.verificationStatus)}" is not in Firestore enum.`
    );
  }

  if (q?.reviewedBy !== undefined && (typeof q.reviewedBy !== 'string' || q.reviewedBy.length > 150)) {
    pushIssue('error', 'INVALID_REVIEWED_BY', 'reviewedBy exceeds 150 chars.');
  }

  if (q?.reviewNotes !== undefined && (typeof q.reviewNotes !== 'string' || q.reviewNotes.length > 1000)) {
    pushIssue('error', 'INVALID_REVIEW_NOTES', 'reviewNotes exceeds 1000 chars.');
  }

  if (
    q?.evidenceVersion !== undefined &&
    (typeof q.evidenceVersion !== 'string' || q.evidenceVersion.length > 40)
  ) {
    pushIssue('error', 'INVALID_EVIDENCE_VERSION', 'evidenceVersion exceeds 40 chars.');
  }

  if (q?.generationMetadata !== undefined) {
    const gmKeys = Object.keys(q.generationMetadata);
    if (gmKeys.length > 12) {
      pushIssue('error', 'GEN_META_TOO_MANY_KEYS', `generationMetadata has ${gmKeys.length} keys (max 12).`);
    }
  }

  if (q?.evidenceProvenance !== undefined) {
    if (!Array.isArray(q.evidenceProvenance) || q.evidenceProvenance.length > 15) {
      pushIssue('error', 'INVALID_EVIDENCE_PROVENANCE', 'evidenceProvenance exceeds 15 entries.');
    }
  }

  if (q?.qualityReport !== undefined) {
    const qrKeys = Object.keys(q.qualityReport);
    if (qrKeys.length > 12) {
      pushIssue('error', 'QUALITY_REPORT_TOO_MANY_KEYS', `qualityReport has ${qrKeys.length} keys (max 12).`);
    }
  }

  if (q?.approvalHistory !== undefined) {
    if (!Array.isArray(q.approvalHistory) || q.approvalHistory.length > 25) {
      pushIssue('error', 'INVALID_APPROVAL_HISTORY', 'approvalHistory must be an array of <= 25 entries.');
    } else {
      for (const h of q.approvalHistory) {
        if (!h || typeof h !== 'object' || !h.action || !h.timestampIso) {
          pushIssue(
            'error',
            'MALFORMED_APPROVAL_HISTORY_ENTRY',
            'An approvalHistory entry is missing action or timestampIso.'
          );
          break;
        }
      }
    }
  }

  if (q?.isAiGenerated === true) {
    const isApproved = q.verificationStatus === 'Verified & Approved';
    const isPublished = q.published !== false;
    if (!isApproved && isPublished) {
      pushIssue(
        'error',
        'AI_GOVERNANCE_VIOLATION',
        'Unapproved AI-generated question has published !== false (blocked by firestore.rules).'
      );
    }
    if (isApproved && (!q.reviewedBy || q.reviewedBy.trim().length < 3)) {
      pushIssue(
        'error',
        'AI_MISSING_REVIEWER',
        'Approved AI-generated question lacks reviewedBy >= 3 chars (blocked by firestore.rules).'
      );
    }
  }

  // Check raw keys vs Firestore allowlist (flag non-allowlisted fields that must be stripped or added to rules)
  const rawKeys = Object.keys((q || {}) as unknown as Record<string, unknown>);
  const extraNonCustomKeys = rawKeys.filter(
    (k) => k !== 'isCustom' && !FIRESTORE_CUSTOM_QUESTION_ALLOWED_KEYS.has(k)
  );
  if (extraNonCustomKeys.length > 0) {
    const isPathologyOnly = extraNonCustomKeys.every((k) => PATHOLOGY_EXTENSION_KEYS.has(k));
    pushIssue(
      'warning',
      isPathologyOnly ? 'PATHOLOGY_SCHEMA_EXTENSION_REQUIRED' : 'EXTRA_UNALLOWED_FIRESTORE_KEYS',
      `Contains fields outside current firestore.rules hasOnly allowlist: [${extraNonCustomKeys.join(', ')}].`
    );
  }

  const simulated = buildSimulatedFirestorePayload(q);
  const simulatedBytes = Buffer.byteLength(JSON.stringify(simulated), 'utf8');
  if (simulatedBytes >= FIRESTORE_DOC_MAX_BYTES) {
    pushIssue(
      'error',
      'EXCEEDS_FIRESTORE_1MIB_LIMIT',
      `Serialized payload is ${simulatedBytes} bytes (>= 1,048,576 byte Firestore limit).`
    );
  } else if (simulatedBytes >= FIRESTORE_DOC_WARN_BYTES) {
    pushIssue(
      'warning',
      'NEAR_FIRESTORE_1MIB_LIMIT',
      `Serialized payload is ${simulatedBytes} bytes (near 1 MiB limit).`
    );
  }

  return { simulatedBytes, schemaReady: !hasError };
}

function summarizeQuestions(list: Question[]): StatusBreakdown {
  const summary: StatusBreakdown = {
    total: list.length,
    examEligibleApprovedPublished: 0,
    verifiedAndApproved: 0,
    needsExpertReview: 0,
    pendingMedicalVerification: 0,
    requiresGuidelineReview: 0,
    aiGeneratedDraft: 0,
    draftOrUnverified: 0,
    rejectedOrHeld: 0,
    withApprovalHistory: 0,
    withGuidelineReferences: 0,
    withExplanationReferences: 0,
    withClinicalTrialReferences: 0,
    withEvidenceProvenance: 0,
  };

  for (const q of list) {
    if (isQuestionExamEligible(q)) summary.examEligibleApprovedPublished += 1;
    if (isQuestionRejected(q)) summary.rejectedOrHeld += 1;

    switch (q.verificationStatus) {
      case 'Verified & Approved':
        summary.verifiedAndApproved += 1;
        break;
      case 'Needs Expert Review':
        summary.needsExpertReview += 1;
        break;
      case 'Pending Medical Verification':
        summary.pendingMedicalVerification += 1;
        break;
      case 'Requires Guideline Review':
        summary.requiresGuidelineReview += 1;
        break;
      case 'AI-Generated Draft':
        summary.aiGeneratedDraft += 1;
        break;
      case 'Draft / Unverified':
        summary.draftOrUnverified += 1;
        break;
      default:
        summary.needsExpertReview += 1;
        break;
    }

    if ((q.approvalHistory || []).length > 0) summary.withApprovalHistory += 1;
    if ((q.guidelineReferences || []).length > 0) summary.withGuidelineReferences += 1;
    if ((q.explanation?.references || []).length > 0) summary.withExplanationReferences += 1;
    if ((q.clinicalTrialReferences || []).length > 0) summary.withClinicalTrialReferences += 1;
    if ((q.evidenceProvenance || []).length > 0) summary.withEvidenceProvenance += 1;
  }

  return summary;
}

function main(): void {
  const rootDir = process.cwd();
  const now = new Date();
  const backupDir = createUniqueBackupDir(rootDir, now);
  const issues: ValidationIssue[] = [];
  const sourceInspections: SourceInspection[] = [];
  const rawCopyChecks: Array<{
    originalPath: string;
    backupRelPath: string;
    sourceSha256: string;
    backupSha256: string;
    verified: boolean;
  }> = [];

  const copyRawIfExists = (relSourcePath: string, targetFileName: string): {
    exists: boolean;
    bytes: number | null;
    sha256: string | null;
  } => {
    const absSource = path.resolve(rootDir, relSourcePath);
    if (!fs.existsSync(absSource)) {
      return { exists: false, bytes: null, sha256: null };
    }
    const srcInfo = sha256File(absSource);
    const backupRel = path.join('raw', targetFileName);
    const absTarget = path.join(backupDir, backupRel);
    fs.copyFileSync(absSource, absTarget);
    const dstInfo = sha256File(absTarget);
    rawCopyChecks.push({
      originalPath: relSourcePath,
      backupRelPath: backupRel,
      sourceSha256: srcInfo.sha256,
      backupSha256: dstInfo.sha256,
      verified: srcInfo.sha256 === dstInfo.sha256 && srcInfo.bytes === dstInfo.bytes,
    });
    return { exists: true, bytes: srcInfo.bytes, sha256: srcInfo.sha256 };
  };

  // 1. Inspect & copy raw TypeScript sources (saved with .ts.bak so tsc never compiles backups) + JSON files
  const tsQuestionsMeta = copyRawIfExists('src/data/questions.ts', 'src_data_questions.ts.bak');
  sourceInspections.push({
    source: 'src/data/questions.ts',
    exists: tsQuestionsMeta.exists,
    bytes: tsQuestionsMeta.bytes,
    sha256: tsQuestionsMeta.sha256,
    recordCount: INITIAL_QUESTIONS.length,
    parseError: null,
    notes: ['Static TypeScript baseline ESENeph questions (INITIAL_QUESTIONS).'],
  });

  const tsPathologyMeta = copyRawIfExists(
    'src/data/pathologyQuestions.ts',
    'src_data_pathologyQuestions.ts.bak'
  );
  sourceInspections.push({
    source: 'src/data/pathologyQuestions.ts',
    exists: tsPathologyMeta.exists,
    bytes: tsPathologyMeta.bytes,
    sha256: tsPathologyMeta.sha256,
    recordCount: PATHOLOGY_QUESTIONS.length,
    parseError: null,
    notes: ['Static TypeScript renal pathology atlas questions (PATHOLOGY_QUESTIONS).'],
  });

  const readQuestionJsonSource = (
    relPath: SourceKey,
    rawBackupName: string,
    defaultNote: string
  ): Question[] => {
    const meta = copyRawIfExists(relPath, rawBackupName);
    if (!meta.exists) {
      sourceInspections.push({
        source: relPath,
        exists: false,
        bytes: null,
        sha256: null,
        recordCount: null,
        parseError: null,
        notes: [`File not present on local disk (${defaultNote}).`],
      });
      return [];
    }
    try {
      const rawJson = JSON.parse(fs.readFileSync(path.resolve(rootDir, relPath), 'utf8')) as unknown;
      const extracted = extractQuestionsFromJsonPayload(rawJson);
      sourceInspections.push({
        source: relPath,
        exists: true,
        bytes: meta.bytes,
        sha256: meta.sha256,
        recordCount: extracted.questions.length,
        parseError: null,
        notes: [defaultNote, `Detected format: ${extracted.formatNote}.`],
      });
      return extracted.questions;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      sourceInspections.push({
        source: relPath,
        exists: true,
        bytes: meta.bytes,
        sha256: meta.sha256,
        recordCount: null,
        parseError: msg,
        notes: [defaultNote],
      });
      issues.push({
        severity: 'error',
        code: 'JSON_PARSE_FAILURE',
        source: relPath,
        message: `Failed to parse ${relPath}: ${msg}`,
      });
      return [];
    }
  };

  const serverCuratedQuestions = readQuestionJsonSource(
    'server/data/curated-eseneph-bank.json',
    'server_data_curated-eseneph-bank.json',
    'Repo-bundled curated ESENeph question bank.'
  );

  const dataCuratedQuestions = readQuestionJsonSource(
    'data/curated-eseneph-bank.json',
    'data_curated-eseneph-bank.json',
    'Optional runtime curated bank override.'
  );

  const dynamicStoreQuestions = readQuestionJsonSource(
    'data/question-bank-store.json',
    'data_question-bank-store.json',
    'Dynamic AI-generated drafts and specialist review overrides.'
  );

  // Inspect state JSON files (expansion + evidence surveillance)
  const inspectStateFile = (
    relPath: 'data/qbank-expansion-state.json' | 'data/evidence-surveillance-state.json',
    rawBackupName: string,
    note: string
  ): void => {
    const meta = copyRawIfExists(relPath, rawBackupName);
    if (!meta.exists) {
      sourceInspections.push({
        source: relPath,
        exists: false,
        bytes: null,
        sha256: null,
        recordCount: null,
        parseError: null,
        notes: [`File not present on local disk (${note}).`],
      });
      return;
    }
    try {
      const parsed = JSON.parse(fs.readFileSync(path.resolve(rootDir, relPath), 'utf8')) as Record<
        string,
        unknown
      >;
      const extraNotes = [note];
      if (relPath === 'data/qbank-expansion-state.json') {
        extraNotes.push(
          `runnerStatus=${String(parsed.runnerStatus || 'unknown')}`,
          `totalBatchesCompleted=${String(parsed.totalBatchesCompleted ?? 0)}`,
          `lastCheckpointIso=${String(parsed.lastCheckpointIso ?? 'null')}`
        );
      } else {
        const detectedG = Array.isArray(parsed.detectedGuidelines)
          ? parsed.detectedGuidelines.length
          : 0;
        const detectedT = Array.isArray(parsed.detectedTrials) ? parsed.detectedTrials.length : 0;
        const reviews = Array.isArray(parsed.impactReviews) ? parsed.impactReviews.length : 0;
        extraNotes.push(
          `detectedGuidelines=${detectedG}`,
          `detectedTrials=${detectedT}`,
          `impactReviews=${reviews}`
        );
      }
      sourceInspections.push({
        source: relPath,
        exists: true,
        bytes: meta.bytes,
        sha256: meta.sha256,
        recordCount: 1,
        parseError: null,
        notes: extraNotes,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      sourceInspections.push({
        source: relPath,
        exists: true,
        bytes: meta.bytes,
        sha256: meta.sha256,
        recordCount: null,
        parseError: msg,
        notes: [note],
      });
      issues.push({
        severity: 'error',
        code: 'STATE_JSON_PARSE_FAILURE',
        source: relPath,
        message: `Failed to parse ${relPath}: ${msg}`,
      });
    }
  };

  inspectStateFile(
    'data/qbank-expansion-state.json',
    'data_qbank-expansion-state.json',
    'Controlled batch expansion runner checkpoint state.'
  );
  inspectStateFile(
    'data/evidence-surveillance-state.json',
    'data_evidence-surveillance-state.json',
    'Evidence surveillance state and impact reviews.'
  );

  // 2. Write structured exports of TypeScript and JSON question datasets
  fs.writeFileSync(
    path.join(backupDir, 'structured', 'initial-questions.json'),
    JSON.stringify(INITIAL_QUESTIONS, null, 2),
    'utf8'
  );
  fs.writeFileSync(
    path.join(backupDir, 'structured', 'pathology-questions.json'),
    JSON.stringify(PATHOLOGY_QUESTIONS, null, 2),
    'utf8'
  );
  fs.writeFileSync(
    path.join(backupDir, 'structured', 'curated-eseneph-bank.json'),
    JSON.stringify(serverCuratedQuestions, null, 2),
    'utf8'
  );

  // 3. Validate each source & check cross-source ID uniqueness & merged bank parity
  const sizeStats = {
    maxBytes: 0,
    maxBytesQuestionId: '',
    minBytes: Number.POSITIVE_INFINITY,
    totalPayloadBytes: 0,
    countValidated: 0,
    schemaReadyCount: 0,
    overWarnLimitCount: 0,
    overMaxLimitCount: 0,
  };

  const validateList = (items: Question[], sourceLabel: string): void => {
    const seenInSource = new Set<string>();
    for (const q of items) {
      if (q?.id) {
        if (seenInSource.has(q.id)) {
          issues.push({
            severity: 'error',
            code: 'DUPLICATE_ID_WITHIN_SOURCE',
            source: sourceLabel,
            questionId: q.id,
            message: `Duplicate question ID "${q.id}" inside ${sourceLabel}.`,
          });
        }
        seenInSource.add(q.id);
      }
      const res = validateQuestionRecord(q, sourceLabel, issues);
      sizeStats.countValidated += 1;
      sizeStats.totalPayloadBytes += res.simulatedBytes;
      if (res.simulatedBytes > sizeStats.maxBytes) {
        sizeStats.maxBytes = res.simulatedBytes;
        sizeStats.maxBytesQuestionId = q?.id || '<unknown>';
      }
      if (res.simulatedBytes < sizeStats.minBytes) {
        sizeStats.minBytes = res.simulatedBytes;
      }
      if (res.simulatedBytes >= FIRESTORE_DOC_WARN_BYTES) sizeStats.overWarnLimitCount += 1;
      if (res.simulatedBytes >= FIRESTORE_DOC_MAX_BYTES) sizeStats.overMaxLimitCount += 1;
      if (res.schemaReady) sizeStats.schemaReadyCount += 1;
    }
  };

  validateList(INITIAL_QUESTIONS, 'src/data/questions.ts');
  validateList(PATHOLOGY_QUESTIONS, 'src/data/pathologyQuestions.ts');
  validateList(serverCuratedQuestions, 'server/data/curated-eseneph-bank.json');
  if (dataCuratedQuestions.length > 0) {
    validateList(dataCuratedQuestions, 'data/curated-eseneph-bank.json');
  }
  if (dynamicStoreQuestions.length > 0) {
    validateList(dynamicStoreQuestions, 'data/question-bank-store.json');
  }

  // Merge following runtime ID precedence:
  // Server store = INITIAL_QUESTIONS -> curated -> dynamicStore
  // Client full pool = Server store + PATHOLOGY_QUESTIONS (checked for accidental collisions)
  const serverMergedMap = new Map<string, { source: string; question: Question }>();
  for (const q of INITIAL_QUESTIONS) {
    serverMergedMap.set(q.id, { source: 'src/data/questions.ts', question: q });
  }
  const activeCurated =
    dataCuratedQuestions.length > 0 ? dataCuratedQuestions : serverCuratedQuestions;
  const activeCuratedSource =
    dataCuratedQuestions.length > 0
      ? 'data/curated-eseneph-bank.json'
      : 'server/data/curated-eseneph-bank.json';

  for (const q of activeCurated) {
    if (serverMergedMap.has(q.id)) {
      issues.push({
        severity: 'warning',
        code: 'CURATED_COLLIDES_WITH_BASELINE',
        source: activeCuratedSource,
        questionId: q.id,
        message: `Curated question "${q.id}" shares ID with baseline questions.ts (baseline takes precedence in server/questionBankStore.ts).`,
      });
      continue;
    }
    serverMergedMap.set(q.id, { source: activeCuratedSource, question: q });
  }

  for (const q of dynamicStoreQuestions) {
    const existing = serverMergedMap.get(q.id);
    if (
      existing &&
      isQuestionExamEligible(existing.question) &&
      !isQuestionExamEligible(q) &&
      q.isAiGenerated
    ) {
      issues.push({
        severity: 'warning',
        code: 'DYNAMIC_DRAFT_BLOCKED_FROM_OVERWRITING_APPROVED',
        source: 'data/question-bank-store.json',
        questionId: q.id,
        message: `Dynamic AI draft "${q.id}" did not overwrite approved record from ${existing.source}.`,
      });
      continue;
    }
    serverMergedMap.set(q.id, { source: 'data/question-bank-store.json', question: q });
  }

  const allLocalMergedMap = new Map<string, { source: string; question: Question }>();
  for (const q of PATHOLOGY_QUESTIONS) {
    allLocalMergedMap.set(q.id, { source: 'src/data/pathologyQuestions.ts', question: q });
  }
  for (const [id, entry] of serverMergedMap.entries()) {
    if (allLocalMergedMap.has(id)) {
      issues.push({
        severity: 'error',
        code: 'PATHOLOGY_ID_COLLISION',
        source: entry.source,
        questionId: id,
        message: `Question ID "${id}" collides between pathologyQuestions.ts and ${entry.source}.`,
      });
    }
    allLocalMergedMap.set(id, entry);
  }

  // Stem uniqueness check across all merged local questions
  const stemToIds = new Map<string, string[]>();
  for (const [id, entry] of allLocalMergedMap.entries()) {
    const normStem = (entry.question.stem || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (!normStem) continue;
    const list = stemToIds.get(normStem) || [];
    list.push(id);
    stemToIds.set(normStem, list);
  }
  let duplicateStemGroups = 0;
  for (const ids of stemToIds.values()) {
    if (ids.length > 1) {
      duplicateStemGroups += 1;
      issues.push({
        severity: 'warning',
        code: 'DUPLICATE_NORMALIZED_STEM',
        source: 'merged-local-bank',
        questionId: ids.join(','),
        message: `Identical normalized stem shared across question IDs: ${ids.join(', ')}.`,
      });
    }
  }

  const serverMergedQuestions = Array.from(serverMergedMap.values()).map((v) => v.question);
  const allMergedWithPathology = Array.from(allLocalMergedMap.values()).map((v) => v.question);

  fs.writeFileSync(
    path.join(backupDir, 'structured', 'merged-local-question-bank.json'),
    JSON.stringify(
      Array.from(allLocalMergedMap.entries()).map(([id, v]) => ({
        id,
        source: v.source,
        question: v.question,
      })),
      null,
      2
    ),
    'utf8'
  );

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;

  const report = {
    generatedAtIso: now.toISOString(),
    backupDirectory: path.relative(rootDir, backupDir),
    backupScope: 'LOCAL_ONLY_NOT_COMPLETE_FIRESTORE_BACKUP',
    firestoreBackupNotice:
      'IMPORTANT: This local backup covers source TypeScript modules, curated JSON, and local runtime JSON files on disk. It is NOT a complete Firestore backup unless an authenticated read-only Firestore export has also been completed.',
    readOnlyMode: true,
    firestoreQueriedOrModified: false,
    sources: sourceInspections,
    counts: {
      bySource: {
        initialQuestionsTs: summarizeQuestions(INITIAL_QUESTIONS),
        pathologyQuestionsTs: summarizeQuestions(PATHOLOGY_QUESTIONS as PathologyQuestion[]),
        serverCuratedJson: summarizeQuestions(serverCuratedQuestions),
        ...(dataCuratedQuestions.length > 0
          ? { dataCuratedJson: summarizeQuestions(dataCuratedQuestions) }
          : {}),
        ...(dynamicStoreQuestions.length > 0
          ? { dynamicQuestionBankStoreJson: summarizeQuestions(dynamicStoreQuestions) }
          : {}),
      },
      mergedServerStore: summarizeQuestions(serverMergedQuestions),
      mergedAllLocalIncludingPathology: summarizeQuestions(allMergedWithPathology),
    },
    documentSizeChecks: {
      firestoreLimitBytes: FIRESTORE_DOC_MAX_BYTES,
      warningThresholdBytes: FIRESTORE_DOC_WARN_BYTES,
      validatedRecords: sizeStats.countValidated,
      schemaReadyWithoutErrors: sizeStats.schemaReadyCount,
      minSimulatedBytes: Number.isFinite(sizeStats.minBytes) ? sizeStats.minBytes : 0,
      avgSimulatedBytes:
        sizeStats.countValidated > 0
          ? Math.round(sizeStats.totalPayloadBytes / sizeStats.countValidated)
          : 0,
      maxSimulatedBytes: sizeStats.maxBytes,
      maxSimulatedBytesQuestionId: sizeStats.maxBytesQuestionId,
      overWarningThresholdCount: sizeStats.overWarnLimitCount,
      overFirestoreLimitCount: sizeStats.overMaxLimitCount,
    },
    duplicateStemGroups,
    validationSummary: {
      passedWithoutErrors: errorCount === 0,
      errorCount,
      warningCount,
    },
    issues,
  };

  fs.writeFileSync(
    path.join(backupDir, 'validation-report.json'),
    JSON.stringify(report, null, 2),
    'utf8'
  );

  // 4. Generate SHA-256 checksums for every file inside backupDir & verify read-back integrity
  const collectFiles = (dir: string): string[] => {
    const out: string[] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        out.push(...collectFiles(full));
      } else if (entry.isFile()) {
        out.push(full);
      }
    }
    return out.sort();
  };

  const checksumEntries: ChecksumEntry[] = collectFiles(backupDir).map((absFile) => {
    const { bytes, sha256 } = sha256File(absFile);
    return {
      relativePath: path.relative(backupDir, absFile).replace(/\\/g, '/'),
      bytes,
      sha256,
    };
  });

  const sha256SumsTxt =
    checksumEntries.map((c) => `${c.sha256}  ${c.relativePath}`).join('\n') + '\n';
  fs.writeFileSync(path.join(backupDir, 'SHA256SUMS.txt'), sha256SumsTxt, 'utf8');
  fs.writeFileSync(
    path.join(backupDir, 'checksums.json'),
    JSON.stringify(
      {
        generatedAtIso: now.toISOString(),
        files: checksumEntries,
        rawSourceComparison: rawCopyChecks,
      },
      null,
      2
    ),
    'utf8'
  );

  // Read-back SHA-256 verification
  let checksumVerifiedCount = 0;
  let checksumFailureCount = 0;
  for (const expected of checksumEntries) {
    const actual = sha256File(path.join(backupDir, expected.relativePath));
    if (actual.sha256 === expected.sha256 && actual.bytes === expected.bytes) {
      checksumVerifiedCount += 1;
    } else {
      checksumFailureCount += 1;
    }
  }
  const allRawCopiesMatch = rawCopyChecks.every((c) => c.verified);

  console.log('=== NEPHROLOGY MASTERCLASS — LOCAL Q-BANK BACKUP & DRY-RUN VALIDATION ===');
  console.log(`Backup directory : ${path.relative(rootDir, backupDir)}`);
  console.log(
    `Server store pool: ${report.counts.mergedServerStore.total} total | ${report.counts.mergedServerStore.examEligibleApprovedPublished} exam-eligible Approved+Published | ${report.counts.mergedServerStore.needsExpertReview} Needs Expert Review`
  );
  console.log(
    `Pathology TS pool: ${report.counts.bySource.pathologyQuestionsTs.total} total (${report.counts.bySource.pathologyQuestionsTs.pendingMedicalVerification} Pending Medical Verification)`
  );
  console.log(
    `Merged all local : ${report.counts.mergedAllLocalIncludingPathology.total} unique question IDs`
  );
  console.log(
    `Doc sizes (sim)  : min=${report.documentSizeChecks.minSimulatedBytes} B | avg=${report.documentSizeChecks.avgSimulatedBytes} B | max=${report.documentSizeChecks.maxSimulatedBytes} B (${report.documentSizeChecks.maxSimulatedBytesQuestionId}) | >=1MiB: ${report.documentSizeChecks.overFirestoreLimitCount}`
  );
  console.log(
    `Validation result: errors=${errorCount}, warnings=${warningCount}, duplicateStemGroups=${duplicateStemGroups}`
  );
  console.log(
    `SHA-256 verified : ${checksumVerifiedCount}/${checksumEntries.length} backup files verified (failures=${checksumFailureCount}), raw source copy parity=${allRawCopiesMatch}`
  );
  console.log(
    'NOTICE           : Local backup only — NOT a complete Firestore backup until an authenticated read-only Firestore export has also completed.'
  );

  if (errorCount > 0 || checksumFailureCount > 0 || !allRawCopiesMatch) {
    process.exitCode = 1;
  }
}

main();
