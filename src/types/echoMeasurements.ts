import type {
  EchoImagingModality,
  EchoMeasurementTool,
  EchoPoint2D,
  EchoStandardView,
} from './echo.ts';

/**
 * Cardiology Masterclass — Phase 4C: Echocardiography Measurements,
 * Doppler & Haemodynamic Laboratory Types
 *
 * Design invariants:
 * - Strictly separates numerical calculation outputs from clinical severity classification.
 * - Never generates a diagnostic classification from an invalid or incomplete calculation.
 * - Preserves provenance distinction across manual entry, learner caliper measurement,
 *   dataset reference value, specialist-confirmed reference value, and derived calculation.
 * - Preserves full internal IEEE-754 floating-point precision; rounding occurs only on display.
 */

export type EchoCalculationDomainId =
  | 'lv-function'
  | 'chamber-quantification'
  | 'rv-function'
  | 'doppler-haemodynamics'
  | 'aortic-stenosis'
  | 'mitral-stenosis'
  | 'valvular-regurgitation'
  | 'pulmonary-pressure'
  | 'diastolic-function'
  | 'advanced-strain';

export type EchoMeasurementSourceOrigin =
  | 'manual_entry'
  | 'learner_caliper'
  | 'dataset_reference'
  | 'specialist_confirmed'
  | 'derived_calculation';

export type EchoValidationIssueSeverity =
  | 'impossible_input'
  | 'missing_required'
  | 'assumption_violation'
  | 'clinical_unusual_warning';

export interface EchoCalculationValidationIssue {
  code: string;
  field?: string;
  severity: EchoValidationIssueSeverity;
  message: string;
}

export interface EchoCalculationStep {
  label: string;
  expression: string;
  valueDisplay: string;
  rawValue?: number;
  unit?: string;
}

export interface EchoGuidelineReferenceNote {
  guidelineId: string;
  title: string;
  organization: string;
  year: number;
  doi: string;
  sectionOrTable: string;
  status: 'Current' | 'Superseded (Historical Comparison)';
  applicablePopulation: string;
}

export interface EchoClinicalClassification {
  categoryLabel: string;
  severityTier: 'normal' | 'borderline' | 'mild' | 'moderate' | 'severe' | 'indeterminate' | 'pathway_required';
  summary: string;
  guidelineId: string;
  guidelineCitation: string;
  requiresMultiparametricConfirmation: boolean;
  caveats: string[];
}

export interface EchoCalculationResult<TMetrics extends object = Record<string, unknown>> {
  calculatorId: string;
  calculatorName: string;
  domain: EchoCalculationDomainId;
  clinicalIndication: string;
  formulaText: string;
  /** True ONLY when all required inputs pass mathematical & physical validity checks */
  valid: boolean;
  /** Separates blocking errors (impossible_input / missing_required) from non-blocking warnings */
  issues: EchoCalculationValidationIssue[];
  /** Preserves full unrounded precision internally */
  metrics: TMetrics | null;
  /** Rounded display-formatted summary strings */
  displayMetrics: {
    key: string;
    label: string;
    valueDisplay: string;
    unit: string;
    referenceRange?: string;
  }[];
  /** Explicit step-by-step educational derivation */
  steps: EchoCalculationStep[];
  /** Strictly null when !valid — NEVER emits a diagnostic classification from invalid inputs */
  classification: EchoClinicalClassification | null;
  assumptions: string[];
  limitations: string[];
  guidelineReferences: EchoGuidelineReferenceNote[];
}

/**
 * Caliper-to-Calculator provenance payload passed from InteractiveEchoViewer
 * directly into EchoCalculationLaboratory without overwriting learner records.
 */
export interface EchoCaliperHandoffPayload {
  handoffId: string;
  sourceCaseId: string;
  sourceAssetId: string;
  imagingView: EchoStandardView;
  modality: EchoImagingModality;
  tool: EchoMeasurementTool;
  frameIndex?: number;
  timestampMs?: number;
  coordinatesPx: EchoPoint2D[];
  calibrationReference: string;
  calibrationVerified: boolean;
  measurementOrigin: EchoMeasurementSourceOrigin;
  authorRole: 'learner' | 'specialist';
  validationStatus: 'unvalidated_learner_trace' | 'specialist_validated' | 'software_fixture_verified';
  /** Raw unrounded primary numeric value and explicit unit */
  value: number;
  unit: 'mm' | 'cm' | 'cm2' | 'ms' | 'm/s' | 'cm/s' | 'mmHg' | 'deg';
  secondaryMetrics?: {
    peakVelocityMs?: number;
    vtiCm?: number;
    peakGradientMmHg?: number;
    meanGradientMmHg?: number;
    timeIntervalMs?: number;
    areaCm2?: number;
  };
  label: string;
  createdAtIso: string;
}

