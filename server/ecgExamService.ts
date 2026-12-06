import crypto from 'crypto';
import type { GoogleGenAI } from '@google/genai';
import {
  ECG_MASTERCLASS_BY_ID,
  ECG_MASTERCLASS_FULL_BANK,
  getEcgMasterclassSummary,
} from './data/ecgExpansion/index.ts';
import type {
  CardiologyEcgQuestionRecord,
  EcgExamConfiguration,
  EcgExamGradedItemResult,
  EcgExamResultSummary,
  EcgExamSessionQuestionItem,
  EcgExamSessionRecord,
  StructuredEcgInterpretation,
} from '../src/types/ecg.ts';
import {
  applyOptionPermutationToSanitizedQuestion,
  buildIntelligentEcgExamSelection,
  computeRemainingSecondsFromDeadline,
  detectWithdrawnExamQuestions,
  filterEligibleEcgExamPool,
  getEcgDateKey,
  isExamSessionExpired,
  remapCanonicalIndexToDisplayed,
  remapSelectedIndexToCanonical,
  scoreEcgExamSession,
  selectDailyEcgChallengeQuestion,
} from '../src/utils/ecgExamEngine.ts';
import { evaluateEcgMeasurementSubmission } from '../src/utils/ecgMeasurementChallenge.ts';
import { sanitizeEcgQuestionForPreSubmission } from '../src/utils/ecgQuestionGovernance.ts';

interface ServerTrackedExamSession {
  session: EcgExamSessionRecord;
  /** Answer-key lookup held strictly server-side, NEVER serialized to active exam responses */
  fullQuestionsById: Record<string, CardiologyEcgQuestionRecord>;
}

const activeServerSessions = new Map<string, ServerTrackedExamSession>();
const MAX_TRACKED_SESSIONS = 400;

function pruneOldSessions(): void {
  if (activeServerSessions.size <= MAX_TRACKED_SESSIONS) return;
  const entries = Array.from(activeServerSessions.entries()).sort(
    (a, b) => a[1].session.updatedAtMs - b[1].session.updatedAtMs
  );
  const toRemove = entries.slice(0, activeServerSessions.size - MAX_TRACKED_SESSIONS);
  for (const [id] of toRemove) {
    activeServerSessions.delete(id);
  }
}

/**
 * Admin-only access to the full 300-question server-side ECG Masterclass drafts catalog
 * (60 Phase 3C pilot drafts + 240 Phase 7B expansion complete drafts) so learner client
 * bundles NEVER import or embed unpublished draft answer keys.
 */
export function getAdminEcgDraftsCatalogPayload() {
  return {
    drafts: ECG_MASTERCLASS_FULL_BANK,
    summary: getEcgMasterclassSummary(),
  };
}

/**
 * Public/Learner-safe non-sensitive summary counters (zero answer keys, zero titles, zero IDs).
 */
export function getPublicEcgExamBankSummary() {
  const summary = getEcgMasterclassSummary();
  return {
    publishedQuestionCount: summary.publishedCount,
    draftCatalogCount: summary.totalQuestions,
    completeDraftCount: summary.completeDraftCount,
    incompleteTemplateCount: summary.incompleteTemplateCount,
    targetQuestionCount: 300,
  };
}

/**
 * Start a server-tracked, authenticated ECG examination session (Phase 3D Section 6).
 * - Verifies caller identity (`userId`)
 * - Blocks unpublished drafts unless `isAdminCaller && allowAdminPreview`
 * - Excludes withdrawn items & incomplete measurement templates
 * - Generates randomized question order + randomized option permutations held server-side
 * - Computes persisted `startedAtMs` & `deadlineMs`
 * - Returns STRICTLY sanitized pre-submission question payloads (ZERO correctIndex, explanations, titles)
 */
