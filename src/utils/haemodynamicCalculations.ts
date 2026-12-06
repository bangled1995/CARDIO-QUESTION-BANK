/**
 * Cardiology Masterclass — Phase 5D: Deterministic Invasive Haemodynamic Calculation Engine
 *
 * Pure TypeScript deterministic clinical physiology calculations.
 * Zero dependency on GEMINI_API_KEY or external services.
 * Strictly validates inputs, units, and non-zero denominators; flags artefactual
 * values for specialist review rather than silently correcting them.
 */

/* ============================================================================
 * 1. BODY SURFACE AREA (MOSTELLER) & OXYGEN CONTENT
 * ========================================================================== */

export function calculateMostellerBsa(heightCm: number, weightKg: number): number {
  if (!Number.isFinite(heightCm) || !Number.isFinite(weightKg)) {
    throw new Error('Height and weight must be finite numbers.');
  }
  if (heightCm < 40 || heightCm > 250 || weightKg < 5 || weightKg > 350) {
    throw new Error('Height (40–250 cm) or weight (5–350 kg) out of valid physiological bounds.');
  }
  return Math.sqrt((heightCm * weightKg) / 3600);
}

/**
 * Arterial or venous oxygen content (mL O2 / dL):
 * C_O2 = 1.34 * Hb (g/dL) * SO2_fraction + 0.0031 * PO2 (mmHg)
 * Accepts saturation either as percentage (0–100) or fraction (0–1) via explicit unit flag.
 */
export interface OxygenContentInput {
  haemoglobinGDl: number;
  oxygenSaturation: number;
  saturationUnit: 'percent' | 'fraction';
  po2MmHg: number;
}

export interface OxygenContentResult {
  oxygenContentMlPerDl: number;
  haemoglobinBoundMlPerDl: number;
  dissolvedMlPerDl: number;
  saturationFraction: number;
}

export function calculateOxygenContent(input: OxygenContentInput): OxygenContentResult {
  const { haemoglobinGDl, oxygenSaturation, saturationUnit, po2MmHg } = input;
  if (
    !Number.isFinite(haemoglobinGDl) ||
    !Number.isFinite(oxygenSaturation) ||
    !Number.isFinite(po2MmHg)
  ) {
    throw new Error('Oxygen content inputs must be finite numbers.');
  }
  if (haemoglobinGDl <= 0 || haemoglobinGDl > 26) {
    throw new Error('Haemoglobin must be > 0 and <= 26 g/dL.');
  }
  if (po2MmHg < 0 || po2MmHg > 700) {
    throw new Error('PO2 must be between 0 and 700 mmHg.');
  }
  let satFrac: number;
  if (saturationUnit === 'percent') {
    if (oxygenSaturation < 0 || oxygenSaturation > 100) {
      throw new Error('Oxygen saturation percentage must be between 0% and 100%.');
    }
    satFrac = oxygenSaturation / 100;
  } else {
    if (oxygenSaturation < 0 || oxygenSaturation > 1) {
      throw new Error('Oxygen saturation fraction must be between 0 and 1.');
    }
    satFrac = oxygenSaturation;
  }

  const haemoglobinBoundMlPerDl = 1.34 * haemoglobinGDl * satFrac;
  const dissolvedMlPerDl = 0.0031 * po2MmHg;
  return {
    oxygenContentMlPerDl: haemoglobinBoundMlPerDl + dissolvedMlPerDl,
    haemoglobinBoundMlPerDl,
    dissolvedMlPerDl,
    saturationFraction: satFrac,
  };
}

/* ============================================================================
 * 2. CARDIAC OUTPUT (DIRECT FICK, ESTIMATED FICK, THERMODILUTION)
 * ========================================================================== */

export type FickVo2Method = 'direct_measured' | 'estimated_125_ml_min_m2' | 'estimated_dehmer_or_lafarge';

export interface FickCardiacOutputInput {
  vo2Method: FickVo2Method;
  /** Required for direct_measured or dehmer/lafarge; for 125 mL/min/m2 computed from BSA */
  vo2MlPerMin?: number;
  vo2AssumptionNote: string;
  haemoglobinGDl: number;
  sao2Pct: number;
  pao2MmHg: number;
  svo2Pct: number;
  pvo2MmHg: number;
  heartRateBpm: number;
  bsaM2: number;
}

export interface CardiacOutputResult {
  methodLabel: 'Direct Fick (measured VO2)' | 'Estimated Fick (assumed VO2 — NOT Direct Fick)';
  isDirectFick: boolean;
  vo2MlPerMin: number;
  vo2AssumptionNote: string;
  cao2MlPerDl: number;
  cvo2MlPerDl: number;
  avO2DiffMlPerDl: number;
  cardiacOutputLMin: number;
  cardiacIndexLMinM2: number;
  strokeVolumeMl: number;
  strokeVolumeIndexMlM2: number;
  oxygenDeliveryMlMin: number;
  oxygenExtractionRatioPct: number;
  flags: string[];
}

