import type {
  CardiologyGuidelineFramework,
  CardiologyQuestionDifficulty,
  CardiologyQuestionReference,
} from './cardiology.ts';
import type {
  EchoAnnotation,
  EchoStandardView,
  StructuredEchoInterpretation,
} from './echo.ts';
import type {
  EchoCurriculumCategory200,
  EchoHaemodynamicCalculationEngineId,
  EchoQuestionCalculationSpec,
  EchoQuestionDomain,
  EchoQuestionProvenance,
  SanitizedPreSubmissionEchoQuestion,
} from './echoQuestions.ts';
import type { SharedAnalyticsMetricSlice } from '../utils/cardiologyExamShared.ts';

/**
 * Cardiology Masterclass — Phase 4E Echocardiography Examination, Viva,
 * Adaptive Revision, Study Planner, and Performance Analytics Types.
 */

export const ECHO_PRACTICE_EXAM_DISCLAIMER =
  'Educational practice examination result only — does not represent an official EECC, EACVI, or board pass/fail determination.' as const;

export const ECHO_STARTER_TIER_PERSISTENCE_NOTICE =
  'Starter Tier Preview Persistence Notice: Active session answer keys and timer enforcement run in server memory while learner-safe progress mirrors to Firestore cardio_users/{uid}/echoExamSessions. Cross-restart server-authoritative recovery requires server-side Firestore IAM access (blocked under Firebase Starter Tier).' as const;

export type EchoExamModeId =
  | 'quick_5'
  | 'standard_10'
  | 'mock_20'
  | 'extended_30'
  | 'comprehensive_50'
  | 'standard_views_challenge'
  | 'lv_function_challenge'
  | 'diastolic_function_challenge'
  | 'valvular_heart_disease_challenge'
  | 'rv_ph_challenge'
  | 'cardiomyopathy_strain_challenge'
  | 'haemodynamic_calculation_challenge'
  | 'authentic_video_challenge'
  | 'guideline_reasoning_challenge'
  | 'structured_viva'
  | 'adaptive_revision'
  | 'daily_challenge'
  | 'custom_exam';

export type EchoExamModeKind =
  | 'standard_exam'
  | 'focused_challenge'
  | 'viva'
  | 'adaptive'
  | 'daily'
  | 'custom';

export type EchoCalculatorAssistancePolicy =
  | 'unassisted'
  | 'calculator_assisted'
  | 'structured_teaching_mode';

export const ECHO_CALCULATOR_POLICY_LABELS: Record<EchoCalculatorAssistancePolicy, string> = {
  unassisted: 'Unassisted Examination (No calculators, formulas, or prefilled references)',
  calculator_assisted: 'Calculator-Assisted Examination (Basic arithmetic & unit conversion only)',
  structured_teaching_mode: 'Structured Teaching Mode (Full Echo Calculation Laboratory & worked formulas)',
};

export interface EchoExamModeDefinition {
  id: EchoExamModeId;
  order: number;
  label: string;
  shortLabel: string;
  description: string;
  targetQuestionCount: number;
  defaultDurationMinutes: number | null;
  defaultTimed: boolean;
  defaultDeliveryMode: 'exam' | 'tutor';
  defaultCalculatorPolicy: EchoCalculatorAssistancePolicy;
  categoryPreset?: EchoCurriculumCategory200[];
  domainPreset?: EchoQuestionDomain[];
  kind: EchoExamModeKind;
}

/**
 * Explicit Section 13 Media Attribution, Licence & Examination Eligibility Classification
 */
export type EchoExaminationEligibilityStatus =
  | 'eligible_for_scored_exam'
  | 'teaching_only_attribution_reveals_diagnosis'
  | 'excluded_incomplete_template'
  | 'excluded_uncalibrated_measurement'
  | 'excluded_unpublished'
  | 'excluded_linked_case_unpublished'
  | 'excluded_withdrawn'
  | 'excluded_burned_in_label';

