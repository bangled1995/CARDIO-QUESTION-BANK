/**
 * Phase 5A: Deterministic Coronary Angiography, QCA, Coronary Physiology (FFR/iFR/CFR/IMR) & IVUS/OCT Calculation Engine
 * - Pure, zero-LLM deterministic calculations with strict physiological bounds & invalid-input guards
 * - Explicitly refuses to approximate true iFR from arbitrary whole-cycle resting Pd/Pa
 * - Constructed educational numerical scenarios only — NEVER claims validated clinical QCA on uncalibrated video pixels
 */

export function roundAngioMetric(val: number, decimals = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round(val * factor) / factor;
}

export type AngioUnitConversionMode =
  | 'cm_to_mm'
  | 'mm_to_cm'
  | 'cm2_to_mm2'
  | 'mm2_to_cm2'
  | 's_to_ms'
  | 'ms_to_s';

export function convertAngioUnit(value: number, mode: AngioUnitConversionMode): number {
  if (!Number.isFinite(value)) {
    throw new Error('Unit conversion input must be a finite number.');
  }
  switch (mode) {
    case 'cm_to_mm':
      return value * 10;
    case 'mm_to_cm':
      return value / 10;
    case 'cm2_to_mm2':
      return value * 100;
    case 'mm2_to_cm2':
      return value / 100;
    case 's_to_ms':
      return value * 1000;
    case 'ms_to_s':
      return value / 1000;
  }
}

/** Circular lumen cross-sectional area: Area = π × (diameter / 2)² */
export function calculateCircularLumenArea(diameterMm: number): number {
  if (!Number.isFinite(diameterMm) || diameterMm <= 0 || diameterMm > 20) {
    throw new Error('Vessel diameter must be a finite number between 0.01 mm and 20.0 mm.');
  }
  const radius = diameterMm / 2;
  return Math.PI * radius * radius;
}

/**
 * QCA Diameter Stenosis (%) & Circular Area Stenosis (%)
 * %DS = [1 - (MLD / RVD)] × 100
 * %AS_circular = [1 - (MLD / RVD)²] × 100
 */
export function calculateQcaDiameterAndAreaStenosis(params: {
  rvdMm: number;
  mldMm: number;
}): {
  diameterStenosisPct: number;
  circularAreaStenosisPct: number;
  referenceLumenAreaMm2: number;
  minimumLumenAreaMm2: number;
  classification: string;
} {
  const { rvdMm, mldMm } = params;
  if (!Number.isFinite(rvdMm) || !Number.isFinite(mldMm)) {
    throw new Error('Reference vessel diameter (RVD) and minimum lumen diameter (MLD) must be finite numbers.');
  }
  if (rvdMm <= 0 || rvdMm > 15) {
    throw new Error('Reference vessel diameter (RVD) must be > 0 mm and <= 15 mm.');
  }
  if (mldMm < 0 || mldMm > rvdMm) {
    throw new Error('Minimum lumen diameter (MLD) must be >= 0 mm and cannot exceed RVD.');
  }

  const ratio = mldMm / rvdMm;
  const diameterStenosisPct = roundAngioMetric((1 - ratio) * 100, 1);
  const circularAreaStenosisPct = roundAngioMetric((1 - ratio * ratio) * 100, 1);
  const referenceLumenAreaMm2 = roundAngioMetric(calculateCircularLumenArea(rvdMm), 2);
  const minimumLumenAreaMm2 =
    mldMm === 0 ? 0 : roundAngioMetric(calculateCircularLumenArea(mldMm), 2);

  let classification = '';
  if (diameterStenosisPct < 50) {
    classification = 'Non-obstructive (<50% DS) — consider INOCA/ANOCA or intravascular imaging if symptomatic.';
  } else if (diameterStenosisPct < 70) {
    classification =
      'Intermediate stenosis (50–69% DS) — physiological testing (FFR/iFR) is recommended before PCI unless high-risk LMCA or acute culprit.';
  } else if (diameterStenosisPct < 90) {
    classification =
      'Severe angiographic stenosis (70–89% DS) — integrate symptoms, territory, and physiology when equivocal.';
  } else {
    classification = 'Critical / subtotal stenosis (>=90% DS).';
  }

  return {
    diameterStenosisPct,
    circularAreaStenosisPct,
    referenceLumenAreaMm2,
    minimumLumenAreaMm2,
    classification,
  };
}

