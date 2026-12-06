import { CARDIOLOGY_DIFFICULTIES, type CardiologyQuestionAttempt, type CardiologyQuestionDifficulty } from '../types/cardiology.ts';
import { ECHO_200_QUESTION_CURRICULUM } from '../data/echoCurriculum.ts';
import {
  ECHO_200_CURRICULUM_CATEGORIES,
  ECHO_QUESTION_DOMAIN_LABELS,
  type CardiologyEchoQuestionRecord,
  type EchoCurriculumCategory200,
  type EchoQuestionDomain,
  type SanitizedPreSubmissionEchoQuestion,
} from '../types/echoQuestions.ts';
import {
  ECHO_PRACTICE_EXAM_DISCLAIMER,
  type EchoAdminExamReadinessSnapshot,
  type EchoExamBreakdownRow,
  type EchoExamConfiguration,
  type EchoExamGradedItemResult,
  type EchoExamModeDefinition,
  type EchoExamModeId,
  type EchoExamResultSummary,
  type EchoExamSessionRecord,
  type EchoNumericalEntryEvaluation,
  type EchoQuestionEligibilityResult,
  type EchoStudyPlanConfig,
  type EchoStudyPlanOutput,
  type EchoStudyPlanWeekBlock,
} from '../types/echoExamination.ts';
import {
  generateDeterministicOptionOrder,
  hashSeedString,
  isDeadlineExpired,
  remapCanonicalIndexToDisplay,
  remapDisplayIndexToCanonical,
  seededShuffle,
  toUtcDateKey,
} from './cardiologyExamShared.ts';

/**
 * All 18 Echocardiography Examination Centre Modes (Phase 4E Section 5)
 */
export const ECHO_EXAM_MODES: EchoExamModeDefinition[] = [
  {
    id: 'quick_5',
    order: 1,
    label: 'Quick Echo Quiz',
    shortLabel: 'Quick 5',
    description: '5-question rapid echocardiography diagnostic, calculation, and management drill.',
    targetQuestionCount: 5,
    defaultDurationMinutes: 10,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'calculator_assisted',
    kind: 'standard_exam',
  },
  {
    id: 'standard_10',
    order: 2,
    label: 'Standard Echo Quiz',
    shortLabel: 'Standard 10',
    description: '10-question balanced multi-category echocardiography practice assessment.',
    targetQuestionCount: 10,
    defaultDurationMinutes: 20,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'calculator_assisted',
    kind: 'standard_exam',
  },
  {
    id: 'mock_20',
    order: 3,
    label: 'Echo Mock Examination',
    shortLabel: 'Mock 20',
    description: '20-question timed echocardiography practice examination across non-repeating recordings.',
    targetQuestionCount: 20,
    defaultDurationMinutes: 40,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'calculator_assisted',
    kind: 'standard_exam',
  },
  {
    id: 'extended_30',
    order: 4,
    label: 'Extended Echo Examination',
    shortLabel: 'Extended 30',
    description: '30-question extended specialist echocardiography examination (enabled once >=30 eligible items exist).',
    targetQuestionCount: 30,
    defaultDurationMinutes: 60,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'calculator_assisted',
    kind: 'standard_exam',
  },
  {
    id: 'comprehensive_50',
    order: 5,
    label: 'Comprehensive Echo Examination',
    shortLabel: 'Comprehensive 50',
    description: '50-question comprehensive EECC/EACVI-style echocardiography sitting (enabled once >=50 eligible items exist).',
    targetQuestionCount: 50,
    defaultDurationMinutes: 100,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'calculator_assisted',
    kind: 'standard_exam',
  },
  {
    id: 'standard_views_challenge',
    order: 6,
    label: 'Standard Views and Anatomy Challenge',
    shortLabel: 'Views & Anatomy',
    description: 'Acoustic windows, anatomical landmarks, imaging planes, and acquisition pitfalls.',
    targetQuestionCount: 5,
    defaultDurationMinutes: 10,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'unassisted',
    categoryPreset: ['Standard views and anatomy'],
    kind: 'focused_challenge',
  },
  {
    id: 'lv_function_challenge',
    order: 7,
    label: 'LV Function and Wall Motion Challenge',
    shortLabel: 'LV & Wall Motion',
    description: 'LV systolic quantification, regional wall motion territories, and biplane Simpson principles.',
    targetQuestionCount: 5,
    defaultDurationMinutes: 12,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'calculator_assisted',
    categoryPreset: ['LV systolic function and wall motion'],
    kind: 'focused_challenge',
  },
  {
    id: 'diastolic_function_challenge',
    order: 8,
    label: 'Diastolic Function Challenge',
    shortLabel: 'Diastology',
    description: '2025 ASE diastolic grading, filling pressures, LA volume/strain, and HFpEF haemodynamics.',
    targetQuestionCount: 5,
    defaultDurationMinutes: 12,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'calculator_assisted',
    categoryPreset: ['Diastolic function'],
    kind: 'focused_challenge',
  },
  {
    id: 'valvular_heart_disease_challenge',
    order: 9,
    label: 'Valvular Heart Disease Challenge',
    shortLabel: 'Valvular HD',
    description: 'Aortic stenosis, mitral stenosis, PISA/EROA regurgitation, prosthetic valves, and intervention thresholds.',
    targetQuestionCount: 10,
    defaultDurationMinutes: 20,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'calculator_assisted',
    categoryPreset: ['Valvular heart disease'],
    kind: 'focused_challenge',
  },
  {
    id: 'rv_ph_challenge',
    order: 10,
    label: 'RV Function and Pulmonary Hypertension Challenge',
    shortLabel: 'RV & PH',
    description: 'RV FAC, TAPSE, RV-PA coupling, TRV/RVSP estimation, and ESC/ERS pulmonary hypertension probability.',
    targetQuestionCount: 5,
    defaultDurationMinutes: 12,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'calculator_assisted',
    categoryPreset: ['RV function and pulmonary hypertension'],
    kind: 'focused_challenge',
  },
  {
    id: 'cardiomyopathy_strain_challenge',
    order: 11,
    label: 'Cardiomyopathy and Strain Challenge',
    shortLabel: 'CMP & Strain',
    description: 'HCM, amyloidosis, DCM, ARVC, apical sparing, and GLS relative change interpretation.',
    targetQuestionCount: 5,
    defaultDurationMinutes: 12,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'calculator_assisted',
    categoryPreset: ['Cardiomyopathies and strain'],
    kind: 'focused_challenge',
  },
  {
    id: 'haemodynamic_calculation_challenge',
    order: 12,
    label: 'Haemodynamic Calculation Challenge',
    shortLabel: 'Haemodynamics',
    description: 'Constructed media-free Doppler, continuity equation, PISA, LVEF, LVMI, RVSP, and GLS calculations.',
    targetQuestionCount: 10,
    defaultDurationMinutes: 25,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'calculator_assisted',
    domainPreset: ['constructed_haemodynamic_calculation'],
    kind: 'focused_challenge',
  },
  {
    id: 'authentic_video_challenge',
    order: 13,
    label: 'Authentic Video Interpretation Challenge',
    shortLabel: 'Authentic Video',
    description: 'Authentic clinical echocardiography cine-loop interpretation with non-repeating cases.',
    targetQuestionCount: 10,
    defaultDurationMinutes: 20,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'unassisted',
    domainPreset: ['authentic_video_interpretation'],
    kind: 'focused_challenge',
  },
  {
    id: 'guideline_reasoning_challenge',
    order: 14,
    label: 'Guideline-Based Clinical Reasoning Challenge',
    shortLabel: 'Guideline Reasoning',
    description: 'ESC vs ACC/AHA vs ASE/EACVI echocardiography intervention and diagnostic pathway decisions.',
    targetQuestionCount: 8,
    defaultDurationMinutes: 16,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'unassisted',
    domainPreset: ['guideline_clinical_reasoning'],
    kind: 'focused_challenge',
  },
  {
    id: 'structured_viva',
    order: 15,
    label: 'Structured Echocardiography Viva',
    shortLabel: 'Structured Viva',
    description: '15-section systematic echocardiographic viva with 8-domain self-assessment & objective rubric.',
    targetQuestionCount: 1,
    defaultDurationMinutes: null,
    defaultTimed: false,
    defaultDeliveryMode: 'tutor',
    defaultCalculatorPolicy: 'structured_teaching_mode',
    kind: 'viva',
  },
  {
    id: 'adaptive_revision',
    order: 16,
    label: 'Adaptive Echo Revision',
    shortLabel: 'Adaptive Revision',
    description: 'Deterministic weak-category, weak-calculation, and spaced-repetition revision queue.',
    targetQuestionCount: 10,
    defaultDurationMinutes: 20,
    defaultTimed: false,
    defaultDeliveryMode: 'tutor',
    defaultCalculatorPolicy: 'structured_teaching_mode',
    kind: 'adaptive',
  },
  {
    id: 'daily_challenge',
    order: 17,
    label: 'Daily Echo Challenge',
    shortLabel: 'Daily Challenge',
    description: 'One deterministic published echocardiography question per UTC day with streak protection.',
    targetQuestionCount: 1,
    defaultDurationMinutes: null,
    defaultTimed: false,
    defaultDeliveryMode: 'tutor',
    defaultCalculatorPolicy: 'calculator_assisted',
    kind: 'daily',
  },
  {
    id: 'custom_exam',
    order: 18,
    label: 'Custom Echo Examination Builder',
    shortLabel: 'Custom Exam',
    description: 'Configure exact categories, difficulty, domains, guideline lens, timing, and calculator policy.',
    targetQuestionCount: 10,
    defaultDurationMinutes: 20,
    defaultTimed: true,
    defaultDeliveryMode: 'exam',
    defaultCalculatorPolicy: 'calculator_assisted',
    kind: 'custom',
  },
];

