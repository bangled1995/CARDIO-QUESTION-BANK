import type { CardiologyQuestionDifficulty } from './cardiology.ts';

/**
 * Cardiology Masterclass — Phase 4A: Interactive Echocardiography Viewer Types
 *
 * Strictly distinguishes:
 * - Authentic de-identified clinical media (none shipped in Phase 4A)
 * - Non-clinical deterministic software test fixtures (clearly labelled)
 * - Calibrated vs uncalibrated media (blocking quantitative clinical calculations when uncalibrated)
 * - Protected admin case metadata vs strictly answer-free learner case projections
 */

export const ECHO_TEST_FIXTURE_BANNER =
  'SOFTWARE TEST FIXTURE — NOT A CLINICAL ECHOCARDIOGRAM.' as const;

export type EchoImagingModality =
  | '2D_TTE'
  | 'Colour_Doppler'
  | 'PW_Doppler'
  | 'CW_Doppler'
  | 'Tissue_Doppler'
  | 'M_Mode'
  | 'TOE'
  | 'Stress_Echo'
  | 'Strain_2D'
  | '3D_Echo';

export const ECHO_MODALITY_LABELS: Record<EchoImagingModality, string> = {
  '2D_TTE': '2D Transthoracic (TTE)',
  Colour_Doppler: 'Colour Flow Doppler',
  PW_Doppler: 'Pulsed-Wave (PW) Spectral Doppler',
  CW_Doppler: 'Continuous-Wave (CW) Spectral Doppler',
  Tissue_Doppler: 'Tissue Doppler Imaging (TDI)',
  M_Mode: 'M-Mode',
  TOE: 'Transoesophageal (TOE / TEE)',
  Stress_Echo: 'Stress Echocardiography',
  Strain_2D: '2D Speckle-Tracking Strain',
  '3D_Echo': '3D Echocardiography',
};

export type EchoStandardView =
  | 'Parasternal long-axis (PLAX)'
  | 'Parasternal RV inflow'
  | 'Parasternal RV outflow'
  | 'Parasternal short-axis — Great vessels / aortic valve'
  | 'Parasternal short-axis — Mitral valve'
  | 'Parasternal short-axis — Papillary muscle'
  | 'Parasternal short-axis — Apical'
  | 'Apical 4-chamber (A4C)'
  | 'Apical 5-chamber (A5C)'
  | 'Apical 2-chamber (A2C)'
  | 'Apical 3-chamber / long-axis (A3C / APLAX)'
  | 'Subcostal 4-chamber'
  | 'Subcostal IVC'
  | 'Suprasternal notch'
  | 'Spectral Doppler recording'
  | 'M-Mode trace'
  | 'TOE view'
  | 'Other / Custom';

export const ECHO_STANDARD_VIEWS: readonly EchoStandardView[] = [
  'Parasternal long-axis (PLAX)',
  'Parasternal RV inflow',
  'Parasternal RV outflow',
  'Parasternal short-axis — Great vessels / aortic valve',
  'Parasternal short-axis — Mitral valve',
  'Parasternal short-axis — Papillary muscle',
  'Parasternal short-axis — Apical',
  'Apical 4-chamber (A4C)',
  'Apical 5-chamber (A5C)',
  'Apical 2-chamber (A2C)',
  'Apical 3-chamber / long-axis (A3C / APLAX)',
  'Subcostal 4-chamber',
  'Subcostal IVC',
  'Suprasternal notch',
  'Spectral Doppler recording',
  'M-Mode trace',
  'TOE view',
  'Other / Custom',
];

export type EchoMediaKind = 'cine_video' | 'static_image' | 'indexed_frame_sequence';

export type EchoSupportedMimeType =
  | 'video/mp4'
  | 'video/webm'
  | 'image/png'
  | 'image/jpeg'
  | 'image/svg+xml'; // Permitted ONLY for deterministic non-clinical software test fixtures

export type EchoStoragePersistence =
  | 'repository_backed'
  | 'ephemeral_runtime_disk'
  | 'external_verified_storage'
  | 'in_memory_software_fixture';

export type EchoCalibrationVerificationStatus = 'verified' | 'unverified' | 'unavailable';