/** Direct Cross-Sectional Area Stenosis (%) = [1 - (MLA / Reference Area)] × 100 */
export function calculateDirectAreaStenosis(params: {
  referenceAreaMm2: number;
  mlaMm2: number;
}): {
  areaStenosisPct: number;
  equivalentCircularDiameterStenosisPct: number;
  note: string;
} {
  const { referenceAreaMm2, mlaMm2 } = params;
  if (
    !Number.isFinite(referenceAreaMm2) ||
    !Number.isFinite(mlaMm2) ||
    referenceAreaMm2 <= 0 ||
    mlaMm2 < 0 ||
    mlaMm2 > referenceAreaMm2
  ) {
    throw new Error('Provide finite Reference Lumen Area > 0 mm² and 0 <= MLA <= Reference Area.');
  }
  const areaStenosisPct = roundAngioMetric((1 - mlaMm2 / referenceAreaMm2) * 100, 1);
  const equivalentCircularDiameterStenosisPct = roundAngioMetric(
    (1 - Math.sqrt(mlaMm2 / referenceAreaMm2)) * 100,
    1
  );
  return {
    areaStenosisPct,
    equivalentCircularDiameterStenosisPct,
    note: 'Direct cross-sectional planimetry (IVUS/OCT) overcomes circular lumen assumptions in eccentric or slit-like plaques. Interpret alongside vessel calibre and myocardial territory.',
  };
}

/** Fractional Flow Reserve: FFR = Pd / Pa during maximal hyperaemia */
export function calculateFfr(params: {
  paMmHg: number;
  pdMmHg: number;
}): {
  ffr: number;
  ischaemic: boolean;
  clinicalCategory: string;
  guidelineGuidance: string;
} {
  const { paMmHg, pdMmHg } = params;
  if (!Number.isFinite(paMmHg) || !Number.isFinite(pdMmHg)) {
    throw new Error('Aortic pressure (Pa) and distal pressure (Pd) must be finite numbers.');
  }
  if (paMmHg < 30 || paMmHg > 260 || pdMmHg <= 0 || pdMmHg > paMmHg * 1.05) {
    throw new Error('Ensure physiological pressures (Pa 30–260 mmHg, Pd > 0 mmHg, and verify no pressure drift if Pd > Pa).');
  }

  const ffr = roundAngioMetric(pdMmHg / paMmHg, 3);
  const ischaemic = ffr <= 0.8;
  let clinicalCategory = '';
  let guidelineGuidance = '';

  if (ffr <= 0.75) {
    clinicalCategory = 'Haemodynamically Significant Ischaemia (FFR <= 0.75)';
    guidelineGuidance =
      'Clearly ischaemic across both DEFER (<=0.75) and FAME/FAME 2 (<=0.80) thresholds. Integrate symptoms, myocardial territory, pullback pattern (focal vs diffuse), and Heart Team guidance.';
  } else if (ffr <= 0.8) {
    clinicalCategory = 'Functionally Significant (FFR 0.76–0.80)';
    guidelineGuidance =
      'Meets contemporary FAME/FAME 2 and ESC/ACC-AHA <=0.80 threshold. Confirm absence of pressure-wire drift and integrate symptoms and anatomical suitability before PCI.';
  } else {
    clinicalCategory = 'Functionally Non-Significant (FFR > 0.80)';
    guidelineGuidance =
      'Generally supports deferral of revascularisation with optimal medical therapy, provided maximal hyperaemia was achieved and confounders (acute STEMI culprit, severe CMD, drift) are excluded.';
  }

  return { ffr, ischaemic, clinicalCategory, guidelineGuidance };
}

