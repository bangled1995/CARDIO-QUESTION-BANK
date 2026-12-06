import type {
  CardiologyApprovalHistoryEntry,
  CardiologyContentWorkflowStatus,
  CardiologyQuestionDifficulty,
  CardiologyQuestionReference,
  CardiologyTopic,
} from './cardiology.ts';

export const STANDARD_ECG_LEADS = [
  'I',
  'II',
  'III',
  'aVR',
  'aVL',
  'aVF',
  'V1',
  'V2',
  'V3',
  'V4',
  'V5',
  'V6',
] as const;

export type EcgLeadName = (typeof STANDARD_ECG_LEADS)[number];

export type EcgLeadConfiguration = '12-lead' | 'limited-lead';

export type EcgLayoutMode = '3x4' | '6x2' | '12x1' | 'single';

export type EcgPaperSpeed = 25 | 50; // mm/s

export type EcgGainSetting = 5 | 10 | 20; // mm/mV

export type EcgVoltageUnits = 'mV' | 'uV';

export const ECG_PILOT_CATEGORIES = [
  'Normal ECG',
  'Atrial fibrillation / atrial flutter',
  'Other supraventricular tachycardia',
  'Ventricular ectopy or ventricular rhythm abnormality',
  'AV conduction abnormality',
  'Bundle branch block or intraventricular conduction delay',
  'Myocardial infarction / ischaemic abnormality',
  'Ventricular hypertrophy or structural abnormality',
  'Other / Uncategorised',
] as const;

export type EcgPilotCategory = (typeof ECG_PILOT_CATEGORIES)[number];

export type EcgCaliperMeasurementType =
  | 'rr_interval'
  | 'pr_interval'
  | 'qrs_duration'
  | 'qt_interval'
  | 'st_deviation'
  | 'p_wave_amplitude'
  | 'r_wave_amplitude'
  | 's_wave_depth'
  | 'peak_to_peak_voltage';

export const ECG_CALIPER_MEASUREMENT_LABELS: Record<EcgCaliperMeasurementType, string> = {
  rr_interval: 'RR interval (HR)',
  pr_interval: 'PR interval',
  qrs_duration: 'QRS duration',
  qt_interval: 'QT interval',
  st_deviation: 'ST-segment deviation',
  p_wave_amplitude: 'P-wave amplitude',
  r_wave_amplitude: 'R-wave amplitude',
  s_wave_depth: 'S-wave depth',
  peak_to_peak_voltage: 'Peak-to-peak voltage',
};

export const ECG_SIMULATED_SCENARIO_DISCLOSURE =
  'Educational clinical scenario constructed around an authentic, de-identified ECG recording. The accompanying clinical history is simulated and does not represent the original patient’s medical history.' as const;

export type EcgQuestionDomain = 'diagnosis' | 'measurement' | 'management';

export const ECG_QUESTION_DOMAIN_LABELS: Record<EcgQuestionDomain, string> = {
  diagnosis: 'Domain A — ECG Diagnosis & Pattern Interpretation',
  measurement: 'Domain B — ECG Measurements & Structured Interpretation',
  management: 'Domain C — Clinical Management & Guidelines',
};

export type EcgDraftCompletenessStatus = 'complete_draft' | 'incomplete_template';

export type EcgMeasurementParameterType =
  | 'rr_interval'
  | 'heart_rate'
  | 'pr_interval'
  | 'qrs_duration'
  | 'qt_interval'
  | 'qtc_interval'
  | 'st_deviation'
  | 'wave_amplitude'
  | 'frontal_qrs_axis';

export type EcgAnnotationCategory =
  | 'p_wave'
  | 'flutter_wave'
  | 'qrs'
  | 'pvc'
  | 'av_dissociation'
  | 'st_segment'
  | 'st_elevation'
  | 'st_depression'
  | 'reciprocal_change'
  | 'pathological_q_wave'
  | 't_wave'
  | 'pr_interval'
  | 'qrs_duration'
  | 'qt_interval'
  | 'bbb_morphology'
  | 'fascicular_block'
  | 'voltage_measurement'
  | 'rhythm_abnormality'
  | 'ischaemic_change'
  | 'conduction_abnormality'
  | 'diagnostic_label';

