/**
 * Cardiology Masterclass — Phase 6: Deterministic Clinical Trial & Diagnostic Statistics Engine
 *
 * Implements all 12 verified deterministic clinical evidence calculators:
 * 1. Relative Risk (RR)
 * 2. Absolute Risk Reduction / Increase (ARR / ARI)
 * 3. Relative Risk Reduction / Increase (RRR / RRI)
 * 4. Number Needed to Treat / Harm (NNT / NNH) — strictly from comparable absolute event risks
 * 5. Odds Ratio (OR) from 2×2 tables
 * 6. Sensitivity
 * 7. Specificity
 * 8. Positive Predictive Value (PPV)
 * 9. Negative Predictive Value (NPV)
 * 10. Positive Likelihood Ratio (LR+)
 * 11. Negative Likelihood Ratio (LR-)
 * 12. Bayesian Post-Test Probability (from pre-test probability and LR)
 *
 * STRICT METHODOLOGICAL SAFEGUARDS:
 * - Zero-denominator protection and strict input domain validation.
 * - NEVER converts a Hazard Ratio (HR) alone directly into NNT without comparable absolute cumulative risks.
 * - NEVER interprets an Odds Ratio (OR) as a Relative Risk (RR), especially when baseline risk is non-rare (>10%).
 * - NEVER fabricates confidence intervals or p-values where raw data are absent.
 */

export interface TreatmentEffectInput {
  /** Number of events in intervention/experimental arm (integer >= 0) */
  interventionEvents: number;
  /** Total participants in intervention/experimental arm (integer > 0) */
  interventionTotal: number;
  /** Number of events in control arm (integer >= 0) */
  controlEvents: number;
  /** Total participants in control arm (integer > 0) */
  controlTotal: number;
  /** Follow-up duration in months (intervention arm) — must match control arm for valid NNT/NNH */
  interventionFollowUpMonths: number;
  /** Follow-up duration in months (control arm) — must match intervention arm for valid NNT/NNH */
  controlFollowUpMonths: number;
}

export interface TreatmentEffectResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  experimentalEventRate?: number; // EER (0..1)
  controlEventRate?: number; // CER (0..1)
  experimentalEventPct?: number; // %
  controlEventPct?: number; // %
  relativeRisk?: number | null; // null if CER == 0
  absoluteRiskDifference?: number; // CER - EER (>0 = ARR benefit, <0 = ARI harm)
  absoluteRiskDifferencePct?: number;
  effectDirection?: 'benefit' | 'harm' | 'no_difference';
  arrPct?: number | null;
  ariPct?: number | null;
  rrrPct?: number | null; // (CER - EER) / CER * 100
  rriPct?: number | null; // (EER - CER) / CER * 100
  nnt?: number | null; // rounded up / ceiling integer or 1-decimal exact noted
  nntExact?: number | null;
  nnh?: number | null;
  nnhExact?: number | null;
  oddsRatio?: number | null;
  orVsRrDivergenceWarning?: string | null;
  followUpLabel?: string;
  formulaAudit: string[];
  methodologicalNotes: string[];
}

export interface DiagnosticAccuracyInput {
  truePositives: number;
  falsePositives: number;
  falseNegatives: number;
  trueNegatives: number;
}

export interface DiagnosticAccuracyResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  total: number;
  prevalence?: number;
  prevalencePct?: number;
  sensitivity?: number | null;
  sensitivityPct?: number | null;
  specificity?: number | null;
  specificityPct?: number | null;
  ppv?: number | null;
  ppvPct?: number | null;
  npv?: number | null;
  npvPct?: number | null;
  lrPositive?: number | null;
  lrNegative?: number | null;
  oddsRatioDiagnostic?: number | null;
  formulaAudit: string[];
}

export interface BayesianUpdateInput {
  /** Pre-test probability in percent (0 < p < 100) */
  preTestProbabilityPct: number;
  /** Positive or Negative Likelihood Ratio (> 0) */
  likelihoodRatio: number;
}