/**
 * Validated Instantaneous Wave-Free Ratio (iFR) Interpreter
 * Refuses to approximate iFR from arbitrary mean resting Pd/Pa.
 */
export function interpretValidatedIfr(params: {
  validatedConsoleIfr: number;
}): {
  ifr: number;
  ischaemic: boolean;
  clinicalCategory: string;
  guidelineGuidance: string;
} {
  const { validatedConsoleIfr } = params;
  if (!Number.isFinite(validatedConsoleIfr) || validatedConsoleIfr < 0.2 || validatedConsoleIfr > 1.05) {
    throw new Error('Enter a validated console-measured iFR value between 0.20 and 1.05.');
  }
  const ifr = roundAngioMetric(validatedConsoleIfr, 2);
  const ischaemic = ifr <= 0.89;
  return {
    ifr,
    ischaemic,
    clinicalCategory: ischaemic
      ? 'Functionally Significant Resting Wave-Free Gradient (iFR <= 0.89)'
      : 'Functionally Non-Significant (iFR > 0.89)',
    guidelineGuidance: ischaemic
      ? 'Meets DEFINE-FLAIR and iFR-SWEDEHEART <=0.89 ischaemic threshold. Review resting pullback for focal step-up vs diffuse pressure loss and integrate symptoms and anatomy.'
      : 'Supports safe deferral with optimal medical therapy (DEFINE-FLAIR / iFR-SWEDEHEART). Note ~15–20% discordance with hyperaemic FFR in borderline lesions.',
  };
}

/** Coronary Flow Reserve (CFR): Thermodilution (Tmn_rest / Tmn_hyper) OR Doppler Flow Velocity (Flow_hyper / Flow_rest) */
export function calculateCfr(params: {
  method: 'thermodilution' | 'flow_velocity';
  tmnRestSec?: number;
  tmnHyperSec?: number;
  hyperaemicFlow?: number;
  restingFlow?: number;
}): {
  cfr: number;
  impaired: boolean;
  interpretation: string;
  formulaUsed: string;
} {
  let cfr: number;
  let formulaUsed: string;

  if (params.method === 'thermodilution') {
    const tRest = params.tmnRestSec ?? NaN;
    const tHyper = params.tmnHyperSec ?? NaN;
    if (!Number.isFinite(tRest) || !Number.isFinite(tHyper) || tRest <= 0 || tHyper <= 0 || tRest > 10 || tHyper > 10) {
      throw new Error('Resting and hyperaemic mean transit times (Tmn) must be finite positive numbers (0.01–10.0 s).');
    }
    cfr = roundAngioMetric(tRest / tHyper, 2);
    formulaUsed = `Thermodilution CFR = Tmn_rest (${tRest} s) / Tmn_hyper (${tHyper} s)`;
  } else {
    const qHyper = params.hyperaemicFlow ?? NaN;
    const qRest = params.restingFlow ?? NaN;
    if (!Number.isFinite(qHyper) || !Number.isFinite(qRest) || qHyper <= 0 || qRest <= 0) {
      throw new Error('Hyperaemic and resting coronary flow velocities must be finite positive numbers.');
    }
    cfr = roundAngioMetric(qHyper / qRest, 2);
    formulaUsed = `Doppler Velocity CFR = Flow_hyper (${qHyper}) / Flow_rest (${qRest})`;
  }

  const impaired = cfr < 2.0;
  const interpretation = impaired
    ? 'Impaired vasodilator reserve (CFR < 2.0) — in non-obstructive CAD (FFR > 0.80), indicates coronary microvascular dysfunction (correlate with IMR).'
    : cfr < 2.5
    ? 'Borderline coronary flow reserve (CFR 2.0–2.49) — correlate with IMR and clinical symptoms.'
    : 'Preserved coronary vasodilator reserve (CFR >= 2.5).';

  return { cfr, impaired, interpretation, formulaUsed };
}

