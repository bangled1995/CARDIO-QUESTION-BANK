import crypto from 'crypto';
import type { EchoMediaAsset } from '../src/types/echo.ts';
import type { CardiologyEchoQuestionRecord } from '../src/types/echoQuestions.ts';
import {
  ECHO_STARTER_TIER_PERSISTENCE_NOTICE,
  type EchoAdminExamReadinessSnapshot,
  type EchoExamConfiguration,
  type EchoExamGradedItemResult,
  type EchoExamResultSummary,
  type EchoExamSessionQuestionItem,
  type EchoExamSessionRecord,
} from '../src/types/echoExamination.ts';
import {
  computeRemainingSeconds,
  isDeadlineExpired,
  remapCanonicalIndexToDisplay,
  remapDisplayIndexToCanonical,
  toUtcDateKey,
} from '../src/utils/cardiologyExamShared.ts';
import {
  applyOptionPermutationToSanitizedEchoQuestion,
  buildIntelligentEchoExamSelection,
  computeEchoAdminExamReadinessSnapshot,
  detectWithdrawnEchoExamQuestions,
  evaluateEchoNumericalEntry,
  evaluateEchoQuestionExaminationEligibility,
  filterEligibleEchoExamPool,
  scoreEchoExamSession,
  selectDailyEchoChallengeQuestion,
} from '../src/utils/echoExamEngine.ts';
import {
  assertNoEchoQuestionAnswerLeakage,
  sanitizeEchoQuestionForPreSubmission,
} from '../src/utils/echoQuestionGovernance.ts';
import { getAdminEchoCasesCatalog } from './echoMediaService.ts';
import { getAdminEchoQuestionsPayload } from './echoQuestionService.ts';

class EchoExamHttpError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

interface ServerTrackedEchoExamSession {
  session: EchoExamSessionRecord;
  /** Frozen deep copies of exact question versions at exam start — strictly server-side */
  frozenQuestionsById: Record<string, CardiologyEchoQuestionRecord>;
}

const activeEchoExamSessions = new Map<string, ServerTrackedEchoExamSession>();
const MAX_TRACKED_ECHO_SESSIONS = 400;

function pruneOldEchoSessions(): void {
  if (activeEchoExamSessions.size <= MAX_TRACKED_ECHO_SESSIONS) return;
  const sorted = Array.from(activeEchoExamSessions.entries()).sort(
    (a, b) => a[1].session.updatedAtMs - b[1].session.updatedAtMs
  );
  const toRemove = sorted.slice(0, activeEchoExamSessions.size - MAX_TRACKED_ECHO_SESSIONS);
  for (const [id] of toRemove) {
    activeEchoExamSessions.delete(id);
  }
}

function getEchoExamCaseContext(): {
  assetsByCaseId: Map<string, EchoMediaAsset[]>;
  publishedCaseIds: Set<string>;
  burnedInLabelCaseIds: Set<string>;
  totalAuthenticCasesCount: number;
  calibrationVerifiedCasesCount: number;
} {
  const catalog = getAdminEchoCasesCatalog();
  const assetsByCaseId = new Map<string, EchoMediaAsset[]>();
  const publishedCaseIds = new Set<string>();
  const burnedInLabelCaseIds = new Set<string>();
  let calibrationVerifiedCasesCount = 0;

  for (const c of catalog.cases) {
    const assets = c.mediaAssets || [];
    assetsByCaseId.set(c.id, assets);
    if (c.published && c.workflowStatus === 'Published') {
      publishedCaseIds.add(c.id);
    }
    if (assets.some((a) => a.hasBurnedInDiagnosticLabel)) {
      burnedInLabelCaseIds.add(c.id);
    }
    if (assets.some((a) => a.calibration?.verificationStatus === 'verified')) {
      calibrationVerifiedCasesCount += 1;
    }
  }

  return {
    assetsByCaseId,
    publishedCaseIds,
    burnedInLabelCaseIds,
    totalAuthenticCasesCount: catalog.cases.length,
    calibrationVerifiedCasesCount,
  };
}

function getAssetsForEchoQuestion(
  q: CardiologyEchoQuestionRecord,
  assetsByCaseId: Map<string, EchoMediaAsset[]>
): EchoMediaAsset[] {
  if (!q.mediaBasedQuestion || !q.linkedEchoCaseId) return [];
  const all = assetsByCaseId.get(q.linkedEchoCaseId) || [];
  if (q.linkedAssetIds.length === 0) return all;
  const matched = all.filter((a) => q.linkedAssetIds.includes(a.assetId));
  return matched.length > 0 ? matched : all;
}

