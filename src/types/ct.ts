import type {
  CardiologyContentWorkflowStatus,
  CardiologyGuidelineFramework,
  CardiologyQuestionDifficulty,
} from './cardiology.ts';

export const CT_SCHEMATIC_ANATOMY_BANNER =
  'SCHEMATIC CORONARY CT ANATOMY — NOT A CLINICAL CT SCAN.' as const;

export const CT_CALIBRATION_LOCKOUT_BANNER =
  'CLINICAL CALIBRATION UNAVAILABLE — QUALITATIVE INTERPRETATION ONLY.' as const;

export const CT_CONSTRUCTED_NUMERICAL_DISCLOSURE =
  'CONSTRUCTED EDUCATIONAL NUMERICAL SCENARIO — NOT DERIVED FROM AN AUTHENTIC CLINICAL CT SCAN.' as const;

export const CT_SIMULATED_CLINICAL_HISTORY_DISCLOSURE =
  'SIMULATED EDUCATIONAL CLINICAL SCENARIO — THE CARDIAC CT IMAGING IS AUTHENTIC, BUT ADDITIONAL CLINICAL HISTORY IS CONSTRUCTED FOR TEACHING.' as const;

export const CT_MEDIA_FREE_REASONING_DISCLOSURE =
  'CONSTRUCTED EDUCATIONAL CLINICAL SCENARIO — MEDIA-FREE CARDIAC CT REASONING ITEM.' as const;

export const CT_STARTER_TIER_NOTICE =
  'Firebase Starter Tier IAM Boundary: Server-side Firestore access is unavailable without service-account IAM credentials. Production learner scored Cardiac CT examinations remain disabled; Administrator Preview uses the protected server catalog and client-authenticated Firestore seeding/readback.' as const;

export const CT_TARGET_QUESTION_COUNT = 75 as const;
export const CT_PILOT_TARGET_QUESTION_COUNT = 30 as const;
export const CT_PILOT_MAX_STORAGE_BYTES = 50 * 1024 * 1024;
export const CT_DEFAULT_THORACIC_K_FACTOR = 0.014 as const;
export const CT_CONTEMPORARY_HIGH_K_FACTOR = 0.026 as const;

export type CtAcquisitionModeCode =
  | 'PROSPECTIVE_ECG_AXIAL'
  | 'RETROSPECTIVE_ECG_HELICAL'
  | 'HIGH_PITCH_DUAL_SOURCE'
  | 'NON_CONTRAST_CAC'
  | 'TAVI_STRUCTURAL_MULTIPHASIC'
  | 'TRIPLE_RULE_OUT'
  | 'VENOUS_LAA_DELAYED'
  | 'PHOTON_COUNTING_CT';

export type CtReconstructionViewCode =
  | 'AXIAL_THIN'
  | 'MPR_CORONAL'
  | 'MPR_SAGITTAL'
  | 'CPR_CORONARY'
  | 'MIP_SLAB'
  | 'VR_3D'
  | 'NON_CONTRAST_CAC_3MM'
  | 'DOUBLE_OBLIQUE_ANNULUS'
  | 'SHORT_AXIS_MPR'
  | 'LONG_AXIS_MPR';

export type CtDisplayWindowPreset =
  | 'coronary_cta'
  | 'calcium_bone'
  | 'soft_tissue'
  | 'lung_mediastinum';

export type CtSupportedMimeType = 'video/mp4' | 'video/webm' | 'image/png' | 'image/jpeg';

export type CtMediaKind = 'video' | 'image' | 'ordered_slice_stack';

export type CtStorageOrigin = 'bundled_pilot' | 'ephemeral_runtime_disk';

export type CtStoragePersistence = 'bundled_pilot_private_disk' | 'ephemeral_runtime_disk';

export type CtCalibrationStatus =
  | 'verified_spatial_hu_calibration'
  | 'uncalibrated_qualitative_only'
  | 'not_applicable';

export type CtDiagnosticCategory =
  | 'Normal coronary CT anatomy'
  | 'Coronary artery calcium & atherosclerosis'
  | 'Obstructive CAD & high-risk plaque'
  | 'Anomalous coronary arteries & myocardial bridging'
  | 'Coronary stents, bypass grafts & aneurysms'
  | 'TAVI, aortic valve & structural heart planning'
  | 'Aortic root, acute aortic syndromes & great vessels'
  | 'Pericardial, left atrial appendage & structural cardiac disease';

