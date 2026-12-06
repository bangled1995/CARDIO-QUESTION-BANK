import type { EchoCalibratedRegionBounds, EchoPoint2D } from '../types/echo.ts';
import type {
  DopplerEnvelopeIntegrationMetrics,
  DopplerVelocitySample,
  EchoCalculationResult,
  EchoCalculationStep,
  EchoCalculationValidationIssue,
  EchoClinicalClassification,
} from '../types/echoMeasurements.ts';
import {
  buildVerifiedGuidelineNote,
  cmPerSecToMPerSec,
  formatMetric,
  hasBlockingValidationErrors,
  mmToCm,
  validateOptionalPositive,
  validateRequiredNonNegative,
  validateRequiredPositive,
} from './echoMeasurementValidation.ts';

/**
 * Cardiology Masterclass — Phase 4C: Deterministic Doppler Integration,
 * Bernoulli, Stroke Volume / Cardiac Output, Aortic Stenosis, Mitral Stenosis
 * and Valvular Regurgitation Haemodynamic Engine
 *
 * Mathematical Safeguards:
 * - Mean pressure gradient is ALWAYS computed by time-averaging instantaneous
 *   gradients (1/T) ∫ 4 v(t)² dt — NEVER as 4 × Vmean².
 * - Never infers spectral Doppler scales from image dimensions.
 * - Never diagnoses severe AS from AVA alone.
 * - Never applies a single universal EROA threshold across valves/mechanisms.
 */

// ============================================================================
// 1. CALIBRATED SPECTRAL DOPPLER ENVELOPE INTEGRATION (Section 10)
// ============================================================================

/**
 * Integrates one or more traced spectral Doppler velocity envelopes using strictly verified
 * time (ms/px) and velocity (m/s/px + baselineY) calibration metadata.
 * Supports positive (above baseline, toward probe) and negative (below baseline, away) jets,
 * and multi-beat averaging (e.g. in atrial fibrillation).
 */
export function integrateCalibratedDopplerEnvelope(params: {
  beatsPointsPx: EchoPoint2D[][];
  calibratedRegion?: EchoCalibratedRegionBounds | null;
  calibrationVerified: boolean;
}): EchoCalculationResult<DopplerEnvelopeIntegrationMetrics> & {
  samples?: DopplerVelocitySample[];
} {
  const issues: EchoCalculationValidationIssue[] = [];
  const region = params.calibratedRegion;

  if (
    !params.calibrationVerified ||
    !region ||
    typeof region.msPerPixelX !== 'number' ||
    region.msPerPixelX <= 0 ||
    typeof region.metersPerSecPerPixelY !== 'number' ||
    region.metersPerSecPerPixelY <= 0 ||
    typeof region.baselineY !== 'number' ||
    !Number.isFinite(region.baselineY)
  ) {
    issues.push({
      code: 'DOPPLER_CALIBRATION_UNAVAILABLE',
      severity: 'impossible_input',
      message:
        'Verified spectral Doppler temporal scale (ms/px), velocity scale (m/s per px), and zero-velocity baseline are strictly required. Never infer velocity from image height.',
    });
  }

  if (!Array.isArray(params.beatsPointsPx) || params.beatsPointsPx.length === 0) {
    issues.push({
      code: 'MISSING_DOPPLER_TRACE',
      severity: 'missing_required',
      message: 'At least one spectral Doppler envelope trace (≥2 points) is required.',
    });
  } else {
    for (let b = 0; b < params.beatsPointsPx.length; b++) {
      const pts = params.beatsPointsPx[b];
      if (!Array.isArray(pts) || pts.length < 2) {
        issues.push({
          code: `INSUFFICIENT_BEAT_POINTS_${b + 1}`,
          severity: 'impossible_input',
          message: `Beat ${b + 1} requires at least 2 envelope points.`,
        });
      } else if (region) {
        for (const pt of pts) {
          if (
            !Number.isFinite(pt.x) ||
            !Number.isFinite(pt.y) ||
            pt.x < region.x ||
            pt.x > region.x + region.width ||
            pt.y < region.y ||
            pt.y > region.y + region.height
          ) {
            issues.push({
              code: `POINT_OUTSIDE_DOPPLER_REGION_${b + 1}`,
              severity: 'impossible_input',
              message: `Beat ${b + 1} contains coordinates outside the verified calibrated spectral Doppler region.`,
            });
            break;
          }
        }
      }
    }
  }

  const guidelines = [
    buildVerifiedGuidelineNote('ase-eacvi-2017-aortic-stenosis', 'Spectral Doppler VTI & Time-Averaged Mean Gradient'),
  ];

  const formulaText =
    'VTI = ∫ |v(t)| dt;  ΔP_peak = 4·Vmax²;  ΔP_mean = (1/T) ∫ 4·v(t)² dt  (exact piecewise quadratic integration)';

  if (hasBlockingValidationErrors(issues) || !region) {
    return {
      calculatorId: 'doppler_envelope_integration',
      calculatorName: 'Calibrated Spectral Doppler Envelope Integration',
      domain: 'doppler-haemodynamics',
      clinicalIndication:
        'Quantitative extraction of Vmax, VTI, flow duration, peak instantaneous gradient, and true time-averaged mean pressure gradient from calibrated spectral Doppler envelopes.',
      formulaText,
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: ['Verified horizontal time sweep (ms/px), vertical velocity scale (m/s/px), and baseline Y coordinate.'],
      limitations: [
        'Mean pressure gradient MUST be computed by time-averaging instantaneous gradients 4·v(t)² — never as 4 × Vmean².',
        'Cosine angle error (cos θ) systematically underestimates velocity and quadratically underestimates pressure gradients.',
      ],
      guidelineReferences: guidelines,
    };
  }

  const msPerPx = region.msPerPixelX!;
  const vPerPx = region.metersPerSecPerPixelY!;
  const baselineY = region.baselineY!;

  const perBeatResults: {
    peakV: number;
    signedPeakV: number;
    vtiCm: number;
    durationSec: number;
    meanV: number;
    peakGrad: number;
    meanGrad: number;
    samples: DopplerVelocitySample[];
    hasPos: boolean;
    hasNeg: boolean;
  }[] = [];

  for (const rawBeat of params.beatsPointsPx) {
    const sorted = [...rawBeat].sort((a, b) => a.x - b.x);
    const t0Sec = (sorted[0].x * msPerPx) / 1000;
    const samples: DopplerVelocitySample[] = sorted.map((p) => {
      // Positive velocity = above baseline (smaller y); Negative velocity = below baseline (larger y)
      const signedV = (baselineY - p.y) * vPerPx;
      const absV = Math.abs(signedV);
      return {
        timeSec: (p.x * msPerPx) / 1000 - t0Sec,
        signedVelocityMs: signedV,
        absVelocityMs: absV,
        instantaneousGradientMmHg: 4 * absV * absV,
      };
    });

    const durationSec = samples[samples.length - 1].timeSec - samples[0].timeSec;
    if (durationSec <= 0) {
      issues.push({
        code: 'ZERO_DOPPLER_DURATION',
        severity: 'impossible_input',
        message: 'Spectral envelope horizontal duration must be strictly greater than zero.',
      });
      continue;
    }

    let vtiMeters = 0;
    let integralFourVSquared = 0;
    let peakV = 0;
    let signedPeakV = 0;
    let hasPos = false;
    let hasNeg = false;

    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      if (s.signedVelocityMs > 1e-6) hasPos = true;
      if (s.signedVelocityMs < -1e-6) hasNeg = true;
      if (s.absVelocityMs > peakV) {
        peakV = s.absVelocityMs;
        signedPeakV = s.signedVelocityMs;
      }
      if (i > 0) {
        const prev = samples[i - 1];
        const dt = s.timeSec - prev.timeSec;
        if (dt <= 0) continue;
        // Exact integral of linearly interpolated |v(t)| over [prev, curr]:
        // ∫ |v(t)| dt = 0.5 * (v0 + v1) * dt (when same sign; handle zero-crossing cleanly)
        const v0 = prev.absVelocityMs;
        const v1 = s.absVelocityMs;
        vtiMeters += 0.5 * (v0 + v1) * dt;
        // Exact analytical integral of 4 * v(t)^2 for linear v(t) on [0, dt]:
        // ∫_0^dt 4 * (v0 + (v1 - v0)*(t/dt))^2 dt = 4 * (dt / 3) * (v0^2 + v0*v1 + v1^2)
        // This guarantees exact analytical integration for triangles/trapezoids (e.g. triangle mean ΔP = (1/3)*4*Vmax^2)!
        const sv0 = prev.signedVelocityMs;
        const sv1 = s.signedVelocityMs;
        integralFourVSquared += (4 * dt * (sv0 * sv0 + sv0 * sv1 + sv1 * sv1)) / 3;
      }
    }

    perBeatResults.push({
      peakV,
      signedPeakV,
      vtiCm: vtiMeters * 100,
      durationSec,
      meanV: vtiMeters / durationSec,
      peakGrad: 4 * peakV * peakV,
      meanGrad: integralFourVSquared / durationSec,
      samples,
      hasPos,
      hasNeg,
    });
  }

  if (perBeatResults.length === 0 || hasBlockingValidationErrors(issues)) {
    return {
      calculatorId: 'doppler_envelope_integration',
      calculatorName: 'Calibrated Spectral Doppler Envelope Integration',
      domain: 'doppler-haemodynamics',
      clinicalIndication: 'Quantitative spectral Doppler integration.',
      formulaText,
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: [],
      limitations: [],
      guidelineReferences: guidelines,
    };
  }

  const count = perBeatResults.length;
  const avgPeakV = perBeatResults.reduce((a, b) => a + b.peakV, 0) / count;
  const avgSignedPeakV = perBeatResults.reduce((a, b) => a + b.signedPeakV, 0) / count;
  const avgVtiCm = perBeatResults.reduce((a, b) => a + b.vtiCm, 0) / count;
  const avgDurationMs = (perBeatResults.reduce((a, b) => a + b.durationSec, 0) / count) * 1000;
  const avgMeanV = perBeatResults.reduce((a, b) => a + b.meanV, 0) / count;
  const avgPeakGrad = perBeatResults.reduce((a, b) => a + b.peakGrad, 0) / count;
  const avgMeanGrad = perBeatResults.reduce((a, b) => a + b.meanGrad, 0) / count;
  const wrongFourVmeanSq = 4 * avgMeanV * avgMeanV;

  const anyPos = perBeatResults.some((b) => b.hasPos);
  const anyNeg = perBeatResults.some((b) => b.hasNeg);
  const flowDirection =
    anyPos && anyNeg
      ? 'bidirectional'
      : anyPos
        ? 'positive_toward_probe'
        : 'negative_away_from_probe';

  const metrics: DopplerEnvelopeIntegrationMetrics = {
    peakVelocityMs: avgPeakV,
    signedPeakVelocityMs: avgSignedPeakV,
    flowDirection,
    meanVelocityMs: avgMeanV,
    vtiCm: avgVtiCm,
    durationMs: avgDurationMs,
    peakGradientMmHg: avgPeakGrad,
    meanGradientMmHg: avgMeanGrad,
    incorrectFourTimesVmeanSquaredMmHg: wrongFourVmeanSq,
    sampleCount: perBeatResults[0].samples.length,
    beatsAveraged: count,
  };

  return {
    calculatorId: 'doppler_envelope_integration',
    calculatorName: 'Calibrated Spectral Doppler Envelope Integration',
    domain: 'doppler-haemodynamics',
    clinicalIndication:
      'Quantitative extraction of Vmax, VTI, peak instantaneous gradient, and true time-averaged mean pressure gradient from calibrated spectral Doppler envelopes.',
    formulaText,
    valid: true,
    issues,
    metrics,
    displayMetrics: [
      { key: 'peakVelocityMs', label: 'Peak Velocity (Vmax)', valueDisplay: formatMetric(avgPeakV, 2), unit: 'm/s' },
      { key: 'vtiCm', label: 'Velocity-Time Integral (VTI)', valueDisplay: formatMetric(avgVtiCm, 1), unit: 'cm' },
      { key: 'peakGradientMmHg', label: 'Peak Instantaneous ΔP (4Vmax²)', valueDisplay: formatMetric(avgPeakGrad, 1), unit: 'mmHg' },
      {
        key: 'meanGradientMmHg',
        label: 'Time-Averaged Mean ΔP',
        valueDisplay: formatMetric(avgMeanGrad, 1),
        unit: 'mmHg',
        referenceRange: `True (1/T)∫4v(t)²dt (vs invalid 4·Vmean² = ${formatMetric(wrongFourVmeanSq, 1)} mmHg)`,
      },
      { key: 'durationMs', label: 'Flow Interval Duration', valueDisplay: formatMetric(avgDurationMs, 0), unit: 'ms' },
    ],
    steps: [
      {
        label: 'Trapezoidal Velocity-Time Integral (VTI)',
        expression: `∫ |v(t)| dt over ${formatMetric(avgDurationMs, 0)} ms (${count} beat${count > 1 ? 's' : ''} averaged)`,
        valueDisplay: `${formatMetric(avgVtiCm, 1)} cm`,
        rawValue: avgVtiCm,
        unit: 'cm',
      },
      {
        label: 'Peak Instantaneous Pressure Gradient',
        expression: `4 × (${formatMetric(avgPeakV, 2)} m/s)²`,
        valueDisplay: `${formatMetric(avgPeakGrad, 1)} mmHg`,
        rawValue: avgPeakGrad,
        unit: 'mmHg',
      },
      {
        label: 'True Time-Averaged Mean Pressure Gradient',
        expression: `(1/T) ∫ 4·v(t)² dt  [strictly > 4·Vmean² = ${formatMetric(wrongFourVmeanSq, 2)} mmHg by Jensen's inequality]`,
        valueDisplay: `${formatMetric(avgMeanGrad, 1)} mmHg`,
        rawValue: avgMeanGrad,
        unit: 'mmHg',
      },
    ],
    classification: {
      categoryLabel: 'Calibrated Spectral Doppler Envelope Integrated',
      severityTier: 'normal',
      summary: `Vmax ${formatMetric(avgPeakV, 2)} m/s (${flowDirection.replace(/_/g, ' ')}), VTI ${formatMetric(avgVtiCm, 1)} cm, Peak ΔP ${formatMetric(avgPeakGrad, 1)} mmHg, Mean ΔP ${formatMetric(avgMeanGrad, 1)} mmHg.`,
      guidelineId: 'ase-eacvi-2017-aortic-stenosis',
      guidelineCitation: 'Baumgartner et al. EACVI/ASE 2017 (DOI: 10.1016/j.echo.2017.02.011)',
      requiresMultiparametricConfirmation: true,
      caveats: ['Interpret Doppler velocities strictly within valve-specific and flow-dependent clinical context.'],
    },
    assumptions: [
      'Uses verified spectral time (ms/px) and velocity (m/s/px + baseline) scales only.',
      'Integrates instantaneous 4·v(t)² analytically over each linear segment so mean gradient is exact.',
    ],
    limitations: [
      'Angle misalignment >20° underestimates true peak velocity by (1 − cos θ).',
      'In atrial fibrillation, average ≥5 beats with representative R–R intervals.',
    ],
    guidelineReferences: guidelines,
    samples: perBeatResults[0].samples,
  };
}

