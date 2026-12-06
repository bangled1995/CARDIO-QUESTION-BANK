export const CARDIOLOGY_TOPICS = [
  'Acute coronary syndromes',
  'Chronic coronary syndromes',
  'Heart failure',
  'Cardiomyopathies',
  'Arrhythmias',
  'Electrophysiology and cardiac devices',
  'Valvular heart disease',
  'Echocardiography principles',
  'Advanced cardiac imaging',
  'Interventional cardiology',
  'Preventive cardiology and dyslipidaemia',
  'Hypertension',
  'Pulmonary hypertension',
  'Adult congenital heart disease',
  'Pericardial diseases and myocarditis',
  'Aortic and peripheral vascular diseases',
  'Cardiovascular disease in pregnancy',
  'Cardio-oncology',
  'Infective endocarditis',
  'Cardiac emergencies and critical care',
  'Cardiovascular pharmacology',
  'Haemodynamics and cardiac catheterisation',
] as const;

export type CardiologyTopic = (typeof CARDIOLOGY_TOPICS)[number];

export type CardiologyModuleId =
  | 'dashboard'
  | 'qbank'
  | 'ecg'
  | 'echo'
  | 'angiography'
  | 'cmr'
  | 'ct'
  | 'imaging'
  | 'haemodynamics'
  | 'cases'
  | 'exam'
  | 'evidence-masterclass'
  | 'guidelines'
  | 'trials'
  | 'calculators'
  | 'tutor'
  | 'flashcards'
  | 'revision'
  | 'weakness'
  | 'curriculum'
  | 'bookmarks'
  | 'evidence-updates'
  | 'admin';

export const CARDIOLOGY_DIFFICULTIES = [
  'Foundation',
  'Advanced',
  'Specialist / Board Examination',
] as const;

export type CardiologyQuestionDifficulty = (typeof CARDIOLOGY_DIFFICULTIES)[number];

export const CARDIOLOGY_DIFFICULTY_WEIGHTS: Record<CardiologyQuestionDifficulty, number> = {
  Foundation: 15,
  Advanced: 50,
  'Specialist / Board Examination': 35,
};

export const CARDIOLOGY_WORKFLOW_STATUSES = [
  'Imported',
  'Technical Validation',
  'Draft',
  'Evidence Verification',
  'Specialist Review',
  'Approved',
  'Published',
  'Returned for Revision',
  'Rejected',
  'Withdrawn',
] as const;

export type CardiologyContentWorkflowStatus = (typeof CARDIOLOGY_WORKFLOW_STATUSES)[number];

export type CardiologyGuidelineBody =
  | 'ESC'
  | 'ACC'
  | 'AHA'
  | 'ACC/AHA'
  | 'EACVI'
  | 'ASE'
  | 'EHRA'
  | 'HRS'
  | 'HFA'
  | 'HFSA'
  | 'EACTS'
  | 'EAS'
  | 'ESH'
  | 'ERS'
  | 'SCAI'
  | 'EAPCI'
  | 'EBC'
  | 'ARC-HBR'
  | 'SCCT'
  | 'SCMR'
  | 'ACR'
  | 'NKF'
  | 'ASNC'
  | 'EANM'
  | 'ISA'
  | 'SNMMI'
  | 'ISHLT'
  | 'WSPH';

export type CardiologyGuidelineFramework =
  | 'ESC'
  | 'ACC/AHA'
  | 'Comparative (ESC vs ACC/AHA)'
  | 'International / General';

export const CARDIOLOGY_QUESTION_TYPES = [
  'Most likely diagnosis',
  'Most appropriate next investigation',
  'Most appropriate immediate management',
  'Most appropriate definitive treatment',
  'Guideline indication',
  'Treatment contraindication',
  'Investigation interpretation',
  'ECG interpretation',
  'Echocardiography interpretation',
  'Coronary angiography interpretation',
  'Cardiac MRI interpretation',
  'Haemodynamic waveform interpretation',
  'Clinical calculation',
  'Landmark trial interpretation',
  'Risk stratification',
  'Prognosis',
  'Complication recognition',
  'ESC versus ACC/AHA recommendation comparison',
] as const;

