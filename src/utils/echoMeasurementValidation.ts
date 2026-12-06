import { CARDIOLOGY_GUIDELINE_BY_ID } from '../data/cardiologyGuidelinesRegistry.ts';
import type { CardiologyEchoCaseRecord, EchoMediaAsset } from '../types/echo.ts';
import type {
  EchoCalculationValidationIssue,
  EchoChallengeParameterKey,
  EchoClinicalCaseReconciliationEntry,
  EchoGuidelineReferenceNote,
  EchoMeasurementChallengeAttemptResult,
  EchoParameterToleranceSpec,
} from '../types/echoMeasurements.ts';

/**
 * Cardiology Masterclass — Phase 4C: Numerical Safety, Unit Conversion,
 * Parameter-Specific Tolerances, Multi-View Linkage & Pilot Media Reconciliation
 *
 * Guarantees:
 * - Never substitutes 0 for missing/empty values.
 * - Distinguishes impossible mathematical inputs from clinically unusual pathological values
 *   (pathological values trigger warnings without being rejected).
 * - Preserves full IEEE-754 floating-point precision internally; rounds strictly for display.
 * - Enforces clinically justified parameter-specific tolerances (never arbitrary universal %).
 */

export function isFinitePositive(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v) && v > 0;
}

export function isFiniteNonNegative(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0;
}

export function isFiniteNumber(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v);
}

/** Display-only rounding helper — NEVER used inside intermediate mathematical steps */
export function formatMetric(value: number, decimals = 1): string {
  if (!Number.isFinite(value)) return '—';
  return value.toFixed(decimals);
}

// ============================================================================
// DETERMINISTIC UNIT CONVERSION HELPERS (Full internal precision preserved)
// ============================================================================

export function mmToCm(mm: number): number {
  return mm / 10;
}

export function cmToMm(cm: number): number {
  return cm * 10;
}

export function cmToM(cm: number): number {
  return cm / 100;
}

export function mToCm(m: number): number {
  return m * 100;
}

export function cmPerSecToMPerSec(cmPerSec: number): number {
  return cmPerSec / 100;
}

export function mPerSecToCmPerSec(mPerSec: number): number {
  return mPerSec * 100;
}

export function msToSec(ms: number): number {
  return ms / 1000;
}

export function secToMs(sec: number): number {
  return sec * 1000;
}

export function mlToLiters(ml: number): number {
  return ml / 1000;
}

export function inchesToCm(inches: number): number {
  return inches * 2.54;
}

export function poundsToKg(lb: number): number {
  return lb * 0.45359237;
}

/**
 * Safely validates a required positive numeric input.
 * Rejects undefined/null/NaN/Infinity/<=0 without substituting zero.
 */
export function validateRequiredPositive(
  value: number | null | undefined,
  field: string,
  label: string,
  issues: EchoCalculationValidationIssue[],
  plausibleRange?: { min: number; max: number; unit: string }
): value is number {
  if (value === undefined || value === null || (typeof value === 'number' && Number.isNaN(value))) {
    issues.push({
      code: `MISSING_${field.toUpperCase()}`,
      field,
      severity: 'missing_required',
      message: `${label} is required (missing values are never substituted with zero).`,
    });
    return false;
  }
  if (!Number.isFinite(value)) {
    issues.push({
      code: `NON_FINITE_${field.toUpperCase()}`,
      field,
      severity: 'impossible_input',
      message: `${label} must be a finite numeric value.`,
    });
    return false;
  }
  if (value <= 0) {
    issues.push({
      code: `NON_POSITIVE_${field.toUpperCase()}`,
      field,
      severity: 'impossible_input',
      message: `${label} must be strictly greater than zero (received ${value}).`,
    });
    return false;
  }
  if (plausibleRange && (value < plausibleRange.min || value > plausibleRange.max)) {
    issues.push({
      code: `UNUSUAL_${field.toUpperCase()}`,
      field,
      severity: 'clinical_unusual_warning',
      message: `${label} (${value} ${plausibleRange.unit}) lies outside typical adult ranges (${plausibleRange.min}–${plausibleRange.max} ${plausibleRange.unit}). Verify units and measurement placement; plausible extreme pathology is still computed.`,
    });
  }
  return true;
}

/**
 * Safely validates an optional positive numeric input (if provided, must be finite > 0).
 */
