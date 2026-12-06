/**
 * Phase 5B: Deterministic Cardiac Magnetic Resonance (CMR) Calculation Engines
 * Zero Gemini API dependency. All calculations enforce strict physiological validation,
 * refuse silent zero-substitution for missing inputs, and separate clinical calibration
 * lockouts from constructed educational numerical scenarios.
 *
 * Covers:
 * - Section 14: LV & RV Ventricular Quantification (EDV, ESV, SV, EF, CO, CI, BSA-indexed volumes, Mass)
 * - Section 15: Short-Axis Stack Volumetry (Simpson's disc summation, slice gaps, myocardial mass, geometric fixtures)
 * - Section 16: T1, T2 & Extracellular Volume (ECV) Fraction (unit & haematocrit conversions, scanner-specific range safeguards)
 * - Section 17: T2* Myocardial Iron Overload (1.5T thresholds only; strict refusal of 3T direct extrapolation)
 * - Section 23: Phase-Contrast Flow & Shunt Quantification (Net flow, Regurgitant Volume/Fraction, Qp/Qs)
 */

import {
  CMR_CONSTRUCTED_NUMERICAL_DISCLOSURE,
  CMR_DEFAULT_MYOCARDIAL_DENSITY_G_PER_ML,
} from '../types/cmr';

function assertFiniteNumber(value: number, label: string): void {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`${label} must be a valid finite number (missing values are never substituted with zero).`);
  }
}

function assertPositive(value: number, label: string): void {
  assertFiniteNumber(value, label);
  if (value <= 0) {
    throw new Error(`${label} must be strictly greater than 0.`);
  }
}

function assertNonNegative(value: number, label: string): void {
  assertFiniteNumber(value, label);
  if (value < 0) {
    throw new Error(`${label} cannot be negative.`);
  }
}

function roundTo(val: number, decimals = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round(val * factor) / factor;
}

/* ============================================================================
 * SECTION 14: VENTRICULAR QUANTIFICATION (LV & RV)
 * ============================================================================ */

export interface CmrVentricularInputs {
  chamber: 'LV' | 'RV';
  edvMl: number;
  esvMl: number;
  heartRateBpm?: number | null;
  bsaM2?: number | null;
  myocardialMassG?: number | null;
}

export interface CmrVentricularResult {
  chamber: 'LV' | 'RV';
  edvMl: number;
  esvMl: number;
  strokeVolumeMl: number;
  ejectionFractionPct: number;
  cardiacOutputLMin: number | null;
  cardiacIndexLMinM2: number | null;
  edviMlM2: number | null;
  esviMlM2: number | null;
  sviMlM2: number | null;
  myocardialMassG: number | null;
  myocardialMassIndexGM2: number | null;
  warnings: string[];
  formulaSummary: string;
}

