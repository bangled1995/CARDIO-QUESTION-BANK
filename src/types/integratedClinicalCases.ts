/**
 * Cardiology Masterclass — Phase 5E: Integrated Multimodal Clinical Cases Types
 *
 * Strictly enforces:
 * - Three-tier authenticity taxonomy (Type A authentic longitudinal, Type B constructed multimodality,
 *   Type C fully constructed) with verbatim mandatory disclosures
 * - Stage-gated progressive clinical information disclosure (Stages 1–8)
 * - Strict separation between full protected records and stage-authorised learner projections
 * - Zero binary media duplication (stable references to existing ECG/Echo/Angio/CMR/CT/Haemodynamics assets)
 * - Server-owned session state for examination progression and answer security
 */

import type {
  CardiologyApprovalHistoryEntry,
  CardiologyContentWorkflowStatus,
  CardiologyGuidelineFramework,
  CardiologyQuestionDifficulty,
  CardiologyTopic,
} from './cardiology.ts';

/* ============================================================================
 * MANDATORY AUTHENTICITY & SAME-PATIENT DISCLOSURES (VERBATIM)
 * ========================================================================== */

export const INTEGRATED_TYPE_B_DISCLOSURE =
  'CONSTRUCTED MULTIMODALITY EDUCATIONAL CASE — AUTHENTIC IMAGING EXAMPLES MAY ORIGINATE FROM DIFFERENT PATIENTS AND DO NOT REPRESENT A SINGLE VERIFIED CLINICAL RECORD.' as const;

export const INTEGRATED_TYPE_C_DISCLOSURE =
  'CONSTRUCTED EDUCATIONAL CLINICAL CASE — NOT AN AUTHENTIC PATIENT RECORD.' as const;

export const INTEGRATED_TYPE_A_DISCLOSURE =
  'AUTHENTIC SOURCE-CONFIRMED SAME-PATIENT LONGITUDINAL CLINICAL RECORD — VERIFIED SAME-PATIENT LINKAGE ACROSS ALL LINKED MODALITIES.' as const;

export type IntegratedCaseAuthenticityType =
  | 'authentic_longitudinal' // Type A
  | 'constructed_multimodality' // Type B
  | 'fully_constructed'; // Type C

export type IntegratedCaseMode =
  | 'guided_learning'
  | 'examination'
  | 'clinical_reasoning'
  | 'admin_preview';

export type IntegratedCurriculumCategory =
  | 'Acute coronary syndromes'
  | 'Chronic coronary syndromes'
  | 'Heart failure and cardiomyopathies'
  | 'Valvular heart disease'
  | 'Arrhythmias and electrophysiology'
  | 'Pulmonary hypertension and RV failure'
  | 'Pericardial and inflammatory disease'
  | 'Cardiogenic shock and cardiac emergencies'
  | 'Adult congenital heart disease'
  | 'Preventive cardiology and complex comorbidities'
  | 'Structural interventions and multimodality assessment';

export type IntegratedDecisionPointType =
  | 'initial_diagnosis_or_differential'
  | 'investigation_selection_or_interpretation'
  | 'advanced_reasoning_or_haemodynamics'
  | 'management_intervention_or_followup';

export type IntegratedMediaModality =
  | 'ecg'
  | 'echo'
  | 'angiography'
  | 'cmr'
  | 'ct'
  | 'haemodynamics'
  | 'haemodynamics_schematic';

export type IntegratedCalculatorLinkId =
  | 'qtc'
  | 'echo_ef_sv'
  | 'echo_ava_doppler'
  | 'echo_regurgitant_fraction'
  | 'angio_ffr_ifr'
  | 'angio_stenosis_qca'
  | 'ct_agatston_cadrads'
  | 'cmr_ecv'
  | 'haemo_co_fick_td'
  | 'haemo_pvr_svr'
  | 'haemo_ph_classifier'
  | 'haemo_shunt_qpqs'
  | 'haemo_gorlin_valve'
  | 'haemo_constrictive_sai'
  | 'haemo_shock_cpo_papi'
  | 'haemo_exercise_slopes';

/* ============================================================================
 * SERIAL OBSERVATIONS, LABORATORY TRENDS & UNIT SYSTEM
 * ========================================================================== */