export const ECG_ANNOTATION_CATEGORY_LABELS: Record<EcgAnnotationCategory, string> = {
  p_wave: 'P-wave marker',
  flutter_wave: 'Flutter wave marker',
  qrs: 'QRS complex marker',
  pvc: 'Premature ventricular complex (PVC)',
  av_dissociation: 'AV dissociation marker',
  st_segment: 'ST-segment marker',
  st_elevation: 'ST-segment elevation',
  st_depression: 'ST-segment depression',
  reciprocal_change: 'Reciprocal ST-T change',
  pathological_q_wave: 'Pathological Q wave',
  t_wave: 'T-wave marker',
  pr_interval: 'PR interval marker',
  qrs_duration: 'QRS duration marker',
  qt_interval: 'QT interval marker',
  bbb_morphology: 'Bundle branch block morphology',
  fascicular_block: 'Fascicular block pattern',
  voltage_measurement: 'Voltage amplitude measurement',
  rhythm_abnormality: 'Rhythm abnormality',
  ischaemic_change: 'Ischaemic change',
  conduction_abnormality: 'Conduction abnormality',
  diagnostic_label: 'Diagnostic teaching label',
};

export interface EcgAnnotation {
  id: string;
  category: EcgAnnotationCategory;
  lead: EcgLeadName | 'ALL';
  startTimeSec: number;
  endTimeSec?: number;
  voltageMv?: number;
  label: string;
  teachingNote?: string;
  /** Answer-revealing annotations are ALWAYS hidden in learner mode until answer submission */
  revealsAnswer: boolean;
}

export interface EcgMeasurementAnnotation {
  id: string;
  measurementType: EcgCaliperMeasurementType;
  lead: EcgLeadName;
  startTimeSec: number;
  endTimeSec: number;
  expectedValueMs?: number;
  expectedValueMv?: number;
  toleranceMs?: number;
  toleranceMv?: number;
  label: string;
  revealsAnswer: boolean;
  specialistValidated?: boolean;
}

export interface EcgMeasurementChallengeSpec {
  parameter: EcgMeasurementParameterType;
  unit: 'ms' | 'bpm' | 'mV' | 'deg';
  targetLead: EcgLeadName | 'II' | 'I+aVF';
  /** Must remain null until a cardiology specialist measures and validates the exact value on this recording */
  referenceValue: number | null;
  toleranceAbs: number;
  specialistReferenceValidated: boolean;
  validatedBy?: string;
  validatedAtIso?: string;
  instruction: string;
  clinicalInterpretationGuidance: string;
}

export interface EcgMeasurementEvaluationResult {
  gradable: boolean;
  passed: boolean | null;
  parameter: EcgMeasurementParameterType;
  unit: 'ms' | 'bpm' | 'mV' | 'deg';
  learnerValue: number;
  referenceValue: number | null;
  toleranceAbs: number;
  signedDelta: number | null;
  absDelta: number | null;
  gridEquivalentNote: string;
  explanation: string;
}

export interface EcgSignalQualityMetadata {
  status: 'clean' | 'warnings' | 'failed';
  missingSampleCount: number;
  flatlineLeads: string[];
  clippedLeads: string[];
  artefactWarnings: string[];
  baselineDriftIndicator: boolean;
  highFrequencyNoiseIndicator: boolean;
  technicalNotice: string;
}

export interface EcgWaveformPayload {
  id: string;
  /** Safe learner-facing recording code that NEVER reveals the diagnosis */
  recordingCode: string;
  samplingFrequencyHz: number;
  durationSec: number;
  voltageUnits: EcgVoltageUnits;
  /** True when all leads share the same time origin (t=0); viewer still marks sequential 3x4 segments explicitly */
  simultaneousAcquisition: boolean;
  leadNames: EcgLeadName[];
  /** Optional map of standard lead name -> original source channel label (e.g. II -> MLII) */
  originalLeadLabels?: Partial<Record<EcgLeadName, string>>;
  /** Numerical samples per lead in declared voltageUnits (never fabricates missing leads) */
  leads: Partial<Record<EcgLeadName, number[]>>;
  schemaVersion?: string;
  datasetId?: string;
  signalQuality?: EcgSignalQualityMetadata;
  isSimulatedTestFixture?: boolean;
  fixtureNotice?: string;
}

/**
 * Standard Versioned Opaque Waveform Asset Format (Phase 3B Section 6).
 * Stored in private server asset storage and delivered via access-controlled API.
 * CRITICAL: Contains ZERO originalRecordId, ZERO SCP diagnostic codes, ZERO titles, and ZERO clinical answers.
 */
export interface EcgWaveformAssetV1 {
  schemaVersion: '1.0';
  assetId: string;
  recordingCode: string;
  datasetId: string;
  datasetVersion: string;
  samplingFrequencyHz: number;
  durationSec: number;
  voltageUnits: 'mV';
  simultaneousAcquisition: boolean;
  leadConfiguration: EcgLeadConfiguration;
  leadNames: EcgLeadName[];
  originalLeadLabels?: Partial<Record<EcgLeadName, string>>;
  leads: Partial<Record<EcgLeadName, number[]>>;
  signalQuality: EcgSignalQualityMetadata;
  importedAtIso: string;
  convertedChecksumSha256: string;
}