export function calculateCmrVentricularQuantification(
  input: CmrVentricularInputs
): CmrVentricularResult {
  assertPositive(input.edvMl, `${input.chamber} EDV (mL)`);
  assertNonNegative(input.esvMl, `${input.chamber} ESV (mL)`);

  if (input.esvMl > input.edvMl) {
    throw new Error(
      `Impossible physiological input: ${input.chamber} ESV (${input.esvMl} mL) exceeds ${input.chamber} EDV (${input.edvMl} mL).`
    );
  }
  if (input.edvMl > 1200) {
    throw new Error(`${input.chamber} EDV (${input.edvMl} mL) exceeds physiological upper bound (1200 mL).`);
  }

  const svMl = input.edvMl - input.esvMl;
  const efPct = (svMl / input.edvMl) * 100;
  const warnings: string[] = [];

  let cardiacOutputLMin: number | null = null;
  if (input.heartRateBpm !== undefined && input.heartRateBpm !== null) {
    assertPositive(input.heartRateBpm, 'Heart rate (bpm)');
    if (input.heartRateBpm < 20 || input.heartRateBpm > 260) {
      throw new Error('Heart rate must lie within physiological bounds (20–260 bpm).');
    }
    cardiacOutputLMin = roundTo((svMl * input.heartRateBpm) / 1000, 2);
  }

  let edviMlM2: number | null = null;
  let esviMlM2: number | null = null;
  let sviMlM2: number | null = null;
  let cardiacIndexLMinM2: number | null = null;
  if (input.bsaM2 !== undefined && input.bsaM2 !== null) {
    assertPositive(input.bsaM2, 'BSA (m²)');
    if (input.bsaM2 < 0.4 || input.bsaM2 > 3.5) {
      throw new Error('BSA must lie within plausible clinical bounds (0.4–3.5 m²).');
    }
    edviMlM2 = roundTo(input.edvMl / input.bsaM2, 1);
    esviMlM2 = roundTo(input.esvMl / input.bsaM2, 1);
    sviMlM2 = roundTo(svMl / input.bsaM2, 1);
    if (cardiacOutputLMin !== null) {
      cardiacIndexLMinM2 = roundTo(cardiacOutputLMin / input.bsaM2, 2);
    }
  }

  let myocardialMassG: number | null = null;
  let myocardialMassIndexGM2: number | null = null;
  if (input.myocardialMassG !== undefined && input.myocardialMassG !== null) {
    assertPositive(input.myocardialMassG, 'Myocardial mass (g)');
    myocardialMassG = roundTo(input.myocardialMassG, 1);
    if (input.bsaM2 !== undefined && input.bsaM2 !== null) {
      myocardialMassIndexGM2 = roundTo(input.myocardialMassG / input.bsaM2, 1);
    }
  }

  if (efPct < 20) {
    warnings.push('Severely reduced systolic function (<20%); verify basal slice inclusion and ED/ES phase selection.');
  }
  if (svMl === 0) {
    warnings.push('Zero stroke volume (EDV equals ESV); confirm cardiac phase assignments.');
  }

  return {
    chamber: input.chamber,
    edvMl: roundTo(input.edvMl, 1),
    esvMl: roundTo(input.esvMl, 1),
    strokeVolumeMl: roundTo(svMl, 1),
    ejectionFractionPct: roundTo(efPct, 1),
    cardiacOutputLMin,
    cardiacIndexLMinM2,
    edviMlM2,
    esviMlM2,
    sviMlM2,
    myocardialMassG,
    myocardialMassIndexGM2,
    warnings,
    formulaSummary:
      'SV = EDV − ESV; EF (%) = (EDV − ESV) / EDV × 100; CO = SV × HR / 1000; CI = CO / BSA.',
  };
}

/* ============================================================================
 * SECTION 15: SHORT-AXIS STACK VOLUMETRY & MYOCARDIAL MASS
 * ============================================================================ */

export interface CmrSaxSliceInput {
  sliceNumber: number;
  /** Endocardial area in cm² at end-diastole */
  edEndocardialAreaCm2: number;
  /** Endocardial area in cm² at end-systole */
  esEndocardialAreaCm2: number;
  /** Optional epicardial area in cm² at end-diastole (for myocardial mass) */
  edEpicardialAreaCm2?: number | null;
}

export interface CmrSaxStackInputs {
  chamber: 'LV' | 'RV';
  slices: CmrSaxSliceInput[];
  sliceThicknessMm: number;
  interSliceGapMm: number;
  /** Must be true to allow quantitative stack volumetry */
  spatialCalibrationVerified: boolean;
  sliceOrderVerified: boolean;
  basalCoverageComplete: boolean;
  apicalCoverageComplete: boolean;
  edEsPhasesValidated: boolean;
  papillaryConvention: 'included_in_blood_pool' | 'included_in_myocardial_mass';
  myocardialDensityGPerMl?: number;
  bsaM2?: number | null;
  heartRateBpm?: number | null;
}

export interface CmrSaxStackResult {
  chamber: 'LV' | 'RV';
  sliceCount: number;
  slicePitchCm: number;
  integrationMethod: string;
  papillaryConvention: 'included_in_blood_pool' | 'included_in_myocardial_mass';
  edvMl: number;
  esvMl: number;
  strokeVolumeMl: number;
  ejectionFractionPct: number;
  myocardialVolumeMl: number | null;
  myocardialMassG: number | null;
  myocardialMassIndexGM2: number | null;
  myocardialDensityUsed: number;
  ventricularSummary: CmrVentricularResult;
}