export function validateOptionalPositive(
  value: number | null | undefined,
  field: string,
  label: string,
  issues: EchoCalculationValidationIssue[],
  plausibleRange?: { min: number; max: number; unit: string }
): value is number {
  if (value === undefined || value === null) return false;
  return validateRequiredPositive(value, field, label, issues, plausibleRange);
}

/**
 * Safely validates a required non-negative numeric input (e.g. RAP = 0 or proximal velocity = 0).
 */
export function validateRequiredNonNegative(
  value: number | null | undefined,
  field: string,
  label: string,
  issues: EchoCalculationValidationIssue[],
  plausibleRange?: { min: number; max: number; unit: string }
): value is number {
  if (value === undefined || value === null || (typeof value === 'number' && Number.isNaN(value))) {
    issues.push({
      code: `MISSING_${field.toUpperCase()}`,
      field,
      severity: 'missing_required',
      message: `${label} is required.`,
    });
    return false;
  }
  if (!Number.isFinite(value)) {
    issues.push({
      code: `NON_FINITE_${field.toUpperCase()}`,
      field,
      severity: 'impossible_input',
      message: `${label} must be a finite number.`,
    });
    return false;
  }
  if (value < 0) {
    issues.push({
      code: `NEGATIVE_${field.toUpperCase()}`,
      field,
      severity: 'impossible_input',
      message: `${label} cannot be negative (received ${value}).`,
    });
    return false;
  }
  if (plausibleRange && (value < plausibleRange.min || value > plausibleRange.max)) {
    issues.push({
      code: `UNUSUAL_${field.toUpperCase()}`,
      field,
      severity: 'clinical_unusual_warning',
      message: `${label} (${value} ${plausibleRange.unit}) is outside usual physiological bounds (${plausibleRange.min}–${plausibleRange.max} ${plausibleRange.unit}). Confirm entry accuracy.`,
    });
  }
  return true;
}

export function hasBlockingValidationErrors(issues: EchoCalculationValidationIssue[]): boolean {
  return issues.some(
    (i) => i.severity === 'impossible_input' || i.severity === 'missing_required'
  );
}

/**
 * Resolves a verified guideline record from CARDIOLOGY_GUIDELINE_BY_ID without fabricating citations.
 */
export function buildVerifiedGuidelineNote(
  guidelineId: string,
  sectionOrTable: string
): EchoGuidelineReferenceNote {
  const g = CARDIOLOGY_GUIDELINE_BY_ID[guidelineId];
  if (!g) {
    throw new Error(`Unverified guideline ID referenced in echo calculation engine: ${guidelineId}`);
  }
  return {
    guidelineId: g.id,
    title: g.title,
    organization: g.organization,
    year: g.publicationYear,
    doi: g.doi ?? 'Official guideline publication',
    sectionOrTable,
    status: g.superseded ? 'Superseded (Historical Comparison)' : 'Current',
    applicablePopulation: g.applicablePopulation,
  };
}

// ============================================================================
// SECTION 5: MULTI-VIEW SAME-PATIENT LINKAGE GUARD FOR SIMPSON'S BIPLANE
// ============================================================================

export function validatePairedBiplaneViews(params: {
  planeAPatientId?: string;
  planeBPatientId?: string;
  planeAView: string;
  planeBView: string;
  planeACalibrated: boolean;
  planeBCalibrated: boolean;
  samePatientConfirmed: boolean;
}): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!params.samePatientConfirmed) {
    errors.push(
      'Biplane Simpson calculation blocked: paired A4C and A2C views do not have confirmed same-patient provenance linkage.'
    );
  }
  if (
    !params.planeAPatientId ||
    !params.planeBPatientId ||
    params.planeAPatientId.trim() !== params.planeBPatientId.trim()
  ) {
    errors.push(
      'Biplane Simpson calculation blocked: Plane A and Plane B belong to different or unlinked patient identifiers and cannot be combined.'
    );
  }
  const views = new Set([params.planeAView, params.planeBView]);
  if (!views.has('Apical 4-chamber (A4C)') || !views.has('Apical 2-chamber (A2C)')) {
    errors.push(
      'Biplane Simpson requires one Apical 4-chamber (A4C) view and one orthogonal Apical 2-chamber (A2C) view.'
    );
  }
  if (!params.planeACalibrated || !params.planeBCalibrated) {
    errors.push(
      'Biplane Simpson calculation blocked: verified spatial calibration (mm/px) is required for BOTH A4C and A2C views.'
    );
  }
  return { valid: errors.length === 0, errors };
}