export function calculateFickCardiacOutput(input: FickCardiacOutputInput): CardiacOutputResult {
  if (!input.vo2AssumptionNote || input.vo2AssumptionNote.trim().length < 3) {
    throw new Error('Verified oxygen consumption (VO2) measurement or assumption note is required.');
  }
  if (!Number.isFinite(input.heartRateBpm) || input.heartRateBpm <= 20 || input.heartRateBpm > 260) {
    throw new Error('Heart rate must be between 20 and 260 bpm.');
  }
  if (!Number.isFinite(input.bsaM2) || input.bsaM2 <= 0.3 || input.bsaM2 > 4.0) {
    throw new Error('Body surface area must be between 0.3 and 4.0 m².');
  }

  let vo2 = input.vo2MlPerMin ?? 0;
  if (input.vo2Method === 'estimated_125_ml_min_m2') {
    vo2 = 125 * input.bsaM2;
  }
  if (!Number.isFinite(vo2) || vo2 <= 30 || vo2 > 3000) {
    throw new Error('VO2 must be between 30 and 3000 mL/min.');
  }

  const arterial = calculateOxygenContent({
    haemoglobinGDl: input.haemoglobinGDl,
    oxygenSaturation: input.sao2Pct,
    saturationUnit: 'percent',
    po2MmHg: input.pao2MmHg,
  });
  const venous = calculateOxygenContent({
    haemoglobinGDl: input.haemoglobinGDl,
    oxygenSaturation: input.svo2Pct,
    saturationUnit: 'percent',
    po2MmHg: input.pvo2MmHg,
  });

  const avDiff = arterial.oxygenContentMlPerDl - venous.oxygenContentMlPerDl;
  if (avDiff <= 0.2) {
    throw new Error(
      'Arteriovenous oxygen content difference must be positive (>0.2 mL/dL); check arterial/venous sampling or left-to-right shunt.'
    );
  }

  const co = vo2 / (10 * avDiff);
  const ci = co / input.bsaM2;
  const sv = (co * 1000) / input.heartRateBpm;
  const svi = sv / input.bsaM2;
  const do2 = co * arterial.oxygenContentMlPerDl * 10;
  const o2er = (avDiff / arterial.oxygenContentMlPerDl) * 100;

  const isDirect = input.vo2Method === 'direct_measured';
  const flags: string[] = [];
  if (!isDirect) {
    flags.push(
      'Estimated Fick uses an assumed VO2 and may diverge substantially (>20%) from directly measured VO2 in obesity, elderly, febrile, or critically ill patients.'
    );
  }
  if (input.svo2Pct < 60) {
    flags.push('Reduced mixed venous saturation (SvO2 <60%) indicating increased systemic oxygen extraction or low cardiac output.');
  }
  if (input.svo2Pct > 80) {
    flags.push('Elevated mixed venous saturation (SvO2 >80%): evaluate for left-to-right shunt, high-output/distributive state, or wedged/arterialised sampling.');
  }
  if (ci < 2.2) {
    flags.push('Low cardiac index (<2.2 L/min/m²): correlate with end-organ perfusion and filling pressures.');
  }

  return {
    methodLabel: isDirect
      ? 'Direct Fick (measured VO2)'
      : 'Estimated Fick (assumed VO2 — NOT Direct Fick)',
    isDirectFick: isDirect,
    vo2MlPerMin: vo2,
    vo2AssumptionNote: input.vo2AssumptionNote.trim(),
    cao2MlPerDl: arterial.oxygenContentMlPerDl,
    cvo2MlPerDl: venous.oxygenContentMlPerDl,
    avO2DiffMlPerDl: avDiff,
    cardiacOutputLMin: co,
    cardiacIndexLMinM2: ci,
    strokeVolumeMl: sv,
    strokeVolumeIndexMlM2: svi,
    oxygenDeliveryMlMin: do2,
    oxygenExtractionRatioPct: o2er,
    flags,
  };
}

export interface ThermodilutionInput {
  measurementsLMin: number[];
  heartRateBpm: number;
  bsaM2: number;
  significantTricuspidRegurgitation: boolean;
  intracardiacShuntSuspected: boolean;
  lowOutputStateSuspected: boolean;
}

export interface ThermodilutionResult {
  meanCoLMin: number;
  cardiacIndexLMinM2: number;
  strokeVolumeMl: number;
  strokeVolumeIndexMlM2: number;
  spreadPct: number;
  reliabilityStatus: 'Acceptable repeatability' | 'Review repeatability / confounders';
  caveats: string[];
}

export function interpretThermodilutionCo(input: ThermodilutionInput): ThermodilutionResult {
  if (!Array.isArray(input.measurementsLMin) || input.measurementsLMin.length < 1) {
    throw new Error('At least one thermodilution cardiac output measurement is required.');
  }
  if (input.measurementsLMin.some((v) => !Number.isFinite(v) || v <= 0.5 || v > 25)) {
    throw new Error('All thermodilution measurements must be positive finite values (0.5–25 L/min).');
  }
  if (!Number.isFinite(input.heartRateBpm) || input.heartRateBpm <= 20 || input.heartRateBpm > 260) {
    throw new Error('Heart rate must be between 20 and 260 bpm.');
  }
  if (!Number.isFinite(input.bsaM2) || input.bsaM2 <= 0.3 || input.bsaM2 > 4.0) {
    throw new Error('BSA must be between 0.3 and 4.0 m².');
  }

  const mean = input.measurementsLMin.reduce((a, b) => a + b, 0) / input.measurementsLMin.length;
  const minVal = Math.min(...input.measurementsLMin);
  const maxVal = Math.max(...input.measurementsLMin);
  const spreadPct = mean > 0 ? ((maxVal - minVal) / mean) * 100 : 0;

  const caveats: string[] = [];
  if (input.measurementsLMin.length < 3) {
    caveats.push('Guidelines recommend averaging at least 3 consistent thermodilution boluses (within 10% variability).');
  }
  if (spreadPct > 10) {
    caveats.push(`Bolus spread is ${spreadPct.toFixed(1)}% (>10%): inspect injection technique, thermal curve morphology, and respiratory timing.`);
  }
  if (input.significantTricuspidRegurgitation) {
    caveats.push('Severe tricuspid regurgitation causes indicator recirculation and may systematically underestimate true forward cardiac output by thermodilution.');
  }
  if (input.intracardiacShuntSuspected) {
    caveats.push('Intracardiac shunting invalidates standard thermodilution curves; use Direct Fick (or multi-site oximetry) instead.');
  }
  if (input.lowOutputStateSuspected || mean < 3.0) {
    caveats.push('In very low cardiac output states, warming of the thermal bolus in the catheter/chambers can cause thermodilution to overestimate true CO.');
  }

  const ci = mean / input.bsaM2;
  const sv = (mean * 1000) / input.heartRateBpm;
  return {
    meanCoLMin: mean,
    cardiacIndexLMinM2: ci,
    strokeVolumeMl: sv,
    strokeVolumeIndexMlM2: sv / input.bsaM2,
    spreadPct,
    reliabilityStatus:
      caveats.length === 0 ? 'Acceptable repeatability' : 'Review repeatability / confounders',
    caveats,
  };
}

/* ============================================================================
 * 3. VASCULAR RESISTANCE, GRADIENTS & PA COMPLIANCE
 * ========================================================================== */