export type CadRadsCategory = '0' | '1' | '2' | '3' | '4A' | '4B' | '5' | 'N';
export type CadRadsPlaqueBurden = 'P0' | 'P1' | 'P2' | 'P3' | 'P4';
export type CadRadsIschaemiaModifier = 'none' | 'I+' | 'I-' | 'I±';

export type CtAnnotationKind =
  | 'point_marker'
  | 'stenosis_marker'
  | 'calcium_marker'
  | 'hrp_marker'
  | 'anomalous_course_marker'
  | 'stent_graft_marker'
  | 'annulus_plane_marker'
  | 'coronary_ostium_marker'
  | 'pericardial_marker'
  | 'laa_marker'
  | 'polygon_trace';

export interface CtOverlayPoint {
  xPx: number;
  yPx: number;
}

export interface CtAnnotation {
  id: string;
  assetId: string;
  kind: CtAnnotationKind;
  label: string;
  pointsPx: CtOverlayPoint[];
  sourceWidthPx: number;
  sourceHeightPx: number;
  sliceIndex?: number | null;
  scctSegmentNumber?: number | null;
  notes?: string;
  revealsDiagnosis: boolean;
}

export interface CtReferenceMeasurement {
  id: string;
  parameter: string;
  value: number;
  unit: string;
  source: 'source_publication' | 'specialist_confirmed';
  notes?: string;
}

export interface CtMediaAsset {
  assetId: string;
  opaqueFilename: string;
  storageOrigin: CtStorageOrigin;
  mediaKind: CtMediaKind;
  mimeType: CtSupportedMimeType;
  viewLabel: string;
  acquisitionMode: CtAcquisitionModeCode;
  reconstructionView: CtReconstructionViewCode;
  anatomicalRegion: string;
  sliceIndex: number | null;
  sliceThicknessMm: number | null;
  tubeVoltageKvp: number | null;
  cardiacPhasePct: string | null;
  isCineLoop: boolean;
  frameCount: number | null;
  durationSec: number | null;
  fps: number | null;
  originalWidth: number;
  originalHeight: number;
  convertedWidth: number;
  convertedHeight: number;
  originalFileSizeBytes: number;
  fileSizeBytes: number;
  sourceChecksumSha256: string;
  checksumSha256: string;
  conversionNotes: string;
  calibrationStatus: CtCalibrationStatus;
  spatialCalibrationVerified: boolean;
  huCalibrationVerified: boolean;
  mmPerPixelX: number | null;
  mmPerPixelY: number | null;
  calibrationNotes: string;
}

export interface CtMediaProvenance {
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
  importedAtIso: string;
}

export type CtStructuredFieldStatus =
  | 'Normal'
  | 'Abnormal'
  | 'Uncertain'
  | 'Not assessed'
  | 'Not assessable'
  | 'Acquisition unavailable'
  | 'Additional imaging required';

export interface CtStructuredFieldEntry {
  status: CtStructuredFieldStatus;
  notes: string;
}

/** 35 structured Cardiac CT reporting fields aligned with SCCT & CAD-RADS 2.0 */
export type CtStructuredFieldKey =
  | 'clinicalIndication'
  | 'acquisitionProtocolAndGating'
  | 'heartRateAndPremedication'
  | 'contrastProtocolAndOpacification'
  | 'radiationDoseDlpEffectiveDose'
  | 'overallImageQualityAndArtefacts'
  | 'coronaryCalciumAgatstonTotal'
  | 'coronaryCalciumVesselBreakdown'
  | 'coronaryDominance'
  | 'coronaryOriginAndAnomalies'
  | 'leftMainArtery'
  | 'proximalLad'
  | 'midDistalLadAndDiagonals'
  | 'proximalLcxAndRamus'
  | 'distalLcxAndObtuseMarginals'
  | 'proximalRca'
  | 'midDistalRcaAndPdaPlv'
  | 'plaqueCompositionAndCalcification'
  | 'highRiskPlaqueFeatures'
  | 'overallPlaqueBurdenPGrade'
  | 'stentPatencyAndInStentRestenosis'
  | 'bypassGraftPatencyAndTouchdowns'
  | 'ctFfrOrPerfusionIschaemia'
  | 'cadRads2CompositeCategory'
  | 'aorticValveMorphologyAndCalcium'
  | 'aorticAnnulusAndRootDimensions'
  | 'coronaryOstialHeightsAndSov'
  | 'mitralTricuspidValves'
  | 'lvRvSizeWallAndFunction'
  | 'atriaAndLeftAtrialAppendage'
  | 'pulmonaryVeinsAndSepta'
  | 'thoracicAortaAndGreatVessels'
  | 'pericardiumAndEffusion'
  | 'extracardiacThoracicFindings'
  | 'clinicalImpressionAndCadRadsManagement';

