import {
  ECG_PILOT_CATEGORIES,
  type CardiologyEcgQuestionRecord,
  type DailyEcgChallengeRecord,
  type EcgExamCategoryBreakdown,
  type EcgExamConfiguration,
  type EcgExamGradedItemResult,
  type EcgExamModeDefinition,
  type EcgExamModeId,
  type EcgExamResultSummary,
  type EcgExamSessionQuestionItem,
  type EcgExamSessionRecord,
  type EcgPilotCategory,
  type EcgQuestionDomain,
  type EcgVivaCriterionScore,
  type EcgVivaRecord,
  type SanitizedPreSubmissionEcgQuestion,
  type StructuredEcgInterpretation,
} from '../types/ecg.ts';
import type {
  CardiologyQuestionAttempt,
  CardiologyQuestionDifficulty,
} from '../types/cardiology.ts';
import { evaluateEcgMeasurementSubmission } from './ecgMeasurementChallenge.ts';
import { selectNonRepeatingEcgExamQuestions } from './ecgQuestionGovernance.ts';

export const ECG_PRACTICE_EXAM_DISCLAIMER =
  'Educational practice examination result only — does not represent an official EECC or board pass/fail determination.' as const;

export const ECG_EXAM_MODES: EcgExamModeDefinition[] = [
  {
    id: 'quick_5',
    label: 'Quick ECG Quiz',
    shortLabel: 'Quick 5',
    description: '5-question rapid ECG diagnostic & management drill (educational practice).',
    targetQuestionCount: 5,
    defaultDurationMinutes: 10,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    kind: 'standard_exam',
  },
  {
    id: 'standard_10',
    label: 'Standard ECG Quiz',
    shortLabel: 'Standard 10',
    description: '10-question balanced multi-category ECG practice test.',
    targetQuestionCount: 10,
    defaultDurationMinutes: 20,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    kind: 'standard_exam',
  },
  {
    id: 'mock_20',
    label: 'ECG Mock Examination',
    shortLabel: 'Mock 20',
    description: '20-question timed ECG practice examination across unique clinical traces.',
    targetQuestionCount: 20,
    defaultDurationMinutes: 40,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    kind: 'standard_exam',
  },
  {
    id: 'extended_30',
    label: 'Extended ECG Examination',
    shortLabel: 'Extended 30',
    description: '30-question extended specialist practice examination (requires ≥30 published unique traces).',
    targetQuestionCount: 30,
    defaultDurationMinutes: 60,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    kind: 'standard_exam',
  },
  {
    id: 'comprehensive_50',
    label: 'Comprehensive ECG Examination',
    shortLabel: 'Comprehensive 50',
    description: '50-question comprehensive ECG practice sitting (available once ≥50 published unique traces exist).',
    targetQuestionCount: 50,
    defaultDurationMinutes: 100,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    kind: 'standard_exam',
  },
  {
    id: 'rhythm_challenge',
    label: 'Rhythm Interpretation Challenge',
    shortLabel: 'Rhythm',
    description: 'Focused atrial fibrillation/flutter, SVT, and ventricular arrhythmia ECG challenge.',
    targetQuestionCount: 10,
    defaultDurationMinutes: 20,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    categoryPreset: [
      'Atrial fibrillation / atrial flutter',
      'Other supraventricular tachycardia',
      'Ventricular ectopy or ventricular rhythm abnormality',
    ],
    kind: 'focused_challenge',
  },
  {
    id: 'ischaemia_challenge',
    label: 'Myocardial Ischaemia Challenge',
    shortLabel: 'Ischaemia',
    description: 'Acute coronary syndrome, STEMI/NSTEMI equivalents, and ischaemic ST-T ECG challenge.',
    targetQuestionCount: 10,
    defaultDurationMinutes: 20,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    categoryPreset: ['Myocardial infarction / ischaemic abnormality'],
    kind: 'focused_challenge',
  },
  {
    id: 'conduction_challenge',
    label: 'Conduction Abnormality Challenge',
    shortLabel: 'Conduction',
    description: 'AV blocks, bundle branch blocks, and intraventricular conduction delay challenge.',
    targetQuestionCount: 10,
    defaultDurationMinutes: 20,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    categoryPreset: [
      'AV conduction abnormality',
      'Bundle branch block or intraventricular conduction delay',
    ],
    kind: 'focused_challenge',
  },
  {
    id: 'measurement_challenge',
    label: 'ECG Measurement Challenge',
    shortLabel: 'Measurement',
    description: 'Calibrated caliper measurement challenge (RR, HR, PR, QRS, QT, QTc, ST, amplitude, axis).',
    targetQuestionCount: 10,
    defaultDurationMinutes: 25,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    domainPreset: ['measurement'],
    requiresSpecialistMeasurement: true,
    kind: 'focused_challenge',
  },
  {
    id: 'management_challenge',
    label: 'Clinical Management Challenge',
    shortLabel: 'Management',
    description: 'Guideline-anchored immediate and definitive clinical management based on 12-lead ECGs.',
    targetQuestionCount: 10,
    defaultDurationMinutes: 20,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    domainPreset: ['management'],
    kind: 'focused_challenge',
  },
  {
    id: 'structured_viva',
    label: 'Structured ECG Viva',
    shortLabel: 'Structured Viva',
    description: '17-field systematic ECG reporting with side-by-side specialist rubric comparison.',
    targetQuestionCount: 1,
    defaultDurationMinutes: null,
    defaultTimed: false,
    defaultDeliveryMode: 'tutor',
    kind: 'viva',
  },
  {
    id: 'adaptive_revision',
    label: 'Adaptive ECG Revision',
    shortLabel: 'Adaptive Revision',
    description: 'Deterministic weak-topic & spaced-repetition queue tailored from your real ECG attempt history.',
    targetQuestionCount: 10,
    defaultDurationMinutes: 20,
    defaultTimed: false,
    defaultDeliveryMode: 'tutor',
    kind: 'adaptive',
  },
  {
    id: 'daily_challenge',
    label: 'Daily ECG Challenge',
    shortLabel: 'Daily Challenge',
    description: 'One stable published ECG interpretation case per day with streak tracking.',
    targetQuestionCount: 1,
    defaultDurationMinutes: null,
    defaultTimed: false,
    defaultDeliveryMode: 'tutor',
    kind: 'daily',
  },
  {
    id: 'custom_exam',
    label: 'Custom ECG Examination',
    shortLabel: 'Custom Exam',
    description: 'Configure exact categories, difficulty, domains, guideline lens, timing, and tutor/exam mode.',
    targetQuestionCount: 10,
    defaultDurationMinutes: 20,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    kind: 'custom',
  },
];