export const ECHO_EXAM_MODE_BY_ID: Record<EchoExamModeId, EchoExamModeDefinition> = Object.fromEntries(
  ECHO_EXAM_MODES.map((m) => [m.id, m])
) as Record<EchoExamModeId, EchoExamModeDefinition>;

export function createDefaultEchoExamConfig(
  modeId: EchoExamModeId = 'standard_10'
): EchoExamConfiguration {
  const mode = ECHO_EXAM_MODE_BY_ID[modeId] || ECHO_EXAM_MODE_BY_ID.standard_10;
  const domainPreset = mode.domainPreset ? [...mode.domainPreset] : [];
  return {
    modeId: mode.id,
    title: mode.label,
    questionCount: mode.targetQuestionCount,
    selectedCategories: mode.categoryPreset ? [...mode.categoryPreset] : [],
    difficulties: [],
    domains: domainPreset,
    includeVideoLinked:
      domainPreset.length === 0 || domainPreset.includes('authentic_video_interpretation'),
    includeConstructedNumerical:
      domainPreset.length === 0 || domainPreset.includes('constructed_haemodynamic_calculation'),
    includeGuidelineReasoning:
      domainPreset.length === 0 || domainPreset.includes('guideline_clinical_reasoning'),
    statusFilter: 'all',
    guidelineFramework: 'ALL',
    timed: mode.defaultTimed,
    durationMinutes: mode.defaultDurationMinutes ?? Math.max(5, mode.targetQuestionCount * 2),
    deliveryMode: mode.defaultDeliveryMode,
    calculatorPolicy: mode.defaultCalculatorPolicy,
    allowRepeatRecordingInTeachingMode: false,
    allowTeachingOnlyAttributionItems: false,
    randomizeQuestionOrder: true,
    randomizeOptionOrder: true,
  };
}

/**
 * Diagnostic terms checked in opaque asset IDs / filenames (Section 13 spoiler audit)
 */
const FORBIDDEN_MEDIA_IDENTIFIER_TOKENS = [
  'stenosis',
  'regurgitation',
  'tamponade',
  'effusion',
  'endocarditis',
  'vegetation',
  'thrombus',
  'myxoma',
  'amyloid',
  'takotsubo',
  'dissection',
  'hypertrophic',
  'aneurysm',
  'prolapse',
];

/**
 * Section 13: Explicit Media Attribution, Licence & Examination Eligibility Evaluator.
 * - Never removes legally required Creative Commons attribution.
 * - Classifies items whose compliant attribution reveals the diagnosis as
 *   `teaching_only_attribution_reveals_diagnosis`, excluding them from standard
 *   scored examinations unless explicitly redesigned or run in Teaching Mode.
 */