export type CardiologyQuestionType = (typeof CARDIOLOGY_QUESTION_TYPES)[number];

export const CARDIOLOGY_MEDIA_TYPES = [
  'ecg_waveform',
  'ecg_image',
  'echocardiography_image',
  'echocardiography_video',
  'doppler_waveform',
  'coronary_angiography',
  'cardiac_mri',
  'cardiac_ct',
  'nuclear_imaging',
  'invasive_pressure_tracing',
] as const;

export type CardiologyMediaType = (typeof CARDIOLOGY_MEDIA_TYPES)[number];

export interface CardiologyMediaItem {
  mediaId: string;
  mediaType: CardiologyMediaType;
  sourceUrl: string;
  originalSource: string;
  licence: string;
  attribution: string;
  deIdentificationStatus:
    | 'Verified De-Identified'
    | 'Validated Educational Simulation'
    | 'Pending Verification';
  specialistValidationStatus: 'Pending Specialist Validation' | 'Validated';
  annotationData?: string;
  hideAnnotationsUntilAnswered: boolean;
  caption?: string;
}

export interface CardiologyInvestigationValue {
  parameter: string;
  siValue: string;
  conventionalValue?: string;
  referenceRange?: string;
  flag?: 'High' | 'Low' | 'Critical' | 'Normal';
}

export interface CardiologyQuestionReference {
  id: string;
  title: string;
  organization: string;
  year: string;
  url: string;
  doi?: string;
  recommendationClass?: string;
  levelOfEvidence?: string;
  documentType:
    | 'Clinical Practice Guideline'
    | 'Focused Update'
    | 'Consensus Statement'
    | 'Scientific Statement'
    | 'Position Paper'
    | 'Appropriate Use Criteria'
    | 'Clinical Trial'
    | 'Emerging Research';
  verificationStatus: 'verified' | 'unverified';
  verifiedDate?: string;
}

export interface CardiologyApprovalHistoryEntry {
  action:
    | 'imported'
    | 'technical_validated'
    | 'created'
    | 'edited'
    | 'submitted_evidence'
    | 'submitted_review'
    | 'approved'
    | 'published'
    | 'returned_for_revision'
    | 'rejected'
    | 'flagged'
    | 'unpublished'
    | 'withdrawn';
  fromStatus: CardiologyContentWorkflowStatus;
  toStatus: CardiologyContentWorkflowStatus;
  actorEmail: string;
  actorUid: string;
  timestampIso: string;
  notes?: string;
}

export interface CardiologyQualityIssue {
  severity: 'error' | 'warning';
  code: string;
  message: string;
}

export interface CardiologyQualityReport {
  passed: boolean;
  errorCount: number;
  warningCount: number;
  duplicateScore: number;
  similarQuestionId?: string;
  verifiedReferenceCount: number;
  unverifiedReferenceCount: number;
  issues: CardiologyQualityIssue[];
  checkedAtIso: string;
}