export interface VascularResistanceInput {
  paspMmHg: number;
  padpMmHg: number;
  mpapMmHg: number;
  pawpMmHg: number;
  mapMmHg: number;
  rapMmHg: number;
  pulmonaryBloodFlowLMin: number;
  systemicBloodFlowLMin: number;
  heartRateBpm: number;
  bsaM2: number;
}

export interface VascularResistanceResult {
  pvrWu: number;
  pvrDynSecCm5: number;
  pvriWuM2: number;
  pvriDynSecCm5M2: number;
  svrWu: number;
  svrDynSecCm5: number;
  svriWuM2: number;
  svriDynSecCm5M2: number;
  tpgMmHg: number;
  dpgMmHg: number;
  paPulsePressureMmHg: number;
  paComplianceMlPerMmHg: number;
  flags: string[];
}

export function calculateVascularResistances(
  input: VascularResistanceInput
): VascularResistanceResult {
  const {
    paspMmHg,
    padpMmHg,
    mpapMmHg,
    pawpMmHg,
    mapMmHg,
    rapMmHg,
    pulmonaryBloodFlowLMin,
    systemicBloodFlowLMin,
    heartRateBpm,
    bsaM2,
  } = input;

  const nums = [
    paspMmHg,
    padpMmHg,
    mpapMmHg,
    pawpMmHg,
    mapMmHg,
    rapMmHg,
    pulmonaryBloodFlowLMin,
    systemicBloodFlowLMin,
    heartRateBpm,
    bsaM2,
  ];
  if (nums.some((n) => !Number.isFinite(n))) {
    throw new Error('All vascular resistance inputs must be finite numbers.');
  }
  if (pulmonaryBloodFlowLMin <= 0 || systemicBloodFlowLMin <= 0) {
    throw new Error('Pulmonary and systemic blood flow must be strictly positive (>0 L/min).');
  }
  if (heartRateBpm <= 20 || heartRateBpm > 260) {
    throw new Error('Heart rate must be between 20 and 260 bpm.');
  }
  if (bsaM2 <= 0.3 || bsaM2 > 4.0) {
    throw new Error('BSA must be between 0.3 and 4.0 m².');
  }
  if (paspMmHg <= padpMmHg) {
    throw new Error('Inconsistent PA pressures: PASP must be strictly greater than PADP.');
  }
  if (mpapMmHg < padpMmHg - 2 || mpapMmHg > paspMmHg + 2) {
    throw new Error('Inconsistent mPAP: mean PA pressure must lie between PADP and PASP.');
  }
  if (mapMmHg <= 0 || paspMmHg <= 0) {
    throw new Error('Arterial systolic/mean pressures must be positive.');
  }

  const tpgMmHg = mpapMmHg - pawpMmHg;
  const dpgMmHg = padpMmHg - pawpMmHg;
  const pvrWu = tpgMmHg / pulmonaryBloodFlowLMin;
  const svrWu = (mapMmHg - rapMmHg) / systemicBloodFlowLMin;

  const paPulsePressureMmHg = paspMmHg - padpMmHg;
  const svMl = (pulmonaryBloodFlowLMin * 1000) / heartRateBpm;
  const paComplianceMlPerMmHg = svMl / paPulsePressureMmHg;

  const flags: string[] = [];
  if (tpgMmHg < 0) {
    flags.push('Negative TPG (mPAP < PAWP): artefactual measurement suspected — inspect wedge over-wedging, transducer zeroing, or giant v waves.');
  }
  if (dpgMmHg < 0) {
    flags.push('Negative DPG (dPAP < PAWP): check for wedge over-estimation, giant v waves, catheter whip, or respiratory timing mismatch (do NOT use DPG alone to classify PH).');
  }
  if (svrWu < 0) {
    flags.push('Negative SVR (MAP < RAP): inspect systemic and right atrial transducer zeroing.');
  }
  if (pvrWu > 2) {
    flags.push(`Elevated PVR (${pvrWu.toFixed(2)} WU > 2.0 WU; ${Math.round(pvrWu * 80)} dyn·s·cm⁻⁵): indicates increased pulmonary vascular resistance.`);
  }
  if (paComplianceMlPerMmHg < 2.0) {
    flags.push(`Reduced pulmonary arterial compliance (${paComplianceMlPerMmHg.toFixed(2)} mL/mmHg < 2.0): reflects increased pulsatile RV afterload.`);
  }

  return {
    pvrWu,
    pvrDynSecCm5: pvrWu * 80,
    pvriWuM2: pvrWu * bsaM2,
    pvriDynSecCm5M2: pvrWu * bsaM2 * 80,
    svrWu,
    svrDynSecCm5: svrWu * 80,
    svriWuM2: svrWu * bsaM2,
    svriDynSecCm5M2: svrWu * bsaM2 * 80,
    tpgMmHg,
    dpgMmHg,
    paPulsePressureMmHg,
    paComplianceMlPerMmHg,
    flags,
  };
}

/* ============================================================================
 * 4. INTRACARDIAC SHUNT & OXIMETRY ENGINE
 * ========================================================================== */

export interface ShuntOximetryInput {
  vo2MlPerMin: number;
  haemoglobinGDl: number;
  svcSatPct: number;
  ivcSatPct: number;
  raSatPct: number;
  rvSatPct: number;
  paSatPct: number;
  saO2Pct: number;
  pvO2SatPct: number;
  pao2MmHg: number;
  pvo2MmHg: number;
  pmvo2MmHg: number;
  ppao2MmHg: number;
  highInspiredOxygenFiO2: boolean;
  /** Optional explicit saturation-only approximation display mode */
  includeSaturationApproximation?: boolean;
}

export interface ShuntOximetryResult {
  mixedVenousFlammSatPct: number;
  cSaO2: number;
  cPvO2: number;
  cMvO2: number;
  cPaO2: number;
  qpLMin: number;
  qsLMin: number;
  qpQsContentRatio: number;
  qpQsSaturationApproximation: number | null;
  saturationApproximationPermitted: boolean;
  stepUps: Array<{ transition: string; deltaPct: number; thresholdPct: number; significant: boolean }>;
  shuntSummary: string;
  warnings: string[];
}