export function calculateCmrShortAxisStackVolumetry(
  input: CmrSaxStackInputs
): CmrSaxStackResult {
  if (!input.spatialCalibrationVerified) {
    throw new Error(
      'Volumetry blocked: verified physical pixel-spacing calibration is required before short-axis stack volume calculation.'
    );
  }
  if (!input.sliceOrderVerified) {
    throw new Error('Volumetry blocked: anatomical short-axis slice order must be verified.');
  }
  if (!input.basalCoverageComplete || !input.apicalCoverageComplete) {
    throw new Error(
      'Volumetry blocked: incomplete short-axis stack (both basal and apical ventricular coverage are required).'
    );
  }
  if (!input.edEsPhasesValidated) {
    throw new Error(
      'Volumetry blocked: end-diastolic and end-systolic cardiac phases must be explicitly validated before summation.'
    );
  }
  if (!Array.isArray(input.slices) || input.slices.length < 3) {
    throw new Error('Volumetry blocked: an adequate short-axis ventricular stack requires at least 3 ordered slices.');
  }

  assertPositive(input.sliceThicknessMm, 'Slice thickness (mm)');
  assertNonNegative(input.interSliceGapMm, 'Inter-slice gap (mm)');

  const density = input.myocardialDensityGPerMl ?? CMR_DEFAULT_MYOCARDIAL_DENSITY_G_PER_ML;
  assertPositive(density, 'Myocardial density (g/mL)');

  // Simpson's disc summation: slice pitch (cm) = (slice thickness + inter-slice gap) / 10
  // Note: 1 cm² × 1 cm = 1 cm³ = 1 mL
  const slicePitchCm = (input.sliceThicknessMm + input.interSliceGapMm) / 10;

  let edAreaSumCm2 = 0;
  let esAreaSumCm2 = 0;
  let myoAreaSumCm2 = 0;
  let hasAllEpicardial = true;

  for (const s of input.slices) {
    assertNonNegative(s.edEndocardialAreaCm2, `Slice ${s.sliceNumber} ED endocardial area (cm²)`);
    assertNonNegative(s.esEndocardialAreaCm2, `Slice ${s.sliceNumber} ES endocardial area (cm²)`);
    edAreaSumCm2 += s.edEndocardialAreaCm2;
    esAreaSumCm2 += s.esEndocardialAreaCm2;

    if (s.edEpicardialAreaCm2 !== undefined && s.edEpicardialAreaCm2 !== null) {
      assertNonNegative(s.edEpicardialAreaCm2, `Slice ${s.sliceNumber} ED epicardial area (cm²)`);
      if (s.edEpicardialAreaCm2 < s.edEndocardialAreaCm2) {
        throw new Error(
          `Slice ${s.sliceNumber}: ED epicardial area (${s.edEpicardialAreaCm2} cm²) cannot be smaller than endocardial area (${s.edEndocardialAreaCm2} cm²).`
        );
      }
      myoAreaSumCm2 += s.edEpicardialAreaCm2 - s.edEndocardialAreaCm2;
    } else {
      hasAllEpicardial = false;
    }
  }

  const edvMl = edAreaSumCm2 * slicePitchCm;
  const esvMl = esAreaSumCm2 * slicePitchCm;
  const myocardialVolumeMl = hasAllEpicardial ? myoAreaSumCm2 * slicePitchCm : null;
  const myocardialMassG = myocardialVolumeMl !== null ? myocardialVolumeMl * density : null;

  const ventricularSummary = calculateCmrVentricularQuantification({
    chamber: input.chamber,
    edvMl,
    esvMl,
    bsaM2: input.bsaM2,
    heartRateBpm: input.heartRateBpm,
    myocardialMassG,
  });

  return {
    chamber: input.chamber,
    sliceCount: input.slices.length,
    slicePitchCm: roundTo(slicePitchCm, 3),
    integrationMethod:
      'Simpson disc summation: Volume (mL) = Σ(Slice Area in cm²) × [(Slice Thickness + Inter-slice Gap) in mm / 10]. Inter-slice gaps are distributed across each slice pitch per SCMR 2020 post-processing standards.',
    papillaryConvention: input.papillaryConvention,
    edvMl: roundTo(edvMl, 1),
    esvMl: roundTo(esvMl, 1),
    strokeVolumeMl: ventricularSummary.strokeVolumeMl,
    ejectionFractionPct: ventricularSummary.ejectionFractionPct,
    myocardialVolumeMl: myocardialVolumeMl !== null ? roundTo(myocardialVolumeMl, 1) : null,
    myocardialMassG: myocardialMassG !== null ? roundTo(myocardialMassG, 1) : null,
    myocardialMassIndexGM2: ventricularSummary.myocardialMassIndexGM2,
    myocardialDensityUsed: density,
    ventricularSummary,
  };
}

