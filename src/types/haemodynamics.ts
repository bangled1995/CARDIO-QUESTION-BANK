import type {
  CardiologyApprovalHistoryEntry,
  CardiologyContentWorkflowStatus,
  CardiologyGuidelineFramework,
  CardiologyQuestionDifficulty,
  CardiologyTopic,
} from './cardiology.ts';

/* ============================================================================
 * MANDATORY SCENARIO & EDUCATIONAL DISCLOSURES (PHASE 5D)
 * ========================================================================== */

export const HAEMO_CONSTRUCTED_NUMERICAL_DISCLOSURE =
  'CONSTRUCTED EDUCATIONAL NUMERICAL SCENARIO — NOT DERIVED FROM AN AUTHENTIC PATIENT RECORDING.' as const;

export const HAEMO_SIMULATED_CLINICAL_DISCLOSURE =
  'SIMULATED EDUCATIONAL CLINICAL SCENARIO — THE HAEMODYNAMIC RECORDING IS AUTHENTIC, BUT ADDITIONAL CLINICAL HISTORY IS CONSTRUCTED FOR TEACHING.' as const;

export const HAEMO_SCHEMATIC_WAVEFORM_DISCLOSURE =
  'SCHEMATIC EDUCATIONAL PRESSURE WAVEFORM — NOT AN AUTHENTIC PATIENT RECORDING.' as const;

/* ============================================================================
 * PRESSURE CHANNELS, MEDIA & CALIBRATION TYPES
 * ========================================================================== */

export type HaemodynamicPressureChannel =
  | 'RA'
  | 'RV'
  | 'PA'
  | 'PAWP'
  | 'LA'
  | 'LV'
  | 'AO'
  | 'PERIPHERAL_ART';

export type HaemodynamicReferenceChannel = 'ECG' | 'RESPIRATION';

export type HaemodynamicCaseCategory =
  | 'Normal or reference catheterisation'
  | 'Pulmonary hypertension'
  | 'Intracardiac shunts'
  | 'Valvular or dynamic outflow obstruction'
  | 'Constrictive or restrictive physiology'
  | 'Cardiogenic shock or advanced heart failure'
  | 'Exercise haemodynamics';

export type HaemodynamicCurriculumCategory =
  | 'Pressure waveforms and catheterisation fundamentals'
  | 'Right heart catheterisation and cardiac output'
  | 'Pulmonary hypertension'
  | 'Valvular haemodynamics'
  | 'Intracardiac shunts and oximetry'
  | 'Constrictive pericarditis, restriction and tamponade'
  | 'Cardiogenic shock and mechanical circulatory support'
  | 'Exercise haemodynamics and HFpEF';

export type HaemodynamicQuestionDomain =
  | 'waveform_interpretation'
  | 'constructed_numerical_calculation'
  | 'guideline_clinical_reasoning';

export type HaemodynamicCalibrationStatus =
  | 'verified_pressure_and_time_calibrated'
  | 'pressure_only_calibrated'
  | 'uncalibrated_qualitative_only';

export type HaemodynamicMediaKind = 'numerical_recording' | 'image' | 'video';

export type HaemodynamicStorageOrigin = 'bundled_pilot' | 'ephemeral_runtime_upload';

export type HaemodynamicStoragePersistence =
  | 'bundled_pilot_private_disk'
  | 'ephemeral_runtime_upload';

/* ============================================================================
 * STRUCTURED 35-FIELD HAEMODYNAMIC INTERPRETATION
 * ========================================================================== */

export const HAEMO_STRUCTURED_FIELD_STATUSES = [
  'Normal',
  'Abnormal',
  'Uncertain',
  'Not measured',
  'Not assessable',
  'Unreliable measurement',
  'Additional assessment required',
] as const;

export type HaemodynamicStructuredFieldStatus = (typeof HAEMO_STRUCTURED_FIELD_STATUSES)[number];

export interface HaemodynamicStructuredFieldValue {
  status: HaemodynamicStructuredFieldStatus;
  notes: string;
}