function buildClientSafeSessionCopy(
  serverSession: EchoExamSessionRecord
): EchoExamSessionRecord {
  const isFinished =
    serverSession.status === 'submitted' || serverSession.status === 'expired';
  return {
    ...serverSession,
    // NEVER leak canonical option permutation map while in_progress
    optionOrders: isFinished ? serverSession.optionOrders : {},
    questionItems: serverSession.questionItems.map((item) => ({
      ...item,
      optionOrder: [0, 1, 2, 3, 4],
    })),
    resultSummary: isFinished ? serverSession.resultSummary : null,
  };
}

function assertEchoSessionOwner(
  sessionId: string,
  userId: string,
  isAdminCaller: boolean
): ServerTrackedEchoExamSession {
  const tracked = activeEchoExamSessions.get(sessionId);
  if (!tracked) {
    throw new EchoExamHttpError(
      'Echo examination session not found. Under Firebase Starter Tier preview persistence, active server sessions do not survive a server restart.',
      404
    );
  }
  if (tracked.session.userId !== userId && !isAdminCaller) {
    throw new EchoExamHttpError(
      'Forbidden: cross-user access to another learner examination session is blocked.',
      403
    );
  }
  return tracked;
}

/**
 * Section 11 Anti-Bypass Guard:
 * Authoritatively checks server-tracked active Exam Mode sessions for this user.
 * Prevents direct grading endpoint (`POST /api/cardiology/echo-questions/:questionId/grade`)
 * from being used to extract answers during an active Exam Mode session — WITHOUT relying
 * on any client-supplied `examModeActive` boolean.
 */
export function assertNoActiveExamBypassForEchoQuestion(
  userId: string,
  questionId: string
): void {
  const nowMs = Date.now();
  for (const { session } of activeEchoExamSessions.values()) {
    if (session.userId !== userId) continue;
    if (session.status !== 'in_progress') continue;
    if (session.deliveryMode !== 'exam') continue;
    if (isDeadlineExpired(session.deadlineMs, nowMs)) continue;
    if (session.questionIds.includes(questionId)) {
      throw new EchoExamHttpError(
        'Examination security policy: direct question grading and answer reveal are blocked while this item is part of an active Examination Mode session.',
        403
      );
    }
  }
}

/**
 * Section 11 & 12: Start an authenticated server-tracked Echo examination session.
 * - Freezes exact question versions and records on the server.
 * - Excludes incomplete templates, withdrawn items, uncalibrated measurement items,
 *   and (in standard scored mode) diagnosis-revealing attribution teaching-only items.
 * - Holds canonical option permutations and answer keys strictly server-side.
 * - Enforces server-authoritative `startedAtMs` and `deadlineMs`.
 */