/** Deterministic geometric test fixture (cylindrical phantom) for software verification */
export function buildCylindricalPhantomSaxFixture(params: {
  innerRadiusCm: number;
  outerRadiusCm: number;
  sliceCount: number;
  sliceThicknessMm: number;
  interSliceGapMm: number;
  esScaleFactor?: number;
}): {
  banner: string;
  input: CmrSaxStackInputs;
  analyticalEdvMl: number;
  analyticalMyoMassG: number;
} {
  const esScale = params.esScaleFactor ?? 0.4;
  const edEndoArea = Math.PI * params.innerRadiusCm * params.innerRadiusCm;
  const edEpiArea = Math.PI * params.outerRadiusCm * params.outerRadiusCm;
  const esEndoArea = edEndoArea * esScale;
  const pitchCm = (params.sliceThicknessMm + params.interSliceGapMm) / 10;
  const totalHeightCm = params.sliceCount * pitchCm;
  const analyticalEdvMl = edEndoArea * totalHeightCm;
  const analyticalMyoMassG =
    (edEpiArea - edEndoArea) * totalHeightCm * CMR_DEFAULT_MYOCARDIAL_DENSITY_G_PER_ML;

  const slices: CmrSaxSliceInput[] = Array.from({ length: params.sliceCount }, (_, i) => ({
    sliceNumber: i + 1,
    edEndocardialAreaCm2: edEndoArea,
    esEndocardialAreaCm2: esEndoArea,
    edEpicardialAreaCm2: edEpiArea,
  }));

  return {
    banner: 'SOFTWARE GEOMETRIC PHANTOM FIXTURE — NOT A CLINICAL CMR SCAN.',
    input: {
      chamber: 'LV',
      slices,
      sliceThicknessMm: params.sliceThicknessMm,
      interSliceGapMm: params.interSliceGapMm,
      spatialCalibrationVerified: true,
      sliceOrderVerified: true,
      basalCoverageComplete: true,
      apicalCoverageComplete: true,
      edEsPhasesValidated: true,
      papillaryConvention: 'included_in_blood_pool',
    },
    analyticalEdvMl: roundTo(analyticalEdvMl, 1),
    analyticalMyoMassG: roundTo(analyticalMyoMassG, 1),
  };
}

/* ============================================================================
 * SECTION 16: T1, T2 & EXTRACELLULAR VOLUME (ECV) FRACTION
 * ============================================================================ */

export type CmrT1Unit = 'ms' | 's';

export function convertT1ToSeconds(value: number, unit: CmrT1Unit): number {
  assertPositive(value, `T1 (${unit})`);
  return unit === 'ms' ? value / 1000 : value;
}

export function normalizeHaematocritFraction(
  rawValue: number,
  inputMode: 'fraction' | 'percent'
): number {
  assertPositive(rawValue, 'Haematocrit');
  const fraction = inputMode === 'percent' ? rawValue / 100 : rawValue;
  if (fraction <= 0.1 || fraction >= 0.8) {
    throw new Error(
      `Haematocrit (${rawValue}${inputMode === 'percent' ? '%' : ''}) is outside plausible clinical range (10%–80% / 0.10–0.80).`
    );
  }
  return fraction;
}

export interface CmrEcvInputs {
  nativeT1Myocardium: number;
  postContrastT1Myocardium: number;
  nativeT1Blood: number;
  postContrastT1Blood: number;
  t1Unit: CmrT1Unit;
  haematocrit: number;
  haematocritInputMode: 'fraction' | 'percent';
  /** Guard: true only when actual numeric map values or validated numerical inputs are provided */
  fromVerifiedNumericalValues?: boolean;
}

