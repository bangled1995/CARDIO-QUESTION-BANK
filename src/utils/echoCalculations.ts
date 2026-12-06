import type { EchoPoint2D } from '../types/echo.ts';
import type {
  EchoCalculationResult,
  EchoCalculationStep,
  EchoCalculationValidationIssue,
  EchoClinicalClassification,
  LvSegmentDefinition,
  LvSegmentWallMotionScore,
  SimpsonsDiskSlice,
  SimpsonsPlaneTraceInput,
} from '../types/echoMeasurements.ts';
import {
  buildVerifiedGuidelineNote,
  cmPerSecToMPerSec,
  formatMetric,
  hasBlockingValidationErrors,
  mmToCm,
  validateOptionalPositive,
  validatePairedBiplaneViews,
  validateRequiredNonNegative,
  validateRequiredPositive,
} from './echoMeasurementValidation.ts';

/**
 * Cardiology Masterclass — Phase 4C: Deterministic Structural, Chamber,
 * Ventricular Function, Right Heart, Diastolic & Strain Calculation Engine
 */

// ============================================================================
// 1. LV EJECTION FRACTION & STROKE VOLUME (Section 5)
// ============================================================================

export function calculateLvefAndStrokeVolume(params: {
  edvMl?: number | null;
  esvMl?: number | null;
  bsaM2?: number | null;
  sex?: 'male' | 'female';
}): EchoCalculationResult<{
  edvMl: number;
  esvMl: number;
  strokeVolumeMl: number;
  lvefPercent: number;
  edviMlM2: number | null;
  esviMlM2: number | null;
  sviMlM2: number | null;
}> {
  const issues: EchoCalculationValidationIssue[] = [];
  const hasEdv = validateRequiredPositive(params.edvMl, 'edvMl', 'LV End-Diastolic Volume (EDV)', issues, {
    min: 35,
    max: 450,
    unit: 'mL',
  });
  const hasEsv = validateRequiredPositive(params.esvMl, 'esvMl', 'LV End-Systolic Volume (ESV)', issues, {
    min: 10,
    max: 400,
    unit: 'mL',
  });
  const hasBsa = validateOptionalPositive(params.bsaM2, 'bsaM2', 'Body Surface Area (BSA)', issues, {
    min: 1.0,
    max: 3.2,
    unit: 'm²',
  });

  if (hasEdv && hasEsv && params.esvMl! > params.edvMl!) {
    issues.push({
      code: 'ESV_EXCEEDS_EDV',
      field: 'esvMl',
      severity: 'impossible_input',
      message: `End-systolic volume (${params.esvMl} mL) cannot exceed end-diastolic volume (${params.edvMl} mL).`,
    });
  }

  const guidelines = [
    buildVerifiedGuidelineNote('ase-eacvi-2015-chamber-quantification', 'Table 3 & LV Systolic Function'),
    buildVerifiedGuidelineNote('esc-2023-hf-update', 'HF LVEF Phenotype Categories'),
  ];

  if (hasBlockingValidationErrors(issues)) {
    return {
      calculatorId: 'lvef_sv',
      calculatorName: 'Left Ventricular Ejection Fraction & Stroke Volume',
      domain: 'lv-function',
      clinicalIndication:
        'Quantification of global LV systolic performance and total ventricular stroke volume from volumetric EDV and ESV.',
      formulaText: 'SV = EDV − ESV;  LVEF (%) = [(EDV − ESV) / EDV] × 100',
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: [
        'EDV and ESV are measured at true end-diastole and end-systole from non-foreshortened apical views.',
        'Volumetric SV represents total LV ejection volume (not forward stroke volume when mitral or aortic regurgitation is present).',
      ],
      limitations: [
        'Apical foreshortening systematically underestimates LV volumes.',
        'LVEF is load-dependent and may appear preserved despite intrinsic myocardial dysfunction in severe MR or concentric hypertrophy.',
        'In irregular rhythms (atrial fibrillation), average at least 5 cardiac cycles.',
      ],
      guidelineReferences: guidelines,
    };
  }

  const edv = params.edvMl!;
  const esv = params.esvMl!;
  const sv = edv - esv;
  const lvef = (sv / edv) * 100;
  const edvi = hasBsa ? edv / params.bsaM2! : null;
  const esvi = hasBsa ? esv / params.bsaM2! : null;
  const svi = hasBsa ? sv / params.bsaM2! : null;

  const steps: EchoCalculationStep[] = [
    {
      label: 'Total Stroke Volume (SV)',
      expression: `${edv} mL − ${esv} mL`,
      valueDisplay: `${formatMetric(sv, 1)} mL`,
      rawValue: sv,
      unit: 'mL',
    },
    {
      label: 'Left Ventricular Ejection Fraction (LVEF)',
      expression: `[(${edv} − ${esv}) / ${edv}] × 100`,
      valueDisplay: `${formatMetric(lvef, 1)} %`,
      rawValue: lvef,
      unit: '%',
    },
  ];
  if (edvi !== null && esvi !== null && svi !== null) {
    steps.push({
      label: 'Indexed Volumes (EDVi / ESVi / SVI)',
      expression: `Divided by BSA ${formatMetric(params.bsaM2!, 2)} m²`,
      valueDisplay: `EDVi ${formatMetric(edvi, 1)} · ESVi ${formatMetric(esvi, 1)} · SVI ${formatMetric(svi, 1)} mL/m²`,
    });
  }

  // Separate ASE/EACVI 2015 sex-specific classification
  const normalLower = params.sex === 'female' ? 54 : 52;
  let classification: EchoClinicalClassification;
  if (lvef >= normalLower) {
    classification = {
      categoryLabel: 'Normal LVEF Range',
      severityTier: 'normal',
      summary: `LVEF ${formatMetric(lvef, 1)}% is within the ASE/EACVI 2015 normal reference range (≥${normalLower}% for ${params.sex === 'female' ? 'women' : 'men'}).`,
      guidelineId: 'ase-eacvi-2015-chamber-quantification',
      guidelineCitation: 'Lang et al. ASE/EACVI 2015 (DOI: 10.1016/j.echo.2014.10.003)',
      requiresMultiparametricConfirmation: false,
      caveats: ['Normal LVEF does not exclude HFpEF, significant valvular regurgitation, or subclinical longitudinal dysfunction (reduced GLS).'],
    };
  } else if (lvef >= 41) {
    classification = {
      categoryLabel: 'Mildly Abnormal LVEF (41–51% Men / 41–53% Women)',
      severityTier: 'mild',
      summary: `LVEF ${formatMetric(lvef, 1)}% falls in the mildly abnormal systolic function range (also corresponds to HFmrEF range 41–49% in symptomatic HF).`,
      guidelineId: 'ase-eacvi-2015-chamber-quantification',
      guidelineCitation: 'Lang et al. ASE/EACVI 2015 (DOI: 10.1016/j.echo.2014.10.003)',
      requiresMultiparametricConfirmation: true,
      caveats: ['Correlate with regional wall motion, GLS, loading conditions, and rhythm.'],
    };
  } else if (lvef >= 30) {
    classification = {
      categoryLabel: 'Moderately Abnormal LVEF (30–40%)',
      severityTier: 'moderate',
      summary: `LVEF ${formatMetric(lvef, 1)}% indicates moderately reduced LV systolic function (HFrEF ≤40% if clinical heart failure is present).`,
      guidelineId: 'ase-eacvi-2015-chamber-quantification',
      guidelineCitation: 'Lang et al. ASE/EACVI 2015 (DOI: 10.1016/j.echo.2014.10.003)',
      requiresMultiparametricConfirmation: true,
      caveats: ['Verify endocardial definition and exclude apical foreshortening.'],
    };
  } else {
    classification = {
      categoryLabel: 'Severely Abnormal LVEF (<30%)',
      severityTier: 'severe',
      summary: `LVEF ${formatMetric(lvef, 1)}% indicates severely reduced LV systolic function.`,
      guidelineId: 'ase-eacvi-2015-chamber-quantification',
      guidelineCitation: 'Lang et al. ASE/EACVI 2015 (DOI: 10.1016/j.echo.2014.10.003)',
      requiresMultiparametricConfirmation: true,
      caveats: ['Evaluate forward stroke volume via LVOT Doppler, right ventricular function, and valvular regurgitation.'],
    };
  }

  return {
    calculatorId: 'lvef_sv',
    calculatorName: 'Left Ventricular Ejection Fraction & Stroke Volume',
    domain: 'lv-function',
    clinicalIndication:
      'Quantification of global LV systolic performance and total ventricular stroke volume from volumetric EDV and ESV.',
    formulaText: 'SV = EDV − ESV;  LVEF (%) = [(EDV − ESV) / EDV] × 100',
    valid: true,
    issues,
    metrics: {
      edvMl: edv,
      esvMl: esv,
      strokeVolumeMl: sv,
      lvefPercent: lvef,
      edviMlM2: edvi,
      esviMlM2: esvi,
      sviMlM2: svi,
    },
    displayMetrics: [
      {
        key: 'lvefPercent',
        label: 'LVEF',
        valueDisplay: formatMetric(lvef, 1),
        unit: '%',
        referenceRange: params.sex === 'female' ? 'Normal ≥54% (Women, ASE/EACVI 2015)' : 'Normal ≥52% (Men, ASE/EACVI 2015)',
      },
      {
        key: 'strokeVolumeMl',
        label: 'Total Stroke Volume (EDV − ESV)',
        valueDisplay: formatMetric(sv, 1),
        unit: 'mL',
        referenceRange: 'Forward SV requires LVOT Doppler in MR/AR',
      },
      ...(edvi !== null
        ? [
            {
              key: 'edviMlM2',
              label: 'LVEDV Index',
              valueDisplay: formatMetric(edvi, 1),
              unit: 'mL/m²',
              referenceRange: params.sex === 'female' ? '29–61 mL/m² (Women)' : '34–74 mL/m² (Men)',
            },
            {
              key: 'esviMlM2',
              label: 'LVESV Index',
              valueDisplay: formatMetric(esvi!, 1),
              unit: 'mL/m²',
              referenceRange: params.sex === 'female' ? '8–24 mL/m² (Women)' : '11–31 mL/m² (Men)',
            },
          ]
        : []),
    ],
    steps,
    classification,
    assumptions: [
      'EDV and ESV are measured at true end-diastole and end-systole from non-foreshortened apical views.',
      'Volumetric SV represents total LV ejection volume (differs from forward SV when MR, AR, or VSD is present).',
    ],
    limitations: [
      'Apical foreshortening systematically underestimates LV volumes.',
      'LVEF is load-dependent and sensitive to afterload and mitral regurgitation.',
      'In atrial fibrillation, beat-to-beat variation requires averaging ≥5 beats.',
    ],
    guidelineReferences: guidelines,
  };
}

// ============================================================================
// 2. FRACTIONAL SHORTENING (Section 5)
// ============================================================================

export function calculateFractionalShortening(params: {
  lviddMm?: number | null;
  lvidsMm?: number | null;
}): EchoCalculationResult<{
  lviddMm: number;
  lvidsMm: number;
  fractionalShorteningPercent: number;
}> {
  const issues: EchoCalculationValidationIssue[] = [];
  const hasD = validateRequiredPositive(params.lviddMm, 'lviddMm', 'LVIDd', issues, {
    min: 25,
    max: 90,
    unit: 'mm',
  });
  const hasS = validateRequiredPositive(params.lvidsMm, 'lvidsMm', 'LVIDs', issues, {
    min: 12,
    max: 80,
    unit: 'mm',
  });
  if (hasD && hasS && params.lvidsMm! > params.lviddMm!) {
    issues.push({
      code: 'LVIDS_EXCEEDS_LVIDD',
      field: 'lvidsMm',
      severity: 'impossible_input',
      message: `Systolic internal diameter LVIDs (${params.lvidsMm} mm) cannot exceed diastolic LVIDd (${params.lviddMm} mm).`,
    });
  }

  const guidelines = [
    buildVerifiedGuidelineNote('ase-eacvi-2015-chamber-quantification', 'Linear LV Dimensions & Limitations'),
  ];

  if (hasBlockingValidationErrors(issues)) {
    return {
      calculatorId: 'fractional_shortening',
      calculatorName: 'Left Ventricular Fractional Shortening (FS)',
      domain: 'lv-function',
      clinicalIndication: '1D basal linear systolic contraction index from orthogonal PLAX/M-mode LV internal dimensions.',
      formulaText: 'FS (%) = [(LVIDd − LVIDs) / LVIDd] × 100',
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: ['Symmetric basal-to-apical contraction without regional wall motion abnormalities or septal dyskinesis.'],
      limitations: [
        'Linear FS evaluates only basal anteroseptal/inferolateral segments and fails in regional wall motion abnormalities, LBBB, RV pressure overload, or oblique M-mode cuts.',
        'ASE/EACVI 2015 recommends biplane Simpson or 3D volumetric LVEF over linear Teichholz/FS estimates.',
      ],
      guidelineReferences: guidelines,
    };
  }

  const d = params.lviddMm!;
  const s = params.lvidsMm!;
  const fs = ((d - s) / d) * 100;

  return {
    calculatorId: 'fractional_shortening',
    calculatorName: 'Left Ventricular Fractional Shortening (FS)',
    domain: 'lv-function',
    clinicalIndication: '1D basal linear systolic contraction index from orthogonal PLAX/M-mode LV internal dimensions.',
    formulaText: 'FS (%) = [(LVIDd − LVIDs) / LVIDd] × 100',
    valid: true,
    issues,
    metrics: { lviddMm: d, lvidsMm: s, fractionalShorteningPercent: fs },
    displayMetrics: [
      {
        key: 'fractionalShorteningPercent',
        label: 'Fractional Shortening (FS)',
        valueDisplay: formatMetric(fs, 1),
        unit: '%',
        referenceRange: 'Typical normal adult range ~25–43% (2D/3D volumetric LVEF preferred)',
      },
    ],
    steps: [
      {
        label: 'Linear Fractional Shortening',
        expression: `[(${d} mm − ${s} mm) / ${d} mm] × 100`,
        valueDisplay: `${formatMetric(fs, 1)} %`,
        rawValue: fs,
        unit: '%',
      },
    ],
    classification: {
      categoryLabel: fs >= 25 ? 'Preserved Basal Linear Shortening' : 'Reduced Basal Linear Shortening (<25%)',
      severityTier: fs >= 25 ? 'normal' : 'moderate',
      summary:
        fs >= 25
          ? `FS ${formatMetric(fs, 1)}% reflects preserved basal minor-axis shortening; confirm global LVEF volumetrically.`
          : `FS ${formatMetric(fs, 1)}% is reduced; quantify global LVEF by biplane Simpson or 3D echocardiography.`,
      guidelineId: 'ase-eacvi-2015-chamber-quantification',
      guidelineCitation: 'Lang et al. ASE/EACVI 2015 (DOI: 10.1016/j.echo.2014.10.003)',
      requiresMultiparametricConfirmation: true,
      caveats: ['Do not substitute linear FS for volumetric LVEF when regional wall motion abnormalities or septal dyssynchrony exist.'],
    },
    assumptions: ['Perpendicular minor-axis alignment just distal to mitral leaflet tips at end-diastole and end-systole.'],
    limitations: [
      'Misses apical infarction/aneurysm and is distorted by LBBB, post-surgical septal motion, or oblique imaging plane.',
      'Teichholz linear-to-volume conversion is explicitly discouraged by ASE/EACVI 2015.',
    ],
    guidelineReferences: guidelines,
  };
}

// ============================================================================
// 3. SIMPSON'S BIPLANE METHOD OF DISKS (Section 5 — True N-Disk Summation)
// ============================================================================

/**
 * Extracts N orthogonal chord widths (in cm) along the apex-to-mitral-annulus long axis
 * from a closed/semi-closed calibrated endocardial polygon.
 */