export function calculateShuntOximetry(input: ShuntOximetryInput): ShuntOximetryResult {
  const sats = [
    input.svcSatPct,
    input.ivcSatPct,
    input.raSatPct,
    input.rvSatPct,
    input.paSatPct,
    input.saO2Pct,
    input.pvO2SatPct,
  ];
  if (sats.some((s) => !Number.isFinite(s) || s < 10 || s > 100)) {
    throw new Error('All oxygen saturations must be between 10% and 100%.');
  }
  if (!Number.isFinite(input.vo2MlPerMin) || input.vo2MlPerMin <= 30 || input.vo2MlPerMin > 3000) {
    throw new Error('VO2 must be between 30 and 3000 mL/min.');
  }

  // Flamm formula for mixed venous saturation in shunt run: (3 * SVC + 1 * IVC) / 4
  const mixedVenousFlammSatPct = (3 * input.svcSatPct + input.ivcSatPct) / 4;

  const cSa = calculateOxygenContent({
    haemoglobinGDl: input.haemoglobinGDl,
    oxygenSaturation: input.saO2Pct,
    saturationUnit: 'percent',
    po2MmHg: input.pao2MmHg,
  }).oxygenContentMlPerDl;
  const cPv = calculateOxygenContent({
    haemoglobinGDl: input.haemoglobinGDl,
    oxygenSaturation: input.pvO2SatPct,
    saturationUnit: 'percent',
    po2MmHg: input.pvo2MmHg,
  }).oxygenContentMlPerDl;
  const cMv = calculateOxygenContent({
    haemoglobinGDl: input.haemoglobinGDl,
    oxygenSaturation: mixedVenousFlammSatPct,
    saturationUnit: 'percent',
    po2MmHg: input.pmvo2MmHg,
  }).oxygenContentMlPerDl;
  const cPa = calculateOxygenContent({
    haemoglobinGDl: input.haemoglobinGDl,
    oxygenSaturation: input.paSatPct,
    saturationUnit: 'percent',
    po2MmHg: input.ppao2MmHg,
  }).oxygenContentMlPerDl;

  const pulmDiff = cPv - cPa;
  const systDiff = cSa - cMv;
  if (pulmDiff <= 0.1 || systDiff <= 0.1) {
    throw new Error('Pulmonary or systemic arteriovenous oxygen content difference must be strictly positive (>0.1 mL/dL).');
  }

  const qpLMin = input.vo2MlPerMin / (10 * pulmDiff);
  const qsLMin = input.vo2MlPerMin / (10 * systDiff);
  const qpQsContentRatio = systDiff / pulmDiff;

  const satDenom = input.pvO2SatPct - input.paSatPct;
  const saturationApproximationPermitted = !input.highInspiredOxygenFiO2 && satDenom > 0.5;
  const qpQsSaturationApproximation =
    input.includeSaturationApproximation && saturationApproximationPermitted
      ? (input.saO2Pct - mixedVenousFlammSatPct) / satDenom
      : null;

  // Verified site-specific step-up thresholds (Grossman & Baim / ACC-AHA ACHD):
  // SVC -> RA >= 7%, RA -> RV >= 5%, RV -> PA >= 5%
  const stepUps = [
    {
      transition: 'SVC → RA (atrial level: ASD / PAPVR)',
      deltaPct: input.raSatPct - input.svcSatPct,
      thresholdPct: 7,
      significant: input.raSatPct - input.svcSatPct >= 7,
    },
    {
      transition: 'RA → RV (ventricular level: VSD / primum ASD)',
      deltaPct: input.rvSatPct - input.raSatPct,
      thresholdPct: 5,
      significant: input.rvSatPct - input.raSatPct >= 5,
    },
    {
      transition: 'RV → PA (great-vessel level: PDA / AP window)',
      deltaPct: input.paSatPct - input.rvSatPct,
      thresholdPct: 5,
      significant: input.paSatPct - input.rvSatPct >= 5,
    },
  ];

  const warnings: string[] = [];
  if (input.highInspiredOxygenFiO2) {
    warnings.push(
      'High inspired oxygen (FiO2 >30%): dissolved O2 (0.0031 × PO2) is substantial; saturation-only Qp:Qs approximation is BLOCKED — full oxygen-content calculation is mandatory.'
    );
  }
  if (input.saO2Pct < 93) {
    warnings.push(
      `Systemic arterial desaturation (SaO2 ${input.saO2Pct.toFixed(1)}% < 93%): evaluate for right-to-left / bidirectional shunting (Eisenmenger physiology) or pulmonary parenchymal disease.`
    );
  }
  warnings.push(
    'Congenital defect operability cannot be determined from Qp:Qs or PVR alone; integrate clinical cyanosis, vasoreactivity, anatomy, and ACHD Heart Team guidelines.'
  );

  let shuntSummary = 'Balanced pulmonary-to-systemic flow (no major net shunt detected).';
  if (qpQsContentRatio >= 1.5) {
    shuntSummary = `Haemodynamically significant net left-to-right shunt (Qp:Qs = ${qpQsContentRatio.toFixed(2)} ≥ 1.5). Repeat paired sampling and confirm anatomical defect.`;
  } else if (qpQsContentRatio > 1.2) {
    shuntSummary = `Small-to-moderate net left-to-right shunt (Qp:Qs = ${qpQsContentRatio.toFixed(2)}).`;
  } else if (qpQsContentRatio < 0.85) {
    shuntSummary = `Net right-to-left shunt (Qp:Qs = ${qpQsContentRatio.toFixed(2)} < 0.85): evaluate for Eisenmenger physiology or complex cyanotic CHD.`;
  }

  return {
    mixedVenousFlammSatPct,
    cSaO2: cSa,
    cPvO2: cPv,
    cMvO2: cMv,
    cPaO2: cPa,
    qpLMin,
    qsLMin,
    qpQsContentRatio,
    qpQsSaturationApproximation,
    saturationApproximationPermitted,
    stepUps,
    shuntSummary,
    warnings,
  };
}

/* ============================================================================
 * 5. VALVULAR HAEMODYNAMICS (GORLIN AVA, HAKKI AVA, GORLIN MVA)
 * ========================================================================== */