export interface SerialVitalPoint {
  timeLabel: string; // Relative label e.g. "At presentation", "Two hours later", "Hospital day 2"
  stageUnlocked: number;
  bpSystolicMmHg: number;
  bpDiastolicMmHg: number;
  heartRateBpm: number;
  spo2Pct: number;
  respiratoryRatePerMin: number;
  temperatureC?: number;
  urineOutputMlPerHr?: number;
  weightKg?: number;
  oxygenSupport?: string;
}

export type LabParameterKey =
  | 'hs_troponin_i'
  | 'hs_troponin_t'
  | 'nt_probnp'
  | 'bnp'
  | 'creatinine'
  | 'egfr'
  | 'sodium'
  | 'potassium'
  | 'haemoglobin'
  | 'wbc'
  | 'platelets'
  | 'lactate'
  | 'abg_ph'
  | 'abg_pao2'
  | 'abg_paco2'
  | 'abg_hco3'
  | 'alt'
  | 'bilirubin'
  | 'ldl_cholesterol'
  | 'inr'
  | 'crp'
  | 'd_dimer'
  | 'free_light_chain_ratio';

export interface SerialLabMeasurement {
  parameter: LabParameterKey;
  label: string;
  timeLabel: string;
  stageUnlocked: number;
  siValue: number;
  siUnit: string;
  conventionalValue: number;
  conventionalUnit: string;
  assayContextNote: string; // Explicit assay/institutional context (never universal reference range)
  isCriticalAbnormal?: boolean;
}

/* ============================================================================
 * INVESTIGATION SELECTION LABORATORY
 * ========================================================================== */

export type InvestigationType =
  | 'ecg_12_lead'
  | 'serial_ecg'
  | 'cardiac_biomarkers'
  | 'chest_radiography'
  | 'transthoracic_echo'
  | 'transoesophageal_echo'
  | 'ambulatory_rhythm_monitoring'
  | 'exercise_testing'
  | 'coronary_ct_angiography'
  | 'stress_imaging'
  | 'coronary_angiography'
  | 'invasive_coronary_physiology'
  | 'cardiac_mri'
  | 'right_heart_catheterisation'
  | 'left_heart_catheterisation'
  | 'electrophysiology_study'
  | 'non_cardiac_workup';

export type InvestigationAppropriateness =
  | 'appropriate_first_line'
  | 'reasonable_alternative'
  | 'unnecessary_low_yield'
  | 'premature_wrong_stage'
  | 'potentially_unsafe_or_delays_care';

export interface InvestigationChoiceOption {
  id: string;
  type: InvestigationType;
  label: string;
  stageAvailableFrom: number;
  urgency: 'Immediate (<10 min)' | 'Urgent (<2 h)' | 'Inpatient (24–48 h)' | 'Elective / Outpatient';
  clinicalIndication: string;
  expectedDiagnosticContribution: string;
  limitations: string;
  contraindications?: string;
  /** Protected fields stripped pre-submission in exam mode */
  appropriateness: InvestigationAppropriateness;
  educationalFeedback: string;
  guidelineReferenceIds: string[];
  revealedResultSummary: string;
  linkedMediaRefIds?: string[];
}

export interface LearnerSafeInvestigationOption {
  id: string;
  type: InvestigationType;
  label: string;
  stageAvailableFrom: number;
  urgency: InvestigationChoiceOption['urgency'];
  clinicalIndication: string;
  expectedDiagnosticContribution: string;
  limitations: string;
  contraindications?: string;
}

/* ============================================================================
 * DIFFERENTIAL DIAGNOSIS LABORATORY
 * ========================================================================== */

export interface DifferentialDiagnosisOption {
  id: string;
  label: string;
  /** Protected scoring fields */
  tier: 'primary_working' | 'important_high_risk_alternative' | 'plausible_secondary' | 'unlikely_distractor';
  supportingFindings: string[];
  conflictingFindings: string[];
  missingInformationNeeded: string[];
  rationale: string;
}

export interface LearnerSafeDifferentialOption {
  id: string;
  label: string;
}

export interface DifferentialAssessmentSubmission {
  rankedIds: string[];
  supportingNotes?: string;
  conflictingNotes?: string;
  missingInfoNotes?: string;
}

export interface DifferentialAssessmentFeedback {
  scorePct: number;
  diagnosticAccuracy: 'High' | 'Moderate' | 'Needs Refinement';
  breadthFeedback: string;
  highRiskCoverageFeedback: string;
  prematureClosureWarning: string | null;
  anchoringObservation: string | null;
  reassessmentGuidance: string;
  itemBreakdown: Array<{
    id: string;
    label: string;
    expectedTier: DifferentialDiagnosisOption['tier'];
    learnerRank: number | null;
    rationale: string;
    supportingFindings: string[];
    conflictingFindings: string[];
    missingInformationNeeded: string[];
  }>;
  scoringDisclosure: string;
}