function extractOrthogonalDiskDiametersCm(
  plane: SimpsonsPlaneTraceInput,
  diskCount: number
): {
  longAxisLengthCm: number;
  diametersCm: number[];
  areaCm2: number;
} {
  const ptsCm = plane.endocardialPointsPx.map((p) => ({
    x: (p.x * plane.mmPerPixelX) / 10,
    y: (p.y * plane.mmPerPixelY) / 10,
  }));

  const pAnn1 = plane.annulusPoint1Px
    ? {
        x: (plane.annulusPoint1Px.x * plane.mmPerPixelX) / 10,
        y: (plane.annulusPoint1Px.y * plane.mmPerPixelY) / 10,
      }
    : ptsCm[0];
  const pAnn2 = plane.annulusPoint2Px
    ? {
        x: (plane.annulusPoint2Px.x * plane.mmPerPixelX) / 10,
        y: (plane.annulusPoint2Px.y * plane.mmPerPixelY) / 10,
      }
    : ptsCm[ptsCm.length - 1];

  const baseMid = {
    x: (pAnn1.x + pAnn2.x) / 2,
    y: (pAnn1.y + pAnn2.y) / 2,
  };

  let apex = plane.apexPointPx
    ? {
        x: (plane.apexPointPx.x * plane.mmPerPixelX) / 10,
        y: (plane.apexPointPx.y * plane.mmPerPixelY) / 10,
      }
    : ptsCm[0];

  if (!plane.apexPointPx) {
    let maxDistSq = -1;
    for (const pt of ptsCm) {
      const dSq = (pt.x - baseMid.x) ** 2 + (pt.y - baseMid.y) ** 2;
      if (dSq > maxDistSq) {
        maxDistSq = dSq;
        apex = pt;
      }
    }
  }

  const axisDx = apex.x - baseMid.x;
  const axisDy = apex.y - baseMid.y;
  const longAxisLengthCm = Math.hypot(axisDx, axisDy);
  if (longAxisLengthCm <= 0) {
    return { longAxisLengthCm: 0, diametersCm: [], areaCm2: 0 };
  }

  // Orthonormal basis: u along long axis (baseMid -> apex), v perpendicular
  const ux = axisDx / longAxisLengthCm;
  const uy = axisDy / longAxisLengthCm;
  const vx = -uy;
  const vy = ux;

  // Transform polygon into (t along long axis [0..L], w perpendicular width)
  const localPts = ptsCm.map((p) => {
    const rx = p.x - baseMid.x;
    const ry = p.y - baseMid.y;
    return {
      t: rx * ux + ry * uy,
      w: rx * vx + ry * vy,
    };
  });

  // Shoelace polygon area in cm²
  let shoelace = 0;
  for (let i = 0; i < localPts.length; i++) {
    const a = localPts[i];
    const b = localPts[(i + 1) % localPts.length];
    shoelace += a.t * b.w - b.t * a.w;
  }
  const areaCm2 = Math.abs(shoelace) / 2;

  // For each disk midpoint t_i = ((i + 0.5) / N) * L, intersect closed polygon edges
  const diametersCm: number[] = [];
  for (let i = 0; i < diskCount; i++) {
    const tSample = ((i + 0.5) / diskCount) * longAxisLengthCm;
    const crossings: number[] = [];
    for (let j = 0; j < localPts.length; j++) {
      const p1 = localPts[j];
      const p2 = localPts[(j + 1) % localPts.length];
      if ((p1.t <= tSample && p2.t > tSample) || (p2.t <= tSample && p1.t > tSample)) {
        const frac = (tSample - p1.t) / (p2.t - p1.t);
        crossings.push(p1.w + frac * (p2.w - p1.w));
      }
    }
    if (crossings.length >= 2) {
      const minW = Math.min(...crossings);
      const maxW = Math.max(...crossings);
      diametersCm.push(Math.max(0, maxW - minW));
    } else {
      diametersCm.push(0);
    }
  }

  return { longAxisLengthCm, diametersCm, areaCm2 };
}

