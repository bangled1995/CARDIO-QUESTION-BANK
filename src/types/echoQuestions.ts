import type {
  CardiologyApprovalHistoryEntry,
  CardiologyContentWorkflowStatus,
  CardiologyGuidelineFramework,
  CardiologyInvestigationValue,
  CardiologyQuestionDifficulty,
  CardiologyQuestionReference,
  CardiologyQuestionType,
  CardiologyTopic,
} from './cardiology.ts';
import type {
  EchoAnnotation,
  EchoImagingModality,
  EchoMediaAsset,
  EchoStandardView,
  StructuredEchoInterpretation,
} from './echo.ts';

export type EchoQuestionCalibrationStatus =
  | 'verified'
  | 'uncalibrated_qualitative_only'
  | 'not_applicable';

export const ECHO_AUTHENTIC_VIDEO_SCENARIO_DISCLOSURE =
  'SIMULATED EDUCATIONAL CLINICAL SCENARIO — THE ECHOCARDIOGRAPHY RECORDING IS AUTHENTIC, BUT THE ADDITIONAL CLINICAL HISTORY IS CONSTRUCTED FOR TEACHING.' as const;

export const ECHO_CONSTRUCTED_NUMERICAL_SCENARIO_DISCLOSURE =
  'CONSTRUCTED EDUCATIONAL NUMERICAL SCENARIO — NOT DERIVED FROM THE AUTHENTIC CLINICAL ECHOCARDIOGRAPHY CASES.' as const;

export const ECHO_GUIDELINE_REASONING_SCENARIO_DISCLOSURE =
  'CONSTRUCTED EDUCATIONAL CLINICAL SCENARIO — DESIGNED TO ASSESS GUIDELINE-BASED ECHOCARDIOGRAPHIC DECISION-MAKING.' as const;

export type EchoQuestionDomain =
  | 'authentic_video_interpretation'
  | 'constructed_haemodynamic_calculation'
  | 'guideline_clinical_reasoning';

export const ECHO_QUESTION_DOMAIN_LABELS: Record<EchoQuestionDomain, string> = {
  authentic_video_interpretation: 'Domain A — Authentic Clinical Video Interpretation',
  constructed_haemodynamic_calculation: 'Domain B — Constructed Haemodynamic Calculation',
  guideline_clinical_reasoning: 'Domain C — Guideline-Based Clinical Reasoning',
};

export const ECHO_200_CURRICULUM_CATEGORIES = [
  'Standard views and anatomy',
  'LV systolic function and wall motion',
  'Diastolic function',
  'Valvular heart disease',
  'RV function and pulmonary hypertension',
  'Cardiomyopathies and strain',
  'Pericardial disease',
  'Endocarditis and cardiac masses',
  'Congenital and aortic disease',
  'TOE, stress and structural imaging',
] as const;

export type EchoCurriculumCategory200 = (typeof ECHO_200_CURRICULUM_CATEGORIES)[number];

export type EchoQuestionDraftCompleteness = 'complete_draft' | 'incomplete_template';

export type EchoQuestionSpecialistReviewStatus =
  | 'specialist_review_required'
  | 'specialist_visual_verification_required'
  | 'specialist_validated';

export type EchoQuestionExaminationSuitability =
  | 'eligible_after_specialist_approval'
  | 'teaching_only_attribution_reveals_diagnosis'
  | 'blocked_visual_verification_required'
  | 'blocked_uncalibrated_measurement'
  | 'teaching_only';

export type EchoHaemodynamicCalculationEngineId =
  | 'lv_ef_volumes'
  | 'simpson_biplane_principles'
  | 'lv_mass_geometry'
  | 'la_volume_indexing'
  | 'rv_fac_tapse'
  | 'lvot_sv_co'
  | 'ava_dvi'
  | 'discordant_lflg_as'
  | 'mva_pht'
  | 'pisa_eroa'
  | 'regurg_vol_fraction'
  | 'rvsp_pulmonary_pressure'
  | 'diastolic_filling_pressure'
  | 'gls_relative_change';

export interface EchoQuestionCalculationDataRow {
  label: string;
  value: string;
  unit?: string;
  notes?: string;
}