export function evaluateEchoQuestionExaminationEligibility(
  q: CardiologyEchoQuestionRecord,
  options: {
    publishedEchoCaseIds?: Set<string>;
    burnedInLabelCaseIds?: Set<string>;
    allowAdminPreview?: boolean;
  } = {}
): EchoQuestionEligibilityResult {
  const reasonCodes: string[] = [];
  const publishedCaseIds = options.publishedEchoCaseIds ?? new Set<string>();
  const burnedInIds = options.burnedInLabelCaseIds ?? new Set<string>();

  const hasBurnedIn = Boolean(q.linkedEchoCaseId && burnedInIds.has(q.linkedEchoCaseId));
  const opaqueMediaClean =
    !q.mediaBasedQuestion ||
    q.linkedAssetIds.every((id) => {
      const lower = id.toLowerCase();
      return !FORBIDDEN_MEDIA_IDENTIFIER_TOKENS.some((tok) => lower.includes(tok));
    });

  const attributionReveals = Boolean(
    q.mediaBasedQuestion && q.provenance?.attributionRevealsDiagnosis
  );
  const shareAlikeRequired = Boolean(q.provenance?.shareAlikeRequired);
  const licenceReference = q.provenance?.licenceReference || (q.mediaBasedQuestion ? 'Unspecified' : 'Original Educational');

  if (q.workflowStatus === 'Withdrawn' || q.workflowStatus === 'Rejected') {
    reasonCodes.push('WORKFLOW_WITHDRAWN_OR_REJECTED');
  }
  if (q.draftCompletenessStatus === 'incomplete_template') {
    reasonCodes.push('INCOMPLETE_VISUAL_TEMPLATE');
  }
  if (q.isUncalibratedMeasurementQuestion && q.mediaCalibrationStatus !== 'verified') {
    reasonCodes.push('UNCALIBRATED_MEASUREMENT_BLOCKED');
  }
  if (hasBurnedIn) {
    reasonCodes.push('BURNED_IN_DIAGNOSTIC_LABEL');
  }
  if (!opaqueMediaClean) {
    reasonCodes.push('NON_OPAQUE_MEDIA_IDENTIFIER');
  }
  if (!options.allowAdminPreview && (!q.published || q.workflowStatus !== 'Published')) {
    reasonCodes.push('NOT_PUBLISHED');
  }
  if (
    !options.allowAdminPreview &&
    q.mediaBasedQuestion &&
    (!q.linkedEchoCaseId || !publishedCaseIds.has(q.linkedEchoCaseId))
  ) {
    reasonCodes.push('LINKED_CASE_NOT_PUBLISHED');
  }
  if (attributionReveals) {
    reasonCodes.push('COMPLIANT_ATTRIBUTION_REVEALS_DIAGNOSIS');
  }
  if (shareAlikeRequired) {
    reasonCodes.push('CC_BY_SA_SHARE_ALIKE_NOTICE');
  }

  let status: EchoQuestionEligibilityResult['status'] = 'eligible_for_scored_exam';
  let humanSummary = 'Eligible for standard scored examination.';
  let recommendedAction = 'Preserve compliant Creative Commons attribution and monitor specialist review status.';

  if (reasonCodes.includes('WORKFLOW_WITHDRAWN_OR_REJECTED')) {
    status = 'excluded_withdrawn';
    humanSummary = 'Excluded: withdrawn or rejected from active pool.';
    recommendedAction = 'Do not deliver to learners.';
  } else if (reasonCodes.includes('INCOMPLETE_VISUAL_TEMPLATE')) {
    status = 'excluded_incomplete_template';
    humanSummary = 'Excluded from scored examinations: requires specialist frame-by-frame visual verification.';
    recommendedAction = 'Complete visual verification in Echo Question Studio before approval.';
  } else if (reasonCodes.includes('UNCALIBRATED_MEASUREMENT_BLOCKED')) {
    status = 'excluded_uncalibrated_measurement';
    humanSummary = 'Excluded: quantitative measurement question linked to uncalibrated clinical media.';
    recommendedAction = 'Convert to qualitative question or supply verified physical calibration.';
  } else if (reasonCodes.includes('BURNED_IN_DIAGNOSTIC_LABEL')) {
    status = 'excluded_burned_in_label';
    humanSummary = 'Excluded: burned-in diagnostic text detected in video frames.';
    recommendedAction = 'Redact burned-in label or keep strictly teaching-only.';
  } else if (reasonCodes.includes('NOT_PUBLISHED')) {
    status = 'excluded_unpublished';
    humanSummary = 'Excluded from learner pool: unpublished draft awaiting specialist validation.';
    recommendedAction = 'Complete specialist approval and explicit publication.';
  } else if (reasonCodes.includes('LINKED_CASE_NOT_PUBLISHED')) {
    status = 'excluded_linked_case_unpublished';
    humanSummary = 'Excluded from learner pool: linked clinical echo case is not yet published.';
    recommendedAction = 'Publish linked case in Admin Echo Media Manager first.';
  } else if (attributionReveals) {
    status = 'teaching_only_attribution_reveals_diagnosis';
    humanSummary =
      'Teaching-only: legally required Creative Commons source title discloses the underlying diagnosis. Excluded from standard scored examinations unless redesigned.';
    recommendedAction =
      'Keep in Structured Teaching Mode with full CC attribution, or redesign stem so attribution does not disclose the tested management/haemodynamic answer.';
  }

  const scoredExamEligible = status === 'eligible_for_scored_exam';
  const teachingModeEligible =
    scoredExamEligible || status === 'teaching_only_attribution_reveals_diagnosis';

  return {
    questionId: q.id,
    status,
    scoredExamEligible,
    teachingModeEligible,
    reasonCodes,
    humanSummary,
    attributionAudit: {
      hasAttribution: !q.mediaBasedQuestion || Boolean(q.provenance?.sourceAttribution),
      licenceReference,
      shareAlikeRequired,
      attributionRevealsDiagnosis: attributionReveals,
      opaqueMediaIdentifiersClean: opaqueMediaClean,
      burnedInLabelDetected: hasBurnedIn,
      recommendedAction,
    },
  };
}

/**
 * Filters a question pool according to examination eligibility, governance status,
 * incomplete template exclusion, attribution teaching-only exclusion, and learner config.
 */