export interface EcgDatasetRegistryEntry {
  datasetId: string;
  officialName: string;
  version: string;
  sourceUrl: string;
  publicationReference: string;
  doi: string;
  licenceName: string;
  licenceUrl: string;
  attributionText: string;
  redistributionEligibility:
    | 'Permitted with Attribution'
    | 'Restricted / Credentialed'
    | 'Verification Required';
  commercialUsePermitted: boolean;
  accessRequirements: string;
  deIdentificationStatus: string;
  availableLeadConfigurations: string[];
  samplingFrequenciesHz: number[];
  recordingDurationsSec: string;
  supportedImportFormats: string[];
  pilotPriority: 'Primary' | 'Secondary';
  dateVerified: string;
  verificationStatus: 'Verified' | 'Pending Verification';
  notes: string;
}

export interface EcgWaveformQcIssue {
  severity: 'error' | 'warning';
  code: string;
  message: string;
  lead?: string;
}

export interface EcgWaveformQcReport {
  passed: boolean;
  errorCount: number;
  warningCount: number;
  duplicateDetected: boolean;
  duplicateOfAssetId?: string;
  checksumVerified: boolean;
  calibrationVerified: boolean;
  leadCount: number;
  expectedSamplesPerLead: number;
  durationSec: number;
  samplingFrequencyHz: number;
  issues: EcgWaveformQcIssue[];
  signalQuality: EcgSignalQualityMetadata;
  checkedAtIso: string;
  disclaimer: 'Technical signal quality check only — does not constitute specialist diagnostic validation.';
}

export interface EcgProtectedClinicalLabels {
  originalDiagnosticCodes: Record<string, number>;
  originalDiagnosticStatements: string[];
  diagnosticSuperclasses: string[];
  diagnosticConfidenceSummary: string;
  rhythmAnnotations: string[];
  recordingQualityNotes: string[];
  validatedByHuman: boolean;
  /** Only de-identified metadata directly present in source dataset CSV (never fabricated clinical history) */
  sourceDemographics: {
    ageYears?: number | null;
    sex?: 'Male' | 'Female' | 'Unknown';
    recordingDevice?: string;
    recordingSite?: number | null;
    heartAxis?: string | null;
  };
}

/**
 * Admin-only Protected ECG Case Catalog Record (Phase 3B Sections 9, 11, 12).
 * Keeps original dataset labels, record IDs, and diagnostic codes strictly separated
 * from learner-facing waveform assets and unpublished browser endpoints.
 */
export interface EcgAdminCatalogRecord {
  caseId: string;
  /** Safe opaque learner code (e.g. ECG-2026-001) — never leaks diagnosis */
  caseCode: string;
  opaqueAssetId: string;
  waveformAssetRef: string;
  datasetId: string;
  datasetName: string;
  datasetVersion: string;
  /** Protected provenance — visible to authorized specialists/admins only */
  originalRecordId: string;
  sourceFiles: string[];
  sourceChecksumSha256: string;
  convertedChecksumSha256: string;
  waveformFingerprint: string;
  samplingFrequencyHz: number;
  durationSec: number;
  voltageUnits: 'mV';
  simultaneousAcquisition: boolean;
  leadConfiguration: EcgLeadConfiguration;
  leadNames: EcgLeadName[];
  originalLeadLabels?: Partial<Record<EcgLeadName, string>>;
  compressedAssetBytes: number;
  uncompressedAssetBytes: number;
  pilotCategory: EcgPilotCategory;
  category: CardiologyTopic;
  rhythmTag: string;
  difficulty: CardiologyQuestionDifficulty;
  linkedQuestionId?: string;
  linkedQuestionIds?: string[];
  /** Explicit persistence distinction: immutable repo pilot assets vs ephemeral runtime disk uploads */
  storagePersistence?: 'repository_immutable' | 'ephemeral_runtime_disk';
  protectedClinicalLabels: EcgProtectedClinicalLabels;
  qcReport: EcgWaveformQcReport;
  provenance: {
    originalSource: string;
    doi: string;
    licence: string;
    licenceUrl: string;
    attribution: string;
    deIdentificationStatus: 'Verified De-Identified' | 'Pending Verification';
    specialistValidationStatus: 'Pending Specialist Validation' | 'Validated';
  };
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  reviewedBy?: string;
  reviewNotes?: string;
  version: number;
  approvalHistory: CardiologyApprovalHistoryEntry[];
  importedBy: string;
  importedAtIso: string;
  updatedAtIso: string;
}