/**
 * Section 3: Reconciliation of existing Phase 4B clinical cases without downloading or fabricating data.
 */
export interface EchoClinicalCaseReconciliationEntry {
  caseId: string;
  caseCode: string;
  learnerSafeTitle: string;
  category: string;
  assetCount: number;
  viewsAvailable: EchoStandardView[];
  modalitiesAvailable: EchoImagingModality[];
  hasVerifiedSpatialCalibration: boolean;
  hasVerifiedTemporalCalibration: boolean;
  hasVerifiedDopplerCalibration: boolean;
  isMultiView: boolean;
  samePatientLinkageConfirmed: boolean;
  samePatientLinkageNote: string;
  biplaneA4cA2cPairAvailable: boolean;
  hasOriginalReferenceMeasurements: boolean;
  hasSpecialistConfirmedMeasurements: boolean;
  hasEdEsFrameReferences: boolean;
  suitableForQualitativeInterpretation: boolean;
  suitableForQuantitativeMeasurements: boolean;
  suitableForScoredMeasurementExam: boolean;
  blockingReasonsForScoring: string[];
  licenceSummary: string;
}

/**
 * Section 21: Parameter-specific clinically justified acceptance tolerances.
 * Arbitrary universal percentage tolerances are prohibited.
 */
export type EchoChallengeParameterKey =
  | 'lvidd_mm'
  | 'lvids_mm'
  | 'ivsd_mm'
  | 'pwtd_mm'
  | 'lvot_diameter_mm'
  | 'lv_area_cm2'
  | 'lv_edv_ml'
  | 'lv_esv_ml'
  | 'lvef_percent'
  | 'rv_basal_mm'
  | 'rv_fac_percent'
  | 'tapse_mm'
  | 'doppler_vmax_ms'
  | 'doppler_vti_cm'
  | 'mean_gradient_mmhg'
  | 'ava_cm2'
  | 'pht_ms'
  | 'mva_cm2'
  | 'pisa_radius_mm'
  | 'eroa_cm2'
  | 'rvol_ml'
  | 'rvsp_mmhg'
  | 'e_e_prime_ratio'
  | 'wmsi';

export interface EchoParameterToleranceSpec {
  parameterKey: EchoChallengeParameterKey;
  label: string;
  domain: EchoCalculationDomainId;
  unit: string;
  /** Absolute tolerance (± value in unit) */
  absoluteTolerance: number;
  /** Optional relative tolerance cap only where clinically appropriate (e.g. volumes) */
  relativeTolerancePercent?: number;
  requiresCalibratedMedia: boolean;
  clinicalJustification: string;
  guidelineId: string;
}

export interface EchoMeasurementChallengeAttemptResult {
  parameterKey: EchoChallengeParameterKey;
  scorable: boolean;
  blockingReasons: string[];
  passed: boolean | null;
  learnerValue: number;
  referenceValue: number | null;
  absoluteError: number | null;
  relativeErrorPercent: number | null;
  appliedToleranceDescription: string;
  measurementMethod: string;
  feedbackSummary: string;
}

/**
 * Section 23: Specialist Measurement Validation metadata attached to an Echo Case
 */
export interface EchoSpecialistMeasurementReferenceItem {
  id: string;
  assetId: string;
  parameterKey: EchoChallengeParameterKey;
  label: string;
  referenceValue: number;
  unit: string;
  methodDocumentation: string;
  acceptanceToleranceAbs: number;
  frameIndex?: number;
  timestampMs?: number;
  specialistValidated: boolean;
  validatedBy?: string;
  validatedAtIso?: string;
  guidelineId: string;
  notes?: string;
}

/**
 * Section 19: Saved calculation snapshot & generated flashcard (stored in cm_* namespace)
 */
export interface EchoSavedCalculationRecord {
  id: string;
  savedAtIso: string;
  calculatorId: string;
  calculatorName: string;
  domain: EchoCalculationDomainId;
  isConstructedExample: boolean;
  sourceCaseId?: string;
  sourceAssetId?: string;
  inputsSummary: Record<string, string | number | boolean>;
  resultSummary: string;
  classificationLabel?: string;
  formulaText: string;
  guidelineIds: string[];
}