export interface EchoCalibratedRegionBounds {
  regionId: string;
  label: string;
  regionType: '2d_sector' | 'spectral_doppler' | 'm_mode' | 'test_grid';
  /** Coordinates in original media pixel space */
  x: number;
  y: number;
  width: number;
  height: number;
  /** Physical spacing in mm per pixel (for 2D spatial regions) */
  mmPerPixelX?: number;
  mmPerPixelY?: number;
  /** Temporal scale in ms per pixel (for spectral Doppler / M-mode sweep regions) */
  msPerPixelX?: number;
  /** Velocity scale in m/s per pixel (for spectral Doppler regions) */
  metersPerSecPerPixelY?: number;
  /** Baseline Y pixel coordinate for zero velocity (spectral Doppler) */
  baselineY?: number;
  /** Depth scale in mm per pixel (for M-mode vertical axis) */
  depthMmPerPixelY?: number;
}

export interface EchoCalibrationMetadata {
  verificationStatus: EchoCalibrationVerificationStatus;
  /** Explicit calibration regions — never assume image-wide pixel spacing covers Doppler/M-mode */
  regions: EchoCalibratedRegionBounds[];
  /** Verified frame timing (ms per frame) ONLY when frame-indexed or validated constant cadence */
  verifiedMsPerFrame?: number;
  /** Units summary for display */
  spatialUnit?: 'mm' | 'cm';
  temporalUnit?: 'ms' | 's';
  velocityUnit?: 'm/s' | 'cm/s';
  /** Provenance of calibration metadata */
  calibrationSource: string;
  verifiedBy?: string;
  verifiedAtIso?: string;
  notes?: string;
}

export type EchoFrameTimingMode =
  | 'indexed_frames'
  | 'approximate_video_seek'
  | 'static_image';

export interface EchoMediaAsset {
  /** Opaque asset ID — never leaks diagnosis or source patient identifier */
  assetId: string;
  /** Opaque stored filename (no clinical diagnosis terms) */
  opaqueFilename: string;
  /** Neutral learner-safe display label (e.g. "Clip 1 · Apical 4-chamber (A4C)") */
  neutralLabel: string;
  mediaKind: EchoMediaKind;
  mimeType: EchoSupportedMimeType;
  /** Protected streaming URL or fixture data URL */
  mediaUrl: string;
  /** For deterministic indexed frame sequences (verified frame-accurate stepping) */
  indexedFrames?: {
    frameIndex: number;
    timestampMs: number;
    dataUrl: string;
  }[];
  view: EchoStandardView;
  modality: EchoImagingModality;
  widthPx: number;
  heightPx: number;
  durationSec: number;
  frameTimingMode: EchoFrameTimingMode;
  /** Populated ONLY when reliable indexed frame count or validated metadata exists */
  verifiedFrameCount?: number;
  /** Explicit disclosure when video container may use variable framerate */
  variableFrameRatePossible: boolean;
  fileSizeBytes?: number;
  checksumSha256?: string;
  calibration: EchoCalibrationMetadata;
  /** Flags unavoidable burned-in clinical labels (disqualifies clip from exam use unless redacted) */
  hasBurnedInDiagnosticLabel: boolean;
  /** True ONLY when validated physiological timing metadata (e.g. ECG R-wave gating) exists */
  physiologicallySynchronized: boolean;
  ecgTimingReferenceAvailable: boolean;
  /** True ONLY for non-clinical Phase 4A software test fixtures */
  isSoftwareTestFixture?: boolean;
  softwareFixtureNotice?: string;
  /** Phase 4B provenance & conversion integrity metadata */
  sourceFormat?: string;
  convertedFormat?: string;
  codec?: string;
  pixelFormat?: string;
  nominalFps?: number;
  sourceChecksumSha256?: string;
  convertedChecksumSha256?: string;
  frameMappingVerified?: boolean;
  frameCountOriginal?: number;
  frameCountConverted?: number;
  hasBlankFramesDetected?: boolean;
  decodeErrorCount?: number;
  estimatedBitrateKbps?: number;
  manifestSchemaVersion?: string;
}

export interface EchoPoint2D {
  /** Coordinate strictly in original media pixel space (0..widthPx, 0..heightPx) */
  x: number;
  y: number;
}