// ============================================================================
// 2. BERNOULLI EQUATION — SIMPLIFIED & EXPANDED (Section 11)
// ============================================================================

export function calculateBernoulliGradient(params: {
  distalVelocityMs?: number | null;
  proximalVelocityMs?: number | null;
  useExpandedCorrection?: boolean;
}): EchoCalculationResult<{
  distalVelocityMs: number;
  proximalVelocityMs: number;
  simplifiedGradientMmHg: number;
  expandedGradientMmHg: number | null;
  appliedGradientMmHg: number;
}> {
  const issues: EchoCalculationValidationIssue[] = [];
  const hasV2 = validateRequiredPositive(params.distalVelocityMs, 'distalVelocityMs', 'Distal Peak Velocity (V₂)', issues, {
    min: 0.3,
    max: 7.5,
    unit: 'm/s',
  });
  const useExpanded = Boolean(params.useExpandedCorrection || (params.proximalVelocityMs !== undefined && params.proximalVelocityMs !== null && params.proximalVelocityMs > 0));
  const hasV1 = useExpanded
    ? validateRequiredNonNegative(params.proximalVelocityMs ?? 0, 'proximalVelocityMs', 'Proximal Velocity (V₁)', issues, {
        min: 0,
        max: 4.5,
        unit: 'm/s',
      })
    : true;

  const v1 = useExpanded ? (params.proximalVelocityMs ?? 0) : 0;
  if (hasV2 && hasV1 && useExpanded && v1 > params.distalVelocityMs!) {
    issues.push({
      code: 'PROXIMAL_EXCEEDS_DISTAL_VELOCITY',
      field: 'proximalVelocityMs',
      severity: 'impossible_input',
      message: `Proximal velocity V₁ (${v1} m/s) cannot exceed distal peak velocity V₂ (${params.distalVelocityMs} m/s) in convective acceleration.`,
    });
  }

  if (hasV2 && !useExpanded && params.proximalVelocityMs === undefined) {
    // subtle educational reminder only if user hasn't entered V1
  } else if (hasV2 && hasV1 && v1 >= 1.5 && !params.useExpandedCorrection) {
    issues.push({
      code: 'PROXIMAL_VELOCITY_CORRECTION_RECOMMENDED',
      severity: 'clinical_unusual_warning',
      message: `Proximal velocity V₁ (${v1} m/s) is ≥1.5 m/s. Expanded Bernoulli ΔP = 4(V₂² − V₁²) is recommended to avoid overestimating the transvalvular gradient.`,
    });
  }

  const guidelines = [
    buildVerifiedGuidelineNote('ase-eacvi-2017-aortic-stenosis', 'Simplified & Expanded Bernoulli Equations'),
  ];

  if (hasBlockingValidationErrors(issues)) {
    return {
      calculatorId: 'bernoulli_gradient',
      calculatorName: 'Bernoulli Pressure Gradient (Simplified & Expanded)',
      domain: 'doppler-haemodynamics',
      clinicalIndication: 'Conversion of peak Doppler velocity (m/s) into peak instantaneous pressure gradient (mmHg).',
      formulaText: 'Simplified: ΔP = 4·V₂²;  Expanded: ΔP = 4·(V₂² − V₁²)',
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: ['Convective acceleration dominates over viscous friction and flow acceleration across a discrete orifice.'],
      limitations: [
        'Doppler measures peak instantaneous gradient (higher than catheter peak-to-peak gradient).',
        'Pressure recovery in small ascending aortas (<30 mm) or tunnel-like stenoses causes Doppler to overestimate net catheter gradient.',
        'All gradients are flow-dependent (low cardiac output lowers gradients; high-output states/AR increase them).',
      ],
      guidelineReferences: guidelines,
    };
  }

  const v2 = params.distalVelocityMs!;
  const simplified = 4 * v2 * v2;
  const expanded = useExpanded ? 4 * (v2 * v2 - v1 * v1) : null;
  const applied = expanded !== null ? expanded : simplified;

  return {
    calculatorId: 'bernoulli_gradient',
    calculatorName: 'Bernoulli Pressure Gradient (Simplified & Expanded)',
    domain: 'doppler-haemodynamics',
    clinicalIndication: 'Conversion of peak Doppler velocity (m/s) into peak instantaneous pressure gradient (mmHg).',
    formulaText: 'Simplified: ΔP = 4·V₂²;  Expanded: ΔP = 4·(V₂² − V₁²)',
    valid: true,
    issues,
    metrics: {
      distalVelocityMs: v2,
      proximalVelocityMs: v1,
      simplifiedGradientMmHg: simplified,
      expandedGradientMmHg: expanded,
      appliedGradientMmHg: applied,
    },
    displayMetrics: [
      {
        key: 'simplifiedGradientMmHg',
        label: 'Simplified ΔP (4V₂²)',
        valueDisplay: formatMetric(simplified, 1),
        unit: 'mmHg',
      },
      ...(expanded !== null
        ? [
            {
              key: 'expandedGradientMmHg',
              label: 'Expanded ΔP [4(V₂² − V₁²)]',
              valueDisplay: formatMetric(expanded, 1),
              unit: 'mmHg',
              referenceRange: 'Preferred when proximal V₁ ≥1.5 m/s (e.g. high-flow, AR, LVOT obstruction)',
            },
          ]
        : []),
    ],
    steps: [
      {
        label: 'Simplified Bernoulli Equation',
        expression: `4 × (${formatMetric(v2, 2)} m/s)²`,
        valueDisplay: `${formatMetric(simplified, 1)} mmHg`,
        rawValue: simplified,
        unit: 'mmHg',
      },
      ...(expanded !== null
        ? [
            {
              label: 'Expanded Bernoulli with Proximal Velocity Correction',
              expression: `4 × (${formatMetric(v2, 2)}² − ${formatMetric(v1, 2)}²)`,
              valueDisplay: `${formatMetric(expanded, 1)} mmHg`,
              rawValue: expanded,
              unit: 'mmHg',
            },
          ]
        : []),
    ],
    classification: {
      categoryLabel: `Peak Instantaneous ΔP = ${formatMetric(applied, 1)} mmHg`,
      severityTier: 'normal',
      summary: `Computed peak instantaneous pressure gradient of ${formatMetric(applied, 1)} mmHg. Severity grading depends on the specific valve/lesion and transvalvular flow state.`,
      guidelineId: 'ase-eacvi-2017-aortic-stenosis',
      guidelineCitation: 'Baumgartner et al. EACVI/ASE 2017 (DOI: 10.1016/j.echo.2017.02.011)',
      requiresMultiparametricConfirmation: true,
      caveats: ['Doppler peak instantaneous gradient exceeds catheter peak-to-peak gradient; account for angle error and pressure recovery.'],
    },
    assumptions: ['Velocities entered in m/s; coaxial CW Doppler beam aligned parallel to blood flow jet.'],
    limitations: [
      'Non-parallel Doppler intercept angle (θ > 20°) systematically underestimates velocity and gradient.',
      'Not valid in long tubular/tunnel stenoses where viscous friction is non-negligible.',
      'Pressure recovery in small aortic roots (<30 mm) causes Doppler gradient to exceed net haemodynamic gradient.',
    ],
    guidelineReferences: guidelines,
  };
}

