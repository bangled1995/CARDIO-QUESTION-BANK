import type {
  CardiologyContentWorkflowStatus,
  CardiologyGuidelineFramework,
  CardiologyQuestionDifficulty,
} from './cardiology.ts';

export const ANGIO_SCHEMATIC_ANATOMY_BANNER =
  'SCHEMATIC CORONARY ANATOMY — NOT A CLINICAL ANGIOGRAM.' as const;

export const ANGIO_SCHEMATIC_DISCLAIMER = ANGIO_SCHEMATIC_ANATOMY_BANNER;

export const ANGIO_SCHEMATIC_PROJECTION_BANNER =
  'EDUCATIONAL SCHEMATIC C-ARM ORIENTATION — NOT A PATIENT-SPECIFIC FLUOROSCOPIC SIMULATION.' as const;

export const ANGIO_PROJECTION_SIMULATOR_DISCLAIMER = ANGIO_SCHEMATIC_PROJECTION_BANNER;

export const ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE =
  'CONSTRUCTED EDUCATIONAL NUMERICAL SCENARIO — NOT DERIVED FROM AN AUTHENTIC CLINICAL ANGIOGRAM.' as const;

export const ANGIO_SIMULATED_CLINICAL_HISTORY_DISCLOSURE =
  'SIMULATED EDUCATIONAL CLINICAL SCENARIO — THE ANGIOGRAPHY RECORDING IS AUTHENTIC, BUT ADDITIONAL CLINICAL HISTORY IS CONSTRUCTED FOR TEACHING.' as const;

export const ANGIO_MEDIA_FREE_ANATOMY_DISCLOSURE =
  'CONSTRUCTED EDUCATIONAL CLINICAL SCENARIO — MEDIA-FREE CORONARY ANATOMY AND ANGIOGRAPHIC REASONING ITEM.' as const;

export const ANGIO_STARTER_TIER_NOTICE =
  'Firebase Starter Tier IAM Boundary: Server-side Firestore access is unavailable without service-account IAM credentials. Production learner scored examinations remain disabled; Administrator Preview uses the protected server catalog and client-authenticated Firestore seeding/readback.' as const;

export const ANGIO_TARGET_QUESTION_COUNT = 100 as const;
export const ANGIO_PILOT_TARGET_QUESTION_COUNT = 30 as const;
export const ANGIO_PILOT_MAX_STORAGE_BYTES = 50 * 1024 * 1024;

export type CoronaryDominance = 'right' | 'left' | 'codominant';
export type CoronaryDominanceType = CoronaryDominance;

export type AngioProjectionCode =
  | 'LAO_CAUDAL'
  | 'RAO_CAUDAL'
  | 'AP_CAUDAL'
  | 'LAO_CRANIAL'
  | 'RAO_CRANIAL'
  | 'AP_CRANIAL'
  | 'LEFT_LATERAL'
  | 'LAO_STRAIGHT'
  | 'RAO_STRAIGHT'
  | 'AP_STRAIGHT'
  | 'RCA_LAO'
  | 'RCA_RAO'
  | 'RCA_CRANIAL';

export type AngioProjectionId = AngioProjectionCode;

export type AngioSupportedMimeType =
  | 'video/mp4'
  | 'video/webm'
  | 'image/png'
  | 'image/jpeg';

export type AngioMediaKind = 'video' | 'image' | 'indexed_frame_sequence';

export type AngioStorageOrigin = 'bundled_pilot' | 'ephemeral_runtime_disk';
export type AngioStoragePersistence =
  | 'bundled_pilot_private_disk'
  | 'repository_backed'
  | 'ephemeral_runtime_disk';

export type AngioCalibrationStatus =
  | 'verified'
  | 'verified_physical_calibration'
  | 'uncalibrated_qualitative_only'
  | 'not_applicable';

export type AngioAnnotationKind =
  | 'culprit_lesion'
  | 'stenosis_arrow'
  | 'bifurcation_carina'
  | 'thrombus'
  | 'dissection_flap'
  | 'calcification'
  | 'aneurysm_ectasia'
  | 'collateral_channel'
  | 'stent_edge'
  | 'vessel_landmark'
  | 'region_box'
  | 'text_callout';