export function startServerEchoExamSession(params: {
  userId: string;
  isAdminCaller: boolean;
  allowAdminPreview?: boolean;
  config: EchoExamConfiguration;
  priorityQuestionIds?: string[];
  weakCategories?: EchoExamConfiguration['selectedCategories'];
  externalQuestionPool?: CardiologyEchoQuestionRecord[];
  externalPublishedCaseIds?: Set<string>;
  seedOverride?: string;
}): {
  session: EchoExamSessionRecord;
  remainingSeconds: number | null;
  serverNowMs: number;
  uniqueClinicalCaseCount: number;
  uniqueMediaAssetCount: number;
  eligiblePoolCount: number;
  excludedIncompleteTemplatesCount: number;
  excludedTeachingOnlyAttributionCount: number;
  cappedByUniqueRecordings: boolean;
  persistenceNotice: string;
} {
  const {
    userId,
    isAdminCaller,
    allowAdminPreview = false,
    config,
    priorityQuestionIds = [],
    weakCategories = [],
  } = params;

  const useAdminPreview = Boolean(isAdminCaller && allowAdminPreview);
  if (allowAdminPreview && !isAdminCaller) {
    throw new EchoExamHttpError(
      'Forbidden: Admin Preview Mode requires verified specialist administrator credentials.',
      403
    );
  }

  const caseCtx = getEchoExamCaseContext();
  const publishedCaseIds = params.externalPublishedCaseIds ?? caseCtx.publishedCaseIds;
  const sourcePool =
    params.externalQuestionPool && params.externalQuestionPool.length > 0
      ? params.externalQuestionPool
      : getAdminEchoQuestionsPayload().questions;

  const eligibility = filterEligibleEchoExamPool({
    pool: sourcePool,
    config,
    publishedEchoCaseIds: publishedCaseIds,
    burnedInLabelCaseIds: caseCtx.burnedInLabelCaseIds,
    allowAdminPreviewDrafts: useAdminPreview,
  });

  if (eligibility.eligibleQuestions.length === 0) {
    throw new EchoExamHttpError(
      useAdminPreview
        ? 'No eligible Echo complete drafts match the selected examination filters (incomplete visual templates and teaching-only attribution items are excluded from scored mode).'
        : '0 published examination-eligible echocardiography questions match the selected configuration. Specialist validation and explicit publication are required before learner examinations can begin.',
      409
    );
  }

  const nowMs = Date.now();
  const sessionId = `echo_exam_${nowMs.toString(36)}_${crypto.randomBytes(4).toString('hex')}`;
  const seedKey = params.seedOverride || `${sessionId}:${userId}`;

  const selection = buildIntelligentEchoExamSelection({
    eligiblePool: eligibility.eligibleQuestions,
    requestedCount: Math.min(50, Math.max(1, config.questionCount || 5)),
    seedKey,
    allowRepeatRecordingInTeachingMode: Boolean(
      config.allowRepeatRecordingInTeachingMode &&
        config.deliveryMode === 'tutor' &&
        config.calculatorPolicy === 'structured_teaching_mode'
    ),
    randomizeQuestionOrder: config.randomizeQuestionOrder !== false,
    randomizeOptionOrder: config.randomizeOptionOrder !== false,
    priorityQuestionIds,
    weakCategories,
  });

  if (selection.selected.length === 0) {
    throw new EchoExamHttpError(
      'No non-repeating eligible echocardiography questions are available for this configuration.',
      409
    );
  }

  const totalDurationSec = config.timed
    ? Math.max(60, Math.min(28800, Math.round((config.durationMinutes || 10) * 60)))
    : 0;
  const deadlineMs = config.timed ? nowMs + totalDurationSec * 1000 : null;

  const frozenQuestionsById: Record<string, CardiologyEchoQuestionRecord> = {};
  const questionVersions: Record<string, number> = {};
  const questionItems: EchoExamSessionQuestionItem[] = [];

  for (const q of selection.selected) {
    // Freeze deep snapshot of the exact question version delivered to the learner
    frozenQuestionsById[q.id] = JSON.parse(JSON.stringify(q)) as CardiologyEchoQuestionRecord;
    questionVersions[q.id] = q.version || 1;

    const optionOrder = selection.optionOrders[q.id] || [0, 1, 2, 3, 4];
    const assets = getAssetsForEchoQuestion(q, caseCtx.assetsByCaseId);
    const baseSanitized = sanitizeEchoQuestionForPreSubmission(q, assets);
    const permutedSanitized = applyOptionPermutationToSanitizedEchoQuestion(
      baseSanitized,
      optionOrder
    );

    const leakCheck = assertNoEchoQuestionAnswerLeakage(permutedSanitized);
    if (!leakCheck.safe) {
      throw new EchoExamHttpError(
        `Pre-submission examination leakage safeguard triggered: blocked keys [${leakCheck.leakedKeys.join(', ')}]`,
        500
      );
    }

    questionItems.push({
      questionId: q.id,
      learnerSafeCode: q.learnerSafeCode,
      echoDomain: q.echoDomain,
      echoCurriculumCategory: q.echoCurriculumCategory,
      linkedEchoCaseId: q.linkedEchoCaseId,
      linkedEchoCaseCode: q.linkedEchoCaseCode,
      linkedAssetIds: q.linkedAssetIds,
      difficulty: q.difficulty,
      version: q.version || 1,
      optionOrder: [0, 1, 2, 3, 4],
      sanitized: permutedSanitized,
    });
  }

  const serverSession: EchoExamSessionRecord = {
    sessionId,
    userId,
    modeId: config.modeId,
    title: (config.title || 'Echocardiography Examination').slice(0, 180),
    deliveryMode: config.deliveryMode === 'tutor' ? 'tutor' : 'exam',
    calculatorPolicy: config.calculatorPolicy || 'calculator_assisted',
    timed: Boolean(config.timed),
    totalDurationSec,
    startedAtMs: nowMs,
    deadlineMs,
    submittedAtMs: null,
    lastActivityAtMs: nowMs,
    status: 'in_progress',
    persistenceMode: 'starter_tier_limited_preview',
    currentIndex: 0,
    questionIds: selection.selected.map((q) => q.id),
    questionVersions,
    optionOrders: selection.optionOrders,
    selectedDisplayAnswers: {},
    numericalInputs: {},
    confidenceByQuestion: {},
    revealedQuestionIds: [],
    flaggedIds: [],
    withdrawnQuestionIds: [],
    versionMismatchQuestionIds: [],
    timeSpentByQuestionSec: {},
    isAdminPreview: useAdminPreview,
    allowTeachingOnlyItems: Boolean(config.allowTeachingOnlyAttributionItems),
    allowRepeatRecordingInTeachingMode: Boolean(config.allowRepeatRecordingInTeachingMode),
    questionItems,
    resultSummary: null,
    updatedAtMs: nowMs,
  };

  activeEchoExamSessions.set(sessionId, {
    session: serverSession,
    frozenQuestionsById,
  });
  pruneOldEchoSessions();

  return {
    session: buildClientSafeSessionCopy(serverSession),
    remainingSeconds: computeRemainingSeconds(deadlineMs, nowMs),
    serverNowMs: nowMs,
    uniqueClinicalCaseCount: selection.uniqueCaseCount,
    uniqueMediaAssetCount: selection.uniqueMediaAssetCount,
    eligiblePoolCount: eligibility.eligibleQuestions.length,
    excludedIncompleteTemplatesCount: eligibility.excludedIncompleteTemplatesCount,
    excludedTeachingOnlyAttributionCount: eligibility.excludedTeachingOnlyAttributionCount,
    cappedByUniqueRecordings: selection.cappedByUniqueRecordings,
    persistenceNotice: ECHO_STARTER_TIER_PERSISTENCE_NOTICE,
  };
}