export function filterEligibleEchoExamPool(params: {
  pool: CardiologyEchoQuestionRecord[];
  config: EchoExamConfiguration;
  publishedEchoCaseIds?: Set<string>;
  burnedInLabelCaseIds?: Set<string>;
  allowAdminPreviewDrafts?: boolean;
  learnerAttempts?: Record<string, CardiologyQuestionAttempt>;
  bookmarkedIds?: Set<string>;
}): {
  eligibleQuestions: CardiologyEchoQuestionRecord[];
  excludedIncompleteTemplatesCount: number;
  excludedTeachingOnlyAttributionCount: number;
  excludedUnpublishedCount: number;
  excludedWithdrawnCount: number;
  uniqueClinicalCaseCount: number;
  mediaFreeQuestionCount: number;
} {
  const {
    pool,
    config,
    publishedEchoCaseIds = new Set<string>(),
    burnedInLabelCaseIds = new Set<string>(),
    allowAdminPreviewDrafts = false,
    learnerAttempts = {},
    bookmarkedIds = new Set<string>(),
  } = params;

  let excludedIncompleteTemplatesCount = 0;
  let excludedTeachingOnlyAttributionCount = 0;
  let excludedUnpublishedCount = 0;
  let excludedWithdrawnCount = 0;

  const allowTeachingOnly = Boolean(
    config.allowTeachingOnlyAttributionItems &&
      config.deliveryMode === 'tutor' &&
      config.calculatorPolicy === 'structured_teaching_mode'
  );

  const eligibleQuestions: CardiologyEchoQuestionRecord[] = [];

  for (const q of pool) {
    const elig = evaluateEchoQuestionExaminationEligibility(q, {
      publishedEchoCaseIds,
      burnedInLabelCaseIds,
      allowAdminPreview: allowAdminPreviewDrafts,
    });

    if (elig.status === 'excluded_withdrawn') {
      excludedWithdrawnCount += 1;
      continue;
    }
    if (elig.status === 'excluded_incomplete_template') {
      excludedIncompleteTemplatesCount += 1;
      continue;
    }
    if (
      elig.status === 'excluded_unpublished' ||
      elig.status === 'excluded_linked_case_unpublished'
    ) {
      excludedUnpublishedCount += 1;
      continue;
    }
    if (elig.status === 'excluded_uncalibrated_measurement' || elig.status === 'excluded_burned_in_label') {
      continue;
    }
    if (elig.status === 'teaching_only_attribution_reveals_diagnosis' && !allowTeachingOnly) {
      excludedTeachingOnlyAttributionCount += 1;
      continue;
    }

    // Domain toggles
    if (q.echoDomain === 'authentic_video_interpretation' && !config.includeVideoLinked) continue;
    if (q.echoDomain === 'constructed_haemodynamic_calculation' && !config.includeConstructedNumerical) {
      continue;
    }
    if (q.echoDomain === 'guideline_clinical_reasoning' && !config.includeGuidelineReasoning) {
      continue;
    }
    if (config.domains.length > 0 && !config.domains.includes(q.echoDomain)) continue;

    // Curriculum categories
    if (
      config.selectedCategories.length > 0 &&
      !config.selectedCategories.includes(q.echoCurriculumCategory)
    ) {
      continue;
    }

    // Difficulty
    if (config.difficulties.length > 0 && !config.difficulties.includes(q.difficulty)) {
      continue;
    }

    // Guideline framework
    if (config.guidelineFramework !== 'ALL' && q.guidelineFramework !== config.guidelineFramework) {
      continue;
    }

    // Learner status filter
    const att = learnerAttempts[q.id];
    if (config.statusFilter === 'unattempted' && att && att.attemptCount > 0) continue;
    if (config.statusFilter === 'previously_incorrect' && (!att || att.isCorrect)) continue;
    if (config.statusFilter === 'bookmarked' && !bookmarkedIds.has(q.id) && !att?.bookmarked) {
      continue;
    }

    eligibleQuestions.push(q);
  }

  const uniqueCases = new Set(
    eligibleQuestions
      .filter((q) => q.mediaBasedQuestion && q.linkedEchoCaseId)
      .map((q) => q.linkedEchoCaseId as string)
  );
  const mediaFreeCount = eligibleQuestions.filter((q) => !q.mediaBasedQuestion).length;

  return {
    eligibleQuestions,
    excludedIncompleteTemplatesCount,
    excludedTeachingOnlyAttributionCount,
    excludedUnpublishedCount,
    excludedWithdrawnCount,
    uniqueClinicalCaseCount: uniqueCases.size,
    mediaFreeQuestionCount: mediaFreeCount,
  };
}

/**
 * Section 8: Deterministic Intelligent Echo Question Selector
 * - Prevents repeated authentic clinical echo cases AND duplicate media assets by default.
 * - Independent media-free Domain B & C items do not require or consume a clinical recording slot.
 * - Balances curriculum categories, difficulty levels, mixed domains, and adaptive priority.
 * - Generates deterministic per-session option permutations held strictly server-side.
 */
export function buildIntelligentEchoExamSelection(params: {
  eligiblePool: CardiologyEchoQuestionRecord[];
  requestedCount: number;
  seedKey: string;
  allowRepeatRecordingInTeachingMode?: boolean;
  randomizeQuestionOrder?: boolean;
  randomizeOptionOrder?: boolean;
  priorityQuestionIds?: string[];
  weakCategories?: EchoCurriculumCategory200[];
  attemptedIds?: Set<string>;
}): {
  selected: CardiologyEchoQuestionRecord[];
  optionOrders: Record<string, [number, number, number, number, number]>;
  uniqueCaseCount: number;
  uniqueMediaAssetCount: number;
  cappedByUniqueRecordings: boolean;
  maxSelectableCount: number;
} {
  const {
    eligiblePool,
    requestedCount,
    seedKey,
    allowRepeatRecordingInTeachingMode = false,
    randomizeQuestionOrder = true,
    randomizeOptionOrder = true,
    priorityQuestionIds = [],
    weakCategories = [],
    attemptedIds = new Set<string>(),
  } = params;

  const safeRequested = Math.max(1, Math.min(50, Math.floor(requestedCount)));
  const priorityRank = new Map<string, number>();
  priorityQuestionIds.forEach((id, idx) => priorityRank.set(id, idx));
  const weakSet = new Set(weakCategories);

  // Deterministic pre-shuffle for tie-breaking
  const baseOrder = randomizeQuestionOrder
    ? seededShuffle(eligiblePool, `${seedKey}:pool`)
    : [...eligiblePool].sort((a, b) => a.id.localeCompare(b.id));

  const tieIndex = new Map<string, number>();
  baseOrder.forEach((q, idx) => tieIndex.set(q.id, idx));

  // Score each candidate dynamically so we achieve balanced category + difficulty + domain coverage
  const remaining = [...baseOrder];
  const selected: CardiologyEchoQuestionRecord[] = [];
  const usedCaseIds = new Set<string>();
  const usedAssetIds = new Set<string>();
  const categoryCount = new Map<string, number>();
  const difficultyCount = new Map<string, number>();
  const domainCount = new Map<string, number>();

  while (selected.length < safeRequested && remaining.length > 0) {
    let bestIdx = -1;
    let bestScore = -Infinity;

    for (let i = 0; i < remaining.length; i++) {
      const q = remaining[i];
      if (!allowRepeatRecordingInTeachingMode && q.mediaBasedQuestion) {
        if (q.linkedEchoCaseId && usedCaseIds.has(q.linkedEchoCaseId)) continue;
        if (q.linkedAssetIds.some((aid) => usedAssetIds.has(aid))) continue;
      }

      let score = 0;
      // Adaptive priority boost
      const pRank = priorityRank.get(q.id);
      if (pRank !== undefined) {
        score += 100 - Math.min(80, pRank * 2);
      }
      // Weak category boost
      if (weakSet.has(q.echoCurriculumCategory)) score += 22;
      // Unattempted prioritization
      if (!attemptedIds.has(q.id)) score += 14;
      // Category balance (prefer underrepresented categories in this sitting)
      score -= (categoryCount.get(q.echoCurriculumCategory) || 0) * 18;
      // Difficulty balance
      score -= (difficultyCount.get(q.difficulty) || 0) * 9;
      // Domain mix balance
      score -= (domainCount.get(q.echoDomain) || 0) * 6;
      // Deterministic tie-breaker
      score -= (tieIndex.get(q.id) || 0) * 0.001;

      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }

    if (bestIdx === -1) break;
    const picked = remaining.splice(bestIdx, 1)[0];
    selected.push(picked);

    if (picked.mediaBasedQuestion) {
      if (picked.linkedEchoCaseId) usedCaseIds.add(picked.linkedEchoCaseId);
      picked.linkedAssetIds.forEach((aid) => usedAssetIds.add(aid));
    }
    categoryCount.set(
      picked.echoCurriculumCategory,
      (categoryCount.get(picked.echoCurriculumCategory) || 0) + 1
    );
    difficultyCount.set(picked.difficulty, (difficultyCount.get(picked.difficulty) || 0) + 1);
    domainCount.set(picked.echoDomain, (domainCount.get(picked.echoDomain) || 0) + 1);
  }

  // Final session order
  const orderedSelected = randomizeQuestionOrder
    ? seededShuffle(selected, `${seedKey}:order`)
    : selected;

  const optionOrders: Record<string, [number, number, number, number, number]> = {};
  for (const q of orderedSelected) {
    optionOrders[q.id] = generateDeterministicOptionOrder(
      `${seedKey}:opt:${q.id}`,
      randomizeOptionOrder
    );
  }

  // Compute true maximum selectable without repeating clinical cases/assets
  const maxUniqueCases = new Set(
    eligiblePool
      .filter((q) => q.mediaBasedQuestion && q.linkedEchoCaseId)
      .map((q) => q.linkedEchoCaseId as string)
  ).size;
  const mediaFreeCount = eligiblePool.filter((q) => !q.mediaBasedQuestion).length;
  const maxSelectableCount = allowRepeatRecordingInTeachingMode
    ? eligiblePool.length
    : maxUniqueCases + mediaFreeCount;

  return {
    selected: orderedSelected,
    optionOrders,
    uniqueCaseCount: usedCaseIds.size,
    uniqueMediaAssetCount: usedAssetIds.size,
    cappedByUniqueRecordings:
      !allowRepeatRecordingInTeachingMode &&
      safeRequested > selected.length &&
      eligiblePool.length > selected.length,
    maxSelectableCount,
  };
}