export interface BayesianUpdateResult {
  valid: boolean;
  errors: string[];
  preTestProbability?: number;
  preTestOdds?: number;
  postTestOdds?: number;
  postTestProbability?: number;
  postTestProbabilityPct?: number;
  absoluteShiftPct?: number;
  formulaAudit: string[];
}

export interface HazardRatioNntGuardResult {
  allowed: false;
  errorCode: 'HR_ALONE_CANNOT_COMPUTE_NNT';
  explanation: string;
  requiredInputs: string[];
}

function roundTo(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

function isValidCount(n: number): boolean {
  return Number.isFinite(n) && Number.isInteger(n) && n >= 0;
}

/**
 * Deterministic Guard: explicitly blocks attempting to compute NNT from a Hazard Ratio (HR) alone.
 * Computing NNT from time-to-event data requires baseline survival S0(t) at a specified fixed time horizon t,
 * or comparable cumulative absolute risks (CER and EER) over identical follow-up.
 */
export function guardAgainstHrToNntConversion(hazardRatio: number): HazardRatioNntGuardResult {
  return {
    allowed: false,
    errorCode: 'HR_ALONE_CANNOT_COMPUTE_NNT',
    explanation: `Cannot calculate NNT from Hazard Ratio (${Number.isFinite(hazardRatio) ? hazardRatio.toFixed(2) : 'invalid'}) alone. A hazard ratio is an instantaneous relative rate ratio across follow-up and contains no baseline risk or time horizon. Converting HR to NNT without a verified control-group cumulative survival probability S₀(t) at a fixed time point t produces invalid numbers.`,
    requiredInputs: [
      'Comparable absolute cumulative event rates (CER and EER) over identical follow-up duration, OR',
      'Published control-group survival probability S₀(t) at a specific time point t (e.g., 1-year or 3-year Kaplan-Meier risk) alongside verified proportional hazards assumption.',
    ],
  };
}

/**
 * Computes RR, ARR/ARI, RRR/RRI, NNT/NNH, and OR from a 2×2 trial table with comparable follow-up enforcement.
 */
export function calculateTreatmentEffects(input: TreatmentEffectInput): TreatmentEffectResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const formulaAudit: string[] = [];
  const methodologicalNotes: string[] = [
    'Confidence intervals and p-values are NOT fabricated from summary counts without appropriate statistical test specification; inspect original trial reports for adjusted time-to-event CIs.',
    'Odds Ratio (OR) is mathematically distinct from Relative Risk (RR); OR always exaggerates relative effect magnitude away from 1.0 when outcome incidence is common (>10%).',
  ];

  const {
    interventionEvents: a,
    interventionTotal: n1,
    controlEvents: c,
    controlTotal: n0,
    interventionFollowUpMonths: t1,
    controlFollowUpMonths: t0,
  } = input;

  if (!isValidCount(a) || !isValidCount(n1) || !isValidCount(c) || !isValidCount(n0)) {
    errors.push('Event counts and group totals must be non-negative integers.');
  }
  if (n1 <= 0 || n0 <= 0) {
    errors.push('Both intervention and control arm totals must be greater than zero.');
  }
  if (a > n1) {
    errors.push('Intervention events cannot exceed intervention total.');
  }
  if (c > n0) {
    errors.push('Control events cannot exceed control total.');
  }
  if (!Number.isFinite(t1) || !Number.isFinite(t0) || t1 <= 0 || t0 <= 0) {
    errors.push('Follow-up durations for both arms must be positive numbers (months).');
  }

  if (errors.length > 0) {
    return { valid: false, errors, warnings, formulaAudit, methodologicalNotes };
  }

  const followUpMismatch = Math.abs(t1 - t0) > 1e-6;
  if (followUpMismatch) {
    warnings.push(
      `Follow-up duration mismatch (Intervention ${t1} mo vs Control ${t0} mo): NNT/NNH is withheld because absolute risks are NOT over comparable follow-up horizons.`
    );
  }

  const b = n1 - a; // intervention non-events
  const d = n0 - c; // control non-events

  const eer = a / n1;
  const cer = c / n0;
  const eerPct = roundTo(eer * 100, 2);
  const cerPct = roundTo(cer * 100, 2);
  formulaAudit.push(`EER = ${a} / ${n1} = ${eerPct}%`);
  formulaAudit.push(`CER = ${c} / ${n0} = ${cerPct}%`);

  // Relative Risk
  let rr: number | null = null;
  if (cer === 0) {
    warnings.push('Control Event Rate (CER) is 0%: Relative Risk (RR) and RRR/RRI are undefined (zero denominator).');
  } else {
    rr = roundTo(eer / cer, 4);
    formulaAudit.push(`RR = EER / CER = ${eer.toFixed(6)} / ${cer.toFixed(6)} = ${rr}`);
  }

  // Absolute Risk Difference (CER - EER): positive = reduction (benefit), negative = increase (harm)
  const ard = cer - eer;
  const ardPct = roundTo(ard * 100, 2);
  let effectDirection: 'benefit' | 'harm' | 'no_difference' = 'no_difference';
  let arrPct: number | null = null;
  let ariPct: number | null = null;
  let rrrPct: number | null = null;
  let rriPct: number | null = null;
  let nnt: number | null = null;
  let nntExact: number | null = null;
  let nnh: number | null = null;
  let nnhExact: number | null = null;

  if (Math.abs(ard) < 1e-12) {
    effectDirection = 'no_difference';
    warnings.push('Absolute risk difference is 0%: NNT/NNH approaches infinity (no difference between arms).');
    formulaAudit.push('ARR = CER − EER = 0.00% -> NNT undefined (∞)');
  } else if (ard > 0) {
    effectDirection = 'benefit';
    arrPct = roundTo(ard * 100, 2);
    formulaAudit.push(`ARR = CER − EER = ${cerPct}% − ${eerPct}% = ${arrPct}%`);
    if (cer > 0) {
      rrrPct = roundTo((ard / cer) * 100, 2);
      formulaAudit.push(`RRR = (CER − EER) / CER = ${rrrPct}%`);
    }
    if (!followUpMismatch) {
      nntExact = roundTo(1 / ard, 2);
      nnt = Math.ceil(1 / ard);
      formulaAudit.push(`NNT = 1 / ARR = 1 / ${ard.toFixed(6)} = ${nntExact} (rounded up to ${nnt} over ${t0} months)`);
    }
  } else {
    effectDirection = 'harm';
    const ari = eer - cer;
    ariPct = roundTo(ari * 100, 2);
    formulaAudit.push(`ARI = EER − CER = ${eerPct}% − ${cerPct}% = ${ariPct}%`);
    if (cer > 0) {
      rriPct = roundTo((ari / cer) * 100, 2);
      formulaAudit.push(`RRI = (EER − CER) / CER = ${rriPct}%`);
    }
    if (!followUpMismatch) {
      nnhExact = roundTo(1 / ari, 2);
      nnh = Math.ceil(1 / ari);
      formulaAudit.push(`NNH = 1 / ARI = 1 / ${ari.toFixed(6)} = ${nnhExact} (rounded up to ${nnh} over ${t0} months)`);
    }
  }

  // Odds Ratio = (a * d) / (b * c)
  let oddsRatio: number | null = null;
  let orVsRrDivergenceWarning: string | null = null;
  if (b === 0 || c === 0) {
    warnings.push('Zero cell in (b or c): Odds Ratio is undefined without continuity correction.');
  } else {
    oddsRatio = roundTo((a * d) / (b * c), 4);
    formulaAudit.push(`OR = (${a} × ${d}) / (${b} × ${c}) = ${oddsRatio}`);
    if (rr !== null && (cer >= 0.1 || eer >= 0.1) && Math.abs(oddsRatio - rr) > 0.05) {
      orVsRrDivergenceWarning = `Caution: Baseline/event risk is ≥10% (CER ${cerPct}%), so Odds Ratio (${oddsRatio}) diverges substantially from Relative Risk (${rr}). NEVER interpret OR as RR.`;
      warnings.push(orVsRrDivergenceWarning);
    }
  }

  return {
    valid: true,
    errors,
    warnings,
    experimentalEventRate: roundTo(eer, 6),
    controlEventRate: roundTo(cer, 6),
    experimentalEventPct: eerPct,
    controlEventPct: cerPct,
    relativeRisk: rr,
    absoluteRiskDifference: roundTo(ard, 6),
    absoluteRiskDifferencePct: ardPct,
    effectDirection,
    arrPct,
    ariPct,
    rrrPct,
    rriPct,
    nnt,
    nntExact,
    nnh,
    nnhExact,
    oddsRatio,
    orVsRrDivergenceWarning,
    followUpLabel: followUpMismatch ? `Mismatch (${t1} vs ${t0} mo)` : `${t0} months`,
    formulaAudit,
    methodologicalNotes,
  };
}