export type EchoMeasurementTool =
  | 'point'
  | 'distance'
  | 'angle'
  | 'freehand'
  | 'polygon'
  | 'area'
  | 'time_interval'
  | 'velocity'
  | 'doppler_envelope'
  | 'endocardial_border'
  | 'ed_frame_marker'
  | 'es_frame_marker';

export interface EchoMeasurementValue {
  calibrated: boolean;
  /** Raw pixel/frame metrics always computed deterministically */
  pixelLength?: number;
  pixelArea?: number;
  angleDegrees?: number;
  /** Calibrated clinical values populated ONLY when verified calibration applies */
  distanceMm?: number;
  distanceCm?: number;
  areaCm2?: number;
  areaMm2?: number;
  timeIntervalMs?: number;
  peakVelocityMs?: number;
  vtiCm?: number;
  peakGradientMmHg?: number;
  meanGradientMmHg?: number;
  displayLabel: string;
  calibrationNotice?: string;
}

export interface EchoMeasurementOverlay {
  id: string;
  assetId: string;
  tool: EchoMeasurementTool;
  label: string;
  /** Coordinates strictly in original media pixel space */
  points: EchoPoint2D[];
  /** Frame index (when indexed_frames) or timestamp in ms */
  frameIndex?: number;
  timestampMs?: number;
  computed: EchoMeasurementValue;
  authorRole: 'learner' | 'specialist';
  /** Hidden from learner before submission when true */
  revealsAnswer?: boolean;
  createdAtIso: string;
}

export interface EchoCardiacCycleMarker {
  id: string;
  assetId: string;
  phase: 'end_diastole' | 'end_systole' | 'reference_frame';
  label: string;
  frameIndex?: number;
  timestampMs: number;
  beatNumber?: number;
  irregularRhythmNote?: string;
  authorRole: 'learner' | 'specialist';
  revealsAnswer?: boolean;
}

export type EchoAnnotationCategory =
  | 'Chamber wall / border'
  | 'Valve leaflet'
  | 'Valvular lesion'
  | 'Regurgitant jet'
  | 'Stenotic jet / Doppler envelope'
  | 'Pericardial effusion / tamponade sign'
  | 'Intracardiac mass / thrombus / vegetation'
  | 'Aortic pathology'
  | 'Wall motion abnormality'
  | 'Diastolic parameter'
  | 'Right heart strain feature'
  | 'IVC / volume status feature'
  | 'Prosthetic valve feature'
  | 'Artefact / pitfall';

export const ECHO_ANNOTATION_CATEGORIES: readonly EchoAnnotationCategory[] = [
  'Chamber wall / border',
  'Valve leaflet',
  'Valvular lesion',
  'Regurgitant jet',
  'Stenotic jet / Doppler envelope',
  'Pericardial effusion / tamponade sign',
  'Intracardiac mass / thrombus / vegetation',
  'Aortic pathology',
  'Wall motion abnormality',
  'Diastolic parameter',
  'Right heart strain feature',
  'IVC / volume status feature',
  'Prosthetic valve feature',
  'Artefact / pitfall',
];

export interface EchoAnnotation {
  id: string;
  assetId: string;
  view: EchoStandardView;
  category: EchoAnnotationCategory;
  title: string;
  description: string;
  /** Original media coordinate anchor */
  anchor: EchoPoint2D;
  /** Optional bounding shape / callout points in original media pixel space */
  shapeType: 'pin' | 'arrow' | 'box' | 'polygon';
  points?: EchoPoint2D[];
  /** Persistent across clip or restricted to specific frame/time range */
  persistence: 'persistent' | 'frame_range';
  startFrame?: number;
  endFrame?: number;
  startTimeMs?: number;
  endTimeMs?: number;
  /** MUST be hidden from learners prior to submission when true */
  revealsAnswer: boolean;
}

export type EchoFieldAssessmentStatus =
  | 'unassessed'
  | 'normal'
  | 'abnormal'
  | 'not_assessable'
  | 'not_applicable'
  | 'additional_views_required';

export interface EchoStructuredFieldEntry {
  status: EchoFieldAssessmentStatus;
  notes: string;
}