export interface EchoCalculationFlashcard {
  id: string;
  createdAtIso: string;
  domain: EchoCalculationDomainId;
  front: string;
  back: string;
  formula: string;
  guidelineCitation: string;
}

/**
 * Section 10: Calibrated Spectral Doppler Envelope Integration Types
 */
export interface DopplerVelocitySample {
  timeSec: number;
  signedVelocityMs: number;
  absVelocityMs: number;
  instantaneousGradientMmHg: number;
}

export interface DopplerEnvelopeIntegrationMetrics {
  peakVelocityMs: number;
  signedPeakVelocityMs: number;
  flowDirection: 'positive_toward_probe' | 'negative_away_from_probe' | 'bidirectional';
  meanVelocityMs: number;
  vtiCm: number;
  durationMs: number;
  peakGradientMmHg: number;
  /** True time-averaged mean gradient: (1/T) ∫ 4 v(t)² dt — NEVER 4 × Vmean² */
  meanGradientMmHg: number;
  /** Exposed purely for educational contrast demonstrating why 4 × Vmean² underestimates mean ΔP */
  incorrectFourTimesVmeanSquaredMmHg: number;
  sampleCount: number;
  beatsAveraged: number;
}

/**
 * Section 5: Simpson's Biplane Method of Disks Types
 */
export interface SimpsonsPlaneTraceInput {
  assetId: string;
  patientLinkageId: string;
  view: 'Apical 4-chamber (A4C)' | 'Apical 2-chamber (A2C)';
  phase: 'end_diastole' | 'end_systole';
  frameIndex?: number;
  timestampMs?: number;
  calibrationVerified: boolean;
  mmPerPixelX: number;
  mmPerPixelY: number;
  /** Closed or semi-closed endocardial contour in original media pixel coordinates */
  endocardialPointsPx: EchoPoint2D[];
  /** Explicit apex point (pixel space); defaults to point farthest from mitral annular midpoint */
  apexPointPx?: EchoPoint2D;
  /** Mitral annular hinge points (pixel space); defaults to first and last contour points */
  annulusPoint1Px?: EchoPoint2D;
  annulusPoint2Px?: EchoPoint2D;
}

export interface SimpsonsDiskSlice {
  diskIndex: number;
  diameterPlaneACm: number;
  diameterPlaneBCm: number;
  diskThicknessCm: number;
  diskVolumeMl: number;
}

/**
 * Section 17: 16/17-Segment Wall Motion Score & GLS Bull's-Eye Types
 */
export type LvSegmentWallMotionScore = 1 | 2 | 3 | 4 | 'not_assessable';

export interface LvSegmentDefinition {
  segmentNumber: number; // 1..17
  name: string;
  level: 'Basal' | 'Mid' | 'Apical' | 'Apex';
  typicalCoronaryTerritory: 'LAD' | 'RCA' | 'LCx';
}

export interface EchoHaemodynamicScenario {
  id: string;
  title: string;
  clinicalContext: string;
  explicitNotice: 'CONSTRUCTED EDUCATIONAL NUMERICAL SCENARIO — NOT DERIVED FROM THE 19 AUTHENTIC CLINICAL CASES.';
  patientSex: 'male' | 'female';
  heightCm: number;
  weightKg: number;
  heartRateBpm: number;
  rhythm: 'sinus' | 'atrial_fibrillation';
  lvefPercent: number;
  edvMl: number;
  esvMl: number;
  lvotDiameterMm: number;
  lvotVtiCm: number;
  avVmaxMs?: number;
  avMeanGradientMmHg?: number;
  avVtiCm?: number;
  trVmaxMs?: number;
  ivcDiameterMm?: number;
  ivcCollapseOver50?: boolean;
  mechanicallyVentilated?: boolean;
  rvotOrPvObstruction?: boolean;
  mitralECmS?: number;
  mitralACmS?: number;
  septalEPrimeCmS?: number;
  lateralEPrimeCmS?: number;
  laviMlM2?: number;
  larsPercent?: number;
  tapseMm?: number;
  rvFacPercent?: number;
  rvSPrimeCmS?: number;
  pisaRadiusMm?: number;
  aliasingVelocityCmS?: number;
  mrPeakVelocityMs?: number;
  mrVtiCm?: number;
  mrVenaContractaMm?: number;
  learningObjective: string;
}
