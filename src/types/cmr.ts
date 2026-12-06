import type {
  CardiologyContentWorkflowStatus,
  CardiologyGuidelineFramework,
  CardiologyQuestionDifficulty,
} from './cardiology.ts';

export const CMR_SCHEMATIC_ANATOMY_BANNER =
  'SCHEMATIC CMR ANATOMY — NOT A CLINICAL MRI SCAN.' as const;

export const CMR_CALIBRATION_LOCKOUT_BANNER =
  'CLINICAL CALIBRATION UNAVAILABLE — QUALITATIVE INTERPRETATION ONLY.' as const;

export const CMR_CONSTRUCTED_NUMERICAL_DISCLOSURE =
  'CONSTRUCTED EDUCATIONAL NUMERICAL SCENARIO — NOT DERIVED FROM AN AUTHENTIC CLINICAL CMR CASE.' as const;

export const CMR_SIMULATED_CLINICAL_HISTORY_DISCLOSURE =
  'SIMULATED EDUCATIONAL CLINICAL SCENARIO — THE CMR IMAGING IS AUTHENTIC, BUT ADDITIONAL CLINICAL HISTORY IS CONSTRUCTED FOR TEACHING.' as const;

export const CMR_MEDIA_FREE_REASONING_DISCLOSURE =
  'CONSTRUCTED EDUCATIONAL CLINICAL SCENARIO — MEDIA-FREE CARDIAC MRI REASONING ITEM.' as const;

export const CMR_STARTER_TIER_NOTICE =
  'Firebase Starter Tier IAM Boundary: Server-side Firestore access is unavailable without service-account IAM credentials. Production learner scored CMR examinations remain disabled; Administrator Preview uses the protected server catalog and client-authenticated Firestore seeding/readback.' as const;

export const CMR_TARGET_QUESTION_COUNT = 75 as const;
export const CMR_PILOT_TARGET_QUESTION_COUNT = 30 as const;
export const CMR_PILOT_MAX_STORAGE_BYTES = 50 * 1024 * 1024;
export const CMR_DEFAULT_MYOCARDIAL_DENSITY_G_PER_ML = 1.05 as const;

export type CmrSequenceCode =
  | 'bSSFP_CINE'
  | 'SPOILED_GRE'
  | 'BLACK_BLOOD_T1'
  | 'T2W_STIR'
  | 'FIRST_PASS_PERFUSION'
  | 'EGE'
  | 'LGE_IR'
  | 'LGE_PSIR'
  | 'NATIVE_T1_MAP'
  | 'POST_CONTRAST_T1_MAP'
  | 'T2_MAP'
  | 'T2_STAR_MAP'
  | 'PHASE_CONTRAST_FLOW'
  | 'TAGGING_FEATURE_TRACKING';

export type CmrImagingPlaneCode =
  | '2CH_LAX'
  | '3CH_LAX'
  | '4CH_LAX'
  | 'SAX_BASAL'
  | 'SAX_MID'
  | 'SAX_APICAL'
  | 'SAX_STACK'
  | 'LVOT'
  | 'RVOT'
  | 'RV_FOCUSED'
  | 'AORTIC_PLANE'
  | 'PULMONARY_ARTERY_PLANE'
  | 'PC_FLOW_PLANE';

export type CmrSupportedMimeType =
  | 'video/mp4'
  | 'video/webm'
  | 'image/png'
  | 'image/jpeg';

export type CmrMediaKind = 'video' | 'image' | 'indexed_frame_sequence' | 'ordered_slice_stack';

export type CmrStorageOrigin = 'bundled_pilot' | 'ephemeral_runtime_disk';

export type CmrStoragePersistence =
  | 'bundled_pilot_private_disk'
  | 'ephemeral_runtime_disk';

export type CmrCalibrationStatus =
  | 'verified_spatial_calibration'
  | 'uncalibrated_qualitative_only'
  | 'not_applicable';

export type CmrFieldStrengthTesla = 1.5 | 3.0 | null;