export type EchoStructuredFieldKey =
  | 'imageQualityAndViews'
  | 'lvSize'
  | 'lvWallThickness'
  | 'lvSystolicFunction'
  | 'regionalWallMotion'
  | 'lvDiastolicFunction'
  | 'rvSizeAndFunction'
  | 'leftAtrium'
  | 'rightAtrium'
  | 'aorticValve'
  | 'mitralValve'
  | 'tricuspidValve'
  | 'pulmonaryValve'
  | 'prostheticValves'
  | 'aorticRootAndAscendingAorta'
  | 'pericardium'
  | 'ivcAndRapEstimate'
  | 'estimatedPulmonaryPressures'
  | 'intracardiacMassesThrombiVegetations'
  | 'congenitalOrShuntFeatures'
  | 'keyHaemodynamicFindings'
  | 'primaryEchocardiographicDiagnosis'
  | 'differentialDiagnoses'
  | 'recommendedAdditionalViewsOrImaging'
  | 'clinicalManagementImplications';

export type StructuredEchoInterpretation = Record<EchoStructuredFieldKey, EchoStructuredFieldEntry>;

export type EchoWorkflowStatus =
  | 'Imported'
  | 'Technical Validation'
  | 'Specialist Review'
  | 'Approved'
  | 'Published'
  | 'Returned'
  | 'Rejected'
  | 'Withdrawn'
  | 'Flagged';

export interface EchoSpecialistChecklist {
  mediaPlaybackVerified: boolean;
  viewLabelsVerified: boolean;
  calibrationVerifiedOrMarkedUnavailable: boolean;
  deIdentificationVerified: boolean;
  licenceAttributionVerified: boolean;
  clinicalInterpretationVerified: boolean;
  guidelineAlignmentVerified: boolean;
  examSuitabilityConfirmed: boolean;
}

export interface EchoApprovalHistoryEntry {
  action:
    | 'imported'
    | 'technical_validated'
    | 'submitted_for_review'
    | 'approved'
    | 'published'
    | 'returned'
    | 'rejected'
    | 'withdrawn'
    | 'flagged'
    | 'metadata_updated';
  actorEmail: string;
  actorUid: string;
  timestampIso: string;
  fromStatus: EchoWorkflowStatus;
  toStatus: EchoWorkflowStatus;
  notes?: string;
}

export interface EchoProvenanceMetadata {
  originalSource: string;
  datasetId?: string;
  datasetName: string;
  datasetVersion?: string;
  sourceDoi?: string;
  sourcePageUrl?: string;
  licence: string;
  licenceUrl?: string;
  attributionText: string;
  deIdentificationStatus: 'Verified De-Identified' | 'Pending Verification' | 'Non-Clinical Software Fixture';
  specialistValidationStatus: 'Pending Specialist Validation' | 'Validated';
}

/**
 * Phase 4B: Dataset-supplied clinical reference values (protected — NEVER sent pre-submission
 * and strictly distinguished from interactive viewer measurements derived from calibrated pixels).
 */
export interface EchoDatasetReferenceMeasurements {
  measurementOrigin: 'dataset_supplied_reference';
  sourceProvenance: string;
  lvefPercent?: number;
  edvMl?: number;
  esvMl?: number;
  ivsdMm?: number;
  lviddMm?: number;
  lvpwdMm?: number;
  lvMassIndexGM2?: number;
  edFrameIndex?: number;
  esFrameIndex?: number;
  clinicalNotes?: string;
}

/**
 * Phase 4B: Imported segmentation contour (endocardial, epicardial, left atrium)
 * strictly aligned to a specific asset, view, pixel dimensions, and frame index.
 * Displayed ONLY post-submission or in authorised specialist review mode.
 */
export interface EchoSegmentationContour {
  id: string;
  assetId: string;
  view: EchoStandardView;
  structure: 'lv_endocardium' | 'lv_epicardium' | 'left_atrium' | 'rv_endocardium';
  phase: 'end_diastole' | 'end_systole' | 'reference_frame';
  frameIndex: number;
  timestampMs?: number;
  expectedWidthPx: number;
  expectedHeightPx: number;
  points: EchoPoint2D[];
  provenance: 'specialist_verified' | 'dataset_ground_truth' | 'automated_segmentation_unverified';
  sourceLabel: string;
  revealsAnswer: true;
}