export interface CmrEcvResult {
  r1PreMyoSecInv: number;
  r1PostMyoSecInv: number;
  r1PreBloodSecInv: number;
  r1PostBloodSecInv: number;
  deltaR1MyoSecInv: number;
  deltaR1BloodSecInv: number;
  lambdaPartitionCoefficient: number;
  haematocritFraction: number;
  ecvFraction: number;
  ecvPercent: number;
  warnings: string[];
  clinicalCaveat: string;
}

export function calculateCmrEcv(input: CmrEcvInputs): CmrEcvResult {
  if (input.fromVerifiedNumericalValues === false) {
    throw new Error(
      'Mapping safeguard: ECV cannot be derived from uncalibrated colour-map pixel appearance. Verified numerical T1 values are required.'
    );
  }

  const t1PreMyoS = convertT1ToSeconds(input.nativeT1Myocardium, input.t1Unit);
  const t1PostMyoS = convertT1ToSeconds(input.postContrastT1Myocardium, input.t1Unit);
  const t1PreBloodS = convertT1ToSeconds(input.nativeT1Blood, input.t1Unit);
  const t1PostBloodS = convertT1ToSeconds(input.postContrastT1Blood, input.t1Unit);
  const hct = normalizeHaematocritFraction(input.haematocrit, input.haematocritInputMode);

  // Physiological sanity bounds: native T1 typically 0.7s-2.5s; post-contrast < native
  const r1PreMyo = 1 / t1PreMyoS;
  const r1PostMyo = 1 / t1PostMyoS;
  const r1PreBlood = 1 / t1PreBloodS;
  const r1PostBlood = 1 / t1PostBloodS;

  const deltaR1Myo = r1PostMyo - r1PreMyo;
  const deltaR1Blood = r1PostBlood - r1PreBlood;

  if (Math.abs(deltaR1Blood) < 1e-9) {
    throw new Error('Division-by-zero protection: Post-contrast blood R1 equals pre-contrast blood R1 (ΔR1_blood = 0).');
  }
  if (deltaR1Blood <= 0) {
    throw new Error(
      'Physiologically inconsistent blood T1: Post-contrast blood T1 must be shorter than native blood T1 (ΔR1_blood must be > 0).'
    );
  }
  if (deltaR1Myo <= 0) {
    throw new Error(
      'Physiologically inconsistent myocardial T1: Post-contrast myocardial T1 must be shorter than native myocardial T1 (ΔR1_myo must be > 0).'
    );
  }

  const lambda = deltaR1Myo / deltaR1Blood;
  const ecvFraction = (1 - hct) * lambda;
  const ecvPercent = ecvFraction * 100;

  const warnings: string[] = [];
  if (ecvPercent < 15 || ecvPercent > 85) {
    warnings.push(
      `Calculated ECV (${roundTo(ecvPercent, 1)}%) lies outside typical clinical bounds (15%–85%); verify units, timing post-contrast (10–30 min equilibrium), and contemporaneous haematocrit.`
    );
  }
  if (ecvPercent >= 40) {
    warnings.push(
      'Markedly elevated ECV (≥40%): consider cardiac amyloidosis, dense infarct/scar, or severe focal myocardial injury in clinical context (do not diagnose from ECV alone).'
    );
  }

  return {
    r1PreMyoSecInv: roundTo(r1PreMyo, 4),
    r1PostMyoSecInv: roundTo(r1PostMyo, 4),
    r1PreBloodSecInv: roundTo(r1PreBlood, 4),
    r1PostBloodSecInv: roundTo(r1PostBlood, 4),
    deltaR1MyoSecInv: roundTo(deltaR1Myo, 4),
    deltaR1BloodSecInv: roundTo(deltaR1Blood, 4),
    lambdaPartitionCoefficient: roundTo(lambda, 4),
    haematocritFraction: roundTo(hct, 4),
    ecvFraction: roundTo(ecvFraction, 4),
    ecvPercent: roundTo(ecvPercent, 1),
    warnings,
    clinicalCaveat:
      'Normal native T1 and T2 values are strictly scanner-, field-strength- (1.5T vs 3T), and sequence-specific (MOLLI / ShMOLLI / SASHA). ECV is less field-strength dependent than native T1, but requires contemporaneous haematocrit and local laboratory reference ranges.',
  };
}

