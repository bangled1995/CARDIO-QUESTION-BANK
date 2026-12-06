import {
  doc,
  getDocFromServer,
  runTransaction,
  serverTimestamp,
  type DocumentData,
  type DocumentReference,
  type Firestore,
  type Transaction,
} from 'firebase/firestore';
import { auth, BOOTSTRAPPED_ADMIN_EMAIL, db } from '../lib/firebase';
import {
  ESENEPH_TOPICS,
  type ApprovalHistoryEntry,
  type EvidenceSourceRecord,
  type LabValue,
  type QualityCheckResult,
  type Question,
  type QuestionDifficulty,
  type QuestionVerificationStatus,
} from '../types/nephrology';

export const SAFE_FIRESTORE_DRAFT_MAX_BYTES = 900_000;
export const VALID_FIRESTORE_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

export const ALLOWED_DIFFICULTIES: readonly QuestionDifficulty[] = [
  'Basic',
  'Intermediate',
  'Advanced',
  'Expert / Consultant',
];

export const ALLOWED_PENDING_DRAFT_STATUSES: readonly QuestionVerificationStatus[] = [
  'Needs Expert Review',
  'AI-Generated Draft',
];

const ALLOWED_QUESTION_DOC_KEYS = new Set<string>([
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

export class DuplicateDraftIdError extends Error {
  readonly code = 'duplicate-draft-id';
  readonly questionId: string;

  constructor(questionId: string, message?: string) {
    super(
      message ||
        `Draft ID "${questionId}" already exists in Firestore /questions. Existing records are never overwritten.`
    );
    this.name = 'DuplicateDraftIdError';
    this.questionId = questionId;
  }
}

export class DraftSchemaValidationError extends Error {
  readonly code = 'invalid-draft-schema';
  readonly issues: string[];

  constructor(issues: string[], message?: string) {
    super(message || `AI draft failed pre-write schema validation: ${issues.join(' | ')}`);
    this.name = 'DraftSchemaValidationError';
    this.issues = issues;
  }
}

export class DraftSizeLimitError extends Error {
  readonly code = 'draft-size-limit-exceeded';
  readonly estimatedBytes: number;
  readonly maxBytes: number;

  constructor(estimatedBytes: number, maxBytes = SAFE_FIRESTORE_DRAFT_MAX_BYTES) {
    super(
      `AI draft payload size (${estimatedBytes.toLocaleString()} bytes) exceeds the safe Firestore document limit (${maxBytes.toLocaleString()} bytes).`
    );
    this.name = 'DraftSizeLimitError';
    this.estimatedBytes = estimatedBytes;
    this.maxBytes = maxBytes;
  }
}

export class DraftDurabilityVerificationError extends Error {
  readonly code = 'durability-verification-failed';
  readonly questionId: string;
  readonly reason: string;

  constructor(questionId: string, reason: string) {
    super(`Durability verification failed for draft "${questionId}": ${reason}`);
    this.name = 'DraftDurabilityVerificationError';
    this.questionId = questionId;
    this.reason = reason;
  }
}

export function stripUndefinedDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined)
      .map((item) => stripUndefinedDeep(item)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefinedDeep(v);
      }
    }
    return out as T;
  }
  return value;
}

export function estimateUtf8Bytes(value: unknown): number {
  const json = JSON.stringify(value);
  if (typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(json).length;
  }
  return Buffer.byteLength(json, 'utf8');
}

export interface BuiltNewAiDraftPayload {
  id: string;
  payload: Record<string, unknown>;
  estimatedBytes: number;
  localQuestion: Question;
}