/** Index of Microcirculatory Resistance (IMR) — Standard & Yong's Correction for Epicardial Stenosis */
export function calculateImr(params: {
  pdHyperMmHg: number;
  tmnHyperSec: number;
  paHyperMmHg?: number;
  useYongCorrection?: boolean;
}): {
  imr: number;
  elevated: boolean;
  interpretation: string;
  formulaUsed: string;
} {
  const { pdHyperMmHg, tmnHyperSec, paHyperMmHg, useYongCorrection = false } = params;
  if (
    !Number.isFinite(pdHyperMmHg) ||
    !Number.isFinite(tmnHyperSec) ||
    pdHyperMmHg <= 0 ||
    pdHyperMmHg > 260 ||
    tmnHyperSec <= 0 ||
    tmnHyperSec > 10
  ) {
    throw new Error('Provide finite hyperaemic Pd (1–260 mmHg) and Tmn_hyper (0.01–10.0 s).');
  }

  let imr: number;
  let formulaUsed: string;

  if (useYongCorrection) {
    if (!paHyperMmHg || !Number.isFinite(paHyperMmHg) || paHyperMmHg < pdHyperMmHg || paHyperMmHg > 260) {
      throw new Error("Yong's IMR correction requires a valid hyperaemic Pa >= Pd.");
    }
    const yongFactor = 1.35 * (pdHyperMmHg / paHyperMmHg) - 0.32;
    if (yongFactor <= 0) {
      throw new Error("Yong's correction factor became non-positive; verify Pd/Pa inputs.");
    }
    imr = roundAngioMetric(paHyperMmHg * tmnHyperSec * yongFactor, 2);
    formulaUsed = `Yong's IMR_corr = Pa (${paHyperMmHg}) × Tmn_hyper (${tmnHyperSec}) × [1.35 × (Pd/Pa) - 0.32]`;
  } else {
    imr = roundAngioMetric(pdHyperMmHg * tmnHyperSec, 2);
    formulaUsed = `Standard IMR = Pd_hyper (${pdHyperMmHg} mmHg) × Tmn_hyper (${tmnHyperSec} s)`;
  }

  const elevated = imr >= 25;
  const interpretation = elevated
    ? 'Elevated microcirculatory resistance (IMR >= 25 U) — supports structural coronary microvascular dysfunction (CMD).'
    : 'Normal hyperaemic microcirculatory resistance (IMR < 25 U). If CFR < 2.0, consider functional CMD with high resting flow.';

  return { imr, elevated, interpretation, formulaUsed };
}

/** IVUS Plaque + Media Area and Plaque Burden (%) */
export function calculateIvusPlaqueBurden(params: {
  eemAreaMm2: number;
  lumenAreaMm2: number;
}): {
  plaquePlusMediaAreaMm2: number;
  plaqueBurdenPct: number;
  landingZoneAssessment: string;
} {
  const { eemAreaMm2, lumenAreaMm2 } = params;
  if (
    !Number.isFinite(eemAreaMm2) ||
    !Number.isFinite(lumenAreaMm2) ||
    eemAreaMm2 <= 0 ||
    lumenAreaMm2 <= 0 ||
    lumenAreaMm2 > eemAreaMm2 ||
    eemAreaMm2 > 80
  ) {
    throw new Error('Provide finite EEM area (0.5–80 mm²) and 0 < Lumen Area <= EEM Area.');
  }
  const plaquePlusMediaAreaMm2 = roundAngioMetric(eemAreaMm2 - lumenAreaMm2, 2);
  const plaqueBurdenPct = roundAngioMetric((plaquePlusMediaAreaMm2 / eemAreaMm2) * 100, 1);
  const landingZoneAssessment =
    plaqueBurdenPct > 50
      ? 'Plaque burden >50% — unfavourable stent landing zone (increased risk of edge restenosis and geographic miss per EAPCI consensus).'
      : 'Plaque burden <=50% — acceptable reference landing zone per EAPCI intracoronary imaging criteria.';
  return { plaquePlusMediaAreaMm2, plaqueBurdenPct, landingZoneAssessment };
}