export interface GorlinAorticInput {
  cardiacOutputLMin: number;
  heartRateBpm: number;
  systolicEjectionPeriodSecPerBeat: number;
  meanSystolicGradientMmHg: number;
  gradientType: 'mean_systolic_gradient' | 'peak_to_peak_gradient';
}

export interface GorlinValveAreaResult {
  valve: 'Aortic' | 'Mitral';
  empiricalConstantUsed: number;
  flowRateMlPerSec: number;
  gorlinValveAreaCm2: number;
  hakkiEstimateCm2: number | null;
  severityEducationalBand: string;
  caveats: string[];
}

export function calculateGorlinAorticValveArea(input: GorlinAorticInput): GorlinValveAreaResult {
  if (input.gradientType === 'peak_to_peak_gradient') {
    throw new Error(
      'Invalid gradient input: never substitute peak-to-peak gradient for mean systolic transvalvular gradient in the Gorlin equation.'
    );
  }
  const { cardiacOutputLMin, heartRateBpm, systolicEjectionPeriodSecPerBeat, meanSystolicGradientMmHg } = input;
  if (
    !Number.isFinite(cardiacOutputLMin) ||
    !Number.isFinite(heartRateBpm) ||
    !Number.isFinite(systolicEjectionPeriodSecPerBeat) ||
    !Number.isFinite(meanSystolicGradientMmHg)
  ) {
    throw new Error('All Gorlin aortic valve area inputs must be finite numbers.');
  }
  if (cardiacOutputLMin <= 0.5 || cardiacOutputLMin > 20) {
    throw new Error('Cardiac output must be between 0.5 and 20 L/min.');
  }
  if (heartRateBpm <= 25 || heartRateBpm > 220) {
    throw new Error('Heart rate must be between 25 and 220 bpm.');
  }
  if (systolicEjectionPeriodSecPerBeat <= 0.1 || systolicEjectionPeriodSecPerBeat >= 0.65) {
    throw new Error('Systolic ejection period (SEP) must be between 0.10 and 0.65 sec/beat.');
  }
  if (meanSystolicGradientMmHg <= 0.5 || meanSystolicGradientMmHg > 200) {
    throw new Error('Mean systolic transvalvular gradient must be > 0.5 and <= 200 mmHg.');
  }

  // Verified Gorlin aortic empirical constant: K = 1.0 => 44.3 * 1.0 = 44.3
  const AORTIC_GORLIN_CONSTANT = 44.3;
  const sepSecPerMin = systolicEjectionPeriodSecPerBeat * heartRateBpm;
  const flowRateMlPerSec = (cardiacOutputLMin * 1000) / sepSecPerMin;
  const gorlinValveAreaCm2 = flowRateMlPerSec / (AORTIC_GORLIN_CONSTANT * Math.sqrt(meanSystolicGradientMmHg));
  const hakkiEstimateCm2 = cardiacOutputLMin / Math.sqrt(meanSystolicGradientMmHg);

  let severityEducationalBand = 'Mild-to-no haemodynamically significant stenosis (>1.5 cm²)';
  if (gorlinValveAreaCm2 <= 1.0) {
    severityEducationalBand = 'Severe aortic stenosis range (AVA ≤1.0 cm²; correlate with flow state & mean gradient ≥40 mmHg)';
  } else if (gorlinValveAreaCm2 <= 1.5) {
    severityEducationalBand = 'Moderate aortic stenosis range (AVA 1.0–1.5 cm²)';
  }

  const caveats = [
    'Hakki approximation (CO / √mean gradient) assumes HR ~70–85 bpm and normal SEP (~0.30–0.33 s); it diverges in tachycardia, bradycardia, and severe low-flow states.',
    'Invasive peak-to-peak gradient is NOT equivalent to Doppler peak instantaneous gradient; pressure recovery in small ascending aortas can lower catheter gradients relative to CW Doppler.',
    'In low-flow low-gradient AS (CO/SVI reduced), Gorlin AVA is flow-dependent and may require low-dose dobutamine haemodynamic challenge or CT aortic valve calcium scoring.',
  ];

  return {
    valve: 'Aortic',
    empiricalConstantUsed: AORTIC_GORLIN_CONSTANT,
    flowRateMlPerSec,
    gorlinValveAreaCm2,
    hakkiEstimateCm2,
    severityEducationalBand,
    caveats,
  };
}

export interface GorlinMitralInput {
  cardiacOutputLMin: number;
  heartRateBpm: number;
  diastolicFillingPeriodSecPerBeat: number;
  meanTransmitralGradientMmHg: number;
  usedPawpSurrogate: boolean;
}

