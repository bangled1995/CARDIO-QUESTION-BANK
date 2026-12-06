import {
  doc,
  getDocFromServer,
  runTransaction,
  serverTimestamp,
  Timestamp,
  type DocumentData,
  type DocumentReference,
  type Firestore,
  type Transaction,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  ESENEPH_TOPICS,
  type ApprovalHistoryEntry,
  type EvidenceSourceRecord,
  type LabValue,
  type QualityCheckResult,
  type Question,
  type QuestionVerificationStatus,
} from '../types/nephrology';
import {
  ALLOWED_DIFFICULTIES,
  DraftSchemaValidationError,
  DraftSizeLimitError,
  estimateUtf8Bytes,
  SAFE_FIRESTORE_DRAFT_MAX_BYTES,
  stripUndefinedDeep,
  VALID_FIRESTORE_ID_REGEX,
} from './aiDraftFirestorePersistence';

export const ALLOWED_QUESTION_DOC_KEYS = new Set<string>([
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

export type SpecialistReviewDecision =
  | 'approve'
  | 'reject'
  | 'return_for_revision'
  | 'flag_guideline'
  | 'save_edits'
  | 'unpublish';

export interface AuthenticatedReviewerIdentity {
  uid: string;
  email: string;
  emailVerified: boolean;
  isAdminAuthorized: boolean;
}

export class ConcurrentQuestionEditError extends Error {
  readonly code = 'concurrent-question-edit';
  readonly questionId: string;

  constructor(questionId: string, message?: string) {
    super(
      message ||
        `Question "${questionId}" was modified in Firestore by another reviewer session. Reload the latest version before committing changes.`
    );
    this.name = 'ConcurrentQuestionEditError';
    this.questionId = questionId;
  }
}

export class SpecialistApprovalRuleError extends Error {
  readonly code = 'specialist-approval-rule-violation';

  constructor(message: string) {
    super(message);
    this.name = 'SpecialistApprovalRuleError';
  }
}

export class SpecialistDurabilityVerificationError extends Error {
  readonly code = 'specialist-durability-verification-failed';
  readonly questionId: string;

  constructor(questionId: string, reason: string) {
    super(`Firestore verification failed after saving "${questionId}": ${reason}`);
    this.name = 'SpecialistDurabilityVerificationError';
    this.questionId = questionId;
  }
}

export interface SpecialistPersistenceDeps {
  dbInstance: Firestore;
  docFn: (
    firestore: Firestore,
    path: string,
    ...pathSegments: string[]
  ) => DocumentReference<DocumentData>;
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

function getDefaultSpecialistDeps(): SpecialistPersistenceDeps {
  return {
    dbInstance: db,
    docFn: doc,
    runTransactionFn: runTransaction,
    getDocFromServerFn: getDocFromServer,
    serverTimestampFn: serverTimestamp,
  };
}

export function sanitizeQuestionDocId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
  return cleaned;
}

export function assertAuthenticatedReviewer(
  reviewer: AuthenticatedReviewerIdentity
): { uid: string; email: string } {
  if (!reviewer || !reviewer.uid || !reviewer.emailVerified) {
    throw new SpecialistApprovalRuleError(
      'Verified Firebase authentication session is required for specialist review actions.'
    );
  }
  if (!reviewer.isAdminAuthorized) {
    throw new SpecialistApprovalRuleError(
      'Authorized administrator or delegated specialist reviewer permissions are required.'
    );
  }
  const uid = reviewer.uid.trim();
  const email = reviewer.email.trim();
  if (!VALID_FIRESTORE_ID_REGEX.test(uid)) {
    throw new SpecialistApprovalRuleError('Authenticated Firebase UID is invalid.');
  }
  if (email.length < 3 || !email.includes('@')) {
    throw new SpecialistApprovalRuleError(
      'Authenticated Firebase email identity is missing; cannot stamp verified reviewer attribution.'
    );
  }
  return { uid, email: email.slice(0, 150) };
}

function compactApprovalHistory(
  existingHistory: ApprovalHistoryEntry[],
  newEntry: ApprovalHistoryEntry,
  maxEntries = 25
): ApprovalHistoryEntry[] {
  const combined = [...existingHistory, newEntry].filter(
    (h) => h && typeof h === 'object' && typeof h.action === 'string'
  );
  if (combined.length <= maxEntries) {
    return combined;
  }
  // Keep initial creation event + newest entries without overflowing Firestore rules limit of 25
  const first = combined[0];
  const tail = combined.slice(-(maxEntries - 1));
  return [first, ...tail];
}

function normalizeServerApprovalHistory(raw: unknown): ApprovalHistoryEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((h): h is Record<string, unknown> => Boolean(h && typeof h === 'object'))
    .map((h) => ({
      action: (h.action as ApprovalHistoryEntry['action']) || 'Edited',
      actorEmail: String(h.actorEmail || '').slice(0, 150),
      actorUid: String(h.actorUid || '').slice(0, 128),
      timestampIso: String(h.timestampIso || '').slice(0, 40),
      evidenceVersion: String(h.evidenceVersion || '').slice(0, 40),
      notes: String(h.notes || '').slice(0, 500),
    }));
}

function extractUpdatedAtMs(val: unknown): number | null {
  if (val instanceof Timestamp) return val.toMillis();
  if (val && typeof val === 'object' && 'toMillis' in val && typeof (val as { toMillis: () => number }).toMillis === 'function') {
    return (val as { toMillis: () => number }).toMillis();
  }
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  return null;
}

export function buildValidatedQuestionMutationPayload(params: {
  question: Question;
  decision: SpecialistReviewDecision;
  reviewerUid: string;
  reviewerEmail: string;
  notes?: string;
  existingServerData?: DocumentData;
  nowIso?: string;
}): {
  id: string;
  mutableFields: Record<string, unknown>;
  localQuestion: Question;
  estimatedBytes: number;
} {
  const q = params.question;
  const nowIso = params.nowIso || new Date().toISOString();
  const today = nowIso.slice(0, 10);
  const id = sanitizeQuestionDocId(q.id);
  const issues: string[] = [];

  if (!id || !VALID_FIRESTORE_ID_REGEX.test(id)) {
    issues.push(`Invalid question id "${q.id}".`);
  }

  const topic = typeof q.topic === 'string' ? q.topic.trim() : '';
  if (!topic || topic.length > 100 || !ESENEPH_TOPICS.includes(topic as (typeof ESENEPH_TOPICS)[number])) {
    issues.push(`Unrecognized ESENeph topic "${topic}".`);
  }

  const subtopic = (typeof q.subtopic === 'string' ? q.subtopic.trim() : topic).slice(0, 150);
  if (!ALLOWED_DIFFICULTIES.includes(q.difficulty)) {
    issues.push(`Invalid difficulty "${String(q.difficulty)}".`);
  }

  const stem = typeof q.stem === 'string' ? q.stem.trim() : '';
  if (stem.length < 10 || stem.length > 4000) {
    issues.push(`Stem must be 10–4000 characters (got ${stem.length}).`);
  }

  if (!Array.isArray(q.options) || q.options.length !== 5) {
    issues.push('Question must have exactly 5 options (A–E).');
  } else {
    q.options.forEach((opt, i) => {
      const clean = typeof opt === 'string' ? opt.trim() : '';
      if (clean.length < 1 || clean.length > 600) {
        issues.push(`Option ${i + 1} must be 1–600 characters.`);
      }
    });
  }

  if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 4) {
    issues.push('correctIndex must be an integer 0..4.');
  }

  const exp = q.explanation;
  if (!exp || typeof exp !== 'object') {
    issues.push('explanation is required.');
  } else {
    if (!exp.correctRationale?.trim()) issues.push('explanation.correctRationale is required.');
    if (!Array.isArray(exp.optionBreakdowns) || exp.optionBreakdowns.length !== 5) {
      issues.push('explanation.optionBreakdowns must have 5 entries.');
    }
    if (!exp.takeHomeMessage?.trim()) issues.push('explanation.takeHomeMessage is required.');
  }

  if (issues.length > 0) {
    throw new DraftSchemaValidationError(issues);
  }

  // Enforce strict decision -> governance state mapping
  // NEVER trust an editable client `reviewedBy` value on decision actions
  const serverStatus = params.existingServerData?.verificationStatus as QuestionVerificationStatus | undefined;
  const requestedStatus = q.verificationStatus || serverStatus || 'Needs Expert Review';

  let resolvedStatus: QuestionVerificationStatus;
  let resolvedPublished: boolean;
  let resolvedReviewedBy: string;
  let historyAction: ApprovalHistoryEntry['action'];
  let resolvedNotes = (params.notes ?? q.reviewNotes ?? '').trim();

  if (params.decision === 'approve') {
    resolvedStatus = 'Verified & Approved';
    resolvedPublished = true;
    resolvedReviewedBy = params.reviewerEmail;
    historyAction = 'Approved & Published';
    resolvedNotes = resolvedNotes.replace(/\[REJECTED\]\s*/gi, '').trim();
  } else if (params.decision === 'reject') {
    resolvedStatus = 'Draft / Unverified';
    resolvedPublished = false;
    resolvedReviewedBy = '';
    historyAction = 'Rejected / Held';
    const cleanReason =
      resolvedNotes.replace(/^\[REJECTED\]\s*/i, '').trim() ||
      'Rejected by specialist reviewer; held unpublished.';
    resolvedNotes = `[REJECTED] ${cleanReason}`.slice(0, 1000);
  } else if (params.decision === 'return_for_revision') {
    resolvedStatus = 'Needs Expert Review';
    resolvedPublished = false;
    resolvedReviewedBy = '';
    historyAction = 'Edited';
    resolvedNotes =
      resolvedNotes.replace(/\[REJECTED\]\s*/gi, '').trim() ||
      'Returned for specialist revision; held unpublished until re-approved.';
  } else if (params.decision === 'flag_guideline') {
    resolvedStatus = 'Requires Guideline Review';
    resolvedPublished = false;
    resolvedReviewedBy = '';
    historyAction = 'Flagged for Guideline Update';
    resolvedNotes =
      resolvedNotes.replace(/\[REJECTED\]\s*/gi, '').trim() ||
      'Flagged for primary guideline review; held unpublished.';
  } else if (params.decision === 'unpublish') {
    resolvedStatus =
      requestedStatus === 'Verified & Approved' ? 'Needs Expert Review' : requestedStatus;
    resolvedPublished = false;
    resolvedReviewedBy = '';
    historyAction = 'Edited';
    resolvedNotes = resolvedNotes || 'Unpublished from learners by specialist reviewer.';
  } else {
    // 'save_edits': NEVER silently publish an unapproved item; keep draft unpublished unless explicit 'approve' is used,
    // and never preserve published=true on non-approved statuses.
    if (requestedStatus === 'Verified & Approved' && q.published === true) {
      throw new SpecialistApprovalRuleError(
        'Publishing a question requires explicit specialist approval ("Approve & Publish"). Use decision="approve" rather than "save_edits".'
      );
    }
    resolvedStatus =
      requestedStatus === 'Verified & Approved' ? 'Needs Expert Review' : requestedStatus;
    resolvedPublished = false;
    resolvedReviewedBy = '';
    historyAction = 'Edited';
  }

  const baseServerHistory = params.existingServerData
    ? normalizeServerApprovalHistory(params.existingServerData.approvalHistory)
    : normalizeServerApprovalHistory(q.approvalHistory);

  const historyEntry: ApprovalHistoryEntry = {
    action: historyAction,
    actorEmail: params.reviewerEmail,
    actorUid: params.reviewerUid,
    timestampIso: nowIso,
    evidenceVersion: (q.evidenceVersion || today).slice(0, 40),
    notes: (
      resolvedNotes ||
      (historyAction === 'Approved & Published'
        ? 'Human specialist verified accuracy and published.'
        : 'Specialist review update.')
    ).slice(0, 500),
  };

  const mergedHistory = compactApprovalHistory(baseServerHistory, historyEntry, 25);

  const cleanLabs: LabValue[] = (q.labs || [])
    .filter((l) => l && l.parameter?.trim())
    .slice(0, 20)
    .map((l) => ({
      parameter: l.parameter.trim().slice(0, 120),
      value: (l.value || '').trim().slice(0, 120),
      referenceRange: (l.referenceRange || '').trim().slice(0, 120),
      ...(l.flag ? { flag: l.flag } : {}),
    }));

  const cleanOptions = q.options.map((o) => o.trim().slice(0, 600)) as [
    string,
    string,
    string,
    string,
    string,
  ];
  const letters = ['A', 'B', 'C', 'D', 'E'] as const;
  const cleanBreakdowns = exp.optionBreakdowns.map(
    (b, idx) => (b || '').trim() || `Option ${letters[idx]}: ${cleanOptions[idx]}`
  ) as [string, string, string, string, string];

  const cleanExplanation = stripUndefinedDeep({
    correctRationale: (exp.correctRationale || '').trim(),
    optionBreakdowns: cleanBreakdowns,
    pathophysiology: (exp.pathophysiology || '').trim(),
    clinicalReasoning: (exp.clinicalReasoning || '').trim(),
    kdigoRecommendation: (exp.kdigoRecommendation || '').trim(),
    europeanAndAmericanGuidelines: (exp.europeanAndAmericanGuidelines || '').trim(),
    supportingTrials: (exp.supportingTrials || '').trim(),
    examPearls: (exp.examPearls || []).map((p) => String(p).trim()).filter(Boolean).slice(0, 12),
    takeHomeMessage: (exp.takeHomeMessage || '').trim(),
    references: (exp.references || []).slice(0, 15).map((r) => ({
      citation: String(r?.citation || '').trim(),
      year: String(r?.year || '').trim(),
      doiOrPmid: String(r?.doiOrPmid || '').trim(),
      url: String(r?.url || '').trim(),
    })),
  });

  if (Object.keys(cleanExplanation).length > 20) {
    throw new DraftSchemaValidationError(['explanation exceeds 20 keys allowed by Firestore rules.']);
  }

  const cleanGuidelineRefs = (q.guidelineReferences || [])
    .map((s) => String(s).trim().slice(0, 300))
    .filter(Boolean)
    .slice(0, 20);
  const cleanTrialRefs = (q.clinicalTrialReferences || [])
    .map((s) => String(s).trim().slice(0, 300))
    .filter(Boolean)
    .slice(0, 20);

  const cleanProvenance: EvidenceSourceRecord[] | undefined =
    q.evidenceProvenance && q.evidenceProvenance.length > 0
      ? q.evidenceProvenance.slice(0, 15).map((ev) => ({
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

  const cleanQc: QualityCheckResult | undefined = q.qualityReport
    ? stripUndefinedDeep({
        passed: Boolean(q.qualityReport.passed),
        passedCount: Number(q.qualityReport.passedCount || 0),
        totalChecks: Number(q.qualityReport.totalChecks || 0),
        warnings: (q.qualityReport.warnings || []).slice(0, 20).map((s) => String(s).slice(0, 300)),
        errors: (q.qualityReport.errors || []).slice(0, 20).map((s) => String(s).slice(0, 300)),
        duplicateScore: Number(q.qualityReport.duplicateScore || 0),
        ...(q.qualityReport.nearestExistingId
          ? { nearestExistingId: String(q.qualityReport.nearestExistingId).slice(0, 128) }
          : {}),
        verifiedCitations: (q.qualityReport.verifiedCitations || [])
          .slice(0, 20)
          .map((s) => String(s).slice(0, 150)),
        checks: (q.qualityReport.checks || []).slice(0, 12).map((c) => ({
          name: String(c.name || '').slice(0, 100),
          status: c.status,
          message: String(c.message || '').slice(0, 300),
        })),
      })
    : undefined;

  const cleanGenerationMetadata = q.generationMetadata
    ? stripUndefinedDeep({
        model: String(q.generationMetadata.model || '').slice(0, 80),
        generatedAtIso: String(q.generationMetadata.generatedAtIso || '').slice(0, 40),
        topic: String(q.generationMetadata.topic || topic).slice(0, 100),
        subtopic: String(q.generationMetadata.subtopic || '').slice(0, 150),
        difficulty: q.generationMetadata.difficulty || q.difficulty,
        requestedCount: Number(q.generationMetadata.requestedCount || 1),
        evidenceFilter: String(q.generationMetadata.evidenceFilter || '').slice(0, 80),
        clinicalFocus: String(q.generationMetadata.clinicalFocus || '').slice(0, 400),
        generatorRequestId: String(q.generationMetadata.generatorRequestId || '').slice(0, 128),
        ...(q.generationMetadata.curriculumDomainId
          ? { curriculumDomainId: String(q.generationMetadata.curriculumDomainId).slice(0, 80) }
          : {}),
        ...(q.generationMetadata.questionType ? { questionType: q.generationMetadata.questionType } : {}),
        ...(q.generationMetadata.learningObjective
          ? { learningObjective: String(q.generationMetadata.learningObjective).slice(0, 300) }
          : {}),
      })
    : undefined;

  const mutableFields = stripUndefinedDeep<Record<string, unknown>>({
    topic,
    subtopic: subtopic || topic,
    difficulty: q.difficulty,
    stem,
    labs: cleanLabs,
    options: cleanOptions,
    correctIndex: q.correctIndex,
    explanation: cleanExplanation,
    guidelineReferences: cleanGuidelineRefs,
    clinicalTrialReferences: cleanTrialRefs,
    lastReviewedDate: today,
    verificationStatus: resolvedStatus,
    reviewedBy: resolvedReviewedBy,
    reviewNotes: resolvedNotes.slice(0, 1000),
    published: resolvedPublished,
    isAiGenerated: Boolean(q.isAiGenerated),
    ...(q.evidenceVersion ? { evidenceVersion: String(q.evidenceVersion).slice(0, 40) } : {}),
    ...(cleanGenerationMetadata ? { generationMetadata: cleanGenerationMetadata } : {}),
    ...(cleanProvenance ? { evidenceProvenance: cleanProvenance } : {}),
    ...(cleanQc ? { qualityReport: cleanQc } : {}),
    approvalHistory: mergedHistory,
  });

  const extraKeys = Object.keys(mutableFields).filter((k) => !ALLOWED_QUESTION_DOC_KEYS.has(k));
  if (extraKeys.length > 0) {
    throw new DraftSchemaValidationError([
      `Unsupported Firestore fields detected: ${extraKeys.join(', ')}`,
    ]);
  }

  const estimatedBytes = estimateUtf8Bytes({
    id,
    ...mutableFields,
    createdBy: params.reviewerUid,
    createdAt: nowIso,
    updatedAt: nowIso,
  });
  if (estimatedBytes > SAFE_FIRESTORE_DRAFT_MAX_BYTES) {
    throw new DraftSizeLimitError(estimatedBytes, SAFE_FIRESTORE_DRAFT_MAX_BYTES);
  }

  const localQuestion: Question = {
    ...q,
    id,
    topic: topic as Question['topic'],
    subtopic: subtopic || topic,
    stem,
    labs: cleanLabs,
    options: cleanOptions,
    explanation: cleanExplanation as Question['explanation'],
    guidelineReferences: cleanGuidelineRefs,
    clinicalTrialReferences: cleanTrialRefs,
    lastReviewedDate: today,
    verificationStatus: resolvedStatus,
    reviewedBy: resolvedReviewedBy || undefined,
    reviewNotes: resolvedNotes.slice(0, 1000),
    published: resolvedPublished,
    isAiGenerated: Boolean(q.isAiGenerated),
    isCustom: true,
    ...(cleanProvenance ? { evidenceProvenance: cleanProvenance } : {}),
    ...(cleanQc ? { qualityReport: cleanQc } : {}),
    approvalHistory: mergedHistory,
  };

  return { id, mutableFields, localQuestion, estimatedBytes };
}

export interface SpecialistCommitResult {
  savedQuestion: Question;
  docPath: string;
  operation: 'create' | 'update';
  estimatedBytes: number;
  verifiedFromServer: true;
  stampedReviewerEmail: string;
}

export async function commitSpecialistQuestionDecisionToFirestore(
  params: {
    question: Question;
    decision: SpecialistReviewDecision;
    reviewer: AuthenticatedReviewerIdentity;
    notes?: string;
    expectedUpdatedAtMs?: number | null;
    expectedApprovalHistoryLength?: number | null;
  },
  deps: SpecialistPersistenceDeps = getDefaultSpecialistDeps()
): Promise<SpecialistCommitResult> {
  const { uid, email } = assertAuthenticatedReviewer(params.reviewer);
  const id = sanitizeQuestionDocId(params.question.id);
  if (!id || !VALID_FIRESTORE_ID_REGEX.test(id)) {
    throw new DraftSchemaValidationError([`Invalid question id "${params.question.id}".`]);
  }

  const docPath = `questions/${id}`;
  const questionRef = deps.docFn(deps.dbInstance, 'questions', id);
  const nowIso = new Date().toISOString();

  let committedResult: {
    operation: 'create' | 'update';
    mutableFields: Record<string, unknown>;
    localQuestion: Question;
    estimatedBytes: number;
  } | null = null;

  await deps.runTransactionFn(deps.dbInstance, async (tx) => {
    const existingSnap = await tx.get(questionRef);
    const exists = existingSnap.exists();
    const existingData = exists ? existingSnap.data() : undefined;

    if (exists && existingData) {
      if (
        typeof params.expectedApprovalHistoryLength === 'number' &&
        Array.isArray(existingData.approvalHistory) &&
        existingData.approvalHistory.length !== params.expectedApprovalHistoryLength
      ) {
        throw new ConcurrentQuestionEditError(
          id,
          `Concurrent review conflict detected for "${id}": server approvalHistory has ${existingData.approvalHistory.length} entries while editor held ${params.expectedApprovalHistoryLength}.`
        );
      }
      const liveUpdatedMs = extractUpdatedAtMs(existingData.updatedAt);
      if (
        typeof params.expectedUpdatedAtMs === 'number' &&
        liveUpdatedMs !== null &&
        liveUpdatedMs > params.expectedUpdatedAtMs + 500
      ) {
        throw new ConcurrentQuestionEditError(id);
      }
    }

    const built = buildValidatedQuestionMutationPayload({
      question: params.question,
      decision: params.decision,
      reviewerUid: uid,
      reviewerEmail: email,
      notes: params.notes,
      existingServerData: existingData,
      nowIso,
    });

    if (exists) {
      tx.update(questionRef, {
        ...built.mutableFields,
        updatedAt: deps.serverTimestampFn(),
      });
      committedResult = { operation: 'update', ...built };
    } else {
      tx.set(questionRef, {
        id: built.id,
        ...built.mutableFields,
        createdBy: uid,
        createdAt: deps.serverTimestampFn(),
        updatedAt: deps.serverTimestampFn(),
      });
      committedResult = { operation: 'create', ...built };
    }
  });

  if (!committedResult) {
    throw new SpecialistDurabilityVerificationError(id, 'Transaction did not produce a result.');
  }

  const verifiedSnap = await deps.getDocFromServerFn(questionRef);
  if (!verifiedSnap.exists()) {
    throw new SpecialistDurabilityVerificationError(
      id,
      'Document was not found on Firestore server immediately after transaction commit.'
    );
  }
  const serverData = verifiedSnap.data();
  if (!serverData) {
    throw new SpecialistDurabilityVerificationError(id, 'Firestore server returned empty document.');
  }

  const finalResult: {
    operation: 'create' | 'update';
    mutableFields: Record<string, unknown>;
    localQuestion: Question;
    estimatedBytes: number;
  } = committedResult;

  const expectedHistoryLen = Array.isArray(finalResult.localQuestion.approvalHistory)
    ? finalResult.localQuestion.approvalHistory.length
    : 0;
  const serverHistoryLen = Array.isArray(serverData.approvalHistory)
    ? serverData.approvalHistory.length
    : 0;

  if (
    serverData.id !== id ||
    serverData.stem !== finalResult.mutableFields.stem ||
    serverData.published !== finalResult.mutableFields.published ||
    serverData.verificationStatus !== finalResult.mutableFields.verificationStatus ||
    (params.decision === 'approve' && serverData.reviewedBy !== email) ||
    serverHistoryLen < expectedHistoryLen
  ) {
    throw new SpecialistDurabilityVerificationError(
      id,
      'Server read-back state diverged from committed specialist decision or audit trail.'
    );
  }

  return {
    savedQuestion: finalResult.localQuestion,
    docPath,
    operation: finalResult.operation,
    estimatedBytes: finalResult.estimatedBytes,
    verifiedFromServer: true,
    stampedReviewerEmail: email,
  };
}