/**
 * Sanitized Learner-Facing ECG Case Projection (Phase 3B Sections 10 & 14).
 * Contains ZERO originalRecordId, ZERO SCP codes, ZERO diagnostic titles prior to answer submission.
 */
export interface EcgLearnerCaseSummary {
  caseId: string;
  caseCode: string;
  opaqueAssetId: string;
  waveformAssetRef: string;
  datasetId: string;
  datasetName: string;
  datasetVersion: string;
  category: CardiologyTopic;
  rhythmFilterTag: string;
  difficulty: CardiologyQuestionDifficulty;
  leadConfiguration: EcgLeadConfiguration;
  leadNames: EcgLeadName[];
  samplingFrequencyHz: number;
  durationSec: number;
  voltageUnits: 'mV';
  linkedQuestionId?: string;
  provenance: {
    originalSource: string;
    doi: string;
    licence: string;
    licenceUrl: string;
    attribution: string;
    deIdentificationStatus: 'Verified De-Identified' | 'Pending Verification';
    specialistValidationStatus: 'Pending Specialist Validation' | 'Validated';
  };
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  isAdminPreviewOnly?: boolean;
}

export interface EcgImportHistoryEntry {
  importId: string;
  timestampIso: string;
  actorEmail: string;
  actorUid: string;
  datasetId: string;
  sourceType: 'physionet_ptbxl_pilot' | 'admin_file_upload' | 'admin_physionet_fetch' | 'json_upload';
  requestedCount: number;
  importedCount: number;
  rejectedCount: number;
  duplicateCount: number;
  importedCaseIds: string[];
  errors: string[];
  notes?: string;
}

export interface StructuredEcgInterpretation {
  recordingQuality: string;
  heartRate: string;
  rhythm: string;
  cardiacAxis: string;
  pWaveMorphology: string;
  prInterval: string;
  qrsDuration: string;
  qrsMorphology: string;
  rWaveProgression: string;
  /** Optional split QT field (Section 9) alongside combined qtAndQtc */
  qtInterval?: string;
  qtAndQtc: string;
  stSegmentAbnormalities: string;
  tWaveAbnormalities: string;
  finalInterpretation: string;
  /** Optional differential diagnosis summary (Section 9) */
  differentialDiagnoses?: string;
  clinicalSignificance: string;
  nextManagementStep: string;
}

export const EMPTY_STRUCTURED_ECG_INTERPRETATION: StructuredEcgInterpretation = {
  recordingQuality: '',
  heartRate: '',
  rhythm: '',
  cardiacAxis: '',
  pWaveMorphology: '',
  prInterval: '',
  qrsDuration: '',
  qrsMorphology: '',
  rWaveProgression: '',
  qtInterval: '',
  qtAndQtc: '',
  stSegmentAbnormalities: '',
  tWaveAbnormalities: '',
  finalInterpretation: '',
  differentialDiagnoses: '',
  clinicalSignificance: '',
  nextManagementStep: '',
};

export interface EcgBestOfFiveQuestion {
  prompt: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  correctExplanation: string;
  optionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
}

/**
 * Extended ECG Case Schema (stored in existing `cardio_ecg_cases` collection).
 * Large numerical waveform arrays are referenced externally via `waveformAssetRef`
 * rather than embedded inside Firestore documents.
 */