export const HAEMO_STRUCTURED_INTERPRETATION_FIELDS = [
  { key: 'clinicalIndication', number: 1, section: 'Acquisition & Quality', label: 'Clinical indication' },
  { key: 'patientPosition', number: 2, section: 'Acquisition & Quality', label: 'Patient position' },
  { key: 'respiratorySupport', number: 3, section: 'Acquisition & Quality', label: 'Respiratory support' },
  { key: 'heartRateAndRhythm', number: 4, section: 'Acquisition & Quality', label: 'Heart rate and rhythm' },
  { key: 'systemicArterialPressure', number: 5, section: 'Acquisition & Quality', label: 'Systemic arterial pressure' },
  { key: 'transducerZeroing', number: 6, section: 'Acquisition & Quality', label: 'Transducer zeroing' },
  { key: 'measurementQuality', number: 7, section: 'Acquisition & Quality', label: 'Measurement quality' },
  { key: 'meanRap', number: 8, section: 'Right Heart Pressures', label: 'Mean RAP' },
  { key: 'raWaveformMorphology', number: 9, section: 'Right Heart Pressures', label: 'RA waveform morphology' },
  { key: 'rvSystolicPressure', number: 10, section: 'Right Heart Pressures', label: 'RV systolic pressure' },
  { key: 'rvEndDiastolicPressure', number: 11, section: 'Right Heart Pressures', label: 'RV end-diastolic pressure' },
  { key: 'pasp', number: 12, section: 'Right Heart Pressures', label: 'PASP' },
  { key: 'padp', number: 13, section: 'Right Heart Pressures', label: 'PADP' },
  { key: 'mpap', number: 14, section: 'Right Heart Pressures', label: 'mPAP' },
  { key: 'meanPawp', number: 15, section: 'Wedge & Left Heart Pressures', label: 'Mean PAWP' },
  { key: 'wedgeWaveformValidity', number: 16, section: 'Wedge & Left Heart Pressures', label: 'Wedge waveform validity' },
  { key: 'lvSystolicPressure', number: 17, section: 'Wedge & Left Heart Pressures', label: 'LV systolic pressure' },
  { key: 'lvedp', number: 18, section: 'Wedge & Left Heart Pressures', label: 'LVEDP' },
  { key: 'aorticPressure', number: 19, section: 'Wedge & Left Heart Pressures', label: 'Aortic pressure' },
  { key: 'cardiacOutputMethod', number: 20, section: 'Flow, Oximetry & Resistances', label: 'Cardiac output method' },
  { key: 'cardiacOutput', number: 21, section: 'Flow, Oximetry & Resistances', label: 'Cardiac output' },
  { key: 'cardiacIndex', number: 22, section: 'Flow, Oximetry & Resistances', label: 'Cardiac index' },
  { key: 'strokeVolume', number: 23, section: 'Flow, Oximetry & Resistances', label: 'Stroke volume' },
  { key: 'mixedVenousO2Sat', number: 24, section: 'Flow, Oximetry & Resistances', label: 'Mixed venous oxygen saturation' },
  { key: 'pvr', number: 25, section: 'Flow, Oximetry & Resistances', label: 'PVR' },
  { key: 'svr', number: 26, section: 'Flow, Oximetry & Resistances', label: 'SVR' },
  { key: 'tpg', number: 27, section: 'Flow, Oximetry & Resistances', label: 'TPG' },
  { key: 'dpg', number: 28, section: 'Flow, Oximetry & Resistances', label: 'DPG' },
  { key: 'qpQs', number: 29, section: 'Shunts, Valves & Interaction', label: 'Qp:Qs' },
  { key: 'valvularGradients', number: 30, section: 'Shunts, Valves & Interaction', label: 'Valvular gradients' },
  { key: 'respiratoryVentricularInteraction', number: 31, section: 'Shunts, Valves & Interaction', label: 'Respiratory ventricular interaction' },
  { key: 'pulmonaryHaemodynamicClassification', number: 32, section: 'Synthesis & Clinical Action', label: 'Pulmonary haemodynamic classification' },
  { key: 'congestionAndPerfusionProfile', number: 33, section: 'Synthesis & Clinical Action', label: 'Congestion and perfusion profile' },
  { key: 'overallHaemodynamicInterpretation', number: 34, section: 'Synthesis & Clinical Action', label: 'Overall haemodynamic interpretation' },
  { key: 'clinicalImplicationsAndAdditionalAssessment', number: 35, section: 'Synthesis & Clinical Action', label: 'Clinical implications and additional assessment' },
] as const;

