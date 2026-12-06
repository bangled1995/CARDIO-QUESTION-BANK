/**
 * Cardiology Masterclass — Phase 5D: Pulmonary Hypertension Haemodynamic Classification
 * & Acute Vasoreactivity Assessment Engine
 *
 * Implements verified 2022 ESC/ERS Guidelines for the Diagnosis and Treatment of
 * Pulmonary Hypertension (Humbert et al., Eur Heart J 2022; doi:10.1093/eurheartj/ehac237)
 * reaffirmed by the 7th World Symposium on Pulmonary Hypertension (Kovacs et al., ERJ 2024;
 * doi:10.1183/13993003.01324-2024).
 */

export type PhHaemodynamicPhenotype =
  | 'No Pulmonary Hypertension (Normal resting mPAP ≤20 mmHg)'
  | 'Pre-capillary Pulmonary Hypertension'
  | 'Isolated Post-capillary Pulmonary Hypertension (IpcPH)'
  | 'Combined Post- and Pre-capillary Pulmonary Hypertension (CpcPH)'
  | 'Unclassified Pulmonary Hypertension';

export interface PhClassificationInput {
  mpapMmHg: number;
  pawpMmHg: number;
  pvrWu: number;
  /** Mandatory measurement-quality gate: user must confirm wedge validity before classifying PH */
  wedgeValidityConfirmed: boolean;
  zeroingVerified?: boolean;
  /** Optional clinical group context to explicitly separate haemodynamic pattern from WHO Group 1–5 */
  suspectedClinicalContext?:
    | 'Unspecified'
    | 'WHO Group 1 (PAH)'
    | 'WHO Group 2 (Left heart disease)'
    | 'WHO Group 3 (Lung disease / hypoxia)'
    | 'WHO Group 4 (CTEPH / PA obstructions)'
    | 'WHO Group 5 (Unclear / multifactorial)'
    | 'High-output / hyperdynamic state';
}

export interface PhClassificationResult {
  guidelineVersion: '2022 ESC/ERS PH Guidelines (reaffirmed 7th WSPH 2024)';
  classificationPermitted: boolean;
  blockedReason?: string;
  phenotype: PhHaemodynamicPhenotype | 'Deferred — Verify Wedge Pressure Validity First';
  criteriaSummary: string;
  clinicalGroupDistinction: string[];
  diagnosticGuardrails: string[];
}