export interface EchoQuestionEligibilityResult {
  questionId: string;
  status: EchoExaminationEligibilityStatus;
  scoredExamEligible: boolean;
  teachingModeEligible: boolean;
  reasonCodes: string[];
  humanSummary: string;
  attributionAudit: {
    hasAttribution: boolean;
    licenceReference: string;
    shareAlikeRequired: boolean;
    attributionRevealsDiagnosis: boolean;
    opaqueMediaIdentifiersClean: boolean;
    burnedInLabelDetected: boolean;
    recommendedAction: string;
  };
}

export type EchoExamQuestionStatusFilter =
  | 'all'
  | 'unattempted'
  | 'previously_incorrect'
  | 'bookmarked';

export interface EchoExamConfiguration {
  modeId: EchoExamModeId;
  title: string;
  questionCount: number;
  selectedCategories: EchoCurriculumCategory200[];
  difficulties: CardiologyQuestionDifficulty[];
  domains: EchoQuestionDomain[];
  includeVideoLinked: boolean;
  includeConstructedNumerical: boolean;
  includeGuidelineReasoning: boolean;
  statusFilter: EchoExamQuestionStatusFilter;
  guidelineFramework: CardiologyGuidelineFramework | 'ALL';
  timed: boolean;
  durationMinutes: number;
  deliveryMode: 'exam' | 'tutor';
  calculatorPolicy: EchoCalculatorAssistancePolicy;
  allowRepeatRecordingInTeachingMode: boolean;
  allowTeachingOnlyAttributionItems: boolean;
  randomizeQuestionOrder: boolean;
  randomizeOptionOrder: boolean;
}

export type EchoExamSessionStatus =
  | 'in_progress'
  | 'submitted'
  | 'expired'
  | 'abandoned'
  | 'invalidated';

export type EchoExamPersistenceMode =
  | 'starter_tier_limited_preview'
  | 'durable_server_firestore';

export interface EchoExamSessionQuestionItem {
  questionId: string;
  learnerSafeCode: string;
  echoDomain: EchoQuestionDomain;
  echoCurriculumCategory: EchoCurriculumCategory200;
  linkedEchoCaseId: string | null;
  linkedEchoCaseCode: string | null;
  linkedAssetIds: string[];
  difficulty: CardiologyQuestionDifficulty;
  version: number;
  /** Always neutralized to [0,1,2,3,4] in active learner payloads; canonical mapping stays server-side */
  optionOrder: [number, number, number, number, number];
  sanitized: SanitizedPreSubmissionEchoQuestion;
}

export interface EchoExamSessionRecord {
  sessionId: string;
  userId: string;
  modeId: EchoExamModeId;
  title: string;
  deliveryMode: 'exam' | 'tutor';
  calculatorPolicy: EchoCalculatorAssistancePolicy;
  timed: boolean;
  totalDurationSec: number;
  startedAtMs: number;
  deadlineMs: number | null;
  submittedAtMs: number | null;
  lastActivityAtMs: number;
  status: EchoExamSessionStatus;
  persistenceMode: EchoExamPersistenceMode;
  currentIndex: number;
  questionIds: string[];
  questionVersions: Record<string, number>;
  /** Strictly held server-side during active exams; empty object in client active payloads */
  optionOrders: Record<string, [number, number, number, number, number]>;
  selectedDisplayAnswers: Record<string, number>;
  numericalInputs: Record<string, number>;
  confidenceByQuestion: Record<string, 'low' | 'medium' | 'high'>;
  revealedQuestionIds: string[];
  flaggedIds: string[];
  withdrawnQuestionIds: string[];
  versionMismatchQuestionIds: string[];
  timeSpentByQuestionSec: Record<string, number>;
  isAdminPreview: boolean;
  allowTeachingOnlyItems: boolean;
  allowRepeatRecordingInTeachingMode: boolean;
  questionItems: EchoExamSessionQuestionItem[];
  resultSummary: EchoExamResultSummary | null;
  updatedAtMs: number;
}

/**
 * Strictly Answer-Free Learner Session Mirror written to
 * `cardio_users/{uid}/echoExamSessions/{sessionId}`.
 * NEVER stores canonical optionOrders, correctIndex, explanations, or learner-authored authoritative scores.
 */