export const ECG_EXAM_MODE_BY_ID: Record<EcgExamModeId, EcgExamModeDefinition> = Object.fromEntries(
  ECG_EXAM_MODES.map((m) => [m.id, m])
) as Record<EcgExamModeId, EcgExamModeDefinition>;

export function createDefaultEcgExamConfig(modeId: EcgExamModeId = 'standard_10'): EcgExamConfiguration {
  const mode = ECG_EXAM_MODE_BY_ID[modeId] || ECG_EXAM_MODE_BY_ID.standard_10;
  return {
    modeId: mode.id,
    title: mode.label,
    questionCount: mode.targetQuestionCount,
    selectedCategories: mode.categoryPreset ? [...mode.categoryPreset] : [],
    difficulties: [],
    domains: mode.domainPreset ? [...mode.domainPreset] : [],
    statusFilter: 'all',
    guidelineFramework: 'ALL',
    timed: mode.defaultTimed,
    durationMinutes: mode.defaultDurationMinutes ?? Math.max(5, mode.targetQuestionCount * 2),
    deliveryMode: mode.defaultDeliveryMode,
    allowRepeatAssetInTeachingMode: false,
    randomizeQuestionOrder: true,
    randomizeOptionOrder: true,
    includeStructuredInterpretationForm: mode.id === 'structured_viva',
  };
}

export interface EcgPoolCandidate {
  id: string;
  linkedEcgCaseId: string;
  opaqueWaveformAssetId: string;
  ecgCaseCode: string;
  ecgDomain: EcgQuestionDomain;
  ecgCategory: EcgPilotCategory;
  difficulty: CardiologyQuestionDifficulty;
  guidelineFramework: 'ESC' | 'ACC/AHA' | 'Comparative (ESC vs ACC/AHA)' | 'International / General';
  draftCompletenessStatus: 'complete_draft' | 'incomplete_template';
  specialistMeasurementValidated: boolean;
  workflowStatus: string;
  published: boolean;
  version?: number;
}

/**
 * Deterministic Eligibility Filter for Scored ECG Examinations (Phase 3D Sections 3 & 7).
 * Strictly excludes:
 * - Unpublished / withdrawn / rejected / draft items (unless explicit `allowAdminPreviewDrafts`)
 * - Incomplete measurement templates (`draftCompletenessStatus !== 'complete_draft'`)
 * - Unvalidated measurement challenges when `ecgDomain === 'measurement'`
 */