/* ============================================================================
 * MULTIMODALITY MEDIA ASSET REFERENCE (ZERO BINARY DUPLICATION)
 * ========================================================================== */

export interface IntegratedMediaReference {
  refId: string;
  modality: IntegratedMediaModality;
  /** Stable reference to existing case ID in ECG/Echo/Angio/CMR/CT/Haemodynamics */
  sourceCaseId: string;
  sourceAssetId: string;
  /** For Type C or schematic haemodynamics only */
  schematicWaveformId?: string;
  stageUnlocked: number;
  learnerSafeLabel: string;
  /** Must be false for Type B & Type C; true ONLY if source-confirmed same patient */
  samePatientVerified: boolean;
  illustrativeOnly: boolean;
  calibrationWarning: string;
  /** Protected teaching interpretation revealed ONLY after stage submission or in guided review */
  protectedModalityInterpretation: string;
  discordanceNote?: string;
}

export interface LearnerSafeMediaReference {
  refId: string;
  modality: IntegratedMediaModality;
  sourceCaseId: string;
  sourceAssetId: string;
  schematicWaveformId?: string;
  stageUnlocked: number;
  learnerSafeLabel: string;
  samePatientVerified: boolean;
  illustrativeOnly: boolean;
  calibrationWarning: string;
}

/* ============================================================================
 * CLINICAL TIMELINE ENGINE (RELATIVE TIME LABELS, STAGE-GATED)
 * ========================================================================== */

export type ClinicalTimelineEventCategory =
  | 'presentation'
  | 'admission'
  | 'observation'
  | 'investigation'
  | 'treatment'
  | 'procedure'
  | 'deterioration'
  | 'reassessment'
  | 'discharge'
  | 'outpatient_followup';

export interface ClinicalTimelineEvent {
  id: string;
  orderIndex: number;
  relativeTimeLabel: string; // e.g., "At presentation", "45 minutes later", "Hospital day 2", "6-week follow-up"
  elapsedMinutes: number; // Strictly non-decreasing for chronological consistency verification
  stageUnlocked: number;
  category: ClinicalTimelineEventCategory;
  title: string;
  detail: string;
}

/* ============================================================================
 * SEQUENTIAL CLINICAL STAGES (STAGES 1–8)
 * ========================================================================== */

export type IntegratedStageKind =
  | 'initial_presentation' // Stage 1
  | 'history_and_examination' // Stage 2
  | 'initial_investigations' // Stage 3
  | 'advanced_investigations' // Stage 4
  | 'diagnostic_synthesis' // Stage 5
  | 'treatment_and_management' // Stage 6
  | 'complications_or_reassessment' // Stage 7
  | 'followup_and_outcome'; // Stage 8

export interface IntegratedClinicalStage {
  stageNumber: number; // 1..8 (monotonic, contiguous)
  stageKind: IntegratedStageKind;
  title: string;
  relativeTimeLabel: string;
  clinicalNarrative: string;
  keyFindingsBullets: string[];
  guidedHint?: string; // Stripped in Examination mode
  /** Optional linked question ID that must be answered at this stage */
  linkedQuestionId?: string;
  /** Optional investigation IDs selectable at this stage */
  availableInvestigationIds?: string[];
  /** Optional calculators recommended at this stage */
  recommendedCalculatorIds?: IntegratedCalculatorLinkId[];
  /** Whether Heart Team multidisciplinary panel applies at this stage */
  includesHeartTeamReview?: boolean;
  /** Whether differential diagnosis ranking applies at this stage */
  includesDifferentialExercise?: boolean;
}

/* ============================================================================
 * HEART TEAM DECISION PROFILE
 * ========================================================================== */

export interface HeartTeamStrategyOption {
  strategy:
    | 'Optimal Medical Therapy'
    | 'PCI'
    | 'CABG'
    | 'Surgical Valve Intervention'
    | 'Transcatheter Valve Intervention'
    | 'Device Therapy (ICD/CRT/Ablation)'
    | 'Advanced Heart Failure Therapies (MCS/LVAD/Transplant)'
    | 'Conservative / Palliative Management';
  clinicalIndications: string;
  proceduralRisks: string;
  anatomicalSuitability: string;
  comorbiditiesAndFrailty: string;
  patientPreferenceAndLifeExpectancy: string;
  guidelineFrameworkNote: string;
  evidenceLimitations: string;
}