/**
 * Permutes the 5 option strings on a sanitized pre-submission question according to
 * the server-generated optionOrder. Preserves zero-answer-leakage invariant.
 */
export function applyOptionPermutationToSanitizedEchoQuestion(
  sanitized: SanitizedPreSubmissionEchoQuestion,
  optionOrder: [number, number, number, number, number]
): SanitizedPreSubmissionEchoQuestion {
  const permuted: [string, string, string, string, string] = [
    sanitized.options[optionOrder[0]],
    sanitized.options[optionOrder[1]],
    sanitized.options[optionOrder[2]],
    sanitized.options[optionOrder[3]],
    sanitized.options[optionOrder[4]],
  ];
  return {
    ...sanitized,
    options: permuted,
  };
}

/**
 * Section 16: Deterministic Numerical Entry Scoring with Documented Tolerance & Unit Normalization
 */
export function evaluateEchoNumericalEntry(params: {
  question: CardiologyEchoQuestionRecord;
  submittedValue: number;
  submittedUnit?: string;
  toleranceAbsoluteOverride?: number;
}): EchoNumericalEntryEvaluation | null {
  const spec = params.question.calculationSpec;
  const ref = spec?.calculatedReferenceResult;
  if (!spec || !ref || !Number.isFinite(params.submittedValue)) return null;

  const expectedValue = ref.value;
  const expectedUnit = ref.unit;
  const toleranceAbsolute =
    typeof params.toleranceAbsoluteOverride === 'number' && params.toleranceAbsoluteOverride >= 0
      ? params.toleranceAbsoluteOverride
      : Number(Math.max(0.05, Math.abs(expectedValue) * 0.03).toFixed(3));
  const submittedUnit = (params.submittedUnit || expectedUnit).trim();
  let normalizedValue = params.submittedValue;

  // Safe documented unit conversions (cm/s <-> m/s, mm <-> cm)
  const expLower = expectedUnit.toLowerCase();
  const subLower = submittedUnit.toLowerCase();
  if (expLower === 'm/s' && subLower === 'cm/s') {
    normalizedValue = params.submittedValue / 100;
  } else if (expLower === 'cm/s' && subLower === 'm/s') {
    normalizedValue = params.submittedValue * 100;
  } else if (expLower === 'cm' && subLower === 'mm') {
    normalizedValue = params.submittedValue / 10;
  } else if (expLower === 'mm' && subLower === 'cm') {
    normalizedValue = params.submittedValue * 10;
  }

  const diff = Math.abs(normalizedValue - expectedValue);
  const withinTolerance = diff <= toleranceAbsolute;

  return {
    submittedValue: Number(normalizedValue.toFixed(3)),
    submittedUnit: expectedUnit,
    expectedValue,
    expectedUnit,
    toleranceAbsolute,
    withinTolerance,
    explanation: withinTolerance
      ? `Within tolerance (${normalizedValue.toFixed(2)} vs expected ${expectedValue} ± ${toleranceAbsolute} ${expectedUnit}).`
      : `Outside tolerance (${normalizedValue.toFixed(2)} vs expected ${expectedValue} ± ${toleranceAbsolute} ${expectedUnit}).`,
  };
}

/**
 * Detects questions withdrawn mid-session (Section 12).
 */
export function detectWithdrawnEchoExamQuestions(
  questionIds: string[],
  liveLookup: Record<string, { published: boolean; workflowStatus: string } | undefined>,
  isAdminPreview: boolean
): string[] {
  const withdrawn: string[] = [];
  for (const id of questionIds) {
    const live = liveLookup[id];
    if (!live) {
      withdrawn.push(id);
      continue;
    }
    if (live.workflowStatus === 'Withdrawn' || live.workflowStatus === 'Rejected') {
      withdrawn.push(id);
      continue;
    }
    if (!isAdminPreview && (!live.published || live.workflowStatus !== 'Published')) {
      withdrawn.push(id);
    }
  }
  return withdrawn;
}

/**
 * Server-Side Deterministic Examination Scorer (Sections 11, 12, 16, 21)
 * - Grades strictly against frozen question versions (flags mismatches cleanly).
 * - Excludes clinically withdrawn questions from scoring denominator transparently.
 * - Remaps displayed selections back to canonical answer indices.
 * - Never fabricates official EECC/EACVI pass marks.
 */