export function calculateGorlinMitralValveArea(input: GorlinMitralInput): GorlinValveAreaResult {
  const { cardiacOutputLMin, heartRateBpm, diastolicFillingPeriodSecPerBeat, meanTransmitralGradientMmHg } = input;
  if (
    !Number.isFinite(cardiacOutputLMin) ||
    !Number.isFinite(heartRateBpm) ||
    !Number.isFinite(diastolicFillingPeriodSecPerBeat) ||
    !Number.isFinite(meanTransmitralGradientMmHg)
  ) {
    throw new Error('All Gorlin mitral valve area inputs must be finite numbers.');
  }
  if (cardiacOutputLMin <= 0.5 || cardiacOutputLMin > 20) {
    throw new Error('Cardiac output must be between 0.5 and 20 L/min.');
  }
  if (heartRateBpm <= 25 || heartRateBpm > 220) {
    throw new Error('Heart rate must be between 25 and 220 bpm.');
  }
  if (diastolicFillingPeriodSecPerBeat <= 0.1 || diastolicFillingPeriodSecPerBeat >= 1.2) {
    throw new Error('Diastolic filling period (DFP) must be between 0.10 and 1.20 sec/beat.');
  }
  if (meanTransmitralGradientMmHg <= 0.5 || meanTransmitralGradientMmHg > 60) {
    throw new Error('Mean transmitral gradient must be > 0.5 and <= 60 mmHg.');
  }

  // Verified Gorlin mitral empirical constant: 44.3 * 0.85 = 37.655 (~37.7)
  const MITRAL_GORLIN_CONSTANT = 37.7;
  const dfpSecPerMin = diastolicFillingPeriodSecPerBeat * heartRateBpm;
  const flowRateMlPerSec = (cardiacOutputLMin * 1000) / dfpSecPerMin;
  const gorlinValveAreaCm2 = flowRateMlPerSec / (MITRAL_GORLIN_CONSTANT * Math.sqrt(meanTransmitralGradientMmHg));

  let severityEducationalBand = 'Mild mitral stenosis range (>1.5 cm²)';
  if (gorlinValveAreaCm2 <= 1.0) {
    severityEducationalBand = 'Very severe mitral stenosis range (MVA ≤1.0 cm²)';
  } else if (gorlinValveAreaCm2 <= 1.5) {
    severityEducationalBand = 'Severe mitral stenosis range (MVA ≤1.5 cm² per ESC/EACTS & ACC/AHA VHD guidelines)';
  }

  const caveats = [
    'Uses the verified mitral-specific Gorlin coefficient (37.7 = 44.3 × 0.85) — NEVER reuse the aortic constant (44.3).',
    'Transmitral gradient is strongly heart-rate dependent: tachycardia shortens DFP, raising gradient exponentially for the same MVA.',
  ];
  if (input.usedPawpSurrogate) {
    caveats.push(
      'PAWP surrogate caveat: delayed transmission and under-damping/over-damping of PAWP relative to true direct LA pressure can systematically OVERESTIMATE the transmitral gradient and underestimate MVA unless time-aligned and verified by wedge oximetry.'
    );
  }

  return {
    valve: 'Mitral',
    empiricalConstantUsed: MITRAL_GORLIN_CONSTANT,
    flowRateMlPerSec,
    gorlinValveAreaCm2,
    hakkiEstimateCm2: null,
    severityEducationalBand,
    caveats,
  };
}

/* ============================================================================
 * 6. CONSTRICTIVE PERICARDITIS — SYSTOLIC AREA INDEX (TALREJA ET AL. JACC 2008)
 * ========================================================================== */

export interface SystolicAreaIndexInput {
  rvSystolicAreaInspiration: number;
  lvSystolicAreaInspiration: number;
  rvSystolicAreaExpiration: number;
  lvSystolicAreaExpiration: number;
  simultaneousDualTransducerConfirmed: boolean;
}

export interface SystolicAreaIndexResult {
  inspirationRvLvRatio: number;
  expirationRvLvRatio: number;
  systolicAreaIndex: number;
  suggestsConstriction: boolean;
  interpretation: string;
  caveats: string[];
}

export function calculateSystolicAreaIndex(
  input: SystolicAreaIndexInput
): SystolicAreaIndexResult {
  if (!input.simultaneousDualTransducerConfirmed) {
    throw new Error(
      'Systolic Area Index requires confirmed simultaneous high-fidelity RV and LV pressure recordings across inspiration and expiration.'
    );
  }
  const vals = [
    input.rvSystolicAreaInspiration,
    input.lvSystolicAreaInspiration,
    input.rvSystolicAreaExpiration,
    input.lvSystolicAreaExpiration,
  ];
  if (vals.some((v) => !Number.isFinite(v) || v <= 0)) {
    throw new Error('All RV and LV systolic pressure-time areas must be strictly positive numbers.');
  }

  const inspirationRvLvRatio = input.rvSystolicAreaInspiration / input.lvSystolicAreaInspiration;
  const expirationRvLvRatio = input.rvSystolicAreaExpiration / input.lvSystolicAreaExpiration;
  const systolicAreaIndex = inspirationRvLvRatio / expirationRvLvRatio;
  const suggestsConstriction = systolicAreaIndex > 1.1;

  return {
    inspirationRvLvRatio,
    expirationRvLvRatio,
    systolicAreaIndex,
    suggestsConstriction,
    interpretation: suggestsConstriction
      ? `Systolic Area Index ${systolicAreaIndex.toFixed(2)} (>1.1) demonstrates enhanced respiratory ventricular interdependence (RV/LV systolic discordance) favouring constrictive pericarditis (Talreja et al., JACC 2008).`
      : `Systolic Area Index ${systolicAreaIndex.toFixed(2)} (≤1.1) does not show classic inspiratory RV/LV systolic discordance; evaluate for restrictive cardiomyopathy, volume depletion, or inadequate respiratory effort.`,
    caveats: [
      'Never diagnose constrictive pericarditis from diastolic pressure equalisation or dip-and-plateau ("square-root") sign alone — both also occur in restrictive cardiomyopathy.',
      'Integrate invasive respiratory discordance with echocardiography (septal bounce, annulus reversus, hepatic vein expiratory diastolic flow reversal) and cardiac MRI/CT.',
    ],
  };
}

/* ============================================================================
 * 7. CARDIOGENIC SHOCK & FORRESTER HAEMODYNAMIC PROFILING
 * ========================================================================== */

export interface CardiogenicShockInput {
  mapMmHg: number;
  paspMmHg: number;
  padpMmHg: number;
  rapMmHg: number;
  pawpMmHg: number;
  cardiacOutputLMin: number;
  bsaM2: number;
  svo2Pct?: number;
}

export interface CardiogenicShockResult {
  cpoWatts: number;
  cpiWattsPerM2: number;
  cardiacIndexLMinM2: number;
  papi: number;
  rapPawpRatio: number;
  svrWu: number;
  svrDynSecCm5: number;
  forresterProfile: 'Warm & Dry' | 'Warm & Wet' | 'Cold & Dry' | 'Cold & Wet';
  predominantPhenotypeEducational: string;
  caveats: string[];
}