export interface HeartTeamCasePanel {
  scenarioSummary: string;
  disciplinesInvolved: string[];
  strategyOptions: HeartTeamStrategyOption[];
  guidelineComparisonIds: string[];
  educationalConsensusNote: string;
}

/* ============================================================================
 * 18-DOMAIN STRUCTURED CLINICAL VIVA
 * ========================================================================== */

export const INTEGRATED_VIVA_DOMAINS = [
  { key: 'clinicalSummary', number: 1, label: 'Clinical Summary' },
  { key: 'problemRepresentation', number: 2, label: 'Problem Representation' },
  { key: 'differentialDiagnoses', number: 3, label: 'Differential Diagnoses' },
  { key: 'supportingFindings', number: 4, label: 'Relevant Supporting Findings' },
  { key: 'conflictingFindings', number: 5, label: 'Relevant Conflicting Findings' },
  { key: 'initialInvestigations', number: 6, label: 'Initial Investigations' },
  { key: 'advancedInvestigations', number: 7, label: 'Advanced Investigations' },
  { key: 'ecgInterpretation', number: 8, label: 'ECG Interpretation' },
  { key: 'imagingInterpretation', number: 9, label: 'Imaging Interpretation' },
  { key: 'haemodynamicInterpretation', number: 10, label: 'Haemodynamic Interpretation' },
  { key: 'diagnosticSynthesis', number: 11, label: 'Diagnostic Synthesis' },
  { key: 'immediateManagement', number: 12, label: 'Immediate Management' },
  { key: 'definitiveManagement', number: 13, label: 'Definitive Management' },
  { key: 'complications', number: 14, label: 'Complications' },
  { key: 'prognosis', number: 15, label: 'Prognosis' },
  { key: 'followUp', number: 16, label: 'Follow-Up' },
  { key: 'patientCounselling', number: 17, label: 'Patient Counselling' },
  { key: 'guidelineEvidenceJustification', number: 18, label: 'Guideline and Evidence Justification' },
] as const;

export type IntegratedVivaDomainKey = (typeof INTEGRATED_VIVA_DOMAINS)[number]['key'];

export interface IntegratedVivaRubric {
  caseId: string;
  promptSummary: string;
  modelAnswers: Record<IntegratedVivaDomainKey, string>;
  keyScoringCriteria: Record<IntegratedVivaDomainKey, string[]>;
  automatedScoringDisclosure: string;
}

/* ============================================================================
 * SPECIALIST REVIEW CHECKLIST (15 MANDATORY ITEMS — SECTION 29)
 * ========================================================================== */

export interface IntegratedSpecialistChecklist {
  clinicalPlausibilityVerified: boolean;
  timelineConsistencyVerified: boolean;
  investigationAppropriatenessVerified: boolean;
  diagnosticAccuracyVerified: boolean;
  numericalAccuracyVerified: boolean;
  clinicalManagementVerified: boolean;
  guidelineApplicabilityVerified: boolean;
  primaryStudyApplicabilityVerified: boolean;
  samePatientLinkageVerified: boolean;
  constructedDisclosureVerified: boolean;
  mediaAttributionVerified: boolean;
  questionClarityVerified: boolean;
  singleBestAnswerVerified: boolean;
  stageProgressionVerified: boolean;
  noPrematureAnswerLeakageVerified: boolean;
}

export function createEmptyIntegratedChecklist(): IntegratedSpecialistChecklist {
  return {
    clinicalPlausibilityVerified: false,
    timelineConsistencyVerified: false,
    investigationAppropriatenessVerified: false,
    diagnosticAccuracyVerified: false,
    numericalAccuracyVerified: false,
    clinicalManagementVerified: false,
    guidelineApplicabilityVerified: false,
    primaryStudyApplicabilityVerified: false,
    samePatientLinkageVerified: false,
    constructedDisclosureVerified: false,
    mediaAttributionVerified: false,
    questionClarityVerified: false,
    singleBestAnswerVerified: false,
    stageProgressionVerified: false,
    noPrematureAnswerLeakageVerified: false,
  };
}