export function classifyPulmonaryHaemodynamics(
  input: PhClassificationInput
): PhClassificationResult {
  const { mpapMmHg, pawpMmHg, pvrWu, wedgeValidityConfirmed } = input;
  if (!Number.isFinite(mpapMmHg) || !Number.isFinite(pawpMmHg) || !Number.isFinite(pvrWu)) {
    throw new Error('mPAP, PAWP, and PVR must be finite numbers.');
  }
  if (mpapMmHg <= 0 || mpapMmHg > 160) {
    throw new Error('mPAP must be > 0 and <= 160 mmHg.');
  }
  if (pawpMmHg < 0 || pawpMmHg > 60) {
    throw new Error('PAWP must be between 0 and 60 mmHg.');
  }
  if (pvrWu < -5 || pvrWu > 40) {
    throw new Error('PVR value is outside plausible clinical bounds.');
  }

  const guardrails = [
    'Haemodynamic phenotype does NOT equal a WHO clinical group diagnosis — never diagnose PAH (Group 1) solely from a pre-capillary haemodynamic profile.',
    'Do NOT automatically initiate PAH-specific vasodilator therapy based solely on haemodynamic classification; comprehensive clinical phenotyping (V/Q scan, PFTs, HRCT, echo, autoimmune/HIV/portal work-up) is mandatory.',
    'Do NOT automatically substitute LVEDP for PAWP in every scenario — PAWP reflects mean left atrial pressure across the cardiac cycle (crucial in mitral stenosis, mitral regurgitation, and stiff LA syndrome).',
  ];

  if (!wedgeValidityConfirmed) {
    return {
      guidelineVersion: '2022 ESC/ERS PH Guidelines (reaffirmed 7th WSPH 2024)',
      classificationPermitted: false,
      blockedReason:
        'Measurement quality gate: verify PAWP waveform morphology, West Zone 3 position, transducer zeroing, and absence of under-/over-wedging before classifying pulmonary hypertension.',
      phenotype: 'Deferred — Verify Wedge Pressure Validity First',
      criteriaSummary: 'Classification locked until wedge pressure validity is explicitly confirmed.',
      clinicalGroupDistinction: [],
      diagnosticGuardrails: guardrails,
    };
  }

  if (pvrWu < 0) {
    return {
      guidelineVersion: '2022 ESC/ERS PH Guidelines (reaffirmed 7th WSPH 2024)',
      classificationPermitted: false,
      blockedReason:
        'Negative PVR detected (mPAP < PAWP): artefactual wedge or PA pressure suspected — re-check catheter position and zeroing before classification.',
      phenotype: 'Deferred — Verify Wedge Pressure Validity First',
      criteriaSummary: 'Negative PVR flagged for review; never silently corrected.',
      clinicalGroupDistinction: [],
      diagnosticGuardrails: guardrails,
    };
  }

  let phenotype: PhHaemodynamicPhenotype;
  let criteriaSummary: string;
  let clinicalGroupDistinction: string[];

  if (mpapMmHg <= 20) {
    phenotype = 'No Pulmonary Hypertension (Normal resting mPAP ≤20 mmHg)';
    criteriaSummary = `mPAP ${mpapMmHg.toFixed(1)} mmHg (≤20 mmHg) excludes resting pulmonary hypertension per 2022 ESC/ERS criteria.`;
    clinicalGroupDistinction = [
      'If unexplained exertional dyspnoea persists with borderline mPAP (18–20 mmHg) or risk factors, consider exercise RHC (mPAP/CO slope >3, PAWP/CO slope >2).',
    ];
  } else if (pawpMmHg <= 15 && pvrWu > 2) {
    phenotype = 'Pre-capillary Pulmonary Hypertension';
    criteriaSummary = `mPAP ${mpapMmHg.toFixed(1)} (>20 mmHg), PAWP ${pawpMmHg.toFixed(1)} (≤15 mmHg), PVR ${pvrWu.toFixed(2)} (>2 WU).`;
    clinicalGroupDistinction = [
      'Differential includes WHO Group 1 (PAH), Group 3 (chronic lung disease/hypoxia), Group 4 (CTEPH — exclude with V/Q scan), and Group 5 (multifactorial).',
      'Also evaluate for occult left heart disease (HFpEF) if PAWP is borderline 13–15 mmHg with metabolic risk factors (consider fluid challenge or exercise RHC).',
    ];
  } else if (pawpMmHg > 15 && pvrWu <= 2) {
    phenotype = 'Isolated Post-capillary Pulmonary Hypertension (IpcPH)';
    criteriaSummary = `mPAP ${mpapMmHg.toFixed(1)} (>20 mmHg), PAWP ${pawpMmHg.toFixed(1)} (>15 mmHg), PVR ${pvrWu.toFixed(2)} (≤2 WU).`;
    clinicalGroupDistinction = [
      'Characteristic of WHO Group 2 (left heart disease: HFrEF, HFpEF, mitral/aortic valvular disease, or restrictive cardiomyopathy).',
      'Primary management targets underlying left heart disease and volume unloading; PAH-targeted therapies are NOT recommended.',
    ];
  } else if (pawpMmHg > 15 && pvrWu > 2) {
    phenotype = 'Combined Post- and Pre-capillary Pulmonary Hypertension (CpcPH)';
    criteriaSummary = `mPAP ${mpapMmHg.toFixed(1)} (>20 mmHg), PAWP ${pawpMmHg.toFixed(1)} (>15 mmHg), PVR ${pvrWu.toFixed(2)} (>2 WU).`;
    clinicalGroupDistinction = [
      'Reflects left heart disease (WHO Group 2) with superimposed pulmonary vascular remodelling (or severe PVR >5 WU prognostic phenotype).',
      'Requires referral to an expert PH centre; routine PAH-specific drug therapy is generally NOT recommended outside specialised trials/expert consensus.',
    ];
  } else {
    // mPAP > 20, PAWP <= 15, PVR <= 2
    phenotype = 'Unclassified Pulmonary Hypertension';
    criteriaSummary = `mPAP ${mpapMmHg.toFixed(1)} (>20 mmHg), PAWP ${pawpMmHg.toFixed(1)} (≤15 mmHg), PVR ${pvrWu.toFixed(2)} (≤2 WU).`;
    clinicalGroupDistinction = [
      'Classic profile of high-flow / hyperdynamic circulation (liver cirrhosis/portopulmonary hyperdynamic state, anaemia, thyrotoxicosis, AV fistula, left-to-right intracardiac shunt) or early pulmonary vascular/left heart disease.',
      'Evaluate cardiac output, oximetry shunt run, and underlying systemic cause rather than diagnosing PAH.',
    ];
  }

  return {
    guidelineVersion: '2022 ESC/ERS PH Guidelines (reaffirmed 7th WSPH 2024)',
    classificationPermitted: true,
    phenotype,
    criteriaSummary,
    clinicalGroupDistinction,
    diagnosticGuardrails: guardrails,
  };
}

/* ============================================================================
 * ACUTE PULMONARY VASOREACTIVITY ASSESSMENT (2022 ESC/ERS / SITBON CRITERIA)
 * ========================================================================== */

export type VasoreactivityPatientGroup =
  | 'Idiopathic PAH (IPAH)'
  | 'Heritable PAH (HPAH)'
  | 'Drug- or toxin-associated PAH (DPAH)'
  | 'Other PH group (CTD-PAH, CHD-PAH, Group 2, Group 3, Group 4, PVOD)';

export type VasoreactivityAgent =
  | 'Inhaled nitric oxide (10–20 ppm)'
  | 'Inhaled iloprost (5 µg)'
  | 'Intravenous epoprostenol (protocol-titrated)'
  | 'Intravenous adenosine (protocol-specific alternative)';