export interface FirestoreEchoExamSessionMirror {
  sessionId: string;
  userId: string;
  modeId: EchoExamModeId;
  title: string;
  deliveryMode: 'exam' | 'tutor';
  calculatorPolicy: EchoCalculatorAssistancePolicy;
  timed: boolean;
  totalDurationSec: number;
  startedAtMs: number;
  deadlineMs: number | null;
  submittedAtMs: number | null;
  lastActivityAtMs: number;
  status: EchoExamSessionStatus;
  persistenceMode: EchoExamPersistenceMode;
  currentIndex: number;
  questionIds: string[];
  questionVersions: Record<string, number>;
  selectedDisplayAnswers: Record<string, number>;
  numericalInputs: Record<string, number>;
  confidenceByQuestion: Record<string, 'low' | 'medium' | 'high'>;
  flaggedIds: string[];
  withdrawnQuestionIds: string[];
  timeSpentByQuestionSec: Record<string, number>;
  isAdminPreview: boolean;
}

export interface EchoNumericalEntryEvaluation {
  submittedValue: number;
  submittedUnit: string;
  expectedValue: number;
  expectedUnit: string;
  toleranceAbsolute: number;
  withinTolerance: boolean;
  explanation: string;
}

export interface EchoExamGradedItemResult {
  questionId: string;
  learnerSafeCode: string;
  title: string;
  echoDomain: EchoQuestionDomain;
  echoCurriculumCategory: EchoCurriculumCategory200;
  linkedEchoCaseId: string | null;
  linkedEchoCaseCode: string | null;
  imagingViews: EchoStandardView[];
  difficulty: CardiologyQuestionDifficulty;
  guidelineFramework: CardiologyGuidelineFramework;
  frozenVersion: number;
  gradedVersion: number;
  status: 'correct' | 'incorrect' | 'unanswered' | 'withdrawn' | 'version_mismatch';
  selectedDisplayIndex: number | null;
  selectedCanonicalIndex: number | null;
  correctCanonicalIndex: 0 | 1 | 2 | 3 | 4;
  correctDisplayIndex: number;
  optionOrder: [number, number, number, number, number];
  canonicalOptions: [string, string, string, string, string];
  confidence?: 'low' | 'medium' | 'high';
  timeSpentSec: number;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  optionExplanations: [string, string, string, string, string];
  pathophysiology: string;
  diagnosticReasoningPathway: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineComparisonNotes: string;
  limitationsOfSingleViewOrData: string;
  calculationSpec?: EchoQuestionCalculationSpec;
  numericalEvaluation?: EchoNumericalEntryEvaluation | null;
  postSubmissionAnnotations: EchoAnnotation[];
  guidelineReferences: CardiologyQuestionReference[];
  guidelineComparisonId?: string;
  trialReferenceIds: string[];
  provenance: EchoQuestionProvenance;
}

export interface EchoExamBreakdownRow {
  label: string;
  attempted: number;
  correct: number;
  accuracyPct: number | null;
}

export interface EchoExamResultSummary {
  sessionId: string;
  modeId: EchoExamModeId;
  title: string;
  deliveryMode: 'exam' | 'tutor';
  calculatorPolicy: EchoCalculatorAssistancePolicy;
  isAdminPreview: boolean;
  totalQuestionsDelivered: number;
  totalQuestionsScored: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  excludedWithdrawnCount: number;
  excludedVersionMismatchCount: number;
  percentageScore: number | null;
  totalDurationElapsedSec: number;
  averageTimePerQuestionSec: number;
  accuracyByCategory: EchoExamBreakdownRow[];
  accuracyByDifficulty: EchoExamBreakdownRow[];
  accuracyByDomain: EchoExamBreakdownRow[];
  confidenceCalibration: {
    highConfidenceAttempted: number;
    highConfidenceCorrect: number;
    mediumConfidenceAttempted: number;
    mediumConfidenceCorrect: number;
    lowConfidenceAttempted: number;
    lowConfidenceCorrect: number;
  };
  frequentlyMissedConcepts: string[];
  recommendedRevisionPriorities: string[];
  items: EchoExamGradedItemResult[];
  practiceDisclaimer: string;
  gradedAtIso: string;
}