/**
 * GET /api/cardiology/echo-exams/:sessionId
 * Resumes an active or completed session with authoritative server remaining time.
 */
export function getServerEchoExamSession(params: {
  sessionId: string;
  userId: string;
  isAdminCaller: boolean;
}): {
  session: EchoExamSessionRecord;
  remainingSeconds: number | null;
  expired: boolean;
  serverNowMs: number;
} {
  const tracked = assertEchoSessionOwner(params.sessionId, params.userId, params.isAdminCaller);
  const nowMs = Date.now();
  const expired =
    tracked.session.status === 'expired' ||
    (tracked.session.status === 'in_progress' && isDeadlineExpired(tracked.session.deadlineMs, nowMs));

  return {
    session: buildClientSafeSessionCopy(tracked.session),
    remainingSeconds:
      tracked.session.status === 'in_progress'
        ? computeRemainingSeconds(tracked.session.deadlineMs, nowMs)
        : 0,
    expired,
    serverNowMs: nowMs,
  };
}

/**
 * POST /api/cardiology/echo-exams/progress
 * Persists learner selections, flags, numerical inputs, and time spent.
 * Rejects modifications to expired, submitted, abandoned, or invalidated sessions.
 */
export function updateServerEchoExamProgress(params: {
  sessionId: string;
  userId: string;
  isAdminCaller: boolean;
  currentIndex?: number;
  selectedDisplayAnswers?: Record<string, number>;
  numericalInputs?: Record<string, number>;
  confidenceByQuestion?: Record<string, 'low' | 'medium' | 'high'>;
  flaggedIds?: string[];
  timeSpentByQuestionSec?: Record<string, number>;
  markAbandoned?: boolean;
  liveQuestionsLookup?: Record<string, CardiologyEchoQuestionRecord>;
}): {
  status: EchoExamSessionRecord['status'];
  remainingSeconds: number | null;
  expired: boolean;
  withdrawnQuestionIds: string[];
  serverNowMs: number;
} {
  const tracked = assertEchoSessionOwner(params.sessionId, params.userId, params.isAdminCaller);
  const { session } = tracked;
  const nowMs = Date.now();

  if (session.status !== 'in_progress') {
    throw new EchoExamHttpError(
      `Session "${session.sessionId}" is already ${session.status} and cannot be modified.`,
      409
    );
  }

  if (isDeadlineExpired(session.deadlineMs, nowMs)) {
    throw new EchoExamHttpError(
      'Examination deadline has elapsed on the server. Please submit the session to finalise grading.',
      409
    );
  }

  if (params.markAbandoned) {
    session.status = 'abandoned';
    session.lastActivityAtMs = nowMs;
    session.updatedAtMs = nowMs;
    return {
      status: session.status,
      remainingSeconds: 0,
      expired: false,
      withdrawnQuestionIds: session.withdrawnQuestionIds,
      serverNowMs: nowMs,
    };
  }

  if (typeof params.currentIndex === 'number' && Number.isInteger(params.currentIndex)) {
    session.currentIndex = Math.max(0, Math.min(session.questionIds.length - 1, params.currentIndex));
  }
  if (params.selectedDisplayAnswers && typeof params.selectedDisplayAnswers === 'object') {
    for (const [qId, val] of Object.entries(params.selectedDisplayAnswers)) {
      if (session.questionIds.includes(qId) && Number.isInteger(val) && val >= 0 && val <= 4) {
        session.selectedDisplayAnswers[qId] = val;
      }
    }
  }
  if (params.numericalInputs && typeof params.numericalInputs === 'object') {
    for (const [qId, val] of Object.entries(params.numericalInputs)) {
      if (session.questionIds.includes(qId) && typeof val === 'number' && Number.isFinite(val)) {
        session.numericalInputs[qId] = val;
      }
    }
  }
  if (params.confidenceByQuestion && typeof params.confidenceByQuestion === 'object') {
    for (const [qId, conf] of Object.entries(params.confidenceByQuestion)) {
      if (
        session.questionIds.includes(qId) &&
        (conf === 'low' || conf === 'medium' || conf === 'high')
      ) {
        session.confidenceByQuestion[qId] = conf;
      }
    }
  }
  if (Array.isArray(params.flaggedIds)) {
    session.flaggedIds = params.flaggedIds.filter((id) => session.questionIds.includes(id));
  }
  if (params.timeSpentByQuestionSec && typeof params.timeSpentByQuestionSec === 'object') {
    for (const [qId, sec] of Object.entries(params.timeSpentByQuestionSec)) {
      if (session.questionIds.includes(qId) && typeof sec === 'number' && Number.isFinite(sec)) {
        session.timeSpentByQuestionSec[qId] = Math.max(0, Math.min(86400, Math.round(sec)));
      }
    }
  }

  // Reconcile withdrawn questions dynamically
  const liveById =
    params.liveQuestionsLookup ||
    Object.fromEntries(getAdminEchoQuestionsPayload().questions.map((q) => [q.id, q]));
  const statusLookup: Record<string, { published: boolean; workflowStatus: string } | undefined> = {};
  for (const qId of session.questionIds) {
    const live = liveById[qId] || tracked.frozenQuestionsById[qId];
    statusLookup[qId] = live
      ? { published: live.published, workflowStatus: live.workflowStatus }
      : undefined;
  }
  session.withdrawnQuestionIds = detectWithdrawnEchoExamQuestions(
    session.questionIds,
    statusLookup,
    session.isAdminPreview
  );
  session.lastActivityAtMs = nowMs;
  session.updatedAtMs = nowMs;

  return {
    status: session.status,
    remainingSeconds: computeRemainingSeconds(session.deadlineMs, nowMs),
    expired: false,
    withdrawnQuestionIds: session.withdrawnQuestionIds,
    serverNowMs: nowMs,
  };
}