export function scoreEchoExamSession(params: {
  session: EchoExamSessionRecord;
  frozenQuestionsById: Record<string, CardiologyEchoQuestionRecord>;
  liveQuestionsById?: Record<string, CardiologyEchoQuestionRecord>;
  nowMs?: number;
}): EchoExamResultSummary {
  const { session, frozenQuestionsById, liveQuestionsById = frozenQuestionsById, nowMs = Date.now() } =
    params;

  const withdrawnSet = new Set(session.withdrawnQuestionIds || []);
  const items: EchoExamGradedItemResult[] = [];

  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let excludedWithdrawnCount = 0;
  let excludedVersionMismatchCount = 0;

  const catAgg = new Map<string, { attempted: number; correct: number }>();
  const diffAgg = new Map<string, { attempted: number; correct: number }>();
  const domAgg = new Map<string, { attempted: number; correct: number }>();
  const missedConcepts: string[] = [];

  const confCal = {
    highConfidenceAttempted: 0,
    highConfidenceCorrect: 0,
    mediumConfidenceAttempted: 0,
    mediumConfidenceCorrect: 0,
    lowConfidenceAttempted: 0,
    lowConfidenceCorrect: 0,
  };

  for (const qId of session.questionIds) {
    const frozenQ = frozenQuestionsById[qId];
    const liveQ = liveQuestionsById[qId];
    const frozenVersion = session.questionVersions[qId] ?? frozenQ?.version ?? 1;

    if (!frozenQ) {
      excludedWithdrawnCount += 1;
      continue;
    }

    const isWithdrawn =
      withdrawnSet.has(qId) ||
      !liveQ ||
      liveQ.workflowStatus === 'Withdrawn' ||
      liveQ.workflowStatus === 'Rejected' ||
      (!session.isAdminPreview && (!liveQ.published || liveQ.workflowStatus !== 'Published'));

    const optionOrder = session.optionOrders[qId] || [0, 1, 2, 3, 4];
    const selectedDisplay =
      typeof session.selectedDisplayAnswers[qId] === 'number'
        ? session.selectedDisplayAnswers[qId]
        : null;
    const selectedCanonical =
      selectedDisplay !== null ? remapDisplayIndexToCanonical(selectedDisplay, optionOrder) : null;
    const correctDisplayIndex = remapCanonicalIndexToDisplay(frozenQ.correctIndex, optionOrder);
    const confidence = session.confidenceByQuestion[qId];
    const timeSpentSec = session.timeSpentByQuestionSec[qId] || 0;

    const numInput = session.numericalInputs?.[qId];
    const numericalEvaluation =
      typeof numInput === 'number' && Number.isFinite(numInput) && frozenQ.calculationSpec
        ? evaluateEchoNumericalEntry({ question: frozenQ, submittedValue: numInput })
        : null;

    // Check frozen version integrity against the grading source record
    const versionMismatch = !isWithdrawn && frozenQ.version !== frozenVersion;

    let status: EchoExamGradedItemResult['status'] = 'unanswered';
    if (isWithdrawn) {
      status = 'withdrawn';
      excludedWithdrawnCount += 1;
    } else if (versionMismatch) {
      status = 'version_mismatch';
      excludedVersionMismatchCount += 1;
    } else if (selectedCanonical === null || selectedCanonical < 0) {
      status = 'unanswered';
      unansweredCount += 1;
    } else if (selectedCanonical === frozenQ.correctIndex) {
      status = 'correct';
      correctCount += 1;
    } else {
      status = 'incorrect';
      incorrectCount += 1;
    }

    if (status !== 'withdrawn' && status !== 'version_mismatch') {
      const catEntry = catAgg.get(frozenQ.echoCurriculumCategory) || { attempted: 0, correct: 0 };
      catEntry.attempted += 1;
      if (status === 'correct') catEntry.correct += 1;
      catAgg.set(frozenQ.echoCurriculumCategory, catEntry);

      const diffEntry = diffAgg.get(frozenQ.difficulty) || { attempted: 0, correct: 0 };
      diffEntry.attempted += 1;
      if (status === 'correct') diffEntry.correct += 1;
      diffAgg.set(frozenQ.difficulty, diffEntry);

      const domLabel = ECHO_QUESTION_DOMAIN_LABELS[frozenQ.echoDomain];
      const domEntry = domAgg.get(domLabel) || { attempted: 0, correct: 0 };
      domEntry.attempted += 1;
      if (status === 'correct') domEntry.correct += 1;
      domAgg.set(domLabel, domEntry);

      if (status !== 'unanswered' && confidence) {
        if (confidence === 'high') {
          confCal.highConfidenceAttempted += 1;
          if (status === 'correct') confCal.highConfidenceCorrect += 1;
        } else if (confidence === 'medium') {
          confCal.mediumConfidenceAttempted += 1;
          if (status === 'correct') confCal.mediumConfidenceCorrect += 1;
        } else if (confidence === 'low') {
          confCal.lowConfidenceAttempted += 1;
          if (status === 'correct') confCal.lowConfidenceCorrect += 1;
        }
      }

      if (status === 'incorrect' || status === 'unanswered') {
        missedConcepts.push(`${frozenQ.echoCurriculumCategory}: ${frozenQ.subcategory || frozenQ.title}`);
      }
    }

    items.push({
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
      frozenVersion,
      gradedVersion: frozenQ.version,
      status,
      selectedDisplayIndex: selectedDisplay,
      selectedCanonicalIndex: selectedCanonical,
      correctCanonicalIndex: frozenQ.correctIndex,
      correctDisplayIndex,
      optionOrder,
      canonicalOptions: frozenQ.options,
      confidence,
      timeSpentSec,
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
    });
  }

  const totalQuestionsDelivered = session.questionIds.length;
  const totalQuestionsScored = Math.max(
    0,
    totalQuestionsDelivered - excludedWithdrawnCount - excludedVersionMismatchCount
  );
  const percentageScore =
    totalQuestionsScored > 0 ? Math.round((correctCount / totalQuestionsScored) * 100) : null;

  const toRows = (map: Map<string, { attempted: number; correct: number }>): EchoExamBreakdownRow[] =>
    Array.from(map.entries()).map(([label, v]) => ({
      label,
      attempted: v.attempted,
      correct: v.correct,
      accuracyPct: v.attempted > 0 ? Math.round((v.correct / v.attempted) * 100) : null,
    }));

  const accuracyByCategory = toRows(catAgg);
  const accuracyByDifficulty = toRows(diffAgg);
  const accuracyByDomain = toRows(domAgg);

  const recommendedRevisionPriorities = accuracyByCategory
    .filter((r) => r.accuracyPct !== null && r.accuracyPct < 75)
    .sort((a, b) => (a.accuracyPct ?? 100) - (b.accuracyPct ?? 100))
    .map(
      (r) =>
        `${r.label} (${r.correct}/${r.attempted}, ${r.accuracyPct}% in this sitting) — prioritise targeted review`
    );

  const totalDurationElapsedSec = Math.max(
    0,
    Math.round((nowMs - session.startedAtMs) / 1000)
  );
  const sumQuestionTimeSec = Object.values(session.timeSpentByQuestionSec || {}).reduce(
    (acc, v) => acc + (Number.isFinite(v) ? v : 0),
    0
  );
  const averageTimePerQuestionSec =
    totalQuestionsDelivered > 0
      ? Math.round((sumQuestionTimeSec > 0 ? sumQuestionTimeSec : totalDurationElapsedSec) / totalQuestionsDelivered)
      : 0;

  return {
    sessionId: session.sessionId,
    modeId: session.modeId,
    title: session.title,
    deliveryMode: session.deliveryMode,
    calculatorPolicy: session.calculatorPolicy,
    isAdminPreview: session.isAdminPreview,
    totalQuestionsDelivered,
    totalQuestionsScored,
    correctCount,
    incorrectCount,
    unansweredCount,
    excludedWithdrawnCount,
    excludedVersionMismatchCount,
    percentageScore,
    totalDurationElapsedSec,
    averageTimePerQuestionSec,
    accuracyByCategory,
    accuracyByDifficulty,
    accuracyByDomain,
    confidenceCalibration: confCal,
    frequentlyMissedConcepts: Array.from(new Set(missedConcepts)).slice(0, 8),
    recommendedRevisionPriorities,
    items,
    practiceDisclaimer: ECHO_PRACTICE_EXAM_DISCLAIMER,
    gradedAtIso: new Date(nowMs).toISOString(),
  };
}