export interface EchoTechnicalQcCheck {
  code: string;
  label: string;
  status: 'pass' | 'warning' | 'fail';
  detail: string;
}

export interface EchoTechnicalQcReport {
  schemaVersion: '1.0.0';
  evaluatedAtIso: string;
  /** Always false — explicitly separates automated technical QC from specialist clinical validation */
  isSpecialistClinicalValidation: false;
  passed: boolean;
  requiresManualInspection: boolean;
  blockingErrors: string[];
  warnings: string[];
  checks: EchoTechnicalQcCheck[];
}

export interface CardiologyEchoCaseRecord {
  id: string;
  /** Neutral learner-visible code (e.g. ECHO-CASE-001) — never leaks diagnosis */
  caseCode: string;
  /** Protected diagnostic title — NEVER sent to learner pre-submission */
  diagnosticTitle: string;
  /** Neutral non-diagnostic title safe for learner catalog */
  learnerSafeTitle: string;
  category: string;
  difficulty: CardiologyQuestionDifficulty;
  modalities: EchoImagingModality[];
  viewsIncluded: EchoStandardView[];
  clinicalVignette: string;
  mediaAssets: EchoMediaAsset[];
  storagePersistence: EchoStoragePersistence;
  /** Protected source record ID — admin-only, NEVER exposed to learners */
  originalRecordId?: string;
  /** Protected specialist findings & answers */
  correctInterpretation?: StructuredEchoInterpretation;
  differentialDiagnoses?: string[];
  referenceMeasurements?: EchoMeasurementOverlay[];
  referenceCycleMarkers?: EchoCardiacCycleMarker[];
  /** Phase 4B protected dataset-supplied quantitative references */
  datasetReferenceMeasurements?: EchoDatasetReferenceMeasurements;
  /** Phase 4B protected segmentation contours (shown ONLY post-submission or admin review) */
  segmentationContours?: EchoSegmentationContour[];
  /** Phase 4B automated technical QC report (distinct from specialist validation) */
  technicalQcReport?: EchoTechnicalQcReport;
  annotations: EchoAnnotation[];
  linkedQuestionIds: string[];
  guidelineReferenceIds: string[];
  escGuidance?: string;
  accAhaGuidance?: string;
  provenance: EchoProvenanceMetadata;
  specialistChecklist: EchoSpecialistChecklist;
  suitableForExamination: boolean;
  workflowStatus: EchoWorkflowStatus;
  published: boolean;
  reviewedBy?: string;
  reviewNotes?: string;
  version: number;
  approvalHistory: EchoApprovalHistoryEntry[];
  createdBy: string;
  createdAtIso: string;
  updatedAtIso: string;
  isSoftwareTestFixture?: boolean;
}

/**
 * Strictly sanitized learner-facing projection of an Echo Case.
 * Contains ZERO diagnostic titles, specialist interpretations, reference measurements,
 * dataset reference values, segmentation contours, answer-revealing annotations,
 * or original source diagnostic identifiers.
 */
export interface CardiologyEchoLearnerCaseDoc {
  id: string;
  caseCode: string;
  learnerSafeTitle: string;
  category: string;
  difficulty: CardiologyQuestionDifficulty;
  modalities: EchoImagingModality[];
  viewsIncluded: EchoStandardView[];
  clinicalVignette: string;
  mediaAssets: EchoMediaAsset[];
  /** Strictly filtered to annotations with revealsAnswer === false */
  nonSpoilerAnnotations: EchoAnnotation[];
  suitableForExamination: boolean;
  attributionText: string;
  licence: string;
  /** Phase 4B neutral catalog filtering metadata (zero diagnostic leakage) */
  datasetName: string;
  hasVerifiedCalibration: boolean;
  hasReferenceMeasurementsAvailable: boolean;
  isMultiView: boolean;
  hasCineLoop: boolean;
  hasStaticImage: boolean;
  workflowStatus: 'Published' | EchoWorkflowStatus;
  published: boolean;
  version: number;
  updatedAtIso: string;
}