/**
 * POST /api/cardiology/echo-exams/reveal
 * Tutor-mode per-question reveal ONLY.
 * Strictly blocks premature answer disclosure in Examination Mode (`deliveryMode === 'exam'`)
 * with HTTP 403 based purely on authoritative server-side session state.
 */
export function revealTutorEchoExamQuestion(params: {
  sessionId: string;
  questionId: string;
  userId: string;
  isAdminCaller: boolean;
  selectedDisplayIndex: number;
  numericalValue?: number;
}): EchoExamGradedItemResult {
  const tracked = assertEchoSessionOwner(params.sessionId, params.userId, params.isAdminCaller);
  const { session, frozenQuestionsById } = tracked;

  if (session.deliveryMode !== 'tutor' && session.status === 'in_progress') {
    throw new EchoExamHttpError(
      'Examination security policy: individual answers, calculation steps, and explanations cannot be revealed during an active Examination Mode session.',
      403
    );
  }

  const frozenQ = frozenQuestionsById[params.questionId];
  if (!frozenQ || !session.questionIds.includes(params.questionId)) {
    throw new EchoExamHttpError('Question not found in this Echo examination session.', 404);
  }

  if (
    !Number.isInteger(params.selectedDisplayIndex) ||
    params.selectedDisplayIndex < 0 ||
    params.selectedDisplayIndex > 4
  ) {
    throw new EchoExamHttpError('Select an option (0-4) before requesting Tutor Mode feedback.', 400);
  }

  const optionOrder = session.optionOrders[frozenQ.id] || [0, 1, 2, 3, 4];
  const selectedCanonical = remapDisplayIndexToCanonical(params.selectedDisplayIndex, optionOrder);
  const correctDisplayIndex = remapCanonicalIndexToDisplay(frozenQ.correctIndex, optionOrder);

  session.selectedDisplayAnswers[frozenQ.id] = params.selectedDisplayIndex;
  if (typeof params.numericalValue === 'number' && Number.isFinite(params.numericalValue)) {
    session.numericalInputs[frozenQ.id] = params.numericalValue;
  }
  if (!session.revealedQuestionIds.includes(frozenQ.id)) {
    session.revealedQuestionIds.push(frozenQ.id);
  }
  session.lastActivityAtMs = Date.now();
  session.updatedAtMs = session.lastActivityAtMs;

  const numericalEvaluation =
    typeof params.numericalValue === 'number' &&
    Number.isFinite(params.numericalValue) &&
    frozenQ.calculationSpec
      ? evaluateEchoNumericalEntry({ question: frozenQ, submittedValue: params.numericalValue })
      : null;

  return {
    questionId: frozenQ.id,
    learnerSafeCode: frozenQ.learnerSafeCode,
    title: frozenQ.title,
    echoDomain: frozenQ.echoDomain,
    echoCurriculumCategory: frozenQ.echoCurriculumCategory,
    linkedEchoCaseId: frozenQ.linkedEchoCaseId,
    linkedEchoCaseCode: frozenQ.linkedEchoCaseCode,
    imagingViews: frozenQ.imagingViews,
    difficulty: frozenQ.difficulty,
    guidelineFramework: frozenQ.guidelineFramework,
    frozenVersion: session.questionVersions[frozenQ.id] || frozenQ.version,
    gradedVersion: frozenQ.version,
    status: selectedCanonical === frozenQ.correctIndex ? 'correct' : 'incorrect',
    selectedDisplayIndex: params.selectedDisplayIndex,
    selectedCanonicalIndex: selectedCanonical,
    correctCanonicalIndex: frozenQ.correctIndex,
    correctDisplayIndex,
    optionOrder,
    canonicalOptions: frozenQ.options,
    confidence: session.confidenceByQuestion[frozenQ.id],
    timeSpentSec: session.timeSpentByQuestionSec[frozenQ.id] || 0,
    correctAnswerExplanation: frozenQ.correctAnswerExplanation,
    incorrectOptionExplanations: frozenQ.incorrectOptionExplanations,
    optionExplanations: frozenQ.optionExplanations,
    pathophysiology: frozenQ.pathophysiology,
    diagnosticReasoningPathway: frozenQ.diagnosticReasoningPathway,
    clinicalManagementImplications: frozenQ.clinicalManagementImplications,
    examinationPearl: frozenQ.examinationPearl,
    commonExaminationTrap: frozenQ.commonExaminationTrap,
    guidelineComparisonNotes: frozenQ.guidelineComparisonNotes,
    limitationsOfSingleViewOrData: frozenQ.limitationsOfSingleViewOrData,
    calculationSpec: frozenQ.calculationSpec,
    numericalEvaluation,
    postSubmissionAnnotations: frozenQ.postSubmissionAnnotations || [],
    guidelineReferences: frozenQ.guidelineReferences || [],
    guidelineComparisonId: frozenQ.guidelineComparisonId,
    trialReferenceIds: frozenQ.trialReferenceIds || [],
    provenance: frozenQ.provenance,
  };
}