/** IVUS / OCT Relative Stent Expansion (%) */
export function calculateStentExpansion(params: {
  msaMm2: number;
  referenceLumenAreaMm2: number;
}): {
  expansionPct: number;
  meetsEapciOptimalTarget: boolean;
  assessment: string;
} {
  const { msaMm2, referenceLumenAreaMm2 } = params;
  if (
    !Number.isFinite(msaMm2) ||
    !Number.isFinite(referenceLumenAreaMm2) ||
    msaMm2 <= 0 ||
    referenceLumenAreaMm2 <= 0 ||
    msaMm2 > 40 ||
    referenceLumenAreaMm2 > 50
  ) {
    throw new Error('Provide finite positive Minimum Stent Area (<=40 mm²) and Reference Lumen Area (<=50 mm²).');
  }
  const expansionPct = roundAngioMetric((msaMm2 / referenceLumenAreaMm2) * 100, 1);
  const meetsEapciOptimalTarget = expansionPct >= 80;
  const assessment = meetsEapciOptimalTarget
    ? 'Meets EAPCI >80% relative stent expansion benchmark (also verify vessel-specific absolute MSA, apposition, and absence of major edge dissection).'
    : 'Under-expanded stent (<80% relative expansion) — strongest predictor of stent thrombosis and ISR; consider high-pressure non-compliant post-dilatation.';
  return { expansionPct, meetsEapciOptimalTarget, assessment };
}

export interface ConstructedAngioCalculationPreset {
  id: string;
  title: string;
  clinicalStem: string;
  expectedSummary: string;
}

export const CONSTRUCTED_ANGIO_CALCULATION_PRESETS: readonly ConstructedAngioCalculationPreset[] = [
  {
    id: 'preset-qca-intermediate-lad',
    title: 'Intermediate Proximal LAD (QCA)',
    clinicalStem: 'Constructed scenario: Calibrated RVD 3.20 mm and MLD 1.28 mm in concentric mid-LAD plaque.',
    expectedSummary: '60.0% Diameter Stenosis · 84.0% Circular Area Stenosis',
  },
  {
    id: 'preset-ffr-significant',
    title: 'Hyperaemic Ischaemic LAD (FFR)',
    clinicalStem: 'Constructed scenario: IV adenosine maximal hyperaemia yields mean Pa 92 mmHg and Pd 69 mmHg.',
    expectedSummary: 'FFR = 0.75 (<=0.80 ischaemic; PCI supported with OMT)',
  },
  {
    id: 'preset-cfr-imr-cmd',
    title: 'ANOCA Structural Microvascular Dysfunction',
    clinicalStem: 'Constructed scenario: Non-obstructive LAD with Tmn_rest 0.88 s, Tmn_hyper 0.55 s, and Pd_hyper 84 mmHg.',
    expectedSummary: 'CFR = 1.60 (<2.0 impaired) · IMR = 35.3 U (>=25 structural CMD)',
  },
  {
    id: 'preset-ivus-plaque',
    title: 'IVUS Plaque Burden & Landing Zone',
    clinicalStem: 'Constructed scenario: Proximal LAD cross-section shows EEM area 16.0 mm² and lumen area 3.6 mm².',
    expectedSummary: 'Plaque+Media = 12.40 mm² · Plaque Burden = 77.5% (>50% avoid edge landing)',
  },
  {
    id: 'preset-stent-underexpansion',
    title: 'Post-PCI Stent Underexpansion (EAPCI)',
    clinicalStem: 'Constructed scenario: Post-deployment MSA 5.1 mm² vs mean proximal/distal reference lumen 7.5 mm².',
    expectedSummary: '68.0% Relative Expansion (<80% target — requires NC post-dilatation)',
  },
];