export function calculateCardiogenicShockMetrics(
  input: CardiogenicShockInput
): CardiogenicShockResult {
  const { mapMmHg, paspMmHg, padpMmHg, rapMmHg, pawpMmHg, cardiacOutputLMin, bsaM2 } = input;
  const nums = [mapMmHg, paspMmHg, padpMmHg, rapMmHg, pawpMmHg, cardiacOutputLMin, bsaM2];
  if (nums.some((n) => !Number.isFinite(n))) {
    throw new Error('All cardiogenic shock haemodynamic inputs must be finite numbers.');
  }
  if (mapMmHg <= 0 || cardiacOutputLMin <= 0 || bsaM2 <= 0.3) {
    throw new Error('MAP, cardiac output, and BSA must be strictly positive.');
  }
  if (rapMmHg <= 0) {
    throw new Error('RAP must be > 0 mmHg to compute PAPi (non-zero positive denominator required).');
  }
  if (pawpMmHg <= 0) {
    throw new Error('PAWP must be > 0 mmHg to compute RAP/PAWP ratio.');
  }
  if (paspMmHg <= padpMmHg) {
    throw new Error('PASP must be strictly greater than PADP.');
  }

  const cardiacIndexLMinM2 = cardiacOutputLMin / bsaM2;
  const cpoWatts = (mapMmHg * cardiacOutputLMin) / 451;
  const cpiWattsPerM2 = (mapMmHg * cardiacIndexLMinM2) / 451;
  const papi = (paspMmHg - padpMmHg) / rapMmHg;
  const rapPawpRatio = rapMmHg / pawpMmHg;
  const svrWu = (mapMmHg - rapMmHg) / cardiacOutputLMin;

  const isCold = cardiacIndexLMinM2 < 2.2;
  const isWet = pawpMmHg >= 18;
  const forresterProfile: CardiogenicShockResult['forresterProfile'] = isCold
    ? isWet
      ? 'Cold & Wet'
      : 'Cold & Dry'
    : isWet
      ? 'Warm & Wet'
      : 'Warm & Dry';

  let predominantPhenotypeEducational = 'Balanced / compensated haemodynamics — correlate with clinical perfusion and lactate.';
  if (cpoWatts < 0.6 && papi < 0.9 && pawpMmHg >= 15) {
    predominantPhenotypeEducational = 'Biventricular cardiogenic shock pattern (low CPO <0.6 W, elevated PAWP, and impaired RV pulsatility PAPi <0.9).';
  } else if (papi < 0.9 && rapPawpRatio > 0.63) {
    predominantPhenotypeEducational = 'Right ventricular-predominant haemodynamic impairment (low PAPi <0.9, elevated RAP/PAWP >0.63).';
  } else if (cpoWatts < 0.6 && pawpMmHg >= 15) {
    predominantPhenotypeEducational = 'Left ventricular-predominant cardiogenic shock pattern (low CPO <0.6 W, CI <2.2, elevated PAWP).';
  } else if (isCold && svrWu < 10) {
    predominantPhenotypeEducational = 'Mixed cardiogenic-distributive (vasoplegic) shock pattern (low CI with inappropriately low SVR).';
  }

  const caveats = [
    'Never assign a SCAI SHOCK stage (A–E) from cardiac index or blood pressure alone — integrate clinical hypoperfusion, lactate, end-organ function, and vasopressor/MCS trajectory.',
    'Do NOT treat any single CPO (<0.6 W) or PAPi (<0.9 in AMI-CS / <1.85–2.0 in LVAD cohorts) threshold as an automatic indication for mechanical circulatory support.',
    'PAPi thresholds are population-dependent (inferior AMI vs chronic HF vs post-LVAD) and mathematically sensitive to very low RAP denominators.',
  ];
  if (input.svo2Pct !== undefined && Number.isFinite(input.svo2Pct) && input.svo2Pct < 55) {
    caveats.push(`Low SvO2 (${input.svo2Pct.toFixed(1)}%) corroborates systemic hypoperfusion and high oxygen extraction.`);
  }

  return {
    cpoWatts,
    cpiWattsPerM2,
    cardiacIndexLMinM2,
    papi,
    rapPawpRatio,
    svrWu,
    svrDynSecCm5: svrWu * 80,
    forresterProfile,
    predominantPhenotypeEducational,
    caveats,
  };
}

/* ============================================================================
 * 8. EXERCISE HAEMODYNAMICS & HFpEF PRESSURE-FLOW SLOPES
 * ========================================================================== */

export interface ExerciseHaemoPoint {
  stageLabel: string;
  coLMin: number;
  mpapMmHg: number;
  pawpMmHg: number;
}

export interface ExerciseHaemoInput {
  position: 'supine' | 'upright';
  points: ExerciseHaemoPoint[];
  fluidChallengePawpMmHg?: number | null;
}

export interface ExerciseHaemoResult {
  method: 'multipoint_linear_regression' | 'two_point_estimate';
  mpapCoSlope: number;
  pawpCoSlope: number;
  peakExerciseMpapMmHg: number;
  peakExercisePawpMmHg: number;
  peakCoLMin: number;
  exercisePhAbnormal: boolean;
  exerciseLeftHeartAbnormal: boolean;
  peakPawpThresholdMmHg: number;
  peakPawpExceedsPositionThreshold: boolean;
  fluidChallengeAbnormal: boolean | null;
  summary: string;
  caveats: string[];
}

function ordinaryLeastSquaresSlope(xs: number[], ys: number[]): number {
  const n = xs.length;
  const meanX = xs.reduce((a, b) => a + b, 0) / n;
  const meanY = ys.reduce((a, b) => a + b, 0) / n;
  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - meanX;
    num += dx * (ys[i] - meanY);
    den += dx * dx;
  }
  if (den <= 1e-9) {
    throw new Error('Cardiac output must vary across exercise stages to compute pressure-flow slope.');
  }
  return num / den;
}