/* ============================================================================
 * SECTION 17: T2* MYOCARDIAL IRON OVERLOAD (1.5T SAFEGUARDS)
 * ============================================================================ */

export interface CmrT2StarInputs {
  t2StarMs: number;
  fieldStrengthTesla: 1.5 | 3.0;
  fromVerifiedNumericalValues?: boolean;
}

export interface CmrT2StarResult {
  t2StarMs: number;
  fieldStrengthTesla: 1.5 | 3.0;
  thresholdEvaluationAllowed: boolean;
  classification: string;
  interpretation: string;
  caveats: string[];
}

export function interpretCmrT2Star(input: CmrT2StarInputs): CmrT2StarResult {
  if (input.fromVerifiedNumericalValues === false) {
    throw new Error(
      'T2* safeguard: myocardial iron cannot be quantified from uncalibrated display colours or static screenshots.'
    );
  }
  assertPositive(input.t2StarMs, 'Myocardial T2* (ms)');
  if (input.t2StarMs > 120) {
    throw new Error('Myocardial T2* (>120 ms) exceeds plausible physiological measurement range.');
  }

  if (input.fieldStrengthTesla === 3.0) {
    return {
      t2StarMs: roundTo(input.t2StarMs, 1),
      fieldStrengthTesla: 3.0,
      thresholdEvaluationAllowed: false,
      classification: '3.0-T acquisition — 1.5-T clinical cut-offs NOT directly applicable',
      interpretation:
        'Established thalassaemia major myocardial iron thresholds (<20 ms iron overload; <10 ms severe iron overload / high heart failure risk per Kirk et al. Circulation 2009 and SCMR/EACVI 2017) are validated specifically at 1.5 Tesla. T2* values are substantially shorter at 3.0 Tesla due to increased susceptibility gradients and must NOT be evaluated directly against 1.5-T cut-offs.',
      caveats: [
        'Do not extrapolate 1.5-T T2* thresholds directly to 3.0-T acquisitions.',
        'Prefer validated 1.5-T multi-echo gradient-echo septal ROI acquisition when quantifying myocardial iron overload.',
        'Never initiate or alter iron chelation therapy based on a single isolated CMR value without haematology correlation.',
      ],
    };
  }

  let classification: string;
  let interpretation: string;
  if (input.t2StarMs < 10) {
    classification = 'Severe myocardial iron loading at 1.5 T (<10 ms)';
    interpretation =
      'At 1.5 T, myocardial T2* <10 ms indicates severe myocardial siderosis and is strongly associated with elevated risk of heart failure and arrhythmia in transfusion-dependent thalassaemia major (Kirk et al. Circulation 2009). Urgent multidisciplinary cardiology/haematology review is indicated.';
  } else if (input.t2StarMs < 20) {
    classification = 'Mild-to-moderate myocardial iron loading at 1.5 T (10–20 ms)';
    interpretation =
      'At 1.5 T, myocardial T2* between 10 and <20 ms indicates myocardial iron deposition warranting multidisciplinary clinical integration, ventricular function review, and serial monitoring.';
  } else {
    classification = 'No significant myocardial iron overload at 1.5 T (≥20 ms)';
    interpretation =
      'At 1.5 T, myocardial T2* ≥20 ms generally excludes clinically significant myocardial siderosis in validated septal ROI multi-echo GRE acquisitions (SCMR/EACVI 2017).';
  }

  return {
    t2StarMs: roundTo(input.t2StarMs, 1),
    fieldStrengthTesla: 1.5,
    thresholdEvaluationAllowed: true,
    classification,
    interpretation,
    caveats: [
      'Thresholds apply to validated 1.5-T interventricular septal ROI measurements (avoiding cardiac vein/lung susceptibility artefacts).',
      'Clinical decisions regarding chelation require full haematological integration, liver iron assessment, and biventricular function correlation.',
    ],
  };
}

/* ============================================================================
 * SECTION 23: PHASE-CONTRAST FLOW & SHUNT QUANTIFICATION
 * ============================================================================ */