export type HaemodynamicStructuredFieldKey =
  (typeof HAEMO_STRUCTURED_INTERPRETATION_FIELDS)[number]['key'];

export type HaemodynamicStructuredInterpretation = Record<
  HaemodynamicStructuredFieldKey,
  HaemodynamicStructuredFieldValue
>;

export function createEmptyStructuredHaemodynamicInterpretation(): HaemodynamicStructuredInterpretation {
  const result = {} as HaemodynamicStructuredInterpretation;
  for (const field of HAEMO_STRUCTURED_INTERPRETATION_FIELDS) {
    result[field.key] = { status: 'Not measured', notes: '' };
  }
  return result;
}

/* ============================================================================
 * CLINICAL MEDIA PROVENANCE, CASE & ANNOTATION INTERFACES
 * ========================================================================== */

export interface HaemodynamicWaveformAnnotation {
  id: string;
  assetId: string;
  channel?: HaemodynamicPressureChannel;
  label: string;
  normX: number; // [0..1]
  normY: number; // [0..1]
  revealsDiagnosis: boolean;
  notes?: string;
}

export interface HaemodynamicMediaAssetRecord {
  assetId: string;
  opaqueFilename: string;
  storageOrigin: HaemodynamicStorageOrigin;
  mediaKind: HaemodynamicMediaKind;
  mimeType: string;
  viewLabel: string;
  pressureChannels: HaemodynamicPressureChannel[];
  pressureUnits: 'mmHg' | 'uncalibrated_image_pixels';
  timeCalibration: string | null;
  samplingFrequencyHz: number | null;
  respiratoryReferenceAvailable: boolean;
  ecgReferenceAvailable: boolean;
  simultaneousAcquisition: boolean;
  originalWidth: number | null;
  originalHeight: number | null;
  fileSizeBytes: number;
  originalFileSizeBytes: number;
  sourceChecksumSha256: string;
  checksumSha256: string;
  calibrationStatus: HaemodynamicCalibrationStatus;
  pressureCalibrationVerified: boolean;
  timeCalibrationVerified: boolean;
  calibrationNotes: string;
}

export interface HaemodynamicCaseProvenance {
  originalSource: string;
  sourceUrl: string;
  authorAttribution: string;
  publicationTitle: string;
  doi: string | null;
  exactLicence: string;
  licenceUrl: string;
  redistributionPermission: boolean;
  modificationPermission: boolean;
  shareAlikeRequired: boolean;
  deIdentificationStatus: 'Verified De-Identified' | 'Pending Verification';
  attributionRevealsDiagnosis: boolean;
  samePatientLinkage: boolean;
  simultaneousAcquisitionStatus: 'confirmed_simultaneous' | 'sequential_single_channel' | 'unknown';
  technicalValidationStatus: 'Passed' | 'Pending';
  specialistValidationStatus: 'Pending Specialist Validation' | 'Validated';
  storagePersistence: HaemodynamicStoragePersistence;
  ingestedAtIso: string;
}

export interface HaemodynamicReviewChecklist {
  waveformInterpretationVerified: boolean;
  measurementCalibrationVerified: boolean;
  measurementMethodologyVerified: boolean;
  clinicalDiagnosisVerified: boolean;
  numericalCalculationsVerified: boolean;
  guidelineFrameworkVerified: boolean;
  clinicalReasoningVerified: boolean;
  oneBestAnswerVerified: boolean;
  mediaAttributionVerified: boolean;
  educationalDisclosureVerified: boolean;
  noPrematureAnswerLeakageVerified: boolean;
}