/**
 * Computes Sensitivity, Specificity, PPV, NPV, LR+, LR-, and Diagnostic OR from a 2×2 diagnostic table.
 */
export function calculateDiagnosticAccuracy(input: DiagnosticAccuracyInput): DiagnosticAccuracyResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const formulaAudit: string[] = [];

  const { truePositives: tp, falsePositives: fp, falseNegatives: fn, trueNegatives: tn } = input;
  if (!isValidCount(tp) || !isValidCount(fp) || !isValidCount(fn) || !isValidCount(tn)) {
    errors.push('All 2×2 diagnostic table cells (TP, FP, FN, TN) must be non-negative integers.');
  }
  const total = tp + fp + fn + tn;
  if (total <= 0) {
    errors.push('Total sample size (TP + FP + FN + TN) must be greater than zero.');
  }
  if (errors.length > 0) {
    return { valid: false, errors, warnings, total: 0, formulaAudit };
  }

  const diseased = tp + fn;
  const nonDiseased = fp + tn;
  const testPos = tp + fp;
  const testNeg = fn + tn;

  const prevalence = diseased / total;
  const prevalencePct = roundTo(prevalence * 100, 2);
  formulaAudit.push(`Prevalence = (TP + FN) / N = ${diseased} / ${total} = ${prevalencePct}%`);

  let sens: number | null = null;
  let sensPct: number | null = null;
  if (diseased === 0) {
    warnings.push('No diseased subjects (TP + FN = 0): Sensitivity and Likelihood Ratios are undefined.');
  } else {
    sens = tp / diseased;
    sensPct = roundTo(sens * 100, 2);
    formulaAudit.push(`Sensitivity = TP / (TP + FN) = ${tp} / ${diseased} = ${sensPct}%`);
  }

  let spec: number | null = null;
  let specPct: number | null = null;
  if (nonDiseased === 0) {
    warnings.push('No disease-free subjects (FP + TN = 0): Specificity and Likelihood Ratios are undefined.');
  } else {
    spec = tn / nonDiseased;
    specPct = roundTo(spec * 100, 2);
    formulaAudit.push(`Specificity = TN / (FP + TN) = ${tn} / ${nonDiseased} = ${specPct}%`);
  }

  let ppv: number | null = null;
  let ppvPct: number | null = null;
  if (testPos === 0) {
    warnings.push('No positive test results (TP + FP = 0): PPV is undefined.');
  } else {
    ppv = tp / testPos;
    ppvPct = roundTo(ppv * 100, 2);
    formulaAudit.push(`PPV = TP / (TP + FP) = ${tp} / ${testPos} = ${ppvPct}%`);
  }

  let npv: number | null = null;
  let npvPct: number | null = null;
  if (testNeg === 0) {
    warnings.push('No negative test results (FN + TN = 0): NPV is undefined.');
  } else {
    npv = tn / testNeg;
    npvPct = roundTo(npv * 100, 2);
    formulaAudit.push(`NPV = TN / (FN + TN) = ${tn} / ${testNeg} = ${npvPct}%`);
  }

  let lrPositive: number | null = null;
  let lrNegative: number | null = null;
  if (sens !== null && spec !== null) {
    if (1 - spec === 0) {
      warnings.push('Specificity is 100% (1 − Spec = 0): LR+ approaches infinity (zero denominator).');
    } else {
      lrPositive = roundTo(sens / (1 - spec), 3);
      formulaAudit.push(`LR+ = Sens / (1 − Spec) = ${sens.toFixed(4)} / ${(1 - spec).toFixed(4)} = ${lrPositive}`);
    }
    if (spec === 0) {
      warnings.push('Specificity is 0%: LR− is undefined (zero denominator).');
    } else {
      lrNegative = roundTo((1 - sens) / spec, 3);
      formulaAudit.push(`LR− = (1 − Sens) / Spec = ${(1 - sens).toFixed(4)} / ${spec.toFixed(4)} = ${lrNegative}`);
    }
  }

  let oddsRatioDiagnostic: number | null = null;
  if (fp > 0 && fn > 0) {
    oddsRatioDiagnostic = roundTo((tp * tn) / (fp * fn), 3);
    formulaAudit.push(`Diagnostic OR = (TP × TN) / (FP × FN) = ${oddsRatioDiagnostic}`);
  } else {
    warnings.push('Diagnostic OR undefined due to zero cell in FP or FN.');
  }

  return {
    valid: true,
    errors,
    warnings,
    total,
    prevalence: roundTo(prevalence, 6),
    prevalencePct,
    sensitivity: sens !== null ? roundTo(sens, 6) : null,
    sensitivityPct: sensPct,
    specificity: spec !== null ? roundTo(spec, 6) : null,
    specificityPct: specPct,
    ppv: ppv !== null ? roundTo(ppv, 6) : null,
    ppvPct,
    npv: npv !== null ? roundTo(npv, 6) : null,
    npvPct,
    lrPositive,
    lrNegative,
    oddsRatioDiagnostic,
    formulaAudit,
  };
}