// ============================================================================
// 3. LVOT CSA, DOPPLER STROKE VOLUME & CARDIAC OUTPUT (Section 9)
// ============================================================================

export function calculateLvotStrokeVolumeAndCardiacOutput(params: {
  lvotDiameterMm?: number | null;
  lvotVtiCm?: number | null;
  heartRateBpm?: number | null;
  bsaM2?: number | null;
  rhythm?: 'sinus' | 'atrial_fibrillation';
  significantArOrVsdPresent?: boolean;
}): EchoCalculationResult<{
  lvotDiameterCm: number;
  lvotCsaCm2: number;
  forwardStrokeVolumeMl: number;
  cardiacOutputLMin: number | null;
  sviMlM2: number | null;
  cardiacIndexLMinM2: number | null;
  diameterPlus1MmImpactPercent: number;
}> {
  const issues: EchoCalculationValidationIssue[] = [];
  validateRequiredPositive(params.lvotDiameterMm, 'lvotDiameterMm', 'LVOT Diameter', issues, {
    min: 14,
    max: 32,
    unit: 'mm',
  });
  validateRequiredPositive(params.lvotVtiCm, 'lvotVtiCm', 'LVOT VTI', issues, {
    min: 6,
    max: 45,
    unit: 'cm',
  });
  const hasHr = validateOptionalPositive(params.heartRateBpm, 'heartRateBpm', 'Heart Rate', issues, {
    min: 30,
    max: 200,
    unit: 'bpm',
  });
  const hasBsa = validateOptionalPositive(params.bsaM2, 'bsaM2', 'BSA', issues, {
    min: 1.0,
    max: 3.2,
    unit: 'm²',
  });

  if (params.rhythm === 'atrial_fibrillation') {
    issues.push({
      code: 'AF_BEAT_AVERAGING_REQUIRED',
      severity: 'clinical_unusual_warning',
      message: 'Atrial fibrillation selected: average ≥5–10 consecutive LVOT VTI beats with representative R–R intervals.',
    });
  }
  if (params.significantArOrVsdPresent) {
    issues.push({
      code: 'AR_VSD_FORWARD_SV_CAVEAT',
      severity: 'assumption_violation',
      message:
        'Significant aortic regurgitation or left-to-right shunt (VSD) increases LVOT flow above net systemic forward cardiac output; LVOT SV represents total systolic outflow through the LVOT, not net systemic flow.',
    });
  }

  const guidelines = [
    buildVerifiedGuidelineNote('ase-eacvi-2017-aortic-stenosis', 'LVOT Diameter, CSA & Stroke Volume Index'),
  ];

  const formulaText =
    'LVOT CSA = π × (D_cm / 2)²;  SV = CSA × LVOT VTI;  CO (L/min) = (SV × HR) / 1000;  CI = CO / BSA;  SVI = SV / BSA';

  if (hasBlockingValidationErrors(issues)) {
    return {
      calculatorId: 'lvot_sv_co',
      calculatorName: 'LVOT Cross-Sectional Area, Stroke Volume & Cardiac Output',
      domain: 'doppler-haemodynamics',
      clinicalIndication: 'Non-invasive quantification of forward LVOT stroke volume, stroke volume index, cardiac output, and cardiac index.',
      formulaText,
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: ['Circular LVOT cross-section measured mid-systole in zoomed PLAX; PW sample volume placed at identical LVOT site without flow acceleration.'],
      limitations: [
        'LVOT diameter is SQUARED in CSA: a 1 mm error at 20 mm causes ~10.25% error in CSA, SV, CO, and AVA.',
        'True LVOT cross-section is often slightly elliptical; distinguish forward LVOT SV from total volumetric SV (EDV − ESV) in mitral regurgitation.',
      ],
      guidelineReferences: guidelines,
    };
  }

  const dCm = mmToCm(params.lvotDiameterMm!);
  const csa = Math.PI * (dCm / 2) ** 2;
  const sv = csa * params.lvotVtiCm!; // cm² × cm = cm³ = mL
  const co = hasHr ? (sv * params.heartRateBpm!) / 1000 : null;
  const svi = hasBsa ? sv / params.bsaM2! : null;
  const ci = co !== null && hasBsa ? co / params.bsaM2! : null;
  const dPlus1Csa = Math.PI * ((dCm + 0.1) / 2) ** 2;
  const squaredErrorPct = ((dPlus1Csa - csa) / csa) * 100;

  return {
    calculatorId: 'lvot_sv_co',
    calculatorName: 'LVOT Cross-Sectional Area, Stroke Volume & Cardiac Output',
    domain: 'doppler-haemodynamics',
    clinicalIndication: 'Non-invasive quantification of forward LVOT stroke volume, stroke volume index, cardiac output, and cardiac index.',
    formulaText,
    valid: true,
    issues,
    metrics: {
      lvotDiameterCm: dCm,
      lvotCsaCm2: csa,
      forwardStrokeVolumeMl: sv,
      cardiacOutputLMin: co,
      sviMlM2: svi,
      cardiacIndexLMinM2: ci,
      diameterPlus1MmImpactPercent: squaredErrorPct,
    },
    displayMetrics: [
      { key: 'lvotCsaCm2', label: 'LVOT CSA', valueDisplay: formatMetric(csa, 2), unit: 'cm²' },
      {
        key: 'forwardStrokeVolumeMl',
        label: 'LVOT Forward Stroke Volume',
        valueDisplay: formatMetric(sv, 1),
        unit: 'mL',
        referenceRange: 'Distinguish from total volumetric SV (EDV − ESV) in MR',
      },
      ...(svi !== null
        ? [
            {
              key: 'sviMlM2',
              label: 'Stroke Volume Index (SVI)',
              valueDisplay: formatMetric(svi, 1),
              unit: 'mL/m²',
              referenceRange: 'Low-flow state defined as <35 mL/m²',
            },
          ]
        : []),
      ...(co !== null
        ? [{ key: 'cardiacOutputLMin', label: 'Cardiac Output (CO)', valueDisplay: formatMetric(co, 2), unit: 'L/min', referenceRange: 'Typical adult 4.0–8.0 L/min' }]
        : []),
      ...(ci !== null
        ? [{ key: 'cardiacIndexLMinM2', label: 'Cardiac Index (CI)', valueDisplay: formatMetric(ci, 2), unit: 'L/min/m²', referenceRange: 'Typical adult 2.5–4.0 L/min/m²' }]
        : []),
    ],
    steps: [
      {
        label: 'LVOT Cross-Sectional Area (CSA)',
        expression: `π × (${formatMetric(dCm, 2)} cm / 2)²`,
        valueDisplay: `${formatMetric(csa, 2)} cm²  (+1 mm error → +${formatMetric(squaredErrorPct, 1)}% CSA shift)`,
        rawValue: csa,
        unit: 'cm²',
      },
      {
        label: 'Forward Stroke Volume (LVOT)',
        expression: `${formatMetric(csa, 2)} cm² × ${formatMetric(params.lvotVtiCm!, 1)} cm`,
        valueDisplay: `${formatMetric(sv, 1)} mL`,
        rawValue: sv,
        unit: 'mL',
      },
      ...(co !== null
        ? [
            {
              label: 'Cardiac Output',
              expression: `(${formatMetric(sv, 1)} mL × ${params.heartRateBpm} bpm) / 1000`,
              valueDisplay: `${formatMetric(co, 2)} L/min`,
              rawValue: co,
              unit: 'L/min',
            },
          ]
        : []),
      ...(svi !== null
        ? [
            {
              label: 'Indexed Haemodynamics (SVI / CI)',
              expression: `Divided by BSA ${formatMetric(params.bsaM2!, 2)} m²`,
              valueDisplay: `SVI ${formatMetric(svi, 1)} mL/m²${ci !== null ? ` · CI ${formatMetric(ci, 2)} L/min/m²` : ''}`,
            },
          ]
        : []),
    ],
    classification: {
      categoryLabel:
        svi !== null && svi < 35
          ? 'Low-Flow State (SVI <35 mL/m²)'
          : ci !== null && ci < 2.2
            ? 'Low Cardiac Index (<2.2 L/min/m²)'
            : 'Normal Forward Flow Profile',
      severityTier: svi !== null && svi < 35 ? 'moderate' : ci !== null && ci < 2.2 ? 'severe' : 'normal',
      summary: `LVOT SV ${formatMetric(sv, 1)} mL${svi !== null ? ` (SVI ${formatMetric(svi, 1)} mL/m²)` : ''}${ci !== null ? `, CI ${formatMetric(ci, 2)} L/min/m²` : ''}. Verify LVOT diameter accuracy (+1 mm shifts CSA by ${formatMetric(squaredErrorPct, 1)}%).`,
      guidelineId: 'ase-eacvi-2017-aortic-stenosis',
      guidelineCitation: 'Baumgartner et al. EACVI/ASE 2017 (DOI: 10.1016/j.echo.2017.02.011)',
      requiresMultiparametricConfirmation: true,
      caveats: ['Compare LVOT forward SV against volumetric SV (EDV − ESV) when mitral regurgitation is suspected.'],
    },
    assumptions: ['Laminar flat velocity profile in the LVOT with coaxial PW Doppler placement 3–10 mm proximal to aortic annulus.'],
    limitations: [
      'Squared diameter error propagation is the #1 source of continuity-equation error.',
      'Dynamic LVOT obstruction (SAM/sigmoid septum) invalidates standard PW LVOT VTI placement.',
      'In significant AR or VSD, LVOT SV overestimates net systemic forward stroke volume.',
    ],
    guidelineReferences: guidelines,
  };
}