export function calculateSimpsonsBiplaneMethodOfDisks(params: {
  edA4c: SimpsonsPlaneTraceInput;
  edA2c: SimpsonsPlaneTraceInput;
  esA4c?: SimpsonsPlaneTraceInput;
  esA2c?: SimpsonsPlaneTraceInput;
  samePatientConfirmed: boolean;
  diskCount?: number;
  sex?: 'male' | 'female';
}): EchoCalculationResult<{
  diskCount: number;
  edLongAxisCm: number;
  edvMl: number;
  esLongAxisCm: number | null;
  esvMl: number | null;
  strokeVolumeMl: number | null;
  lvefPercent: number | null;
  a4cEdAreaCm2: number;
  a2cEdAreaCm2: number;
}> & { edDisks?: SimpsonsDiskSlice[]; esDisks?: SimpsonsDiskSlice[] } {
  const issues: EchoCalculationValidationIssue[] = [];
  const N = Math.max(20, Math.min(100, Math.round(params.diskCount ?? 20)));

  const edLinkCheck = validatePairedBiplaneViews({
    planeAPatientId: params.edA4c.patientLinkageId,
    planeBPatientId: params.edA2c.patientLinkageId,
    planeAView: params.edA4c.view,
    planeBView: params.edA2c.view,
    planeACalibrated: params.edA4c.calibrationVerified && params.edA4c.mmPerPixelX > 0 && params.edA4c.mmPerPixelY > 0,
    planeBCalibrated: params.edA2c.calibrationVerified && params.edA2c.mmPerPixelX > 0 && params.edA2c.mmPerPixelY > 0,
    samePatientConfirmed: params.samePatientConfirmed,
  });

  for (const err of edLinkCheck.errors) {
    issues.push({
      code: 'BIPLANE_LINKAGE_OR_CALIBRATION',
      severity: 'impossible_input',
      message: err,
    });
  }

  if (params.edA4c.endocardialPointsPx.length < 6 || params.edA2c.endocardialPointsPx.length < 6) {
    issues.push({
      code: 'INSUFFICIENT_ENDOCARDIAL_POINTS',
      severity: 'impossible_input',
      message: 'Each endocardial contour requires at least 6 calibrated points to compute orthogonal disk diameters.',
    });
  }

  const hasEsPair = Boolean(params.esA4c && params.esA2c);
  if (params.esA4c && params.esA2c) {
    const esLinkCheck = validatePairedBiplaneViews({
      planeAPatientId: params.esA4c.patientLinkageId,
      planeBPatientId: params.esA2c.patientLinkageId,
      planeAView: params.esA4c.view,
      planeBView: params.esA2c.view,
      planeACalibrated: params.esA4c.calibrationVerified && params.esA4c.mmPerPixelX > 0 && params.esA4c.mmPerPixelY > 0,
      planeBCalibrated: params.esA2c.calibrationVerified && params.esA2c.mmPerPixelX > 0 && params.esA2c.mmPerPixelY > 0,
      samePatientConfirmed: params.samePatientConfirmed,
    });
    for (const err of esLinkCheck.errors) {
      issues.push({
        code: 'BIPLANE_ES_LINKAGE_OR_CALIBRATION',
        severity: 'impossible_input',
        message: err,
      });
    }
    if (params.esA4c.endocardialPointsPx.length < 6 || params.esA2c.endocardialPointsPx.length < 6) {
      issues.push({
        code: 'INSUFFICIENT_ES_POINTS',
        severity: 'impossible_input',
        message: 'End-systolic A4C and A2C contours each require at least 6 calibrated points.',
      });
    }
  }

  const guidelines = [
    buildVerifiedGuidelineNote('ase-eacvi-2015-chamber-quantification', 'Modified Biplane Method of Disks (Simpson)'),
  ];

  const formulaText = `V = (π / 4) × Σ_{i=1..${N}} (a_i × b_i × L / ${N}), where L = max(L_A4C, L_A2C)`;

  if (hasBlockingValidationErrors(issues)) {
    return {
      calculatorId: 'simpsons_biplane_disks',
      calculatorName: "Simpson's Biplane Method of Disks (A4C + A2C)",
      domain: 'lv-function',
      clinicalIndication:
        'Recommended 2D volumetric LV quantification (EDV, ESV, LVEF) via orthogonal disk summation across paired apical 4-chamber and 2-chamber views.',
      formulaText,
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: [
        'Paired A4C and A2C endocardial tracings come from the same patient, matched cardiac cycles, and verified spatial calibration.',
        'Each cross-sectional disk is modelled as an ellipse with orthogonal diameters a_i (A4C) and b_i (A2C) and height ΔL = L / N.',
      ],
      limitations: [
        'Apical foreshortening leads to systematic volume underestimation.',
        'Poor endocardial border definition requires ultrasound enhancing agent (contrast) rather than guessing borders.',
        'Irregular rhythm (AF) requires averaging ≥5 beats; asymmetric aneurysms or severe RWMA reduce geometric accuracy compared to 3D echo.',
        'Never combine unrelated A4C and A2C recordings from different patients.',
      ],
      guidelineReferences: guidelines,
    };
  }

  const edA4 = extractOrthogonalDiskDiametersCm(params.edA4c, N);
  const edA2 = extractOrthogonalDiskDiametersCm(params.edA2c, N);
  const edL = Math.max(edA4.longAxisLengthCm, edA2.longAxisLengthCm);
  const edDeltaL = edL / N;

  if (edL <= 0) {
    issues.push({
      code: 'ZERO_LONG_AXIS',
      severity: 'impossible_input',
      message: 'Computed end-diastolic long-axis length is zero. Verify apex and mitral annular points.',
    });
    return {
      calculatorId: 'simpsons_biplane_disks',
      calculatorName: "Simpson's Biplane Method of Disks (A4C + A2C)",
      domain: 'lv-function',
      clinicalIndication: 'Recommended 2D volumetric LV quantification via orthogonal disk summation.',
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

  // Flag if A4C vs A2C long axes diverge >15% (foreshortening warning)
  const edAxisDiffPct =
    (Math.abs(edA4.longAxisLengthCm - edA2.longAxisLengthCm) / edL) * 100;
  if (edAxisDiffPct > 15) {
    issues.push({
      code: 'APICAL_FORESHORTENING_WARNING',
      severity: 'clinical_unusual_warning',
      message: `A4C (${formatMetric(edA4.longAxisLengthCm, 2)} cm) and A2C (${formatMetric(edA2.longAxisLengthCm, 2)} cm) ED long-axis lengths differ by ${formatMetric(edAxisDiffPct, 1)}% (>15%), suggesting possible apical foreshortening in one plane.`,
    });
  }

  const edDisks: SimpsonsDiskSlice[] = [];
  let edvMl = 0;
  for (let i = 0; i < N; i++) {
    const a = edA4.diametersCm[i] ?? 0;
    const b = edA2.diametersCm[i] ?? 0;
    const dVol = (Math.PI / 4) * a * b * edDeltaL; // cm³ == mL
    edvMl += dVol;
    edDisks.push({
      diskIndex: i + 1,
      diameterPlaneACm: a,
      diameterPlaneBCm: b,
      diskThicknessCm: edDeltaL,
      diskVolumeMl: dVol,
    });
  }

  let esL: number | null = null;
  let esvMl: number | null = null;
  let svMl: number | null = null;
  let lvefPct: number | null = null;
  let esDisks: SimpsonsDiskSlice[] | undefined;

  if (hasEsPair && params.esA4c && params.esA2c) {
    const esA4 = extractOrthogonalDiskDiametersCm(params.esA4c, N);
    const esA2 = extractOrthogonalDiskDiametersCm(params.esA2c, N);
    esL = Math.max(esA4.longAxisLengthCm, esA2.longAxisLengthCm);
    const esDeltaL = esL / N;
    esDisks = [];
    let esSum = 0;
    for (let i = 0; i < N; i++) {
      const a = esA4.diametersCm[i] ?? 0;
      const b = esA2.diametersCm[i] ?? 0;
      const dVol = (Math.PI / 4) * a * b * esDeltaL;
      esSum += dVol;
      esDisks.push({
        diskIndex: i + 1,
        diameterPlaneACm: a,
        diameterPlaneBCm: b,
        diskThicknessCm: esDeltaL,
        diskVolumeMl: dVol,
      });
    }
    esvMl = esSum;
    if (esvMl > edvMl) {
      issues.push({
        code: 'SIMPSON_ESV_EXCEEDS_EDV',
        severity: 'impossible_input',
        message: `Calculated biplane ESV (${formatMetric(esvMl, 1)} mL) exceeds EDV (${formatMetric(edvMl, 1)} mL). Verify ED/ES frame selection.`,
      });
      return {
        calculatorId: 'simpsons_biplane_disks',
        calculatorName: "Simpson's Biplane Method of Disks (A4C + A2C)",
        domain: 'lv-function',
        clinicalIndication: 'Recommended 2D volumetric LV quantification via orthogonal disk summation.',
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
    svMl = edvMl - esvMl;
    lvefPct = (svMl / edvMl) * 100;
  }

  const steps: EchoCalculationStep[] = [
    {
      label: `End-Diastolic Long Axis (max of A4C ${formatMetric(edA4.longAxisLengthCm, 2)} cm, A2C ${formatMetric(edA2.longAxisLengthCm, 2)} cm)`,
      expression: `L_ED = ${formatMetric(edL, 3)} cm, ΔL = L_ED / ${N} = ${formatMetric(edDeltaL, 4)} cm`,
      valueDisplay: `${formatMetric(edL, 2)} cm`,
      rawValue: edL,
      unit: 'cm',
    },
    {
      label: `Biplane ${N}-Disk Summation (EDV)`,
      expression: `(π/4) × Σ_{i=1..${N}} (a_i × b_i × ΔL)`,
      valueDisplay: `${formatMetric(edvMl, 1)} mL`,
      rawValue: edvMl,
      unit: 'mL',
    },
  ];

  if (esvMl !== null && lvefPct !== null && svMl !== null && esL !== null) {
    steps.push(
      {
        label: `Biplane ${N}-Disk Summation (ESV, L_ES = ${formatMetric(esL, 2)} cm)`,
        expression: `(π/4) × Σ_{i=1..${N}} (a_i,ES × b_i,ES × ΔL_ES)`,
        valueDisplay: `${formatMetric(esvMl, 1)} mL`,
        rawValue: esvMl,
        unit: 'mL',
      },
      {
        label: 'Biplane Stroke Volume & LVEF',
        expression: `[(${formatMetric(edvMl, 2)} − ${formatMetric(esvMl, 2)}) / ${formatMetric(edvMl, 2)}] × 100`,
        valueDisplay: `LVEF ${formatMetric(lvefPct, 1)} % (SV ${formatMetric(svMl, 1)} mL)`,
        rawValue: lvefPct,
        unit: '%',
      }
    );
  }

  const efClassification =
    lvefPct !== null
      ? calculateLvefAndStrokeVolume({ edvMl, esvMl: esvMl!, sex: params.sex }).classification
      : null;

  return {
    calculatorId: 'simpsons_biplane_disks',
    calculatorName: "Simpson's Biplane Method of Disks (A4C + A2C)",
    domain: 'lv-function',
    clinicalIndication:
      'Recommended 2D volumetric LV quantification (EDV, ESV, LVEF) via orthogonal disk summation across paired A4C and A2C views.',
    formulaText,
    valid: true,
    issues,
    metrics: {
      diskCount: N,
      edLongAxisCm: edL,
      edvMl,
      esLongAxisCm: esL,
      esvMl,
      strokeVolumeMl: svMl,
      lvefPercent: lvefPct,
      a4cEdAreaCm2: edA4.areaCm2,
      a2cEdAreaCm2: edA2.areaCm2,
    },
    displayMetrics: [
      { key: 'edvMl', label: 'Biplane EDV', valueDisplay: formatMetric(edvMl, 1), unit: 'mL' },
      ...(esvMl !== null
        ? [
            { key: 'esvMl', label: 'Biplane ESV', valueDisplay: formatMetric(esvMl, 1), unit: 'mL' },
            {
              key: 'lvefPercent',
              label: 'Biplane LVEF',
              valueDisplay: formatMetric(lvefPct!, 1),
              unit: '%',
              referenceRange: params.sex === 'female' ? 'Normal ≥54% (Women)' : 'Normal ≥52% (Men)',
            },
          ]
        : []),
    ],
    steps,
    classification: efClassification,
    assumptions: [
      'Uses exact orthogonal disk summation V = (π/4) Σ a_i b_i (L/N) across N ≥ 20 elliptical disks.',
      'Requires paired A4C and A2C views from the same patient, matched cardiac cycle length, and verified spatial calibration.',
    ],
    limitations: [
      'Apical foreshortening systematically underestimates LV volumes.',
      'Poor endocardial border definition, irregular rhythm (AF), regional wall motion abnormalities, and non-orthogonal apical views degrade accuracy.',
      'Where paired calibrated same-patient clinical views are unavailable, authentic clinical biplane scoring stays locked.',
    ],
    guidelineReferences: guidelines,
    edDisks,
    esDisks,
  };
}

// ============================================================================
// 4. MOSTELLER BSA & CHAMBER INDEXING (Section 7)
// ============================================================================

export function calculateMostellerBsaAndChamberIndexing(params: {
  heightCm?: number | null;
  weightKg?: number | null;
  sex?: 'male' | 'female';
  lvedvMl?: number | null;
  lvesvMl?: number | null;
  lvMassG?: number | null;
  laVolumeMl?: number | null;
  raVolumeMl?: number | null;
  strokeVolumeMl?: number | null;
  cardiacOutputLMin?: number | null;
}): EchoCalculationResult<{
  bsaM2: number;
  bmiKgM2: number;
  lvedviMlM2: number | null;
  lvesviMlM2: number | null;
  lvmiGM2: number | null;
  laviMlM2: number | null;
  raviMlM2: number | null;
  sviMlM2: number | null;
  cardiacIndexLMinM2: number | null;
}> {
  const issues: EchoCalculationValidationIssue[] = [];
  const hasH = validateRequiredPositive(params.heightCm, 'heightCm', 'Height', issues, {
    min: 120,
    max: 230,
    unit: 'cm',
  });
  const hasW = validateRequiredPositive(params.weightKg, 'weightKg', 'Weight', issues, {
    min: 30,
    max: 250,
    unit: 'kg',
  });

  const hasEdv = validateOptionalPositive(params.lvedvMl, 'lvedvMl', 'LVEDV', issues);
  const hasEsv = validateOptionalPositive(params.lvesvMl, 'lvesvMl', 'LVESV', issues);
  const hasMass = validateOptionalPositive(params.lvMassG, 'lvMassG', 'LV Mass', issues);
  const hasLa = validateOptionalPositive(params.laVolumeMl, 'laVolumeMl', 'LA Volume', issues);
  const hasRa = validateOptionalPositive(params.raVolumeMl, 'raVolumeMl', 'RA Volume', issues);
  const hasSv = validateOptionalPositive(params.strokeVolumeMl, 'strokeVolumeMl', 'Stroke Volume', issues);
  const hasCo = validateOptionalPositive(params.cardiacOutputLMin, 'cardiacOutputLMin', 'Cardiac Output', issues);

  const guidelines = [
    buildVerifiedGuidelineNote('ase-eacvi-2015-chamber-quantification', 'BSA Indexing & Adult Chamber Reference Tables'),
    buildVerifiedGuidelineNote('ase-2025-right-heart-ph', 'Right Atrial Volume Indexing'),
  ];

  if (hasBlockingValidationErrors(issues)) {
    return {
      calculatorId: 'mosteller_bsa_indexing',
      calculatorName: 'Mosteller BSA & Chamber Indexing',
      domain: 'chamber-quantification',
      clinicalIndication: 'Body surface area calculation and indexing of cardiac chamber volumes, LV mass, stroke volume, and cardiac output.',
      formulaText: 'BSA (m²) = √[(Height_cm × Weight_kg) / 3600]',
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: ['Mosteller BSA formula using accurate measured standing height (cm) and weight (kg).'],
      limitations: [
        'BSA indexing may under-detect chamber dilatation or LV hypertrophy in severe obesity (BMI ≥35–40 kg/m²).',
        'Alternative allometric scaling (e.g., height^2.7) requires dedicated guideline reference cutoffs — never mix thresholds across indexing methods.',
      ],
      guidelineReferences: guidelines,
    };
  }

  const h = params.heightCm!;
  const w = params.weightKg!;
  const bsa = Math.sqrt((h * w) / 3600);
  const bmi = w / ((h / 100) ** 2);

  if (bmi >= 35) {
    issues.push({
      code: 'OBESITY_BSA_INDEXING_CAVEAT',
      severity: 'clinical_unusual_warning',
      message: `Calculated BMI is ${formatMetric(bmi, 1)} kg/m² (≥35 kg/m²). BSA indexing may under-recognise LV hypertrophy, LA dilatation, or low-flow state in severe obesity.`,
    });
  }

  const lvedvi = hasEdv ? params.lvedvMl! / bsa : null;
  const lvesvi = hasEsv ? params.lvesvMl! / bsa : null;
  const lvmi = hasMass ? params.lvMassG! / bsa : null;
  const lavi = hasLa ? params.laVolumeMl! / bsa : null;
  const ravi = hasRa ? params.raVolumeMl! / bsa : null;
  const svi = hasSv ? params.strokeVolumeMl! / bsa : null;
  const ci = hasCo ? params.cardiacOutputLMin! / bsa : null;

  const steps: EchoCalculationStep[] = [
    {
      label: 'Mosteller BSA',
      expression: `√[(${h} cm × ${w} kg) / 3600] = √[${formatMetric((h * w) / 3600, 4)}]`,
      valueDisplay: `${formatMetric(bsa, 2)} m²`,
      rawValue: bsa,
      unit: 'm²',
    },
    {
      label: 'Body Mass Index (Context Check)',
      expression: `${w} / (${formatMetric(h / 100, 2)})²`,
      valueDisplay: `${formatMetric(bmi, 1)} kg/m²`,
      rawValue: bmi,
      unit: 'kg/m²',
    },
  ];

  const displayMetrics: EchoCalculationResult<never>['displayMetrics'] = [
    { key: 'bsaM2', label: 'Mosteller BSA', valueDisplay: formatMetric(bsa, 2), unit: 'm²' },
  ];

  if (lvedvi !== null) {
    displayMetrics.push({
      key: 'lvedviMlM2',
      label: 'LVEDV Index',
      valueDisplay: formatMetric(lvedvi, 1),
      unit: 'mL/m²',
      referenceRange: params.sex === 'female' ? '29–61 mL/m² (Women)' : '34–74 mL/m² (Men)',
    });
  }
  if (lvesvi !== null) {
    displayMetrics.push({
      key: 'lvesviMlM2',
      label: 'LVESV Index',
      valueDisplay: formatMetric(lvesvi, 1),
      unit: 'mL/m²',
      referenceRange: params.sex === 'female' ? '8–24 mL/m² (Women)' : '11–31 mL/m² (Men)',
    });
  }
  if (lvmi !== null) {
    displayMetrics.push({
      key: 'lvmiGM2',
      label: 'LV Mass Index',
      valueDisplay: formatMetric(lvmi, 1),
      unit: 'g/m²',
      referenceRange: params.sex === 'female' ? '≤95 g/m² (Women)' : '≤115 g/m² (Men)',
    });
  }
  if (lavi !== null) {
    displayMetrics.push({
      key: 'laviMlM2',
      label: 'LA Volume Index (LAVI)',
      valueDisplay: formatMetric(lavi, 1),
      unit: 'mL/m²',
      referenceRange: 'Normal ≤34 mL/m² (ASE/EACVI 2015)',
    });
  }
  if (ravi !== null) {
    displayMetrics.push({
      key: 'raviMlM2',
      label: 'RA Volume Index (RAVI)',
      valueDisplay: formatMetric(ravi, 1),
      unit: 'mL/m²',
      referenceRange: params.sex === 'female' ? '≤33 mL/m² (Women, ASE)' : '≤39 mL/m² (Men, ASE)',
    });
  }
  if (svi !== null) {
    displayMetrics.push({
      key: 'sviMlM2',
      label: 'Stroke Volume Index (SVI)',
      valueDisplay: formatMetric(svi, 1),
      unit: 'mL/m²',
      referenceRange: 'Low-flow threshold <35 mL/m² (AS guidelines)',
    });
  }
  if (ci !== null) {
    displayMetrics.push({
      key: 'cardiacIndexLMinM2',
      label: 'Cardiac Index (CI)',
      valueDisplay: formatMetric(ci, 2),
      unit: 'L/min/m²',
      referenceRange: 'Typical resting normal 2.5–4.0 L/min/m²',
    });
  }

  return {
    calculatorId: 'mosteller_bsa_indexing',
    calculatorName: 'Mosteller BSA & Chamber Indexing',
    domain: 'chamber-quantification',
    clinicalIndication: 'Standardised BSA calculation and chamber/haemodynamic indexing.',
    formulaText: 'BSA (m²) = √[(Height_cm × Weight_kg) / 3600];  Indexed Value = Raw Value / BSA',
    valid: true,
    issues,
    metrics: {
      bsaM2: bsa,
      bmiKgM2: bmi,
      lvedviMlM2: lvedvi,
      lvesviMlM2: lvesvi,
      lvmiGM2: lvmi,
      laviMlM2: lavi,
      raviMlM2: ravi,
      sviMlM2: svi,
      cardiacIndexLMinM2: ci,
    },
    displayMetrics,
    steps,
    classification: {
      categoryLabel: `BSA ${formatMetric(bsa, 2)} m² Computed`,
      severityTier: 'normal',
      summary:
        bmi >= 35
          ? 'BSA computed; interpret BSA-indexed chamber values cautiously due to elevated BMI ≥35 kg/m².'
          : 'BSA and selected indexed chamber parameters calculated using ASE/EACVI 2015 BSA methodology.',
      guidelineId: 'ase-eacvi-2015-chamber-quantification',
      guidelineCitation: 'Lang et al. ASE/EACVI 2015 (DOI: 10.1016/j.echo.2014.10.003)',
      requiresMultiparametricConfirmation: false,
      caveats: ['Do not compare BSA-indexed outputs against height^2.7 allometric reference tables.'],
    },
    assumptions: ['Uses Mosteller BSA equation with height in cm and weight in kg.'],
    limitations: [
      'BSA over-corrects in morbid obesity and may under-correct in cachexia, oedema, or pregnancy.',
    ],
    guidelineReferences: guidelines,
  };
}

// ============================================================================
// 5. LINEAR-METHOD LV MASS & GEOMETRY (Section 6)
// ============================================================================

export function calculateLinearLvMassAndGeometry(params: {
  lviddMm?: number | null;
  ivsdMm?: number | null;
  pwtdMm?: number | null;
  bsaM2?: number | null;
  sex: 'male' | 'female';
}): EchoCalculationResult<{
  lviddCm: number;
  ivsdCm: number;
  pwtdCm: number;
  lvMassG: number;
  lvmiGM2: number | null;
  rwt: number;
  geometryPattern: string | null;
}> {
  const issues: EchoCalculationValidationIssue[] = [];
  validateRequiredPositive(params.lviddMm, 'lviddMm', 'LVIDd', issues, { min: 25, max: 90, unit: 'mm' });
  validateRequiredPositive(params.ivsdMm, 'ivsdMm', 'IVSd', issues, { min: 4, max: 35, unit: 'mm' });
  validateRequiredPositive(params.pwtdMm, 'pwtdMm', 'PWTd', issues, { min: 4, max: 30, unit: 'mm' });
  const hasBsa = validateOptionalPositive(params.bsaM2, 'bsaM2', 'BSA', issues, { min: 1.0, max: 3.2, unit: 'm²' });

  const guidelines = [
    buildVerifiedGuidelineNote('ase-eacvi-2015-chamber-quantification', 'Table 5: Linear LV Mass & Geometry Classification'),
  ];

  const formulaText =
    'LV Mass (g) = 0.8 × {1.04 × [(LVIDd + IVSd + PWTd)³ − LVIDd³]} + 0.6 (inputs in cm);  RWT = (2 × PWTd) / LVIDd';

  if (hasBlockingValidationErrors(issues)) {
    return {
      calculatorId: 'lv_mass_geometry',
      calculatorName: 'Linear-Method LV Mass, LVMI & Geometric Classification',
      domain: 'chamber-quantification',
      clinicalIndication: 'Estimation of LV mass and geometric remodelling pattern from orthogonal PLAX end-diastolic linear measurements.',
      formulaText,
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: ['Symmetric prolate-ellipsoid LV geometry measured perpendicular to LV long axis at mitral leaflet tips.'],
      limitations: [
        'Small linear errors are cubed in the Devereux formula (large error amplification).',
        'Inaccurate in asymmetric septal hypertrophy (HCM), focal basal septal bulge, myocardial infarction/aneurysm, or distorted LV geometry — use 2D area-length or 3D echo.',
      ],
      guidelineReferences: guidelines,
    };
  }

  const lviddCm = mmToCm(params.lviddMm!);
  const ivsdCm = mmToCm(params.ivsdMm!);
  const pwtdCm = mmToCm(params.pwtdMm!);

  const septalPosteriorRatio = ivsdCm / pwtdCm;
  if (septalPosteriorRatio >= 1.3) {
    issues.push({
      code: 'ASYMMETRIC_SEPTAL_HYPERTROPHY_WARNING',
      severity: 'clinical_unusual_warning',
      message: `IVSd/PWTd ratio is ${formatMetric(septalPosteriorRatio, 2)} (≥1.3). Linear Cube LV mass overestimates mass in asymmetric hypertrophy; prefer 2D area-length, 3D echo, or CMR.`,
    });
  }

  const outerCube = (lviddCm + ivsdCm + pwtdCm) ** 3;
  const innerCube = lviddCm ** 3;
  const lvMassG = 0.8 * (1.04 * (outerCube - innerCube)) + 0.6;
  const rwt = (2 * pwtdCm) / lviddCm;
  const lvmiGM2 = hasBsa ? lvMassG / params.bsaM2! : null;

  const lvmiUpperNormal = params.sex === 'female' ? 95 : 115;
  let geometryPattern: string | null = null;
  let classification: EchoClinicalClassification | null = null;

  if (lvmiGM2 !== null) {
    const elevatedMass = lvmiGM2 > lvmiUpperNormal;
    const elevatedRwt = rwt > 0.42;
    if (!elevatedMass && !elevatedRwt) {
      geometryPattern = 'Normal geometry';
    } else if (!elevatedMass && elevatedRwt) {
      geometryPattern = 'Concentric remodelling';
    } else if (elevatedMass && elevatedRwt) {
      geometryPattern = 'Concentric hypertrophy';
    } else {
      geometryPattern = 'Eccentric hypertrophy';
    }

    classification = {
      categoryLabel: geometryPattern,
      severityTier:
        geometryPattern === 'Normal geometry'
          ? 'normal'
          : geometryPattern === 'Concentric remodelling'
            ? 'mild'
            : 'moderate',
      summary: `${geometryPattern} (LVMI ${formatMetric(lvmiGM2, 1)} g/m² vs ${params.sex === 'female' ? '≤95' : '≤115'} g/m² upper limit; RWT ${formatMetric(rwt, 2)} vs ≤0.42 threshold).`,
      guidelineId: 'ase-eacvi-2015-chamber-quantification',
      guidelineCitation: 'Lang et al. ASE/EACVI 2015 (DOI: 10.1016/j.echo.2014.10.003)',
      requiresMultiparametricConfirmation: septalPosteriorRatio >= 1.3,
      caveats: [
        'Sex-specific linear LVMI thresholds (ASE/EACVI 2015): normal ≤115 g/m² (men), ≤95 g/m² (women); RWT >0.42 indicates concentric geometry.',
        '2D area-length or 3D echocardiography is preferred when LV geometry is asymmetric or distorted.',
      ],
    };
  }

  return {
    calculatorId: 'lv_mass_geometry',
    calculatorName: 'Linear-Method LV Mass, LVMI & Geometric Classification',
    domain: 'chamber-quantification',
    clinicalIndication: 'Estimation of LV mass and geometric remodelling pattern from orthogonal PLAX end-diastolic linear measurements.',
    formulaText,
    valid: true,
    issues,
    metrics: {
      lviddCm,
      ivsdCm,
      pwtdCm,
      lvMassG,
      lvmiGM2,
      rwt,
      geometryPattern,
    },
    displayMetrics: [
      {
        key: 'lvMassG',
        label: 'LV Mass (Linear / Devereux)',
        valueDisplay: formatMetric(lvMassG, 1),
        unit: 'g',
        referenceRange: params.sex === 'female' ? '67–162 g (Women)' : '88–224 g (Men)',
      },
      ...(lvmiGM2 !== null
        ? [
            {
              key: 'lvmiGM2',
              label: 'LV Mass Index (LVMI)',
              valueDisplay: formatMetric(lvmiGM2, 1),
              unit: 'g/m²',
              referenceRange: params.sex === 'female' ? '43–95 g/m² (Women)' : '49–115 g/m² (Men)',
            },
          ]
        : []),
      {
        key: 'rwt',
        label: 'Relative Wall Thickness (RWT)',
        valueDisplay: formatMetric(rwt, 2),
        unit: 'ratio',
        referenceRange: 'Normal ≤0.42',
      },
    ],
    steps: [
      {
        label: 'Convert Linear Inputs to Centimetres',
        expression: `LVIDd = ${formatMetric(lviddCm, 2)} cm, IVSd = ${formatMetric(ivsdCm, 2)} cm, PWTd = ${formatMetric(pwtdCm, 2)} cm`,
        valueDisplay: `${formatMetric(lviddCm + ivsdCm + pwtdCm, 2)} cm total`,
      },
      {
        label: 'Devereux Cube LV Mass',
        expression: `0.8 × {1.04 × [${formatMetric(outerCube, 2)} − ${formatMetric(innerCube, 2)}]} + 0.6`,
        valueDisplay: `${formatMetric(lvMassG, 1)} g`,
        rawValue: lvMassG,
        unit: 'g',
      },
      {
        label: 'Relative Wall Thickness (RWT)',
        expression: `(2 × ${formatMetric(pwtdCm, 2)}) / ${formatMetric(lviddCm, 2)}`,
        valueDisplay: formatMetric(rwt, 2),
        rawValue: rwt,
      },
      ...(lvmiGM2 !== null
        ? [
            {
              label: 'LV Mass Index (LVMI)',
              expression: `${formatMetric(lvMassG, 1)} g / ${formatMetric(params.bsaM2!, 2)} m²`,
              valueDisplay: `${formatMetric(lvmiGM2, 1)} g/m²`,
              rawValue: lvmiGM2,
              unit: 'g/m²',
            },
          ]
        : []),
    ],
    classification,
    assumptions: [
      'Linear inputs converted strictly to centimetres before cubing.',
      'Assumes uniform symmetric wall thickness and normal prolate-ellipsoid LV geometry.',
    ],
    limitations: [
      'Cubic power amplifies even 1–2 mm measurement errors.',
      'Not reliable in asymmetric septal hypertrophy, focal basal septal hypertrophy, or regional LV aneurysms.',
      'BSA indexing may mask hypertrophy in severe obesity.',
    ],
    guidelineReferences: guidelines,
  };
}

// ============================================================================
// 6. RIGHT VENTRICULAR FUNCTION & RV-PA COUPLING (Section 8)
// ============================================================================

export function calculateRvFunctionAndCoupling(params: {
  rvEdaCm2?: number | null;
  rvEsaCm2?: number | null;
  tapseMm?: number | null;
  rvSPrimeCmS?: number | null;
  paspMmHg?: number | null;
  rvBasalMm?: number | null;
  rvMidMm?: number | null;
  rvLongitudinalMm?: number | null;
  rvFreeWallStrainPercent?: number | null; // negative value e.g. -24
}): EchoCalculationResult<{
  rvFacPercent: number | null;
  tapseMm: number | null;
  rvSPrimeCmS: number | null;
  tapsePaspRatioMmPerMmHg: number | null;
  abnormalSystolicParamCount: number;
  assessedSystolicParamCount: number;
}> {
  const issues: EchoCalculationValidationIssue[] = [];
  const hasEda = validateOptionalPositive(params.rvEdaCm2, 'rvEdaCm2', 'RV End-Diastolic Area', issues, {
    min: 6,
    max: 65,
    unit: 'cm²',
  });
  const hasEsa = validateOptionalPositive(params.rvEsaCm2, 'rvEsaCm2', 'RV End-Systolic Area', issues, {
    min: 3,
    max: 55,
    unit: 'cm²',
  });
  if ((hasEda && !hasEsa) || (!hasEda && hasEsa)) {
    issues.push({
      code: 'INCOMPLETE_RV_FAC_PAIR',
      severity: 'missing_required',
      message: 'Both RV End-Diastolic Area and RV End-Systolic Area are required to compute RV FAC.',
    });
  }
  if (hasEda && hasEsa && params.rvEsaCm2! > params.rvEdaCm2!) {
    issues.push({
      code: 'RV_ESA_EXCEEDS_EDA',
      field: 'rvEsaCm2',
      severity: 'impossible_input',
      message: `RV end-systolic area (${params.rvEsaCm2} cm²) cannot exceed end-diastolic area (${params.rvEdaCm2} cm²).`,
    });
  }

  const hasTapse = validateOptionalPositive(params.tapseMm, 'tapseMm', 'TAPSE', issues, {
    min: 5,
    max: 38,
    unit: 'mm',
  });
  const hasSPrime = validateOptionalPositive(params.rvSPrimeCmS, 'rvSPrimeCmS', "Tissue Doppler S'", issues, {
    min: 3,
    max: 24,
    unit: 'cm/s',
  });
  const hasPasp = validateOptionalPositive(params.paspMmHg, 'paspMmHg', 'Estimated PASP', issues, {
    min: 12,
    max: 140,
    unit: 'mmHg',
  });
  const hasBasal = validateOptionalPositive(params.rvBasalMm, 'rvBasalMm', 'RV Basal Diameter (RVD1)', issues, {
    min: 18,
    max: 75,
    unit: 'mm',
  });
  const hasMid = validateOptionalPositive(params.rvMidMm, 'rvMidMm', 'RV Mid-Cavity Diameter (RVD2)', issues, {
    min: 15,
    max: 65,
    unit: 'mm',
  });
  const hasLong = validateOptionalPositive(params.rvLongitudinalMm, 'rvLongitudinalMm', 'RV Longitudinal Dimension (RVD3)', issues, {
    min: 45,
    max: 120,
    unit: 'mm',
  });

  const hasFws =
    params.rvFreeWallStrainPercent !== undefined &&
    params.rvFreeWallStrainPercent !== null &&
    Number.isFinite(params.rvFreeWallStrainPercent);

  if (!hasEda && !hasTapse && !hasSPrime && !hasFws && !hasBasal) {
    issues.push({
      code: 'NO_RV_PARAMETERS_PROVIDED',
      severity: 'missing_required',
      message: 'Enter at least one RV systolic or dimensional parameter (RV EDA/ESA, TAPSE, S′, RV free-wall strain, or RV diameters).',
    });
  }

  const guidelines = [
    buildVerifiedGuidelineNote('ase-2025-right-heart-ph', 'Multiparametric RV Quantification & RV–PA Coupling'),
    buildVerifiedGuidelineNote('ase-eacvi-2015-chamber-quantification', 'Table 10: Right Ventricular Reference Values'),
    buildVerifiedGuidelineNote('esc-ers-2022-ph', 'TAPSE/sPAP Coupling & Risk Markers'),
  ];

  if (hasBlockingValidationErrors(issues)) {
    return {
      calculatorId: 'rv_function_coupling',
      calculatorName: 'Multiparametric Right Ventricular Function & RV–PA Coupling',
      domain: 'rv-function',
      clinicalIndication: 'Integrated assessment of RV systolic function, chamber remodelling, and RV–pulmonary arterial coupling.',
      formulaText: 'RV FAC (%) = [(EDA − ESA) / EDA] × 100;  RV–PA Coupling = TAPSE (mm) / PASP (mmHg)',
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: ['RV-focused apical 4-chamber view without RV apical foreshortening; coaxial M-mode/TDI alignment for TAPSE and S′.'],
      limitations: [
        'Never diagnose RV systolic dysfunction from a single parameter alone (e.g. TAPSE and S′ drop after cardiac surgery despite preserved global RV function).',
        'TAPSE/PASP coupling loses accuracy if TR envelope is incomplete or PASP is severely underestimated in torrential TR.',
      ],
      guidelineReferences: guidelines,
    };
  }

  const rvFac = hasEda && hasEsa ? ((params.rvEdaCm2! - params.rvEsaCm2!) / params.rvEdaCm2!) * 100 : null;
  const tapsePasp = hasTapse && hasPasp ? params.tapseMm! / params.paspMmHg! : null;

  let assessedSystolic = 0;
  let abnormalSystolic = 0;
  const findings: string[] = [];

  if (rvFac !== null) {
    assessedSystolic += 1;
    if (rvFac < 35) {
      abnormalSystolic += 1;
      findings.push(`RV FAC reduced (${formatMetric(rvFac, 1)}% < 35%)`);
    } else {
      findings.push(`RV FAC preserved (${formatMetric(rvFac, 1)}% ≥ 35%)`);
    }
  }
  if (hasTapse) {
    assessedSystolic += 1;
    if (params.tapseMm! < 17) {
      abnormalSystolic += 1;
      findings.push(`TAPSE reduced (${formatMetric(params.tapseMm!, 1)} mm < 17 mm)`);
    } else {
      findings.push(`TAPSE normal (${formatMetric(params.tapseMm!, 1)} mm ≥ 17 mm)`);
    }
  }
  if (hasSPrime) {
    assessedSystolic += 1;
    if (params.rvSPrimeCmS! < 9.5) {
      abnormalSystolic += 1;
      findings.push(`RV S′ reduced (${formatMetric(params.rvSPrimeCmS!, 1)} cm/s < 9.5 cm/s)`);
    } else {
      findings.push(`RV S′ normal (${formatMetric(params.rvSPrimeCmS!, 1)} cm/s ≥ 9.5 cm/s)`);
    }
  }
  if (hasFws) {
    assessedSystolic += 1;
    const fwsAbs = Math.abs(params.rvFreeWallStrainPercent!);
    if (fwsAbs < 20) {
      abnormalSystolic += 1;
      findings.push(`RV free-wall strain impaired (|${formatMetric(fwsAbs, 1)}%| < 20%)`);
    } else {
      findings.push(`RV free-wall strain preserved (|${formatMetric(fwsAbs, 1)}%| ≥ 20%)`);
    }
  }

  const sizeNotes: string[] = [];
  if (hasBasal && params.rvBasalMm! > 41) sizeNotes.push(`RV basal dilated (${formatMetric(params.rvBasalMm!, 1)} mm > 41 mm)`);
  if (hasMid && params.rvMidMm! > 35) sizeNotes.push(`RV mid-cavity dilated (${formatMetric(params.rvMidMm!, 1)} mm > 35 mm)`);
  if (hasLong && params.rvLongitudinalMm! > 83) sizeNotes.push(`RV longitudinal elongated (${formatMetric(params.rvLongitudinalMm!, 1)} mm > 83 mm)`);

  const steps: EchoCalculationStep[] = [];
  if (rvFac !== null) {
    steps.push({
      label: 'RV Fractional Area Change (FAC)',
      expression: `[(${params.rvEdaCm2} − ${params.rvEsaCm2}) / ${params.rvEdaCm2}] × 100`,
      valueDisplay: `${formatMetric(rvFac, 1)} %`,
      rawValue: rvFac,
      unit: '%',
    });
  }
  if (tapsePasp !== null) {
    steps.push({
      label: 'TAPSE / PASP RV–PA Coupling Ratio',
      expression: `${params.tapseMm} mm / ${params.paspMmHg} mmHg`,
      valueDisplay: `${formatMetric(tapsePasp, 2)} mm/mmHg`,
      rawValue: tapsePasp,
      unit: 'mm/mmHg',
    });
  }

  const displayMetrics: EchoCalculationResult<never>['displayMetrics'] = [];
  if (rvFac !== null) {
    displayMetrics.push({
      key: 'rvFacPercent',
      label: 'RV FAC',
      valueDisplay: formatMetric(rvFac, 1),
      unit: '%',
      referenceRange: 'Normal ≥35% (ASE/EACVI)',
    });
  }
  if (hasTapse) {
    displayMetrics.push({
      key: 'tapseMm',
      label: 'TAPSE',
      valueDisplay: formatMetric(params.tapseMm!, 1),
      unit: 'mm',
      referenceRange: 'Normal ≥17 mm',
    });
  }
  if (hasSPrime) {
    displayMetrics.push({
      key: 'rvSPrimeCmS',
      label: "Tricuspid Annular S'",
      valueDisplay: formatMetric(params.rvSPrimeCmS!, 1),
      unit: 'cm/s',
      referenceRange: 'Normal ≥9.5 cm/s',
    });
  }
  if (tapsePasp !== null) {
    displayMetrics.push({
      key: 'tapsePaspRatioMmPerMmHg',
      label: 'TAPSE / PASP Ratio',
      valueDisplay: formatMetric(tapsePasp, 2),
      unit: 'mm/mmHg',
      referenceRange: '2022 ESC/ERS PH uncoupling marker <0.55 (<0.32 high risk in PAH)',
    });
  }

  let classification: EchoClinicalClassification;
  if (assessedSystolic < 2 && abnormalSystolic > 0) {
    classification = {
      categoryLabel: 'Single Abnormal RV Parameter — Multiparametric Confirmation Required',
      severityTier: 'borderline',
      summary: `${findings.join('; ')}. Do not diagnose global RV systolic dysfunction from a single isolated parameter; obtain complementary indices (RV FAC, TAPSE, S′, RV free-wall strain, or 3D RVEF).`,
      guidelineId: 'ase-2025-right-heart-ph',
      guidelineCitation: 'Mukherjee et al. ASE Right Heart & PH 2025 (DOI: 10.1016/j.echo.2025.01.006)',
      requiresMultiparametricConfirmation: true,
      caveats: [
        'TAPSE and S′ assess only basal longitudinal excursion and are angle-dependent and reduced post-pericardiotomy.',
        ...sizeNotes,
      ],
    };
  } else if (abnormalSystolic >= 2) {
    classification = {
      categoryLabel: 'Multiparametric RV Systolic Dysfunction',
      severityTier: tapsePasp !== null && tapsePasp < 0.32 ? 'severe' : 'moderate',
      summary: `${abnormalSystolic}/${assessedSystolic} systolic RV indices abnormal (${findings.join('; ')}).${tapsePasp !== null ? ` TAPSE/PASP = ${formatMetric(tapsePasp, 2)} mm/mmHg.` : ''}${sizeNotes.length > 0 ? ` Chamber remodelling: ${sizeNotes.join('; ')}.` : ''}`,
      guidelineId: 'ase-2025-right-heart-ph',
      guidelineCitation: 'Mukherjee et al. ASE Right Heart & PH 2025 (DOI: 10.1016/j.echo.2025.01.006)',
      requiresMultiparametricConfirmation: true,
      caveats: [
        'Distinguish RV pressure overload (systolic septal D-shaping, RV hypertrophy) from RV volume overload (diastolic septal flattening, severe TR/PR/ASD).',
      ],
    };
  } else {
    classification = {
      categoryLabel:
        abnormalSystolic === 0
          ? 'Normal Assessed RV Systolic Indices'
          : 'Discordant RV Systolic Indices — Integrated Review Needed',
      severityTier: abnormalSystolic === 0 ? 'normal' : 'borderline',
      summary: `${findings.join('; ') || 'Dimensional assessment only'}.${sizeNotes.length > 0 ? ` ${sizeNotes.join('; ')}.` : ''}`,
      guidelineId: 'ase-2025-right-heart-ph',
      guidelineCitation: 'Mukherjee et al. ASE Right Heart & PH 2025 (DOI: 10.1016/j.echo.2025.01.006)',
      requiresMultiparametricConfirmation: abnormalSystolic > 0 || sizeNotes.length > 0,
      caveats: ['Integrate septal morphology, IVC/RAP, pulmonary pressures, and clinical context.'],
    };
  }

  return {
    calculatorId: 'rv_function_coupling',
    calculatorName: 'Multiparametric Right Ventricular Function & RV–PA Coupling',
    domain: 'rv-function',
    clinicalIndication: 'Integrated assessment of RV systolic function, chamber remodelling, and RV–pulmonary arterial coupling.',
    formulaText: 'RV FAC (%) = [(EDA − ESA) / EDA] × 100;  TAPSE / PASP (mm/mmHg)',
    valid: true,
    issues,
    metrics: {
      rvFacPercent: rvFac,
      tapseMm: hasTapse ? params.tapseMm! : null,
      rvSPrimeCmS: hasSPrime ? params.rvSPrimeCmS! : null,
      tapsePaspRatioMmPerMmHg: tapsePasp,
      abnormalSystolicParamCount: abnormalSystolic,
      assessedSystolicParamCount: assessedSystolic,
    },
    displayMetrics,
    steps,
    classification,
    assumptions: ['Measurements obtained from RV-focused apical 4-chamber view with coaxial Doppler/M-mode alignment.'],
    limitations: [
      'TAPSE and S′ reflect basal lateral longitudinal motion only and drop after cardiothoracic surgery even when global RV function is preserved.',
      'RV FAC depends on complete trabecular endocardial definition and excludes the RV outflow tract.',
      'Severe TR can hyperdynamically elevate TAPSE/S′ despite impaired intrinsic RV contractility.',
    ],
    guidelineReferences: guidelines,
  };
}

// ============================================================================
// 7. PULMONARY PRESSURE & RIGHT HEART HAEMODYNAMICS (Section 15)
// ============================================================================

export function calculatePulmonaryPressureAndRightHeart(params: {
  trPeakVelocityMs?: number | null;
  ivcDiameterMm?: number | null;
  ivcInspiratoryCollapseOver50?: boolean;
  mechanicallyVentilated?: boolean;
  manualRapMmHg?: number | null;
  rvotOrPvObstructionPresent?: boolean;
  severeTrPresent?: boolean;
  additionalPhEchoSignCategoriesCount?: number; // 0..3 (ventricles, PA, IVC/RA per 2022 ESC/ERS)
}): EchoCalculationResult<{
  trPeakVelocityMs: number;
  trGradientMmHg: number;
  estimatedRapMmHg: number;
  rvspMmHg: number;
  paspMmHg: number | null;
  phProbability: 'Low' | 'Intermediate' | 'High';
}> {
  const issues: EchoCalculationValidationIssue[] = [];
  validateRequiredPositive(params.trPeakVelocityMs, 'trPeakVelocityMs', 'TR Peak Velocity', issues, {
    min: 1.0,
    max: 6.0,
    unit: 'm/s',
  });

  let estimatedRap: number | null = null;
  let rapMethodNote = '';
  if (params.manualRapMmHg !== undefined && params.manualRapMmHg !== null) {
    if (validateRequiredNonNegative(params.manualRapMmHg, 'manualRapMmHg', 'Manual Estimated RAP', issues, { min: 0, max: 30, unit: 'mmHg' })) {
      estimatedRap = params.manualRapMmHg;
      rapMethodNote = `Manual RAP entry (${formatMetric(estimatedRap, 0)} mmHg)`;
    }
  } else if (params.ivcDiameterMm !== undefined && params.ivcDiameterMm !== null) {
    if (validateRequiredPositive(params.ivcDiameterMm, 'ivcDiameterMm', 'IVC Diameter', issues, { min: 5, max: 40, unit: 'mm' })) {
      const ivc = params.ivcDiameterMm;
      const collapses = Boolean(params.ivcInspiratoryCollapseOver50);
      if (params.mechanicallyVentilated) {
        issues.push({
          code: 'IVC_MECHANICAL_VENTILATION_LIMITATION',
          severity: 'assumption_violation',
          message:
            'Positive-pressure mechanical ventilation invalidates standard spontaneous-respiration IVC collapsibility RAP thresholds; use CVP/clinical context or manual RAP.',
        });
      }
      if (ivc <= 21 && collapses) {
        estimatedRap = 3;
        rapMethodNote = 'IVC ≤21 mm with >50% inspiratory collapse → estimated RAP 3 mmHg (range 0–5)';
      } else if (ivc > 21 && !collapses) {
        estimatedRap = 15;
        rapMethodNote = 'IVC >21 mm with <50% inspiratory collapse → estimated RAP 15 mmHg (range 10–20)';
      } else {
        estimatedRap = 8;
        rapMethodNote = 'Intermediate IVC profile → estimated RAP 8 mmHg (range 5–10)';
      }
    }
  } else {
    issues.push({
      code: 'MISSING_RAP_OR_IVC',
      field: 'manualRapMmHg',
      severity: 'missing_required',
      message: 'Provide either IVC diameter + inspiratory collapse or an explicit manual RAP estimate (mmHg).',
    });
  }

  if (params.severeTrPresent) {
    issues.push({
      code: 'SEVERE_TR_BERNOULLI_UNDERESTIMATION',
      severity: 'clinical_unusual_warning',
      message:
        'In severe/torrential TR with rapid RV–RA pressure equalisation (triangular/V-wave cutoff CW envelope), simplified Bernoulli TR gradient can markedly underestimate true RVSP/PASP.',
    });
  }

  const guidelines = [
    buildVerifiedGuidelineNote('esc-ers-2022-ph', 'Table 9–10: Echocardiographic Probability of Pulmonary Hypertension'),
    buildVerifiedGuidelineNote('ase-2025-right-heart-ph', 'TR Gradient, IVC RAP Estimation & PH Screening'),
  ];

  const formulaText = 'RVSP = 4 × (TR Vmax)² + RAP;  PASP ≈ RVSP only when RVOT / PV obstruction is absent';

  if (hasBlockingValidationErrors(issues) || estimatedRap === null) {
    return {
      calculatorId: 'pulmonary_pressure_rvsp',
      calculatorName: 'Pulmonary Pressure (RVSP / PASP) & PH Probability',
      domain: 'pulmonary-pressure',
      clinicalIndication: 'Non-invasive estimation of RV systolic pressure, PASP (when unobstructed), RAP, and echocardiographic PH probability.',
      formulaText,
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: ['Coaxial CW Doppler alignment with complete TR jet envelope and valid RAP estimate.'],
      limitations: [
        'Never diagnose pulmonary hypertension from estimated PASP alone — right heart catheterisation (mPAP >20 mmHg) is required to confirm PH and define haemodynamic phenotype.',
        'PASP does NOT equal RVSP in pulmonary stenosis, RVOT obstruction, or double-chambered RV.',
        'IVC collapsibility is unreliable in mechanical ventilation, athletes, severe TR, or poor subcostal windows.',
      ],
      guidelineReferences: guidelines,
    };
  }

  const trV = params.trPeakVelocityMs!;
  const trGrad = 4 * trV * trV;
  const rvsp = trGrad + estimatedRap;
  const pasp = params.rvotOrPvObstructionPresent ? null : rvsp;

  // 2022 ESC/ERS Table 10 Echocardiographic Probability of PH (based strictly on TR Vmax + >=2 additional categories)
  const extraCats = Math.max(0, Math.min(3, Math.round(params.additionalPhEchoSignCategoriesCount ?? 0)));
  const hasExtraSigns = extraCats >= 2;
  let phProbability: 'Low' | 'Intermediate' | 'High';
  if (trV > 3.4) {
    phProbability = 'High';
  } else if (trV >= 2.9) {
    phProbability = hasExtraSigns ? 'High' : 'Intermediate';
  } else {
    phProbability = hasExtraSigns ? 'Intermediate' : 'Low';
  }

  if (params.rvotOrPvObstructionPresent) {
    issues.push({
      code: 'RVOT_PV_OBSTRUCTION_PASP_BLOCKED',
      severity: 'assumption_violation',
      message:
        'RVOT or pulmonary valve obstruction is marked present: RVSP is reported, but PASP is NOT equated to RVSP (subtract peak RVOT/PV gradient or assess invasively).',
    });
  }

  return {
    calculatorId: 'pulmonary_pressure_rvsp',
    calculatorName: 'Pulmonary Pressure (RVSP / PASP) & PH Probability',
    domain: 'pulmonary-pressure',
    clinicalIndication: 'Non-invasive estimation of RV systolic pressure, PASP (when unobstructed), RAP, and echocardiographic PH probability.',
    formulaText,
    valid: true,
    issues,
    metrics: {
      trPeakVelocityMs: trV,
      trGradientMmHg: trGrad,
      estimatedRapMmHg: estimatedRap,
      rvspMmHg: rvsp,
      paspMmHg: pasp,
      phProbability,
    },
    displayMetrics: [
      {
        key: 'trGradientMmHg',
        label: 'Peak TR Pressure Gradient (4V²)',
        valueDisplay: formatMetric(trGrad, 1),
        unit: 'mmHg',
      },
      {
        key: 'estimatedRapMmHg',
        label: 'Estimated RAP',
        valueDisplay: formatMetric(estimatedRap, 0),
        unit: 'mmHg',
      },
      {
        key: 'rvspMmHg',
        label: 'Estimated RVSP',
        valueDisplay: formatMetric(rvsp, 1),
        unit: 'mmHg',
      },
      {
        key: 'paspMmHg',
        label: 'Estimated PASP',
        valueDisplay: pasp !== null ? formatMetric(pasp, 1) : 'Not equal to RVSP (RVOT/PV obstruction)',
        unit: pasp !== null ? 'mmHg' : '',
        referenceRange: 'ESC/ERS 2022 PH probability uses TR Vmax (>2.8 / >3.4 m/s) + additional echo signs',
      },
    ],
    steps: [
      {
        label: 'TR Peak Systolic Gradient (Simplified Bernoulli)',
        expression: `4 × (${formatMetric(trV, 2)} m/s)²`,
        valueDisplay: `${formatMetric(trGrad, 1)} mmHg`,
        rawValue: trGrad,
        unit: 'mmHg',
      },
      {
        label: 'Right Atrial Pressure (RAP)',
        expression: rapMethodNote,
        valueDisplay: `${formatMetric(estimatedRap, 0)} mmHg`,
        rawValue: estimatedRap,
        unit: 'mmHg',
      },
      {
        label: 'Estimated RVSP / PASP',
        expression: `${formatMetric(trGrad, 1)} + ${formatMetric(estimatedRap, 0)}`,
        valueDisplay:
          pasp !== null
            ? `RVSP ≈ PASP = ${formatMetric(rvsp, 1)} mmHg`
            : `RVSP = ${formatMetric(rvsp, 1)} mmHg (PASP invalid due to RVOT/PV obstruction)`,
        rawValue: rvsp,
        unit: 'mmHg',
      },
    ],
    classification: {
      categoryLabel: `${phProbability} Echocardiographic Probability of Pulmonary Hypertension`,
      severityTier: phProbability === 'Low' ? 'normal' : phProbability === 'Intermediate' ? 'moderate' : 'severe',
      summary: `TR Vmax ${formatMetric(trV, 2)} m/s with ${extraCats} additional ESC/ERS PH echo sign category/categories indicates ${phProbability.toLowerCase()} echocardiographic probability of PH. Confirmation and haemodynamic phenotyping (pre-capillary vs post-capillary) require right heart catheterisation.`,
      guidelineId: 'esc-ers-2022-ph',
      guidelineCitation: 'Humbert et al. 2022 ESC/ERS PH Guidelines (DOI: 10.1093/eurheartj/ehac237)',
      requiresMultiparametricConfirmation: true,
      caveats: [
        'Do not diagnose pulmonary hypertension solely from estimated PASP.',
        'Right heart catheterisation (mPAP >20 mmHg, PAWP, PVR) is mandatory before initiating PAH-specific therapy.',
      ],
    },
    assumptions: [
      'Complete, well-aligned CW Doppler TR jet envelope from multiple windows.',
      'Absence of RVOT or pulmonary valve stenosis when equating PASP to RVSP.',
    ],
    limitations: [
      'Incomplete TR envelopes underestimate peak velocity; severe/torrential TR causes rapid pressure equalisation and underestimates RVSP.',
      'IVC collapsibility is unreliable in positive-pressure ventilation, abnormal respiratory effort, or athletes.',
    ],
    guidelineReferences: guidelines,
  };
}

// ============================================================================
// 8. DIASTOLIC FUNCTION ASSESSMENT — GUIDELINE-VERSIONED (Section 16)
// Supports 2025 ASE Update (Current Default) + 2016 ASE/EACVI (Superseded Comparison)
// ============================================================================

export type DiastolicSpecialPathway =
  | 'standard_sinus'
  | 'atrial_fibrillation'
  | 'mitral_valve_disease_or_mac'
  | 'prosthetic_mitral_valve'
  | 'hypertrophic_cardiomyopathy'
  | 'constrictive_pericarditis';

export function assessDiastolicFunction(params: {
  guidelineVersion: 'ase_2025' | 'ase_eacvi_2016_historical';
  pathway: DiastolicSpecialPathway;
  lvefPercent?: number | null;
  knownMyocardialDisease?: boolean;
  patientAgeYears?: number | null;
  mitralE?: number | null;
  mitralEUnit?: 'cm/s' | 'm/s';
  mitralA?: number | null;
  mitralAUnit?: 'cm/s' | 'm/s';
  septalEPrimeCmS?: number | null;
  lateralEPrimeCmS?: number | null;
  laviMlM2?: number | null;
  trVelocityMs?: number | null;
  larsPercent?: number | null; // Left atrial reservoir strain (%), 2025 ASE
  mitralDecelTimeMs?: number | null;
  ivrtMs?: number | null;
}): EchoCalculationResult<{
  mitralECmS: number | null;
  mitralACmS: number | null;
  eARatio: number | null;
  averageEPrimeCmS: number | null;
  averageEEPrimeRatio: number | null;
  septalEEPrimeRatio: number | null;
  lateralEEPrimeRatio: number | null;
  guidelineVersionUsed: string;
}> {
  const issues: EchoCalculationValidationIssue[] = [];

  const eUnit = params.mitralEUnit ?? 'cm/s';
  const aUnit = params.mitralAUnit ?? 'cm/s';
  const hasE = validateOptionalPositive(params.mitralE, 'mitralE', 'Mitral E Velocity', issues);
  const hasA = validateOptionalPositive(params.mitralA, 'mitralA', 'Mitral A Velocity', issues);
  const hasSep = validateOptionalPositive(params.septalEPrimeCmS, 'septalEPrimeCmS', "Septal e'", issues, { min: 1.5, max: 25, unit: 'cm/s' });
  const hasLat = validateOptionalPositive(params.lateralEPrimeCmS, 'lateralEPrimeCmS', "Lateral e'", issues, { min: 2, max: 30, unit: 'cm/s' });
  const hasLavi = validateOptionalPositive(params.laviMlM2, 'laviMlM2', 'LAVI', issues, { min: 10, max: 140, unit: 'mL/m²' });
  const hasTr = validateOptionalPositive(params.trVelocityMs, 'trVelocityMs', 'TR Peak Velocity', issues, { min: 1.0, max: 6.0, unit: 'm/s' });
  const hasLars = validateOptionalPositive(params.larsPercent, 'larsPercent', 'LA Reservoir Strain (LARS)', issues, { min: 2, max: 65, unit: '%' });
  const hasDt = validateOptionalPositive(params.mitralDecelTimeMs, 'mitralDecelTimeMs', 'Mitral Deceleration Time', issues, { min: 60, max: 450, unit: 'ms' });
  const hasLvef = validateOptionalPositive(params.lvefPercent, 'lvefPercent', 'LVEF', issues, { min: 10, max: 85, unit: '%' });

  if (!hasE && !hasSep && !hasLat && !hasLavi && !hasTr && !hasLars) {
    issues.push({
      code: 'NO_DIASTOLIC_INPUTS',
      severity: 'missing_required',
      message: 'Enter mitral inflow (E, A), tissue Doppler e′, LAVI, TR peak velocity, or LA reservoir strain to evaluate diastolic function.',
    });
  }

  const guidelines =
    params.guidelineVersion === 'ase_2025'
      ? [
          buildVerifiedGuidelineNote('ase-2025-diastolic-function', '2025 ASE Diastolic Function & HFpEF Update Algorithm'),
          buildVerifiedGuidelineNote('ase-eacvi-2016-diastolic-function', 'Superseded 2016 Comparison Reference'),
        ]
      : [
          buildVerifiedGuidelineNote('ase-eacvi-2016-diastolic-function', 'Historical 2016 ASE/EACVI Algorithm (Superseded by 2025 ASE)'),
          buildVerifiedGuidelineNote('ase-2025-diastolic-function', 'Current 2025 ASE Update'),
        ];

  if (hasBlockingValidationErrors(issues)) {
    return {
      calculatorId: 'diastolic_function',
      calculatorName:
        params.guidelineVersion === 'ase_2025'
          ? 'LV Diastolic Function Assessment (2025 ASE Update)'
          : 'LV Diastolic Function Assessment (2016 ASE/EACVI — Historical Comparison)',
      domain: 'diastolic-function',
      clinicalIndication: 'Guideline-versioned non-invasive evaluation of LV relaxation and LV filling pressures.',
      formulaText: "E/A = E / A;  Average e′ = (Septal e′ + Lateral e′) / 2;  Average E/e′ = E (cm/s) / Average e′ (cm/s)",
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: ['Consistent unit conversion (E in cm/s divided by e′ in cm/s).'],
      limitations: [
        'Do not treat elevated E/e′ alone as definitive proof of elevated LV filling pressure.',
        'Report Indeterminate / Insufficient Data whenever required parameters are unavailable or discordant.',
      ],
      guidelineReferences: guidelines,
    };
  }

  const eCmS = hasE ? (eUnit === 'm/s' ? params.mitralE! * 100 : params.mitralE!) : null;
  const aCmS = hasA ? (aUnit === 'm/s' ? params.mitralA! * 100 : params.mitralA!) : null;
  const eARatio = eCmS !== null && aCmS !== null ? eCmS / aCmS : null;
  const avgEPrime =
    hasSep && hasLat
      ? (params.septalEPrimeCmS! + params.lateralEPrimeCmS!) / 2
      : hasSep
        ? params.septalEPrimeCmS!
        : hasLat
          ? params.lateralEPrimeCmS!
          : null;
  const sepEE = eCmS !== null && hasSep ? eCmS / params.septalEPrimeCmS! : null;
  const latEE = eCmS !== null && hasLat ? eCmS / params.lateralEPrimeCmS! : null;
  const avgEE = eCmS !== null && avgEPrime !== null ? eCmS / avgEPrime : null;

  const steps: EchoCalculationStep[] = [];
  if (eARatio !== null) {
    steps.push({
      label: 'Transmitral E/A Ratio',
      expression: `${formatMetric(eCmS!, 1)} cm/s / ${formatMetric(aCmS!, 1)} cm/s`,
      valueDisplay: formatMetric(eARatio, 2),
      rawValue: eARatio,
    });
  }
  if (avgEPrime !== null) {
    steps.push({
      label: hasSep && hasLat ? "Average Mitral Annular e'" : "Available Annular e'",
      expression:
        hasSep && hasLat
          ? `(${params.septalEPrimeCmS} + ${params.lateralEPrimeCmS}) / 2`
          : `${formatMetric(avgEPrime, 1)} cm/s (single wall)`,
      valueDisplay: `${formatMetric(avgEPrime, 1)} cm/s`,
      rawValue: avgEPrime,
      unit: 'cm/s',
    });
  }
  if (avgEE !== null) {
    steps.push({
      label: "E/e' Ratio (Unit-Harmonised cm/s ÷ cm/s)",
      expression: `${formatMetric(eCmS!, 1)} cm/s / ${formatMetric(avgEPrime!, 1)} cm/s`,
      valueDisplay: formatMetric(avgEE, 1),
      rawValue: avgEE,
    });
  }

  // Dedicated Special Population Pathways (NEVER apply standard sinus algorithm indiscriminately!)
  let classification: EchoClinicalClassification;
  const activeGuidelineId =
    params.guidelineVersion === 'ase_2025' ? 'ase-2025-diastolic-function' : 'ase-eacvi-2016-diastolic-function';
  const activeCitation =
    params.guidelineVersion === 'ase_2025'
      ? 'Nagueh et al. ASE Diastolic Function Update 2025 (DOI: 10.1016/j.echo.2025.03.011)'
      : 'Nagueh et al. ASE/EACVI 2016 [Superseded by 2025 ASE] (DOI: 10.1016/j.echo.2016.01.011)';

  if (params.pathway === 'atrial_fibrillation') {
    const afSignals: string[] = [];
    let highLapCount = 0;
    let assessed = 0;
    if (sepEE !== null) {
      assessed += 1;
      if (sepEE >= 11) {
        highLapCount += 1;
        afSignals.push(`Septal E/e′ ≥11 (${formatMetric(sepEE, 1)})`);
      }
    }
    if (hasTr) {
      assessed += 1;
      if (params.trVelocityMs! >= 2.8) {
        highLapCount += 1;
        afSignals.push(`TR Vmax ≥2.8 m/s (${formatMetric(params.trVelocityMs!, 2)} m/s)`);
      }
    }
    if (hasDt) {
      assessed += 1;
      if (params.mitralDecelTimeMs! <= 160) {
        highLapCount += 1;
        afSignals.push(`Mitral DT ≤160 ms (${Math.round(params.mitralDecelTimeMs!)} ms)`);
      }
    }
    if (hasLars) {
      assessed += 1;
      if (params.larsPercent! <= 18) {
        highLapCount += 1;
        afSignals.push(`LARS ≤18% (${formatMetric(params.larsPercent!, 1)}%)`);
      }
    }

    classification = {
      categoryLabel:
        assessed < 2
          ? 'Atrial Fibrillation Pathway — Insufficient Data / Indeterminate'
          : highLapCount >= 2
            ? 'Atrial Fibrillation Pathway — Supports Elevated LV Filling Pressures'
            : highLapCount === 0
              ? 'Atrial Fibrillation Pathway — Normal Filling Pressure Indices'
              : 'Atrial Fibrillation Pathway — Indeterminate (Discordant Markers)',
      severityTier: assessed < 2 || highLapCount === 1 ? 'indeterminate' : highLapCount >= 2 ? 'moderate' : 'normal',
      summary:
        assessed < 2
          ? 'In atrial fibrillation, E/A is absent and single-beat indices are unreliable. Provide ≥2 multi-beat averaged AF parameters (septal E/e′ ≥11, TR Vmax ≥2.8 m/s, mitral DT ≤160 ms, LARS ≤18%, or IVRT ≤65 ms).'
          : `AF pathway evaluated ${assessed} marker(s); ${highLapCount} positive (${afSignals.join(', ') || 'none'}). Average ≥5–10 beats with matched R–R intervals.`,
      guidelineId: activeGuidelineId,
      guidelineCitation: activeCitation,
      requiresMultiparametricConfirmation: true,
      caveats: ['Do not grade I–III using transmitral E/A in atrial fibrillation; LAVI is frequently enlarged by AF itself.'],
    };
  } else if (
    params.pathway === 'mitral_valve_disease_or_mac' ||
    params.pathway === 'prosthetic_mitral_valve'
  ) {
    classification = {
      categoryLabel: 'Special Mitral Pathway — Standard E/e′ & Grading Algorithm Not Applicable',
      severityTier: 'pathway_required',
      summary:
        params.pathway === 'prosthetic_mitral_valve'
          ? 'Prosthetic mitral valves invalidate annular e′ and standard E/e′ thresholds. Assess IVRT, TR velocity, pulmonary venous flow, and prosthetic haemodynamics.'
          : 'Significant mitral stenosis, severe MR, or heavy mitral annular calcification (MAC) alters transmitral E and annular e′ independently of LV relaxation. Do not apply routine E/e′ cutoffs; integrate IVRT, TR velocity, pulmonary vein S/D reversal, and clinical findings.',
      guidelineId: activeGuidelineId,
      guidelineCitation: activeCitation,
      requiresMultiparametricConfirmation: true,
      caveats: ['Elevated E/e′ in MAC or severe MR does NOT prove elevated LV filling pressure.'],
    };
  } else if (params.pathway === 'constrictive_pericarditis') {
    const annulusReversus =
      hasSep && hasLat && params.septalEPrimeCmS! >= params.lateralEPrimeCmS!;
    classification = {
      categoryLabel: annulusReversus
        ? 'Constrictive Pericarditis Pathway — Annulus Reversus Pattern Noted'
        : 'Constrictive Pericarditis Pathway — Dedicated Respirophasic Evaluation Required',
      severityTier: 'pathway_required',
      summary: annulusReversus
        ? `Septal e′ (${formatMetric(params.septalEPrimeCmS!, 1)} cm/s) ≥ lateral e′ (${formatMetric(params.lateralEPrimeCmS!, 1)} cm/s) is consistent with annulus reversus; standard E/e′ inversely correlates with filling pressure (annulus paradoxus) in constriction.`
        : 'In suspected constrictive pericarditis, routine E/e′ thresholds are invalid (annulus paradoxus). Evaluate septal bounce, respiratory mitral/tricuspid inflow variation, medial e′ preservation, and expiratory hepatic vein diastolic flow reversal.',
      guidelineId: activeGuidelineId,
      guidelineCitation: activeCitation,
      requiresMultiparametricConfirmation: true,
      caveats: ['Never use E/e′ to estimate filling pressure in constrictive pericarditis.'],
    };
  } else if (params.pathway === 'hypertrophic_cardiomyopathy') {
    let hcmPos = 0;
    let hcmAssessed = 0;
    if (avgEE !== null) {
      hcmAssessed += 1;
      if (avgEE > 14) hcmPos += 1;
    }
    if (hasLavi) {
      hcmAssessed += 1;
      if (params.laviMlM2! > 34) hcmPos += 1;
    }
    if (hasTr) {
      hcmAssessed += 1;
      if (params.trVelocityMs! > 2.8) hcmPos += 1;
    }
    if (hasLars) {
      hcmAssessed += 1;
      if (params.larsPercent! <= 18) hcmPos += 1;
    }
    classification = {
      categoryLabel:
        hcmAssessed < 3
          ? 'HCM Diastolic Pathway — Insufficient Data / Indeterminate'
          : hcmPos >= 2
            ? 'HCM Pathway — Suggests Elevated LV Filling Pressures'
            : 'HCM Pathway — Lower Likelihood of Elevated Filling Pressures',
      severityTier: hcmAssessed < 3 ? 'indeterminate' : hcmPos >= 2 ? 'moderate' : 'normal',
      summary: `HCM multiparametric filling pressure assessment: ${hcmPos}/${hcmAssessed} markers positive (E/e′ >14, LAVI >34 mL/m², TR >2.8 m/s, LARS ≤18%). Also integrate pulmonary vein Ar–A duration (>30 ms) and exclude severe SAM-related MR.`,
      guidelineId: activeGuidelineId,
      guidelineCitation: activeCitation,
      requiresMultiparametricConfirmation: true,
      caveats: ['In HCM with moderate-to-severe SAM MR, mitral E velocity and LAVI are confounded by regurgitant flow.'],
    };
  } else {
    // STANDARD SINUS RHYTHM PATHWAY
    const reducedEfOrDisease =
      (hasLvef && params.lvefPercent! < 50) || Boolean(params.knownMyocardialDisease);

    if (params.guidelineVersion === 'ase_2025') {
      // 2025 ASE Update Algorithm (Nagueh et al. JASE July 2025, DOI 10.1016/j.echo.2025.03.011)
      const age = params.patientAgeYears ?? null;
      const ePrimeReduced =
        (hasSep && params.septalEPrimeCmS! < (age !== null && age >= 65 ? 6.0 : 7.0)) ||
        (hasLat && params.lateralEPrimeCmS! < (age !== null && age >= 65 ? 7.5 : 9.0)) ||
        (avgEPrime !== null && avgEPrime <= 6.5);

      const eeElevated = avgEE !== null && avgEE >= 14;
      const trElevated = hasTr && params.trVelocityMs! >= 2.8;
      const larsReduced = hasLars && params.larsPercent! <= 18;
      const laviEnlarged = hasLavi && params.laviMlM2! > 34;

      if (!reducedEfOrDisease) {
        // Preserved LVEF without known myocardial disease: Core triad + supplementary adjudication (LARS, LAVI)
        const coreAssessed =
          (avgEPrime !== null ? 1 : 0) + (avgEE !== null ? 1 : 0) + (hasTr ? 1 : 0);
        const coreAbnormal =
          (ePrimeReduced ? 1 : 0) + (eeElevated ? 1 : 0) + (trElevated ? 1 : 0);

        if (coreAssessed < 2) {
          classification = {
            categoryLabel: 'Indeterminate / Insufficient Data (2025 ASE Preserved LVEF Pathway)',
            severityTier: 'indeterminate',
            summary:
              'Insufficient core parameters to complete the 2025 ASE preserved-LVEF evaluation. Provide annular e′, average E/e′, and TR velocity (plus LARS / LAVI for adjudication).',
            guidelineId: activeGuidelineId,
            guidelineCitation: activeCitation,
            requiresMultiparametricConfirmation: true,
            caveats: ['Never force a diastolic dysfunction grade when required variables are missing.'],
          };
        } else if (coreAbnormal === 0 && !larsReduced) {
          classification = {
            categoryLabel: 'Normal Diastolic Function & Normal Filling Pressures (2025 ASE)',
            severityTier: 'normal',
            summary:
              'Core 2025 ASE parameters (annular e′, average E/e′ <14, TR velocity <2.8 m/s) are normal with no functional strain evidence of elevated LAP.',
            guidelineId: activeGuidelineId,
            guidelineCitation: activeCitation,
            requiresMultiparametricConfirmation: false,
            caveats: ['If exertional dyspnoea persists with suspected HFpEF, consider diastolic stress echocardiography.'],
          };
        } else if (ePrimeReduced && !eeElevated && !trElevated && !larsReduced) {
          classification = {
            categoryLabel:
              eARatio !== null && eARatio <= 0.8
                ? 'Grade I Diastolic Dysfunction — Impaired Relaxation, Normal LAP (2025 ASE)'
                : 'Impaired Relaxation Without Elevated Filling Pressure Markers (2025 ASE)',
            severityTier: 'mild',
            summary:
              'Reduced annular e′ with normal E/e′ (<14), normal TR velocity (<2.8 m/s), and preserved LARS (>18% if measured) indicates impaired relaxation with normal resting LAP.',
            guidelineId: activeGuidelineId,
            guidelineCitation: activeCitation,
            requiresMultiparametricConfirmation: false,
            caveats: ['Correlate with age-adjusted e′ reference ranges and clinical HFpEF probability.'],
          };
        } else {
          // Adjudicate elevated LAP using core + supplementary LARS (≤18%) and LAVI (>34 mL/m²)
          const lapSignals =
            (eeElevated ? 1 : 0) +
            (trElevated ? 1 : 0) +
            (larsReduced ? 1 : 0) +
            (laviEnlarged ? 1 : 0);
          const lapAssessed =
            (avgEE !== null ? 1 : 0) +
            (hasTr ? 1 : 0) +
            (hasLars ? 1 : 0) +
            (hasLavi ? 1 : 0);

          if (lapAssessed >= 2 && lapSignals >= 2) {
            const isGrade3 = eARatio !== null && eARatio >= 2.0;
            classification = {
              categoryLabel: isGrade3
                ? 'Grade III Diastolic Dysfunction — Restrictive Filling, Elevated LAP (2025 ASE)'
                : 'Grade II Diastolic Dysfunction — Elevated LV Filling Pressures (2025 ASE)',
              severityTier: isGrade3 ? 'severe' : 'moderate',
              summary: `${lapSignals}/${lapAssessed} elevated-LAP indicators positive (${[
                eeElevated ? `E/e′ ${formatMetric(avgEE!, 1)} ≥14` : null,
                trElevated ? `TR ${formatMetric(params.trVelocityMs!, 2)} ≥2.8 m/s` : null,
                larsReduced ? `LARS ${formatMetric(params.larsPercent!, 1)}% ≤18%` : null,
                laviEnlarged ? `LAVI ${formatMetric(params.laviMlM2!, 1)} >34 mL/m²` : null,
              ]
                .filter(Boolean)
                .join(', ')}).`,
              guidelineId: activeGuidelineId,
              guidelineCitation: activeCitation,
              requiresMultiparametricConfirmation: true,
              caveats: ['Elevated E/e′ alone is never sufficient; multiparametric concordance required.'],
            };
          } else {
            classification = {
              categoryLabel: 'Indeterminate Filling Pressure — Supplementary Adjudication Needed (2025 ASE)',
              severityTier: 'indeterminate',
              summary:
                'Discordant or incomplete elevated-LAP markers (single isolated abnormality). Add LA reservoir strain (LARS ≤18%), pulmonary venous flow, or diastolic stress echo rather than forcing a grade.',
              guidelineId: activeGuidelineId,
              guidelineCitation: activeCitation,
              requiresMultiparametricConfirmation: true,
              caveats: ['Do not treat an isolated elevated E/e′ or LAVI as definitive proof of elevated LAP.'],
            };
          }
        }
      } else {
        // Reduced LVEF (<50%) or known myocardial disease (2025 ASE)
        if (eARatio === null || eCmS === null) {
          classification = {
            categoryLabel: 'Indeterminate / Insufficient Data (Reduced LVEF Pathway — Missing E/A)',
            severityTier: 'indeterminate',
            summary: 'Transmitral E and A velocities are required to initiate sinus-rhythm filling-pressure grading in reduced LVEF or myocardial disease.',
            guidelineId: activeGuidelineId,
            guidelineCitation: activeCitation,
            requiresMultiparametricConfirmation: true,
            caveats: ['Do not force a diastolic grade when transmitral inflow is missing or fused.'],
          };
        } else if (eARatio <= 0.8 && eCmS <= 50) {
          classification = {
            categoryLabel: 'Grade I Diastolic Dysfunction — Normal Resting LAP (2025 ASE)',
            severityTier: 'mild',
            summary: `E/A ${formatMetric(eARatio, 2)} (≤0.8) and E ${formatMetric(eCmS, 0)} cm/s (≤50 cm/s) indicate impaired relaxation with normal resting LV filling pressure.`,
            guidelineId: activeGuidelineId,
            guidelineCitation: activeCitation,
            requiresMultiparametricConfirmation: false,
            caveats: ['Verify sinus rhythm and absence of mitral inflow fusion.'],
          };
        } else if (eARatio >= 2.0) {
          classification = {
            categoryLabel: 'Grade III Diastolic Dysfunction — Elevated LAP / Restrictive Filling (2025 ASE)',
            severityTier: 'severe',
            summary: `E/A ${formatMetric(eARatio, 2)} (≥2.0) in reduced LVEF/myocardial disease indicates markedly elevated LV filling pressure (Grade III).`,
            guidelineId: activeGuidelineId,
            guidelineCitation: activeCitation,
            requiresMultiparametricConfirmation: true,
            caveats: ['Exclude severe MR or young healthy physiology (if LVEF is actually normal).'],
          };
        } else {
          // Intermediate E/A (0.8 < E/A < 2.0 or E/A <= 0.8 with E > 50 cm/s): multiparametric adjudication
          const criteriaAssessed =
            (avgEE !== null ? 1 : 0) +
            (hasTr ? 1 : 0) +
            (hasLavi ? 1 : 0) +
            (hasLars ? 1 : 0);
          const criteriaPos =
            (eeElevated ? 1 : 0) +
            (trElevated ? 1 : 0) +
            (laviEnlarged ? 1 : 0) +
            (larsReduced ? 1 : 0);

          if (criteriaAssessed < 2) {
            classification = {
              categoryLabel: 'Indeterminate Filling Pressure — Insufficient Supplementary Parameters (2025 ASE)',
              severityTier: 'indeterminate',
              summary: 'Intermediate E/A requires ≥2 supplementary criteria (E/e′ ≥14, TR ≥2.8 m/s, LAVI >34 mL/m², LARS ≤18%) to differentiate Grade I from Grade II.',
              guidelineId: activeGuidelineId,
              guidelineCitation: activeCitation,
              requiresMultiparametricConfirmation: true,
              caveats: ['Do not grade from E/e′ alone.'],
            };
          } else if (criteriaPos >= 2) {
            classification = {
              categoryLabel: 'Grade II Diastolic Dysfunction — Elevated LAP (2025 ASE)',
              severityTier: 'moderate',
              summary: `Intermediate E/A (${formatMetric(eARatio, 2)}) with ${criteriaPos}/${criteriaAssessed} elevated-LAP markers positive indicates Grade II diastolic dysfunction with elevated filling pressure.`,
              guidelineId: activeGuidelineId,
              guidelineCitation: activeCitation,
              requiresMultiparametricConfirmation: true,
              caveats: ['Integrate clinical volume status and pulmonary venous S/D ratio.'],
            };
          } else if (criteriaPos === 0 || (criteriaAssessed >= 3 && criteriaPos === 1)) {
            classification = {
              categoryLabel: 'Grade I Diastolic Dysfunction — Normal Resting LAP (2025 ASE)',
              severityTier: 'mild',
              summary: `Intermediate E/A (${formatMetric(eARatio, 2)}) with majority negative filling-pressure markers (${criteriaPos}/${criteriaAssessed}) indicates Grade I with normal resting LAP.`,
              guidelineId: activeGuidelineId,
              guidelineCitation: activeCitation,
              requiresMultiparametricConfirmation: false,
              caveats: ['Reassess with exercise if exertional dyspnoea persists.'],
            };
          } else {
            classification = {
              categoryLabel: 'Indeterminate LV Filling Pressure (2025 ASE)',
              severityTier: 'indeterminate',
              summary: `Split supplementary findings (${criteriaPos}/${criteriaAssessed} positive). Report indeterminate rather than forcing Grade I vs Grade II.`,
              guidelineId: activeGuidelineId,
              guidelineCitation: activeCitation,
              requiresMultiparametricConfirmation: true,
              caveats: ['Consider LARS, pulmonary venous flow, or invasive haemodynamics if clinically decisive.'],
            };
          }
        }
      }
    } else {
      // HISTORICAL 2016 ASE/EACVI ALGORITHM (Explicitly labelled superseded)
      const sepAbnormal = hasSep && params.septalEPrimeCmS! < 7;
      const latAbnormal = hasLat && params.lateralEPrimeCmS! < 10;
      const ePrimeAbnormal = sepAbnormal || latAbnormal;
      const eeAbnormal = avgEE !== null && avgEE > 14;
      const trAbnormal = hasTr && params.trVelocityMs! > 2.8;
      const laviAbnormal = hasLavi && params.laviMlM2! > 34;

      if (!reducedEfOrDisease) {
        const fourAssessed =
          (hasSep || hasLat ? 1 : 0) +
          (avgEE !== null ? 1 : 0) +
          (hasTr ? 1 : 0) +
          (hasLavi ? 1 : 0);
        const fourPos =
          (ePrimeAbnormal ? 1 : 0) +
          (eeAbnormal ? 1 : 0) +
          (trAbnormal ? 1 : 0) +
          (laviAbnormal ? 1 : 0);

        if (fourAssessed < 3) {
          classification = {
            categoryLabel: 'Indeterminate / Insufficient Data (2016 ASE/EACVI Historical)',
            severityTier: 'indeterminate',
            summary: `Only ${fourAssessed}/4 screening variables available for the historical 2016 ASE/EACVI preserved-LVEF algorithm.`,
            guidelineId: activeGuidelineId,
            guidelineCitation: activeCitation,
            requiresMultiparametricConfirmation: true,
            caveats: ['Historical 2016 algorithm — superseded by 2025 ASE Update.'],
          };
        } else if (fourPos / fourAssessed < 0.5) {
          classification = {
            categoryLabel: 'Normal Diastolic Function (2016 ASE/EACVI Historical)',
            severityTier: 'normal',
            summary: `<50% (${fourPos}/${fourAssessed}) of the 2016 four-variable criteria are positive.`,
            guidelineId: activeGuidelineId,
            guidelineCitation: activeCitation,
            requiresMultiparametricConfirmation: false,
            caveats: ['Historical 2016 algorithm — superseded by 2025 ASE Update.'],
          };
        } else if (fourPos / fourAssessed > 0.5) {
          classification = {
            categoryLabel: 'Diastolic Dysfunction Present — Proceed to Grading (2016 ASE/EACVI Historical)',
            severityTier: 'moderate',
            summary: `>50% (${fourPos}/${fourAssessed}) of the 2016 four-variable criteria are positive; apply Step 2 E/A grading.`,
            guidelineId: activeGuidelineId,
            guidelineCitation: activeCitation,
            requiresMultiparametricConfirmation: true,
            caveats: ['Historical 2016 algorithm — superseded by 2025 ASE Update.'],
          };
        } else {
          classification = {
            categoryLabel: 'Indeterminate Diastolic Function (2016 ASE/EACVI Historical)',
            severityTier: 'indeterminate',
            summary: `Exactly 50% (${fourPos}/${fourAssessed}) of the 2016 screening criteria are positive (Indeterminate).`,
            guidelineId: activeGuidelineId,
            guidelineCitation: activeCitation,
            requiresMultiparametricConfirmation: true,
            caveats: ['The 2025 ASE Update integrates LA reservoir strain (LARS ≤18%) to reduce indeterminate classifications.'],
          };
        }
      } else {
        if (eARatio === null || eCmS === null) {
          classification = {
            categoryLabel: 'Indeterminate — Missing Transmitral E/A (2016 ASE/EACVI Historical)',
            severityTier: 'indeterminate',
            summary: 'Transmitral E and A velocities are required for 2016 Step 2 grading.',
            guidelineId: activeGuidelineId,
            guidelineCitation: activeCitation,
            requiresMultiparametricConfirmation: true,
            caveats: ['Historical 2016 algorithm — superseded by 2025 ASE Update.'],
          };
        } else if (eARatio <= 0.8 && eCmS <= 50) {
          classification = {
            categoryLabel: 'Grade I Diastolic Dysfunction — Normal LAP (2016 ASE/EACVI Historical)',
            severityTier: 'mild',
            summary: `E/A ≤0.8 and E ≤50 cm/s → Grade I with normal LAP.`,
            guidelineId: activeGuidelineId,
            guidelineCitation: activeCitation,
            requiresMultiparametricConfirmation: false,
            caveats: ['Historical 2016 algorithm — superseded by 2025 ASE Update.'],
          };
        } else if (eARatio >= 2.0) {
          classification = {
            categoryLabel: 'Grade III Diastolic Dysfunction — Elevated LAP (2016 ASE/EACVI Historical)',
            severityTier: 'severe',
            summary: `E/A ≥2.0 → Grade III restrictive filling with elevated LAP.`,
            guidelineId: activeGuidelineId,
            guidelineCitation: activeCitation,
            requiresMultiparametricConfirmation: true,
            caveats: ['Historical 2016 algorithm — superseded by 2025 ASE Update.'],
          };
        } else {
          const threeAssessed = (avgEE !== null ? 1 : 0) + (hasTr ? 1 : 0) + (hasLavi ? 1 : 0);
          const threePos = (eeAbnormal ? 1 : 0) + (trAbnormal ? 1 : 0) + (laviAbnormal ? 1 : 0);
          if (threeAssessed === 3 && threePos >= 2) {
            classification = {
              categoryLabel: 'Grade II Diastolic Dysfunction — Elevated LAP (2016 ASE/EACVI Historical)',
              severityTier: 'moderate',
              summary: `${threePos}/3 criteria positive (E/e′ >14, TR >2.8 m/s, LAVI >34 mL/m²) → Grade II.`,
              guidelineId: activeGuidelineId,
              guidelineCitation: activeCitation,
              requiresMultiparametricConfirmation: true,
              caveats: ['Historical 2016 algorithm — superseded by 2025 ASE Update.'],
            };
          } else if (threeAssessed === 3 && threePos <= 1) {
            classification = {
              categoryLabel: 'Grade I Diastolic Dysfunction — Normal LAP (2016 ASE/EACVI Historical)',
              severityTier: 'mild',
              summary: `${threePos}/3 criteria positive → Grade I with normal LAP.`,
              guidelineId: activeGuidelineId,
              guidelineCitation: activeCitation,
              requiresMultiparametricConfirmation: false,
              caveats: ['Historical 2016 algorithm — superseded by 2025 ASE Update.'],
            };
          } else if (threeAssessed === 2 && threePos === 2) {
            classification = {
              categoryLabel: 'Grade II Diastolic Dysfunction — Elevated LAP (2016 ASE/EACVI Historical)',
              severityTier: 'moderate',
              summary: '2/2 available criteria positive → Grade II with elevated LAP.',
              guidelineId: activeGuidelineId,
              guidelineCitation: activeCitation,
              requiresMultiparametricConfirmation: true,
              caveats: ['Historical 2016 algorithm — superseded by 2025 ASE Update.'],
            };
          } else if (threeAssessed === 2 && threePos === 0) {
            classification = {
              categoryLabel: 'Grade I Diastolic Dysfunction — Normal LAP (2016 ASE/EACVI Historical)',
              severityTier: 'mild',
              summary: '0/2 available criteria positive → Grade I with normal LAP.',
              guidelineId: activeGuidelineId,
              guidelineCitation: activeCitation,
              requiresMultiparametricConfirmation: false,
              caveats: ['Historical 2016 algorithm — superseded by 2025 ASE Update.'],
            };
          } else {
            classification = {
              categoryLabel: 'Cannot Determine LAP / Indeterminate (2016 ASE/EACVI Historical)',
              severityTier: 'indeterminate',
              summary: `Incomplete or split criteria (${threePos}/${threeAssessed}) — report indeterminate.`,
              guidelineId: activeGuidelineId,
              guidelineCitation: activeCitation,
              requiresMultiparametricConfirmation: true,
              caveats: ['Historical 2016 algorithm — superseded by 2025 ASE Update.'],
            };
          }
        }
      }
    }
  }

  return {
    calculatorId: 'diastolic_function',
    calculatorName:
      params.guidelineVersion === 'ase_2025'
        ? 'LV Diastolic Function Assessment (2025 ASE Update)'
        : 'LV Diastolic Function Assessment (2016 ASE/EACVI — Historical Comparison)',
    domain: 'diastolic-function',
    clinicalIndication: 'Guideline-versioned non-invasive evaluation of LV relaxation and filling pressures across sinus rhythm and special populations.',
    formulaText: "E/A = E / A;  Average e′ = (Septal e′ + Lateral e′) / 2;  Average E/e′ = E (cm/s) / Average e′ (cm/s)",
    valid: true,
    issues,
    metrics: {
      mitralECmS: eCmS,
      mitralACmS: aCmS,
      eARatio,
      averageEPrimeCmS: avgEPrime,
      averageEEPrimeRatio: avgEE,
      septalEEPrimeRatio: sepEE,
      lateralEEPrimeRatio: latEE,
      guidelineVersionUsed: params.guidelineVersion,
    },
    displayMetrics: [
      ...(eARatio !== null ? [{ key: 'eARatio', label: 'E/A Ratio', valueDisplay: formatMetric(eARatio, 2), unit: 'ratio' }] : []),
      ...(avgEPrime !== null
        ? [
            {
              key: 'averageEPrimeCmS',
              label: "Average e'",
              valueDisplay: formatMetric(avgEPrime, 1),
              unit: 'cm/s',
              referenceRange: '2025 ASE uses age-tiered e′ limits',
            },
          ]
        : []),
      ...(avgEE !== null
        ? [
            {
              key: 'averageEEPrimeRatio',
              label: "Average E/e'",
              valueDisplay: formatMetric(avgEE, 1),
              unit: 'ratio',
              referenceRange: 'Elevated LAP threshold ≥14 (2025 ASE); never diagnostic in isolation',
            },
          ]
        : []),
      ...(hasLars
        ? [
            {
              key: 'larsPercent',
              label: 'LA Reservoir Strain (LARS)',
              valueDisplay: formatMetric(params.larsPercent!, 1),
              unit: '%',
              referenceRange: 'Abnormal ≤18% (2025 ASE)',
            },
          ]
        : []),
    ],
    steps,
    classification,
    assumptions: [
      'Automatic unit conversion aligns E (m/s or cm/s) with e′ (cm/s) before computing E/e′.',
      'Special-population pathways prevent applying standard sinus-rhythm thresholds to AF, MAC, severe MR/MS, prosthetic MV, HCM, or constriction.',
    ],
    limitations: [
      'Elevated E/e′ alone is never definitive proof of elevated LV filling pressure.',
      'When required variables are missing or discordant, indeterminate status is reported rather than forcing a grade.',
    ],
    guidelineReferences: guidelines,
  };
}

// ============================================================================
// 9. WALL MOTION SCORE INDEX (WMSI) & 17-SEGMENT MODEL (Section 17)
// ============================================================================

export const ASE_17_LV_SEGMENTS: readonly LvSegmentDefinition[] = [
  { segmentNumber: 1, name: 'Basal anterior', level: 'Basal', typicalCoronaryTerritory: 'LAD' },
  { segmentNumber: 2, name: 'Basal anteroseptal', level: 'Basal', typicalCoronaryTerritory: 'LAD' },
  { segmentNumber: 3, name: 'Basal inferoseptal', level: 'Basal', typicalCoronaryTerritory: 'RCA' },
  { segmentNumber: 4, name: 'Basal inferior', level: 'Basal', typicalCoronaryTerritory: 'RCA' },
  { segmentNumber: 5, name: 'Basal inferolateral', level: 'Basal', typicalCoronaryTerritory: 'LCx' },
  { segmentNumber: 6, name: 'Basal anterolateral', level: 'Basal', typicalCoronaryTerritory: 'LCx' },
  { segmentNumber: 7, name: 'Mid anterior', level: 'Mid', typicalCoronaryTerritory: 'LAD' },
  { segmentNumber: 8, name: 'Mid anteroseptal', level: 'Mid', typicalCoronaryTerritory: 'LAD' },
  { segmentNumber: 9, name: 'Mid inferoseptal', level: 'Mid', typicalCoronaryTerritory: 'RCA' },
  { segmentNumber: 10, name: 'Mid inferior', level: 'Mid', typicalCoronaryTerritory: 'RCA' },
  { segmentNumber: 11, name: 'Mid inferolateral', level: 'Mid', typicalCoronaryTerritory: 'LCx' },
  { segmentNumber: 12, name: 'Mid anterolateral', level: 'Mid', typicalCoronaryTerritory: 'LCx' },
  { segmentNumber: 13, name: 'Apical anterior', level: 'Apical', typicalCoronaryTerritory: 'LAD' },
  { segmentNumber: 14, name: 'Apical septal', level: 'Apical', typicalCoronaryTerritory: 'LAD' },
  { segmentNumber: 15, name: 'Apical inferior', level: 'Apical', typicalCoronaryTerritory: 'RCA' },
  { segmentNumber: 16, name: 'Apical lateral', level: 'Apical', typicalCoronaryTerritory: 'LCx' },
  { segmentNumber: 17, name: 'Apex (apical cap)', level: 'Apex', typicalCoronaryTerritory: 'LAD' },
];

export function calculateWallMotionScoreIndex(params: {
  model: '16_segment' | '17_segment';
  scores: Record<number, LvSegmentWallMotionScore>;
}): EchoCalculationResult<{
  modelTotalSegments: number;
  assessedSegmentsCount: number;
  unassessableSegmentsCount: number;
  scoreSum: number;
  wmsi: number;
  abnormalSegmentsCount: number;
}> {
  const issues: EchoCalculationValidationIssue[] = [];
  const totalSegments = params.model === '16_segment' ? 16 : 17;

  let assessed = 0;
  let unassessable = 0;
  let scoreSum = 0;
  let abnormalCount = 0;

  for (let seg = 1; seg <= totalSegments; seg++) {
    const val = params.scores[seg];
    if (val === undefined || val === 'not_assessable') {
      unassessable += 1;
    } else if (val === 1 || val === 2 || val === 3 || val === 4) {
      assessed += 1;
      scoreSum += val;
      if (val > 1) abnormalCount += 1;
    } else {
      issues.push({
        code: `INVALID_SEGMENT_SCORE_${seg}`,
        severity: 'impossible_input',
        message: `Segment ${seg} contains an invalid wall motion score.`,
      });
    }
  }

  if (assessed === 0) {
    issues.push({
      code: 'NO_ASSESSABLE_SEGMENTS',
      severity: 'missing_required',
      message: 'At least one segment must be scored (1–4) to compute Wall Motion Score Index (denominator cannot be zero).',
    });
  } else if (unassessable >= 3) {
    issues.push({
      code: 'HIGH_UNASSESSABLE_SEGMENT_COUNT',
      severity: 'clinical_unusual_warning',
      message: `${unassessable}/${totalSegments} segments marked not assessable. Consider ultrasound enhancing agent (contrast) to improve endocardial visualisation.`,
    });
  }

  const guidelines = [
    buildVerifiedGuidelineNote('ase-eacvi-2015-chamber-quantification', '16-/17-Segment LV Wall Motion Model'),
    buildVerifiedGuidelineNote('ase-2020-stress-echo', 'WMSI Scoring & Stress Echo Interpretation'),
  ];

  if (hasBlockingValidationErrors(issues)) {
    return {
      calculatorId: 'wmsi',
      calculatorName: 'Wall Motion Score Index (WMSI)',
      domain: 'advanced-strain',
      clinicalIndication: 'Semi-quantitative regional LV systolic wall thickening and motion scoring across the ASE/EACVI 16- or 17-segment model.',
      formulaText: 'WMSI = Σ(Valid Segment Scores) / Number of Assessed Segments',
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: ['Score 1 = Normal/Hyperkinetic, 2 = Hypokinetic, 3 = Akinetic, 4 = Dyskinetic; unassessable segments excluded from denominator.'],
      limitations: ['Suboptimal acoustic windows reduce reproducibility; evaluate wall thickening as well as endocardial excursion.'],
      guidelineReferences: guidelines,
    };
  }

  const wmsi = scoreSum / assessed;

  return {
    calculatorId: 'wmsi',
    calculatorName: 'Wall Motion Score Index (WMSI)',
    domain: 'advanced-strain',
    clinicalIndication: 'Semi-quantitative regional LV systolic wall thickening and motion scoring across the ASE/EACVI 16- or 17-segment model.',
    formulaText: 'WMSI = Σ(Valid Segment Scores) / Number of Assessed Segments',
    valid: true,
    issues,
    metrics: {
      modelTotalSegments: totalSegments,
      assessedSegmentsCount: assessed,
      unassessableSegmentsCount: unassessable,
      scoreSum,
      wmsi,
      abnormalSegmentsCount: abnormalCount,
    },
    displayMetrics: [
      {
        key: 'wmsi',
        label: 'Wall Motion Score Index (WMSI)',
        valueDisplay: formatMetric(wmsi, 2),
        unit: 'index',
        referenceRange: 'Normal = 1.00 (higher values indicate greater regional dysfunction)',
      },
      {
        key: 'assessedSegmentsCount',
        label: 'Assessed Segments',
        valueDisplay: `${assessed} / ${totalSegments}`,
        unit: 'segments',
      },
      {
        key: 'abnormalSegmentsCount',
        label: 'Abnormal Segments (Score ≥2)',
        valueDisplay: String(abnormalCount),
        unit: 'segments',
      },
    ],
    steps: [
      {
        label: 'Sum of Valid Segment Scores',
        expression: `Sum across ${assessed} assessed segment(s) (${unassessable} unassessable excluded)`,
        valueDisplay: String(scoreSum),
        rawValue: scoreSum,
      },
      {
        label: 'Wall Motion Score Index',
        expression: `${scoreSum} / ${assessed}`,
        valueDisplay: formatMetric(wmsi, 2),
        rawValue: wmsi,
      },
    ],
    classification: {
      categoryLabel:
        wmsi === 1
          ? 'Normal Regional Wall Motion (WMSI = 1.00)'
          : wmsi <= 1.5
            ? 'Mildly Impaired Regional Wall Motion (WMSI 1.01–1.50)'
            : wmsi <= 2.0
              ? 'Moderately Impaired Regional Wall Motion (WMSI 1.51–2.00)'
              : 'Severely Impaired Regional Wall Motion (WMSI >2.00)',
      severityTier: wmsi === 1 ? 'normal' : wmsi <= 1.5 ? 'mild' : wmsi <= 2.0 ? 'moderate' : 'severe',
      summary: `WMSI ${formatMetric(wmsi, 2)} across ${assessed}/${totalSegments} assessed segments (${abnormalCount} abnormal).`,
      guidelineId: 'ase-eacvi-2015-chamber-quantification',
      guidelineCitation: 'Lang et al. ASE/EACVI 2015 (DOI: 10.1016/j.echo.2014.10.003)',
      requiresMultiparametricConfirmation: abnormalCount > 0,
      caveats: ['WMSI >1.7 correlates with significant myocardial infarct extent; verify coronary territory distribution.'],
    },
    assumptions: ['Unassessable segments are strictly excluded from the denominator and explicitly reported.'],
    limitations: ['Subjective visual grading; septal motion abnormalities in LBBB/RV pacing/post-sternotomy may mimic ischaemia.'],
    guidelineReferences: guidelines,
  };
}

// ============================================================================
// 10. GLOBAL LONGITUDINAL STRAIN (GLS) & LENGTH-BASED STRAIN (Section 17)
// ============================================================================

export function calculateLongitudinalStrainAndGls(params: {
  manualGlsPercent?: number | null;
  segmentalStrainPercent?: Record<number, number | null>;
  endDiastolicLengthMm?: number | null;
  endSystolicLengthMm?: number | null;
  baselineGlsPercent?: number | null; // optional cardio-oncology relative drop check
}): EchoCalculationResult<{
  reportedGlsSignedPercent: number;
  reportedGlsAbsolutePercent: number;
  lengthDerivedStrainSignedPercent: number | null;
  segmentalMeanSignedPercent: number | null;
  assessedStrainSegments: number;
  relativeDropFromBaselinePercent: number | null;
}> {
  const issues: EchoCalculationValidationIssue[] = [];

  // Optional length-based Lagrangian longitudinal strain: ε = (Ls - Ld) / Ld × 100
  const hasLd = validateOptionalPositive(params.endDiastolicLengthMm, 'endDiastolicLengthMm', 'End-Diastolic Length (Ld)', issues);
  const hasLs = validateOptionalPositive(params.endSystolicLengthMm, 'endSystolicLengthMm', 'End-Systolic Length (Ls)', issues);
  const lengthStrain = hasLd && hasLs ? ((params.endSystolicLengthMm! - params.endDiastolicLengthMm!) / params.endDiastolicLengthMm!) * 100 : null;

  // Optional segmental mean
  let segSum = 0;
  let segCount = 0;
  if (params.segmentalStrainPercent) {
    for (const v of Object.values(params.segmentalStrainPercent)) {
      if (typeof v === 'number' && Number.isFinite(v)) {
        segSum += v;
        segCount += 1;
      }
    }
  }
  const segMean = segCount > 0 ? segSum / segCount : null;

  const hasManualGls =
    params.manualGlsPercent !== undefined &&
    params.manualGlsPercent !== null &&
    Number.isFinite(params.manualGlsPercent);

  if (hasManualGls && params.manualGlsPercent! > 0) {
    issues.push({
      code: 'POSITIVE_GLS_SIGN_NOTICE',
      field: 'manualGlsPercent',
      severity: 'clinical_unusual_warning',
      message: `Entered GLS (${params.manualGlsPercent}%) is positive. Longitudinal shortening is conventionally negative (e.g. −20%); verify whether you entered an absolute magnitude |GLS| or genuine systolic lengthening.`,
    });
  }

  const chosenSignedGls = hasManualGls
    ? params.manualGlsPercent!
    : segMean !== null
      ? segMean
      : lengthStrain;

  if (chosenSignedGls === null) {
    issues.push({
      code: 'MISSING_GLS_INPUT',
      severity: 'missing_required',
      message: 'Provide manual vendor-reported GLS (%), segmental strain values, or validated end-diastolic/end-systolic lengths.',
    });
  }

  const guidelines = [
    buildVerifiedGuidelineNote('eacvi-ase-2015-strain-standardization', 'Lagrangian Strain Sign Convention & Standardization'),
    buildVerifiedGuidelineNote('esc-2022-cardio-oncology', 'GLS Relative Drop >15% CTRCD Surveillance'),
  ];

  if (hasBlockingValidationErrors(issues) || chosenSignedGls === null) {
    return {
      calculatorId: 'gls_strain',
      calculatorName: 'Global Longitudinal Strain (GLS) & Longitudinal Deformation',
      domain: 'advanced-strain',
      clinicalIndication: 'Standardised reporting of vendor-derived GLS, segmental bull’s-eye deformation, and Lagrangian length-based longitudinal strain.',
      formulaText: 'Lagrangian Longitudinal Strain (%) = [(L_systole − L_diastole) / L_diastole] × 100',
      valid: false,
      issues,
      metrics: null,
      displayMetrics: [],
      steps: [],
      classification: null,
      assumptions: ['Automated speckle-tracking from cine videos is NOT performed by this application; values must come from a validated clinical workstation or calibrated lengths.'],
      limitations: [
        'Vendor software differences, afterload (blood pressure), frame rate, and acoustic image quality significantly impact GLS.',
        'Do not derive diagnostic GLS automatically from ordinary compressed cine loops.',
      ],
      guidelineReferences: guidelines,
    };
  }

  const absGls = Math.abs(chosenSignedGls);
  let relativeDrop: number | null = null;
  if (
    params.baselineGlsPercent !== undefined &&
    params.baselineGlsPercent !== null &&
    Number.isFinite(params.baselineGlsPercent) &&
    Math.abs(params.baselineGlsPercent) > 0
  ) {
    const baseAbs = Math.abs(params.baselineGlsPercent);
    relativeDrop = ((baseAbs - absGls) / baseAbs) * 100;
  }

  const steps: EchoCalculationStep[] = [];
  if (lengthStrain !== null) {
    steps.push({
      label: 'Lagrangian Longitudinal Strain from Validated Lengths',
      expression: `[(${params.endSystolicLengthMm} − ${params.endDiastolicLengthMm}) / ${params.endDiastolicLengthMm}] × 100`,
      valueDisplay: `${formatMetric(lengthStrain, 1)} % (|${formatMetric(Math.abs(lengthStrain), 1)}%|)`,
      rawValue: lengthStrain,
      unit: '%',
    });
  }
  if (segMean !== null) {
    steps.push({
      label: `Mean Segmental Strain (${segCount} segments)`,
      expression: `${formatMetric(segSum, 1)} / ${segCount}`,
      valueDisplay: `${formatMetric(segMean, 1)} % (|${formatMetric(Math.abs(segMean), 1)}%|)`,
      rawValue: segMean,
      unit: '%',
    });
  }
  if (relativeDrop !== null) {
    steps.push({
      label: 'Relative GLS Change vs Baseline (Cardio-Oncology)',
      expression: `[(|${formatMetric(Math.abs(params.baselineGlsPercent!), 1)}%| − |${formatMetric(absGls, 1)}%|) / |${formatMetric(Math.abs(params.baselineGlsPercent!), 1)}%|] × 100`,
      valueDisplay: `${formatMetric(relativeDrop, 1)} % relative reduction`,
      rawValue: relativeDrop,
      unit: '%',
    });
  }

  const isImpaired = chosenSignedGls > -16; // less negative than -16%
  const isBorderline = chosenSignedGls <= -16 && chosenSignedGls > -18;

  return {
    calculatorId: 'gls_strain',
    calculatorName: 'Global Longitudinal Strain (GLS) & Longitudinal Deformation',
    domain: 'advanced-strain',
    clinicalIndication: 'Standardised reporting of vendor-derived GLS, segmental bull’s-eye deformation, and Lagrangian length-based longitudinal strain.',
    formulaText: 'ε_L (%) = [(L_ES − L_ED) / L_ED] × 100  (Negative = shortening; |GLS| = absolute magnitude)',
    valid: true,
    issues,
    metrics: {
      reportedGlsSignedPercent: chosenSignedGls,
      reportedGlsAbsolutePercent: absGls,
      lengthDerivedStrainSignedPercent: lengthStrain,
      segmentalMeanSignedPercent: segMean,
      assessedStrainSegments: segCount,
      relativeDropFromBaselinePercent: relativeDrop,
    },
    displayMetrics: [
      {
        key: 'reportedGlsSignedPercent',
        label: 'Signed GLS (Shortening Convention)',
        valueDisplay: `${formatMetric(chosenSignedGls, 1)}`,
        unit: '%',
        referenceRange: 'Typical adult normal approx. −18% to −22% (vendor-dependent)',
      },
      {
        key: 'reportedGlsAbsolutePercent',
        label: 'Absolute Magnitude |GLS|',
        valueDisplay: formatMetric(absGls, 1),
        unit: '%',
      },
      ...(relativeDrop !== null
        ? [
            {
              key: 'relativeDropFromBaselinePercent',
              label: 'Relative GLS Reduction vs Baseline',
              valueDisplay: formatMetric(relativeDrop, 1),
              unit: '%',
              referenceRange: '>15% relative reduction flags potential CTRCD (2022 ESC Cardio-Oncology)',
            },
          ]
        : []),
    ],
    steps,
    classification: {
      categoryLabel: isImpaired
        ? 'Reduced Longitudinal Deformation (Less Negative Than −16%)'
        : isBorderline
          ? 'Borderline GLS (−16% to −18% — Vendor-Dependent Zone)'
          : 'Preserved Longitudinal Deformation (≤ −18%)',
      severityTier: isImpaired ? 'moderate' : isBorderline ? 'borderline' : 'normal',
      summary: `Signed GLS ${formatMetric(chosenSignedGls, 1)}% (absolute magnitude |${formatMetric(absGls, 1)}%|).${relativeDrop !== null && relativeDrop > 15 ? ` Relative drop ${formatMetric(relativeDrop, 1)}% exceeds the 15% ESC Cardio-Oncology CTRCD threshold.` : ''} Always interpret against vendor-specific reference ranges and concurrent systolic blood pressure.`,
      guidelineId: 'eacvi-ase-2015-strain-standardization',
      guidelineCitation: 'Voigt et al. EACVI/ASE Strain Task Force 2015 (DOI: 10.1093/ehjci/jeu184)',
      requiresMultiparametricConfirmation: true,
      caveats: [
        'This tool does NOT perform speckle-tracking on cine loops; values are manually entered or computed from validated length calipers.',
        'Always specify both signed value (negative = shortening) and absolute magnitude to avoid ambiguity.',
      ],
    },
    assumptions: ['Consistent vendor software and tracking layer (e.g. endocardial vs full-wall) across serial assessments.'],
    limitations: [
      'Afterload (hypertension), arrhythmias, tachycardia, foreshortening, and poor acoustic windows alter GLS.',
      'No automated speckle-tracking algorithm is implemented in Phase 4C.',
    ],
    guidelineReferences: guidelines,
  };
}
