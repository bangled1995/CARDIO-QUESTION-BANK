import type {
  EcgMeasurementChallengeSpec,
  EcgMeasurementEvaluationResult,
  EcgMeasurementParameterType,
} from '../types/ecg.ts';

export interface EcgMeasurementParameterPolicy {
  parameter: EcgMeasurementParameterType;
  label: string;
  unit: 'ms' | 'bpm' | 'mV' | 'deg';
  defaultToleranceAbs: number;
  minPlausible: number;
  maxPlausible: number;
  caliperTip: string;
}

/**
 * Clinically realistic parameter-specific acceptance tolerances (Phase 3C Section 14).
 * Standard calibration reference: 25 mm/s (1 small square = 40 ms, 1 large square = 200 ms)
 * and 10 mm/mV (1 small square = 0.10 mV, 1 large square = 0.50 mV).
 */
export const ECG_MEASUREMENT_PARAMETER_POLICIES: Record<
  EcgMeasurementParameterType,
  EcgMeasurementParameterPolicy
> = {
  rr_interval: {
    parameter: 'rr_interval',
    label: 'RR interval',
    unit: 'ms',
    defaultToleranceAbs: 20,
    minPlausible: 180,
    maxPlausible: 3000,
    caliperTip: 'Measure from R-wave peak to consecutive R-wave peak on the continuous rhythm strip.',
  },
  heart_rate: {
    parameter: 'heart_rate',
    label: 'Ventricular heart rate',
    unit: 'bpm',
    defaultToleranceAbs: 3,
    minPlausible: 15,
    maxPlausible: 320,
    caliperTip:
      'For regular rhythms use 60,000 / RR (ms); for irregular rhythms (e.g. AF) count QRS complexes across the 10-second strip × 6.',
  },
  pr_interval: {
    parameter: 'pr_interval',
    label: 'PR interval',
    unit: 'ms',
    defaultToleranceAbs: 15,
    minPlausible: 60,
    maxPlausible: 600,
    caliperTip: 'Measure from the earliest P-wave onset to the earliest QRS onset (typically lead II or V1).',
  },
  qrs_duration: {
    parameter: 'qrs_duration',
    label: 'QRS duration',
    unit: 'ms',
    defaultToleranceAbs: 12,
    minPlausible: 40,
    maxPlausible: 320,
    caliperTip: 'Measure from the earliest QRS deflection to the J-point in the lead showing the widest complex.',
  },
  qt_interval: {
    parameter: 'qt_interval',
    label: 'Uncorrected QT interval',
    unit: 'ms',
    defaultToleranceAbs: 20,
    minPlausible: 200,
    maxPlausible: 850,
    caliperTip:
      'Measure from QRS onset to the end of the T wave (tangent method in lead II or V5, excluding discrete U waves).',
  },
  qtc_interval: {
    parameter: 'qtc_interval',
    label: 'Corrected QT interval (QTc)',
    unit: 'ms',
    defaultToleranceAbs: 20,
    minPlausible: 240,
    maxPlausible: 850,
    caliperTip:
      'Measure QT and preceding RR interval, then verify Bazett and Fridericia QTc (Fridericia preferred at HR <60 or >100 bpm).',
  },
  st_deviation: {
    parameter: 'st_deviation',
    label: 'ST-segment deviation at J-point',
    unit: 'mV',
    defaultToleranceAbs: 0.05,
    minPlausible: -1.5,
    maxPlausible: 2.0,
    caliperTip:
      'Compare the J-point voltage against the TP (or PR) isoelectric baseline; 0.10 mV = 1 mm at 10 mm/mV gain.',
  },
  wave_amplitude: {
    parameter: 'wave_amplitude',
    label: 'Wave amplitude (P, R, or S)',
    unit: 'mV',
    defaultToleranceAbs: 0.1,
    minPlausible: -4.0,
    maxPlausible: 5.0,
    caliperTip:
      'Measure vertically from the TP/PR baseline to peak/nadir; at standard 10 mm/mV gain, 1.0 mV = 10 mm (2 large squares).',
  },
  frontal_qrs_axis: {
    parameter: 'frontal_qrs_axis',
    label: 'Frontal-plane QRS axis',
    unit: 'deg',
    defaultToleranceAbs: 10,
    minPlausible: -180,
    maxPlausible: 180,
    caliperTip:
      'Measure net QRS voltage (R minus S/Q) in leads I and aVF, or identify the most equiphasic limb lead.',
  },
};

export function getMeasurementPolicy(
  parameter: EcgMeasurementParameterType
): EcgMeasurementParameterPolicy {
  return ECG_MEASUREMENT_PARAMETER_POLICIES[parameter];
}

function roundToPrecision(val: number, unit: 'ms' | 'bpm' | 'mV' | 'deg'): number {
  if (unit === 'mV') return Math.round(val * 1000) / 1000;
  return Math.round(val * 10) / 10;
}