export function startServerEcgExamSession(params: {
  userId: string;
  isAdminCaller: boolean;
  allowAdminPreview?: boolean;
  config: EcgExamConfiguration;
  priorityQuestionIds?: string[];
  weakCategories?: string[];
  externalQuestionPool?: CardiologyEcgQuestionRecord[];
}): {
  session: EcgExamSessionRecord;
  remainingSeconds: number | null;
  uniqueRecordingCount: number;
  eligiblePoolCount: number;
  cappedByUniqueRecordings: boolean;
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
  const sourcePool =
    params.externalQuestionPool && params.externalQuestionPool.length > 0
      ? params.externalQuestionPool
      : ECG_MASTERCLASS_FULL_BANK;

  const eligibility = filterEligibleEcgExamPool({
    pool: sourcePool,
    config,
    allowAdminPreviewDrafts: useAdminPreview,
  });

  if (eligibility.eligibleQuestions.length === 0) {
    const err = new Error(
      useAdminPreview
        ? 'No eligible ECG drafts match the selected examination filters.'
        : '0 published clinical ECG questions match the selected configuration. Specialist validation and publication are required before learner examinations can begin.'
    ) as Error & { statusCode?: number };
    err.statusCode = 409;
    throw err;
  }

  const selection = buildIntelligentEcgExamSelection({
    eligiblePool: eligibility.eligibleQuestions,
    requestedCount: Math.min(50, Math.max(1, config.questionCount)),
    allowRepeatAssetInTeachingMode: Boolean(config.allowRepeatAssetInTeachingMode),
    randomizeQuestionOrder: config.randomizeQuestionOrder !== false,
    randomizeOptionOrder: config.randomizeOptionOrder !== false,
    priorityQuestionIds,
    weakCategories,
  });

  if (selection.selected.length === 0) {
    const err = new Error('No unique ECG recordings available for the requested examination.') as Error & {
      statusCode?: number;
    };
    err.statusCode = 409;
    throw err;
  }

  const nowMs = Date.now();
  const totalDurationSec = config.timed ? Math.max(60, Math.round((config.durationMinutes || 10) * 60)) : 0;
  const deadlineMs = config.timed ? nowMs + totalDurationSec * 1000 : null;
  const sessionId = `ecg_exam_${nowMs.toString(36)}_${crypto.randomBytes(4).toString('hex')}`;

  const fullQuestionsById: Record<string, CardiologyEcgQuestionRecord> = {};
  const questionVersions: Record<string, number> = {};
  const questionItems: EcgExamSessionQuestionItem[] = [];

  for (const q of selection.selected) {
    fullQuestionsById[q.id] = q;
    questionVersions[q.id] = q.version || 1;
    const optionOrder = selection.optionOrders[q.id] || [0, 1, 2, 3, 4];
    const baseSanitized = sanitizeEcgQuestionForPreSubmission(q, []);
    const permutedSanitized = applyOptionPermutationToSanitizedQuestion(baseSanitized, optionOrder);
    questionItems.push({
      questionId: q.id,
      linkedEcgCaseId: q.linkedEcgCaseId,
      opaqueWaveformAssetId: q.opaqueWaveformAssetId,
      waveformAssetRef: q.waveformAssetRef,
      ecgCaseCode: q.ecgCaseCode,
      ecgDomain: q.ecgDomain,
      difficulty: q.difficulty,
      version: q.version || 1,
      optionOrder,
      sanitized: permutedSanitized,
    });
  }

  const session: EcgExamSessionRecord = {
    sessionId,
    userId,
    modeId: config.modeId,
    title: config.title.slice(0, 180),
    deliveryMode: config.deliveryMode === 'tutor' ? 'tutor' : 'exam',
    timed: Boolean(config.timed),
    totalDurationSec,
    startedAtMs: nowMs,
    deadlineMs,
    submittedAtMs: null,
    status: 'in_progress',
    currentIndex: 0,
    questionIds: selection.selected.map((q) => q.id),
    questionVersions,
    // Keep optionOrders on the server tracker; client receives pre-permuted options only
    optionOrders: {},
    selectedDisplayAnswers: {},
    measurementInputs: {},
    confidenceByQuestion: {},
    revealedQuestionIds: [],
    flaggedIds: [],
    withdrawnQuestionIds: [],
    timeSpentByQuestionSec: {},
    isAdminPreview: useAdminPreview,
    questionItems: questionItems.map((item) => ({
      ...item,
      // Do not expose canonical permutation map in active exam payloads
      optionOrder: [0, 1, 2, 3, 4],
    })),
    resultSummary: null,
    updatedAtMs: nowMs,
  };

  // Store canonical optionOrders strictly on the server
  const serverSessionCopy: EcgExamSessionRecord = {
    ...session,
    optionOrders: selection.optionOrders,
  };

  activeServerSessions.set(sessionId, {
    session: serverSessionCopy,
    fullQuestionsById,
  });
  pruneOldSessions();

  return {
    session,
    remainingSeconds: computeRemainingSecondsFromDeadline(deadlineMs, nowMs),
    uniqueRecordingCount: selection.uniqueAssetCount,
    eligiblePoolCount: eligibility.eligibleQuestions.length,
    cappedByUniqueRecordings: selection.cappedByUniqueRecordings,
  };
}