export interface EchoViewerAdjustments {
  brightness: number; // 50..150, default 100
  contrast: number; // 50..150, default 100
  grayscale: boolean; // default false
}

export interface EchoMediaCacheStats {
  entryCount: number;
  maxEntries: number;
  estimatedBytes: number;
  maxBytes: number;
  revokedCount: number;
}

// ============================================================================
// PHASE 4B: ECHO DATASET REGISTRY, ASSET MANIFEST & IMPORT GOVERNANCE TYPES
// ============================================================================

export type EchoDatasetVerificationStatus =
  | 'Verified and eligible'
  | 'Restricted'
  | 'Pending verification'
  | 'Access unavailable'
  | 'Rejected';

export interface EchoDatasetLicenceBreakdown {
  codeLicence: string;
  metadataLicence: string;
  clinicalMediaLicence: string;
  modelWeightsLicence?: string;
  redistributionPermitted: boolean;
  commercialUsePermitted: boolean;
  derivativeConversionPermitted: boolean;
  registrationOrDuaRequired: boolean;
}

export interface EchoDatasetRegistryEntry {
  datasetId: string;
  datasetName: string;
  sourceInstitution: string;
  officialUrl: string;
  publicationReference: string;
  doi: string;
  licenceType: string;
  licenceBreakdown: EchoDatasetLicenceBreakdown;
  attributionRequirement: string;
  deIdentificationSummary: string;
  redistributionPermissions: string;
  accessMethod: string;
  fileFormats: string[];
  modalitiesIncluded: EchoImagingModality[];
  viewsIncluded: EchoStandardView[];
  approxRecordingCount: string;
  resolutionSummary: string;
  frameRateSummary: string;
  calibrationAvailability: string;
  labelsOrMeasurementsIncluded: string;
  knownLimitations: string[];
  verificationStatus: EchoDatasetVerificationStatus;
  verificationDate: string;
  manualOwnerAcquisitionGuide?: string;
}

export interface EchoAssetManifestRecord {
  schemaVersion: '1.0.0';
  assetId: string;
  caseId: string;
  opaqueFilename: string;
  datasetId: string;
  originalSourceRecordId: string;
  sourceFormat: string;
  convertedFormat: string;
  mimeType: EchoSupportedMimeType;
  mediaKind: EchoMediaKind;
  modality: EchoImagingModality;
  view: EchoStandardView;
  widthPx: number;
  heightPx: number;
  durationSec: number;
  frameCount?: number;
  nominalFps?: number;
  variableFrameRatePossible: boolean;
  fileSizeBytes: number;
  sourceChecksumSha256: string;
  convertedChecksumSha256: string;
  calibration: EchoCalibrationMetadata;
  segmentationReferenceAvailable: boolean;
  measurementReferenceAvailable: boolean;
  deIdentificationStatus: EchoProvenanceMetadata['deIdentificationStatus'];
  licence: string;
  licenceUrl?: string;
  attributionText: string;
  storagePersistence: EchoStoragePersistence;
  importTimestampIso: string;
  technicalQcStatus: 'pass' | 'needs_manual_inspection' | 'fail';
  specialistValidationStatus: EchoProvenanceMetadata['specialistValidationStatus'];
  workflowStatus: EchoWorkflowStatus;
  published: boolean;
}

export interface EchoImportHistoryEntry {
  importId: string;
  timestampIso: string;
  actorEmail: string;
  datasetId: string;
  mode: 'curated_pilot_manifest' | 'admin_file_upload' | 'admin_csv_metadata' | 'admin_segmentation_import';
  requestedCount: number;
  importedCount: number;
  duplicateSkippedCount: number;
  rejectedCount: number;
  convertedViaFfmpegCount: number;
  notes: string;
}

export interface EchoPilotMediaManifest {
  schemaVersion: '1.0.0';
  generatedAtIso: string;
  pilotDatasetId: string;
  totalCases: number;
  totalAssets: number;
  totalCineLoops: number;
  totalStaticImages: number;
  totalBytes: number;
  storageBudgetLimitBytes: number;
  storagePersistence: 'repository_backed';
  assets: EchoAssetManifestRecord[];
  cases: CardiologyEchoCaseRecord[];
}