/**
 * Section 20: Deterministic Daily Echo Challenge selector by UTC dateKey (`YYYY-MM-DD`).
 * Returns null honestly when eligible published pool is empty.
 */
export function selectDailyEchoChallengeQuestion(
  eligiblePool: CardiologyEchoQuestionRecord[],
  dateKey: string = toUtcDateKey()
): CardiologyEchoQuestionRecord | null {
  if (eligiblePool.length === 0) return null;
  const sorted = [...eligiblePool].sort((a, b) => a.id.localeCompare(b.id));
  const idx = hashSeedString(`cardiology_echo_daily_${dateKey}`) % sorted.length;
  return sorted[idx];
}

/**
 * Section 24: Deterministic Personalised Echo Study Planner.
 * Strictly schedules ONLY actual available published content and honestly flags
 * pending specialist publication gaps without fabricating unavailable questions.
 */
export function buildDeterministicEchoStudyPlan(params: {
  config: EchoStudyPlanConfig;
  publishedQuestions: Array<{
    id: string;
    echoCurriculumCategory: EchoCurriculumCategory200;
    echoDomain: EchoQuestionDomain;
  }>;
  publishedCaseCount: number;
  weakCategories?: EchoCurriculumCategory200[];
  nowMs?: number;
}): EchoStudyPlanOutput {
  const { config, publishedQuestions, publishedCaseCount, weakCategories = [], nowMs = Date.now() } =
    params;

  const examMs = Date.parse(config.examDateIso);
  const daysUntilExam = Number.isFinite(examMs)
    ? Math.max(7, Math.ceil((examMs - nowMs) / 86_400_000))
    : 28;
  const totalWeeks = Math.max(1, Math.min(16, Math.ceil(daysUntilExam / 7)));
  const selectedCats =
    config.targetCategories.length > 0
      ? config.targetCategories
      : [...ECHO_200_CURRICULUM_CATEGORIES];

  // Prioritize weak categories first, then curriculum blueprint order
  const weakSet = new Set(weakCategories);
  const orderedCats = [...selectedCats].sort((a, b) => {
    const aWeak = weakSet.has(a) ? 0 : 1;
    const bWeak = weakSet.has(b) ? 0 : 1;
    return aWeak - bWeak;
  });

  const publishedByCategory = new Map<EchoCurriculumCategory200, number>();
  for (const q of publishedQuestions) {
    publishedByCategory.set(
      q.echoCurriculumCategory,
      (publishedByCategory.get(q.echoCurriculumCategory) || 0) + 1
    );
  }

  const weeks: EchoStudyPlanWeekBlock[] = [];
  const catsPerWeek = Math.max(1, Math.ceil(orderedCats.length / totalWeeks));

  for (let w = 0; w < totalWeeks; w++) {
    const startMs = nowMs + w * 7 * 86_400_000;
    const startDateIso = toUtcDateKey(startMs);
    const sliceCats = orderedCats.slice(w * catsPerWeek, (w + 1) * catsPerWeek);
    const focusCats = sliceCats.length > 0 ? sliceCats : orderedCats.slice(0, 2);

    let scheduledPublished = 0;
    let unscheduledGap = 0;
    const activities: EchoStudyPlanWeekBlock['activities'] = [];

    for (const cat of focusCats) {
      const avail = publishedByCategory.get(cat) || 0;
      const blueprintTarget =
        ECHO_200_QUESTION_CURRICULUM.find((c) => c.category === cat)?.targetCount || 15;
      scheduledPublished += avail;
      unscheduledGap += Math.max(0, blueprintTarget - avail);

      if (avail > 0) {
        activities.push({
          title: `${cat} — Published Question Set (${avail} item${avail === 1 ? '' : 's'})`,
          mode: 'Focused Quiz',
          estimatedMinutes: Math.min(config.dailyStudyMinutes, avail * 3),
          availabilityStatus: 'published_content_available',
          rationale: weakSet.has(cat)
            ? 'Prioritised due to lower genuine learner accuracy in this category.'
            : 'Core curriculum coverage using currently published specialist-verified questions.',
        });
      } else {
        activities.push({
          title: `${cat} — Curriculum Guide & Calculation Lab Review (0 published MCQs yet)`,
          mode: 'Echo Learning Centre & Calculation Laboratory',
          estimatedMinutes: Math.min(config.dailyStudyMinutes, 25),
          availabilityStatus: 'pending_specialist_publication',
          rationale:
            '0 published examination questions are live in this category yet; schedules verified guideline study and Phase 4C Doppler calculation exercises instead of unavailable MCQs.',
        });
      }
    }

    if (w === totalWeeks - 1 && config.preferredModes.includes('mixed_mock')) {
      activities.push({
        title:
          publishedQuestions.length >= 5
            ? `Mixed Timed Echo Mock Examination (${Math.min(20, publishedQuestions.length)} published items)`
            : 'Mixed Mock Examination (Waiting for >=5 Published Questions)',
        mode: 'Echo Examination Centre',
        estimatedMinutes: publishedQuestions.length >= 5 ? 40 : 15,
        availabilityStatus:
          publishedQuestions.length >= 5
            ? 'published_content_available'
            : 'pending_specialist_publication',
        rationale:
          publishedQuestions.length >= 5
            ? 'Final timed synthesis sitting before target examination date.'
            : 'Mock examination unlocks automatically once at least 5 specialist-published questions are available.',
      });
    }

    weeks.push({
      weekNumber: w + 1,
      startDateIso,
      focusModules: focusCats,
      scheduledPublishedQuestionCount: scheduledPublished,
      unscheduledTargetGapCount: unscheduledGap,
      activities,
    });
  }

  const honestAvailabilityNotice =
    publishedQuestions.length === 0
      ? '0 published echocardiography questions and 0 published clinical cases are currently live. This study plan schedules verified Echo Learning Centre guidelines, Standard View Guides, and Phase 4C Calculation Laboratory drills without fabricating unavailable clinical MCQ sittings.'
      : `Plan generated strictly from ${publishedQuestions.length} currently published echocardiography question(s) and ${publishedCaseCount} published clinical case(s). Remaining curriculum targets are transparently marked as pending specialist publication.`;

  return {
    generatedAtIso: new Date(nowMs).toISOString(),
    daysUntilExam,
    totalWeeks,
    availablePublishedQuestions: publishedQuestions.length,
    availablePublishedCases: publishedCaseCount,
    honestAvailabilityNotice,
    weeks,
  };
}

/**
 * Section 25: Computes authoritative Admin Examination Readiness Snapshot
 * directly from actual question records & clinical case states (zero fabricated metrics).
 */