/**
 * POST /api/cardiology/echo-exams/submit
 * Idempotent terminal final submission and server-side grading against frozen question versions.
 * - Rejects duplicate scoring mutations (returns existing immutable result cleanly with `alreadySubmitted: true`).
 * - Excludes mid-session withdrawn questions transparently from denominator.
 */
export function submitServerEchoExamSession(params: {
  sessionId: string;
  userId: string;
  isAdminCaller: boolean;
  selectedDisplayAnswers?: Record<string, number>;
  numericalInputs?: Record<string, number>;
  confidenceByQuestion?: Record<string, 'low' | 'medium' | 'high'>;
  flaggedIds?: string[];
  timeSpentByQuestionSec?: Record<string, number>;
  autoExpired?: boolean;
  liveQuestionsLookup?: Record<string, CardiologyEchoQuestionRecord>;
}): {
  session: EchoExamSessionRecord;
  resultSummary: EchoExamResultSummary;
  alreadySubmitted: boolean;
} {
  const tracked = assertEchoSessionOwner(params.sessionId, params.userId, params.isAdminCaller);
  const { session, frozenQuestionsById } = tracked;

  if (session.status === 'abandoned' || session.status === 'invalidated') {
    throw new EchoExamHttpError(
      `Session "${session.sessionId}" is ${session.status} and cannot be scored.`,
      409
    );
  }

  // Idempotent return: never re-score an already terminally submitted/expired session
  if (session.status !== 'in_progress' && session.resultSummary) {
    return {
      session: buildClientSafeSessionCopy(session),
      resultSummary: session.resultSummary,
      alreadySubmitted: true,
    };
  }

  const nowMs = Date.now();
  const expired = Boolean(params.autoExpired) || isDeadlineExpired(session.deadlineMs, nowMs);

  // Merge final response snapshot only if within small grace window (15s for network latency on auto-expire)
  const allowSnapshotMerge = !session.deadlineMs || nowMs <= session.deadlineMs + 15_000;
  if (allowSnapshotMerge) {
    if (params.selectedDisplayAnswers && typeof params.selectedDisplayAnswers === 'object') {
      for (const [qId, val] of Object.entries(params.selectedDisplayAnswers)) {
        if (session.questionIds.includes(qId) && Number.isInteger(val) && val >= 0 && val <= 4) {
          session.selectedDisplayAnswers[qId] = val;
        }
      }
    }
    if (params.numericalInputs && typeof params.numericalInputs === 'object') {
      for (const [qId, val] of Object.entries(params.numericalInputs)) {
        if (session.questionIds.includes(qId) && typeof val === 'number' && Number.isFinite(val)) {
          session.numericalInputs[qId] = val;
        }
      }
    }
    if (params.confidenceByQuestion && typeof params.confidenceByQuestion === 'object') {
      for (const [qId, conf] of Object.entries(params.confidenceByQuestion)) {
        if (
          session.questionIds.includes(qId) &&
          (conf === 'low' || conf === 'medium' || conf === 'high')
        ) {
          session.confidenceByQuestion[qId] = conf;
        }
      }
    }
    if (Array.isArray(params.flaggedIds)) {
      session.flaggedIds = params.flaggedIds.filter((id) => session.questionIds.includes(id));
    }
    if (params.timeSpentByQuestionSec && typeof params.timeSpentByQuestionSec === 'object') {
      for (const [qId, sec] of Object.entries(params.timeSpentByQuestionSec)) {
        if (session.questionIds.includes(qId) && typeof sec === 'number' && Number.isFinite(sec)) {
          session.timeSpentByQuestionSec[qId] = Math.max(0, Math.min(86400, Math.round(sec)));
        }
      }
    }
  }

  const liveById =
    params.liveQuestionsLookup ||
    Object.fromEntries(getAdminEchoQuestionsPayload().questions.map((q) => [q.id, q]));

  const statusLookup: Record<string, { published: boolean; workflowStatus: string } | undefined> = {};
  for (const qId of session.questionIds) {
    const live = liveById[qId] || frozenQuestionsById[qId];
    statusLookup[qId] = live
      ? { published: live.published, workflowStatus: live.workflowStatus }
      : undefined;
  }
  session.withdrawnQuestionIds = detectWithdrawnEchoExamQuestions(
    session.questionIds,
    statusLookup,
    session.isAdminPreview
  );

  const resultSummary = scoreEchoExamSession({
    session,
    frozenQuestionsById,
    liveQuestionsById: liveById,
    nowMs,
  });

  session.status = expired ? 'expired' : 'submitted';
  session.submittedAtMs = nowMs;
  session.lastActivityAtMs = nowMs;
  session.updatedAtMs = nowMs;
  session.resultSummary = resultSummary;

  return {
    session: buildClientSafeSessionCopy(session),
    resultSummary,
    alreadySubmitted: false,
  };
}