export interface AngioAnnotation {
  id: string;
  assetId: string;
  kind: AngioAnnotationKind;
  label: string;
  description?: string;
  /** Normalized original media coordinates [0..1] for zoom/pan/resize invariance */
  xNorm: number;
  yNorm: number;
  x2Norm?: number;
  y2Norm?: number;
  /** Optional frame-specific annotation */
  frameIndex?: number;
  /** Optional time-range annotation in seconds */
  startTimeSec?: number;
  endTimeSec?: number;
  /** Strictly stripped from pre-submission examination and learner payloads */
  revealsDiagnosis: boolean;
  color?: string;
  specialistVerified?: boolean;
  createdBy?: string;
  createdAtIso?: string;
}

export interface AngioMediaAsset {
  assetId: string;
  opaqueFilename: string;
  storageOrigin: AngioStorageOrigin;
  mediaKind: AngioMediaKind;
  mimeType: string;
  viewLabel: string;
  projectionCode: AngioProjectionCode;
  vesselFocus: string;
  stageTag?: 'pre_pci' | 'post_pci' | 'baseline' | 'diagnostic';
  width: number;
  height: number;
  durationSec: number | null;
  fps: number | null;
  verifiedFrameCount?: number;
  indexedFrameUrls?: string[];
  fileSizeBytes: number;
  checksumSha256: string;
  sourceChecksumSha256?: string;
  calibrationStatus: AngioCalibrationStatus;
  calibrated: boolean;
  mmPerPixel: number | null;
  calibrationNotes?: string;
}

export interface AngioMediaProvenance {
  datasetName: string;
  sourceUrl: string;
  sourceTitle: string;
  licence: string;
  licenceUrl?: string;
  attributionText: string;
  attributionRevealsDiagnosis: boolean;
  examinationEligibility:
    | 'exam_eligible_pending_specialist_review'
    | 'eligible_when_published'
    | 'teaching_only_attribution_reveals_diagnosis'
    | 'excluded_pending_specialist_review'
    | 'excluded_uncalibrated_measurement';
  deIdentificationVerified: boolean;
  deIdentificationNotes: string;
  importedAtIso: string;
}

export type AngioInterpretationStatus =
  | 'Normal'
  | 'Abnormal'
  | 'Not assessable'
  | 'Additional views required'
  | 'Not applicable'
  | 'not_assessable';

export interface StructuredAngioFieldValue {
  status: AngioInterpretationStatus;
  notes: string;
}

export const STRUCTURED_ANGIO_FIELD_KEYS = [
  'imageQuality',
  'angiographicProjection',
  'coronaryDominance',
  'leftMainAssessment',
  'ladAssessment',
  'diagonalBranchAssessment',
  'lcxAssessment',
  'obtuseMarginalAssessment',
  'rcaAssessment',
  'pdaPosterolateralAssessment',
  'lesionLocation',
  'lesionSeverity',
  'lesionLength',
  'calcification',
  'tortuosity',
  'bifurcationInvolvement',
  'thrombusFindings',
  'totalOcclusion',
  'collateralCirculation',
  'distalFlow',
  'previousStentsOrGrafts',
  'proceduralComplications',
  'overallConclusion',
  'furtherPhysiologyOrImaging',
  'clinicalManagementConsiderations',
] as const;

export type StructuredAngioFieldKey = (typeof STRUCTURED_ANGIO_FIELD_KEYS)[number];

export type StructuredAngioInterpretation = Record<
  StructuredAngioFieldKey,
  StructuredAngioFieldValue
> & {
  overallImpression?: StructuredAngioFieldValue;
};

export interface AngioSpecialistChecklist {
  deIdentificationConfirmed: boolean;
  licenceAndAttributionConfirmed: boolean;
  projectionAndAnatomyVerified: boolean;
  calibrationStatusConfirmed: boolean;
  clinicalInterpretationVerified: boolean;
}