// ============================================================================
// 4. AORTIC STENOSIS LABORATORY — CONTINUITY & INTEGRATED PATHWAYS (Section 12)
// ============================================================================

export function calculateAorticStenosisHaemodynamics(params: {
  lvotDiameterMm?: number | null;
  lvotVtiCm?: number | null;
  avVtiCm?: number | null;
  avPeakVelocityMs?: number | null;
  avMeanGradientMmHg?: number | null;
  lvotPeakVelocityMs?: number | null;
  bsaM2?: number | null;
  lvefPercent?: number | null;
  ascendingAortaMm?: number | null;
}): EchoCalculationResult<{
  lvotCsaCm2: number;
  strokeVolumeMl: number;
  sviMlM2: number | null;
  avaCm2: number;
  indexedAvaCm2M2: number | null;
  dimensionlessIndexVti: number;
  peakVelocityRatio: number | null;
  asPathway: string;
}> {
  const issues: EchoCalculationValidationIssue[] = [];
  validateRequiredPositive(params.lvotDiameterMm, 'lvotDiameterMm', 'LVOT Diameter', issues, { min: 14, max: 32, unit: 'mm' });
  validateRequiredPositive(params.lvotVtiCm, 'lvotVtiCm', 'LVOT VTI', issues, { min: 6, max: 45, unit: 'cm' });
  validateRequiredPositive(params.avVtiCm, 'avVtiCm', 'Aortic Valve CW VTI', issues, { min: 15, max: 220, unit: 'cm' });
  const hasVmax = validateOptionalPositive(params.avPeakVelocityMs, 'avPeakVelocityMs', 'AV Peak Velocity (Vmax)', issues, { min: 1.0, max: 7.5, unit: 'm/s' });
  const hasMeanG = validateOptionalPositive(params.avMeanGradientMmHg, 'avMeanGradientMmHg', 'AV Mean Gradient', issues, { min: 2, max: 160, unit: 'mmHg' });
  const hasLvotVmax = validateOptionalPositive(params.lvotPeakVelocityMs, 'lvotPeakVelocityMs', 'LVOT Peak Velocity', issues, { min: 0.4, max: 3.0, unit: 'm/s' });
  const hasBsa = validateOptionalPositive(params.bsaM2, 'bsaM2', 'BSA', issues, { min: 1.0, max: 3.2, unit: 'm²' });
  const hasLvef = validateOptionalPositive(params.lvefPercent, 'lvefPercent', 'LVEF', issues, { min: 10, max: 85, unit: '%' });

  if (params.ascendingAortaMm && params.ascendingAortaMm < 30) {
    issues.push({
      code: 'PRESSURE_RECOVERY_SMALL_AORTA',
      severity: 'clinical_unusual_warning',
      message: `Small ascending aorta (<30 mm) increases pressure recovery; Doppler AVA may overestimate haemodynamic severity compared to energy loss index (ELI).`,
    });
  }

  const guidelines = [
    buildVerifiedGuidelineNote('ase-eacvi-2017-aortic-stenosis', 'Table 3 & Stepwise Integrated AS Grading Algorithm'),
    buildVerifiedGuidelineNote('esc-eacts-2025-vhd', 'Severe AS Categories, DSE & CT Calcium Scoring'),
    buildVerifiedGuidelineNote('acc-aha-2020-vhd', 'Stages of Aortic Stenosis (Stage D1–D3)'),
  ];

  const formulaText =
    'AVA = (LVOT CSA × LVOT VTI) / AV VTI;  AVAi = AVA / BSA;  DVI = LVOT VTI / AV VTI';

  if (hasBlockingValidationErrors(issues)) {
    return {
      calculatorId: 'aortic_stenosis_lab',
      calculatorName: 'Aortic Stenosis Continuity & Integrated Haemodynamic Laboratory',
      domain: 'aortic-stenosis',
      clinicalIndication: 'Integrated grading of native aortic stenosis severity, flow-gradient concordance, and discordant-AS diagnostic pathways.',
      formulaText,
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: ['Accurate LVOT diameter, multi-window CW interrogation (including right parasternal / suprasternal), and normotensive blood pressure during acquisition.'],
      limitations: [
        'NEVER diagnose severe AS using AVA alone — integrate Vmax, mean gradient, DVI, SVI, LVEF, valve calcification, and blood pressure.',
        'Hypertension during scanning can lower transvalvular gradients and alter concordance.',
      ],
      guidelineReferences: guidelines,
    };
  }

  const dCm = mmToCm(params.lvotDiameterMm!);
  const csa = Math.PI * (dCm / 2) ** 2;
  const sv = csa * params.lvotVtiCm!;
  const ava = sv / params.avVtiCm!;
  const dvi = params.lvotVtiCm! / params.avVtiCm!;
  const peakVelRatio = hasLvotVmax && hasVmax ? params.lvotPeakVelocityMs! / params.avPeakVelocityMs! : null;
  const indexedAva = hasBsa ? ava / params.bsaM2! : null;
  const svi = hasBsa ? sv / params.bsaM2! : null;

  // Integrated AS Pathway Logic (NEVER diagnosing severe AS from AVA alone!)
  const avaSevereRange = ava < 1.0;
  const highGradient = (hasVmax && params.avPeakVelocityMs! >= 4.0) || (hasMeanG && params.avMeanGradientMmHg! >= 40);
  const lowFlow = svi !== null && svi < 35;
  const normalFlow = svi !== null && svi >= 35;
  const reducedEf = hasLvef && params.lvefPercent! < 50;
  const preservedEf = hasLvef && params.lvefPercent! >= 50;

  let asPathway = 'Multiparametric Integration Required';
  let classification: EchoClinicalClassification;

  if (!hasVmax && !hasMeanG) {
    asPathway = 'AVA Only Supplied — Velocity & Mean Gradient Required Before Grading';
    classification = {
      categoryLabel: 'Incomplete AS Dataset — Do Not Grade Severe AS From AVA Alone',
      severityTier: 'indeterminate',
      summary: `Calculated AVA is ${formatMetric(ava, 2)} cm² (DVI ${formatMetric(dvi, 2)}), but AV peak velocity and mean gradient were not supplied. Guideline grading strictly requires integrating Vmax, mean gradient, SVI, and LVEF.`,
      guidelineId: 'ase-eacvi-2017-aortic-stenosis',
      guidelineCitation: 'Baumgartner et al. EACVI/ASE 2017 (DOI: 10.1016/j.echo.2017.02.011)',
      requiresMultiparametricConfirmation: true,
      caveats: ['Never diagnose severe AS from calculated AVA alone.'],
    };
  } else if (avaSevereRange && highGradient) {
    asPathway = 'Concordant High-Gradient Severe AS (Stage D1)';
    classification = {
      categoryLabel: 'Concordant High-Gradient Severe Aortic Stenosis',
      severityTier: 'severe',
      summary: `Concordant severe criteria: AVA ${formatMetric(ava, 2)} cm² (<1.0), ${hasVmax ? `Vmax ${formatMetric(params.avPeakVelocityMs!, 2)} m/s` : ''}${hasMeanG ? `, mean ΔP ${formatMetric(params.avMeanGradientMmHg!, 0)} mmHg` : ''}, DVI ${formatMetric(dvi, 2)}. Exclude reversible high-output states (anaemia, hyperthyroidism, AV fistula, significant AR).`,
      guidelineId: 'ase-eacvi-2017-aortic-stenosis',
      guidelineCitation: 'Baumgartner et al. EACVI/ASE 2017 (DOI: 10.1016/j.echo.2017.02.011)',
      requiresMultiparametricConfirmation: false,
      caveats: ['Confirm absence of high-flow reversible states before finalising intervention timing.'],
    };
  } else if (avaSevereRange && !highGradient) {
    // DISCORDANT SMALL AVA + LOW GRADIENT — Differentiate by LVEF and SVI!
    if (reducedEf) {
      asPathway = 'Classical Low-Flow, Low-Gradient AS Pathway (DSE Indicated)';
      classification = {
        categoryLabel: 'Classical Low-Flow, Low-Gradient AS Pattern (Discordant — DSE Required)',
        severityTier: 'pathway_required',
        summary: `AVA ${formatMetric(ava, 2)} cm² (<1.0) with low gradient (${hasMeanG ? `mean ΔP ${formatMetric(params.avMeanGradientMmHg!, 0)} mmHg <40` : `Vmax ${formatMetric(params.avPeakVelocityMs!, 2)} m/s <4.0`}) and LVEF ${formatMetric(params.lvefPercent!, 0)}% (<50%). Low-dose dobutamine stress echocardiography (DSE) is indicated to distinguish true-severe AS from pseudo-severe AS and assess flow reserve (≥20% SV rise); if no flow reserve, obtain CT aortic valve calcium score.`,
        guidelineId: 'ase-eacvi-2017-aortic-stenosis',
        guidelineCitation: 'Baumgartner et al. EACVI/ASE 2017 & 2025 ESC/EACTS VHD',
        requiresMultiparametricConfirmation: true,
        caveats: ['Re-verify LVOT diameter and multi-window CW alignment before ordering DSE.'],
      };
    } else if (preservedEf && lowFlow) {
      asPathway = 'Paradoxical Low-Flow, Low-Gradient AS Pathway (CT AV Calcium Indicated)';
      classification = {
        categoryLabel: 'Paradoxical Low-Flow, Low-Gradient AS Pattern (Discordant — CT AVC Required)',
        severityTier: 'pathway_required',
        summary: `AVA ${formatMetric(ava, 2)} cm² (<1.0), low gradient, preserved LVEF (${formatMetric(params.lvefPercent!, 0)}%), and low flow (SVI ${formatMetric(svi!, 1)} mL/m² <35). First exclude measurement error and uncontrolled hypertension; next perform cardiac CT aortic valve calcium scoring (ESC/ASE thresholds: severe very likely >3000 AU men / >1600 AU women; likely >2000 men / >1200 women).`,
        guidelineId: 'ase-eacvi-2017-aortic-stenosis',
        guidelineCitation: 'Baumgartner et al. EACVI/ASE 2017 & 2025 ESC/EACTS VHD',
        requiresMultiparametricConfirmation: true,
        caveats: ['Small hypertrophied LV, AF, MR, or mitral stenosis commonly cause low SVI despite preserved LVEF.'],
      };
    } else if (preservedEf && normalFlow) {
      asPathway = 'Normal-Flow, Low-Gradient Discordant AS';
      classification = {
        categoryLabel: 'Normal-Flow, Low-Gradient Discordant AS (Moderate AS Most Likely — Audit Measurements)',
        severityTier: 'pathway_required',
        summary: `AVA ${formatMetric(ava, 2)} cm² (<1.0) with low gradient despite preserved LVEF (${formatMetric(params.lvefPercent!, 0)}%) and normal flow (SVI ${formatMetric(svi!, 1)} mL/m² ≥35). Audit LVOT diameter underestimation, missed right-parasternal CW jet, small body size (check AVAi ${formatMetric(indexedAva!, 2)} cm²/m²), systemic hypertension, and consider CT aortic valve calcium scoring.`,
        guidelineId: 'ase-eacvi-2017-aortic-stenosis',
        guidelineCitation: 'Baumgartner et al. EACVI/ASE 2017 (DOI: 10.1016/j.echo.2017.02.011)',
        requiresMultiparametricConfirmation: true,
        caveats: ['Normal-flow low-gradient discordant AS frequently reflects moderate AS or LVOT underestimation rather than severe AS.'],
      };
    } else {
      asPathway = 'Discordant Small AVA / Low Gradient — Supply LVEF & BSA (SVI) to Route Pathway';
      classification = {
        categoryLabel: 'Discordant AS Haemodynamics — LVEF & SVI Needed for Pathway Classification',
        severityTier: 'indeterminate',
        summary: `AVA ${formatMetric(ava, 2)} cm² (<1.0) is discordant with low gradient/velocity. Supply LVEF and BSA (for SVI) to differentiate classical LF-LG, paradoxical LF-LG, and normal-flow low-gradient AS.`,
        guidelineId: 'ase-eacvi-2017-aortic-stenosis',
        guidelineCitation: 'Baumgartner et al. EACVI/ASE 2017 (DOI: 10.1016/j.echo.2017.02.011)',
        requiresMultiparametricConfirmation: true,
        caveats: ['Do not diagnose severe AS from AVA alone when gradient is discordant.'],
      };
    }
  } else if (!avaSevereRange && highGradient) {
    asPathway = 'High Gradient With AVA ≥1.0 cm² — Evaluate High-Output State / AR / LVOT Overestimation';
    classification = {
      categoryLabel: 'Discordant High Gradient With AVA ≥1.0 cm² — Exclude High-Flow State or Measurement Error',
      severityTier: 'pathway_required',
      summary: `High velocity/gradient despite AVA ${formatMetric(ava, 2)} cm² (≥1.0). Audit LVOT diameter overestimation, significant aortic regurgitation, high cardiac output states (anaemia, AV fistula, sepsis), or large body surface area (check AVAi).`,
      guidelineId: 'ase-eacvi-2017-aortic-stenosis',
      guidelineCitation: 'Baumgartner et al. EACVI/ASE 2017 (DOI: 10.1016/j.echo.2017.02.011)',
      requiresMultiparametricConfirmation: true,
      caveats: ['Check DVI (<0.25 favours severe AS independent of LVOT diameter errors).'],
    };
  } else {
    const isModerate =
      ava <= 1.5 ||
      (hasVmax && params.avPeakVelocityMs! >= 3.0) ||
      (hasMeanG && params.avMeanGradientMmHg! >= 20);
    asPathway = isModerate ? 'Moderate Native Aortic Stenosis' : 'Mild Native Aortic Stenosis / Sclerosis';
    classification = {
      categoryLabel: asPathway,
      severityTier: isModerate ? 'moderate' : 'mild',
      summary: `AVA ${formatMetric(ava, 2)} cm², DVI ${formatMetric(dvi, 2)}${hasVmax ? `, Vmax ${formatMetric(params.avPeakVelocityMs!, 2)} m/s` : ''}${hasMeanG ? `, mean ΔP ${formatMetric(params.avMeanGradientMmHg!, 0)} mmHg` : ''} — consistent with ${asPathway.toLowerCase()}.`,
      guidelineId: 'ase-eacvi-2017-aortic-stenosis',
      guidelineCitation: 'Baumgartner et al. EACVI/ASE 2017 (DOI: 10.1016/j.echo.2017.02.011)',
      requiresMultiparametricConfirmation: false,
      caveats: ['Ensure highest-velocity CW Doppler envelope was obtained across apical, right parasternal, and suprasternal windows.'],
    };
  }

  return {
    calculatorId: 'aortic_stenosis_lab',
    calculatorName: 'Aortic Stenosis Continuity & Integrated Haemodynamic Laboratory',
    domain: 'aortic-stenosis',
    clinicalIndication: 'Integrated grading of native aortic stenosis severity, flow-gradient concordance, and discordant-AS diagnostic pathways.',
    formulaText,
    valid: true,
    issues,
    metrics: {
      lvotCsaCm2: csa,
      strokeVolumeMl: sv,
      sviMlM2: svi,
      avaCm2: ava,
      indexedAvaCm2M2: indexedAva,
      dimensionlessIndexVti: dvi,
      peakVelocityRatio: peakVelRatio,
      asPathway,
    },
    displayMetrics: [
      { key: 'avaCm2', label: 'Aortic Valve Area (AVA)', valueDisplay: formatMetric(ava, 2), unit: 'cm²', referenceRange: 'Severe <1.0 cm² (requires integrated flow/gradient check)' },
      ...(indexedAva !== null
        ? [{ key: 'indexedAvaCm2M2', label: 'Indexed AVA (AVAi)', valueDisplay: formatMetric(indexedAva, 2), unit: 'cm²/m²', referenceRange: 'Severe <0.60 cm²/m²' }]
        : []),
      {
        key: 'dimensionlessIndexVti',
        label: 'Dimensionless Index (DVI = LVOT VTI / AV VTI)',
        valueDisplay: formatMetric(dvi, 2),
        unit: 'ratio',
        referenceRange: 'Severe <0.25 (eliminates LVOT diameter error)',
      },
      ...(peakVelRatio !== null
        ? [{ key: 'peakVelocityRatio', label: 'Peak-Velocity Ratio (LVOT Vmax / AV Vmax)', valueDisplay: formatMetric(peakVelRatio, 2), unit: 'ratio', referenceRange: 'Separately labelled velocity ratio (<0.25 severe)' }]
        : []),
      ...(svi !== null
        ? [{ key: 'sviMlM2', label: 'Stroke Volume Index (SVI)', valueDisplay: formatMetric(svi, 1), unit: 'mL/m²', referenceRange: 'Low flow <35 mL/m²' }]
        : []),
    ],
    steps: [
      {
        label: 'LVOT CSA & Forward Stroke Volume',
        expression: `π × (${formatMetric(dCm, 2)}/2)² × ${formatMetric(params.lvotVtiCm!, 1)} cm`,
        valueDisplay: `CSA ${formatMetric(csa, 2)} cm² → SV ${formatMetric(sv, 1)} mL`,
        rawValue: sv,
        unit: 'mL',
      },
      {
        label: 'Continuity-Equation AVA',
        expression: `${formatMetric(sv, 2)} cm³ / ${formatMetric(params.avVtiCm!, 1)} cm`,
        valueDisplay: `${formatMetric(ava, 2)} cm²`,
        rawValue: ava,
        unit: 'cm²',
      },
      {
        label: 'Dimensionless Velocity Index (VTI Ratio)',
        expression: `${formatMetric(params.lvotVtiCm!, 1)} / ${formatMetric(params.avVtiCm!, 1)}`,
        valueDisplay: formatMetric(dvi, 2),
        rawValue: dvi,
      },
    ],
    classification,
    assumptions: [
      'Continuity equation assumes conservation of systolic stroke volume between LVOT and aortic orifice.',
      'DVI avoids squared LVOT diameter error but remains sensitive to PW sample placement and dynamic subaortic acceleration.',
    ],
    limitations: [
      'Never diagnose severe AS from AVA alone; integrate Vmax, mean gradient, SVI, LVEF, blood pressure, and valve calcification.',
      'Multi-window CW interrogation (right parasternal, suprasternal) is mandatory to avoid underestimating Vmax.',
    ],
    guidelineReferences: guidelines,
  };
}