// ============================================================================
// SECTION 21: CLINICALLY JUSTIFIED PARAMETER-SPECIFIC ACCEPTANCE TOLERANCES
// ============================================================================

export const ECHO_MEASUREMENT_TOLERANCES: Record<
  EchoChallengeParameterKey,
  EchoParameterToleranceSpec
> = {
  lvidd_mm: {
    parameterKey: 'lvidd_mm',
    label: 'LV Internal Diameter in Diastole (LVIDd)',
    domain: 'chamber-quantification',
    unit: 'mm',
    absoluteTolerance: 2.0,
    requiresCalibratedMedia: true,
    clinicalJustification: 'Inter-observer linear PLAX caliper reproducibility (~±2 mm per ASE/EACVI 2015).',
    guidelineId: 'ase-eacvi-2015-chamber-quantification',
  },
  lvids_mm: {
    parameterKey: 'lvids_mm',
    label: 'LV Internal Diameter in Systole (LVIDs)',
    domain: 'lv-function',
    unit: 'mm',
    absoluteTolerance: 2.0,
    requiresCalibratedMedia: true,
    clinicalJustification: 'Inter-observer linear systolic caliper reproducibility (±2 mm).',
    guidelineId: 'ase-eacvi-2015-chamber-quantification',
  },
  ivsd_mm: {
    parameterKey: 'ivsd_mm',
    label: 'Interventricular Septal Thickness (IVSd)',
    domain: 'chamber-quantification',
    unit: 'mm',
    absoluteTolerance: 1.5,
    requiresCalibratedMedia: true,
    clinicalJustification: 'Small wall-thickness errors propagate cubically into linear LV mass; ±1.5 mm limit applied.',
    guidelineId: 'ase-eacvi-2015-chamber-quantification',
  },
  pwtd_mm: {
    parameterKey: 'pwtd_mm',
    label: 'Posterior Wall Thickness (PWTd)',
    domain: 'chamber-quantification',
    unit: 'mm',
    absoluteTolerance: 1.5,
    requiresCalibratedMedia: true,
    clinicalJustification: 'Tighter ±1.5 mm tolerance due to RWT and cubic LV mass sensitivity.',
    guidelineId: 'ase-eacvi-2015-chamber-quantification',
  },
  lvot_diameter_mm: {
    parameterKey: 'lvot_diameter_mm',
    label: 'LVOT Diameter',
    domain: 'doppler-haemodynamics',
    unit: 'mm',
    absoluteTolerance: 1.0,
    requiresCalibratedMedia: true,
    clinicalJustification: 'LVOT diameter is squared in CSA = π(D/2)²; ±1.0 mm tolerance (~10% CSA impact) is critical.',
    guidelineId: 'ase-eacvi-2017-aortic-stenosis',
  },
  lv_area_cm2: {
    parameterKey: 'lv_area_cm2',
    label: 'LV Endocardial Area',
    domain: 'lv-function',
    unit: 'cm²',
    absoluteTolerance: 2.0,
    relativeTolerancePercent: 8,
    requiresCalibratedMedia: true,
    clinicalJustification: 'Endocardial planimetry area tolerance ±2.0 cm² (or 8% for dilated chambers).',
    guidelineId: 'ase-eacvi-2015-chamber-quantification',
  },
  lv_edv_ml: {
    parameterKey: 'lv_edv_ml',
    label: 'LV End-Diastolic Volume (EDV)',
    domain: 'lv-function',
    unit: 'mL',
    absoluteTolerance: 12.0,
    relativeTolerancePercent: 10,
    requiresCalibratedMedia: true,
    clinicalJustification: '2D biplane Simpson inter-observer EDV variability (~±10% / ±12 mL).',
    guidelineId: 'ase-eacvi-2015-chamber-quantification',
  },
  lv_esv_ml: {
    parameterKey: 'lv_esv_ml',
    label: 'LV End-Systolic Volume (ESV)',
    domain: 'lv-function',
    unit: 'mL',
    absoluteTolerance: 8.0,
    relativeTolerancePercent: 10,
    requiresCalibratedMedia: true,
    clinicalJustification: '2D biplane Simpson inter-observer ESV variability (~±10% / ±8 mL).',
    guidelineId: 'ase-eacvi-2015-chamber-quantification',
  },
  lvef_percent: {
    parameterKey: 'lvef_percent',
    label: 'Left Ventricular Ejection Fraction (LVEF)',
    domain: 'lv-function',
    unit: '%',
    absoluteTolerance: 5.0,
    requiresCalibratedMedia: false,
    clinicalJustification: 'Standard 2D echocardiography inter-observer LVEF reproducibility (±5 percentage points).',
    guidelineId: 'ase-eacvi-2015-chamber-quantification',
  },
  rv_basal_mm: {
    parameterKey: 'rv_basal_mm',
    label: 'RV Basal Diameter (RVD1)',
    domain: 'rv-function',
    unit: 'mm',
    absoluteTolerance: 3.0,
    requiresCalibratedMedia: true,
    clinicalJustification: 'RV-focused A4C basal diameter inter-observer tolerance (±3.0 mm).',
    guidelineId: 'ase-2025-right-heart-ph',
  },
  rv_fac_percent: {
    parameterKey: 'rv_fac_percent',
    label: 'RV Fractional Area Change (RV FAC)',
    domain: 'rv-function',
    unit: '%',
    absoluteTolerance: 5.0,
    requiresCalibratedMedia: false,
    clinicalJustification: 'RV FAC inter-observer tolerance (±5 percentage points around 35% threshold).',
    guidelineId: 'ase-2025-right-heart-ph',
  },
  tapse_mm: {
    parameterKey: 'tapse_mm',
    label: 'TAPSE',
    domain: 'rv-function',
    unit: 'mm',
    absoluteTolerance: 2.0,
    requiresCalibratedMedia: true,
    clinicalJustification: 'M-mode tricuspid annular excursion reproducibility (±2.0 mm around 17 mm threshold).',
    guidelineId: 'ase-2025-right-heart-ph',
  },
  doppler_vmax_ms: {
    parameterKey: 'doppler_vmax_ms',
    label: 'Spectral Doppler Peak Velocity (Vmax)',
    domain: 'doppler-haemodynamics',
    unit: 'm/s',
    absoluteTolerance: 0.15,
    requiresCalibratedMedia: true,
    clinicalJustification: 'Peak envelope placement reproducibility (±0.15 m/s; larger errors distort 4V² quadratically).',
    guidelineId: 'ase-eacvi-2017-aortic-stenosis',
  },
  doppler_vti_cm: {
    parameterKey: 'doppler_vti_cm',
    label: 'Velocity-Time Integral (VTI)',
    domain: 'doppler-haemodynamics',
    unit: 'cm',
    absoluteTolerance: 2.0,
    relativeTolerancePercent: 8,
    requiresCalibratedMedia: true,
    clinicalJustification: 'Modal spectral envelope tracing reproducibility (±2.0 cm or 8% for high-velocity jets).',
    guidelineId: 'ase-eacvi-2017-aortic-stenosis',
  },
  mean_gradient_mmhg: {
    parameterKey: 'mean_gradient_mmhg',
    label: 'Mean Transvalvular Pressure Gradient',
    domain: 'doppler-haemodynamics',
    unit: 'mmHg',
    absoluteTolerance: 3.0,
    relativeTolerancePercent: 8,
    requiresCalibratedMedia: true,
    clinicalJustification: 'Time-averaged instantaneous gradient reproducibility (±3 mmHg or 8%).',
    guidelineId: 'ase-eacvi-2017-aortic-stenosis',
  },
  ava_cm2: {
    parameterKey: 'ava_cm2',
    label: 'Aortic Valve Area (AVA)',
    domain: 'aortic-stenosis',
    unit: 'cm²',
    absoluteTolerance: 0.12,
    requiresCalibratedMedia: false,
    clinicalJustification: 'Continuity-equation AVA reproducibility around the 1.0 cm² severe cutoff (±0.12 cm²).',
    guidelineId: 'ase-eacvi-2017-aortic-stenosis',
  },
  pht_ms: {
    parameterKey: 'pht_ms',
    label: 'Mitral Pressure Half-Time (PHT)',
    domain: 'mitral-stenosis',
    unit: 'ms',
    absoluteTolerance: 15.0,
    requiresCalibratedMedia: true,
    clinicalJustification: 'Deceleration slope caliper placement tolerance (±15 ms).',
    guidelineId: 'eae-ase-2009-valve-stenosis',
  },
  mva_cm2: {
    parameterKey: 'mva_cm2',
    label: 'Mitral Valve Area (MVA)',
    domain: 'mitral-stenosis',
    unit: 'cm²',
    absoluteTolerance: 0.15,
    requiresCalibratedMedia: false,
    clinicalJustification: 'MVA tolerance (±0.15 cm² around 1.5 cm² severity threshold).',
    guidelineId: 'eae-ase-2009-valve-stenosis',
  },
  pisa_radius_mm: {
    parameterKey: 'pisa_radius_mm',
    label: 'PISA Radius (r)',
    domain: 'valvular-regurgitation',
    unit: 'mm',
    absoluteTolerance: 1.0,
    requiresCalibratedMedia: true,
    clinicalJustification: 'PISA radius is squared in 2πr² × Va; ±1.0 mm tolerance is mandatory.',
    guidelineId: 'ase-2017-native-regurgitation',
  },
  eroa_cm2: {
    parameterKey: 'eroa_cm2',
    label: 'Effective Regurgitant Orifice Area (EROA)',
    domain: 'valvular-regurgitation',
    unit: 'cm²',
    absoluteTolerance: 0.05,
    requiresCalibratedMedia: false,
    clinicalJustification: 'Clinical EROA grading reproducibility around 0.20–0.40 cm² cutoffs (±0.05 cm²).',
    guidelineId: 'ase-2017-native-regurgitation',
  },
  rvol_ml: {
    parameterKey: 'rvol_ml',
    label: 'Regurgitant Volume (RVol)',
    domain: 'valvular-regurgitation',
    unit: 'mL',
    absoluteTolerance: 8.0,
    requiresCalibratedMedia: false,
    clinicalJustification: 'Regurgitant volume reproducibility around 30–60 mL grading cutoffs (±8 mL).',
    guidelineId: 'ase-2017-native-regurgitation',
  },
  rvsp_mmhg: {
    parameterKey: 'rvsp_mmhg',
    label: 'Estimated RVSP / PASP',
    domain: 'pulmonary-pressure',
    unit: 'mmHg',
    absoluteTolerance: 4.0,
    requiresCalibratedMedia: false,
    clinicalJustification: 'Combined TR gradient and IVC RAP estimate tolerance (±4 mmHg).',
    guidelineId: 'ase-2025-right-heart-ph',
  },
  e_e_prime_ratio: {
    parameterKey: 'e_e_prime_ratio',
    label: 'Average E/e′ Ratio',
    domain: 'diastolic-function',
    unit: 'ratio',
    absoluteTolerance: 1.0,
    requiresCalibratedMedia: false,
    clinicalJustification: 'E/e′ reproducibility around the 14 cutoff (±1.0 unit).',
    guidelineId: 'ase-2025-diastolic-function',
  },
  wmsi: {
    parameterKey: 'wmsi',
    label: 'Wall Motion Score Index (WMSI)',
    domain: 'advanced-strain',
    unit: 'index',
    absoluteTolerance: 0.12,
    requiresCalibratedMedia: false,
    clinicalJustification: 'Corresponds to ±2 single-grade segment differences across 16–17 segments (±0.12).',
    guidelineId: 'ase-eacvi-2015-chamber-quantification',
  },
};