export interface VasoreactivityInput {
  patientGroup: VasoreactivityPatientGroup;
  agent: VasoreactivityAgent;
  baselineMpapMmHg: number;
  postMpapMmHg: number;
  baselineCoLMin: number;
  postCoLMin: number;
  baselinePawpMmHg: number;
  postPawpMmHg?: number;
}

export interface VasoreactivityResult {
  indicationAppropriate: boolean;
  deltaMpapMmHg: number;
  meetsDropAtLeast10: boolean;
  meetsAbsoluteLe40: boolean;
  meetsCoMaintainedOrIncreased: boolean;
  acutePositiveResponse: boolean;
  interpretation: string;
  safetyWarnings: string[];
}

export function assessAcuteVasoreactivity(input: VasoreactivityInput): VasoreactivityResult {
  const {
    patientGroup,
    baselineMpapMmHg,
    postMpapMmHg,
    baselineCoLMin,
    postCoLMin,
    baselinePawpMmHg,
    postPawpMmHg,
  } = input;

  if (
    !Number.isFinite(baselineMpapMmHg) ||
    !Number.isFinite(postMpapMmHg) ||
    !Number.isFinite(baselineCoLMin) ||
    !Number.isFinite(postCoLMin) ||
    baselineMpapMmHg <= 0 ||
    postMpapMmHg <= 0 ||
    baselineCoLMin <= 0 ||
    postCoLMin <= 0
  ) {
    throw new Error('Valid positive baseline and post-vasodilator mPAP and CO measurements are required.');
  }

  const indicationAppropriate =
    patientGroup === 'Idiopathic PAH (IPAH)' ||
    patientGroup === 'Heritable PAH (HPAH)' ||
    patientGroup === 'Drug- or toxin-associated PAH (DPAH)';

  const deltaMpapMmHg = baselineMpapMmHg - postMpapMmHg;
  const meetsDropAtLeast10 = deltaMpapMmHg >= 10;
  const meetsAbsoluteLe40 = postMpapMmHg <= 40;
  // Tolerance of -0.05 L/min for measurement precision on "unchanged or increased" CO
  const meetsCoMaintainedOrIncreased = postCoLMin >= baselineCoLMin - 0.05;

  const acutePositiveResponse =
    indicationAppropriate &&
    meetsDropAtLeast10 &&
    meetsAbsoluteLe40 &&
    meetsCoMaintainedOrIncreased;

  const safetyWarnings: string[] = [
    'An acute positive vasoreactivity response does NOT equate to confirmed long-term calcium-channel blocker (CCB) responsiveness (~50% of acute responders lose response at 1 year — mandatory repeat RHC at 3–4 months).',
    'NEVER initiate empirical high-dose CCB therapy in unselected PH patients or in acute non-responders (risk of severe systemic hypotension and RV failure).',
  ];

  if (!indicationAppropriate) {
    safetyWarnings.unshift(
      `Vasoreactivity testing for CCB selection is recommended ONLY in IPAH, HPAH, and DPAH (2022 ESC/ERS Class I). In "${patientGroup}", acute vasodilator challenge can precipitate pulmonary oedema (especially PVOD or Group 2 LHD) and does NOT identify CCB responders.`
    );
  }
  if (baselinePawpMmHg > 15 || (postPawpMmHg !== undefined && postPawpMmHg > 18)) {
    safetyWarnings.push(
      'Elevated baseline or rising post-challenge PAWP (>15–18 mmHg): strongly suspect left heart disease or pulmonary veno-occlusive disease (PVOD); halt pulmonary vasodilator challenge to avoid acute pulmonary oedema.'
    );
  }

  let interpretation: string;
  if (!indicationAppropriate) {
    interpretation = 'Not indicated for CCB responsiveness assessment in this PH clinical subgroup.';
  } else if (acutePositiveResponse) {
    interpretation = `POSITIVE acute vasoreactivity response: mPAP fell by ${deltaMpapMmHg.toFixed(1)} mmHg (≥10 mmHg) to ${postMpapMmHg.toFixed(1)} mmHg (≤40 mmHg) with CO maintained/increased (${baselineCoLMin.toFixed(2)} → ${postCoLMin.toFixed(2)} L/min). Eligible for cautious, closely monitored high-dose CCB trial with mandatory reassessment (including repeat RHC) at 3–4 months.`;
  } else {
    interpretation = `NEGATIVE acute vasoreactivity response (ΔmPAP = ${deltaMpapMmHg.toFixed(1)} mmHg, post-mPAP = ${postMpapMmHg.toFixed(1)} mmHg, CO ${baselineCoLMin.toFixed(2)} → ${postCoLMin.toFixed(2)} L/min). High-dose CCBs are NOT indicated.`;
  }

  return {
    indicationAppropriate,
    deltaMpapMmHg,
    meetsDropAtLeast10,
    meetsAbsoluteLe40,
    meetsCoMaintainedOrIncreased,
    acutePositiveResponse,
    interpretation,
    safetyWarnings,
  };
}