export type CmrDiagnosticCategory =
  | 'Normal cardiac anatomy and ventricular function'
  | 'Ischaemic scar and myocardial infarction'
  | 'Myocarditis and inflammatory cardiomyopathy'
  | 'Hypertrophic cardiomyopathy'
  | 'Dilated cardiomyopathy'
  | 'Cardiac amyloidosis'
  | 'Cardiac sarcoidosis and infiltrative disease'
  | 'Arrhythmogenic cardiomyopathy'
  | 'Pericardial, valvular, congenital and structural disease';

export type CmrAnnotationKind =
  | 'point_marker'
  | 'distance_measurement'
  | 'polygon_trace'
  | 'freehand_trace'
  | 'area_measurement'
  | 'endocardial_contour'
  | 'epicardial_contour'
  | 'roi_selection'
  | 'myocardial_segment_label'
  | 'lge_marker'
  | 'oedema_marker'
  | 'perfusion_defect_marker'
  | 'ed_frame_marker'
  | 'es_frame_marker'
  | 'slice_specific_annotation';

export interface CmrOverlayPoint {
  /** Stored in original source image pixel coordinates */
  xPx: number;
  yPx: number;
}

export interface CmrAnnotation {
  id: string;
  assetId: string;
  kind: CmrAnnotationKind;
  label: string;
  /** Original source image coordinates for zoom/pan/resize invariance */
  pointsPx: CmrOverlayPoint[];
  sourceWidthPx: number;
  sourceHeightPx: number;
  sliceIndex?: number | null;
  frameIndex?: number | null;
  myocardialSegmentNumber?: number | null;
  notes?: string;
  revealsDiagnosis: boolean;
}

export interface CmrReferenceContour {
  id: string;
  assetId: string;
  contourType: 'lv_endocardial' | 'lv_epicardial' | 'rv_endocardial' | 'lge_roi' | 'mapping_roi';
  cardiacPhase: 'ED' | 'ES' | 'diastolic' | 'unspecified';
  sliceIndex: number;
  pointsPx: CmrOverlayPoint[];
  sourceWidthPx: number;
  sourceHeightPx: number;
  verifiedBySpecialist: boolean;
}

export interface CmrReferenceMeasurement {
  id: string;
  parameter: string;
  value: number;
  unit: string;
  source: 'source_publication' | 'specialist_confirmed';
  notes?: string;
}

export interface CmrMediaAsset {
  assetId: string;
  opaqueFilename: string;
  storageOrigin: CmrStorageOrigin;
  mediaKind: CmrMediaKind;
  mimeType: CmrSupportedMimeType;
  viewLabel: string;
  sequenceCode: CmrSequenceCode;
  imagingPlane: CmrImagingPlaneCode;
  /** Strictly separates anatomical slice position from cardiac-cycle frame index */
  anatomicalSlicePosition: string;
  sliceIndex: number | null;
  sliceThicknessMm: number | null;
  interSliceSpacingMm: number | null;
  /** True only when media is a genuine cardiac-cycle cine (not an anatomical slice stack) */
  isCardiacCycleCine: boolean;
  frameCount: number | null;
  frameTimingMs: number | null;
  durationSec: number | null;
  fps: number | null;
  timingSyncVerified: boolean;
  fieldStrengthTesla: CmrFieldStrengthTesla;
  originalWidth: number;
  originalHeight: number;
  convertedWidth: number;
  convertedHeight: number;
  originalFileSizeBytes: number;
  fileSizeBytes: number;
  sourceChecksumSha256: string;
  checksumSha256: string;
  conversionNotes: string;
  calibrationStatus: CmrCalibrationStatus;
  spatialCalibrationVerified: boolean;
  temporalCalibrationVerified: boolean;
  mmPerPixelX: number | null;
  mmPerPixelY: number | null;
  /** Velocity encoding (cm/s) for quantitative phase-contrast flow */
  vencCmPerSec: number | null;
  /** True only when true numerical T1/T2/T2* map matrix or verified numeric values exist */
  numericalMappingVerified: boolean;
  calibrationNotes: string;
}