/**
 * Section 4: Enhanced Firestore Seeding & Readback Statuses
 */
export type EchoFirestoreSeedingState =
  | 'repository_drafts_available'
  | 'firestore_seeding_pending'
  | 'firestore_seeding_in_progress'
  | 'firestore_readback_verified'
  | 'partial_seeding_requiring_retry'
  | 'seeding_failed';

export interface EchoFirestoreSeedingVerificationReport {
  state: EchoFirestoreSeedingState;
  databaseId: string;
  actorEmail: string | null;
  expectedTotal: number;
  expectedIds: string[];
  insertedIds: string[];
  preservedIds: string[];
  missingIds: string[];
  failedIds: { id: string; error: string }[];
  verifiedReadbackCount: number;
  verifiedPublishedCount: number;
  autoPublishedConfirmedFalse: boolean;
  lastCheckpointBatchIndex: number;
  totalBatches: number;
  completedAtIso: string;
}

/**
 * Section 17 & 18: 15-Section Structured Echocardiography Viva & 8-Domain Rubric
 */
export type EchoVivaSectionStatus = 'assessed' | 'not_assessable' | 'additional_views_required';

export interface EchoVivaSectionEntry {
  sectionNumber: number;
  sectionId: string;
  title: string;
  status: EchoVivaSectionStatus;
  structuredSelection: string;
  freeTextNotes: string;
}

export type EchoVivaAssessmentDomainId =
  | 'anatomical_recognition'
  | 'image_acquisition_understanding'
  | 'abnormality_recognition'
  | 'quantitative_interpretation'
  | 'haemodynamic_reasoning'
  | 'clinical_integration'
  | 'recognition_of_limitations'
  | 'appropriate_further_investigations';

export interface EchoVivaDomainEvaluation {
  domainId: EchoVivaAssessmentDomainId;
  label: string;
  scoringMode: 'deterministic_objective' | 'self_assessment_rubric_only';
  objectiveScorePct: number | null;
  selfAssessmentRating: 'not_rated' | 'needs_review' | 'developing' | 'competent';
  rubricGuidance: string;
  limitationNote: string;
}

export interface EchoVivaRecord {
  id: string;
  targetType: 'clinical_case' | 'software_fixture';
  targetId: string;
  targetCode: string;
  isPublishedClinicalCase: boolean;
  hasSpecialistReference: boolean;
  diagnosticConfidence: 'low' | 'medium' | 'high';
  clinicalManagementImplications: string;
  sections: EchoVivaSectionEntry[];
  structuredFormSnapshot: Partial<StructuredEchoInterpretation>;
  domainEvaluations: EchoVivaDomainEvaluation[];
  objectiveCriteriaMatched: number;
  objectiveCriteriaTotal: number;
  /** Strictly true — never counts as scored clinical MCQ attempt */
  excludedFromScoredAnalytics: true;
  completedAtIso: string;
}

/**
 * Section 20: Daily Echo Challenge Record (`cardio_users/{uid}/dailyEchoChallenges/{dateKey}`)
 */
export interface DailyEchoChallengeRecord {
  dateKey: string;
  userId: string;
  questionId: string;
  learnerSafeCode: string;
  echoDomain: EchoQuestionDomain;
  echoCurriculumCategory: EchoCurriculumCategory200;
  linkedEchoCaseId: string | null;
  selectedIndex: number;
  isCorrect: boolean;
  timeSpentSec: number;
  bookmarked: boolean;
  flashcardCreated: boolean;
  isAdminPreview: boolean;
  completedAtIso: string;
}

/**
 * Section 22: Comprehensive 20-Metric Echocardiography Performance Analytics
 */