export function filterEligibleEcgExamPool<T extends EcgPoolCandidate>(params: {
  pool: T[];
  config: Pick<
    EcgExamConfiguration,
    | 'selectedCategories'
    | 'difficulties'
    | 'domains'
    | 'statusFilter'
    | 'guidelineFramework'
    | 'allowRepeatAssetInTeachingMode'
  >;
  attempts?: Record<string, CardiologyQuestionAttempt>;
  allowAdminPreviewDrafts?: boolean;
}): {
  eligibleQuestions: T[];
  uniqueRecordingCount: number;
  maxExamQuestionsAvailable: number;
  excludedIncompleteTemplatesCount: number;
  excludedUnpublishedCount: number;
} {
  const { pool, config, attempts = {}, allowAdminPreviewDrafts = false } = params;
  let excludedIncompleteTemplatesCount = 0;
  let excludedUnpublishedCount = 0;

  const eligibleQuestions: T[] = [];

  for (const q of pool) {
    const isPublished = q.published === true && q.workflowStatus === 'Published';
    if (!allowAdminPreviewDrafts && !isPublished) {
      excludedUnpublishedCount += 1;
      continue;
    }

    // Never allow withdrawn or rejected items even in preview
    if (q.workflowStatus === 'Withdrawn' || q.workflowStatus === 'Rejected') {
      excludedUnpublishedCount += 1;
      continue;
    }

    // Section 3 & 8: Incomplete measurement templates are NEVER eligible for scored examinations
    if (q.draftCompletenessStatus !== 'complete_draft') {
      excludedIncompleteTemplatesCount += 1;
      continue;
    }
    if (q.ecgDomain === 'measurement' && !q.specialistMeasurementValidated) {
      excludedIncompleteTemplatesCount += 1;
      continue;
    }

    if (config.selectedCategories.length > 0 && !config.selectedCategories.includes(q.ecgCategory)) {
      continue;
    }
    if (config.difficulties.length > 0 && !config.difficulties.includes(q.difficulty)) {
      continue;
    }
    if (config.domains.length > 0 && !config.domains.includes(q.ecgDomain)) {
      continue;
    }

    if (config.guidelineFramework !== 'ALL') {
      if (config.guidelineFramework === 'ESC') {
        if (
          q.guidelineFramework !== 'ESC' &&
          q.guidelineFramework !== 'Comparative (ESC vs ACC/AHA)'
        ) {
          continue;
        }
      } else if (config.guidelineFramework === 'ACC/AHA') {
        if (
          q.guidelineFramework !== 'ACC/AHA' &&
          q.guidelineFramework !== 'Comparative (ESC vs ACC/AHA)'
        ) {
          continue;
        }
      }
      // 'Mixed' permits all guideline frameworks
    }

    const att = attempts[q.id];
    if (config.statusFilter === 'incorrect') {
      if (!att || (att.isCorrect && att.incorrectCount === 0)) continue;
    } else if (config.statusFilter === 'unanswered') {
      if (att && att.attemptCount > 0) continue;
    } else if (config.statusFilter === 'bookmarked') {
      if (!att || !att.bookmarked) continue;
    }

    eligibleQuestions.push(q);
  }

  const uniqueRecordingCount = new Set(eligibleQuestions.map((q) => q.opaqueWaveformAssetId)).size;
  const maxExamQuestionsAvailable = config.allowRepeatAssetInTeachingMode
    ? eligibleQuestions.length
    : uniqueRecordingCount;

  return {
    eligibleQuestions,
    uniqueRecordingCount,
    maxExamQuestionsAvailable,
    excludedIncompleteTemplatesCount,
    excludedUnpublishedCount,
  };
}