/**
 * GET /api/cardiology/echo-exams/:sessionId/results
 * Strictly blocks access with HTTP 403 until the examination is terminally submitted/expired.
 */
export function getServerEchoExamResults(params: {
  sessionId: string;
  userId: string;
  isAdminCaller: boolean;
}): {
  session: EchoExamSessionRecord;
  resultSummary: EchoExamResultSummary;
} {
  const tracked = assertEchoSessionOwner(params.sessionId, params.userId, params.isAdminCaller);
  const { session } = tracked;
  if (session.status === 'in_progress' || !session.resultSummary) {
    throw new EchoExamHttpError(
      'Examination results are locked until final submission or server deadline expiry.',
      403
    );
  }
  return {
    session: buildClientSafeSessionCopy(session),
    resultSummary: session.resultSummary,
  };
}

/**
 * GET /api/cardiology/echo-exams/daily
 * Deterministic Daily Echo Challenge selection by UTC dateKey.
 * Returns honest empty state (`available: false`, `question: null`) while published pool is 0.
 */
export function getServerDailyEchoChallenge(params: {
  dateKey?: string;
  isAdminCaller: boolean;
  allowAdminPreview?: boolean;
}) {
  const dateKey =
    params.dateKey && /^\d{4}-\d{2}-\d{2}$/.test(params.dateKey)
      ? params.dateKey
      : toUtcDateKey();

  if (params.allowAdminPreview && !params.isAdminCaller) {
    throw new EchoExamHttpError(
      'Forbidden: Admin preview of Daily Echo Challenge requires verified administrator credentials.',
      403
    );
  }

  const usePreview = Boolean(params.isAdminCaller && params.allowAdminPreview);
  const allQuestions = getAdminEchoQuestionsPayload().questions;
  const caseCtx = getEchoExamCaseContext();

  const eligible = allQuestions.filter((q) => {
    const elig = evaluateEchoQuestionExaminationEligibility(q, {
      publishedEchoCaseIds: caseCtx.publishedCaseIds,
      burnedInLabelCaseIds: caseCtx.burnedInLabelCaseIds,
      allowAdminPreview: usePreview,
    });
    return elig.scoredExamEligible;
  });

  const publishedEligibleCount = allQuestions.filter((q) => {
    const elig = evaluateEchoQuestionExaminationEligibility(q, {
      publishedEchoCaseIds: caseCtx.publishedCaseIds,
      burnedInLabelCaseIds: caseCtx.burnedInLabelCaseIds,
      allowAdminPreview: false,
    });
    return elig.scoredExamEligible;
  }).length;

  const picked = selectDailyEchoChallengeQuestion(eligible, dateKey);
  const sanitized = picked
    ? sanitizeEchoQuestionForPreSubmission(
        picked,
        getAssetsForEchoQuestion(picked, caseCtx.assetsByCaseId)
      )
    : null;

  if (sanitized) {
    const leak = assertNoEchoQuestionAnswerLeakage(sanitized);
    if (!leak.safe) {
      throw new EchoExamHttpError(
        `Daily challenge leakage safeguard triggered: [${leak.leakedKeys.join(', ')}]`,
        500
      );
    }
  }

  return {
    dateKey,
    timezonePolicy: 'UTC midnight reset (00:00 UTC daily)',
    available: Boolean(sanitized),
    publishedEligibleCount,
    adminPreviewEligibleCount: usePreview ? eligible.length : undefined,
    isAdminPreview: usePreview,
    question: sanitized,
  };
}

/**
 * Admin Examination Readiness Payload (Section 25)
 */
export function getEchoAdminExamReadinessPayload(): EchoAdminExamReadinessSnapshot {
  const { questions } = getAdminEchoQuestionsPayload();
  const caseCtx = getEchoExamCaseContext();
  return computeEchoAdminExamReadinessSnapshot({
    questions,
    publishedEchoCaseIds: caseCtx.publishedCaseIds,
    totalAuthenticCasesCount: caseCtx.totalAuthenticCasesCount,
    calibrationVerifiedCasesCount: caseCtx.calibrationVerifiedCasesCount,
    burnedInLabelCaseIds: caseCtx.burnedInLabelCaseIds,
  });
}

/** Test-only helper to inspect or simulate session expiry/restart in automated verification */
export function __testExpireServerEchoSessionDeadline(sessionId: string, pastDeadlineMs: number): void {
  const tracked = activeEchoExamSessions.get(sessionId);
  if (tracked) {
    tracked.session.deadlineMs = pastDeadlineMs;
  }
}

export function __testClearServerEchoSessions(): void {
  activeEchoExamSessions.clear();
}