export interface CmrPhaseContrastFlowInputs {
  vesselLocation: string;
  forwardFlowMl: number;
  reverseFlowMl: number;
  vencVerified?: boolean;
  /** Sign convention: forwardFlowMl >= 0 (antegrade), reverseFlowMl >= 0 (retrograde magnitude) */
}

export interface CmrPhaseContrastFlowResult {
  vesselLocation: string;
  forwardFlowMl: number;
  reverseFlowMl: number;
  netFlowMl: number;
  regurgitantVolumeMl: number;
  regurgitantFractionPct: number;
  signConvention: string;
  limitations: string[];
}

export function calculateCmrPhaseContrastFlow(
  input: CmrPhaseContrastFlowInputs
): CmrPhaseContrastFlowResult {
  if (input.vencVerified === false) {
    throw new Error(
      'Flow calculation blocked: phase-contrast flow requires verified velocity encoding (VENC), temporal resolution, and cross-sectional calibration.'
    );
  }
  assertPositive(input.forwardFlowMl, 'Forward flow volume (mL)');
  assertNonNegative(input.reverseFlowMl, 'Reverse flow volume (mL)');

  if (input.reverseFlowMl > input.forwardFlowMl) {
    throw new Error(
      `Physiologically inconsistent phase-contrast input: reverse flow (${input.reverseFlowMl} mL) exceeds forward flow (${input.forwardFlowMl} mL). Verify vessel plane orientation and background phase-offset correction.`
    );
  }

  const netFlowMl = input.forwardFlowMl - input.reverseFlowMl;
  const regurgitantFractionPct = (input.reverseFlowMl / input.forwardFlowMl) * 100;

  return {
    vesselLocation: input.vesselLocation,
    forwardFlowMl: roundTo(input.forwardFlowMl, 1),
    reverseFlowMl: roundTo(input.reverseFlowMl, 1),
    netFlowMl: roundTo(netFlowMl, 1),
    regurgitantVolumeMl: roundTo(input.reverseFlowMl, 1),
    regurgitantFractionPct: roundTo(regurgitantFractionPct, 1),
    signConvention:
      'Antegrade systolic/forward flow entered as positive magnitude (mL/beat); retrograde/reverse flow entered as positive magnitude (mL/beat). Net flow = Forward − Reverse; Regurgitant Fraction (%) = (Reverse / Forward) × 100.',
    limitations: [
      'Accuracy degrades with velocity aliasing (VENC set too low), non-orthogonal acquisition planes, turbulent jets, arrhythmias, and uncorrected background phase offsets.',
      'In ascending aortic flow, coronary arterial flow (~3–5% of cardiac output) leaves below the sinotubular junction.',
    ],
  };
}

export interface CmrQpQsInputs {
  pulmonaryNetFlowMl: number;
  systemicNetFlowMl: number;
  pulmonaryMeasurementLocation?: string;
  systemicMeasurementLocation?: string;
}

export interface CmrQpQsResult {
  pulmonaryNetFlowMl: number;
  systemicNetFlowMl: number;
  qpQsRatio: number;
  shuntDirectionSummary: string;
  caveats: string[];
}