/** Deterministic PRNG (Mulberry32) for reproducible tests and Daily Challenge stability */
export function createSeededRng(seedString: string): () => number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedString.length; i += 1) {
    h ^= seedString.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let state = h >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleWithRng<T>(items: T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateOptionPermutation(
  randomize: boolean,
  rng: () => number = Math.random
): [number, number, number, number, number] {
  const base: [number, number, number, number, number] = [0, 1, 2, 3, 4];
  if (!randomize) return base;
  return shuffleWithRng(base, rng) as [number, number, number, number, number];
}

export function remapSelectedIndexToCanonical(
  displayedIndex: number,
  optionOrder: readonly number[]
): number {
  if (
    !Number.isInteger(displayedIndex) ||
    displayedIndex < 0 ||
    displayedIndex >= optionOrder.length
  ) {
    return -1;
  }
  return optionOrder[displayedIndex];
}

export function remapCanonicalIndexToDisplayed(
  canonicalIndex: number,
  optionOrder: readonly number[]
): number {
  return optionOrder.indexOf(canonicalIndex);
}

export function applyOptionPermutationToSanitizedQuestion(
  sanitized: SanitizedPreSubmissionEcgQuestion,
  optionOrder: [number, number, number, number, number]
): SanitizedPreSubmissionEcgQuestion {
  const reorderedOptions = optionOrder.map((canonicalIdx) => sanitized.options[canonicalIdx]) as [
    string,
    string,
    string,
    string,
    string,
  ];
  return {
    ...sanitized,
    options: reorderedOptions,
  };
}

/**
 * Intelligent ECG Exam Selector (Phase 3D Section 7).
 * Reuses `selectNonRepeatingEcgExamQuestions` to guarantee zero duplicate ECG assets by default,
 * while applying balanced category & difficulty round-robin distribution, weak-topic prioritization,
 * and randomized question + option ordering.
 */
export function buildIntelligentEcgExamSelection<T extends EcgPoolCandidate>(params: {
  eligiblePool: T[];
  requestedCount: number;
  allowRepeatAssetInTeachingMode?: boolean;
  randomizeQuestionOrder?: boolean;
  randomizeOptionOrder?: boolean;
  priorityQuestionIds?: string[];
  weakCategories?: string[];
  seed?: string;
}): {
  selected: T[];
  optionOrders: Record<string, [number, number, number, number, number]>;
  uniqueAssetCount: number;
  cappedByUniqueRecordings: boolean;
  categoryDistribution: Record<string, number>;
  difficultyDistribution: Record<string, number>;
} {
  const {
    eligiblePool,
    requestedCount,
    allowRepeatAssetInTeachingMode = false,
    randomizeQuestionOrder = true,
    randomizeOptionOrder = true,
    priorityQuestionIds = [],
    weakCategories = [],
    seed,
  } = params;

  const rng = seed ? createSeededRng(seed) : Math.random;
  const safeCount = Math.max(0, Math.floor(requestedCount));
  if (safeCount === 0 || eligiblePool.length === 0) {
    return {
      selected: [],
      optionOrders: {},
      uniqueAssetCount: 0,
      cappedByUniqueRecordings: false,
      categoryDistribution: {},
      difficultyDistribution: {},
    };
  }

  // Deduplicate by question ID first
  const seenIds = new Set<string>();
  const dedupedPool = eligiblePool.filter((q) => {
    if (seenIds.has(q.id)) return false;
    seenIds.add(q.id);
    return true;
  });

  const priorityRank = new Map<string, number>();
  priorityQuestionIds.forEach((id, idx) => priorityRank.set(id, idx));
  const weakCatSet = new Set(weakCategories);

  // Group into category buckets for balanced round-robin coverage
  const buckets = new Map<string, T[]>();
  const workingList = randomizeQuestionOrder ? shuffleWithRng(dedupedPool, rng) : [...dedupedPool];

  // Prioritize explicit adaptive IDs and weak categories inside each bucket
  workingList.sort((a, b) => {
    const aPri = priorityRank.has(a.id) ? priorityRank.get(a.id)! : Number.MAX_SAFE_INTEGER;
    const bPri = priorityRank.has(b.id) ? priorityRank.get(b.id)! : Number.MAX_SAFE_INTEGER;
    if (aPri !== bPri) return aPri - bPri;
    const aWeak = weakCatSet.has(a.ecgCategory) ? 0 : 1;
    const bWeak = weakCatSet.has(b.ecgCategory) ? 0 : 1;
    return aWeak - bWeak;
  });

  for (const item of workingList) {
    const list = buckets.get(item.ecgCategory) || [];
    list.push(item);
    buckets.set(item.ecgCategory, list);
  }

  // Round-robin interleave across categories while alternating difficulties
  const categoryKeys = Array.from(buckets.keys());
  if (randomizeQuestionOrder) {
    // Keep weak categories slightly earlier while shuffling peers
    categoryKeys.sort((a, b) => {
      const aw = weakCatSet.has(a) ? 0 : 1;
      const bw = weakCatSet.has(b) ? 0 : 1;
      if (aw !== bw) return aw - bw;
      return rng() - 0.5;
    });
  }

  const balancedCandidateOrder: T[] = [];
  let remaining = true;
  let lastDifficulty: CardiologyQuestionDifficulty | null = null;
  while (remaining) {
    remaining = false;
    for (const key of categoryKeys) {
      const bucket = buckets.get(key);
      if (!bucket || bucket.length === 0) continue;
      remaining = true;
      // Pick an item with a different difficulty from the previous pick if available
      let pickIdx = 0;
      if (lastDifficulty && bucket.length > 1) {
        const diffIdx = bucket.findIndex((x) => x.difficulty !== lastDifficulty);
        if (diffIdx >= 0) pickIdx = diffIdx;
      }
      const [picked] = bucket.splice(pickIdx, 1);
      lastDifficulty = picked.difficulty;
      balancedCandidateOrder.push(picked);
    }
  }

  // Delegate anti-repeat enforcement directly to Phase 3C `selectNonRepeatingEcgExamQuestions`
  const antiRepeat = selectNonRepeatingEcgExamQuestions(balancedCandidateOrder, safeCount, {
    allowRepeatAssetInTeachingMode,
  });

  const finalSelected = randomizeQuestionOrder
    ? shuffleWithRng(antiRepeat.selected, rng)
    : antiRepeat.selected;

  const optionOrders: Record<string, [number, number, number, number, number]> = {};
  const categoryDistribution: Record<string, number> = {};
  const difficultyDistribution: Record<string, number> = {};

  for (const q of finalSelected) {
    optionOrders[q.id] = generateOptionPermutation(randomizeOptionOrder, rng);
    categoryDistribution[q.ecgCategory] = (categoryDistribution[q.ecgCategory] || 0) + 1;
    difficultyDistribution[q.difficulty] = (difficultyDistribution[q.difficulty] || 0) + 1;
  }

  return {
    selected: finalSelected,
    optionOrders,
    uniqueAssetCount: antiRepeat.uniqueAssetCount,
    cappedByUniqueRecordings: antiRepeat.cappedByUniqueRecordings,
    categoryDistribution,
    difficultyDistribution,
  };
}

/**
 * Compute remaining seconds strictly from persisted `deadlineMs` so page reloads NEVER reset the timer.
 */
export function computeRemainingSecondsFromDeadline(
  deadlineMs: number | null | undefined,
  nowMs: number = Date.now()
): number | null {
  if (deadlineMs === null || deadlineMs === undefined || !Number.isFinite(deadlineMs)) {
    return null;
  }
  return Math.max(0, Math.ceil((deadlineMs - nowMs) / 1000));
}

export function isExamSessionExpired(
  session: Pick<EcgExamSessionRecord, 'timed' | 'deadlineMs' | 'status'>,
  nowMs: number = Date.now()
): boolean {
  if (session.status !== 'in_progress') return false;
  if (!session.timed || !session.deadlineMs) return false;
  return nowMs >= session.deadlineMs;
}

/**
 * Identify any questions in an active session that have been withdrawn, unpublished, or removed mid-exam.
 */
export function detectWithdrawnExamQuestions(
  sessionQuestionIds: string[],
  liveQuestionLookup: Record<string, { published: boolean; workflowStatus: string } | undefined>,
  isAdminPreview = false
): string[] {
  const withdrawn: string[] = [];
  for (const qId of sessionQuestionIds) {
    const live = liveQuestionLookup[qId];
    if (!live) {
      withdrawn.push(qId);
      continue;
    }
    if (live.workflowStatus === 'Withdrawn' || live.workflowStatus === 'Rejected') {
      withdrawn.push(qId);
      continue;
    }
    if (!isAdminPreview && (!live.published || live.workflowStatus !== 'Published')) {
      withdrawn.push(qId);
    }
  }
  return withdrawn;
}

/**
 * Score a completed ECG examination session safely (Phase 3D Sections 4, 6, 8, 11).
 * - Excludes withdrawn questions from numerator and denominator.
 * - Remaps displayed option indices back to canonical option indices via `optionOrders`.
 * - Never counts unvalidated measurement templates as incorrect (`status: 'unvalidated_measurement'`).
 * - Never invents official EECC pass marks or board pass predictions.
 */
export function scoreEcgExamSession(params: {
  session: Pick<
    EcgExamSessionRecord,
    | 'sessionId'
    | 'modeId'
    | 'title'
    | 'questionIds'
    | 'optionOrders'
    | 'selectedDisplayAnswers'
    | 'measurementInputs'
    | 'timeSpentByQuestionSec'
    | 'withdrawnQuestionIds'
    | 'startedAtMs'
    | 'isAdminPreview'
  >;
  fullQuestionsById: Record<string, CardiologyEcgQuestionRecord>;
  nowMs?: number;
}): EcgExamResultSummary {
  const { session, fullQuestionsById, nowMs = Date.now() } = params;
  const withdrawnSet = new Set(session.withdrawnQuestionIds || []);

  const itemResults: EcgExamGradedItemResult[] = [];
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let withdrawnCount = 0;
  let unvalidatedMeasurementCount = 0;

  const catMap = new Map<string, { attempted: number; correct: number }>();
  const diffMap = new Map<string, { attempted: number; correct: number }>();
  const domMap = new Map<string, { attempted: number; correct: number }>();
  const missedFindingMap = new Map<string, { missedCount: number; totalCount: number }>();

  for (const qId of session.questionIds) {
    const q = fullQuestionsById[qId];
    const optionOrder: [number, number, number, number, number] =
      session.optionOrders[qId] || [0, 1, 2, 3, 4];
    const timeSpentSec = Math.max(0, Math.round(session.timeSpentByQuestionSec[qId] || 0));

    const isWithdrawn =
      withdrawnSet.has(qId) ||
      !q ||
      q.workflowStatus === 'Withdrawn' ||
      q.workflowStatus === 'Rejected' ||
      (!session.isAdminPreview && (!q.published || q.workflowStatus !== 'Published'));

    if (isWithdrawn) {
      withdrawnCount += 1;
      if (q) {
        itemResults.push({
          questionId: q.id,
          linkedEcgCaseId: q.linkedEcgCaseId,
          ecgCaseCode: q.ecgCaseCode,
          ecgDomain: q.ecgDomain,
          ecgCategory: q.ecgCategory,
          difficulty: q.difficulty,
          guidelineFramework: q.guidelineFramework,
          status: 'withdrawn',
          selectedDisplayIndex: null,
          selectedCanonicalIndex: null,
          correctCanonicalIndex: q.correctIndex,
          correctDisplayIndex: remapCanonicalIndexToDisplayed(q.correctIndex, optionOrder),
          optionOrder,
          timeSpentSec,
          title: 'Withdrawn ECG Item (Excluded from Score)',
          correctAnswerExplanation:
            'This ECG question was withdrawn by specialist governance during your sitting and has been safely excluded from scoring.',
          incorrectOptionExplanations: q.incorrectOptionExplanations,
          pathophysiology: '',
          clinicalManagementImplications: '',
          examinationPearl: '',
          commonExaminationTrap: '',
          structuredEcgInterpretation: q.structuredEcgInterpretation,
          guidelineReferences: [],
          trialReferenceIds: [],
          measurementEvaluation: null,
        });
      }
      continue;
    }

    const selectedDisplay =
      typeof session.selectedDisplayAnswers[qId] === 'number'
        ? session.selectedDisplayAnswers[qId]
        : null;
    const selectedCanonical =
      selectedDisplay !== null ? remapSelectedIndexToCanonical(selectedDisplay, optionOrder) : null;
    const correctDisplayIndex = remapCanonicalIndexToDisplayed(q.correctIndex, optionOrder);

    const rawMeasVal = session.measurementInputs?.[qId];
    const measurementEvaluation =
      q.measurementChallenge && typeof rawMeasVal === 'number' && Number.isFinite(rawMeasVal)
        ? evaluateEcgMeasurementSubmission({
            spec: q.measurementChallenge,
            learnerValue: rawMeasVal,
          })
        : null;

    let status: EcgExamGradedItemResult['status'];
    if (
      q.ecgDomain === 'measurement' &&
      q.measurementChallenge &&
      !q.measurementChallenge.specialistReferenceValidated
    ) {
      // Unvalidated measurement challenges are NEVER counted wrong
      status = 'unvalidated_measurement';
      unvalidatedMeasurementCount += 1;
    } else if (
      q.ecgDomain === 'measurement' &&
      measurementEvaluation &&
      measurementEvaluation.gradable &&
      selectedCanonical === null
    ) {
      status = measurementEvaluation.passed ? 'correct' : 'incorrect';
    } else if (selectedCanonical === null || selectedCanonical < 0) {
      status = 'unanswered';
      unansweredCount += 1;
    } else if (selectedCanonical === q.correctIndex) {
      // If both MCQ and validated measurement were submitted, both must pass when measurement challenge is present
      if (measurementEvaluation && measurementEvaluation.gradable && measurementEvaluation.passed === false) {
        status = 'incorrect';
      } else {
        status = 'correct';
      }
    } else {
      status = 'incorrect';
    }

    if (status === 'correct') correctCount += 1;
    if (status === 'incorrect') incorrectCount += 1;

    if (status !== 'unvalidated_measurement') {
      const catEntry = catMap.get(q.ecgCategory) || { attempted: 0, correct: 0 };
      catEntry.attempted += 1;
      if (status === 'correct') catEntry.correct += 1;
      catMap.set(q.ecgCategory, catEntry);

      const diffEntry = diffMap.get(q.difficulty) || { attempted: 0, correct: 0 };
      diffEntry.attempted += 1;
      if (status === 'correct') diffEntry.correct += 1;
      diffMap.set(q.difficulty, diffEntry);

      const domLabel =
        q.ecgDomain === 'diagnosis'
          ? 'Diagnosis & Pattern Recognition'
          : q.ecgDomain === 'measurement'
          ? 'ECG Measurements'
          : 'Clinical Management';
      const domEntry = domMap.get(domLabel) || { attempted: 0, correct: 0 };
      domEntry.attempted += 1;
      if (status === 'correct') domEntry.correct += 1;
      domMap.set(domLabel, domEntry);

      const findEntry = missedFindingMap.get(q.ecgCategory) || { missedCount: 0, totalCount: 0 };
      findEntry.totalCount += 1;
      if (status !== 'correct') findEntry.missedCount += 1;
      missedFindingMap.set(q.ecgCategory, findEntry);
    }

    itemResults.push({
      questionId: q.id,
      linkedEcgCaseId: q.linkedEcgCaseId,
      ecgCaseCode: q.ecgCaseCode,
      ecgDomain: q.ecgDomain,
      ecgCategory: q.ecgCategory,
      difficulty: q.difficulty,
      guidelineFramework: q.guidelineFramework,
      status,
      selectedDisplayIndex: selectedDisplay,
      selectedCanonicalIndex: selectedCanonical,
      correctCanonicalIndex: q.correctIndex,
      correctDisplayIndex,
      optionOrder,
      timeSpentSec,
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
    });
  }

  const scoredQuestions = correctCount + incorrectCount + unansweredCount;
  const percentageScore =
    scoredQuestions > 0 ? Math.round((correctCount / scoredQuestions) * 100) : null;

  const summedItemSec = Object.values(session.timeSpentByQuestionSec || {}).reduce(
    (s, v) => s + Math.max(0, v || 0),
    0
  );
  const wallClockSec = Math.max(0, Math.round((nowMs - session.startedAtMs) / 1000));
  const totalTimeSec = summedItemSec > 0 ? Math.min(wallClockSec || summedItemSec, Math.max(summedItemSec, wallClockSec)) : wallClockSec;
  const averageTimePerQuestionSec =
    scoredQuestions > 0 ? Math.round(totalTimeSec / scoredQuestions) : 0;

  const toBreakdown = (map: Map<string, { attempted: number; correct: number }>): EcgExamCategoryBreakdown[] =>
    Array.from(map.entries()).map(([label, stat]) => ({
      label,
      attempted: stat.attempted,
      correct: stat.correct,
      accuracyPct: stat.attempted > 0 ? Math.round((stat.correct / stat.attempted) * 100) : null,
    }));

  const frequentlyMissedFindings = Array.from(missedFindingMap.entries())
    .filter(([, s]) => s.missedCount > 0)
    .map(([label, s]) => ({
      label,
      missedCount: s.missedCount,
      totalCount: s.totalCount,
    }))
    .sort((a, b) => b.missedCount - a.missedCount || b.totalCount - a.totalCount)
    .slice(0, 6);

  return {
    sessionId: session.sessionId,
    modeId: session.modeId,
    title: session.title,
    totalQuestions: session.questionIds.length,
    scoredQuestions,
    correctCount,
    incorrectCount,
    unansweredCount,
    withdrawnCount,
    unvalidatedMeasurementCount,
    percentageScore,
    totalTimeSec,
    averageTimePerQuestionSec,
    byCategory: toBreakdown(catMap),
    byDifficulty: toBreakdown(diffMap),
    byDomain: toBreakdown(domMap),
    frequentlyMissedFindings,
    itemResults,
    completedAtIso: new Date(nowMs).toISOString(),
    disclaimer: ECG_PRACTICE_EXAM_DISCLAIMER,
  };
}

/**
 * Format YYYY-MM-DD in local or UTC calendar date for deterministic Daily ECG Challenge selection.
 */
export function getEcgDateKey(date: Date = new Date()): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Deterministic Daily ECG Challenge Selector (Phase 3D Section 10).
 * Always selects the exact same single published ECG question for a given `dateKey` (`YYYY-MM-DD`)
 * with zero scheduled jobs and zero AI calls. Returns `null` when 0 published items exist.
 */
export function selectDailyEcgChallengeQuestion<T extends { id: string }>(
  eligiblePublishedPool: T[],
  dateKey: string = getEcgDateKey()
): T | null {
  if (!eligiblePublishedPool || eligiblePublishedPool.length === 0) return null;
  const sorted = [...eligiblePublishedPool].sort((a, b) => a.id.localeCompare(b.id));
  const rng = createSeededRng(`cardiology_daily_ecg_${dateKey}`);
  const idx = Math.floor(rng() * sorted.length);
  return sorted[idx] || sorted[0];
}

/**
 * Compute authentic Daily ECG Challenge streak from real completed DailyEcgChallengeRecord entries.
 */
export function computeDailyEcgStreak(
  records: DailyEcgChallengeRecord[],
  todayDateKey: string = getEcgDateKey()
): {
  currentStreak: number;
  longestStreak: number;
  totalCompleted: number;
  completedToday: boolean;
} {
  if (!records || records.length === 0) {
    return { currentStreak: 0, longestStreak: 0, totalCompleted: 0, completedToday: false };
  }

  const uniqueDates = Array.from(new Set(records.map((r) => r.dateKey))).sort();
  const dateSet = new Set(uniqueDates);
  const completedToday = dateSet.has(todayDateKey);

  const shiftDateKey = (key: string, deltaDays: number): string => {
    const dt = new Date(`${key}T00:00:00Z`);
    dt.setUTCDate(dt.getUTCDate() + deltaDays);
    return getEcgDateKey(dt);
  };

  // Current streak counts backward from today (or yesterday if today not yet done)
  let currentStreak = 0;
  let cursor = completedToday ? todayDateKey : shiftDateKey(todayDateKey, -1);
  while (dateSet.has(cursor)) {
    currentStreak += 1;
    cursor = shiftDateKey(cursor, -1);
  }

  // Longest historical streak
  let longestStreak = 0;
  let running = 0;
  let prev: string | null = null;
  for (const key of uniqueDates) {
    if (prev && shiftDateKey(prev, 1) === key) {
      running += 1;
    } else {
      running = 1;
    }
    if (running > longestStreak) longestStreak = running;
    prev = key;
  }

  return {
    currentStreak,
    longestStreak,
    totalCompleted: uniqueDates.length,
    completedToday,
  };
}

const VIVA_FIELD_LABELS: { field: keyof StructuredEcgInterpretation; label: string }[] = [
  { field: 'recordingQuality', label: '1. Recording Quality & Calibration' },
  { field: 'heartRate', label: '2. Ventricular Heart Rate' },
  { field: 'rhythm', label: '3. Underlying Rhythm & P-QRS Relationship' },
  { field: 'cardiacAxis', label: '4. Frontal-Plane Cardiac Axis' },
  { field: 'pWaveMorphology', label: '5. P-Wave / Atrial Activity' },
  { field: 'prInterval', label: '6. PR Interval & AV Conduction' },
  { field: 'qrsDuration', label: '7. QRS Duration' },
  { field: 'qrsMorphology', label: '8. QRS Morphology & Bundle Branch Pattern' },
  { field: 'rWaveProgression', label: '9. Precordial R-Wave Progression' },
  { field: 'qtInterval', label: '10. Uncorrected QT Interval' },
  { field: 'qtAndQtc', label: '11. Corrected QTc Interval' },
  { field: 'stSegmentAbnormalities', label: '12. ST-Segment Abnormalities' },
  { field: 'tWaveAbnormalities', label: '13. T-Wave Abnormalities' },
  { field: 'finalInterpretation', label: '14. Primary ECG Diagnosis' },
  { field: 'differentialDiagnoses', label: '15. Differential Diagnoses' },
  { field: 'clinicalSignificance', label: '16. Clinical Significance & Risk' },
  { field: 'nextManagementStep', label: '17. Recommended Next Management Step' },
];

function extractSingleNumericValue(text: string): number | null {
  const match = text.match(/-?\d+(?:\.\d+)?/);
  if (!match) return null;
  const parsed = Number(match[0]);
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * Evaluate a Structured ECG Viva submission (Phase 3D Section 9).
 * Uses deterministic numeric scoring ONLY when the linked question has a specialist-validated
 * numerical measurement reference matching the field; all free-text fields use a structured
 * learner self-assessment rubric against the specialist reference interpretation.
 */
export function buildStructuredEcgVivaEvaluation(params: {
  question: CardiologyEcgQuestionRecord;
  learnerInterpretation: StructuredEcgInterpretation;
  timeSpentSec: number;
  selfRatings?: Partial<Record<keyof StructuredEcgInterpretation, 'accurate' | 'partial' | 'missed'>>;
  optionalAiFeedback?: string | null;
}): EcgVivaRecord {
  const { question, learnerInterpretation, timeSpentSec, selfRatings = {}, optionalAiFeedback = null } = params;
  const specRef = question.structuredEcgInterpretation;

  // Map validated numerical measurement challenge to its corresponding viva field (if validated)
  const validatedSpec =
    question.measurementChallenge &&
    question.measurementChallenge.specialistReferenceValidated &&
    question.measurementChallenge.referenceValue !== null
      ? question.measurementChallenge
      : null;

  const validatedFieldByParam: Partial<Record<string, keyof StructuredEcgInterpretation>> = {
    heart_rate: 'heartRate',
    pr_interval: 'prInterval',
    qrs_duration: 'qrsDuration',
    qt_interval: 'qtInterval',
    qtc_interval: 'qtAndQtc',
    frontal_qrs_axis: 'cardiacAxis',
    st_deviation: 'stSegmentAbnormalities',
  };
  const deterministicField = validatedSpec ? validatedFieldByParam[validatedSpec.parameter] : undefined;

  let deterministicCriteriaCount = 0;
  let deterministicPassedCount = 0;
  let selfAssessedAccurateCount = 0;
  let selfAssessedPartialCount = 0;
  let selfAssessedMissedCount = 0;

  const criteria: EcgVivaCriterionScore[] = VIVA_FIELD_LABELS.map(({ field, label }) => {
    const learnerVal = (learnerInterpretation[field] || '').trim();
    const refVal = (specRef[field] || 'Not specified in specialist template.').trim();

    if (deterministicField && field === deterministicField && validatedSpec) {
      deterministicCriteriaCount += 1;
      const numericInput = extractSingleNumericValue(learnerVal);
      if (numericInput !== null) {
        const evalRes = evaluateEcgMeasurementSubmission({
          spec: validatedSpec,
          learnerValue: numericInput,
        });
        if (evalRes.passed) deterministicPassedCount += 1;
        return {
          field,
          label,
          gradingType: 'deterministic_numeric',
          learnerResponse: learnerVal,
          specialistReference: `${validatedSpec.referenceValue} ± ${validatedSpec.toleranceAbs} ${validatedSpec.unit} (${refVal})`,
          deterministicPassed: evalRes.passed,
          note: evalRes.explanation,
        };
      }
      return {
        field,
        label,
        gradingType: 'deterministic_numeric',
        learnerResponse: learnerVal || '(no numerical value entered)',
        specialistReference: `${validatedSpec.referenceValue} ± ${validatedSpec.toleranceAbs} ${validatedSpec.unit} (${refVal})`,
        deterministicPassed: false,
        note: `Include a numeric value in ${validatedSpec.unit} for deterministic tolerance verification.`,
      };
    }

    const rating = selfRatings[field] || null;
    if (rating === 'accurate') selfAssessedAccurateCount += 1;
    if (rating === 'partial') selfAssessedPartialCount += 1;
    if (rating === 'missed') selfAssessedMissedCount += 1;

    return {
      field,
      label,
      gradingType: 'self_assessment_rubric',
      learnerResponse: learnerVal || '(left blank)',
      specialistReference: refVal,
      selfAssessmentRating: rating,
    };
  });

  return {
    vivaId: `viva_${Date.now().toString(36)}`,
    questionId: question.id,
    linkedEcgCaseId: question.linkedEcgCaseId,
    ecgCaseCode: question.ecgCaseCode,
    submittedAtIso: new Date().toISOString(),
    timeSpentSec: Math.max(0, Math.round(timeSpentSec)),
    learnerInterpretation,
    criteria,
    deterministicCriteriaCount,
    deterministicPassedCount,
    selfAssessedAccurateCount,
    selfAssessedPartialCount,
    selfAssessedMissedCount,
    optionalAiFeedback,
  };
}

export function getAllEcgPilotCategories(): EcgPilotCategory[] {
  return [...ECG_PILOT_CATEGORIES];
}