export interface CardiologyEcgCaseRecord {
  id: string;
  linkedQuestionId?: string;
  /** Administrative title — hidden from learners prior to submission so diagnosis is never leaked */
  title: string;
  /** Safe non-diagnostic case code displayed to learners before submission */
  caseCode: string;
  opaqueAssetId?: string;
  category: CardiologyTopic;
  rhythmCategory?: string;
  difficulty: CardiologyQuestionDifficulty;
  clinicalVignette: string;
  recordingSource: string;
  datasetName: string;
  datasetVersion: string;
  originalRecordId: string;
  sourceChecksumSha256?: string;
  convertedChecksumSha256?: string;
  samplingFrequencyHz: number;
  recordingDurationSec: number;
  leadConfiguration?: EcgLeadConfiguration;
  leadNames: EcgLeadName[];
  voltageUnits: EcgVoltageUnits;
  /** External URL or local API path for lazy waveform JSON loading (never oversized inline Firestore arrays) */
  waveformAssetRef?: string;
  /** Optional validated fallback image reference */
  imageFallbackRef?: string;
  signalQuality?: EcgSignalQualityMetadata;
  provenance: {
    originalSource: string;
    licence: string;
    attribution: string;
    deIdentificationStatus:
      | 'Verified De-Identified'
      | 'Validated Educational Simulation'
      | 'Pending Verification';
    specialistValidationStatus: 'Pending Specialist Validation' | 'Validated';
  };
  diagnosticAnnotations: EcgAnnotation[];
  measurementAnnotations: EcgMeasurementAnnotation[];
  correctInterpretation: StructuredEcgInterpretation;
  differentialDiagnoses: string[];
  bestOfFiveQuestion?: EcgBestOfFiveQuestion;
  guidelineReferences: CardiologyQuestionReference[];
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  reviewedBy?: string;
  reviewNotes?: string;
  version: number;
  approvalHistory: CardiologyApprovalHistoryEntry[];
  createdBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface EcgViewerPreferences {
  layout: EcgLayoutMode;
  paperSpeed: EcgPaperSpeed;
  gain: EcgGainSetting;
  rhythmLead: EcgLeadName;
  singleLead: EcgLeadName;
  showGrid: boolean;
  showCalibrationPulse: boolean;
  showLeadLabels: boolean;
}

export const DEFAULT_ECG_VIEWER_PREFERENCES: EcgViewerPreferences = {
  layout: '3x4',
  paperSpeed: 25,
  gain: 10,
  rhythmLead: 'II',
  singleLead: 'II',
  showGrid: true,
  showCalibrationPulse: true,
  showLeadLabels: true,
};

export interface EcgCaliperPoint {
  lead: EcgLeadName;
  panelKey: string;
  timeSec: number;
  voltageMv: number;
}

export interface EcgCaliperResult {
  measurementType: EcgCaliperMeasurementType;
  lead: EcgLeadName;
  startTimeSec: number;
  endTimeSec: number;
  startVoltageMv: number;
  endVoltageMv: number;
  deltaTimeMs: number;
  signedVoltageMv: number;
  absVoltageMv: number;
  horizontalSmallSquares: number;
  horizontalLargeSquares: number;
  verticalSmallSquares: number;
  verticalLargeSquares: number;
  calculatedHeartRateBpm: number | null;
}

export interface EcgSimulatedTestFixture {
  id: string;
  label: string;
  purpose: string;
  mandatoryDisclaimer: 'SIMULATED WAVEFORM — FOR SOFTWARE TESTING ONLY — NOT A VALIDATED CLINICAL ECG.';
  waveform: EcgWaveformPayload;
  knownGroundTruth: {
    samplingFrequencyHz: number;
    durationSec: number;
    rrIntervalMs: number;
    heartRateBpm: number;
    prIntervalMs: number;
    qrsDurationMs: number;
    qtIntervalMs: number;
    qtcBazettMs: number;
    qtcFridericiaMs: number;
    qtcFraminghamMs: number;
    qtcHodgesMs: number;
    leadINetMv: number;
    leadAVFNetMv: number;
    frontalQrsAxisDeg: number;
    leadIIRWaveMv: number;
    v2StElevationMv: number;
  };
  sampleAnnotations: EcgAnnotation[];
  measurementTargets: EcgMeasurementAnnotation[];
}

/**
 * Specialist-level ECG Interpretation Question Record (Phase 3C).
 * Links to an authentic Phase 3B recording via `linkedEcgCaseId` + `opaqueWaveformAssetId`
 * without ever duplicating waveform arrays. Stored durably in `cardio_questions`.
 */
export interface CardiologyEcgQuestionRecord {
  id: string;
  modality: 'ecg';
  linkedEcgCaseId: string;
  opaqueWaveformAssetId: string;
  waveformAssetRef: string;
  ecgCaseCode: string;
  ecgDomain: EcgQuestionDomain;
  ecgCategory: EcgPilotCategory;
  /** Administrative diagnostic title — strictly stripped before learner submission */
  title: string;
  clinicalVignette: string;
  simulatedScenarioDisclosed: boolean;
  patientDemographics: string;
  medicalHistory: string;
  clinicalExamination: string;
  investigations: {
    parameter: string;
    siValue: string;
    conventionalValue?: string;
    referenceRange?: string;
    flag?: 'High' | 'Low' | 'Critical' | 'Normal';
  }[];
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
  questionType:
    | 'ECG interpretation'
    | 'Most likely diagnosis'
    | 'Most appropriate immediate management'
    | 'Most appropriate definitive treatment'
    | 'Most appropriate next investigation'
    | 'Guideline indication'
    | 'Treatment contraindication'
    | 'Risk stratification'
    | 'ESC versus ACC/AHA recommendation comparison'
    | 'Clinical calculation';
  guidelineFramework: 'ESC' | 'ACC/AHA' | 'Comparative (ESC vs ACC/AHA)' | 'International / General';
  estimatedTimeSec: number;
  guidelineReferences: CardiologyQuestionReference[];
  guidelineComparisonId?: string;
  trialReferenceIds: string[];
  structuredEcgInterpretation: StructuredEcgInterpretation;
  measurementChallenge?: EcgMeasurementChallengeSpec;
  draftCompletenessStatus: EcgDraftCompletenessStatus;
  specialistMeasurementValidated: boolean;
  dateOfEvidenceVerification: string;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  reviewedBy?: string;
  reviewNotes?: string;
  isAiGenerated: boolean;
  version: number;
  approvalHistory: CardiologyApprovalHistoryEntry[];
  createdBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

/**
 * Strictly sanitized Pre-Submission Learner ECG Question (Phase 3C Sections 13 & 18).
 * Guarantees ZERO answer key, ZERO explanations, ZERO diagnostic title/subcategory spoilers,
 * ZERO originalRecordId/SCP codes, and ZERO answer-revealing annotations.
 */
export interface SanitizedPreSubmissionEcgQuestion {
  id: string;
  linkedEcgCaseId: string;
  opaqueWaveformAssetId: string;
  waveformAssetRef: string;
  ecgCaseCode: string;
  ecgDomain: EcgQuestionDomain;
  clinicalVignette: string;
  simulatedScenarioDisclosure: typeof ECG_SIMULATED_SCENARIO_DISCLOSURE;
  patientDemographics: string;
  medicalHistory: string;
  clinicalExamination: string;
  investigations: CardiologyEcgQuestionRecord['investigations'];
  options: [string, string, string, string, string];
  difficulty: CardiologyQuestionDifficulty;
  estimatedTimeSec: number;
  measurementChallengePrompt?: {
    parameter: EcgMeasurementParameterType;
    unit: 'ms' | 'bpm' | 'mV' | 'deg';
    targetLead: EcgLeadName | 'II' | 'I+aVF';
    instruction: string;
    specialistReferenceValidated: boolean;
  };
  nonSpoilerAnnotations: EcgAnnotation[];
  version: number;
  /** Non-diagnostic curriculum metadata safe for filtering (guideline lens) */
  guidelineFramework?: 'ESC' | 'ACC/AHA' | 'Comparative (ESC vs ACC/AHA)' | 'International / General';
}

/**
 * Strictly Answer-Free Published Learner Projection stored in `cardio_ecg_learner_questions/{questionId}`.
 * Allows learners to configure and take examinations without EVER downloading `correctIndex`,
 * explanations, or spoiler annotations prior to submission.
 */
export interface CardiologyEcgLearnerQuestionDoc extends SanitizedPreSubmissionEcgQuestion {
  category: CardiologyTopic;
  ecgCategory: EcgPilotCategory;
  guidelineFramework: 'ESC' | 'ACC/AHA' | 'Comparative (ESC vs ACC/AHA)' | 'International / General';
  draftCompletenessStatus: EcgDraftCompletenessStatus;
  specialistMeasurementValidated: boolean;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  updatedAtIso: string;
}

export type EcgExamModeId =
  | 'quick_5'
  | 'standard_10'
  | 'mock_20'
  | 'extended_30'
  | 'comprehensive_50'
  | 'rhythm_challenge'
  | 'ischaemia_challenge'
  | 'conduction_challenge'
  | 'measurement_challenge'
  | 'management_challenge'
  | 'structured_viva'
  | 'adaptive_revision'
  | 'daily_challenge'
  | 'custom_exam';

export type EcgExamQuestionStatusFilter = 'all' | 'incorrect' | 'unanswered' | 'bookmarked';

export type EcgExamGuidelineFilter = 'ALL' | 'ESC' | 'ACC/AHA' | 'Mixed';

export interface EcgExamModeDefinition {
  id: EcgExamModeId;
  label: string;
  shortLabel: string;
  description: string;
  targetQuestionCount: number;
  defaultDurationMinutes: number | null;
  defaultTimed: boolean;
  defaultDeliveryMode: 'exam' | 'tutor';
  categoryPreset?: EcgPilotCategory[];
  domainPreset?: EcgQuestionDomain[];
  requiresSpecialistMeasurement?: boolean;
  kind: 'standard_exam' | 'focused_challenge' | 'viva' | 'adaptive' | 'daily' | 'custom';
}

export interface EcgExamConfiguration {
  modeId: EcgExamModeId;
  title: string;
  questionCount: number;
  selectedCategories: EcgPilotCategory[];
  difficulties: CardiologyQuestionDifficulty[];
  domains: EcgQuestionDomain[];
  statusFilter: EcgExamQuestionStatusFilter;
  guidelineFramework: EcgExamGuidelineFilter;
  timed: boolean;
  durationMinutes: number;
  deliveryMode: 'exam' | 'tutor';
  allowRepeatAssetInTeachingMode: boolean;
  randomizeQuestionOrder: boolean;
  randomizeOptionOrder: boolean;
  includeStructuredInterpretationForm: boolean;
}

export interface EcgExamSessionQuestionItem {
  questionId: string;
  linkedEcgCaseId: string;
  opaqueWaveformAssetId: string;
  waveformAssetRef: string;
  ecgCaseCode: string;
  ecgDomain: EcgQuestionDomain;
  difficulty: CardiologyQuestionDifficulty;
  version: number;
  /** Permutation array: optionOrder[displayedIndex] = canonicalIndex (0..4) */
  optionOrder: [number, number, number, number, number];
  /** Sanitized question with options ALREADY ordered according to optionOrder */
  sanitized: SanitizedPreSubmissionEcgQuestion;
  withdrawn?: boolean;
}

export interface EcgExamGradedItemResult {
  questionId: string;
  linkedEcgCaseId: string;
  ecgCaseCode: string;
  ecgDomain: EcgQuestionDomain;
  ecgCategory: EcgPilotCategory;
  difficulty: CardiologyQuestionDifficulty;
  guidelineFramework: 'ESC' | 'ACC/AHA' | 'Comparative (ESC vs ACC/AHA)' | 'International / General';
  status: 'correct' | 'incorrect' | 'unanswered' | 'withdrawn' | 'unvalidated_measurement';
  selectedDisplayIndex: number | null;
  selectedCanonicalIndex: number | null;
  correctCanonicalIndex: number;
  correctDisplayIndex: number;
  optionOrder: [number, number, number, number, number];
  timeSpentSec: number;
  title: string;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  pathophysiology: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  structuredEcgInterpretation: StructuredEcgInterpretation;
  guidelineReferences: CardiologyQuestionReference[];
  guidelineComparisonId?: string;
  trialReferenceIds: string[];
  measurementEvaluation?: EcgMeasurementEvaluationResult | null;
}

export interface EcgExamCategoryBreakdown {
  label: string;
  attempted: number;
  correct: number;
  accuracyPct: number | null;
}

export interface EcgExamResultSummary {
  sessionId: string;
  modeId: EcgExamModeId;
  title: string;
  totalQuestions: number;
  scoredQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  withdrawnCount: number;
  unvalidatedMeasurementCount: number;
  percentageScore: number | null;
  totalTimeSec: number;
  averageTimePerQuestionSec: number;
  byCategory: EcgExamCategoryBreakdown[];
  byDifficulty: EcgExamCategoryBreakdown[];
  byDomain: EcgExamCategoryBreakdown[];
  frequentlyMissedFindings: { label: string; missedCount: number; totalCount: number }[];
  itemResults: EcgExamGradedItemResult[];
  completedAtIso: string;
  disclaimer: 'Educational practice examination result only — does not represent an official EECC or board pass/fail determination.';
}

export interface EcgExamSessionRecord {
  sessionId: string;
  userId: string;
  modeId: EcgExamModeId;
  title: string;
  deliveryMode: 'exam' | 'tutor';
  timed: boolean;
  totalDurationSec: number;
  startedAtMs: number;
  /** Persisted deadline timestamp (null if untimed) — immune to page refresh */
  deadlineMs: number | null;
  submittedAtMs?: number | null;
  status: 'in_progress' | 'submitted' | 'expired';
  currentIndex: number;
  questionIds: string[];
  questionVersions: Record<string, number>;
  /** Server/session-held option order per questionId */
  optionOrders: Record<string, [number, number, number, number, number]>;
  /** Displayed option index chosen by learner per questionId */
  selectedDisplayAnswers: Record<string, number>;
  /** Optional numerical caliper measurement submitted per questionId */
  measurementInputs: Record<string, number>;
  /** Optional confidence level selected by learner per questionId */
  confidenceByQuestion: Record<string, 'low' | 'medium' | 'high'>;
  /** Tutor-mode revealed questionIds (NEVER populated during active exam mode) */
  revealedQuestionIds: string[];
  flaggedIds: string[];
  withdrawnQuestionIds: string[];
  timeSpentByQuestionSec: Record<string, number>;
  isAdminPreview?: boolean;
  /** Snapshot of sanitized items for instant resume without leaking answers */
  questionItems?: EcgExamSessionQuestionItem[];
  resultSummary?: EcgExamResultSummary | null;
  updatedAtMs: number;
}

export interface EcgVivaCriterionScore {
  field: keyof StructuredEcgInterpretation;
  label: string;
  gradingType: 'deterministic_numeric' | 'self_assessment_rubric';
  learnerResponse: string;
  specialistReference: string;
  deterministicPassed?: boolean | null;
  selfAssessmentRating?: 'accurate' | 'partial' | 'missed' | null;
  note?: string;
}

export interface EcgVivaRecord {
  vivaId: string;
  questionId: string;
  linkedEcgCaseId: string;
  ecgCaseCode: string;
  submittedAtIso: string;
  timeSpentSec: number;
  learnerInterpretation: StructuredEcgInterpretation;
  criteria: EcgVivaCriterionScore[];
  deterministicCriteriaCount: number;
  deterministicPassedCount: number;
  selfAssessedAccurateCount: number;
  selfAssessedPartialCount: number;
  selfAssessedMissedCount: number;
  optionalAiFeedback?: string | null;
}

export interface DailyEcgChallengeRecord {
  dateKey: string; // YYYY-MM-DD
  questionId: string;
  linkedEcgCaseId: string;
  ecgCaseCode: string;
  selectedIndex: number;
  isCorrect: boolean;
  timeSpentSec: number;
  completedAtIso: string;
  isAdminPreview?: boolean;
}

export interface EcgAnalyticsMetricSlice {
  attempted: number;
  correct: number;
  accuracyPct: number | null;
  insufficientData?: boolean;
}

export interface EcgStudyConsistencyMetrics {
  activeStudyDays: number;
  currentStreakDays: number;
  longestStreakDays: number;
  attemptsLast7Days: number;
  attemptsLast30Days: number;
  lastAttemptDateKey: string | null;
}

export interface EcgAnalyticsSummary {
  minMeaningfulSampleSize: number;
  overall: EcgAnalyticsMetricSlice;
  rhythm: EcgAnalyticsMetricSlice;
  ischaemia: EcgAnalyticsMetricSlice;
  conduction: EcgAnalyticsMetricSlice;
  structural: EcgAnalyticsMetricSlice;
  measurement: EcgAnalyticsMetricSlice;
  management: EcgAnalyticsMetricSlice;
  averageTimeSec: number;
  byDifficulty: Record<CardiologyQuestionDifficulty, EcgAnalyticsMetricSlice>;
  byGuidelineFramework: Record<
    'ESC' | 'ACC/AHA' | 'Comparative (ESC vs ACC/AHA)' | 'International / General',
    EcgAnalyticsMetricSlice
  >;
  frequentlyMissedDiagnoses: { label: string; missedCount: number; attemptedCount: number }[];
  previouslyIncorrectQuestionIds: string[];
  previouslyIncorrectRecordingIds: string[];
  uniqueRecordingsAttempted: number;
  improvementOverTime: {
    windowLabel: string;
    attempted: number;
    accuracyPct: number;
  }[];
  studyConsistency: EcgStudyConsistencyMetrics;
}

export type EcgRevisionReasonTag =
  | 'previously_incorrect'
  | 'frequently_missed_category'
  | 'weak_measurement'
  | 'overdue_spaced_repetition'
  | 'low_confidence'
  | 'slow_interpretation'
  | 'underrepresented_category';

export interface EcgAdaptiveRevisionItem {
  questionId: string;
  linkedEcgCaseId: string;
  ecgCaseCode: string;
  ecgCategory: EcgPilotCategory;
  ecgDomain: EcgQuestionDomain;
  difficulty: CardiologyQuestionDifficulty;
  priorityScore: number;
  reasons: EcgRevisionReasonTag[];
  reasonLabels: string[];
  dueNow: boolean;
  daysSinceLastAttempt: number | null;
  lastAccuracy: boolean | null;
  lastTimeSpentSec: number | null;
  confidenceLevel?: 'low' | 'medium' | 'high';
}

export interface EcgAdaptiveRevisionPlan {
  generatedAtIso: string;
  totalEligiblePublished: number;
  recommendedItems: EcgAdaptiveRevisionItem[];
  weakCategories: { category: string; accuracyPct: number | null; attempted: number }[];
  weakMeasurementsCount: number;
  overdueCount: number;
  lowConfidenceCount: number;
  slowInterpretationCount: number;
  underrepresentedCategories: EcgPilotCategory[];
  hasSufficientHistory: boolean;
  summaryMessage: string;
}