export interface AngioApprovalHistoryEntry {
  timestampIso: string;
  actor: string;
  fromStatus: CardiologyContentWorkflowStatus;
  toStatus: CardiologyContentWorkflowStatus;
  note: string;
}

export interface CardiologyAngioCaseRecord {
  id: string;
  caseCode: string;
  /** Admin-only diagnostic title; NEVER exposed in learner projections */
  diagnosticTitle: string;
  learnerSafeTitle: string;
  category: string;
  difficulty: CardiologyQuestionDifficulty;
  vesselsIncluded: string[];
  projectionsIncluded: AngioProjectionCode[];
  clinicalVignette: string;
  mediaAssets: AngioMediaAsset[];
  storagePersistence: AngioStoragePersistence;
  originalRecordId: string;
  correctInterpretation: StructuredAngioInterpretation;
  differentialDiagnoses: string[];
  annotations: AngioAnnotation[];
  linkedQuestionIds: string[];
  guidelineReferenceIds: string[];
  trialReferenceIds: string[];
  provenance: AngioMediaProvenance;
  specialistChecklist: AngioSpecialistChecklist;
  suitableForExamination: boolean;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  reviewedBy?: string;
  reviewNotes?: string;
  approvalHistory: AngioApprovalHistoryEntry[];
  version: number;
  createdBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CardiologyAngioLearnerCaseDoc {
  id: string;
  caseCode: string;
  learnerSafeTitle: string;
  category: string;
  difficulty: CardiologyQuestionDifficulty;
  vesselsIncluded: string[];
  projectionsIncluded: AngioProjectionCode[];
  clinicalVignette: string;
  mediaAssets: AngioMediaAsset[];
  nonSpoilerAnnotations: AngioAnnotation[];
  isMultiView: boolean;
  hasPrePostComparison: boolean;
  preSubmissionLicenceNote: string;
  calibrationStatus: AngioCalibrationStatus;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  version: number;
  updatedAtIso: string;
}

export interface AngioPilotMediaManifest {
  schemaVersion: string;
  generatedAtIso: string;
  totalCases: number;
  totalAssets: number;
  totalVideoAssets: number;
  totalImageAssets: number;
  totalStorageBytes: number;
  ivusAuthenticMediaCount: number;
  octAuthenticMediaCount: number;
  cases: CardiologyAngioCaseRecord[];
}

export type AngioQuestionDomain =
  | 'angio_anatomy_interpretation'
  | 'constructed_physiology_calculation'
  | 'guideline_pci_revascularisation';

export type AngioCurriculumCategory = string;

export interface AngioQuestionGuidelineRef {
  guidelineId: string;
  title: string;
  organization: string;
  year: string;
  citationNote?: string;
}

export type AngioCalculatorId =
  | 'qca_diameter_area'
  | 'direct_area_stenosis'
  | 'ffr'
  | 'ifr_validated'
  | 'cfr_thermodilution'
  | 'imr'
  | 'imr_yong'
  | 'ivus_plaque_burden'
  | 'stent_expansion';

export interface AngioCalculationSpec {
  calculatorId: AngioCalculatorId;
  inputs: Record<string, number>;
  expectedValue: number;
  unit: string;
  toleranceAbs: number;
  formulaLabel: string;
}

export interface AngioPilotQuestionRecord {
  id: string;
  modality: 'angio';
  learnerSafeCode: string;
  angioDomain: AngioQuestionDomain;
  angioCurriculumCategory: AngioCurriculumCategory;
  category: string;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: string;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  mediaBasedQuestion: boolean;
  linkedAngioCaseId: string | null;
  linkedAngioCaseCode: string | null;
  mediaCalibrationStatus: AngioCalibrationStatus;
  /** Admin-only diagnostic title; strictly stripped before learner delivery */
  diagnosticTitle: string;
  clinicalVignette: string;
  scenarioDisclosure: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  pathophysiology: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  calculationSpec?: AngioCalculationSpec;
  guidelineReferences: AngioQuestionGuidelineRef[];
  trialReferenceIds: string[];
  attributionRevealsDiagnosis: boolean;
  examinationSuitability:
    | 'exam_eligible_pending_specialist_review'
    | 'eligible_when_published'
    | 'teaching_only_attribution_reveals_diagnosis'
    | 'excluded_incomplete_template'
    | 'excluded_uncalibrated_measurement';
  draftCompletenessStatus: 'complete_draft' | 'incomplete_template';
  requiresVisualFrameVerification: boolean;
  specialistVisualVerified: boolean;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  reviewedBy?: string;
  reviewNotes?: string;
  approvalHistory: AngioApprovalHistoryEntry[];
  version: number;
  createdBy: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface SanitizedPreSubmissionAngioQuestion {
  id: string;
  modality: 'angio';
  learnerSafeCode: string;
  angioDomain: AngioQuestionDomain;
  angioCurriculumCategory: AngioCurriculumCategory;
  category: string;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: string;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  mediaBasedQuestion: boolean;
  linkedAngioCaseId: string | null;
  linkedAngioCaseCode: string | null;
  linkedMediaAssets: AngioMediaAsset[];
  mediaCalibrationStatus: AngioCalibrationStatus;
  scenarioDisclosure: string;
  clinicalVignette: string;
  options: [string, string, string, string, string];
  nonSpoilerAnnotations: AngioAnnotation[];
  preSubmissionAttributionNote: string;
  attributionRevealsDiagnosis: boolean;
  examinationSuitability: AngioPilotQuestionRecord['examinationSuitability'];
  draftCompletenessStatus: 'complete_draft' | 'incomplete_template';
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  version: number;
  updatedAtIso: string;
}

export interface GradedAngioQuestionResult {
  questionId: string;
  isCorrect: boolean;
  correctIndex: 0 | 1 | 2 | 3 | 4;
  diagnosticTitle: string;
  angioDomain: AngioQuestionDomain;
  angioCurriculumCategory: AngioCurriculumCategory;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  pathophysiology: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineReferences: AngioQuestionGuidelineRef[];
  trialReferenceIds: string[];
  postSubmissionAttribution?: {
    datasetName: string;
    licence: string;
    attributionText: string;
    sourceUrl: string;
  };
  revealedAnnotations: AngioAnnotation[];
  calculationSpec?: AngioCalculationSpec;
}

export interface AngioReadinessMetrics {
  authenticAngioCasesImported: number;
  authenticAngioMediaAssets: number;
  videoAssetsCount: number;
  imageAssetsCount: number;
  totalMediaStorageBytes: number;
  calibratedCasesCount: number;
  ivusAuthenticMediaCount: number;
  octAuthenticMediaCount: number;
  specialistApprovedCasesCount: number;
  publishedCasesCount: number;
  examEligibleCasesCount: number;
  draftQuestionsAuthored: number;
  completeDraftQuestionsCount: number;
  incompleteQuestionTemplatesCount: number;
  specialistApprovedQuestionsCount: number;
  publishedQuestionsCount: number;
  blueprintTargetQuestions: number;
  byDomain: Record<AngioQuestionDomain, number>;
  byDifficulty: Record<CardiologyQuestionDifficulty, number>;
  verifiedGuidelinesAddedCount: number;
  verifiedTrialsAddedCount: number;
  persistenceMode: 'starter_tier_limited_preview';
  dicomNativeSupported: false;
}

export type AngioFirestoreSeedState =
  | 'idle'
  | 'running'
  | 'verified'
  | 'already_seeded'
  | 'partial_mismatch'
  | 'failed';

export interface AngioFirestoreSeedReport {
  state: AngioFirestoreSeedState;
  casesWritten: number;
  casesSkippedPreserved: number;
  questionsWritten: number;
  questionsSkippedPreserved: number;
  verifiedCasesInFirestore: number;
  verifiedQuestionsInFirestore: number;
  verifiedPublishedCases: number;
  verifiedPublishedQuestions: number;
  errorMessage?: string;
  completedAtIso: string;
}