// ============================================================================
// 5. MITRAL STENOSIS LABORATORY (Section 13)
// ============================================================================

export function calculateMitralStenosisHaemodynamics(params: {
  phtMs?: number | null;
  planimetryAreaCm2?: number | null;
  lvotStrokeVolumeMl?: number | null;
  mitralVtiCm?: number | null;
  meanTransmitralGradientMmHg?: number | null;
  heartRateBpm?: number | null;
  rhythm?: 'sinus' | 'atrial_fibrillation';
  aetiology?: 'native_rheumatic' | 'degenerative_mac' | 'prosthetic_valve';
  significantArPresent?: boolean;
  significantMrPresent?: boolean;
  postCommissurotomyRecent?: boolean;
  alteredAvCompliance?: boolean;
}): EchoCalculationResult<{
  mvaPhtCm2: number | null;
  mvaPlanimetryCm2: number | null;
  mvaContinuityCm2: number | null;
  phtReliabilityValid: boolean;
  continuityAssumptionsSatisfied: boolean;
}> {
  const issues: EchoCalculationValidationIssue[] = [];
  const hasPht = validateOptionalPositive(params.phtMs, 'phtMs', 'Pressure Half-Time (PHT)', issues, { min: 40, max: 600, unit: 'ms' });
  const hasPlan = validateOptionalPositive(params.planimetryAreaCm2, 'planimetryAreaCm2', 'Direct Planimetry MVA', issues, { min: 0.3, max: 6.0, unit: 'cm²' });
  const hasSv = validateOptionalPositive(params.lvotStrokeVolumeMl, 'lvotStrokeVolumeMl', 'LVOT Stroke Volume', issues);
  const hasMvVti = validateOptionalPositive(params.mitralVtiCm, 'mitralVtiCm', 'Mitral Inflow CW VTI', issues);
  const hasMeanG = validateOptionalPositive(params.meanTransmitralGradientMmHg, 'meanTransmitralGradientMmHg', 'Mean Transmitral Gradient', issues, { min: 1, max: 35, unit: 'mmHg' });
  const hasHr = validateOptionalPositive(params.heartRateBpm, 'heartRateBpm', 'Heart Rate', issues, { min: 35, max: 190, unit: 'bpm' });

  if (!hasPht && !hasPlan && !(hasSv && hasMvVti)) {
    issues.push({
      code: 'NO_MS_MVA_INPUT',
      severity: 'missing_required',
      message: 'Provide at least one MVA input: PHT (ms), calibrated direct planimetry (cm²), or LVOT SV + Mitral VTI.',
    });
  }

  const aetiology = params.aetiology ?? 'native_rheumatic';
  const phtInvalidReasons: string[] = [];
  if (aetiology === 'degenerative_mac') {
    phtInvalidReasons.push('Degenerative/calcific MAC MS has altered LA/LV compliance; 220/PHT is unreliable.');
  }
  if (aetiology === 'prosthetic_valve') {
    phtInvalidReasons.push('220/PHT must NOT be applied to prosthetic mitral valves (use ASE 2024 prosthetic criteria).');
  }
  if (params.significantArPresent) {
    phtInvalidReasons.push('Significant aortic regurgitation raises LV diastolic pressure rapidly, shortening PHT and overestimating MVA.');
  }
  if (params.postCommissurotomyRecent) {
    phtInvalidReasons.push('Immediately after percutaneous balloon mitral commissurotomy (PBMC), acute LA compliance shifts invalidate 220/PHT.');
  }
  if (params.alteredAvCompliance) {
    phtInvalidReasons.push('Altered net atrioventricular compliance invalidates the empirical 220 constant.');
  }
  if (hasHr && params.heartRateBpm! > 100) {
    phtInvalidReasons.push(`Tachycardia (${params.heartRateBpm} bpm) shortens diastole, raising mean gradient and impairing PHT slope measurement.`);
  }

  const phtReliabilityValid = phtInvalidReasons.length === 0;
  for (const reason of phtInvalidReasons) {
    issues.push({
      code: 'PHT_LIMITATION_ACTIVE',
      severity: 'assumption_violation',
      message: reason,
    });
  }

  const continuityAssumptionsSatisfied =
    hasSv && hasMvVti && !params.significantMrPresent && !params.significantArPresent;
  if (hasSv && hasMvVti && !continuityAssumptionsSatisfied) {
    issues.push({
      code: 'MS_CONTINUITY_ASSUMPTION_VIOLATED',
      severity: 'assumption_violation',
      message:
        'Mitral continuity equation (MVA = SV_LVOT / VTI_MV) is invalid in the presence of significant MR or AR because transmitral and LVOT stroke volumes are unequal.',
    });
  }

  const guidelines = [
    buildVerifiedGuidelineNote('eae-ase-2009-valve-stenosis', 'Mitral Stenosis MVA, PHT, Planimetry & Mean Gradient'),
    buildVerifiedGuidelineNote('esc-eacts-2025-vhd', 'Significant Rheumatic Mitral Stenosis (MVA ≤1.5 cm²)'),
    buildVerifiedGuidelineNote('ase-2024-prosthetic-valves', 'Prosthetic Mitral Valve Haemodynamics'),
  ];

  const formulaText = 'MVA_PHT (cm²) = 220 / PHT (ms);  MVA_Continuity = SV_LVOT / VTI_MV (only without significant MR/AR)';

  if (hasBlockingValidationErrors(issues)) {
    return {
      calculatorId: 'mitral_stenosis_lab',
      calculatorName: 'Mitral Stenosis Laboratory (PHT, Planimetry & Continuity)',
      domain: 'mitral-stenosis',
      clinicalIndication: 'Multiparametric quantification of native rheumatic mitral stenosis while enforcing PHT and continuity haemodynamic caveats.',
      formulaText,
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: ['Direct 2D/3D planimetry at leaflet tips in short axis is the reference method when image quality permits.'],
      limitations: [
        '220/PHT fails in AR, altered AV compliance, immediately post-commissurotomy, tachycardia, degenerative MAC, and prosthetic mitral valves.',
        'Transmitral mean gradient is strongly heart-rate and flow dependent (always report concurrent HR and rhythm).',
      ],
      guidelineReferences: guidelines,
    };
  }

  const mvaPht = hasPht ? 220 / params.phtMs! : null;
  const mvaPlan = hasPlan ? params.planimetryAreaCm2! : null;
  const mvaCont = continuityAssumptionsSatisfied ? params.lvotStrokeVolumeMl! / params.mitralVtiCm! : null;

  // Choose primary reliable MVA for native rheumatic grading only
  const primaryMva = mvaPlan ?? (phtReliabilityValid ? mvaPht : null) ?? mvaCont;

  let classification: EchoClinicalClassification;
  if (aetiology !== 'native_rheumatic') {
    classification = {
      categoryLabel:
        aetiology === 'prosthetic_valve'
          ? 'Prosthetic Mitral Valve — Native Rheumatic MS Cutoffs Not Applied'
          : 'Degenerative / Calcific MAC Mitral Stenosis — Native Rheumatic Cutoffs Not Applied Indiscriminately',
      severityTier: 'pathway_required',
      summary:
        aetiology === 'prosthetic_valve'
          ? 'Do not apply native rheumatic 220/PHT or 1.5 cm² cutoffs to prosthetic valves; consult ASE 2024 prosthetic valve-specific normal profiles, EOA, DVI, and leaflet motion.'
          : 'Degenerative MAC stenosis differs in orifice geometry and compliance from rheumatic commissural fusion; prioritise 3D/2D planimetry, continuity EOA (if no MR/AR), mean gradient with HR, and pulmonary pressure.',
      guidelineId: aetiology === 'prosthetic_valve' ? 'ase-2024-prosthetic-valves' : 'eae-ase-2009-valve-stenosis',
      guidelineCitation:
        aetiology === 'prosthetic_valve'
          ? 'Zoghbi et al. ASE Prosthetic Valves 2024 (DOI: 10.1016/j.echo.2023.10.004)'
          : 'Baumgartner et al. EAE/ASE Valve Stenosis 2009',
      requiresMultiparametricConfirmation: true,
      caveats: phtInvalidReasons,
    };
  } else if (primaryMva === null) {
    classification = {
      categoryLabel: 'Native MS — Reliable MVA Unavailable (PHT / Continuity Assumptions Violated)',
      severityTier: 'indeterminate',
      summary:
        'Because PHT or continuity assumptions are violated and direct planimetry was not supplied, obtain calibrated 2D/3D orifice planimetry before grading severity.',
      guidelineId: 'eae-ase-2009-valve-stenosis',
      guidelineCitation: 'Baumgartner et al. EAE/ASE 2009 & 2025 ESC/EACTS VHD',
      requiresMultiparametricConfirmation: true,
      caveats: phtInvalidReasons,
    };
  } else if (primaryMva <= 1.0) {
    classification = {
      categoryLabel: 'Very Severe / Critical Rheumatic Mitral Stenosis (MVA ≤1.0 cm²)',
      severityTier: 'severe',
      summary: `Reliable MVA ${formatMetric(primaryMva, 2)} cm² (≤1.0 cm²)${hasMeanG ? `, mean gradient ${formatMetric(params.meanTransmitralGradientMmHg!, 1)} mmHg` : ''}${hasHr ? ` at HR ${params.heartRateBpm} bpm` : ''}. Integrate Wilkins/Cormier valve morphology and pulmonary pressures.`,
      guidelineId: 'esc-eacts-2025-vhd',
      guidelineCitation: '2025 ESC/EACTS VHD Guidelines (DOI: 10.1093/eurheartj/ehaf194)',
      requiresMultiparametricConfirmation: true,
      caveats: ['Report mean gradient strictly alongside concurrent heart rate and rhythm.'],
    };
  } else if (primaryMva <= 1.5) {
    classification = {
      categoryLabel: 'Clinically Significant / Severe Rheumatic Mitral Stenosis (MVA ≤1.5 cm²)',
      severityTier: 'severe',
      summary: `Reliable MVA ${formatMetric(primaryMva, 2)} cm² (≤1.5 cm² — ESC/AHA threshold for clinically significant MS). Correlate with mean gradient (>10 mmHg severe at normal HR), SPAP (>50 mmHg), and morphology.`,
      guidelineId: 'esc-eacts-2025-vhd',
      guidelineCitation: '2025 ESC/EACTS VHD Guidelines (DOI: 10.1093/eurheartj/ehaf194)',
      requiresMultiparametricConfirmation: true,
      caveats: ['Mean gradient depends on heart rate and cardiac output; in AF average ≥5 beats.'],
    };
  } else {
    classification = {
      categoryLabel: 'Progressive / Non-Severe Native Mitral Stenosis (MVA >1.5 cm²)',
      severityTier: 'mild',
      summary: `Reliable MVA ${formatMetric(primaryMva, 2)} cm² (>1.5 cm²). If exertional symptoms are discordant with resting findings, consider exercise stress echocardiography.`,
      guidelineId: 'esc-eacts-2025-vhd',
      guidelineCitation: '2025 ESC/EACTS VHD Guidelines (DOI: 10.1093/eurheartj/ehaf194)',
      requiresMultiparametricConfirmation: false,
      caveats: ['Verify orifice level on short-axis planimetry is truly at the leaflet tips (smallest orifice).'],
    };
  }

  return {
    calculatorId: 'mitral_stenosis_lab',
    calculatorName: 'Mitral Stenosis Laboratory (PHT, Planimetry & Continuity)',
    domain: 'mitral-stenosis',
    clinicalIndication: 'Multiparametric quantification of mitral stenosis with strict haemodynamic assumption checks.',
    formulaText,
    valid: true,
    issues,
    metrics: {
      mvaPhtCm2: mvaPht,
      mvaPlanimetryCm2: mvaPlan,
      mvaContinuityCm2: mvaCont,
      phtReliabilityValid,
      continuityAssumptionsSatisfied,
    },
    displayMetrics: [
      ...(mvaPht !== null
        ? [
            {
              key: 'mvaPhtCm2',
              label: 'MVA by Pressure Half-Time (220 / PHT)',
              valueDisplay: formatMetric(mvaPht, 2),
              unit: 'cm²',
              referenceRange: phtReliabilityValid ? 'Significant MS ≤1.5 cm²' : 'CAUTION: PHT assumption violated',
            },
          ]
        : []),
      ...(mvaPlan !== null
        ? [{ key: 'mvaPlanimetryCm2', label: 'Direct Planimetry MVA', valueDisplay: formatMetric(mvaPlan, 2), unit: 'cm²', referenceRange: 'Reference method when well-visualised' }]
        : []),
      ...(mvaCont !== null
        ? [{ key: 'mvaContinuityCm2', label: 'Continuity Equation MVA', valueDisplay: formatMetric(mvaCont, 2), unit: 'cm²', referenceRange: 'Valid (no significant MR/AR flagged)' }]
        : []),
    ],
    steps: [
      ...(mvaPht !== null
        ? [{ label: 'Pressure Half-Time MVA', expression: `220 / ${params.phtMs} ms`, valueDisplay: `${formatMetric(mvaPht, 2)} cm²`, rawValue: mvaPht, unit: 'cm²' }]
        : []),
      ...(mvaPlan !== null
        ? [{ label: 'Direct Calibrated Planimetry', expression: 'Traced leaflet-tip orifice area', valueDisplay: `${formatMetric(mvaPlan, 2)} cm²`, rawValue: mvaPlan, unit: 'cm²' }]
        : []),
      ...(mvaCont !== null
        ? [{ label: 'Continuity MVA', expression: `${formatMetric(params.lvotStrokeVolumeMl!, 1)} mL / ${formatMetric(params.mitralVtiCm!, 1)} cm`, valueDisplay: `${formatMetric(mvaCont, 2)} cm²`, rawValue: mvaCont, unit: 'cm²' }]
        : []),
    ],
    classification,
    assumptions: ['Native rheumatic criteria apply strictly to rheumatic commissural fusion at controlled resting heart rates.'],
    limitations: [
      'PHT is distorted by AR, abnormal LA/LV compliance, recent PBMC, tachycardia, MAC, and mitral prostheses.',
      'Continuity equation fails whenever significant MR or AR alters equality of transmitral and LVOT stroke volumes.',
    ],
    guidelineReferences: guidelines,
  };
}

