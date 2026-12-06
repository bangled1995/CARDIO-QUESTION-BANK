/**
 * Phase 5C: Deterministic Cardiac CT Clinical Calculation Engines
 * - Pure TypeScript, zero external AI/API dependencies
 * - Covers CAD-RADS 2.0, Agatston CAC, Plaque & HRP, CT-FFR, TAVI/Structural Planning,
 *   and Radiation Dose / Contrast Safety
 * - Explicitly separates numerical classification from clinical management guidance
 *   and enforces spatial/HU calibration lockouts on uncalibrated educational media
 */

import {
  CT_CALIBRATION_LOCKOUT_BANNER,
  CT_CONSTRUCTED_NUMERICAL_DISCLOSURE,
  CT_CONTEMPORARY_HIGH_K_FACTOR,
  CT_DEFAULT_THORACIC_K_FACTOR,
  type CadRadsCategory,
  type CadRadsIschaemiaModifier,
  type CadRadsPlaqueBurden,
} from '../types/ct';

function roundTo(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

/* ============================================================================
 * 1. CORONARY ARTERY CALCIUM (AGATSTON) SCORING ENGINE
 * ========================================================================== */

export type CoronaryVesselKey = 'LM' | 'LAD' | 'LCx' | 'RCA';

export interface AgatstonLesionInput {
  id: string;
  vessel: CoronaryVesselKey;
  areaMm2: number;
  peakHu: number;
}

export interface AgatstonCalculationInput {
  lesions: AgatstonLesionInput[];
  sliceThicknessMm?: number;
  tubeVoltageKvp?: number;
  huCalibrationVerified?: boolean;
  spatialCalibrationVerified?: boolean;
  isConstructedEducationalInput?: boolean;
}

export interface AgatstonLesionBreakdown {
  id: string;
  vessel: CoronaryVesselKey;
  areaMm2: number;
  peakHu: number;
  densityWeightFactor: 0 | 1 | 2 | 3 | 4;
  lesionAgatstonScore: number;
  included: boolean;
  exclusionReason?: string;
}

export interface AgatstonCalculationResult {
  valid: boolean;
  validationErrors: string[];
  calibrationWarnings: string[];
  disclosure: string;
  totalAgatstonScore: number;
  vesselScores: Record<CoronaryVesselKey, number>;
  lesionBreakdown: AgatstonLesionBreakdown[];
  includedLesionsCount: number;
  excludedLesionsCount: number;
  riskTier: '0 (Very Low)' | '1–99 (Mild)' | '100–299 (Moderate)' | '300–999 (Severe)' | '≥1000 (Extensive)';
  cadRadsPlaqueBurdenGrade: CadRadsPlaqueBurden;
  clinicalContextSummary: string;
}

export function getAgatstonDensityWeight(peakHu: number): 0 | 1 | 2 | 3 | 4 {
  if (!Number.isFinite(peakHu) || peakHu < 130) return 0;
  if (peakHu < 200) return 1;
  if (peakHu < 300) return 2;
  if (peakHu < 400) return 3;
  return 4;
}

export function mapAgatstonToCadRadsP(score: number): CadRadsPlaqueBurden {
  if (score <= 0) return 'P0';
  if (score <= 100) return 'P1';
  if (score <= 300) return 'P2';
  if (score <= 999) return 'P3';
  return 'P4';
}

export function calculateAgatstonCalciumScore(
  input: AgatstonCalculationInput
): AgatstonCalculationResult {
  const validationErrors: string[] = [];
  const calibrationWarnings: string[] = [];

  if (!Array.isArray(input.lesions)) {
    validationErrors.push('Lesion array is required.');
  }

  const sliceThicknessMm = input.sliceThicknessMm ?? 3.0;
  const tubeVoltageKvp = input.tubeVoltageKvp ?? 120;

  if (Math.abs(sliceThicknessMm - 3.0) > 0.1) {
    calibrationWarnings.push(
      `Non-standard slice thickness (${sliceThicknessMm} mm): Standard Agatston scoring requires 3.0 mm non-overlapping non-contrast slices.`
    );
  }
  if (tubeVoltageKvp !== 120) {
    calibrationWarnings.push(
      `Non-standard tube voltage (${tubeVoltageKvp} kVp): Standard Agatston HU density thresholds (130/200/300/400 HU) are validated strictly at 120 kVp.`
    );
  }
  if (input.huCalibrationVerified === false || input.spatialCalibrationVerified === false) {
    calibrationWarnings.push(CT_CALIBRATION_LOCKOUT_BANNER);
  }

  const vesselScores: Record<CoronaryVesselKey, number> = {
    LM: 0,
    LAD: 0,
    LCx: 0,
    RCA: 0,
  };

  const lesionBreakdown: AgatstonLesionBreakdown[] = [];
  let includedLesionsCount = 0;
  let excludedLesionsCount = 0;

  for (const lesion of input.lesions || []) {
    if (!Number.isFinite(lesion.areaMm2) || lesion.areaMm2 < 0) {
      validationErrors.push(`Lesion ${lesion.id}: area must be >= 0 mm².`);
      continue;
    }
    if (!Number.isFinite(lesion.peakHu)) {
      validationErrors.push(`Lesion ${lesion.id}: peak HU must be finite.`);
      continue;
    }

    const weight = getAgatstonDensityWeight(lesion.peakHu);
    if (lesion.peakHu < 130) {
      excludedLesionsCount += 1;
      lesionBreakdown.push({
        ...lesion,
        densityWeightFactor: 0,
        lesionAgatstonScore: 0,
        included: false,
        exclusionReason: 'Peak attenuation <130 HU (below Agatston calcified plaque threshold).',
      });
      continue;
    }
    if (lesion.areaMm2 < 1.0) {
      excludedLesionsCount += 1;
      lesionBreakdown.push({
        ...lesion,
        densityWeightFactor: weight,
        lesionAgatstonScore: 0,
        included: false,
        exclusionReason: 'Lesion area <1.0 mm² (below standard 3-pixel / 1 mm² noise exclusion threshold).',
      });
      continue;
    }

    const lesionScore = roundTo(lesion.areaMm2 * weight, 2);
    vesselScores[lesion.vessel] = roundTo(vesselScores[lesion.vessel] + lesionScore, 2);
    includedLesionsCount += 1;
    lesionBreakdown.push({
      ...lesion,
      densityWeightFactor: weight,
      lesionAgatstonScore: lesionScore,
      included: true,
    });
  }

  const totalAgatstonScore = roundTo(
    vesselScores.LM + vesselScores.LAD + vesselScores.LCx + vesselScores.RCA,
    2
  );

  let riskTier: AgatstonCalculationResult['riskTier'] = '0 (Very Low)';
  let clinicalContextSummary =
    'CAC 0 ("Power of Zero"): very low 10-year ASCVD risk in asymptomatic primary-prevention adults; note that CAC 0 does NOT exclude non-calcified plaque in symptomatic patients.';

  if (totalAgatstonScore >= 1000) {
    riskTier = '≥1000 (Extensive)';
    clinicalContextSummary =
      'CAC ≥1000: extensive coronary calcification associated with high cardiovascular event risk comparable to secondary prevention cohorts; aggressive lipid lowering and risk factor modification are typically considered.';
  } else if (totalAgatstonScore >= 300) {
    riskTier = '300–999 (Severe)';
    clinicalContextSummary =
      'CAC 300–999: severe coronary atherosclerotic plaque burden (CAD-RADS P3); strong support for intensive preventive statin therapy and comprehensive cardiovascular risk reduction.';
  } else if (totalAgatstonScore >= 100) {
    riskTier = '100–299 (Moderate)';
    clinicalContextSummary =
      'CAC 100–299: moderate coronary plaque burden (CAD-RADS P2, or P1 if exactly 100); typically favours statin initiation/intensification in borderline/intermediate-risk primary prevention.';
  } else if (totalAgatstonScore > 0) {
    riskTier = '1–99 (Mild)';
    clinicalContextSummary =
      'CAC 1–99: mild coronary plaque burden (CAD-RADS P1); confirms subclinical atherosclerosis and informs personalised preventive therapy alongside age/sex MESA percentiles.';
  }

  return {
    valid: validationErrors.length === 0,
    validationErrors,
    calibrationWarnings,
    disclosure: input.isConstructedEducationalInput !== false
      ? CT_CONSTRUCTED_NUMERICAL_DISCLOSURE
      : 'Derived from user-entered Agatston lesion values; verify raw 120 kVp / 3.0 mm non-contrast CT DICOM calibration clinically.',
    totalAgatstonScore,
    vesselScores,
    lesionBreakdown,
    includedLesionsCount,
    excludedLesionsCount,
    riskTier,
    cadRadsPlaqueBurdenGrade: mapAgatstonToCadRadsP(totalAgatstonScore),
    clinicalContextSummary,
  };
}

/* ============================================================================
 * 2. COMPLETE CAD-RADS 2.0 CLASSIFICATION ENGINE (SCCT/ACC/AHA/ACR 2022)
 * ========================================================================== */

export interface CadRads2Input {
  /** Maximal coronary diameter stenosis (%) in vessels >=1.5 mm, or null if non-diagnostic */
  maxStenosisPct: number | null;
  leftMainStenosisPct?: number;
  threeVesselObstructiveGe70?: boolean;
  nonDiagnosticObstructiveCannotBeExcluded?: boolean;
  /** Plaque burden inputs (any combination; highest applicable grade determines P0-P4) */
  cacAgatstonScore?: number | null;
  segmentInvolvementScore?: number | null;
  visualPlaqueBurden?: 'none' | 'mild' | 'moderate' | 'severe' | 'extensive' | null;
  /** Modifiers */
  highRiskPlaqueFeatureCount?: number;
  ischaemiaModifier?: CadRadsIschaemiaModifier;
  hasStent?: boolean;
  hasBypassGraft?: boolean;
  hasExceptionsNonAtherosclerotic?: boolean;
  presentationSetting?: 'stable_chest_pain' | 'acute_chest_pain';
}

export interface CadRads2Result {
  valid: boolean;
  validationErrors: string[];
  category: CadRadsCategory;
  plaqueBurden: CadRadsPlaqueBurden;
  activeModifiers: string[];
  formattedNotation: string;
  stenosisTierDescription: string;
  plaqueBurdenSource: string;
  furtherWorkupGuidance: string;
  preventiveManagementGuidance: string;
  teachingNotes: string[];
}

export function calculateCadRads2Classification(input: CadRads2Input): CadRads2Result {
  const validationErrors: string[] = [];
  const teachingNotes: string[] = [];

  if (
    input.maxStenosisPct !== null &&
    (!Number.isFinite(input.maxStenosisPct) || input.maxStenosisPct < 0 || input.maxStenosisPct > 100)
  ) {
    validationErrors.push('Maximal coronary stenosis percentage must be between 0% and 100%.');
  }
  if (
    input.leftMainStenosisPct !== undefined &&
    (!Number.isFinite(input.leftMainStenosisPct) ||
      input.leftMainStenosisPct < 0 ||
      input.leftMainStenosisPct > 100)
  ) {
    validationErrors.push('Left main stenosis percentage must be between 0% and 100%.');
  }

  const maxSten = input.maxStenosisPct ?? 0;
  const lmSten = input.leftMainStenosisPct ?? 0;
  const effectiveMax = Math.max(maxSten, lmSten);

  // 1. Determine CAD-RADS primary stenosis category
  let category: CadRadsCategory;
  let stenosisTierDescription: string;

  if (input.nonDiagnosticObstructiveCannotBeExcluded && effectiveMax < 50) {
    category = 'N';
    stenosisTierDescription =
      'Non-diagnostic study: obstructive CAD (≥50%) cannot be excluded due to artefact or non-assessable segment(s).';
  } else if (effectiveMax === 100) {
    category = '5';
    stenosisTierDescription = 'Total coronary occlusion (100%) or subtotal occlusion.';
  } else if (lmSten >= 50 || input.threeVesselObstructiveGe70) {
    category = '4B';
    stenosisTierDescription =
      lmSten >= 50 && input.threeVesselObstructiveGe70
        ? 'Severe obstructive CAD: Left main ≥50% AND 3-vessel obstructive disease (≥70%).'
        : lmSten >= 50
        ? 'Severe obstructive CAD: Left main coronary artery stenosis ≥50%.'
        : 'Severe obstructive CAD: 3-vessel obstructive disease (≥70% in LAD, LCx, and RCA territories).';
  } else if (effectiveMax >= 70) {
    category = '4A';
    stenosisTierDescription = 'Severe stenosis (70%–99%) in 1 or 2 coronary vessels (excluding LM ≥50%).';
  } else if (effectiveMax >= 50) {
    category = '3';
    stenosisTierDescription = 'Moderate stenosis (50%–69%) in a non-left-main epicardial vessel.';
  } else if (effectiveMax >= 25) {
    category = '2';
    stenosisTierDescription = 'Mild non-obstructive stenosis (25%–49%).';
  } else if (effectiveMax >= 1) {
    category = '1';
    stenosisTierDescription = 'Minimal non-obstructive stenosis (1%–24%) or plaque with positive remodelling without luminal narrowing.';
  } else {
    category = '0';
    stenosisTierDescription = 'Absence of visible coronary plaque and luminal stenosis (0%).';
  }

  if (input.nonDiagnosticObstructiveCannotBeExcluded && effectiveMax >= 50) {
    teachingNotes.push(
      'Because a diagnostic segment already demonstrates ≥50% stenosis, the highest diagnostic CAD-RADS category takes precedence over category N; modifier N is appended.'
    );
  }

  // 2. Determine CAD-RADS 2.0 Plaque Burden (P0–P4)
  const pOrder: Record<CadRadsPlaqueBurden, number> = { P0: 0, P1: 1, P2: 2, P3: 3, P4: 4 };
  let plaqueBurden: CadRadsPlaqueBurden = 'P0';
  const sources: string[] = [];

  if (typeof input.cacAgatstonScore === 'number' && Number.isFinite(input.cacAgatstonScore)) {
    const pFromCac = mapAgatstonToCadRadsP(input.cacAgatstonScore);
    if (pOrder[pFromCac] > pOrder[plaqueBurden]) plaqueBurden = pFromCac;
    sources.push(`CAC ${input.cacAgatstonScore} → ${pFromCac}`);
  }
  if (typeof input.segmentInvolvementScore === 'number' && Number.isFinite(input.segmentInvolvementScore)) {
    const sis = input.segmentInvolvementScore;
    const pFromSis: CadRadsPlaqueBurden =
      sis <= 0 ? 'P0' : sis <= 2 ? 'P1' : sis <= 4 ? 'P2' : sis <= 7 ? 'P3' : 'P4';
    if (pOrder[pFromSis] > pOrder[plaqueBurden]) plaqueBurden = pFromSis;
    sources.push(`SIS ${sis} → ${pFromSis}`);
  }
  if (input.visualPlaqueBurden) {
    const mapVisual: Record<NonNullable<CadRads2Input['visualPlaqueBurden']>, CadRadsPlaqueBurden> = {
      none: 'P0',
      mild: 'P1',
      moderate: 'P2',
      severe: 'P3',
      extensive: 'P4',
    };
    const pFromVis = mapVisual[input.visualPlaqueBurden];
    if (pOrder[pFromVis] > pOrder[plaqueBurden]) plaqueBurden = pFromVis;
    sources.push(`Visual (${input.visualPlaqueBurden}) → ${pFromVis}`);
  }

  if (category !== '0' && category !== 'N' && plaqueBurden === 'P0') {
    plaqueBurden = 'P1';
    sources.push('Non-zero plaque present → minimum P1');
  }
  if (category === '0') {
    plaqueBurden = 'P0';
  }

  // 3. Modifiers (CAD-RADS 2.0 order: N if secondary, HRP, I, S, G, E)
  const activeModifiers: string[] = [];
  if (input.nonDiagnosticObstructiveCannotBeExcluded && category !== 'N') {
    activeModifiers.push('N');
  }
  if ((input.highRiskPlaqueFeatureCount ?? 0) >= 2) {
    activeModifiers.push('HRP');
    teachingNotes.push(
      'Modifier HRP applied: ≥2 high-risk plaque features (positive remodelling, low-attenuation plaque <30 HU, spotty calcification, napkin-ring sign) identify higher ACS risk.'
    );
  }
  if (input.ischaemiaModifier && input.ischaemiaModifier !== 'none') {
    activeModifiers.push(input.ischaemiaModifier);
  }
  if (input.hasStent) activeModifiers.push('S');
  if (input.hasBypassGraft) activeModifiers.push('G');
  if (input.hasExceptionsNonAtherosclerotic) activeModifiers.push('E');

  const notationParts: string[] = [`CAD-RADS ${category}`];
  if (category !== '0' && category !== 'N') {
    notationParts.push(plaqueBurden);
  } else if (category === 'N' && plaqueBurden !== 'P0') {
    notationParts.push(plaqueBurden);
  }
  for (const mod of activeModifiers) {
    notationParts.push(mod);
  }
  const formattedNotation = notationParts.join('/');

  // 4. Separate Clinical Management & Preventive Recommendations (SCCT/ACC/AHA/ACR 2022)
  const isAcute = input.presentationSetting === 'acute_chest_pain';
  let furtherWorkupGuidance = '';
  let preventiveManagementGuidance = '';

  switch (category) {
    case '0':
      furtherWorkupGuidance = isAcute
        ? 'ACS from obstructive CAD is highly unlikely; consider non-coronary causes of acute chest pain and rule out non-atherosclerotic causes if modifier E is present.'
        : 'Obstructive CAD excluded; evaluate non-atherosclerotic or non-cardiac causes of chest symptoms.';
      preventiveManagementGuidance =
        'Reassurance and standard primary cardiovascular risk assessment; no plaque-directed intensification needed from CCTA alone.';
      break;
    case '1':
      furtherWorkupGuidance = isAcute
        ? 'ACS unlikely unless high-risk plaque (HRP) or clinical/troponin instability is present; consider non-coronary aetiologies.'
        : 'No further cardiac ischaemia testing required solely for minimal luminal narrowing.';
      preventiveManagementGuidance =
        'Consider preventive therapy and risk-factor modification proportional to plaque burden (P1–P4) and presence of HRP.';
      break;
    case '2':
      furtherWorkupGuidance = isAcute
        ? 'ACS unlikely in absence of HRP or serial troponin/ECG changes; if HRP present, consider hospital observation/further evaluation.'
        : 'Generally no further ischaemia testing needed unless refractory angina or microvascular/vasospastic angina suspected.';
      preventiveManagementGuidance =
        'Preventive pharmacotherapy (statin and risk-factor optimisation) recommended, scaled by P-grade and HRP.';
      break;
    case '3':
      furtherWorkupGuidance =
        'Consider functional assessment (CT-FFR, stress CMR, stress echocardiography, SPECT/PET, or CT myocardial perfusion) to establish lesion-specific ischaemia before invasive angiography.';
      preventiveManagementGuidance =
        'Guideline-directed anti-anginal therapy plus aggressive preventive therapy (high-intensity statin, BP/glycaemic control, lifestyle).';
      break;
    case '4A':
      furtherWorkupGuidance =
        'Consider invasive coronary angiography (ICA) or functional assessment (CT-FFR / stress imaging), especially if symptoms persist despite medical therapy or proximal high-risk anatomy is present.';
      preventiveManagementGuidance =
        'Intensive GDMT (anti-anginal therapy, high-intensity lipid lowering, antiplatelet therapy per clinical context) and Cardiology/Heart Team review.';
      break;
    case '4B':
      furtherWorkupGuidance =
        'Invasive coronary angiography (ICA) is recommended (high-risk left main ≥50% or 3-vessel ≥70% anatomy) with Heart Team evaluation for revascularisation (CABG vs PCI).';
      preventiveManagementGuidance =
        'Intensive GDMT and prompt cardiology referral; avoid delaying definitive anatomical/haemodynamic assessment.';
      break;
    case '5':
      furtherWorkupGuidance =
        'Consider ICA and/or myocardial viability/ischaemia assessment depending on acute vs chronic total occlusion (CTO) presentation and symptom burden.';
      preventiveManagementGuidance =
        'Intensive GDMT for coronary artery disease; urgent ACS pathway if acute thrombotic occlusion is suspected.';
      break;
    case 'N':
      furtherWorkupGuidance =
        'Additional or alternative diagnostic evaluation (repeat optimised CCTA or functional stress imaging / ICA depending on pretest probability) is required because obstructive CAD cannot be excluded.';
      preventiveManagementGuidance =
        'Base preventive therapy on overall cardiovascular risk profile and any assessable plaque burden (P-grade).';
      break;
  }

  return {
    valid: validationErrors.length === 0,
    validationErrors,
    category,
    plaqueBurden,
    activeModifiers,
    formattedNotation,
    stenosisTierDescription,
    plaqueBurdenSource: sources.length ? sources.join('; ') : 'No plaque burden inputs provided',
    furtherWorkupGuidance,
    preventiveManagementGuidance,
    teachingNotes,
  };
}

/* ============================================================================
 * 3. CORONARY PLAQUE CHARACTERISATION & HRP ENGINE
 * ========================================================================== */

export interface CoronaryPlaqueInput {
  lesionVesselOuterDiameterMm: number;
  referenceVesselOuterDiameterMm: number;
  minimalLumenDiameterMm: number;
  referenceLumenDiameterMm: number;
  minimalLumenAreaMm2?: number;
  referenceLumenAreaMm2?: number;
  meanPlaqueAttenuationHu: number;
  spottyCalcificationPresent: boolean;
  napkinRingSignPresent: boolean;
  /** Optional segment scores (0=0%, 1=1-49%, 2=50-69%, 3>=70%) across up to 16/18 segments */
  segmentStenosisGrades?: number[];
  spatialHuCalibrationVerified?: boolean;
}

export interface CoronaryPlaqueResult {
  valid: boolean;
  validationErrors: string[];
  calibrationWarnings: string[];
  remodellingIndex: number;
  positiveRemodelling: boolean;
  diameterStenosisPct: number;
  areaStenosisPct: number | null;
  lowAttenuationPlaque: boolean;
  dominantComposition: 'Lipid-rich / Necrotic Core (<30 HU)' | 'Fibro-fatty / Fibrous (30–130 HU)' | 'Calcified (>130 HU)';
  hrpFeatureCount: number;
  hrpFeaturesPresent: string[];
  qualifiesForCadRadsHrpModifier: boolean;
  segmentInvolvementScore: number | null;
  segmentStenosisScore: number | null;
  interpretationSummary: string;
}

export function calculateCoronaryPlaqueCharacterisation(
  input: CoronaryPlaqueInput
): CoronaryPlaqueResult {
  const validationErrors: string[] = [];
  const calibrationWarnings: string[] = [];

  if (input.referenceVesselOuterDiameterMm <= 0 || input.lesionVesselOuterDiameterMm <= 0) {
    validationErrors.push('Vessel outer diameters must be > 0 mm.');
  }
  if (input.referenceLumenDiameterMm <= 0 || input.minimalLumenDiameterMm < 0) {
    validationErrors.push('Reference lumen diameter must be > 0 mm and MLD >= 0 mm.');
  }
  if (input.minimalLumenDiameterMm > input.referenceLumenDiameterMm * 1.2) {
    validationErrors.push('Minimal lumen diameter cannot substantially exceed reference lumen diameter.');
  }
  if (input.spatialHuCalibrationVerified === false) {
    calibrationWarnings.push(CT_CALIBRATION_LOCKOUT_BANNER);
  }

  const remodellingIndex =
    input.referenceVesselOuterDiameterMm > 0
      ? roundTo(input.lesionVesselOuterDiameterMm / input.referenceVesselOuterDiameterMm, 2)
      : 0;
  const positiveRemodelling = remodellingIndex >= 1.1;

  const rawDs =
    input.referenceLumenDiameterMm > 0
      ? (1 - input.minimalLumenDiameterMm / input.referenceLumenDiameterMm) * 100
      : 0;
  const diameterStenosisPct = roundTo(Math.max(0, Math.min(100, rawDs)), 1);

  let areaStenosisPct: number | null = null;
  if (
    typeof input.minimalLumenAreaMm2 === 'number' &&
    typeof input.referenceLumenAreaMm2 === 'number' &&
    input.referenceLumenAreaMm2 > 0
  ) {
    const rawAs = (1 - input.minimalLumenAreaMm2 / input.referenceLumenAreaMm2) * 100;
    areaStenosisPct = roundTo(Math.max(0, Math.min(100, rawAs)), 1);
  }

  const lowAttenuationPlaque = input.meanPlaqueAttenuationHu < 30;
  const dominantComposition: CoronaryPlaqueResult['dominantComposition'] =
    input.meanPlaqueAttenuationHu < 30
      ? 'Lipid-rich / Necrotic Core (<30 HU)'
      : input.meanPlaqueAttenuationHu <= 130
      ? 'Fibro-fatty / Fibrous (30–130 HU)'
      : 'Calcified (>130 HU)';

  const hrpFeaturesPresent: string[] = [];
  if (positiveRemodelling) hrpFeaturesPresent.push(`Positive remodelling (RI ${remodellingIndex} ≥ 1.10)`);
  if (lowAttenuationPlaque) {
    hrpFeaturesPresent.push(`Low-attenuation plaque (${input.meanPlaqueAttenuationHu} HU < 30 HU)`);
  }
  if (input.spottyCalcificationPresent) {
    hrpFeaturesPresent.push('Spotty calcification (<3 mm focal calcium)');
  }
  if (input.napkinRingSignPresent) {
    hrpFeaturesPresent.push('Napkin-ring sign (low-HU core with higher-HU rim)');
  }

  const hrpFeatureCount = hrpFeaturesPresent.length;
  const qualifiesForCadRadsHrpModifier = hrpFeatureCount >= 2;

  let segmentInvolvementScore: number | null = null;
  let segmentStenosisScore: number | null = null;
  if (Array.isArray(input.segmentStenosisGrades) && input.segmentStenosisGrades.length > 0) {
    segmentInvolvementScore = input.segmentStenosisGrades.filter((g) => g > 0).length;
    segmentStenosisScore = input.segmentStenosisGrades.reduce(
      (sum, g) => sum + Math.max(0, Math.min(3, Math.round(g))),
      0
    );
  }

  const interpretationSummary = qualifiesForCadRadsHrpModifier
    ? `High-Risk Plaque (HRP) positive (${hrpFeatureCount}/4 SCCT features): associated with elevated future ACS risk even when luminal stenosis is non-obstructive; triggers CAD-RADS 2.0 '/HRP' modifier and intensive preventive therapy consideration.`
    : `Does not meet CAD-RADS 2.0 HRP modifier threshold (${hrpFeatureCount}/4 features; ≥2 required). Integrate luminal stenosis (${diameterStenosisPct}% DS) with total plaque burden.`;

  return {
    valid: validationErrors.length === 0,
    validationErrors,
    calibrationWarnings,
    remodellingIndex,
    positiveRemodelling,
    diameterStenosisPct,
    areaStenosisPct,
    lowAttenuationPlaque,
    dominantComposition,
    hrpFeatureCount,
    hrpFeaturesPresent,
    qualifiesForCadRadsHrpModifier,
    segmentInvolvementScore,
    segmentStenosisScore,
    interpretationSummary,
  };
}

/* ============================================================================
 * 4. CT-FFR INTERPRETATION ENGINE
 * ========================================================================== */

export interface CtFfrInput {
  proximalCtFfr: number;
  distal2cmCtFfr: number;
  distalVesselTipCtFfr?: number;
  measurementLocation: '2cm_distal_to_stenosis' | 'distal_vessel_tip';
  hasHeavyCalciumBlooming?: boolean;
  hasMotionOrMisregistrationArtefact?: boolean;
  hasPriorStentOrCabg?: boolean;
}

export interface CtFfrResult {
  valid: boolean;
  validationErrors: string[];
  lesionSpecificCtFfr: number;
  deltaCtFfr: number;
  cadRadsIschaemiaModifier: CadRadsIschaemiaModifier;
  category:
    | 'Negative (>0.80 — Unlikely lesion-specific ischaemia)'
    | 'Borderline / Grey Zone (0.76–0.80)'
    | 'Positive (≤0.75 — Lesion-specific ischaemia likely)';
  clinicalInterpretation: string;
  methodologicalWarnings: string[];
}

export function interpretCtFfr(input: CtFfrInput): CtFfrResult {
  const validationErrors: string[] = [];
  const methodologicalWarnings: string[] = [];

  if (!Number.isFinite(input.proximalCtFfr) || input.proximalCtFfr <= 0 || input.proximalCtFfr > 1.05) {
    validationErrors.push('Proximal CT-FFR must be between 0.01 and 1.00.');
  }
  if (!Number.isFinite(input.distal2cmCtFfr) || input.distal2cmCtFfr <= 0 || input.distal2cmCtFfr > 1.05) {
    validationErrors.push('Distal CT-FFR must be between 0.01 and 1.00.');
  }

  const lesionSpecificCtFfr = roundTo(input.distal2cmCtFfr, 2);
  const deltaCtFfr = roundTo(Math.max(0, input.proximalCtFfr - input.distal2cmCtFfr), 2);

  if (input.measurementLocation === 'distal_vessel_tip') {
    methodologicalWarnings.push(
      'Measurement-location pitfall: CT-FFR should be sampled ~2 cm distal to the focal stenosis, NOT at the extreme distal vessel tip, where diffuse atherosclerosis and small vessel calibre cause gradual pressure drift and false-positive values.'
    );
  }
  if (
    typeof input.distalVesselTipCtFfr === 'number' &&
    input.distal2cmCtFfr > 0.8 &&
    input.distalVesselTipCtFfr <= 0.8
  ) {
    methodologicalWarnings.push(
      `Distal drift pattern: 2 cm post-stenosis CT-FFR is ${roundTo(input.distal2cmCtFfr, 2)} (>0.80) while vessel tip is ${roundTo(input.distalVesselTipCtFfr, 2)}, indicating diffuse vessel tapering/atherosclerosis rather than a focal flow-limiting lesion.`
    );
  }
  if (input.hasHeavyCalciumBlooming) {
    methodologicalWarnings.push(
      'Heavy coronary calcification causes blooming artefact that can underestimate lumen area and reduce CT-FFR specificity.'
    );
  }
  if (input.hasMotionOrMisregistrationArtefact) {
    methodologicalWarnings.push(
      'Motion or step-misregistration artefact degrades 3D coronary lumen segmentation and may render CT-FFR unreliable or rejected.'
    );
  }
  if (input.hasPriorStentOrCabg) {
    methodologicalWarnings.push(
      'Standard commercial CT-FFR validation has important limitations in stented segments, bypass grafts, acute coronary syndromes, and anomalous coronary origins.'
    );
  }

  let category: CtFfrResult['category'];
  let cadRadsIschaemiaModifier: CadRadsIschaemiaModifier;
  let clinicalInterpretation: string;

  if (lesionSpecificCtFfr > 0.8) {
    category = 'Negative (>0.80 — Unlikely lesion-specific ischaemia)';
    cadRadsIschaemiaModifier = 'I-';
    clinicalInterpretation =
      'Lesion-specific CT-FFR >0.80 strongly argues against haemodynamically significant focal ischaemia (high negative predictive value in NXT / PLATFORM / ADVANCE); favours optimal medical therapy and safe deferral of invasive angiography.';
  } else if (lesionSpecificCtFfr >= 0.76) {
    category = 'Borderline / Grey Zone (0.76–0.80)';
    cadRadsIschaemiaModifier = 'I±';
    clinicalInterpretation =
      `Borderline CT-FFR grey zone (0.76–0.80; ΔCT-FFR ${deltaCtFfr.toFixed(2)}): intermediate specificity for invasive FFR ≤0.80. Integrate symptom severity, plaque burden, translesional ΔCT-FFR (≥0.06–0.12 increases likelihood of focal ischaemia), and non-invasive stress testing or invasive FFR if revascularisation is contemplated.`;
  } else {
    category = 'Positive (≤0.75 — Lesion-specific ischaemia likely)';
    cadRadsIschaemiaModifier = 'I+';
    clinicalInterpretation =
      `Lesion-specific CT-FFR ≤0.75 (ΔCT-FFR ${deltaCtFfr.toFixed(2)}) indicates likely haemodynamically significant stenosis; supports invasive coronary angiography (with invasive FFR/iFR confirmation as clinically indicated) alongside GDMT.`;
  }

  return {
    valid: validationErrors.length === 0,
    validationErrors,
    lesionSpecificCtFfr,
    deltaCtFfr,
    cadRadsIschaemiaModifier,
    category,
    clinicalInterpretation,
    methodologicalWarnings,
  };
}

/* ============================================================================
 * 5. TAVI & STRUCTURAL HEART CT PLANNING ENGINE (SCCT 2019)
 * ========================================================================== */

export interface TaviPlanningInput {
  annulusAreaMm2: number;
  annulusPerimeterMm: number;
  annulusDminMm: number;
  annulusDmaxMm: number;
  nominalProsthesisDiameterMm: number;
  valveType: 'balloon_expandable' | 'self_expanding';
  leftMainHeightMm: number;
  rcaHeightMm: number;
  meanSovDiameterMm: number;
  sheathOuterDiameterMm: number;
  minIliofemoralDiameterMm: number;
  measuredInSystole: boolean;
  spatialCalibrationVerified?: boolean;
}

export interface TaviPlanningResult {
  valid: boolean;
  validationErrors: string[];
  calibrationWarnings: string[];
  areaDerivedDiameterMm: number;
  perimeterDerivedDiameterMm: number;
  eccentricityIndex: number;
  prosthesisAreaMm2: number;
  prosthesisPerimeterMm: number;
  areaOversizingPct: number;
  perimeterOversizingPct: number;
  sheathToFemoralArteryRatio: number;
  coronaryObstructionRisk: 'Low' | 'Borderline — Evaluate Closely' | 'High — Specialist Review Mandatory';
  iliofemoralAccessAssessment: string;
  safetyAlerts: string[];
  sizingSummary: string;
}

export function calculateTaviStructuralPlanning(input: TaviPlanningInput): TaviPlanningResult {
  const validationErrors: string[] = [];
  const calibrationWarnings: string[] = [];
  const safetyAlerts: string[] = [];

  if (input.annulusAreaMm2 <= 0 || input.annulusPerimeterMm <= 0) {
    validationErrors.push('Annulus area and perimeter must be > 0.');
  }
  if (input.annulusDminMm <= 0 || input.annulusDmaxMm <= 0 || input.annulusDminMm > input.annulusDmaxMm) {
    validationErrors.push('Annulus Dmin and Dmax must be > 0 with Dmin <= Dmax.');
  }
  if (input.nominalProsthesisDiameterMm <= 0) {
    validationErrors.push('Nominal prosthesis diameter must be > 0 mm.');
  }
  if (input.sheathOuterDiameterMm <= 0 || input.minIliofemoralDiameterMm <= 0) {
    validationErrors.push('Sheath outer diameter and minimum iliofemoral lumen diameter must be > 0 mm.');
  }

  if (input.spatialCalibrationVerified === false) {
    calibrationWarnings.push(CT_CALIBRATION_LOCKOUT_BANNER);
  }
  if (!input.measuredInSystole) {
    safetyAlerts.push(
      'CRITICAL PHASE WARNING: Aortic annulus sizing must be performed in mid-systole (typically 30%–40% R-R interval) when annular area and perimeter are largest; diastolic measurements risk prosthesis undersizing and paravalvular regurgitation.'
    );
  }

  const areaDerivedDiameterMm = roundTo(2 * Math.sqrt(input.annulusAreaMm2 / Math.PI), 2);
  const perimeterDerivedDiameterMm = roundTo(input.annulusPerimeterMm / Math.PI, 2);
  const eccentricityIndex =
    input.annulusDmaxMm > 0 ? roundTo(1 - input.annulusDminMm / input.annulusDmaxMm, 3) : 0;

  const prosthesisAreaMm2 = roundTo(Math.PI * (input.nominalProsthesisDiameterMm / 2) ** 2, 1);
  const prosthesisPerimeterMm = roundTo(Math.PI * input.nominalProsthesisDiameterMm, 1);

  const areaOversizingPct = roundTo(
    ((prosthesisAreaMm2 / input.annulusAreaMm2) - 1) * 100,
    1
  );
  const perimeterOversizingPct = roundTo(
    ((prosthesisPerimeterMm / input.annulusPerimeterMm) - 1) * 100,
    1
  );

  const sheathToFemoralArteryRatio = roundTo(
    input.sheathOuterDiameterMm / input.minIliofemoralDiameterMm,
    2
  );

  // Oversizing safety checks
  if (input.valveType === 'balloon_expandable') {
    if (areaOversizingPct > 20) {
      safetyAlerts.push(
        `Excessive balloon-expandable area oversizing (${areaOversizingPct}% > 20%): elevated risk of aortic annular rupture, particularly if LVOT/annular calcification is present.`
      );
    } else if (areaOversizingPct < 0) {
      safetyAlerts.push(
        `Balloon-expandable prosthesis undersizing (${areaOversizingPct}%): elevated risk of paravalvular leak or valve embolisation.`
      );
    }
  } else {
    if (perimeterOversizingPct < 10) {
      safetyAlerts.push(
        `Low self-expanding perimeter oversizing (${perimeterOversizingPct}% < 10%): check manufacturer sizing chart for paravalvular leak risk.`
      );
    } else if (perimeterOversizingPct > 30) {
      safetyAlerts.push(
        `High self-expanding perimeter oversizing (${perimeterOversizingPct}% > 30%): check conduction disturbance and sinus sequestration risk.`
      );
    }
  }

  // Coronary ostial obstruction checks
  const minCoronaryHeight = Math.min(input.leftMainHeightMm, input.rcaHeightMm);
  let coronaryObstructionRisk: TaviPlanningResult['coronaryObstructionRisk'] = 'Low';
  if (minCoronaryHeight < 10 || input.meanSovDiameterMm < 28) {
    coronaryObstructionRisk = 'High — Specialist Review Mandatory';
    safetyAlerts.push(
      `HIGH CORONARY OBSTRUCTION RISK: Minimum coronary height ${minCoronaryHeight} mm (<10 mm) and/or narrow Sinus of Valsalva ${input.meanSovDiameterMm} mm (<28–30 mm); evaluate leaflet length, virtual transcatheter heart valve-to-coronary (VTC) distance, and coronary protection/BASILICA.`
    );
  } else if (minCoronaryHeight < 12 || input.meanSovDiameterMm < 30) {
    coronaryObstructionRisk = 'Borderline — Evaluate Closely';
    safetyAlerts.push(
      `Borderline coronary clearance (min ostial height ${minCoronaryHeight} mm; mean SoV ${input.meanSovDiameterMm} mm): correlate with leaflet calcification and valve-to-coronary geometry.`
    );
  }

  // Iliofemoral SFAR assessment
  let iliofemoralAccessAssessment =
    `SFAR ${sheathToFemoralArteryRatio.toFixed(2)} (≤1.05): favourable transfemoral lumen calibre (also verify absence of severe circumferential calcification and extreme tortuosity).`;
  if (sheathToFemoralArteryRatio > 1.05) {
    iliofemoralAccessAssessment =
      `Elevated SFAR ${sheathToFemoralArteryRatio.toFixed(2)} (>1.05): significantly higher risk of major iliofemoral vascular complication; evaluate lower-profile delivery systems, intravascular lithotripsy, or alternative access (transaxillary/transcarotid).`;
    safetyAlerts.push(iliofemoralAccessAssessment);
  }

  if (eccentricityIndex > 0.25) {
    safetyAlerts.push(
      `Markedly elliptical annulus (Eccentricity Index ${eccentricityIndex.toFixed(3)} > 0.25): rely on 3D area/perimeter-derived sizing rather than single-plane diameters.`
    );
  }

  const sizingSummary =
    input.valveType === 'balloon_expandable'
      ? `Balloon-expandable reference: Area-derived diameter ${areaDerivedDiameterMm.toFixed(2)} mm; Area oversizing ${areaOversizingPct.toFixed(1)}% (typical educational target ~5%–15%, always confirm vendor IFU).`
      : `Self-expanding reference: Perimeter-derived diameter ${perimeterDerivedDiameterMm.toFixed(2)} mm; Perimeter oversizing ${perimeterOversizingPct.toFixed(1)}% (typical educational target ~10%–25%, always confirm vendor IFU).`;

  return {
    valid: validationErrors.length === 0,
    validationErrors,
    calibrationWarnings,
    areaDerivedDiameterMm,
    perimeterDerivedDiameterMm,
    eccentricityIndex,
    prosthesisAreaMm2,
    prosthesisPerimeterMm,
    areaOversizingPct,
    perimeterOversizingPct,
    sheathToFemoralArteryRatio,
    coronaryObstructionRisk,
    iliofemoralAccessAssessment,
    safetyAlerts,
    sizingSummary,
  };
}

/* ============================================================================
 * 6. RADIATION DOSE & CONTRAST SAFETY LABORATORY ENGINE
 * ========================================================================== */

export interface CtRadiationContrastInput {
  dlpMgyCm: number;
  kFactorMsvPerMgyCm?: number;
  contrastVolumeMl: number;
  iodineConcentrationMgIml: number;
  injectionFlowRateMlPerSec: number;
  eGfrMlMin173m2: number;
  /** Premedication safety checks */
  heartRateBpm?: number;
  systolicBpMmHg?: number;
  severeAsthmaOrDecompensatedHf?: boolean;
  secondOrThirdDegreeAvBlock?: boolean;
  recentPde5InhibitorUse?: boolean;
  severeAorticStenosis?: boolean;
}

export interface CtRadiationContrastResult {
  valid: boolean;
  validationErrors: string[];
  effectiveDoseStandardMsv: number;
  effectiveDoseContemporaryHighKNoteMsv: number;
  kFactorUsed: number;
  radiationTier: 'Ultra-low (<1 mSv)' | 'Low / Contemporary Target (1–5 mSv)' | 'Moderate (5–10 mSv)' | 'Elevated (>10 mSv — Audit Protocol)';
  totalIodineLoadGrams: number;
  iodineDeliveryRateGramsPerSec: number;
  idrAssessment: string;
  contrastToEgfrRatio: number;
  ciAkiRiskTier: 'Low (V/eGFR ≤ 3.0)' | 'Borderline / Caution (V/eGFR 3.0–3.7)' | 'Elevated CI-AKI Risk (V/eGFR > 3.7 or eGFR < 30)';
  premedicationSafetyFlags: string[];
}

export function calculateCtRadiationAndContrastSafety(
  input: CtRadiationContrastInput
): CtRadiationContrastResult {
  const validationErrors: string[] = [];
  const premedicationSafetyFlags: string[] = [];

  if (!Number.isFinite(input.dlpMgyCm) || input.dlpMgyCm < 0) {
    validationErrors.push('DLP must be >= 0 mGy·cm.');
  }
  if (!Number.isFinite(input.contrastVolumeMl) || input.contrastVolumeMl < 0) {
    validationErrors.push('Contrast volume must be >= 0 mL.');
  }
  if (!Number.isFinite(input.iodineConcentrationMgIml) || input.iodineConcentrationMgIml <= 0) {
    validationErrors.push('Iodine concentration must be > 0 mgI/mL.');
  }
  if (!Number.isFinite(input.injectionFlowRateMlPerSec) || input.injectionFlowRateMlPerSec <= 0) {
    validationErrors.push('Injection flow rate must be > 0 mL/s.');
  }
  if (!Number.isFinite(input.eGfrMlMin173m2) || input.eGfrMlMin173m2 <= 0) {
    validationErrors.push('eGFR must be > 0 mL/min/1.73 m².');
  }

  const kFactorUsed = input.kFactorMsvPerMgyCm ?? CT_DEFAULT_THORACIC_K_FACTOR;
  const effectiveDoseStandardMsv = roundTo(input.dlpMgyCm * kFactorUsed, 2);
  const effectiveDoseContemporaryHighKNoteMsv = roundTo(
    input.dlpMgyCm * CT_CONTEMPORARY_HIGH_K_FACTOR,
    2
  );

  let radiationTier: CtRadiationContrastResult['radiationTier'] =
    'Low / Contemporary Target (1–5 mSv)';
  if (effectiveDoseStandardMsv < 1.0) {
    radiationTier = 'Ultra-low (<1 mSv)';
  } else if (effectiveDoseStandardMsv <= 5.0) {
    radiationTier = 'Low / Contemporary Target (1–5 mSv)';
  } else if (effectiveDoseStandardMsv <= 10.0) {
    radiationTier = 'Moderate (5–10 mSv)';
  } else {
    radiationTier = 'Elevated (>10 mSv — Audit Protocol)';
  }

  const totalIodineLoadGrams = roundTo(
    (input.contrastVolumeMl * input.iodineConcentrationMgIml) / 1000,
    2
  );
  const iodineDeliveryRateGramsPerSec = roundTo(
    (input.injectionFlowRateMlPerSec * input.iodineConcentrationMgIml) / 1000,
    2
  );

  const idrAssessment =
    iodineDeliveryRateGramsPerSec < 1.5
      ? `Suboptimal IDR (${iodineDeliveryRateGramsPerSec.toFixed(2)} gI/s < 1.5 gI/s): risk of inadequate coronary arterial opacification (<300–350 HU).`
      : iodineDeliveryRateGramsPerSec <= 2.2
      ? `Optimal coronary CTA IDR (${iodineDeliveryRateGramsPerSec.toFixed(2)} gI/s; typical target 1.5–2.2 gI/s for diagnostic >350 HU lumen enhancement).`
      : `High IDR (${iodineDeliveryRateGramsPerSec.toFixed(2)} gI/s > 2.2 gI/s): ensure appropriate 18G–20G antecubital IV access to minimise extravasation risk.`;

  const contrastToEgfrRatio = roundTo(input.contrastVolumeMl / input.eGfrMlMin173m2, 2);
  let ciAkiRiskTier: CtRadiationContrastResult['ciAkiRiskTier'] = 'Low (V/eGFR ≤ 3.0)';
  if (input.eGfrMlMin173m2 < 30 || contrastToEgfrRatio > 3.7) {
    ciAkiRiskTier = 'Elevated CI-AKI Risk (V/eGFR > 3.7 or eGFR < 30)';
  } else if (contrastToEgfrRatio > 3.0) {
    ciAkiRiskTier = 'Borderline / Caution (V/eGFR 3.0–3.7)';
  }

  if (input.severeAsthmaOrDecompensatedHf) {
    premedicationSafetyFlags.push(
      'BETA-BLOCKER CAUTION / CONTRAINDICATION: Active bronchospastic asthma or decompensated heart failure — avoid non-selective beta-blockers; evaluate ivabradine or institutional alternative rate-control protocol.'
    );
  }
  if (input.secondOrThirdDegreeAvBlock) {
    premedicationSafetyFlags.push(
      'BETA-BLOCKER CONTRAINDICATION: 2nd- or 3rd-degree AV block without functioning pacemaker — do NOT administer beta-blockers.'
    );
  }
  if (typeof input.systolicBpMmHg === 'number' && input.systolicBpMmHg < 90) {
    premedicationSafetyFlags.push(
      `HYPOTENSION ALERT (SBP ${input.systolicBpMmHg} mmHg < 90 mmHg): Withhold sublingual nitroglycerin (GTN) and exercise caution with IV beta-blockers.`
    );
  }
  if (input.recentPde5InhibitorUse) {
    premedicationSafetyFlags.push(
      'SUBLINGUAL GTN CONTRAINDICATED: Recent PDE-5 inhibitor use (sildenafil/vardenafil ≤24 h, tadalafil ≤48 h) risks severe refractory hypotension.'
    );
  }
  if (input.severeAorticStenosis) {
    premedicationSafetyFlags.push(
      'SEVERE AORTIC STENOSIS CAUTION: Sublingual GTN may precipitate precipitous hypotension and syncope; omit GTN in severe symptomatic aortic stenosis / TAVI planning protocols.'
    );
  }
  if (typeof input.heartRateBpm === 'number' && input.heartRateBpm > 65) {
    premedicationSafetyFlags.push(
      `Heart rate ${input.heartRateBpm} bpm (>65 bpm): Optimal motion-free prospective ECG-gated CCTA typically targets <60–65 bpm unless dual-source/high-pitch acquisition is available.`
    );
  }

  return {
    valid: validationErrors.length === 0,
    validationErrors,
    effectiveDoseStandardMsv,
    effectiveDoseContemporaryHighKNoteMsv,
    kFactorUsed,
    radiationTier,
    totalIodineLoadGrams,
    iodineDeliveryRateGramsPerSec,
    idrAssessment,
    contrastToEgfrRatio,
    ciAkiRiskTier,
    premedicationSafetyFlags,
  };
}

/* ============================================================================
 * 7. CONSTRUCTED EDUCATIONAL PRESETS (EXPLICIT NON-CLINICAL DISCLOSURE)
 * ========================================================================== */

export const CONSTRUCTED_CT_CALCULATION_PRESETS = {
  disclosure: CT_CONSTRUCTED_NUMERICAL_DISCLOSURE,
  agatstonModerateCase: {
    label: 'Constructed Moderate CAC (3 vessels, 1 excluded <130 HU)',
    input: {
      lesions: [
        { id: 'L1', vessel: 'LAD' as const, areaMm2: 24, peakHu: 420 }, // 96
        { id: 'L2', vessel: 'LAD' as const, areaMm2: 18, peakHu: 260 }, // 36
        { id: 'L3', vessel: 'RCA' as const, areaMm2: 22, peakHu: 340 }, // 66
        { id: 'L4', vessel: 'LCx' as const, areaMm2: 12, peakHu: 165 }, // 12
        { id: 'L5', vessel: 'LM' as const, areaMm2: 15, peakHu: 112 },  // excluded (<130 HU)
      ],
      sliceThicknessMm: 3.0,
      tubeVoltageKvp: 120,
      isConstructedEducationalInput: true,
    },
  },
  cadRadsModerateHrpIPlus: {
    label: 'Constructed CAD-RADS 3/P2/HRP/I+ (Moderate LAD + HRP + Positive CT-FFR)',
    input: {
      maxStenosisPct: 60,
      leftMainStenosisPct: 0,
      threeVesselObstructiveGe70: false,
      cacAgatstonScore: 210,
      highRiskPlaqueFeatureCount: 3,
      ischaemiaModifier: 'I+' as const,
      presentationSetting: 'stable_chest_pain' as const,
    },
  },
  taviStandardBalloonExpandable: {
    label: 'Constructed TAVI Annulus (452 mm², 76 mm perimeter, 26 mm BEV)',
    input: {
      annulusAreaMm2: 452,
      annulusPerimeterMm: 76,
      annulusDminMm: 21.5,
      annulusDmaxMm: 26.8,
      nominalProsthesisDiameterMm: 26,
      valveType: 'balloon_expandable' as const,
      leftMainHeightMm: 13.5,
      rcaHeightMm: 15.0,
      meanSovDiameterMm: 32.5,
      sheathOuterDiameterMm: 6.0,
      minIliofemoralDiameterMm: 6.8,
      measuredInSystole: true,
    },
  },
  radiationContrastStandardCcta: {
    label: 'Constructed Prospective Axial CCTA (DLP 180 mGy·cm, 70 mL @ 370 mgI/mL)',
    input: {
      dlpMgyCm: 180,
      kFactorMsvPerMgyCm: 0.014,
      contrastVolumeMl: 70,
      iodineConcentrationMgIml: 370,
      injectionFlowRateMlPerSec: 5.0,
      eGfrMlMin173m2: 68,
      heartRateBpm: 58,
      systolicBpMmHg: 124,
    },
  },
};