export function computeEchoAdminExamReadinessSnapshot(params: {
  questions: CardiologyEchoQuestionRecord[];
  publishedEchoCaseIds: Set<string>;
  totalAuthenticCasesCount: number;
  calibrationVerifiedCasesCount: number;
  burnedInLabelCaseIds?: Set<string>;
}): EchoAdminExamReadinessSnapshot {
  const {
    questions,
    publishedEchoCaseIds,
    totalAuthenticCasesCount,
    calibrationVerifiedCasesCount,
    burnedInLabelCaseIds = new Set<string>(),
  } = params;

  const completeDraftCount = questions.filter((q) => q.draftCompletenessStatus === 'complete_draft').length;
  const incompleteTemplateCount = questions.filter(
    (q) => q.draftCompletenessStatus === 'incomplete_template'
  ).length;
  const videoLinkedCount = questions.filter(
    (q) => q.echoDomain === 'authentic_video_interpretation'
  ).length;
  const constructedNumericalCount = questions.filter(
    (q) => q.echoDomain === 'constructed_haemodynamic_calculation'
  ).length;
  const guidelineReasoningCount = questions.filter(
    (q) => q.echoDomain === 'guideline_clinical_reasoning'
  ).length;

  const specialistReviewBacklog = questions.filter(
    (q) => q.specialistReviewStatus !== 'specialist_validated'
  ).length;
  const visualVerificationBacklog = questions.filter(
    (q) => q.requiresVisualFrameVerification && !q.specialistVisualVerified
  ).length;

  const diagnosisRevealingAttributionCount = questions.filter(
    (q) => q.mediaBasedQuestion && q.provenance?.attributionRevealsDiagnosis
  ).length;
  const shareAlikeItemsCount = questions.filter(
    (q) => q.mediaBasedQuestion && q.provenance?.shareAlikeRequired
  ).length;

  const publishedQuestionCount = questions.filter(
    (q) => q.published && q.workflowStatus === 'Published'
  ).length;

  const learnerEligList = questions.map((q) =>
    evaluateEchoQuestionExaminationEligibility(q, {
      publishedEchoCaseIds,
      burnedInLabelCaseIds,
      allowAdminPreview: false,
    })
  );
  const adminEligList = questions.map((q) =>
    evaluateEchoQuestionExaminationEligibility(q, {
      publishedEchoCaseIds,
      burnedInLabelCaseIds,
      allowAdminPreview: true,
    })
  );

  const teachingOnlyQuestionCount = adminEligList.filter(
    (e) => e.status === 'teaching_only_attribution_reveals_diagnosis'
  ).length;
  const scoredExamEligiblePublishedCount = learnerEligList.filter((e) => e.scoredExamEligible).length;
  const scoredExamEligibleAdminPreviewCount = adminEligList.filter((e) => e.scoredExamEligible).length;

  const publishedEligibleQs = questions.filter((_, idx) => learnerEligList[idx].scoredExamEligible);
  const adminEligibleQs = questions.filter((_, idx) => adminEligList[idx].scoredExamEligible);

  const uniqueClinicalRecordingsPublished = new Set(
    publishedEligibleQs.filter((q) => q.linkedEchoCaseId).map((q) => q.linkedEchoCaseId as string)
  ).size;
  const uniqueClinicalRecordingsAdminPreview = new Set(
    adminEligibleQs.filter((q) => q.linkedEchoCaseId).map((q) => q.linkedEchoCaseId as string)
  ).size;

  const modeAvailability = ECHO_EXAM_MODES.map((mode) => {
    if (mode.kind === 'viva') {
      const learnerEligibleCount = publishedEchoCaseIds.size;
      const adminPreviewEligibleCount = totalAuthenticCasesCount;
      return {
        modeId: mode.id,
        label: mode.label,
        learnerEligibleCount,
        learnerEnabled: learnerEligibleCount > 0,
        adminPreviewEligibleCount,
        adminPreviewEnabled: adminPreviewEligibleCount > 0,
        disabledReason:
          learnerEligibleCount === 0
            ? '0 published clinical cases (software test fixture practice available separately).'
            : null,
      };
    }

    const cfg = createDefaultEchoExamConfig(mode.id);
    const learnerPool = filterEligibleEchoExamPool({
      pool: questions,
      config: cfg,
      publishedEchoCaseIds,
      burnedInLabelCaseIds,
      allowAdminPreviewDrafts: false,
    });
    const adminPool = filterEligibleEchoExamPool({
      pool: questions,
      config: cfg,
      publishedEchoCaseIds,
      burnedInLabelCaseIds,
      allowAdminPreviewDrafts: true,
    });

    const minRequired =
      mode.id === 'extended_30'
        ? 30
        : mode.id === 'comprehensive_50'
        ? 50
        : mode.id === 'mock_20'
        ? 20
        : mode.id === 'standard_10'
        ? 10
        : mode.id === 'quick_5'
        ? 5
        : 1;

    const learnerMax = learnerPool.uniqueClinicalCaseCount + learnerPool.mediaFreeQuestionCount;
    const adminMax = adminPool.uniqueClinicalCaseCount + adminPool.mediaFreeQuestionCount;

    const learnerEnabled = learnerMax >= minRequired;
    const adminPreviewEnabled = adminMax >= minRequired;

    let disabledReason: string | null = null;
    if (!learnerEnabled) {
      disabledReason =
        publishedQuestionCount === 0
          ? '0 published learner-facing questions (specialist approval & publication required).'
          : `Requires at least ${minRequired} non-repeating eligible published questions (${learnerMax} currently eligible).`;
    }

    return {
      modeId: mode.id,
      label: mode.label,
      learnerEligibleCount: learnerMax,
      learnerEnabled,
      adminPreviewEligibleCount: adminMax,
      adminPreviewEnabled,
      disabledReason,
    };
  });

  return {
    pilotInventoryTotal: questions.length,
    completeDraftCount,
    incompleteTemplateCount,
    videoLinkedCount,
    constructedNumericalCount,
    guidelineReasoningCount,
    specialistReviewBacklog,
    visualVerificationBacklog,
    calibrationVerifiedCasesCount,
    authenticMeasurementReadinessCount: 0,
    linkedCasesPublishedCount: publishedEchoCaseIds.size,
    totalAuthenticCasesCount,
    diagnosisRevealingAttributionCount,
    shareAlikeItemsCount,
    teachingOnlyQuestionCount,
    publishedQuestionCount,
    scoredExamEligiblePublishedCount,
    scoredExamEligibleAdminPreviewCount,
    uniqueClinicalRecordingsPublished,
    uniqueClinicalRecordingsAdminPreview,
    authoritativeGradingReadiness: {
      status: 'starter_tier_limited_preview',
      summary:
        'Server-side grading and anti-cheat session tracking are operational for preview/in-memory sessions, while restart-safe durable server-side Firestore session persistence remains blocked by Firebase Starter Tier IAM limitations.',
      starterTierIamBlocker: true,
    },
    availableLearnerModesCount: modeAvailability.filter((m) => m.learnerEnabled).length,
    availableAdminPreviewModesCount: modeAvailability.filter((m) => m.adminPreviewEnabled).length,
    totalExamModesCount: ECHO_EXAM_MODES.length,
    finalCurriculumTarget: 200,
    remainingCurriculumGap: Math.max(0, 200 - questions.length),
    modeAvailability,
  };
}

export { isDeadlineExpired };