export interface EchoAnalyticsSummary {
  /** 1. Overall accuracy */
  overall: SharedAnalyticsMetricSlice;
  /** 2. Accuracy across all 10 curriculum categories */
  byCurriculumCategory: Array<{
    category: EchoCurriculumCategory200;
    slice: SharedAnalyticsMetricSlice;
  }>;
  /** 3. Accuracy by difficulty */
  byDifficulty: Array<{
    difficulty: CardiologyQuestionDifficulty;
    slice: SharedAnalyticsMetricSlice;
  }>;
  /** 4. Accuracy by question domain */
  byDomain: Array<{
    domain: EchoQuestionDomain;
    label: string;
    slice: SharedAnalyticsMetricSlice;
  }>;
  /** 5. Authentic video interpretation accuracy */
  authenticVideoAccuracy: SharedAnalyticsMetricSlice;
  /** 6. Haemodynamic calculation accuracy */
  haemodynamicCalculationAccuracy: SharedAnalyticsMetricSlice;
  /** 7. Guideline reasoning accuracy */
  guidelineReasoningAccuracy: SharedAnalyticsMetricSlice;
  /** 8. Accuracy by imaging view */
  byImagingView: Array<{
    view: string;
    slice: SharedAnalyticsMetricSlice;
  }>;
  /** 9. Accuracy by guideline framework */
  byGuidelineFramework: Array<{
    framework: CardiologyGuidelineFramework;
    slice: SharedAnalyticsMetricSlice;
  }>;
  /** 10. Average interpretation time (Domain A & C) */
  averageInterpretationTimeSec: number | null;
  /** 11. Average calculation time (Domain B) */
  averageCalculationTimeSec: number | null;
  /** 12. Confidence calibration */
  confidenceCalibration: {
    high: SharedAnalyticsMetricSlice;
    medium: SharedAnalyticsMetricSlice;
    low: SharedAnalyticsMetricSlice;
    highConfidenceErrorCount: number;
    lowConfidenceCorrectCount: number;
  };
  /** 13. Frequently missed diagnoses and concepts */
  frequentlyMissedConcepts: Array<{
    concept: string;
    missCount: number;
    attemptedCount: number;
  }>;
  /** 14. Unique clinical recordings attempted */
  uniqueClinicalRecordingsAttempted: number;
  /** 15. Unique questions attempted */
  uniqueQuestionsAttempted: number;
  /** 16. First-attempt accuracy */
  firstAttemptAccuracy: SharedAnalyticsMetricSlice;
  /** 17. Repeat-attempt accuracy */
  repeatAttemptAccuracy: SharedAnalyticsMetricSlice;
  /** 18. Improvement over time */
  improvementOverTime: {
    earlyHalfAccuracyPct: number | null;
    recentHalfAccuracyPct: number | null;
    deltaPct: number | null;
    insufficientData: boolean;
  };
  /** 19. Study consistency */
  studyConsistency: {
    activeStudyDays: number;
    currentStreakDays: number;
    longestStreakDays: number;
    attemptsLast7Days: number;
    attemptsLast30Days: number;
    lastAttemptDateKey: string | null;
  };
  /** 20. Daily challenge streaks */
  dailyChallengeStreaks: {
    completedCount: number;
    correctCount: number;
    currentStreakDays: number;
    longestStreakDays: number;
    lastDateKey: string | null;
  };
  /** Transparency counters */
  excludedAdminPreviewCount: number;
  excludedFixtureOrVivaCount: number;
  hasAnyGenuineAttempts: boolean;
}

/**
 * Section 23: Deterministic Adaptive Echo Revision Engine
 */
export interface EchoAdaptiveQuestionPriority {
  questionId: string;
  learnerSafeCode: string;
  echoDomain: EchoQuestionDomain;
  echoCurriculumCategory: EchoCurriculumCategory200;
  linkedEchoCaseId: string | null;
  priorityScore: number;
  classification: 'poor_performance' | 'overdue_review' | 'confidence_mismatch' | 'slow_interpretation' | 'lack_of_exposure';
  reasons: string[];
}