/**
 * Evaluates a learner measurement challenge attempt strictly enforcing Section 21 gates:
 * - Calibrated media verified (where parameter requires calibrated media)
 * - Specialist-validated reference measurement present
 * - Documented measurement method present
 * - Parameter-specific tolerance applied
 */
export function evaluateEchoMeasurementAttempt(params: {
  parameterKey: EchoChallengeParameterKey;
  learnerValue: number;
  referenceValue: number | null | undefined;
  mediaCalibrationVerified: boolean;
  specialistValidated: boolean;
  measurementMethod?: string;
  customAbsoluteTolerance?: number;
}): EchoMeasurementChallengeAttemptResult {
  const spec = ECHO_MEASUREMENT_TOLERANCES[params.parameterKey];
  const blockingReasons: string[] = [];

  if (!Number.isFinite(params.learnerValue)) {
    blockingReasons.push('Learner measurement must be a finite numerical value.');
  }
  if (spec.requiresCalibratedMedia && !params.mediaCalibrationVerified) {
    blockingReasons.push(
      `Scoring blocked: ${spec.label} requires verified clinical media calibration.`
    );
  }
  if (!params.specialistValidated) {
    blockingReasons.push(
      'Scoring blocked: reference measurement has not been validated by a specialist reviewer.'
    );
  }
  if (params.referenceValue === null || params.referenceValue === undefined || !Number.isFinite(params.referenceValue)) {
    blockingReasons.push('Scoring blocked: no specialist-validated reference value is recorded.');
  }
  if (!params.measurementMethod || params.measurementMethod.trim().length < 5) {
    blockingReasons.push('Scoring blocked: measurement methodology is not documented.');
  }

  const appliedAbsTol =
    typeof params.customAbsoluteTolerance === 'number' && params.customAbsoluteTolerance > 0
      ? params.customAbsoluteTolerance
      : spec.absoluteTolerance;

  const tolDesc = spec.relativeTolerancePercent
    ? `±${appliedAbsTol} ${spec.unit} (or ±${spec.relativeTolerancePercent}%, whichever is clinically applicable)`
    : `±${appliedAbsTol} ${spec.unit}`;

  if (blockingReasons.length > 0) {
    return {
      parameterKey: params.parameterKey,
      scorable: false,
      blockingReasons,
      passed: null,
      learnerValue: params.learnerValue,
      referenceValue:
        typeof params.referenceValue === 'number' && Number.isFinite(params.referenceValue)
          ? params.referenceValue
          : null,
      absoluteError: null,
      relativeErrorPercent: null,
      appliedToleranceDescription: tolDesc,
      measurementMethod: params.measurementMethod || 'Undocumented',
      feedbackSummary: blockingReasons.join(' '),
    };
  }

  const refVal = params.referenceValue as number;
  const absErr = Math.abs(params.learnerValue - refVal);
  const relErrPct = refVal !== 0 ? (absErr / Math.abs(refVal)) * 100 : 0;

  const effectiveAllowedAbs = spec.relativeTolerancePercent
    ? Math.max(appliedAbsTol, (Math.abs(refVal) * spec.relativeTolerancePercent) / 100)
    : appliedAbsTol;

  const passed = absErr <= effectiveAllowedAbs + 1e-9;

  return {
    parameterKey: params.parameterKey,
    scorable: true,
    blockingReasons: [],
    passed,
    learnerValue: params.learnerValue,
    referenceValue: refVal,
    absoluteError: absErr,
    relativeErrorPercent: relErrPct,
    appliedToleranceDescription: tolDesc,
    measurementMethod: params.measurementMethod!,
    feedbackSummary: passed
      ? `Within clinical acceptance tolerance (${tolDesc}). Error: ${absErr.toFixed(2)} ${spec.unit}.`
      : `Outside clinical acceptance tolerance (${tolDesc}). Measured ${params.learnerValue.toFixed(2)} vs validated reference ${refVal.toFixed(2)} ${spec.unit} (error ${absErr.toFixed(2)} ${spec.unit}).`,
  };
}