export interface CmrMediaProvenance {
  datasetName: string;
  publicationTitle: string;
  sourceUrl: string;
  sourceTitle: string;
  doi: string | null;
  authorAttribution: string;
  licence: string;
  licenceUrl: string;
  attributionText: string;
  educationalUsePermitted: boolean;
  redistributionPermitted: boolean;
  modificationPermitted: boolean;
  shareAlikeRequired: boolean;
  attributionRevealsDiagnosis: boolean;
  examinationEligibility:
    | 'exam_eligible_after_specialist_approval'
    | 'teaching_only_attribution_reveals_diagnosis';
  deIdentificationVerified: boolean;
  deIdentificationNotes: string;
  sourceConfirmedFindings: string;
  samePatientConfirmed: boolean;
  samePatientNotes: string;
  spatialRegistrationVerified: boolean;
  importedAtIso: string;
}

export type CmrStructuredFieldStatus =
  | 'Normal'
  | 'Abnormal'
  | 'Uncertain'
  | 'Not assessed'
  | 'Not assessable'
  | 'Sequence unavailable'
  | 'Additional imaging required';

export interface CmrStructuredFieldEntry {
  status: CmrStructuredFieldStatus;
  notes: string;
}

export type CmrStructuredFieldKey =
  | 'clinicalIndication'
  | 'imageQuality'
  | 'imagingPlanes'
  | 'availableSequences'
  | 'lvSize'
  | 'lvWallThickness'
  | 'lvSystolicFunction'
  | 'regionalWallMotion'
  | 'lvMass'
  | 'rvSize'
  | 'rvSystolicFunction'
  | 'rvRegionalWallMotion'
  | 'leftAtrialAssessment'
  | 'rightAtrialAssessment'
  | 'nativeT1'
  | 't2Assessment'
  | 't2StarAssessment'
  | 'ecv'
  | 'lgePresence'
  | 'lgeDistribution'
  | 'lgeTransmurality'
  | 'scarBurden'
  | 'myocardialOedema'
  | 'perfusion'
  | 'valvularFindings'
  | 'pericardialFindings'
  | 'greatVessels'
  | 'otherStructuralFindings'
  | 'overallClinicalInterpretation'
  | 'differentialDiagnosesAndFurtherInvestigations';

export type StructuredCmrInterpretation = Record<CmrStructuredFieldKey, CmrStructuredFieldEntry>;

export interface CmrSpecialistChecklist {
  deIdentificationConfirmed: boolean;
  licenceAndAttributionConfirmed: boolean;
  samePatientAndSequenceVerified: boolean;
  planeAndSliceOrderVerified: boolean;
  calibrationStatusConfirmed: boolean;
  specialistInterpretationVerified: boolean;
}

export interface CmrApprovalHistoryEntry {
  timestampIso: string;
  actor: string;
  fromStatus: CardiologyContentWorkflowStatus;
  toStatus: CardiologyContentWorkflowStatus;
  note: string;
}