/**
 * Bayesian Post-Test Probability calculator:
 * Pre-test odds = p / (1 - p)
 * Post-test odds = Pre-test odds × LR
 * Post-test probability = Post-test odds / (1 + Post-test odds)
 */
export function calculateBayesianPostTestProbability(input: BayesianUpdateInput): BayesianUpdateResult {
  const errors: string[] = [];
  const formulaAudit: string[] = [];

  const { preTestProbabilityPct, likelihoodRatio } = input;
  if (!Number.isFinite(preTestProbabilityPct) || preTestProbabilityPct <= 0 || preTestProbabilityPct >= 100) {
    errors.push('Pre-test probability must be strictly between 0% and 100% (exclusive).');
  }
  if (!Number.isFinite(likelihoodRatio) || likelihoodRatio <= 0) {
    errors.push('Likelihood ratio must be a positive finite number (> 0).');
  }

  if (errors.length > 0) {
    return { valid: false, errors, formulaAudit };
  }

  const p = preTestProbabilityPct / 100;
  const preOdds = p / (1 - p);
  const postOdds = preOdds * likelihoodRatio;
  const postProb = postOdds / (1 + postOdds);
  const postProbPct = roundTo(postProb * 100, 2);
  const shiftPct = roundTo(postProbPct - preTestProbabilityPct, 2);

  formulaAudit.push(`Pre-test odds = ${p.toFixed(4)} / ${(1 - p).toFixed(4)} = ${roundTo(preOdds, 4)}`);
  formulaAudit.push(`Post-test odds = ${roundTo(preOdds, 4)} × ${likelihoodRatio} = ${roundTo(postOdds, 4)}`);
  formulaAudit.push(`Post-test probability = ${roundTo(postOdds, 4)} / (1 + ${roundTo(postOdds, 4)}) = ${postProbPct}%`);

  return {
    valid: true,
    errors,
    preTestProbability: roundTo(p, 6),
    preTestOdds: roundTo(preOdds, 4),
    postTestOdds: roundTo(postOdds, 4),
    postTestProbability: roundTo(postProb, 6),
    postTestProbabilityPct: postProbPct,
    absoluteShiftPct: shiftPct,
    formulaAudit,
  };
}