// ============================================================================
// SECTION 3: EXISTING CLINICAL MEDIA RECONCILIATION (ZERO FABRICATION)
// ============================================================================

function assetHasSpatialCalibration(a: EchoMediaAsset): boolean {
  return (
    a.calibration?.verificationStatus === 'verified' &&
    a.calibration.regions.some(
      (r) => typeof r.mmPerPixelX === 'number' && r.mmPerPixelX > 0 && typeof r.mmPerPixelY === 'number' && r.mmPerPixelY > 0
    )
  );
}

function assetHasTemporalCalibration(a: EchoMediaAsset): boolean {
  return (
    a.calibration?.verificationStatus === 'verified' &&
    (typeof a.calibration.verifiedMsPerFrame === 'number' && a.calibration.verifiedMsPerFrame > 0 ||
      a.calibration.regions.some((r) => typeof r.msPerPixelX === 'number' && r.msPerPixelX > 0))
  );
}

function assetHasDopplerCalibration(a: EchoMediaAsset): boolean {
  return (
    a.calibration?.verificationStatus === 'verified' &&
    a.calibration.regions.some(
      (r) =>
        typeof r.metersPerSecPerPixelY === 'number' &&
        r.metersPerSecPerPixelY > 0 &&
        typeof r.baselineY === 'number' &&
        Number.isFinite(r.baselineY)
    )
  );
}