// ============================================================================
// 6. VALVULAR REGURGITATION LABORATORY — PISA, EROA, RVOL, RF (Section 14)
// ============================================================================

export type RegurgitationLesionType = 'primary_mr' | 'secondary_mr' | 'aortic_regurgitation' | 'tricuspid_regurgitation';

export function calculateValvularRegurgitationHaemodynamics(params: {
  lesion: RegurgitationLesionType;
  pisaRadiusCm?: number | null;
  pisaRadiusUnit?: 'cm' | 'mm';
  aliasingVelocityCmS?: number | null;
  aliasingVelocityUnit?: 'cm/s' | 'm/s';
  peakRegurgVelocityMs?: number | null;
  regurgVtiCm?: number | null;
  totalStrokeVolumeMl?: number | null;
  forwardStrokeVolumeMl?: number | null;
  venaContractaMm?: number | null;
  eccentricOrMultipleJets?: boolean;
  nonHolosystolicOrDynamic?: boolean;
}): EchoCalculationResult<{
  pisaRadiusCm: number | null;
  aliasingVelocityCmS: number | null;
  peakRegurgVelocityCmS: number | null;
  pisaFlowRateMlSec: number | null;
  eroaCm2: number | null;
  regurgitantVolumePisaMl: number | null;
  regurgitantVolumeVolumetricMl: number | null;
  regurgitantFractionPercent: number | null;
}> {
  const issues: EchoCalculationValidationIssue[] = [];
  const rUnit = params.pisaRadiusUnit ?? 'cm';
  const vaUnit = params.aliasingVelocityUnit ?? 'cm/s';

  const hasR = validateOptionalPositive(params.pisaRadiusCm, 'pisaRadiusCm', 'PISA Radius (r)', issues);
  const hasVa = validateOptionalPositive(params.aliasingVelocityCmS, 'aliasingVelocityCmS', 'Aliasing Velocity (Va)', issues);
  const hasVmax = validateOptionalPositive(params.peakRegurgVelocityMs, 'peakRegurgVelocityMs', 'Peak Regurgitant Velocity (Vmax)', issues, {
    min: 1.5,
    max: 7.5,
    unit: 'm/s',
  });
  const hasVti = validateOptionalPositive(params.regurgVtiCm, 'regurgVtiCm', 'Regurgitant CW VTI', issues, {
    min: 20,
    max: 350,
    unit: 'cm',
  });
  const hasTotalSv = validateOptionalPositive(params.totalStrokeVolumeMl, 'totalStrokeVolumeMl', 'Total Stroke Volume', issues);
  const hasForwardSv = validateOptionalPositive(params.forwardStrokeVolumeMl, 'forwardStrokeVolumeMl', 'Forward Stroke Volume', issues);
  const hasVc = validateOptionalPositive(params.venaContractaMm, 'venaContractaMm', 'Vena Contracta Width', issues, {
    min: 1,
    max: 25,
    unit: 'mm',
  });

  if (hasTotalSv && hasForwardSv && params.forwardStrokeVolumeMl! > params.totalStrokeVolumeMl!) {
    issues.push({
      code: 'FORWARD_SV_EXCEEDS_TOTAL_SV',
      severity: 'impossible_input',
      message: `Forward stroke volume (${params.forwardStrokeVolumeMl} mL) cannot exceed total stroke volume (${params.totalStrokeVolumeMl} mL) in isolated regurgitation.`,
    });
  }

  const rCm = hasR ? (rUnit === 'mm' ? mmToCm(params.pisaRadiusCm!) : params.pisaRadiusCm!) : null;
  const vaCmS = hasVa ? (vaUnit === 'm/s' ? params.aliasingVelocityCmS! * 100 : params.aliasingVelocityCmS!) : null;
  const vmaxCmS = hasVmax ? params.peakRegurgVelocityMs! * 100 : null;

  if (rCm !== null && rCm > 2.5) {
    issues.push({
      code: 'UNUSUAL_PISA_RADIUS',
      field: 'pisaRadiusCm',
      severity: 'clinical_unusual_warning',
      message: `PISA radius ${formatMetric(rCm, 2)} cm exceeds 2.5 cm. Verify cm vs mm unit selection.`,
    });
  }
  if (vaCmS !== null && vmaxCmS !== null && vaCmS >= vmaxCmS) {
    issues.push({
      code: 'ALIASING_EXCEEDS_PEAK_VELOCITY',
      severity: 'impossible_input',
      message: `Aliasing velocity (${formatMetric(vaCmS, 1)} cm/s) cannot equal or exceed peak regurgitant velocity (${formatMetric(vmaxCmS, 1)} cm/s).`,
    });
  }

  if (!hasR && !(hasTotalSv && hasForwardSv) && !hasVc) {
    issues.push({
      code: 'NO_REGURG_INPUTS',
      severity: 'missing_required',
      message: 'Provide PISA inputs (r, Va, Vmax, VTI), volumetric stroke volumes (total & forward SV), or vena contracta width.',
    });
  }

  if (params.eccentricOrMultipleJets) {
    issues.push({
      code: 'PISA_ECCENTRIC_OR_MULTIPLE_JETS',
      severity: 'assumption_violation',
      message: 'Eccentric, wall-impinging, or multiple jets violate hemispheric PISA assumptions; corroborate with volumetric/CMR quantification.',
    });
  }
  if (params.nonHolosystolicOrDynamic) {
    issues.push({
      code: 'PISA_NON_HOLOSYSTOLIC_OVERESTIMATION',
      severity: 'assumption_violation',
      message: 'Non-holosystolic or dynamic regurgitation (e.g. late-systolic MVP) causes single-frame peak PISA EROA to overestimate total regurgitant volume.',
    });
  }
  if (params.lesion === 'secondary_mr') {
    issues.push({
      code: 'SECONDARY_MR_ELLIPTICAL_ORIFICE',
      severity: 'clinical_unusual_warning',
      message: 'Secondary (functional) MR frequently has a crescentic/elliptical regurgitant orifice along the coaptation line, causing hemispheric 2D PISA to underestimate true EROA.',
    });
  }
  if (params.lesion === 'tricuspid_regurgitation') {
    issues.push({
      code: 'TR_PISA_LOW_VELOCITY_CAVEAT',
      severity: 'clinical_unusual_warning',
      message: 'In TR, lower jet velocity and non-planar elliptical annular orifices can cause hemispheric PISA underestimation; integrate hepatic vein systolic flow reversal and 3D VC area.',
    });
  }

  const guidelines = [
    buildVerifiedGuidelineNote('ase-2017-native-regurgitation', 'Lesion-Specific Quantitative Grading (MR, AR, TR)'),
    buildVerifiedGuidelineNote('esc-eacts-2025-vhd', 'Primary MR, Secondary MR, AR & TR Severity Thresholds'),
  ];

  const formulaText =
    'Flow Rate = 2π·r²·Va;  EROA = Flow Rate / Vmax (cm/s);  RVol = EROA × VTI;  RF (%) = (RVol / Total SV) × 100';

  if (hasBlockingValidationErrors(issues)) {
    return {
      calculatorId: 'valvular_regurgitation_pisa',
      calculatorName: 'Valvular Regurgitation Laboratory (PISA, EROA, RVol & RF)',
      domain: 'valvular-regurgitation',
      clinicalIndication: 'Multiparametric quantitative evaluation of native MR, AR, and TR with valve- and mechanism-specific grading.',
      formulaText,
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: ['Hemispheric flow convergence proximal to a circular planar regurgitant orifice with consistent cm/s velocity units.'],
      limitations: [
        'Never apply a single universal EROA threshold across all valves and mechanisms (Primary MR vs Secondary MR vs AR vs TR differ).',
        'PISA fails in eccentric/multiple jets, elliptical orifices, dynamic late-systolic MR, and low-velocity TR.',
      ],
      guidelineReferences: guidelines,
    };
  }

  const pisaFlow = rCm !== null && vaCmS !== null ? 2 * Math.PI * rCm * rCm * vaCmS : null; // mL/s
  const eroa = pisaFlow !== null && vmaxCmS !== null ? pisaFlow / vmaxCmS : null; // cm²
  const rvolPisa = eroa !== null && hasVti ? eroa * params.regurgVtiCm! : null; // mL
  const rvolVol = hasTotalSv && hasForwardSv ? params.totalStrokeVolumeMl! - params.forwardStrokeVolumeMl! : null;
  const chosenRvol = rvolPisa ?? rvolVol;
  const rf = chosenRvol !== null && hasTotalSv ? (chosenRvol / params.totalStrokeVolumeMl!) * 100 : null;

  if (rf !== null && rf > 100) {
    issues.push({
      code: 'RF_EXCEEDS_100_PERCENT',
      severity: 'impossible_input',
      message: `Computed Regurgitant Fraction (${formatMetric(rf, 1)}%) exceeds 100% — PISA RVol exceeds Total SV. Re-audit PISA radius, aliasing velocity, and volumetric SV.`,
    });
    return {
      calculatorId: 'valvular_regurgitation_pisa',
      calculatorName: 'Valvular Regurgitation Laboratory (PISA, EROA, RVol & RF)',
      domain: 'valvular-regurgitation',
      clinicalIndication: 'Multiparametric quantitative evaluation of native valvular regurgitation.',
      formulaText,
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: [],
      limitations: [],
      guidelineReferences: guidelines,
    };
  }

  // Strictly Lesion- & Mechanism-Specific Thresholds (ASE 2017 / ESC VHD — NEVER one universal cutoff)
  const thresholds: Record<
    RegurgitationLesionType,
    { label: string; severeEroa: number; severeRvol: number; severeRf: number; severeVcMm: number; note: string }
  > = {
    primary_mr: {
      label: 'Primary (Organic) Mitral Regurgitation',
      severeEroa: 0.4,
      severeRvol: 60,
      severeRf: 50,
      severeVcMm: 7.0,
      note: 'ASE 2017 / ESC severe primary MR: EROA ≥0.40 cm², RVol ≥60 mL, RF ≥50%, VC ≥7 mm.',
    },
    secondary_mr: {
      label: 'Secondary (Functional) Mitral Regurgitation',
      severeEroa: 0.4,
      severeRvol: 60,
      severeRf: 50,
      severeVcMm: 7.0,
      note: 'ASE 2017 / ESC harmonised severe secondary MR: EROA ≥0.40 cm² (or ≥0.30 cm² in elliptical orifice), RVol ≥60 mL (or ≥45 mL in low-flow), RF ≥50% — evaluate proportionality to LV EDV.',
    },
    aortic_regurgitation: {
      label: 'Native Aortic Regurgitation',
      severeEroa: 0.3,
      severeRvol: 60,
      severeRf: 50,
      severeVcMm: 6.0,
      note: 'ASE 2017 / ESC severe AR: EROA ≥0.30 cm², RVol ≥60 mL, RF ≥50%, VC >6 mm (plus holodiastolic descending aortic flow reversal & PHT <200 ms).',
    },
    tricuspid_regurgitation: {
      label: 'Native Tricuspid Regurgitation',
      severeEroa: 0.4,
      severeRvol: 45,
      severeRf: 50,
      severeVcMm: 7.0,
      note: 'ASE 2017 / ESC severe TR: EROA ≥0.40 cm², RVol ≥45 mL, VC ≥7 mm (extended massive/torrential tiers ≥0.60 / ≥0.80 cm² in contemporary TR grading).',
    },
  };

  const t = thresholds[params.lesion];
  let severeMarkers = 0;
  let assessedMarkers = 0;
  if (eroa !== null) {
    assessedMarkers += 1;
    if (eroa >= t.severeEroa) severeMarkers += 1;
  }
  if (chosenRvol !== null) {
    assessedMarkers += 1;
    if (chosenRvol >= t.severeRvol) severeMarkers += 1;
  }
  if (rf !== null) {
    assessedMarkers += 1;
    if (rf >= t.severeRf) severeMarkers += 1;
  }
  if (hasVc) {
    assessedMarkers += 1;
    if (params.venaContractaMm! >= t.severeVcMm) severeMarkers += 1;
  }

  const classification: EchoClinicalClassification = {
    categoryLabel:
      assessedMarkers === 0
        ? `${t.label} — Partial Calculation`
        : severeMarkers >= 2 || (assessedMarkers === 1 && severeMarkers === 1 && !params.nonHolosystolicOrDynamic)
          ? `${t.label}: Quantitative Parameters Reach Severe Range (${severeMarkers}/${assessedMarkers})`
          : severeMarkers === 1
            ? `${t.label}: Discordant Quantitative Markers (${severeMarkers}/${assessedMarkers} Severe) — Multiparametric Review Required`
            : `${t.label}: Below Severe Thresholds (Mild–Moderate Range)`,
    severityTier:
      severeMarkers >= 2 ? 'severe' : severeMarkers === 1 ? 'moderate' : 'mild',
    summary: `${t.note} Integrate chamber remodelling, pulmonary/hepatic/aortic flow reversal, jet morphology, and clinical haemodynamics.`,
    guidelineId: 'ase-2017-native-regurgitation',
    guidelineCitation: 'Zoghbi et al. ASE Native Valvular Regurgitation 2017 (DOI: 10.1016/j.echo.2017.01.007)',
    requiresMultiparametricConfirmation: true,
    caveats: [
      'Never rely on EROA alone without verifying RF, RVol, chamber size, and jet duration.',
      ...(params.lesion === 'secondary_mr'
        ? ['In elliptical secondary MR orifices, EROA ≥0.30 cm² / RVol ≥45 mL may represent severe regurgitation in low-flow states.']
        : []),
    ],
  };

  return {
    calculatorId: 'valvular_regurgitation_pisa',
    calculatorName: 'Valvular Regurgitation Laboratory (PISA, EROA, RVol & RF)',
    domain: 'valvular-regurgitation',
    clinicalIndication: 'Multiparametric quantitative assessment of native mitral, aortic, and tricuspid regurgitation.',
    formulaText,
    valid: true,
    issues,
    metrics: {
      pisaRadiusCm: rCm,
      aliasingVelocityCmS: vaCmS,
      peakRegurgVelocityCmS: vmaxCmS,
      pisaFlowRateMlSec: pisaFlow,
      eroaCm2: eroa,
      regurgitantVolumePisaMl: rvolPisa,
      regurgitantVolumeVolumetricMl: rvolVol,
      regurgitantFractionPercent: rf,
    },
    displayMetrics: [
      ...(pisaFlow !== null ? [{ key: 'pisaFlowRateMlSec', label: 'PISA Flow Rate (2πr²·Va)', valueDisplay: formatMetric(pisaFlow, 1), unit: 'mL/s' }] : []),
      ...(eroa !== null ? [{ key: 'eroaCm2', label: 'EROA', valueDisplay: formatMetric(eroa, 2), unit: 'cm²', referenceRange: `Severe ≥${t.severeEroa.toFixed(2)} cm² (${t.label})` }] : []),
      ...(rvolPisa !== null ? [{ key: 'regurgitantVolumePisaMl', label: 'PISA Regurgitant Volume', valueDisplay: formatMetric(rvolPisa, 1), unit: 'mL', referenceRange: `Severe ≥${t.severeRvol} mL` }] : []),
      ...(rvolVol !== null ? [{ key: 'regurgitantVolumeVolumetricMl', label: 'Volumetric Regurgitant Volume', valueDisplay: formatMetric(rvolVol, 1), unit: 'mL' }] : []),
      ...(rf !== null ? [{ key: 'regurgitantFractionPercent', label: 'Regurgitant Fraction (RF)', valueDisplay: formatMetric(rf, 1), unit: '%', referenceRange: `Severe ≥${t.severeRf}%` }] : []),
    ],
    steps: [
      ...(pisaFlow !== null
        ? [{ label: 'PISA Hemispheric Flow Rate', expression: `2 × π × (${formatMetric(rCm!, 2)} cm)² × ${formatMetric(vaCmS!, 1)} cm/s`, valueDisplay: `${formatMetric(pisaFlow, 1)} mL/s`, rawValue: pisaFlow, unit: 'mL/s' }]
        : []),
      ...(eroa !== null
        ? [{ label: 'Effective Regurgitant Orifice Area (EROA)', expression: `${formatMetric(pisaFlow!, 1)} mL/s ÷ ${formatMetric(vmaxCmS!, 1)} cm/s (converted from ${formatMetric(cmPerSecToMPerSec(vmaxCmS!), 2)} m/s)`, valueDisplay: `${formatMetric(eroa, 2)} cm²`, rawValue: eroa, unit: 'cm²' }]
        : []),
      ...(rvolPisa !== null
        ? [{ label: 'PISA Regurgitant Volume (RVol)', expression: `${formatMetric(eroa!, 3)} cm² × ${formatMetric(params.regurgVtiCm!, 1)} cm`, valueDisplay: `${formatMetric(rvolPisa, 1)} mL`, rawValue: rvolPisa, unit: 'mL' }]
        : []),
      ...(rf !== null
        ? [{ label: 'Regurgitant Fraction (RF)', expression: `(${formatMetric(chosenRvol!, 1)} mL / ${formatMetric(params.totalStrokeVolumeMl!, 1)} mL) × 100`, valueDisplay: `${formatMetric(rf, 1)} %`, rawValue: rf, unit: '%' }]
        : []),
    ],
    classification,
    assumptions: ['Automatic cm/s ↔ m/s and mm ↔ cm conversion applied prior to PISA equations.'],
    limitations: [
      'Hemispheric PISA assumes a circular orifice in a flat plane with holosystolic/holodiastolic constant flow.',
      'Elliptical orifices (secondary MR, TR), eccentric/multiple jets, and late-systolic MVP distort single-frame PISA.',
    ],
    guidelineReferences: guidelines,
  };
}