function formatGridEquivalentNote(
  parameter: EcgMeasurementParameterType,
  absDelta: number,
  unit: 'ms' | 'bpm' | 'mV' | 'deg'
): string {
  if (unit === 'ms') {
    const smallSq = Math.round((absDelta / 40) * 100) / 100;
    return `Δ ${absDelta} ms ≈ ${smallSq} small squares at standard 25 mm/s (1 small square = 40 ms).`;
  }
  if (unit === 'mV') {
    const mm = Math.round(absDelta * 10 * 100) / 100;
    return `Δ ${absDelta.toFixed(2)} mV = ${mm} mm vertical at standard 10 mm/mV (1 mm = 0.10 mV).`;
  }
  if (unit === 'deg') {
    return `Angular discrepancy of ${absDelta}° in the hexaxial frontal plane (${parameter}).`;
  }
  return `Rate discrepancy of ${absDelta} bpm.`;
}

/**
 * Evaluate a learner's numerical ECG caliper measurement against a specialist-validated reference.
 * CRITICAL CLINICAL INTEGRITY RULE:
 * If `specialistReferenceValidated !== true` or `referenceValue === null`, this function
 * refuses auto-grading (`gradable: false`, `passed: null`) rather than grading against an unverified guess.
 */
export function evaluateEcgMeasurementSubmission(params: {
  spec: EcgMeasurementChallengeSpec;
  learnerValue: number;
}): EcgMeasurementEvaluationResult {
  const { spec, learnerValue } = params;
  const policy = ECG_MEASUREMENT_PARAMETER_POLICIES[spec.parameter];
  const effectiveTolerance =
    typeof spec.toleranceAbs === 'number' && spec.toleranceAbs > 0
      ? spec.toleranceAbs
      : policy.defaultToleranceAbs;

  if (!Number.isFinite(learnerValue)) {
    return {
      gradable: false,
      passed: null,
      parameter: spec.parameter,
      unit: spec.unit,
      learnerValue: NaN,
      referenceValue: spec.referenceValue,
      toleranceAbs: effectiveTolerance,
      signedDelta: null,
      absDelta: null,
      gridEquivalentNote: 'Enter a valid numerical measurement.',
      explanation: 'A finite numerical measurement is required for caliper evaluation.',
    };
  }

  if (!spec.specialistReferenceValidated || spec.referenceValue === null || !Number.isFinite(spec.referenceValue)) {
    return {
      gradable: false,
      passed: null,
      parameter: spec.parameter,
      unit: spec.unit,
      learnerValue: roundToPrecision(learnerValue, spec.unit),
      referenceValue: null,
      toleranceAbs: effectiveTolerance,
      signedDelta: null,
      absDelta: null,
      gridEquivalentNote: 'Awaiting specialist reference measurement validation.',
      explanation:
        'This authentic ECG recording has not yet received a specialist-validated numerical reference measurement. Automated grading is intentionally disabled until a cardiology reviewer verifies the reference value on the calibrated waveform.',
    };
  }

  let rawSignedDelta = learnerValue - spec.referenceValue;
  if (spec.unit === 'deg') {
    // Shortest signed circular angular difference in [-180, 180]
    rawSignedDelta = ((((rawSignedDelta + 180) % 360) + 360) % 360) - 180;
  }

  const signedDelta = roundToPrecision(rawSignedDelta, spec.unit);
  const absDelta = roundToPrecision(Math.abs(rawSignedDelta), spec.unit);
  const passed = absDelta <= effectiveTolerance + 1e-9;
  const gridEquivalentNote = formatGridEquivalentNote(spec.parameter, absDelta, spec.unit);

  const direction =
    Math.abs(signedDelta) < 1e-6
      ? 'exact match'
      : signedDelta > 0
      ? `overestimated by ${absDelta} ${spec.unit}`
      : `underestimated by ${absDelta} ${spec.unit}`;

  const explanation = passed
    ? `Within clinical tolerance (±${effectiveTolerance} ${spec.unit}). Your measurement (${roundToPrecision(
        learnerValue,
        spec.unit
      )} ${spec.unit}) compared with the specialist-validated reference (${spec.referenceValue} ${
        spec.unit
      }) represents ${direction === 'exact match' ? 'an exact match' : `a minor variance (${direction})`}. ${
        spec.clinicalInterpretationGuidance
      }`
    : `Outside clinical tolerance (±${effectiveTolerance} ${spec.unit}). Your measurement (${roundToPrecision(
        learnerValue,
        spec.unit
      )} ${spec.unit}) ${direction} relative to the specialist-validated reference (${
        spec.referenceValue
      } ${spec.unit}). ${policy.caliperTip} ${spec.clinicalInterpretationGuidance}`;

  return {
    gradable: true,
    passed,
    parameter: spec.parameter,
    unit: spec.unit,
    learnerValue: roundToPrecision(learnerValue, spec.unit),
    referenceValue: spec.referenceValue,
    toleranceAbs: effectiveTolerance,
    signedDelta,
    absDelta,
    gridEquivalentNote,
    explanation,
  };
}