/* ============================================================================
 * PROTECTED FULL INTEGRATED CASE RECORD (ADMIN / SERVER ONLY)
 * ========================================================================== */

export interface IntegratedClinicalCase {
  id: string;
  caseCode: string; // e.g., "IC-CASE-001"
  version: number;
  authenticityType: IntegratedCaseAuthenticityType;
  scenarioDisclosure:
    | typeof INTEGRATED_TYPE_A_DISCLOSURE
    | typeof INTEGRATED_TYPE_B_DISCLOSURE
    | typeof INTEGRATED_TYPE_C_DISCLOSURE;
  samePatientLinkageConfirmed: boolean;
  diagnosticTitle: string; // Protected — never exposed pre-completion to learners
  learnerSafeTitle: string; // Spoiler-free e.g. "Case 01 — Acute Anterior Chest Pain & Dyspnoea"
  curriculumCategory: IntegratedCurriculumCategory;
  cardiologyTopic: CardiologyTopic;
  isAcuteScenario: boolean;
  isLongitudinalScenario: boolean;
  hasModalityDiscordance: boolean;
  discordanceExplanation?: string;
  difficulty: CardiologyQuestionDifficulty;
  learningObjectives: string[];
  clinicalPresentation: string;
  medicalHistory: string[];
  medicationHistory: string[];
  physicalExamination: string[];
  initialInvestigationsSummary: string[];
  stages: IntegratedClinicalStage[];
  investigationChoices: InvestigationChoiceOption[];
  differentialOptions: DifferentialDiagnosisOption[];
  mediaReferences: IntegratedMediaReference[];
  timeline: ClinicalTimelineEvent[];
  serialVitals: SerialVitalPoint[];
  serialLabs: SerialLabMeasurement[];
  linkedQuestionIds: string[]; // 4 linked questions per pilot case
  recommendedCalculatorIds: IntegratedCalculatorLinkId[];
  heartTeamPanel?: HeartTeamCasePanel;
  vivaRubric: IntegratedVivaRubric;
  managementDecisionsSummary: string;
  followUpFindings: string;
  clinicalOutcome: string;
  guidelineReferenceIds: string[];
  guidelineComparisonIds: string[];
  studyReferenceIds: string[];
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  examinationEligible: boolean;
  specialistReviewed: boolean;
  reviewChecklist: IntegratedSpecialistChecklist;
  reviewedBy?: string;
  reviewNotes?: string;
  approvalHistory: CardiologyApprovalHistoryEntry[];
  createdBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

/* ============================================================================
 * STAGE-GATED LEARNER PROJECTION (ZERO FUTURE-STAGE / ANSWER LEAKAGE)
 * ========================================================================== */

export interface IntegratedLearnerCaseSummary {
  id: string;
  caseCode: string;
  version: number;
  authenticityType: IntegratedCaseAuthenticityType;
  scenarioDisclosure: string;
  samePatientLinkageConfirmed: boolean;
  learnerSafeTitle: string;
  curriculumCategory: IntegratedCurriculumCategory;
  cardiologyTopic: CardiologyTopic;
  isAcuteScenario: boolean;
  isLongitudinalScenario: boolean;
  hasModalityDiscordance: boolean;
  difficulty: CardiologyQuestionDifficulty;
  learningObjectives: string[];
  totalStages: number;
  linkedQuestionCount: number;
  modalitiesIncluded: IntegratedMediaModality[];
  recommendedCalculatorIds: IntegratedCalculatorLinkId[];
  published: boolean;
  examinationEligible: boolean;
}

export interface IntegratedStageAuthorisedView {
  sessionId: string;
  caseId: string;
  caseCode: string;
  caseVersion: number;
  mode: IntegratedCaseMode;
  authenticityType: IntegratedCaseAuthenticityType;
  scenarioDisclosure: string;
  learnerSafeTitle: string;
  curriculumCategory: IntegratedCurriculumCategory;
  difficulty: CardiologyQuestionDifficulty;
  currentAuthorisedStage: number;
  totalStages: number;
  completed: boolean;
  deadlineIso: string | null;
  /** Strictly ONLY stages 1..currentAuthorisedStage */
  unlockedStages: Array<Omit<IntegratedClinicalStage, 'guidedHint'> & { guidedHint?: string }>;
  /** Strictly ONLY timeline events with stageUnlocked <= currentAuthorisedStage */
  unlockedTimeline: ClinicalTimelineEvent[];
  /** Strictly ONLY vitals with stageUnlocked <= currentAuthorisedStage */
  unlockedVitals: SerialVitalPoint[];
  /** Strictly ONLY labs with stageUnlocked <= currentAuthorisedStage */
  unlockedLabs: SerialLabMeasurement[];
  /** Strictly ONLY media refs with stageUnlocked <= currentAuthorisedStage */
  unlockedMedia: LearnerSafeMediaReference[];
  /** Investigations selectable up to currentAuthorisedStage (protected appropriateness stripped unless already ordered & guided) */
  availableInvestigations: LearnerSafeInvestigationOption[];
  /** Ordered investigation results revealed for this session */
  revealedInvestigationResults: Array<{
    investigationId: string;
    label: string;
    revealedResultSummary: string;
    appropriateness?: InvestigationAppropriateness;
    educationalFeedback?: string;
    guidelineReferenceIds?: string[];
  }>;
  differentialOptions: LearnerSafeDifferentialOption[];
  /** Sanitized linked questions unlocked at stages <= currentAuthorisedStage */
  unlockedQuestions: IntegratedLearnerSafeQuestion[];
  submittedQuestionIds: string[];
  recommendedCalculatorIds: IntegratedCalculatorLinkId[];
  heartTeamPanel?: HeartTeamCasePanel;
  /** Only populated once completed === true (or in admin_preview) */
  finalSummary?: {
    diagnosticTitle: string;
    managementDecisionsSummary: string;
    followUpFindings: string;
    clinicalOutcome: string;
    discordanceExplanation?: string;
    guidelineReferenceIds: string[];
    guidelineComparisonIds: string[];
    studyReferenceIds: string[];
  };
}

/* ============================================================================
 * LINKED QUESTION ITEM (4 PER CASE = 60 PILOT / 100 BLUEPRINT)
 * ========================================================================== */

export interface IntegratedCaseQuestion {
  id: string;
  modality: 'integrated_case';
  learnerSafeCode: string; // e.g., "IC-Q-001"
  linkedIntegratedCaseId: string;
  integratedCaseCode: string;
  stageNumber: number; // Which stage unlocks this question
  decisionPointOrder: 1 | 2 | 3 | 4;
  decisionPointType: IntegratedDecisionPointType;
  curriculumCategory: IntegratedCurriculumCategory;
  cardiologyTopic: CardiologyTopic;
  difficulty: CardiologyQuestionDifficulty;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  stem: string;
  options: [string, string, string, string, string];
  /** Protected answer & explanation fields — NEVER sent pre-submission */
  correctIndex: 0 | 1 | 2 | 3 | 4;
  diagnosticTitle: string;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  pathophysiologicalReasoning: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineReferenceIds: string[];
  guidelineComparisonIds: string[];
  studyReferenceIds: string[];
  linkedMediaRefIds: string[];
  primaryModalityTested: IntegratedMediaModality | 'clinical_synthesis';
  attributionRevealsDiagnosis: boolean;
  examinationSuitability: 'exam_eligible_after_specialist_approval' | 'teaching_only';
  draftCompletenessStatus: 'complete_draft' | 'incomplete_template';
  incompleteReason?: string;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  specialistReviewed: boolean;
  reviewChecklist: IntegratedSpecialistChecklist;
  reviewedBy?: string;
  reviewNotes?: string;
  version: number;
  approvalHistory: CardiologyApprovalHistoryEntry[];
  createdBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface IntegratedLearnerSafeQuestion {
  id: string;
  modality: 'integrated_case';
  learnerSafeCode: string;
  linkedIntegratedCaseId: string;
  integratedCaseCode: string;
  stageNumber: number;
  decisionPointOrder: 1 | 2 | 3 | 4;
  decisionPointType: IntegratedDecisionPointType;
  curriculumCategory: IntegratedCurriculumCategory;
  difficulty: CardiologyQuestionDifficulty;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  stem: string;
  options: [string, string, string, string, string];
  linkedMediaRefIds: string[];
  primaryModalityTested: IntegratedMediaModality | 'clinical_synthesis';
  draftCompletenessStatus: 'complete_draft' | 'incomplete_template';
}

/* ============================================================================
 * SERVER-OWNED SESSION STATE & ANALYTICS
 * ========================================================================== */

export interface IntegratedCaseSessionRecord {
  sessionId: string;
  ownerUid: string;
  ownerEmail: string;
  isAdminPreview: boolean;
  caseId: string;
  caseCode: string;
  frozenCaseVersion: number;
  frozenQuestionVersions: Record<string, number>;
  mode: IntegratedCaseMode;
  currentAuthorisedStage: number;
  totalStages: number;
  orderedInvestigationIds: string[];
  differentialSubmissionsByStage: Record<number, DifferentialAssessmentSubmission>;
  submittedAnswers: Record<
    string,
    {
      selectedIndex: number;
      correctIndex: number;
      isCorrect: boolean;
      confidenceLevel?: 'low' | 'moderate' | 'high';
      submittedAtIso: string;
      stageNumber: number;
      primaryModalityTested: IntegratedMediaModality | 'clinical_synthesis';
      decisionPointType: IntegratedDecisionPointType;
    }
  >;
  clinicalNotesByStage: Record<number, string>;
  startedAtIso: string;
  deadlineIso: string | null;
  completedAtIso: string | null;
  completed: boolean;
  excludedFromLearnerAnalytics: boolean; // Always true for admin_preview or test fixtures
}

export interface PublicationDependencyCheck {
  refId: string;
  modality: IntegratedMediaModality;
  sourceCaseId: string;
  sourceAssetId: string;
  assetExists: boolean;
  sourceCasePublished: boolean;
  sourceCaseWithdrawn: boolean;
  calibrationStatus: string;
  provenanceVerified: boolean;
  licenceVerified: boolean;
  eligibleForExam: boolean;
  blockerReason: string | null;
}

export interface IntegratedReadinessMetrics {
  totalIntegratedCases: number;
  authenticSamePatientLongitudinalCases: number;
  constructedMultimodalityCases: number;
  fullyConstructedCases: number;
  linkedAuthenticMediaReferences: number;
  uniqueReferencedMediaAssets: number;
  casesWithVerifiedSamePatientLinkage: number;
  casesWithCompleteClinicalTimelines: number;
  authoredQuestions: number;
  completeDrafts: number;
  incompleteTemplates: number;
  teachingOnlyQuestions: number;
  specialistReviewedCases: number;
  specialistApprovedQuestions: number;
  publishedCases: number;
  publishedQuestions: number;
  examinationEligibleCases: number;
  examinationEligibleQuestions: number;
  unresolvedPublicationDependencies: number;
  blueprintTargetQuestions: number;
  remainingDeferredQuestions: number;
  guidelineAdditions: number;
  primaryStudyAdditions: number;
  byDifficulty: Record<CardiologyQuestionDifficulty, number>;
  byCategory: Record<IntegratedCurriculumCategory, { target: number; authored: number }>;
  firestoreSeedingStatus: 'client_authenticated_admin_studio_required';
  productionPersistenceStatus: 'starter_tier_limited_preview';
  productionLearnerExamsEnabled: false;
}

export interface IntegratedReasoningAnalyticsSummary {
  sampleSizeSessions: number;
  sampleSizeQuestions: number;
  sufficientData: boolean;
  minimumRequiredSamples: number;
  excludedAdminPreviewSessions: number;
  initialDiagnosticAccuracyPct: number | null;
  differentialPerformancePct: number | null;
  investigationSelectionAccuracyPct: number | null;
  modalityAccuracy: Record<IntegratedMediaModality | 'clinical_synthesis', { attempts: number; accuracyPct: number | null }>;
  clinicalSynthesisAccuracyPct: number | null;
  managementDecisionAccuracyPct: number | null;
  emergencyPrioritisationAccuracyPct: number | null;
  guidelineApplicationAccuracyPct: number | null;
  caseCompletionRatePct: number | null;
  averageCaseCompletionSec: number | null;
  stagePerformance: Array<{ stageNumber: number; attempts: number; accuracyPct: number | null }>;
  confidenceVsAccuracy: Record<'low' | 'moderate' | 'high', { attempts: number; accuracyPct: number | null }>;
  byDomain: Array<{ domain: IntegratedCurriculumCategory; attempts: number; accuracyPct: number | null }>;
  byDifficulty: Record<CardiologyQuestionDifficulty, { attempts: number; accuracyPct: number | null }>;
  repeatedErrorPatterns: string[];
  adaptiveRecommendations: Array<{
    priority: 'High' | 'Medium' | 'Low';
    area: string;
    rationale: string;
    recommendedGuidelineIds: string[];
    recommendedStudyIds: string[];
    recommendedModalityModule?: string;
  }>;
}