export function calculateExerciseHaemodynamics(
  input: ExerciseHaemoInput
): ExerciseHaemoResult {
  if (!Array.isArray(input.points) || input.points.length < 2) {
    throw new Error('At least 2 haemodynamic stages (rest and exercise) are required.');
  }
  for (const pt of input.points) {
    if (
      !Number.isFinite(pt.coLMin) ||
      !Number.isFinite(pt.mpapMmHg) ||
      !Number.isFinite(pt.pawpMmHg) ||
      pt.coLMin <= 0
    ) {
      throw new Error(`Invalid haemodynamic point at stage "${pt.stageLabel}".`);
    }
  }

  const xs = input.points.map((p) => p.coLMin);
  const mpaps = input.points.map((p) => p.mpapMmHg);
  const pawps = input.points.map((p) => p.pawpMmHg);
  const method = input.points.length >= 3 ? 'multipoint_linear_regression' : 'two_point_estimate';

  const mpapCoSlope =
    method === 'multipoint_linear_regression'
      ? ordinaryLeastSquaresSlope(xs, mpaps)
      : (mpaps[1] - mpaps[0]) / (xs[1] - xs[0]);
  const pawpCoSlope =
    method === 'multipoint_linear_regression'
      ? ordinaryLeastSquaresSlope(xs, pawps)
      : (pawps[1] - pawps[0]) / (xs[1] - xs[0]);

  if (!Number.isFinite(mpapCoSlope) || !Number.isFinite(pawpCoSlope)) {
    throw new Error('Cardiac output must increase/differ across stages to calculate slopes.');
  }

  const last = input.points[input.points.length - 1];
  const peakPawpThresholdMmHg = input.position === 'supine' ? 25 : 20;
  const exercisePhAbnormal = mpapCoSlope > 3.0;
  const exerciseLeftHeartAbnormal = pawpCoSlope > 2.0;
  const peakPawpExceedsPositionThreshold = last.pawpMmHg >= peakPawpThresholdMmHg;

  const fluidChallengeAbnormal =
    input.fluidChallengePawpMmHg != null && Number.isFinite(input.fluidChallengePawpMmHg)
      ? input.fluidChallengePawpMmHg > 18
      : null;

  const caveats: string[] = [];
  if (method === 'two_point_estimate') {
    caveats.push('Two-point slope estimate: multipoint linear regression (≥3 stages) is preferred to reduce single-point measurement noise.');
  }
  caveats.push(
    input.position === 'supine'
      ? 'Supine exercise protocol: peak PAWP ≥25 mmHg threshold applied (do NOT apply supine cut-offs universally to upright exercise).'
      : 'Upright exercise protocol: peak PAWP ≥20 mmHg threshold applied (upright venous return is lower than supine).'
  );
  caveats.push('Large intrathoracic pressure swings during heavy exercise require averaged respiratory-cycle reading rather than naive end-expiratory reading.');

  let summary = 'Normal exercise pulmonary pressure-flow response (mPAP/CO ≤3 and PAWP/CO ≤2 mmHg/L/min).';
  if (exerciseLeftHeartAbnormal || peakPawpExceedsPositionThreshold) {
    summary = `Exercise-induced left heart filling pressure elevation supporting occult HFpEF (PAWP/CO slope ${pawpCoSlope.toFixed(2)} mmHg/L/min, peak PAWP ${last.pawpMmHg.toFixed(1)} mmHg in ${input.position} position).`;
  } else if (exercisePhAbnormal) {
    summary = `Abnormal exercise pulmonary hypertension (mPAP/CO slope ${mpapCoSlope.toFixed(2)} > 3.0 mmHg/L/min) with normal PAWP/CO slope — evaluate for early pulmonary vascular disease.`;
  }

  return {
    method,
    mpapCoSlope,
    pawpCoSlope,
    peakExerciseMpapMmHg: last.mpapMmHg,
    peakExercisePawpMmHg: last.pawpMmHg,
    peakCoLMin: last.coLMin,
    exercisePhAbnormal,
    exerciseLeftHeartAbnormal,
    peakPawpThresholdMmHg,
    peakPawpExceedsPositionThreshold,
    fluidChallengeAbnormal,
    summary,
    caveats,
  };
}

/* ============================================================================
 * 9. WAVEFORM NUMERICAL INTEGRATION & VIEWPORT COORDINATE TRANSFORMS
 * ========================================================================== */

/** Trapezoidal time-weighted mean pressure integration across a sampled pressure trace */
export function integrateMeanPressure(samplesMmHg: number[], dtSec: number): {
  meanMmHg: number;
  peakMmHg: number;
  troughMmHg: number;
  pulsePressureMmHg: number;
} {
  if (!Array.isArray(samplesMmHg) || samplesMmHg.length < 2) {
    throw new Error('At least 2 pressure samples are required for mean pressure integration.');
  }
  if (!Number.isFinite(dtSec) || dtSec <= 0) {
    throw new Error('Sampling interval dtSec must be positive.');
  }
  let area = 0;
  let peak = -Infinity;
  let trough = Infinity;
  for (let i = 0; i < samplesMmHg.length; i++) {
    const val = samplesMmHg[i];
    if (!Number.isFinite(val)) throw new Error('Pressure sample contains non-finite value.');
    if (val > peak) peak = val;
    if (val < trough) trough = val;
    if (i > 0) {
      area += 0.5 * (samplesMmHg[i - 1] + val) * dtSec;
    }
  }
  const totalTime = (samplesMmHg.length - 1) * dtSec;
  return {
    meanMmHg: area / totalTime,
    peakMmHg: peak,
    troughMmHg: trough,
    pulsePressureMmHg: peak - trough,
  };
}

/** Round-trip normalized [0..1] <-> zoomed/panned SVG viewport pixel coordinate transform */
export interface WaveformViewportTransform {
  widthPx: number;
  heightPx: number;
  zoom: number;
  panX: number;
  panY: number;
}

export function normToViewportPx(
  normX: number,
  normY: number,
  vp: WaveformViewportTransform
): { x: number; y: number } {
  const cx = Math.max(0, Math.min(1, normX));
  const cy = Math.max(0, Math.min(1, normY));
  return {
    x: cx * vp.widthPx * vp.zoom + vp.panX,
    y: cy * vp.heightPx * vp.zoom + vp.panY,
  };
}

export function viewportPxToNorm(
  px: number,
  py: number,
  vp: WaveformViewportTransform
): { normX: number; normY: number } {
  if (vp.widthPx <= 0 || vp.heightPx <= 0 || vp.zoom <= 0) {
    throw new Error('Viewport dimensions and zoom must be strictly positive.');
  }
  return {
    normX: Math.max(0, Math.min(1, (px - vp.panX) / (vp.widthPx * vp.zoom))),
    normY: Math.max(0, Math.min(1, (py - vp.panY) / (vp.heightPx * vp.zoom))),
  };
}