export interface CardiologyCmrCaseRecord {
  id: string;
  caseCode: string;
  diagnosticTitle: string;
  learnerSafeTitle: string;
  category: CmrDiagnosticCategory;
  difficulty: CardiologyQuestionDifficulty;
  sequencesIncluded: CmrSequenceCode[];
  planesIncluded: CmrImagingPlaneCode[];
  clinicalContext: string;
  /** Explicitly separates constructed teaching context from source-reported clinical facts */
  scenarioDisclosure: string;
  mediaAssets: CmrMediaAsset[];
  storagePersistence: CmrStoragePersistence;
  originalRecordId?: string;
  fieldStrengthTesla: CmrFieldStrengthTesla;
  volumetryReady: boolean;
  mappingReady: boolean;
  flowMeasurementReady: boolean;
  samePatientMultiSequenceConfirmed: boolean;
  sourceFindings: string;
  specialistInterpretation: StructuredCmrInterpretation;
  differentialDiagnoses: string[];
  referenceMeasurements: CmrReferenceMeasurement[];
  referenceContours: CmrReferenceContour[];
  annotations: CmrAnnotation[];
  linkedQuestionIds: string[];
  guidelineReferenceIds: string[];
  studyReferenceIds: string[];
  provenance: CmrMediaProvenance;
  technicalValidationPassed: boolean;
  specialistChecklist: CmrSpecialistChecklist;
  suitableForExamination: boolean;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  reviewedBy?: string;
  reviewNotes?: string;
  version: number;
  approvalHistory: CmrApprovalHistoryEntry[];
  createdBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CardiologyCmrLearnerCaseDoc {
  id: string;
  caseCode: string;
  learnerSafeTitle: string;
  category: CmrDiagnosticCategory;
  difficulty: CardiologyQuestionDifficulty;
  sequencesIncluded: CmrSequenceCode[];
  planesIncluded: CmrImagingPlaneCode[];
  clinicalContext: string;
  scenarioDisclosure: string;
  mediaAssets: CmrMediaAsset[];
  nonSpoilerAnnotations: CmrAnnotation[];
  fieldStrengthTesla: CmrFieldStrengthTesla;
  hasVerifiedSpatialCalibration: boolean;
  volumetryReady: boolean;
  mappingReady: boolean;
  flowMeasurementReady: boolean;
  samePatientMultiSequenceConfirmed: boolean;
  suitableForExamination: boolean;
  preSubmissionLicenceNote: string;
  attributionRevealsDiagnosis: boolean;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  version: number;
  updatedAtIso: string;
}

export interface CmrPilotMediaManifest {
  schemaVersion: string;
  generatedAtIso: string;
  totalCases: number;
  totalAssets: number;
  cineLoopCount: number;
  staticImageCount: number;
  orderedSliceStackCount: number;
  totalStorageBytes: number;
  samePatientMultiSequenceCasesCount: number;
  spatiallyCalibratedCasesCount: number;
  volumetryReadyCasesCount: number;
  mappingReadyCasesCount: number;
  flowReadyCasesCount: number;
  dicomNativeSupported: false;
  niftiNativeSupported: false;
  cases: CardiologyCmrCaseRecord[];
}

export type CmrQuestionDomain =
  | 'imaging_sequence_recognition'
  | 'constructed_numerical_quantification'
  | 'guideline_clinical_reasoning';

export type CmrCurriculumCategory =
  | 'CMR physics, sequences and imaging planes'
  | 'Ventricular volumes and function'
  | 'Ischaemic heart disease and viability'
  | 'Myocarditis and inflammatory disease'
  | 'Cardiomyopathies and infiltrative disease'
  | 'T1, T2, T2* mapping and ECV'
  | 'Pericardial, congenital and valvular disease'
  | 'Stress perfusion and clinical indications';

export interface CmrPilotQuestionRecord {
  id: string;
  modality: 'cmr';
  learnerSafeCode: string;
  cmrDomain: CmrQuestionDomain;
  cmrCurriculumCategory: CmrCurriculumCategory;
  category: string;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: string;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  mediaBasedQuestion: boolean;
  linkedCmrCaseId: string | null;
  linkedCmrCaseCode: string | null;
  mediaCalibrationStatus: CmrCalibrationStatus;
  requiresQuantitativeCalibration: boolean;
  attributionRevealsDiagnosis: boolean;
  examinationSuitability:
    | 'exam_eligible_after_specialist_approval'
    | 'teaching_only_attribution_reveals_diagnosis'
    | 'incomplete_template_excluded';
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
  clinicalReasoningPathway: string;
  clinicalPearl: string;
  examinationTrap: string;
  guidelineReferenceIds: string[];
  studyReferenceIds: string[];
  /** Optional deterministic verification metadata for Domain B numerical items */
  calculationCheck?: {
    calculatorType:
      | 'ventricular_ef_sv'
      | 'cardiac_output_index'
      | 'sax_stack_volumetry'
      | 'myocardial_mass'
      | 'ecv'
      | 't2_star_15t'
      | 'pc_flow_regurg'
      | 'pc_qp_qs';
    expectedValue: number;
    unit: string;
    tolerance: number;
  };
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  version: number;
  reviewedBy?: string;
  reviewNotes?: string;
  createdBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface SanitizedPreSubmissionCmrQuestion {
  id: string;
  modality: 'cmr';
  learnerSafeCode: string;
  cmrDomain: CmrQuestionDomain;
  cmrCurriculumCategory: CmrCurriculumCategory;
  category: string;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: string;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  mediaBasedQuestion: boolean;
  linkedCmrCaseId: string | null;
  linkedCmrCaseCode: string | null;
  linkedMediaAssets: CmrMediaAsset[];
  mediaCalibrationStatus: CmrCalibrationStatus;
  clinicalVignette: string;
  scenarioDisclosure: string;
  options: [string, string, string, string, string];
  nonSpoilerAnnotations: CmrAnnotation[];
  preSubmissionLicenceNote: string;
  attributionRevealsDiagnosis: boolean;
  examinationSuitability: CmrPilotQuestionRecord['examinationSuitability'];
  draftCompletenessStatus: 'complete_draft' | 'incomplete_template';
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  version: number;
  updatedAtIso: string;
}

export interface GradedCmrQuestionResult {
  questionId: string;
  selectedIndex: number;
  correctIndex: 0 | 1 | 2 | 3 | 4;
  isCorrect: boolean;
  diagnosticTitle: string;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  clinicalReasoningPathway: string;
  clinicalPearl: string;
  examinationTrap: string;
  guidelineReferenceIds: string[];
  studyReferenceIds: string[];
  postSubmissionAttribution?: string;
  postSubmissionSourceUrl?: string;
  postSubmissionLicence?: string;
  gradedAtIso: string;
}

export interface CmrReadinessMetrics {
  authenticCmrCasesImported: number;
  authenticCmrMediaAssets: number;
  cineLoopsCount: number;
  staticImagesCount: number;
  orderedSliceStacksCount: number;
  availableSequences: CmrSequenceCode[];
  sequenceDistribution: Partial<Record<CmrSequenceCode, number>>;
  totalMediaStorageBytes: number;
  verifiedLicencesCount: number;
  samePatientMultiSequenceCasesCount: number;
  spatiallyCalibratedCasesCount: number;
  volumetryReadyCasesCount: number;
  mappingReadyCasesCount: number;
  flowMeasurementReadyCasesCount: number;
  specialistReviewedCasesCount: number;
  publishedCasesCount: number;
  authoredQuestionsCount: number;
  completeDraftQuestionsCount: number;
  incompleteQuestionTemplatesCount: number;
  specialistApprovedQuestionsCount: number;
  publishedQuestionsCount: number;
  examinationEligibleQuestionsCount: number;
  blueprintTargetQuestions: number;
  byDomain: Record<CmrQuestionDomain, number>;
  byDifficulty: Record<CardiologyQuestionDifficulty, number>;
  verifiedGuidelinesAddedCount: number;
  verifiedStudiesAddedCount: number;
  persistenceMode: 'starter_tier_limited_preview';
  dicomNativeSupported: false;
  niftiNativeSupported: false;
}

export type CmrFirestoreSeedState =
  | 'idle'
  | 'seeding_cases'
  | 'seeding_questions'
  | 'verifying_readback'
  | 'verified'
  | 'error';

export interface CmrFirestoreSeedReport {
  state: CmrFirestoreSeedState;
  seededAtIso: string;
  casesWritten: number;
  casesPreserved: number;
  learnerCasesWritten: number;
  questionsWritten: number;
  questionsPreserved: number;
  learnerQuestionsWritten: number;
  readbackCasesCount: number;
  readbackQuestionsCount: number;
  publishedCasesCount: number;
  publishedQuestionsCount: number;
  errors: string[];
}