export function validateAndBuildNewAiDraftPayload(
  question: Question,
  authorUid: string
): BuiltNewAiDraftPayload {
  const issues: string[] = [];

  if (!question || typeof question !== 'object') {
    throw new DraftSchemaValidationError(['Draft question payload must be a non-null object.']);
  }

  const rawId = typeof question.id === 'string' ? question.id : '';
  if (!rawId || !VALID_FIRESTORE_ID_REGEX.test(rawId)) {
    issues.push(
      `Invalid question id "${rawId}". Expected 1–128 characters matching ^[a-zA-Z0-9_-]+$.`
    );
  }

  if (!authorUid || !VALID_FIRESTORE_ID_REGEX.test(authorUid)) {
    issues.push('Missing or invalid authenticated administrator UID.');
  }

  if (question.verificationStatus === 'Verified & Approved') {
    issues.push(
      'New AI question drafts must not enter Firestore with verificationStatus="Verified & Approved".'
    );
  }
  if (question.published === true) {
    issues.push('New AI question drafts must not enter Firestore with published=true.');
  }
  if (typeof question.reviewedBy === 'string' && question.reviewedBy.trim().length > 0) {
    issues.push(
      'New AI question drafts must not include a pre-populated reviewedBy approval identifier.'
    );
  }
  if (
    Array.isArray(question.approvalHistory) &&
    question.approvalHistory.some((h) => h && h.action === 'Approved & Published')
  ) {
    issues.push(
      'New AI question drafts must not include an "Approved & Published" entry in approvalHistory.'
    );
  }

  const topic = typeof question.topic === 'string' ? question.topic.trim() : '';
  if (topic.length < 1 || topic.length > 100) {
    issues.push('topic must be 1–100 characters.');
  } else if (!ESENEPH_TOPICS.includes(topic as (typeof ESENEPH_TOPICS)[number])) {
    issues.push(`topic "${topic}" is not a recognized ESENeph curriculum topic.`);
  }

  const subtopic =
    typeof question.subtopic === 'string' ? question.subtopic.trim() : topic;
  if (subtopic.length > 150) {
    issues.push('subtopic exceeds maximum length of 150 characters.');
  }

  if (!ALLOWED_DIFFICULTIES.includes(question.difficulty)) {
    issues.push(`Invalid difficulty "${String(question.difficulty)}".`);
  }

  const stem = typeof question.stem === 'string' ? question.stem.trim() : '';
  if (stem.length < 10 || stem.length > 4000) {
    issues.push(`stem must be between 10 and 4000 characters (got ${stem.length}).`);
  }

  if (!Array.isArray(question.options) || question.options.length !== 5) {
    issues.push('options must contain exactly 5 answer choices.');
  } else {
    question.options.forEach((opt, idx) => {
      const cleanOpt = typeof opt === 'string' ? opt.trim() : '';
      if (cleanOpt.length < 1 || cleanOpt.length > 600) {
        issues.push(`options[${idx}] must be between 1 and 600 characters.`);
      }
    });
  }

  if (
    !Number.isInteger(question.correctIndex) ||
    question.correctIndex < 0 ||
    question.correctIndex > 4
  ) {
    issues.push('correctIndex must be an integer between 0 and 4.');
  }

  const expl = question.explanation;
  if (!expl || typeof expl !== 'object') {
    issues.push('explanation object is required.');
  } else {
    if (typeof expl.correctRationale !== 'string' || expl.correctRationale.trim().length < 1) {
      issues.push('explanation.correctRationale is required.');
    }
    if (
      !Array.isArray(expl.optionBreakdowns) ||
      expl.optionBreakdowns.length !== 5 ||
      expl.optionBreakdowns.some((b) => typeof b !== 'string' || b.trim().length < 1)
    ) {
      issues.push('explanation.optionBreakdowns must contain 5 non-empty entries.');
    }
    if (typeof expl.takeHomeMessage !== 'string' || expl.takeHomeMessage.trim().length < 1) {
      issues.push('explanation.takeHomeMessage is required.');
    }
  }

  const rawLabs = Array.isArray(question.labs) ? question.labs : [];
  if (rawLabs.length > 20) {
    issues.push(`labs exceeds maximum of 20 entries (got ${rawLabs.length}).`);
  }
  const cleanLabs: LabValue[] = [];
  for (let i = 0; i < rawLabs.length; i++) {
    const lab = rawLabs[i];
    if (!lab || typeof lab !== 'object') {
      issues.push(`labs[${i}] must be a structured object.`);
      continue;
    }
    const parameter = typeof lab.parameter === 'string' ? lab.parameter.trim() : '';
    if (!parameter) continue;
    cleanLabs.push({
      parameter: parameter.slice(0, 120),
      value: (typeof lab.value === 'string' ? lab.value : '').trim().slice(0, 120),
      referenceRange: (typeof lab.referenceRange === 'string' ? lab.referenceRange : '')
        .trim()
        .slice(0, 120),
      ...(lab.flag ? { flag: lab.flag } : {}),
    });
  }

  const guidelineRefs = Array.isArray(question.guidelineReferences)
    ? question.guidelineReferences
    : [];
  if (guidelineRefs.length > 20) {
    issues.push(`guidelineReferences exceeds maximum of 20 items (got ${guidelineRefs.length}).`);
  }
  const cleanGuidelineRefs: string[] = [];
  guidelineRefs.forEach((ref, i) => {
    if (typeof ref !== 'string') {
      issues.push(`guidelineReferences[${i}] must be a string.`);
      return;
    }
    const trimmed = ref.trim();
    if (!trimmed) return;
    if (trimmed.length > 300) {
      issues.push(`guidelineReferences[${i}] exceeds 300 characters.`);
    } else {
      cleanGuidelineRefs.push(trimmed);
    }
  });

  const trialRefs = Array.isArray(question.clinicalTrialReferences)
    ? question.clinicalTrialReferences
    : [];
  if (trialRefs.length > 20) {
    issues.push(`clinicalTrialReferences exceeds maximum of 20 items (got ${trialRefs.length}).`);
  }
  const cleanTrialRefs: string[] = [];
  trialRefs.forEach((ref, i) => {
    if (typeof ref !== 'string') {
      issues.push(`clinicalTrialReferences[${i}] must be a string.`);
      return;
    }
    const trimmed = ref.trim();
    if (!trimmed) return;
    if (trimmed.length > 300) {
      issues.push(`clinicalTrialReferences[${i}] exceeds 300 characters.`);
    } else {
      cleanTrialRefs.push(trimmed);
    }
  });

  const lastReviewedDate =
    typeof question.lastReviewedDate === 'string' && question.lastReviewedDate.trim()
      ? question.lastReviewedDate.trim()
      : new Date().toISOString().slice(0, 10);
  if (lastReviewedDate.length > 32) {
    issues.push('lastReviewedDate exceeds maximum length of 32 characters.');
  }

  const reviewNotes = typeof question.reviewNotes === 'string' ? question.reviewNotes.trim() : '';
  if (reviewNotes.length > 1000) {
    issues.push(`reviewNotes exceeds maximum length of 1000 characters (got ${reviewNotes.length}).`);
  }

  const evidenceVersion =
    typeof question.evidenceVersion === 'string' ? question.evidenceVersion.trim() : undefined;
  if (evidenceVersion && evidenceVersion.length > 40) {
    issues.push('evidenceVersion exceeds maximum length of 40 characters.');
  }

  if (Array.isArray(question.evidenceProvenance) && question.evidenceProvenance.length > 15) {
    issues.push(
      `evidenceProvenance exceeds maximum of 15 entries (got ${question.evidenceProvenance.length}).`
    );
  }

  if (Array.isArray(question.approvalHistory) && question.approvalHistory.length > 25) {
    issues.push(
      `approvalHistory exceeds maximum of 25 entries (got ${question.approvalHistory.length}).`
    );
  }

  if (issues.length > 0) {
    throw new DraftSchemaValidationError(issues);
  }

  const resolvedStatus: QuestionVerificationStatus =
    question.verificationStatus &&
    ALLOWED_PENDING_DRAFT_STATUSES.includes(question.verificationStatus)
      ? question.verificationStatus
      : 'Needs Expert Review';

  const cleanOptions = question.options.map((o) => o.trim()) as [
    string,
    string,
    string,
    string,
    string,
  ];

  const cleanExplanation = stripUndefinedDeep({
    correctRationale: expl.correctRationale.trim(),
    optionBreakdowns: expl.optionBreakdowns.map((b) => b.trim()) as [
      string,
      string,
      string,
      string,
      string,
    ],
    pathophysiology: (typeof expl.pathophysiology === 'string' ? expl.pathophysiology : '').trim(),
    clinicalReasoning: (
      typeof expl.clinicalReasoning === 'string' ? expl.clinicalReasoning : ''
    ).trim(),
    kdigoRecommendation: (
      typeof expl.kdigoRecommendation === 'string' ? expl.kdigoRecommendation : ''
    ).trim(),
    europeanAndAmericanGuidelines: (
      typeof expl.europeanAndAmericanGuidelines === 'string'
        ? expl.europeanAndAmericanGuidelines
        : ''
    ).trim(),
    supportingTrials: (
      typeof expl.supportingTrials === 'string' ? expl.supportingTrials : ''
    ).trim(),
    examPearls: Array.isArray(expl.examPearls)
      ? expl.examPearls.map((p) => String(p).trim()).filter(Boolean)
      : [],
    takeHomeMessage: expl.takeHomeMessage.trim(),
    references: Array.isArray(expl.references)
      ? expl.references.slice(0, 15).map((r) => ({
          citation: String(r?.citation || '').trim(),
          year: String(r?.year || '').trim(),
          doiOrPmid: String(r?.doiOrPmid || '').trim(),
          url: String(r?.url || '').trim(),
        }))
      : [],
  });

  if (Object.keys(cleanExplanation).length > 20) {
    throw new DraftSchemaValidationError([
      'explanation map exceeds maximum of 20 keys enforced by Firestore rules.',
    ]);
  }

  const cleanProvenance: EvidenceSourceRecord[] | undefined =
    Array.isArray(question.evidenceProvenance) && question.evidenceProvenance.length > 0
      ? question.evidenceProvenance.slice(0, 15).map((ev) => ({
          id: String(ev.id || '').slice(0, 128),
          title: String(ev.title || '').slice(0, 300),
          sourceType: ev.sourceType,
          publicationStatus: ev.publicationStatus,
          year: String(ev.year || '').slice(0, 20),
          publisher: String(ev.publisher || '').slice(0, 150),
          url: String(ev.url || '').slice(0, 500),
          doiOrPmid: String(ev.doiOrPmid || '').slice(0, 200),
          lastReviewedDate: String(ev.lastReviewedDate || '').slice(0, 32),
        }))
      : undefined;

  const cleanHistory: ApprovalHistoryEntry[] | undefined =
    Array.isArray(question.approvalHistory) && question.approvalHistory.length > 0
      ? question.approvalHistory.slice(0, 25).map((h) => ({
          action: h.action,
          actorEmail: String(h.actorEmail || '').slice(0, 150),
          actorUid: String(h.actorUid || '').slice(0, 128),
          timestampIso: String(h.timestampIso || '').slice(0, 40),
          evidenceVersion: String(h.evidenceVersion || '').slice(0, 40),
          notes: String(h.notes || '').slice(0, 500),
        }))
      : undefined;

  const cleanQc: QualityCheckResult | undefined = question.qualityReport
    ? stripUndefinedDeep({
        passed: Boolean(question.qualityReport.passed),
        passedCount: Number(question.qualityReport.passedCount || 0),
        totalChecks: Number(question.qualityReport.totalChecks || 0),
        warnings: (question.qualityReport.warnings || [])
          .slice(0, 20)
          .map((s) => String(s).slice(0, 300)),
        errors: (question.qualityReport.errors || [])
          .slice(0, 20)
          .map((s) => String(s).slice(0, 300)),
        duplicateScore: Number(question.qualityReport.duplicateScore || 0),
        ...(question.qualityReport.nearestExistingId
          ? {
              nearestExistingId: String(question.qualityReport.nearestExistingId).slice(0, 128),
            }
          : {}),
        verifiedCitations: (question.qualityReport.verifiedCitations || [])
          .slice(0, 20)
          .map((s) => String(s).slice(0, 150)),
        checks: (question.qualityReport.checks || []).slice(0, 12).map((c) => ({
          name: String(c.name || '').slice(0, 100),
          status: c.status,
          message: String(c.message || '').slice(0, 300),
        })),
      })
    : undefined;

  if (cleanQc && Object.keys(cleanQc).length > 12) {
    throw new DraftSchemaValidationError([
      'qualityReport map exceeds maximum of 12 keys enforced by Firestore rules.',
    ]);
  }

  const cleanGenerationMetadata = question.generationMetadata
    ? stripUndefinedDeep({
        model: String(question.generationMetadata.model || '').slice(0, 80),
        generatedAtIso: String(question.generationMetadata.generatedAtIso || '').slice(0, 40),
        topic: String(question.generationMetadata.topic || topic).slice(0, 100),
        subtopic: String(question.generationMetadata.subtopic || '').slice(0, 150),
        difficulty: question.generationMetadata.difficulty || question.difficulty,
        requestedCount: Number(question.generationMetadata.requestedCount || 1),
        evidenceFilter: String(question.generationMetadata.evidenceFilter || '').slice(0, 80),
        clinicalFocus: String(question.generationMetadata.clinicalFocus || '').slice(0, 400),
        generatorRequestId: String(
          question.generationMetadata.generatorRequestId || ''
        ).slice(0, 128),
        ...(question.generationMetadata.curriculumDomainId
          ? {
              curriculumDomainId: String(
                question.generationMetadata.curriculumDomainId
              ).slice(0, 80),
            }
          : {}),
        ...(question.generationMetadata.questionType
          ? { questionType: question.generationMetadata.questionType }
          : {}),
        ...(question.generationMetadata.learningObjective
          ? {
              learningObjective: String(
                question.generationMetadata.learningObjective
              ).slice(0, 300),
            }
          : {}),
      })
    : undefined;

  if (cleanGenerationMetadata && Object.keys(cleanGenerationMetadata).length > 12) {
    throw new DraftSchemaValidationError([
      'generationMetadata map exceeds maximum of 12 keys enforced by Firestore rules.',
    ]);
  }

  const payload = stripUndefinedDeep<Record<string, unknown>>({
    id: rawId,
    topic,
    subtopic: subtopic || topic,
    difficulty: question.difficulty,
    stem,
    labs: cleanLabs,
    options: cleanOptions,
    correctIndex: question.correctIndex,
    explanation: cleanExplanation,
    guidelineReferences: cleanGuidelineRefs,
    clinicalTrialReferences: cleanTrialRefs,
    lastReviewedDate,
    verificationStatus: resolvedStatus,
    reviewedBy: '',
    reviewNotes,
    published: false,
    isAiGenerated: true,
    ...(evidenceVersion ? { evidenceVersion } : {}),
    ...(cleanGenerationMetadata ? { generationMetadata: cleanGenerationMetadata } : {}),
    ...(cleanProvenance ? { evidenceProvenance: cleanProvenance } : {}),
    ...(cleanQc ? { qualityReport: cleanQc } : {}),
    ...(cleanHistory ? { approvalHistory: cleanHistory } : {}),
    createdBy: authorUid,
  });

  const extraKeys = Object.keys(payload).filter(
    (k) => !ALLOWED_QUESTION_DOC_KEYS.has(k)
  );
  if (extraKeys.length > 0) {
    throw new DraftSchemaValidationError([
      `Payload contains disallowed Firestore keys: ${extraKeys.join(', ')}`,
    ]);
  }

  const estimatedBytes = estimateUtf8Bytes({
    ...payload,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  });

  if (estimatedBytes > SAFE_FIRESTORE_DRAFT_MAX_BYTES) {
    throw new DraftSizeLimitError(estimatedBytes, SAFE_FIRESTORE_DRAFT_MAX_BYTES);
  }

  const localQuestion: Question = {
    ...question,
    id: rawId,
    topic: topic as Question['topic'],
    subtopic: subtopic || topic,
    stem,
    labs: cleanLabs,
    options: cleanOptions,
    explanation: cleanExplanation as Question['explanation'],
    guidelineReferences: cleanGuidelineRefs,
    clinicalTrialReferences: cleanTrialRefs,
    lastReviewedDate,
    verificationStatus: resolvedStatus,
    reviewedBy: undefined,
    reviewNotes,
    published: false,
    isAiGenerated: true,
    isCustom: true,
    ...(evidenceVersion ? { evidenceVersion } : {}),
    ...(cleanProvenance ? { evidenceProvenance: cleanProvenance } : {}),
    ...(cleanQc ? { qualityReport: cleanQc } : {}),
    ...(cleanHistory ? { approvalHistory: cleanHistory } : {}),
  };

  return {
    id: rawId,
    payload,
    estimatedBytes,
    localQuestion,
  };
}