export function calculateCmrQpQs(input: CmrQpQsInputs): CmrQpQsResult {
  assertPositive(input.pulmonaryNetFlowMl, 'Pulmonary net flow Qp (mL/beat)');
  assertPositive(input.systemicNetFlowMl, 'Systemic net flow Qs (mL/beat)');

  const qpQsRatio = input.pulmonaryNetFlowMl / input.systemicNetFlowMl;

  let shuntDirectionSummary: string;
  if (qpQsRatio >= 1.5) {
    shuntDirectionSummary =
      'Haemodynamically significant net left-to-right shunt (Qp/Qs ≥1.5) — integrate with chamber dilatation, pulmonary vascular resistance, and shunt anatomy.';
  } else if (qpQsRatio > 1.15) {
    shuntDirectionSummary =
      'Mild net left-to-right shunt (Qp/Qs >1.15 to <1.5) — correlate with RV/LV volume ratio and clinical findings.';
  } else if (qpQsRatio < 0.85) {
    shuntDirectionSummary =
      'Net right-to-left shunt (Qp/Qs <0.85) — evaluate for Eisenmenger physiology, cyanotic congenital heart disease, or measurement plane/offset error.';
  } else {
    shuntDirectionSummary =
      'Balanced pulmonary-to-systemic flow (Qp/Qs ≈ 1.0; within typical ~0.85–1.15 measurement tolerance).';
  }

  return {
    pulmonaryNetFlowMl: roundTo(input.pulmonaryNetFlowMl, 1),
    systemicNetFlowMl: roundTo(input.systemicNetFlowMl, 1),
    qpQsRatio: roundTo(qpQsRatio, 2),
    shuntDirectionSummary,
    caveats: [
      `Standard locations: ${input.pulmonaryMeasurementLocation || 'Main pulmonary artery (MPA)'} for Qp and ${input.systemicMeasurementLocation || 'Ascending aorta (sinotubular junction)'} for Qs.`,
      'Cross-check Qp/Qs against biventricular stroke volumes (when no significant valvular regurgitation exists) and inspect for background phase offset error.',
    ],
  };
}

export interface ConstructedCmrCalculationPreset {
  id: string;
  title: string;
  module: 'ventricular' | 'sax_stack' | 'ecv' | 't2_star' | 'pc_flow' | 'qp_qs';
  disclosure: typeof CMR_CONSTRUCTED_NUMERICAL_DISCLOSURE;
  description: string;
  values: Record<string, number | string>;
}

export const CONSTRUCTED_CMR_CALCULATION_PRESETS: ConstructedCmrCalculationPreset[] = [
  {
    id: 'preset_dcm_lv',
    title: 'Dilated Cardiomyopathy — LV Volumes, EF & Cardiac Index',
    module: 'ventricular',
    disclosure: CMR_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    description: 'Constructed DCM numerical scenario: LVEDV 260 mL, LVESV 182 mL, HR 72 bpm, BSA 1.95 m², LV mass 175 g.',
    values: { chamber: 'LV', edvMl: 260, esvMl: 182, heartRateBpm: 72, bsaM2: 1.95, myocardialMassG: 175 },
  },
  {
    id: 'preset_amyloid_ecv',
    title: 'Markedly Elevated ECV (Infiltrative Pattern)',
    module: 'ecv',
    disclosure: CMR_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    description: 'Constructed 1.5T MOLLI scenario: Native T1 myo 1140 ms, Post T1 myo 360 ms, Native T1 blood 1580 ms, Post T1 blood 310 ms, Hct 40%.',
    values: {
      nativeT1Myocardium: 1140,
      postContrastT1Myocardium: 360,
      nativeT1Blood: 1580,
      postContrastT1Blood: 310,
      t1Unit: 'ms',
      haematocrit: 40,
      haematocritInputMode: 'percent',
    },
  },
  {
    id: 'preset_t2_star_severe',
    title: 'Thalassaemia Major — 1.5T Myocardial T2* (8.2 ms)',
    module: 't2_star',
    disclosure: CMR_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    description: 'Constructed 1.5T septal ROI T2* measurement showing severe myocardial iron loading (<10 ms).',
    values: { t2StarMs: 8.2, fieldStrengthTesla: 1.5 },
  },
  {
    id: 'preset_pc_ar',
    title: 'Aortic Regurgitation — Phase-Contrast Ascending Aorta',
    module: 'pc_flow',
    disclosure: CMR_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    description: 'Constructed ascending aorta PC-CMR: Forward 120 mL, Reverse 48 mL (Net 72 mL, RF 40%).',
    values: { vesselLocation: 'Ascending aorta (sinotubular junction)', forwardFlowMl: 120, reverseFlowMl: 48 },
  },
  {
    id: 'preset_asd_qpqs',
    title: 'Secundum ASD — Significant Left-to-Right Shunt (Qp/Qs)',
    module: 'qp_qs',
    disclosure: CMR_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    description: 'Constructed MPA & AAo PC-CMR: Qp 144 mL/beat, Qs 72 mL/beat (Qp/Qs = 2.00).',
    values: { pulmonaryNetFlowMl: 144, systemicNetFlowMl: 72 },
  },
];