export interface EchoQuestionCalculationSpec {
  engineId: EchoHaemodynamicCalculationEngineId;
  scenarioDataPanel: EchoQuestionCalculationDataRow[];
  formulaUsed: string;
  calculationSteps: string[];
  calculatedReferenceResult: {
    metricLabel: string;
    value: number;
    unit: string;
    precision: number;
    formatted: string;
    secondaryMetricLabel?: string;
    secondaryValue?: number;
    secondaryUnit?: string;
    secondaryFormatted?: string;
  };
  inputsForVerification: Record<string, number | string | boolean>;
  unitsVerified: boolean;
  assumptionsAndLimitations: string[];
  calculatorDomainLink:
    | 'chamber-quantification'
    | 'lv-systolic'
    | 'rv-function'
    | 'diastolic-function'
    | 'doppler-haemodynamics'
    | 'aortic-stenosis'
    | 'mitral-stenosis'
    | 'valvular-regurgitation'
    | 'pulmonary-pressure'
    | 'advanced-strain';
}

export interface EchoQuestionProvenance {
  mediaOrigin: 'authentic_clinical_pilot' | 'constructed_educational_numerical' | 'constructed_guideline_vignette';
  sourceDatasetName?: string;
  sourceAttribution?: string;
  licenceReference?: string;
  shareAlikeRequired: boolean;
  attributionRevealsDiagnosis: boolean;
  attributionHandlingNote: string;
  deIdentificationStatus: 'Verified De-Identified' | 'Not Applicable (Media-Free Constructed Scenario)';
}

export interface EchoQuestionQualityIssue {
  severity: 'error' | 'warning';
  code: string;
  message: string;
}

export interface EchoQuestionQualityReport {
  passed: boolean;
  publishEligible: boolean;
  publishBlockers: string[];
  errorCount: number;
  warningCount: number;
  duplicateScore: number;
  similarQuestionId?: string;
  calculationVerified: boolean | null;
  verifiedReferenceCount: number;
  unverifiedReferenceCount: number;
  supersededReferenceCount: number;
  issues: EchoQuestionQualityIssue[];
  checkedAtIso: string;
}

/**
 * Full protected Admin / Firestore record for a Phase 4D Echocardiography Question
 * Stored in `cardio_questions` with `modality: 'echo'` (admin-only in Firestore rules).
 */
export interface CardiologyEchoQuestionRecord {
  id: string;
  modality: 'echo';
  echoDomain: EchoQuestionDomain;
  echoCurriculumCategory: EchoCurriculumCategory200;
  /** Admin-only diagnostic title — NEVER sent to learners pre-submission */
  title: string;
  /** Neutral learner-safe header shown pre-submission */
  learnerSafeCode: string;

  // Linked clinical echo recording metadata (Domain A only; null/undefined for Domain B & C)
  linkedEchoCaseId: string | null;
  linkedEchoCaseCode: string | null;
  linkedAssetIds: string[];
  imagingModality: EchoImagingModality | 'Media-Free Numerical / Guideline';
  imagingViews: EchoStandardView[];
  mediaCalibrationStatus: EchoQuestionCalibrationStatus;
  mediaBasedQuestion: boolean;
  requiresVisualFrameVerification: boolean;
  visualVerificationNotes?: string;
  specialistVisualVerified: boolean;
  isUncalibratedMeasurementQuestion: boolean;
  recommendedFrameIndex?: number | null;
  recommendedTimestampSec?: number | null;

  // Clinical presentation
  clinicalVignette: string;
  scenarioDisclosure: string;
  simulatedScenarioDisclosed: boolean;
  patientDemographics: string;
  medicalHistory: string;
  clinicalExamination: string;
  investigations: CardiologyInvestigationValue[];

  // Best-of-Five MCQ
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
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

  // Optional structured interpretation reference & annotations (strictly post-submission)
  structuredEchoInterpretationSummary?: Partial<StructuredEchoInterpretation>;
  postSubmissionAnnotations: EchoAnnotation[];

  // Optional Domain B haemodynamic calculation specification
  calculationSpec?: EchoQuestionCalculationSpec;

  // Curriculum, difficulty, guideline & trial metadata
  category: CardiologyTopic;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: CardiologyQuestionType;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  guidelineReferences: CardiologyQuestionReference[];
  guidelineComparisonId?: string;
  trialReferenceIds: string[];
  dateOfEvidenceVerification: string;