export interface EchoAdaptiveRevisionSummary {
  prioritizedQueue: EchoAdaptiveQuestionPriority[];
  weakCategories: Array<{
    category: EchoCurriculumCategory200;
    accuracyPct: number;
    attempted: number;
    reason: string;
  }>;
  unexposedCategories: Array<{
    category: EchoCurriculumCategory200;
    availableCount: number;
    reason: string;
  }>;
  weakCalculationDomains: Array<{
    engineId: EchoHaemodynamicCalculationEngineId;
    label: string;
    accuracyPct: number | null;
    attempted: number;
    reason: string;
  }>;
  weakImagingViews: Array<{
    view: string;
    accuracyPct: number;
    attempted: number;
    reason: string;
  }>;
  recommendedNextExam: {
    modeId: EchoExamModeId;
    title: string;
    questionCount: number;
    whySelected: string;
  } | null;
  recommendedCalculationExercises: Array<{
    engineId: EchoHaemodynamicCalculationEngineId;
    label: string;
    whySelected: string;
  }>;
  recommendedClinicalCases: Array<{
    caseId: string;
    caseCode: string;
    category: EchoCurriculumCategory200;
    whySelected: string;
  }>;
  recommendedGuidelineReading: Array<{
    guidelineId: string;
    title: string;
    organization: string;
    year: number;
    whySelected: string;
  }>;
  recommendedFlashcardRevision: Array<{
    category: EchoCurriculumCategory200;
    concept: string;
    whySelected: string;
  }>;
}

/**
 * Section 24: Personalised Deterministic Echo Study Planner
 */
export interface EchoStudyPlanConfig {
  examDateIso: string;
  studyDaysPerWeek: number;
  dailyStudyMinutes: number;
  targetCategories: EchoCurriculumCategory200[];
  preferredModes: Array<'video_interpretation' | 'haemodynamic_calculations' | 'guideline_reasoning' | 'structured_viva' | 'mixed_mock'>;
}

export interface EchoStudyPlanWeekBlock {
  weekNumber: number;
  startDateIso: string;
  focusModules: string[];
  scheduledPublishedQuestionCount: number;
  unscheduledTargetGapCount: number;
  activities: Array<{
    title: string;
    mode: string;
    estimatedMinutes: number;
    availabilityStatus: 'published_content_available' | 'pending_specialist_publication';
    rationale: string;
  }>;
}

export interface EchoStudyPlanOutput {
  generatedAtIso: string;
  daysUntilExam: number;
  totalWeeks: number;
  availablePublishedQuestions: number;
  availablePublishedCases: number;
  honestAvailabilityNotice: string;
  weeks: EchoStudyPlanWeekBlock[];
}

/**
 * Section 25: Admin Examination Readiness Dashboard Snapshot
 */
export interface EchoAdminExamReadinessSnapshot {
  pilotInventoryTotal: number;
  completeDraftCount: number;
  incompleteTemplateCount: number;
  videoLinkedCount: number;
  constructedNumericalCount: number;
  guidelineReasoningCount: number;
  specialistReviewBacklog: number;
  visualVerificationBacklog: number;
  calibrationVerifiedCasesCount: number;
  authenticMeasurementReadinessCount: number;
  linkedCasesPublishedCount: number;
  totalAuthenticCasesCount: number;
  diagnosisRevealingAttributionCount: number;
  shareAlikeItemsCount: number;
  teachingOnlyQuestionCount: number;
  publishedQuestionCount: number;
  scoredExamEligiblePublishedCount: number;
  scoredExamEligibleAdminPreviewCount: number;
  uniqueClinicalRecordingsPublished: number;
  uniqueClinicalRecordingsAdminPreview: number;
  authoritativeGradingReadiness: {
    status: 'starter_tier_limited_preview' | 'production_ready';
    summary: string;
    starterTierIamBlocker: boolean;
  };
  availableLearnerModesCount: number;
  availableAdminPreviewModesCount: number;
  totalExamModesCount: number;
  finalCurriculumTarget: number;
  remainingCurriculumGap: number;
  modeAvailability: Array<{
    modeId: EchoExamModeId;
    label: string;
    learnerEligibleCount: number;
    learnerEnabled: boolean;
    adminPreviewEligibleCount: number;
    adminPreviewEnabled: boolean;
    disabledReason: string | null;
  }>;
}