export interface CardiologyQuestion {
  id: string;
  /** Hidden from learners before answer submission so the diagnosis is never leaked */
  title: string;
  clinicalVignette: string;
  patientDemographics: string;
  medicalHistory: string;
  clinicalExamination: string;
  investigations: CardiologyInvestigationValue[];
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  pathophysiology: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  category: CardiologyTopic;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: CardiologyQuestionType;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  guidelineReferences: CardiologyQuestionReference[];
  guidelineComparisonId?: string;
  trialReferenceIds: string[];
  mediaItems: CardiologyMediaItem[];
  dateOfEvidenceVerification: string;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  reviewedBy?: string;
  reviewNotes?: string;
  flaggedForAudit?: boolean;
  isAiGenerated: boolean;
  version: number;
  approvalHistory: CardiologyApprovalHistoryEntry[];
  qualityReport?: CardiologyQualityReport;
  /** Optional Phase 3C ECG, Phase 4D Echo, Phase 5A Angiography, Phase 5B CMR, Phase 5C CT, Phase 5D Haemodynamics, Phase 5E Integrated Case, or Phase 6 Evidence linkage */
  modality?: 'qbank' | 'ecg' | 'echo' | 'angio' | 'cmr' | 'ct' | 'haemodynamics' | 'integrated_case' | 'evidence';
  linkedEcgCaseId?: string;
  opaqueWaveformAssetId?: string;
  waveformAssetRef?: string;
  ecgCaseCode?: string;
  ecgDomain?: 'diagnosis' | 'measurement' | 'management';
  ecgCategory?: string;
  linkedEchoCaseId?: string;
  linkedEchoCaseCode?: string;
  echoDomain?: 'authentic_video_interpretation' | 'constructed_haemodynamic_calculation' | 'guideline_clinical_reasoning';
  echoCurriculumCategory?: string;
  linkedAngioCaseId?: string;
  linkedAngioCaseCode?: string;
  angioDomain?: 'angiographic_anatomy_and_interpretation' | 'coronary_physiology_and_qca' | 'pci_and_revascularisation_reasoning';
  angioCurriculumCategory?: string;
  linkedCmrCaseId?: string;
  linkedCmrCaseCode?: string;
  cmrDomain?: 'imaging_sequence_recognition' | 'constructed_numerical_quantification' | 'guideline_clinical_reasoning';
  cmrCurriculumCategory?: string;
  linkedCtCaseId?: string;
  linkedCtCaseCode?: string;
  ctDomain?: 'ct_imaging_anatomy_recognition' | 'constructed_ct_quantification' | 'guideline_ct_clinical_reasoning';
  ctCurriculumCategory?: string;
  linkedHaemodynamicsCaseId?: string;
  linkedHaemodynamicsCaseCode?: string;
  haemodynamicsDomain?: 'waveform_interpretation' | 'constructed_numerical_calculation' | 'guideline_clinical_reasoning';
  haemodynamicsCurriculumCategory?: string;
  linkedIntegratedCaseId?: string;
  integratedCaseCode?: string;
  integratedStageNumber?: number;
  integratedCurriculumCategory?: string;
  simulatedScenarioDisclosed?: boolean;
  draftCompletenessStatus?: 'complete_draft' | 'incomplete_template';
  specialistMeasurementValidated?: boolean;
  structuredEcgInterpretation?: Record<string, string>;
  measurementChallenge?: Record<string, unknown>;
  /** Phase 7A general cardiology structured metadata */
  learningObjective?: string;
  clinicalReasoning?: string;
  contentChecksum?: string;
  authoringBatchId?: string;
  relatedModuleLinks?: CardiologyModuleId[];
  createdBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

/** Lightweight metadata projection for lazy loading and paginated lists */
export interface CardiologyQuestionIndexItem {
  id: string;
  category: CardiologyTopic;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: CardiologyQuestionType;
  guidelineFramework: CardiologyGuidelineFramework;
  hasGuidelineComparison: boolean;
  hasTrialReferences: boolean;
  hasMedia: boolean;
  estimatedTimeSec: number;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  isAiGenerated: boolean;
  version: number;
  updatedAtIso: string;
  flaggedForAudit?: boolean;
  unverifiedReferenceCount: number;
  modality?: 'qbank' | 'ecg' | 'echo' | 'angio' | 'cmr' | 'ct' | 'haemodynamics' | 'integrated_case' | 'evidence';
  linkedEcgCaseId?: string;
  ecgDomain?: 'diagnosis' | 'measurement' | 'management';
  linkedEchoCaseId?: string;
  echoDomain?: 'authentic_video_interpretation' | 'constructed_haemodynamic_calculation' | 'guideline_clinical_reasoning';
  echoCurriculumCategory?: string;
  linkedAngioCaseId?: string;
  angioDomain?: 'angiographic_anatomy_and_interpretation' | 'coronary_physiology_and_qca' | 'pci_and_revascularisation_reasoning';
  angioCurriculumCategory?: string;
  linkedCmrCaseId?: string;
  cmrDomain?: 'imaging_sequence_recognition' | 'constructed_numerical_quantification' | 'guideline_clinical_reasoning';
  cmrCurriculumCategory?: string;
  linkedCtCaseId?: string;
  ctDomain?: 'ct_imaging_anatomy_recognition' | 'constructed_ct_quantification' | 'guideline_ct_clinical_reasoning';
  ctCurriculumCategory?: string;
  linkedHaemodynamicsCaseId?: string;
  haemodynamicsDomain?: 'waveform_interpretation' | 'constructed_numerical_calculation' | 'guideline_clinical_reasoning';
  haemodynamicsCurriculumCategory?: string;
  linkedIntegratedCaseId?: string;
  integratedCurriculumCategory?: string;
  draftCompletenessStatus?: 'complete_draft' | 'incomplete_template';
}

export type CardiologyGuidelineVersionStatus =
  | 'current'
  | 'partially_superseded'
  | 'fully_superseded'
  | 'withdrawn'
  | 'historical_reference'
  | 'verification_pending'
  | 'source_unavailable';

export type CardiologyStudyDesign =
  | 'RCT (Superiority)'
  | 'RCT (Non-Inferiority)'
  | 'RCT (Factorial / Adaptive)'
  | 'Diagnostic Accuracy Study'
  | 'Prospective Cohort'
  | 'Observational Registry'
  | 'Meta-Analysis'
  | 'Secondary / Substudy Analysis'
  | 'Extended Follow-Up Publication';

export interface CardiologyGuidelineChangeEntry {
  dateIso: string;
  previousStatus: CardiologyGuidelineVersionStatus;
  newStatus: CardiologyGuidelineVersionStatus;
  note: string;
  relatedDocumentId?: string;
}

export interface CardiologyGuidelineRecord {
  id: string;
  title: string;
  organization: string;
  region: 'European' | 'American' | 'Malaysian' | 'Joint International';
  documentType:
    | 'Clinical Practice Guideline'
    | 'Focused Update'
    | 'Consensus Statement'
    | 'Scientific Statement'
    | 'Position Paper'
    | 'Appropriate Use Criteria';
  publicationYear: number;
  publicationDate?: string;
  officialUrl: string;
  officialSocietyUrl?: string;
  doi?: string;
  categories: CardiologyTopic[];
  keyRecommendationSummary: string;
  recommendationClass?: string;
  levelOfEvidence?: string;
  applicablePopulation: string;
  importantExceptions: string;
  superseded: boolean;
  supersededById?: string;
  partiallySuperseded?: boolean;
  supersededSections?: string[];
  focusedUpdateParentId?: string;
  focusedUpdateChildIds?: string[];
  guidelineVersion?: string;
  versionStatus?: CardiologyGuidelineVersionStatus;
  verificationSource?: string;
  relevantRecommendationSections?: string[];
  associatedStudyIds?: string[];
  specialistReviewStatus?: 'Pending Specialist Review' | 'Evidence Verified' | 'Specialist Approved';
  changeHistory?: CardiologyGuidelineChangeEntry[];
  verificationStatus: 'verified' | 'unverified';
  dateLastVerified: string;
}

export interface CardiologyGuidelineComparison {
  id: string;
  topicTitle: string;
  clinicalQuestion?: string;
  categories: CardiologyTopic[];
  escGuidelineId: string;
  escPublicationYear: number;
  escRecommendation: string;
  escClass?: string;
  escLevelOfEvidence?: string;
  accAhaGuidelineId: string;
  accAhaPublicationYear: number;
  accAhaRecommendation: string;
  accAhaClass?: string;
  accAhaLevelOfEvidence?: string;
  applicablePopulation?: string;
  areasOfAgreement?: string;
  clinicalDifferences: string;
  patientSelectionDifferences: string;
  examinationImplications: string;
  noComparableCounterpartNote?: string;
  guidelinesAgree: boolean;
  dateLastVerified: string;
}

export interface CardiologyTrialRecord {
  id: string;
  name: string;
  fullTitle: string;
  publicationYear: number;
  journal: string;
  doi: string;
  officialUrl: string;
  categories: CardiologyTopic[];
  studyDesign?: CardiologyStudyDesign;
  studyPhase?: string;
  sampleSize?: number;
  inclusionCriteria?: string;
  exclusionCriteria?: string;
  studyPopulation: string;
  intervention: string;
  comparator: string;
  primaryOutcome: string;
  secondaryEndpoints?: string;
  followUpDuration?: string;
  mainResults: string;
  effectMeasure?: string;
  confidenceInterval?: string;
  pValue?: string;
  absoluteEventRates?: string;
  safetyOutcomes?: string;
  fundingSource?: string;
  clinicalImplications: string;
  importantLimitations: string;
  relatedGuidelineIds?: string[];
  examinationPearl?: string;
  specialistReviewStatus?: 'Pending Specialist Review' | 'Evidence Verified' | 'Specialist Approved';
  verificationStatus: 'verified' | 'unverified';
  dateLastVerified: string;
}

export interface CardiologyCurriculumDomain {
  id: string;
  number: number;
  topic: CardiologyTopic;
  targetQuestions: number;
  pilotTargetQuestions: number;
  blueprintWeightPct: number;
  escCoreSection: string;
  accAhaBlueprintArea: string;
  summary: string;
  subtopics: string[];
  europeanGuidanceScope: string;
  americanGuidanceScope: string;
  hasVisualMasterclassLink?: CardiologyModuleId;
}

export interface CardiologyNavItem {
  id: CardiologyModuleId;
  order: number;
  label: string;
  shortLabel: string;
  group: 'core' | 'visual' | 'evidence' | 'revision' | 'governance';
  phase: 1 | 2 | 3 | 4 | 5 | 6;
  description: string;
}

export interface CardiologyQuestionAttempt {
  questionId: string;
  topic: CardiologyTopic;
  subcategory?: string;
  difficulty?: CardiologyQuestionDifficulty;
  guidelineFramework?: CardiologyGuidelineFramework;
  hasTrialReferences?: boolean;
  modality: 'qbank' | 'ecg' | 'echo' | 'angiography' | 'imaging' | 'haemodynamics';
  ecgDomain?: 'diagnosis' | 'measurement' | 'management';
  ecgCategory?: string;
  linkedEcgCaseId?: string;
  echoDomain?: 'authentic_video_interpretation' | 'constructed_haemodynamic_calculation' | 'guideline_clinical_reasoning';
  echoCurriculumCategory?: string;
  linkedEchoCaseId?: string;
  measurementErrorDelta?: number;
  confidenceLevel?: 'low' | 'medium' | 'high';
  selectedIndex: number;
  isCorrect: boolean;
  attemptCount: number;
  incorrectCount: number;
  timeSpentSec: number;
  bookmarked: boolean;
  flagged: boolean;
  personalNote?: string;
  questionVersion?: number;
  updatedAtMs: number;
}

export interface CardiologyExamQuestionSnapshot {
  questionId: string;
  version: number;
  category: CardiologyTopic;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: CardiologyQuestionType;
  guidelineFramework: CardiologyGuidelineFramework;
  title: string;
  clinicalVignette: string;
  patientDemographics: string;
  medicalHistory: string;
  clinicalExamination: string;
  investigations: CardiologyInvestigationValue[];
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  pathophysiology: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineReferences: CardiologyQuestionReference[];
  guidelineComparisonId?: string;
  trialReferenceIds: string[];
  mediaItems: CardiologyMediaItem[];
  dateOfEvidenceVerification: string;
}

export interface CardiologyActiveExamSession {
  id: string;
  title: string;
  mode: 'tutor' | 'exam';
  questionSnapshots: CardiologyExamQuestionSnapshot[];
  currentIndex: number;
  answers: Record<string, number>;
  submittedIds: string[];
  flaggedIds: string[];
  timeSpentByQuestionSec: Record<string, number>;
  remainingSeconds: number | null;
  totalDurationSec: number;
  startedAtMs: number;
  updatedAtMs: number;
  completed: boolean;
}

export interface CardiologyMockExamRecord {
  id: string;
  title: string;
  mode:
    | 'quick_10'
    | 'topic_25'
    | 'standard_50'
    | 'extended_100'
    | 'eecc_full'
    | 'ecg_only'
    | 'echo_only'
    | 'mixed_visual'
    | 'trials'
    | 'guideline_comparison'
    | 'custom_exam';
  score: number;
  totalQuestions: number;
  percentage: number;
  durationSec: number;
  questionVersions?: Record<string, number>;
  topicStats?: Record<string, { attempted: number; correct: number }>;
  createdAtMs: number;
}

export interface CardiologyFlashcardItem {
  id: string;
  topic: CardiologyTopic;
  subtopic?: string;
  front: string;
  answer: string;
  guidelineAnchor?: string;
  sourceQuestionId?: string;
  createdAtMs: number;
}

export interface CardiologyQuestionReport {
  id: string;
  questionId: string;
  questionVersion: number;
  reason:
    | 'Clinical inaccuracy'
    | 'Outdated guideline'
    | 'Ambiguous options'
    | 'Units / calculation error'
    | 'Typographical / formatting';
  details: string;
  reportedByUid: string;
  reportedByEmail: string;
  createdAtIso: string;
  status: 'open' | 'reviewed' | 'resolved';
}

export interface CardiologyStudyPreferences {
  targetExamName:
    | 'EECC (European Exam in Core Cardiology)'
    | 'ABIM Cardiovascular Disease Board'
    | 'Cardiology CME / Fellowship Review';
  targetExamDate: string;
  dailyQuestionTarget: number;
  dailyVisualCaseTarget: number;
  preferredGuidelineLens: 'Both ESC & ACC/AHA' | 'ESC Primary' | 'ACC/AHA Primary';
}

export type CardiologyPracticeBankKey =
  | 'general'
  | 'ecg'
  | 'echo'
  | 'angio'
  | 'cmr'
  | 'ct'
  | 'haemodynamics'
  | 'integratedCases'
  | 'evidence';

export interface BetaPracticeResumeRecord {
  sessionId: string;
  title: string;
  mode: 'tutor' | 'timed_exam';
  totalQuestions: number;
  answeredCount: number;
  currentIdx: number;
  sessionChannel: 'auth' | 'guest';
  fullBankPractice?: boolean;
  /** Sanitized UnifiedExamSessionPayload (never contains unsubmitted answer keys) */
  payload: unknown;
  updatedAtMs: number;
}

export interface CardiologyQBankFilterLaunch {
  bank?: CardiologyPracticeBankKey;
  topic?: CardiologyTopic | 'ALL';
  topics?: CardiologyTopic[];
  difficulty?: CardiologyQuestionDifficulty | 'ALL';
  status?: 'all' | 'unanswered' | 'incorrect' | 'correct' | 'bookmarked' | 'flagged';
  guidelineOrg?: 'ALL' | 'ESC' | 'ACC/AHA' | 'Comparative';
  trialOnly?: boolean;
  imageOnly?: boolean;
  questionType?: CardiologyQuestionType | 'ALL';
  mode?: 'tutor' | 'exam';
  sessionSize?: number;
  autoStartQuickPractice?: boolean;
  autoStartFullBank?: boolean;
  resumeBetaSession?: boolean;
  practiceTab?: 'quick' | 'timed' | 'custom';
}

export interface CardiologyDailyActivityPoint {
  dateKey: string;
  label: string;
  questionsAnswered: number;
  visualCasesCompleted: number;
}

export interface CardiologyBatchGenerationRequest {
  category: CardiologyTopic;
  subcategory?: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: CardiologyQuestionType;
  count: number; // default 5, max 10
  guidelineFramework: CardiologyGuidelineFramework;
  specificGuidelineId?: string;
  specificTrialId?: string;
  clinicalScenario?: string;
  learningObjective?: string;
}

export interface CardiologyPilotBatchCheckpoint {
  id: string;
  status: 'idle' | 'running' | 'paused' | 'completed' | 'quota_paused' | 'error';
  targetTotal: number;
  generatedCount: number;
  verifiedRefCount: number;
  unverifiedRefCount: number;
  completedByCategory: Partial<Record<CardiologyTopic, number>>;
  failedBatches: {
    category: CardiologyTopic;
    error: string;
    timestampIso: string;
  }[];
  lastError?: string;
  updatedAtIso: string;
}