function assertSessionOwner(
  sessionId: string,
  userId: string,
  isAdminCaller: boolean
): ServerTrackedExamSession {
  const tracked = activeServerSessions.get(sessionId);
  if (!tracked) {
    const err = new Error('ECG examination session not found or expired from server memory.') as Error & {
      statusCode?: number;
    };
    err.statusCode = 404;
    throw err;
  }
  if (tracked.session.userId !== userId && !isAdminCaller) {
    const err = new Error('Forbidden: you do not own this ECG examination session.') as Error & {
      statusCode?: number;
    };
    err.statusCode = 403;
    throw err;
  }
  return tracked;
}

/**
 * Persist answer progress, measurement inputs, flags, and time spent during an active session.
 * Never returns answer keys or explanations. Checks persisted deadline and withdrawn questions.
 */
export function updateServerEcgExamProgress(params: {
  sessionId: string;
  userId: string;
  isAdminCaller: boolean;
  currentIndex?: number;
  selectedDisplayAnswers?: Record<string, number>;
  measurementInputs?: Record<string, number>;
  confidenceByQuestion?: Record<string, 'low' | 'medium' | 'high'>;
  flaggedIds?: string[];
  timeSpentByQuestionSec?: Record<string, number>;
}): {
  status: EcgExamSessionRecord['status'];
  remainingSeconds: number | null;
  expired: boolean;
  withdrawnQuestionIds: string[];
} {
  const tracked = assertSessionOwner(params.sessionId, params.userId, params.isAdminCaller);
  const { session } = tracked;

  if (session.status !== 'in_progress') {
    return {
      status: session.status,
      remainingSeconds: 0,
      expired: session.status === 'expired',
      withdrawnQuestionIds: session.withdrawnQuestionIds,
    };
  }

  const nowMs = Date.now();
  const expired = isExamSessionExpired(session, nowMs);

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
  if (params.measurementInputs && typeof params.measurementInputs === 'object') {
    for (const [qId, val] of Object.entries(params.measurementInputs)) {
      if (session.questionIds.includes(qId) && typeof val === 'number' && Number.isFinite(val)) {
        session.measurementInputs[qId] = val;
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

  // Check if any active question has been withdrawn
  const liveStatusLookup: Record<string, { published: boolean; workflowStatus: string } | undefined> =
    {};
  for (const qId of session.questionIds) {
    const live = tracked.fullQuestionsById[qId] || ECG_MASTERCLASS_BY_ID.get(qId);
    liveStatusLookup[qId] = live
      ? { published: live.published, workflowStatus: live.workflowStatus }
      : undefined;
  }
  session.withdrawnQuestionIds = detectWithdrawnExamQuestions(
    session.questionIds,
    liveStatusLookup,
    Boolean(session.isAdminPreview)
  );
  session.updatedAtMs = nowMs;

  return {
    status: session.status,
    remainingSeconds: computeRemainingSecondsFromDeadline(session.deadlineMs, nowMs),
    expired,
    withdrawnQuestionIds: session.withdrawnQuestionIds,
  };
}

/**
 * Tutor-mode per-question reveal ONLY.
 * Strictly blocks premature reveal in Examination Mode (`deliveryMode === 'exam'`) with HTTP 403.
 */
export function revealTutorQuestionInServerSession(params: {
  sessionId: string;
  questionId: string;
  userId: string;
  isAdminCaller: boolean;
  selectedDisplayIndex: number;
  measurementValue?: number;
}): EcgExamGradedItemResult {
  const tracked = assertSessionOwner(params.sessionId, params.userId, params.isAdminCaller);
  const { session, fullQuestionsById } = tracked;

  if (session.deliveryMode !== 'tutor' && session.status === 'in_progress') {
    const err = new Error(
      'Examination security policy: individual answers and explanations cannot be disclosed before final examination submission.'
    ) as Error & { statusCode?: number };
    err.statusCode = 403;
    throw err;
  }

  const q = fullQuestionsById[params.questionId];
  if (!q || !session.questionIds.includes(params.questionId)) {
    const err = new Error('Question not found in this ECG session.') as Error & { statusCode?: number };
    err.statusCode = 404;
    throw err;
  }

  if (
    !Number.isInteger(params.selectedDisplayIndex) ||
    params.selectedDisplayIndex < 0 ||
    params.selectedDisplayIndex > 4
  ) {
    const err = new Error('Select an option (0-4) before requesting Tutor Mode explanation.') as Error & {
      statusCode?: number;
    };
    err.statusCode = 400;
    throw err;
  }

  const optionOrder = session.optionOrders[q.id] || [0, 1, 2, 3, 4];
  const canonicalIdx = remapSelectedIndexToCanonical(params.selectedDisplayIndex, optionOrder);
  const correctDisplayIndex = remapCanonicalIndexToDisplayed(q.correctIndex, optionOrder);

  session.selectedDisplayAnswers[q.id] = params.selectedDisplayIndex;
  if (typeof params.measurementValue === 'number' && Number.isFinite(params.measurementValue)) {
    session.measurementInputs[q.id] = params.measurementValue;
  }
  if (!session.revealedQuestionIds.includes(q.id)) {
    session.revealedQuestionIds.push(q.id);
  }

  const measurementEvaluation =
    q.measurementChallenge &&
    typeof params.measurementValue === 'number' &&
    Number.isFinite(params.measurementValue)
      ? evaluateEcgMeasurementSubmission({
          spec: q.measurementChallenge,
          learnerValue: params.measurementValue,
        })
      : null;

  const isCorrect =
    canonicalIdx === q.correctIndex &&
    (!measurementEvaluation || !measurementEvaluation.gradable || measurementEvaluation.passed !== false);

  return {
    questionId: q.id,
    linkedEcgCaseId: q.linkedEcgCaseId,
    ecgCaseCode: q.ecgCaseCode,
    ecgDomain: q.ecgDomain,
    ecgCategory: q.ecgCategory,
    difficulty: q.difficulty,
    guidelineFramework: q.guidelineFramework,
    status: isCorrect ? 'correct' : 'incorrect',
    selectedDisplayIndex: params.selectedDisplayIndex,
    selectedCanonicalIndex: canonicalIdx,
    correctCanonicalIndex: q.correctIndex,
    correctDisplayIndex,
    optionOrder,
    timeSpentSec: session.timeSpentByQuestionSec[q.id] || 0,
    title: q.title,
    correctAnswerExplanation: q.correctAnswerExplanation,
    incorrectOptionExplanations: q.incorrectOptionExplanations,
    pathophysiology: q.pathophysiology,
    clinicalManagementImplications: q.clinicalManagementImplications,
    examinationPearl: q.examinationPearl,
    commonExaminationTrap: q.commonExaminationTrap,
    structuredEcgInterpretation: q.structuredEcgInterpretation,
    guidelineReferences: q.guidelineReferences,
    guidelineComparisonId: q.guidelineComparisonId,
    trialReferenceIds: q.trialReferenceIds,
    measurementEvaluation,
  };
}

/**
 * Submit and grade a server-tracked ECG examination session (Phase 3D Sections 4, 6, 11).
 * Transitions the session terminally to `submitted` or `expired` and reveals full results ONLY now.
 */
export function submitServerEcgExamSession(params: {
  sessionId: string;
  userId: string;
  isAdminCaller: boolean;
  selectedDisplayAnswers?: Record<string, number>;
  measurementInputs?: Record<string, number>;
  confidenceByQuestion?: Record<string, 'low' | 'medium' | 'high'>;
  flaggedIds?: string[];
  timeSpentByQuestionSec?: Record<string, number>;
  autoExpired?: boolean;
}): {
  session: EcgExamSessionRecord;
  resultSummary: EcgExamResultSummary;
} {
  const tracked = assertSessionOwner(params.sessionId, params.userId, params.isAdminCaller);
  const { session, fullQuestionsById } = tracked;

  if (session.status !== 'in_progress' && session.resultSummary) {
    return { session, resultSummary: session.resultSummary };
  }

  // Merge final progress snapshot
  updateServerEcgExamProgress({
    sessionId: params.sessionId,
    userId: params.userId,
    isAdminCaller: params.isAdminCaller,
    selectedDisplayAnswers: params.selectedDisplayAnswers,
    measurementInputs: params.measurementInputs,
    confidenceByQuestion: params.confidenceByQuestion,
    flaggedIds: params.flaggedIds,
    timeSpentByQuestionSec: params.timeSpentByQuestionSec,
  });

  const nowMs = Date.now();
  const expired = Boolean(params.autoExpired) || isExamSessionExpired(session, nowMs);

  const resultSummary = scoreEcgExamSession({
    session,
    fullQuestionsById,
    nowMs,
  });

  session.status = expired ? 'expired' : 'submitted';
  session.submittedAtMs = nowMs;
  session.resultSummary = resultSummary;
  session.updatedAtMs = nowMs;

  return { session, resultSummary };
}

/**
 * Deterministic Daily ECG Challenge endpoint helper (Phase 3D Section 10).
 * Never reveals answers before submission; returns empty state honestly when 0 published items exist.
 */
export function getServerDailyEcgChallenge(params: {
  dateKey?: string;
  isAdminCaller: boolean;
  allowAdminPreview?: boolean;
}) {
  const dateKey =
    params.dateKey && /^\d{4}-\d{2}-\d{2}$/.test(params.dateKey)
      ? params.dateKey
      : getEcgDateKey();
  const usePreview = Boolean(params.isAdminCaller && params.allowAdminPreview);

  const eligible = ECG_MASTERCLASS_FULL_BANK.filter((q) => {
    if (q.draftCompletenessStatus !== 'complete_draft') return false;
    if (q.workflowStatus === 'Withdrawn' || q.workflowStatus === 'Rejected') return false;
    return usePreview ? true : q.published === true && q.workflowStatus === 'Published';
  });

  const picked = selectDailyEcgChallengeQuestion(eligible, dateKey);
  return {
    dateKey,
    available: Boolean(picked),
    publishedEligibleCount: ECG_MASTERCLASS_FULL_BANK.filter(
      (q) => q.published === true && q.workflowStatus === 'Published' && q.draftCompletenessStatus === 'complete_draft'
    ).length,
    isAdminPreview: usePreview,
    question: picked ? sanitizeEcgQuestionForPreSubmission(picked, []) : null,
  };
}

/**
 * Optional AI Educational Feedback for Structured ECG Viva (Phase 3D Section 9).
 * Only called when GEMINI_API_KEY is explicitly configured and learner requests optional review.
 */
export async function generateOptionalVivaAiFeedback(params: {
  ai: GoogleGenAI;
  model: string;
  ecgCaseCode: string;
  learnerInterpretation: StructuredEcgInterpretation;
  specialistInterpretation: StructuredEcgInterpretation;
}): Promise<string> {
  const prompt = `You are a senior cardiology fellowship examiner providing concise, constructive educational feedback on a trainee's 17-field structured 12-lead ECG viva report.

Case Code: ${params.ecgCaseCode}

TRAINEE REPORT:
- Heart rate: ${params.learnerInterpretation.heartRate || '(blank)'}
- Rhythm: ${params.learnerInterpretation.rhythm || '(blank)'}
- Axis: ${params.learnerInterpretation.cardiacAxis || '(blank)'}
- PR/QRS/QTc: PR=${params.learnerInterpretation.prInterval || '(blank)'}, QRS=${params.learnerInterpretation.qrsDuration || '(blank)'}, QTc=${params.learnerInterpretation.qtAndQtc || '(blank)'}
- ST-T changes: ST=${params.learnerInterpretation.stSegmentAbnormalities || '(blank)'}, T=${params.learnerInterpretation.tWaveAbnormalities || '(blank)'}
- Primary diagnosis: ${params.learnerInterpretation.finalInterpretation || '(blank)'}
- Differential: ${params.learnerInterpretation.differentialDiagnoses || '(blank)'}
- Management: ${params.learnerInterpretation.nextManagementStep || '(blank)'}

SPECIALIST REFERENCE:
- Rhythm: ${params.specialistInterpretation.rhythm}
- ST-T changes: ${params.specialistInterpretation.stSegmentAbnormalities} / ${params.specialistInterpretation.tWaveAbnormalities}
- Primary diagnosis: ${params.specialistInterpretation.finalInterpretation}
- Clinical significance: ${params.specialistInterpretation.clinicalSignificance}
- Next management step: ${params.specialistInterpretation.nextManagementStep}

Provide 3 brief, high-yield bullet points: (1) Accurate observations, (2) Key omissions or refinements, (3) High-stakes clinical management takeaway. Keep under 160 words. Do not invent measurements not present in the specialist reference.`;

  const response = await params.ai.models.generateContent({
    model: params.model,
    contents: prompt,
  });

  return (response.text || '').trim();
}