export interface PersistDraftResult {
  savedQuestion: Question;
  docPath: string;
  estimatedBytes: number;
  verifiedFromServer: true;
}

export interface FirestoreDraftPersistenceDeps {
  dbInstance: Firestore;
  docFn: (firestore: Firestore, path: string, ...pathSegments: string[]) => DocumentReference<DocumentData>;
  runTransactionFn: <T>(
    firestore: Firestore,
    updateFunction: (transaction: Transaction) => Promise<T>
  ) => Promise<T>;
  getDocFromServerFn: (reference: DocumentReference<DocumentData>) => Promise<{
    exists: () => boolean;
    id: string;
    data: () => DocumentData | undefined;
  }>;
  serverTimestampFn: () => unknown;
}

function getDefaultFirestoreDeps(): FirestoreDraftPersistenceDeps {
  return {
    dbInstance: db,
    docFn: doc,
    runTransactionFn: runTransaction,
    getDocFromServerFn: getDocFromServer,
    serverTimestampFn: serverTimestamp,
  };
}

export async function persistNewAiQuestionDraftToFirestore(
  params: {
    question: Question;
    authorUid: string;
    emailVerified: boolean;
    isAdminAuthorized: boolean;
  },
  deps: FirestoreDraftPersistenceDeps = getDefaultFirestoreDeps()
): Promise<PersistDraftResult> {
  if (!params.authorUid || !params.emailVerified) {
    throw new Error('Verified Firebase authentication session required to persist AI drafts.');
  }
  if (!params.isAdminAuthorized) {
    throw new Error(
      `Administrator authorization required (signed in as ${
        auth.currentUser?.email || BOOTSTRAPPED_ADMIN_EMAIL
      } or delegated reviewer).`
    );
  }

  const { id, payload, estimatedBytes, localQuestion } = validateAndBuildNewAiDraftPayload(
    params.question,
    params.authorUid
  );
  const docPath = `questions/${id}`;
  const questionRef = deps.docFn(deps.dbInstance, 'questions', id);

  // Atomic create-if-absent transaction: fails with DuplicateDraftIdError if document already exists
  await deps.runTransactionFn(deps.dbInstance, async (tx) => {
    const existingSnap = await tx.get(questionRef);
    if (existingSnap.exists()) {
      throw new DuplicateDraftIdError(id);
    }
    tx.set(questionRef, {
      ...payload,
      createdAt: deps.serverTimestampFn(),
      updatedAt: deps.serverTimestampFn(),
    });
  });

  // Read-back durability verification directly from Firestore server
  const serverSnap = await deps.getDocFromServerFn(questionRef);
  if (!serverSnap.exists()) {
    throw new DraftDurabilityVerificationError(
      id,
      'Document was missing from Firestore server immediately after transaction commit.'
    );
  }

  const serverData = serverSnap.data();
  if (!serverData) {
    throw new DraftDurabilityVerificationError(
      id,
      'Firestore server returned an empty document body after transaction commit.'
    );
  }

  const optionsMatch =
    Array.isArray(serverData.options) &&
    serverData.options.length === 5 &&
    (payload.options as string[]).every((opt, idx) => serverData.options[idx] === opt);

  const serverStatus = serverData.verificationStatus;
  const isValidPendingStatus =
    serverStatus === 'Needs Expert Review' || serverStatus === 'AI-Generated Draft';

  const hasInventedReviewer =
    typeof serverData.reviewedBy === 'string' && serverData.reviewedBy.trim().length > 0;

  if (
    serverSnap.id !== id ||
    serverData.id !== id ||
    serverData.stem !== payload.stem ||
    serverData.correctIndex !== payload.correctIndex ||
    !optionsMatch ||
    serverData.isAiGenerated !== true ||
    serverData.published !== false ||
    !isValidPendingStatus ||
    hasInventedReviewer
  ) {
    throw new DraftDurabilityVerificationError(
      id,
      'Server read-back fields or draft governance flags did not match the expected unverified AI draft state.'
    );
  }

  return {
    savedQuestion: localQuestion,
    docPath,
    estimatedBytes,
    verifiedFromServer: true,
  };
}