export type StructuredCtInterpretation = Record<CtStructuredFieldKey, CtStructuredFieldEntry>;

export interface CtSpecialistChecklist {
  deIdentificationConfirmed: boolean;
  licenceAndAttributionConfirmed: boolean;
  samePatientAndViewVerified: boolean;
  anatomicalPlaneAndSegmentVerified: boolean;
  calibrationAndHuStatusConfirmed: boolean;
  specialistInterpretationVerified: boolean;
}

export interface CtApprovalHistoryEntry {
  timestampIso: string;
  actor: string;
  fromStatus: CardiologyContentWorkflowStatus;
  toStatus: CardiologyContentWorkflowStatus;
  note: string;
}

export interface CardiologyCtCaseRecord {
  id: string;
  caseCode: string;
  diagnosticTitle: string;
  learnerSafeTitle: string;
  category: CtDiagnosticCategory;
  difficulty: CardiologyQuestionDifficulty;
  acquisitionModesIncluded: CtAcquisitionModeCode[];
  reconstructionViewsIncluded: CtReconstructionViewCode[];
  clinicalContext: string;
  scenarioDisclosure: string;
  mediaAssets: CtMediaAsset[];
  storagePersistence: CtStoragePersistence;
  originalRecordId?: string;
  calciumScoringReady: boolean;
  quantitativeStenosisReady: boolean;
  taviMeasurementReady: boolean;
  samePatientMultiViewConfirmed: boolean;
  sourceFindings: string;
  specialistInterpretation: StructuredCtInterpretation;
  differentialDiagnoses: string[];
  referenceMeasurements: CtReferenceMeasurement[];
  annotations: CtAnnotation[];
  linkedQuestionIds: string[];
  guidelineReferenceIds: string[];
  studyReferenceIds: string[];
  provenance: CtMediaProvenance;
  technicalValidationPassed: boolean;
  specialistChecklist: CtSpecialistChecklist;
  suitableForExamination: boolean;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  reviewedBy?: string;
  reviewNotes?: string;
  version: number;
  approvalHistory: CtApprovalHistoryEntry[];
  createdBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CardiologyCtLearnerCaseDoc {
  id: string;
  caseCode: string;
  learnerSafeTitle: string;
  category: CtDiagnosticCategory;
  difficulty: CardiologyQuestionDifficulty;
  acquisitionModesIncluded: CtAcquisitionModeCode[];
  reconstructionViewsIncluded: CtReconstructionViewCode[];
  clinicalContext: string;
  scenarioDisclosure: string;
  mediaAssets: CtMediaAsset[];
  nonSpoilerAnnotations: CtAnnotation[];
  hasVerifiedSpatialHuCalibration: boolean;
  calciumScoringReady: boolean;
  quantitativeStenosisReady: boolean;
  taviMeasurementReady: boolean;
  samePatientMultiViewConfirmed: boolean;
  suitableForExamination: boolean;
  preSubmissionLicenceNote: string;
  attributionRevealsDiagnosis: boolean;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  version: number;
  updatedAtIso: string;
}

export interface CtPilotMediaManifest {
  schemaVersion: string;
  generatedAtIso: string;
  totalCases: number;
  totalAssets: number;
  cineLoopCount: number;
  staticImageCount: number;
  orderedSliceStackCount: number;
  totalStorageBytes: number;
  samePatientMultiViewCasesCount: number;
  spatiallyCalibratedCasesCount: number;
  calciumScoringReadyCasesCount: number;
  quantitativeStenosisReadyCasesCount: number;
  taviMeasurementReadyCasesCount: number;
  dicomNativeSupported: false;
  niftiNativeSupported: false;
  cases: CardiologyCtCaseRecord[];
}

export type CtQuestionDomain =
  | 'ct_imaging_anatomy_recognition'
  | 'constructed_ct_quantification'
  | 'guideline_ct_clinical_reasoning';

export type CtCurriculumCategory =
  | 'CT physics, acquisition, gating and artefacts'
  | 'Coronary anatomy, 18-segment model and anomalies'
  | 'Coronary artery calcium (Agatston) scoring'
  | 'CAD-RADS 2.0 classification and plaque burden'
  | 'Coronary plaque characterisation and HRP'
  | 'CT-FFR and functional CAD correlation'
  | 'TAVI, aortic root and structural heart CT'
  | 'Radiation dose, contrast safety and clinical pathways';

export interface CtPilotQuestionRecord {
  id: string;
  modality: 'ct';
  learnerSafeCode: string;
  ctDomain: CtQuestionDomain;
  ctCurriculumCategory: CtCurriculumCategory;
  category: string;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: string;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  mediaBasedQuestion: boolean;
  linkedCtCaseId: string | null;
  linkedCtCaseCode: string | null;
  mediaCalibrationStatus: CtCalibrationStatus;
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
  calculationCheck?: {
    calculatorType:
      | 'agatston_calcium'
      | 'cad_rads_2'
      | 'plaque_remodelling_hrp'
      | 'ct_ffr'
      | 'tavi_annulus_sizing'
      | 'tavi_sfar'
      | 'radiation_effective_dose'
      | 'contrast_safety';
    expectedValue: number | string;
    unit: string;
    tolerance?: number;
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

export interface SanitizedPreSubmissionCtQuestion {
  id: string;
  modality: 'ct';
  learnerSafeCode: string;
  ctDomain: CtQuestionDomain;
  ctCurriculumCategory: CtCurriculumCategory;
  category: string;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: string;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  mediaBasedQuestion: boolean;
  linkedCtCaseId: string | null;
  linkedCtCaseCode: string | null;
  linkedMediaAssets: CtMediaAsset[];
  mediaCalibrationStatus: CtCalibrationStatus;
  clinicalVignette: string;
  scenarioDisclosure: string;
  options: [string, string, string, string, string];
  nonSpoilerAnnotations: CtAnnotation[];
  preSubmissionLicenceNote: string;
  attributionRevealsDiagnosis: boolean;
  examinationSuitability: CtPilotQuestionRecord['examinationSuitability'];
  draftCompletenessStatus: 'complete_draft' | 'incomplete_template';
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  version: number;
  updatedAtIso: string;
}

export interface GradedCtQuestionResult {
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

export interface CtReadinessMetrics {
  authenticCtCasesImported: number;
  authenticCtMediaAssets: number;
  cineLoopsCount: number;
  staticImagesCount: number;
  orderedSliceStacksCount: number;
  availableReconstructionViews: CtReconstructionViewCode[];
  reconstructionViewDistribution: Partial<Record<CtReconstructionViewCode, number>>;
  totalMediaStorageBytes: number;
  verifiedLicencesCount: number;
  samePatientMultiViewCasesCount: number;
  spatiallyCalibratedCasesCount: number;
  calciumScoringReadyCasesCount: number;
  quantitativeStenosisReadyCasesCount: number;
  taviMeasurementReadyCasesCount: number;
  specialistReviewedCasesCount: number;
  publishedCasesCount: number;
  authoredQuestionsCount: number;
  completeDraftQuestionsCount: number;
  incompleteQuestionTemplatesCount: number;
  specialistApprovedQuestionsCount: number;
  publishedQuestionsCount: number;
  examinationEligibleQuestionsCount: number;
  blueprintTargetQuestions: number;
  byDomain: Record<CtQuestionDomain, number>;
  byDifficulty: Record<CardiologyQuestionDifficulty, number>;
  verifiedGuidelinesAddedCount: number;
  verifiedStudiesAddedCount: number;
  persistenceMode: 'starter_tier_limited_preview';
  dicomNativeSupported: false;
  niftiNativeSupported: false;
}

export type CtFirestoreSeedState =
  | 'idle'
  | 'seeding_cases'
  | 'seeding_questions'
  | 'verifying_readback'
  | 'verified'
  | 'error';

export interface CtFirestoreSeedReport {
  state: CtFirestoreSeedState;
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