  // Governance, completeness & licensing
  provenance: EchoQuestionProvenance;
  draftCompletenessStatus: EchoQuestionDraftCompleteness;
  specialistReviewStatus: EchoQuestionSpecialistReviewStatus;
  examinationSuitability: EchoQuestionExaminationSuitability;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  isAiGenerated: boolean;
  version: number;
  reviewedBy?: string;
  reviewNotes?: string;
  flaggedForAudit?: boolean;
  approvalHistory: CardiologyApprovalHistoryEntry[];
  qualityReport?: EchoQuestionQualityReport;
  createdBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

/**
 * Strictly Answer-Free Learner Projection stored in `cardio_echo_learner_questions/{id}`
 * and served pre-submission.
 * Contains ZERO correctIndex, explanations, diagnostic titles, answer-revealing annotations,
 * calculation answer steps, or diagnosis-revealing attribution titles.
 */
export interface SanitizedPreSubmissionEchoQuestion {
  id: string;
  modality: 'echo';
  learnerSafeCode: string;
  echoDomain: EchoQuestionDomain;
  echoCurriculumCategory: EchoCurriculumCategory200;
  category: CardiologyTopic;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: CardiologyQuestionType;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  mediaBasedQuestion: boolean;
  linkedEchoCaseId: string | null;
  linkedEchoCaseCode: string | null;
  linkedMediaAssets: EchoMediaAsset[];
  imagingModality: EchoImagingModality | 'Media-Free Numerical / Guideline';
  imagingViews: EchoStandardView[];
  mediaCalibrationStatus: EchoQuestionCalibrationStatus;
  recommendedFrameIndex?: number | null;
  recommendedTimestampSec?: number | null;
  clinicalVignette: string;
  scenarioDisclosure: string;
  patientDemographics: string;
  medicalHistory: string;
  clinicalExamination: string;
  investigations: CardiologyInvestigationValue[];
  /** For Domain B: strictly the given clinical/Doppler inputs, ZERO derived answers or steps */
  haemodynamicInputPanel?: EchoQuestionCalculationDataRow[];
  calculatorDomainLink?: EchoQuestionCalculationSpec['calculatorDomainLink'];
  options: [string, string, string, string, string];
  nonSpoilerAnnotations: EchoAnnotation[];
  /** Non-spoiler licence badge pre-submission; full title attribution revealed post-submission if diagnosis-revealing */
  preSubmissionLicenceNote: string;
  attributionRevealsDiagnosis: boolean;
  examinationSuitability: EchoQuestionExaminationSuitability;
  draftCompletenessStatus: EchoQuestionDraftCompleteness;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  version: number;
  updatedAtIso: string;
}

/**
 * Full Tutor-Mode Post-Submission Graded Result (returned ONLY after authenticated submission)
 */
export interface EchoQuestionGradedResult {
  questionId: string;
  selectedIndex: number;
  correctIndex: 0 | 1 | 2 | 3 | 4;
  isCorrect: boolean;
  title: string;
  learnerSafeCode: string;
  echoDomain: EchoQuestionDomain;
  echoCurriculumCategory: EchoCurriculumCategory200;
  options: [string, string, string, string, string];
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
  structuredEchoInterpretationSummary?: Partial<StructuredEchoInterpretation>;
  postSubmissionAnnotations: EchoAnnotation[];
  guidelineReferences: CardiologyQuestionReference[];
  guidelineComparisonId?: string;
  trialReferenceIds: string[];
  provenance: EchoQuestionProvenance;
  isAdminPreview: boolean;
  version: number;
  gradedAtIso: string;
}

export interface EchoCurriculumProgressRow {
  category: EchoCurriculumCategory200;
  targetCount: number;
  authoredTotal: number;
  completeDraftCount: number;
  incompleteTemplateCount: number;
  specialistApprovedCount: number;
  publishedCount: number;
  remainingToTarget: number;
}

export interface EchoPilotReadinessSummary {
  totalAuthoredDrafts: number;
  pilotTarget: number;
  finalCurriculumTarget: number;
  domainCounts: Record<EchoQuestionDomain, number>;
  completeDraftCount: number;
  incompleteTemplateCount: number;
  specialistReviewPendingCount: number;
  specialistVisualVerificationPendingCount: number;
  approvedNotPublishedCount: number;
  publishedCount: number;
  videoLinkedCount: number;
  videoLinkedWithPublishedCaseCount: number;
  videoLinkedBlockedByUnpublishedCaseCount: number;
  calculationQuestionCount: number;
  guidelineReasoningQuestionCount: number;
  mediaFreePublishEligibleAfterApprovalCount: number;
  attributionRevealsDiagnosisCount: number;
  shareAlikeCount: number;
  difficultyCounts: Record<CardiologyQuestionDifficulty, number>;
  difficultyPercentages: Record<CardiologyQuestionDifficulty, number>;
  curriculumProgress: EchoCurriculumProgressRow[];
}