/**
 * Reconciles a clinical echo case's actual calibration, provenance linkage, and measurement-exam
 * eligibility strictly from stored metadata without ever inventing missing calibration or references.
 */
export function reconcileEchoCaseReadiness(
  record: CardiologyEchoCaseRecord
): EchoClinicalCaseReconciliationEntry {
  const assets = record.mediaAssets || [];
  const hasSpatial = assets.some(assetHasSpatialCalibration);
  const hasTemporal = assets.some(assetHasTemporalCalibration);
  const hasDoppler = assets.some(assetHasDopplerCalibration);
  const isMultiView = assets.length > 1;

  // Multi-view same-patient linkage confirmation:
  // Only confirmed when source provenance explicitly ties all clips to a single case-report DOI/patient
  // (e.g. ECHO-PILOT-019 Dencker & Missios 2009 PMC2642766 S1 & S2 from the same single-patient report).
  let samePatientLinkageConfirmed = false;
  let samePatientLinkageNote = 'Single-view recording.';
  if (isMultiView) {
    const hasSingleCaseReportDoi =
      record.provenance.sourceDoi === '10.1186/1476-7120-7-4' &&
      record.id === 'echo_case_pilot_019';
    if (hasSingleCaseReportDoi) {
      samePatientLinkageConfirmed = true;
      samePatientLinkageNote =
        'Confirmed same-patient multi-view case report (Dencker & Missios 2009, Cardiovascular Ultrasound DOI 10.1186/1476-7120-7-4, PMC 2642766: S1 PLAX & S2 A4C).';
    } else {
      samePatientLinkageConfirmed = false;
      samePatientLinkageNote =
        'Same-patient linkage across clips is NOT confirmed by source provenance; display clips as independent teaching views only.';
    }
  }

  const viewsSet = new Set(assets.map((a) => a.view));
  const biplaneA4cA2cPairAvailable =
    samePatientLinkageConfirmed &&
    viewsSet.has('Apical 4-chamber (A4C)') &&
    viewsSet.has('Apical 2-chamber (A2C)') &&
    hasSpatial;

  const hasOriginalRef = Boolean(
    record.datasetReferenceMeasurements &&
      Object.values(record.datasetReferenceMeasurements).some((v) => typeof v === 'number')
  );
  const hasSpecialistRef =
    record.provenance.specialistValidationStatus === 'Validated' &&
    Array.isArray(record.referenceMeasurements) &&
    record.referenceMeasurements.length > 0;
  const hasEdEsRefs =
    Array.isArray(record.referenceCycleMarkers) &&
    record.referenceCycleMarkers.some((m) => m.phase === 'end_diastole') &&
    record.referenceCycleMarkers.some((m) => m.phase === 'end_systole');

  const blockingReasonsForScoring: string[] = [];
  if (!hasSpatial && !hasDoppler) {
    blockingReasonsForScoring.push('No verified spatial or spectral Doppler calibration.');
  }
  if (!hasSpecialistRef) {
    blockingReasonsForScoring.push('No specialist-validated reference measurements recorded.');
  }
  if (record.provenance.specialistValidationStatus !== 'Validated') {
    blockingReasonsForScoring.push('Case is pending specialist clinical review.');
  }
  if (record.provenance.deIdentificationStatus !== 'Verified De-Identified') {
    blockingReasonsForScoring.push('Visual de-identification verification still pending.');
  }

  return {
    caseId: record.id,
    caseCode: record.caseCode,
    learnerSafeTitle: record.learnerSafeTitle,
    category: record.category,
    assetCount: assets.length,
    viewsAvailable: record.viewsIncluded,
    modalitiesAvailable: record.modalities,
    hasVerifiedSpatialCalibration: hasSpatial,
    hasVerifiedTemporalCalibration: hasTemporal,
    hasVerifiedDopplerCalibration: hasDoppler,
    isMultiView,
    samePatientLinkageConfirmed,
    samePatientLinkageNote,
    biplaneA4cA2cPairAvailable,
    hasOriginalReferenceMeasurements: hasOriginalRef,
    hasSpecialistConfirmedMeasurements: hasSpecialistRef,
    hasEdEsFrameReferences: hasEdEsRefs,
    suitableForQualitativeInterpretation: true,
    suitableForQuantitativeMeasurements: hasSpatial || hasDoppler,
    suitableForScoredMeasurementExam: blockingReasonsForScoring.length === 0,
    blockingReasonsForScoring,
    licenceSummary: record.provenance.licence,
  };
}