export function createEmptyHaemodynamicChecklist(): HaemodynamicReviewChecklist {
  return {
    waveformInterpretationVerified: false,
    measurementCalibrationVerified: false,
    measurementMethodologyVerified: false,
    clinicalDiagnosisVerified: false,
    numericalCalculationsVerified: false,
    guidelineFrameworkVerified: false,
    clinicalReasoningVerified: false,
    oneBestAnswerVerified: false,
    mediaAttributionVerified: false,
    educationalDisclosureVerified: false,
    noPrematureAnswerLeakageVerified: false,
  };
}

export interface HaemodynamicClinicalCase {
  id: string;
  caseCode: string;
  diagnosticTitle: string;
  learnerSafeTitle: string;
  category: HaemodynamicCaseCategory;
  difficulty: CardiologyQuestionDifficulty;
  clinicalContext: string;
  scenarioDisclosure: string;
  mediaAssets: HaemodynamicMediaAssetRecord[];
  storagePersistence: HaemodynamicStoragePersistence;
  quantitativeMeasurementReady: boolean;
  pressureCalibrated: boolean;
  timeCalibrated: boolean;
  simultaneousMultichannel: boolean;
  ecgLinked: boolean;
  respiratoryLinked: boolean;
  sourceFindings: string;
  specialistInterpretation: HaemodynamicStructuredInterpretation;
  referenceMeasurements?: Record<string, number | string | null>;
  differentialDiagnoses: string[];
  guidelineReferenceIds: string[];
  studyReferenceIds: string[];
  annotations: HaemodynamicWaveformAnnotation[];
  provenance: HaemodynamicCaseProvenance;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  examinationSuitability: 'teaching_only' | 'exam_eligible_after_specialist_approval';
  reviewChecklist: HaemodynamicReviewChecklist;
  specialistReviewed: boolean;
  reviewedBy?: string;
  reviewNotes?: string;
  version: number;
  approvalHistory: CardiologyApprovalHistoryEntry[];
  createdBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface HaemodynamicLearnerSafeCase {
  id: string;
  caseCode: string;
  learnerSafeTitle: string;
  category: HaemodynamicCaseCategory;
  difficulty: CardiologyQuestionDifficulty;
  clinicalContext: string;
  scenarioDisclosure: string;
  mediaAssets: Array<{
    assetId: string;
    mediaKind: HaemodynamicMediaKind;
    mimeType: string;
    viewLabel: string;
    pressureChannels: HaemodynamicPressureChannel[];
    pressureUnits: 'mmHg' | 'uncalibrated_image_pixels';
    timeCalibration: string | null;
    samplingFrequencyHz: number | null;
    respiratoryReferenceAvailable: boolean;
    ecgReferenceAvailable: boolean;
    simultaneousAcquisition: boolean;
    calibrationStatus: HaemodynamicCalibrationStatus;
    pressureCalibrationVerified: boolean;
    timeCalibrationVerified: boolean;
    calibrationNotes: string;
  }>;
  quantitativeMeasurementReady: boolean;
  simultaneousMultichannel: boolean;
  ecgLinked: boolean;
  respiratoryLinked: boolean;
  attributionNotice: string;
  attributionRevealsDiagnosis: boolean;
  licence: string;
  licenceUrl: string;
  safeAnnotations: HaemodynamicWaveformAnnotation[];
  published: boolean;
  examinationSuitability: 'teaching_only' | 'exam_eligible_after_specialist_approval';
}

export interface HaemodynamicPilotManifest {
  schemaVersion: string;
  generatedAtIso: string;
  totalCases: number;
  totalAssets: number;
  numericalRecordingsCount: number;
  staticImagesCount: number;
  videosCount: number;
  totalStorageBytes: number;
  pressureCalibratedCasesCount: number;
  timeCalibratedCasesCount: number;
  simultaneousMultichannelCasesCount: number;
  ecgLinkedCasesCount: number;
  respiratoryLinkedCasesCount: number;
  quantitativeMeasurementReadyCasesCount: number;
  cases: HaemodynamicClinicalCase[];
}

/* ============================================================================
 * QUESTION BANK & READINESS METRICS INTERFACES
 * ========================================================================== */

export interface HaemodynamicPilotQuestion {
  id: string;
  modality: 'haemodynamics';
  learnerSafeCode: string;
  haemodynamicsDomain: HaemodynamicQuestionDomain;
  haemodynamicsCurriculumCategory: HaemodynamicCurriculumCategory;
  category: CardiologyTopic;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: string;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  mediaBasedQuestion: boolean;
  linkedHaemodynamicsCaseId: string | null;
  linkedHaemodynamicsCaseCode: string | null;
  schematicScenarioId?: string | null;
  mediaCalibrationStatus: HaemodynamicCalibrationStatus | 'not_applicable';
  requiresQuantitativeCalibration: boolean;
  attributionRevealsDiagnosis: boolean;
  examinationSuitability: 'teaching_only' | 'exam_eligible_after_specialist_approval';
  requiresVisualFrameVerification: boolean;
  specialistVisualVerified: boolean;
  draftCompletenessStatus: 'complete_draft' | 'incomplete_template';
  scenarioDisclosure: string;
  diagnosticTitle: string;
  clinicalVignette: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  pathophysiology: string;
  clinicalReasoningPathway: string;
  managementImplications: string;
  clinicalPearl: string;
  examinationTrap: string;
  guidelineReferenceIds: string[];
  studyReferenceIds: string[];
  calculationCheck?: {
    calculatorType: string;
    expectedValue: number;
    unit: string;
    tolerance: number;
  };
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  reviewChecklist?: HaemodynamicReviewChecklist;
  reviewedBy?: string;
  reviewNotes?: string;
  version: number;
  approvalHistory?: CardiologyApprovalHistoryEntry[];
  createdBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface HaemodynamicLearnerSafeQuestion {
  id: string;
  modality: 'haemodynamics';
  learnerSafeCode: string;
  haemodynamicsDomain: HaemodynamicQuestionDomain;
  haemodynamicsCurriculumCategory: HaemodynamicCurriculumCategory;
  category: CardiologyTopic;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: string;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  mediaBasedQuestion: boolean;
  linkedHaemodynamicsCaseId: string | null;
  linkedHaemodynamicsCaseCode: string | null;
  schematicScenarioId?: string | null;
  scenarioDisclosure: string;
  clinicalVignette: string;
  options: [string, string, string, string, string];
  examinationSuitability: 'teaching_only' | 'exam_eligible_after_specialist_approval';
  published: boolean;
  version: number;
}

export interface HaemodynamicReadinessMetrics {
  authenticClinicalCasesCount: number;
  authenticNumericalRecordingsCount: number;
  authenticStaticImagesCount: number;
  authenticVideosCount: number;
  educationalSchematicRecordingsCount: number;
  pressureCalibratedCasesCount: number;
  timeCalibratedCasesCount: number;
  simultaneousMultichannelRecordingsCount: number;
  ecgLinkedRecordingsCount: number;
  respiratoryLinkedRecordingsCount: number;
  quantitativeMeasurementReadyCasesCount: number;
  specialistReviewedCasesCount: number;
  publishedCasesCount: number;
  authoredQuestionsCount: number;
  completeDraftQuestionsCount: number;
  incompleteQuestionTemplatesCount: number;
  teachingOnlyQuestionsCount: number;
  scoredExamEligibleQuestionsCount: number;
  specialistApprovedQuestionsCount: number;
  publishedQuestionsCount: number;
  blueprintTargetQuestions: number;
  remainingDeferredQuestionsCount: number;
  byDomain: Record<HaemodynamicQuestionDomain, number>;
  byDifficulty: Record<CardiologyQuestionDifficulty, number>;
  guidelineAdditionsCount: number;
  primaryStudyAdditionsCount: number;
  totalMediaStorageBytes: number;
  firestoreSeedingStatus: 'client_authenticated_admin_studio_required';
  persistenceMode: 'starter_tier_limited_preview';
  productionScoredExamsEnabled: false;
}
