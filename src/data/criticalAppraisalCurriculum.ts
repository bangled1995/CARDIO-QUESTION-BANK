/**
 * Cardiology Masterclass — Phase 6: Critical Appraisal Centre & Constructed Statistical Visualisations
 *
 * Covers ALL 29 core critical appraisal concepts for postgraduate cardiology examinations (EECC / ABIM / MRCP)
 * plus constructed educational statistical visualisation presets explicitly labelled:
 * "CONSTRUCTED EDUCATIONAL STATISTICAL EXAMPLE — NOT ORIGINAL TRIAL DATA."
 */

import { CONSTRUCTED_STAT_VISUAL_DISCLAIMER } from '../types/evidenceMasterclass';

export type CriticalAppraisalGroup =
  | 'Trial Design & Randomisation'
  | 'Analysis Principles & Endpoints'
  | 'Effect Measures & Interpretation'
  | 'Bias, Confounding & Validity'
  | 'Evidence Synthesis & Diagnostic Evaluation';

export interface CriticalAppraisalConcept {
  id: string;
  number: number; // 1..29
  title: string;
  group: CriticalAppraisalGroup;
  definition: string;
  cardiologyContext: string;
  landmarkTrialIllustration: string;
  commonExaminationTrap: string;
  keyChecklistQuestion: string;
}

export const CRITICAL_APPRAISAL_CONCEPTS: readonly CriticalAppraisalConcept[] = [
  {
    id: 'ca-01-superiority',
    number: 1,
    title: 'Superiority Trials',
    group: 'Trial Design & Randomisation',
    definition: 'Designed to prove that a new intervention is statistically better than control (placebo or active comparator) by rejecting the null hypothesis of zero difference.',
    cardiologyContext: 'Standard design for proving novel mortality or morbidity benefit (e.g., SGLT2 inhibitors in HF, ARNI vs ACEi).',
    landmarkTrialIllustration: 'DAPA-HF, PARADIGM-HF, and COMPLETE tested superiority on primary clinical composites.',
    commonExaminationTrap: 'Interpreting a non-significant superiority trial (p > 0.05) as proof of equivalence ("absence of evidence is not evidence of absence").',
    keyChecklistQuestion: 'Was the trial adequately powered with a clinically meaningful target effect size and realistic control event rate?',
  },
  {
    id: 'ca-02-non-inferiority',
    number: 2,
    title: 'Non-Inferiority Trials & Margin Interpretation',
    group: 'Trial Design & Randomisation',
    definition: 'Tests whether a new therapy is no worse than an established active standard by more than a prespecified margin (Δ), typically chosen because the new therapy offers safety, convenience, or cost advantages.',
    cardiologyContext: 'Central to DOAC vs warfarin trials (RE-LY, ROCKET AF, ARISTOTLE), iFR vs FFR (DEFINE-FLAIR), and TAVI vs SAVR (PARTNER 3).',
    landmarkTrialIllustration: 'In EXCEL and NOBLE, differing margins and MI definitions substantially influenced non-inferiority conclusions.',
    commonExaminationTrap: 'Failing to inspect whether the non-inferiority margin was overly wide (allowing clinically unacceptable harm to pass as "non-inferior") or ignoring per-protocol sensitivity analysis.',
    keyChecklistQuestion: 'Was the non-inferiority margin clinically justified, and did both ITT and per-protocol analyses agree?',
  },
  {
    id: 'ca-03-equivalence',
    number: 3,
    title: 'Equivalence Trials',
    group: 'Trial Design & Randomisation',
    definition: 'Requires the entire two-sided 95% confidence interval of the treatment difference to lie strictly inside BOTH lower (−Δ) and upper (+Δ) equivalence boundaries.',
    cardiologyContext: 'Most commonly used in bioequivalence/pharmacokinetic generic cardiovascular drug studies rather than outcomes megatrials.',
    landmarkTrialIllustration: 'Generic vs originator antiarrhythmic/anticoagulant pharmacokinetic bioequivalence testing (typically 80%–125% AUC/Cmax ratio).',
    commonExaminationTrap: 'Confusing a one-sided non-inferiority test with a two-sided equivalence trial.',
    keyChecklistQuestion: 'Does the full 95% confidence interval sit inside both equivalence bounds?',
  },
  {
    id: 'ca-04-randomisation',
    number: 4,
    title: 'Randomisation',
    group: 'Trial Design & Randomisation',
    definition: 'Assigning participants to intervention or control by chance so that both known and unknown baseline confounders are balanced on average between arms.',
    cardiologyContext: 'Eliminates treatment-selection bias (e.g., healthier patients being steered to CABG or ablation in observational registries).',
    landmarkTrialIllustration: 'Stratified block randomisation by diabetes or LVEF stratum in modern HF and ACS megatrials.',
    commonExaminationTrap: 'Confusing simple randomisation with allocation concealment—random sequences can still be subverted if investigators foresee the next assignment.',
    keyChecklistQuestion: 'Was the random sequence computer-generated and appropriately stratified for major prognostic factors?',
  },
  {
    id: 'ca-05-allocation-concealment',
    number: 5,
    title: 'Allocation Concealment',
    group: 'Trial Design & Randomisation',
    definition: 'Preventing enrolling clinicians and patients from knowing the upcoming treatment assignment BEFORE a patient is formally enrolled and randomised.',
    cardiologyContext: 'Distinct from blinding: even open-label surgical/PCI trials (e.g., CABG vs PCI, TAVI vs SAVR) CAN and MUST preserve allocation concealment via central interactive web/voice randomisation.',
    landmarkTrialIllustration: 'Central web-based randomisation in ISCHEMIA, COMPLETE, and STRONG-HF prevented selective enrolment.',
    commonExaminationTrap: 'Claiming an open-label trial "could not have allocation concealment" (allocation concealment occurs BEFORE assignment; blinding occurs AFTER).',
    keyChecklistQuestion: 'Was treatment allocation strictly concealed via central randomisation prior to enrolment?',
  },
  {
    id: 'ca-06-blinding',
    number: 6,
    title: 'Blinding & Sham Controls',
    group: 'Trial Design & Randomisation',
    definition: 'Concealing treatment allocation after randomisation from patients, clinicians, and/or endpoint adjudicators (PROBE = Prospective Randomised Open Blinded Endpoint).',
    cardiologyContext: 'Crucial whenever primary outcomes include subjective symptoms (angina, KCCQ, walk distance) or clinician-driven decisions (urgent revascularisation).',
    landmarkTrialIllustration: 'ORBITA and ORBITA-2 used sham PCI to isolate true anti-anginal physiology from the powerful procedural placebo effect; TRILUMINATE Pivotal lacked sham control.',
    commonExaminationTrap: 'Assuming unblinded quality-of-life gains (e.g., KCCQ in an open-label device trial) are immune from placebo and expectation bias.',
    keyChecklistQuestion: 'Were subjective endpoints blinded or sham-controlled, and were clinical events adjudicated by a blinded CEC?',
  },
  {
    id: 'ca-07-itt',
    number: 7,
    title: 'Intention-to-Treat (ITT) Analysis',
    group: 'Analysis Principles & Endpoints',
    definition: 'Analysing every participant strictly in the arm to which they were originally randomised, regardless of adherence, discontinuation, or treatment crossover.',
    cardiologyContext: 'Preserves randomisation balance and estimates real-world treatment-policy effectiveness; standard primary analysis in superiority trials.',
    landmarkTrialIllustration: 'In CABANA (~27.5% crossover from drugs to ablation), primary ITT was neutral while as-treated analyses favoured ablation.',
    commonExaminationTrap: 'Overruling a neutral ITT primary result with a non-randomised "as-treated" subgroup without recognising loss of randomisation.',
    keyChecklistQuestion: 'Were all randomised patients analysed in their originally assigned groups with minimal loss to follow-up?',
  },
  {
    id: 'ca-08-per-protocol',
    number: 8,
    title: 'Per-Protocol Analysis',
    group: 'Analysis Principles & Endpoints',
    definition: 'Analyses only participants who strictly adhered to their assigned protocol without major violations or crossover.',
    cardiologyContext: 'In SUPERIORITY trials, ITT is conservative (dilutes effect toward null); in NON-INFERIORITY trials, poor adherence/crossover makes ITT anti-conservative (falsely favours non-inferiority), so BOTH ITT and per-protocol must demonstrate non-inferiority.',
    landmarkTrialIllustration: 'ROCKET AF reported both per-protocol on-treatment and ITT analyses to substantiate rivaroxaban non-inferiority.',
    commonExaminationTrap: 'Using only ITT in a poorly adherent non-inferiority trial—crossover makes two different treatments look falsely similar.',
    keyChecklistQuestion: 'In a non-inferiority trial, did both the per-protocol and ITT analyses meet the non-inferiority criterion?',
  },
  {
    id: 'ca-09-crossover',
    number: 9,
    title: 'Treatment Crossover',
    group: 'Analysis Principles & Endpoints',
    definition: 'When participants assigned to one arm receive the alternate arm intervention during follow-up.',
    cardiologyContext: 'Very common in procedural vs medical therapy cardiology trials (STICH, ISCHEMIA, CABANA, EARLY TAVR).',
    landmarkTrialIllustration: '17% of medical-arm patients in STICH crossed over to CABG; high drug-to-ablation crossover diluted CABANA ITT.',
    commonExaminationTrap: 'Assuming high crossover biases a superiority trial toward a false positive—it actually biases ITT toward the NULL (false negative).',
    keyChecklistQuestion: 'How frequent was bidirectional crossover, and how did it affect power and ITT interpretation?',
  },
  {
    id: 'ca-10-composite-endpoints',
    number: 10,
    title: 'Composite Endpoints & Component Inspection',
    group: 'Analysis Principles & Endpoints',
    definition: 'Combining multiple clinical outcomes (e.g., CV death + MI + stroke + urgent revascularisation) into a single primary endpoint to increase event rate and reduce sample size.',
    cardiologyContext: 'Valid ONLY when components share comparable clinical importance, occur with reasonable balance, and move in a consistent direction.',
    landmarkTrialIllustration: 'TRILUMINATE Pivotal win ratio was driven entirely by KCCQ (zero mortality/HFH difference); EMPEROR-Preserved & DELIVER were driven primarily by HF hospitalisation.',
    commonExaminationTrap: 'Reporting a positive composite ("reduced MACE by 25%") as if mortality was reduced when the benefit came solely from soft revascularisation or QoL events.',
    keyChecklistQuestion: 'Which individual component(s) drove the composite result, and did hard mortality/MI endpoints move in the same direction?',
  },
  {
    id: 'ca-11-surrogate-endpoints',
    number: 11,
    title: 'Surrogate Endpoints',
    group: 'Analysis Principles & Endpoints',
    definition: 'Biomarkers, imaging measurements, or physiological parameters (e.g., PVC frequency, HDL-C, NT-proBNP, 6MWD, LVEF) substituted for patient-important clinical outcomes.',
    cardiologyContext: 'Useful in Phase II proof-of-concept (PIONEER-HF NT-proBNP), but historically treacherous when relied upon alone.',
    landmarkTrialIllustration: 'CAST (encainide/flecainide suppressed PVCs yet INCREASED mortality) and torcetrapib (raised HDL-C yet INCREASED CV death).',
    commonExaminationTrap: 'Assuming biomarker improvement automatically translates into reduced mortality or hospitalisation.',
    keyChecklistQuestion: 'Has this surrogate been validated across multiple classes to reliably predict hard clinical outcomes?',
  },
  {
    id: 'ca-12-multiple-testing',
    number: 12,
    title: 'Multiplicity & Hierarchical (Gatekeeping) Testing',
    group: 'Analysis Principles & Endpoints',
    definition: 'Performing multiple hypothesis tests inflates the family-wise Type I error (false-positive rate) above 5% unless alpha is formally controlled (e.g., Bonferroni, Hochberg, or sequential hierarchical testing).',
    cardiologyContext: 'In hierarchical testing, once an endpoint in the prespecified chain fails to reach p < 0.05, subsequent endpoints are formally exploratory/nominal only.',
    landmarkTrialIllustration: 'In ODYSSEY OUTCOMES, lower all-cause mortality was formally nominal because a preceding hierarchical CHD-death endpoint did not cross significance.',
    commonExaminationTrap: 'Citing a nominally "p = 0.02" secondary endpoint after the hierarchy already broke as definitive statistical proof.',
    keyChecklistQuestion: 'Was alpha formally controlled across primary and key secondary endpoints?',
  },
  {
    id: 'ca-13-subgroup-analyses',
    number: 13,
    title: 'Subgroup Analyses & Interaction Testing',
    group: 'Analysis Principles & Endpoints',
    definition: 'Evaluating whether treatment effect varies across patient subsets using a formal statistical test for interaction (p-interaction), NOT by checking whether one subgroup p-value is <0.05 and another >0.05.',
    cardiologyContext: 'Post-hoc subgroup hunting easily yields spurious false positives by chance alone.',
    landmarkTrialIllustration: 'ISIS-2 famously showed aspirin appeared "ineffective" in Gemini/Libra patients; DANISH showed an age interaction (<70 vs ≥70) requiring cautious interpretation.',
    commonExaminationTrap: 'Claiming a drug "does not work in women" simply because the smaller female subgroup 95% CI crossed 1.0 despite a non-significant p-interaction (e.g., p = 0.65).',
    keyChecklistQuestion: 'Was the subgroup prespecified, biologically plausible, supported by a significant p-interaction, and consistent across trials?',
  },
  {
    id: 'ca-14-absolute-vs-relative',
    number: 14,
    title: 'Absolute versus Relative Risk Reduction',
    group: 'Effect Measures & Interpretation',
    definition: 'Relative Risk Reduction (RRR) expresses proportional decrease independent of baseline risk, whereas Absolute Risk Reduction (ARR = CER − EER) reflects actual clinical impact and determines NNT.',
    cardiologyContext: 'A 25% RRR translates to ARR 5% (NNT 20) when baseline risk is 20%, but only ARR 0.25% (NNT 400) when baseline risk is 1%.',
    landmarkTrialIllustration: 'Statin therapy produces similar ~22% RRR per 1 mmol/L LDL-C drop in primary and secondary prevention, but dramatically smaller NNT in high-risk post-ACS patients.',
    commonExaminationTrap: 'Being impressed by a large RRR ("50% risk reduction!") without checking whether baseline risk was tiny (2% -> 1%, ARR 1%, NNT 100).',
    keyChecklistQuestion: 'What is the absolute risk reduction (and follow-up duration) for my patient baseline risk?',
  },
  {
    id: 'ca-15-nnt-nnh',
    number: 15,
    title: 'NNT and NNH (Including Time-Horizon Dependence)',
    group: 'Effect Measures & Interpretation',
    definition: 'NNT = 1 / ARR (and NNH = 1 / ARI) represents the number of patients who must receive the intervention over a SPECIFIC follow-up duration to prevent one event (or cause one harm).',
    cardiologyContext: 'NNT is strictly tied to follow-up duration and baseline risk; NEVER calculate NNT from a Hazard Ratio alone without comparable cumulative absolute risks.',
    landmarkTrialIllustration: 'PARTNER 1B 1-year mortality NNT ~5 (very high baseline risk) vs primary-prevention statin 5-year NNT ~50–100.',
    commonExaminationTrap: 'Comparing a 1-year NNT from Trial A directly to a 5-year NNT from Trial B, or plugging HR into 1/(1−HR).',
    keyChecklistQuestion: 'Over what exact time horizon and comparator baseline risk was this NNT/NNH calculated?',
  },
  {
    id: 'ca-16-hr-rr-or',
    number: 16,
    title: 'Hazard Ratio vs Relative Risk vs Odds Ratio',
    group: 'Effect Measures & Interpretation',
    definition: 'RR compares cumulative proportions; OR compares odds (ad/bc) and exaggerates RR when events are common (>10%); HR compares instantaneous event rates across follow-up assuming proportional hazards.',
    cardiologyContext: 'Cardiovascular outcomes trials primarily report HRs from Cox proportional hazards models, whereas cross-sectional and case-control studies report ORs.',
    landmarkTrialIllustration: 'In high-event HF trials (e.g., 30% control event rate), an OR of 0.60 corresponds to a noticeably less extreme RR of ~0.68.',
    commonExaminationTrap: 'Treating an Odds Ratio of 0.50 in a 40%-incidence outcome as a "50% reduction in risk" (it is a 50% reduction in ODDS, not risk).',
    keyChecklistQuestion: 'Are the events common (>10%), and is the proportional hazards assumption met across time?',
  },
  {
    id: 'ca-17-confidence-intervals',
    number: 17,
    title: 'Confidence Intervals vs P-Values',
    group: 'Effect Measures & Interpretation',
    definition: 'A 95% CI conveys BOTH statistical significance (excludes 1.0 for ratios / 0 for differences) AND precision / range of clinically plausible treatment effects.',
    cardiologyContext: 'Wide confidence intervals reveal imprecision even when p < 0.05; narrow CIs near 1.0 in huge trials can be statistically significant yet clinically trivial.',
    landmarkTrialIllustration: 'GALACTIC-HF (HR 0.92, 95% CI 0.86–0.99, p=0.03) was statistically significant with a narrow CI reflecting modest clinical magnitude.',
    commonExaminationTrap: 'Relying on p < 0.05 dichotomisation while ignoring whether the CI upper bound includes trivial benefit or clinically meaningful harm.',
    keyChecklistQuestion: 'Does the entire 95% CI reflect a clinically meaningful effect size, or is the estimate imprecise?',
  },
  {
    id: 'ca-18-km-censoring',
    number: 18,
    title: 'Kaplan-Meier Curves & Informative Censoring',
    group: 'Effect Measures & Interpretation',
    definition: 'Non-parametric survival/event curves that account for variable follow-up through censoring; valid only when censoring is non-informative (independent of outcome risk).',
    cardiologyContext: 'Check the "number at risk" table beneath the curve—curves become highly unstable on the far right where few patients remain at risk, and crossing curves violate proportional hazards.',
    landmarkTrialIllustration: 'ISCHEMIA showed early peri-procedural MI crossing with late spontaneous MI divergence; ATTR-ACT survival curves separated only after ~18 months.',
    commonExaminationTrap: 'Drawing strong conclusions from visual tail separation on a KM curve where only 15 patients remain at risk.',
    keyChecklistQuestion: 'Do the curves cross (violating proportional hazards), and how many patients remain at risk at the tail?',
  },
  {
    id: 'ca-19-early-stopping',
    number: 19,
    title: 'Early Stopping for Efficacy (Truncation Bias)',
    group: 'Bias, Confounding & Validity',
    definition: 'Stopping an RCT early at an interim analysis when an extreme treatment difference crosses prespecified O’Brien-Fleming / Haybittle-Peto boundaries.',
    cardiologyContext: 'Ethically essential when overwhelming mortality benefit emerges (CONSENSUS, RALES, PARADIGM-HF, STRONG-HF), but stopping early with few total events systematically overestimates true treatment effect size ("regression to the mean").',
    landmarkTrialIllustration: 'PARADIGM-HF stopped early with >2,000 events (robust estimate), whereas small early-stopped trials (<200 events) frequently exaggerate effect sizes.',
    commonExaminationTrap: 'Assuming every early-stopped trial gives an unbiased effect size without checking the total number of accrued events and prespecified stopping rule.',
    keyChecklistQuestion: 'Was early stopping governed by a prespecified DSMB rule with sufficient total events?',
  },
  {
    id: 'ca-20-fragility-index',
    number: 20,
    title: 'Fragility Index',
    group: 'Bias, Confounding & Validity',
    definition: 'The minimum number of patients in a 2×2 dichotomous trial whose outcome status would need to flip from non-event to event to turn a statistically significant result (p < 0.05) into non-significant (p ≥ 0.05).',
    cardiologyContext: 'Highlights statistical vulnerability in small procedural/device trials, especially when the number of patients lost to follow-up exceeds the fragility index.',
    landmarkTrialIllustration: 'Small cardiovascular trials with borderline p = 0.03–0.04 often have a fragility index of 1–4, compared with >50 in large megatrials.',
    commonExaminationTrap: 'Using fragility index in isolation to dismiss well-designed trials or applying it improperly to time-to-event Cox models without caution.',
    keyChecklistQuestion: 'How does the fragility index compare with the number of patients lost to follow-up?',
  },
  {
    id: 'ca-21-selection-bias',
    number: 21,
    title: 'Selection Bias & Active Run-In Phases',
    group: 'Bias, Confounding & Validity',
    definition: 'Systematic differences between enrolled participants and the target clinical population, or between study arms due to non-random selection.',
    cardiologyContext: 'Active drug run-in phases (e.g., PARADIGM-HF, LoDoCo2) improve internal compliance/adherence but exclude early-intolerant patients, narrowing real-world external generalisability.',
    landmarkTrialIllustration: 'CASTLE-AF screened >3,000 patients to randomise 363; PARADIGM-HF excluded ~20% during sequential enalapril and ARNI run-in phases.',
    commonExaminationTrap: 'Assuming trial adverse-event discontinuation rates apply verbatim to unselected clinic patients when an active run-in phase pre-screened out intolerant patients.',
    keyChecklistQuestion: 'What proportion of screened patients were excluded before randomisation, and was there an active run-in phase?',
  },
  {
    id: 'ca-22-attrition-bias',
    number: 22,
    title: 'Attrition Bias & Missing Data',
    group: 'Bias, Confounding & Validity',
    definition: 'Systematic bias introduced when participants drop out or are lost to follow-up differentially between intervention and control arms.',
    cardiologyContext: 'Loss to follow-up >5–10%—particularly when asymmetric or exceeding the event difference—can completely invalidate conclusions.',
    landmarkTrialIllustration: 'Vital-status ascertainment (>99%) in modern CVOTs protects mortality analyses even when study drug is discontinued.',
    commonExaminationTrap: 'Confusing drug discontinuation (patient still followed for outcomes -> valid ITT) with true loss to follow-up (outcome unknown).',
    keyChecklistQuestion: 'Were vital status and primary outcomes ascertained completely and symmetrically across arms?',
  },
  {
    id: 'ca-23-confounding',
    number: 23,
    title: 'Confounding & Immortal Time Bias',
    group: 'Bias, Confounding & Validity',
    definition: 'Confounding occurs when an extraneous factor associated with both exposure and outcome distorts the apparent association; immortal time bias arises in observational cohorts when patients must survive long enough to receive a delayed therapy.',
    cardiologyContext: 'Registry comparisons (e.g., TAVI vs SAVR or ICD vs no ICD in observational cohorts) suffer from confounding by indication and unmeasured frailty even after propensity-score matching.',
    landmarkTrialIllustration: 'Observational HRT studies appeared cardioprotective due to healthy-user confounding, later refuted by WHI randomised trials.',
    commonExaminationTrap: 'Assuming propensity-score matching eliminates UNMEASURED confounders like clinician-perceived frailty (only randomisation balances unknown confounders).',
    keyChecklistQuestion: 'Is this an observational study vulnerable to confounding by indication or unmeasured frailty?',
  },
  {
    id: 'ca-24-external-validity',
    number: 24,
    title: 'External Validity & Generalisability',
    group: 'Bias, Confounding & Validity',
    definition: 'The extent to which trial results apply to patients outside the trial inclusion/exclusion criteria, clinical settings, and background therapies.',
    cardiologyContext: 'Always check key exclusions: eGFR cut-offs, age, female representation, bicuspid valves, prior CABG, and contemporary background GDMT.',
    landmarkTrialIllustration: 'PARTNER 3 and Evolut Low Risk excluded bicuspid aortic valves; ISCHEMIA excluded left main ≥50% and LVEF <35%; DanGer Shock excluded comatose OHCA.',
    commonExaminationTrap: 'Extrapolating trial findings directly into an explicitly excluded population (e.g., applying ISCHEMIA conservative therapy to left main stenosis).',
    keyChecklistQuestion: 'Would my patient have met the trial inclusion and exclusion criteria?',
  },
  {
    id: 'ca-25-publication-bias',
    number: 25,
    title: 'Publication Bias & Funnel Plots',
    group: 'Evidence Synthesis & Diagnostic Evaluation',
    definition: 'Systematic tendency for statistically significant ("positive") studies to be published more rapidly and prominently than neutral or negative studies.',
    cardiologyContext: 'Detected visually in meta-analyses via funnel plot asymmetry (missing small negative studies in the bottom corner) and statistically via Egger test.',
    landmarkTrialIllustration: 'Mandatory prospective trial registration (ClinicalTrials.gov) was instituted to curb selective non-publication and outcome switching.',
    commonExaminationTrap: 'Assuming a funnel plot is symmetrical simply because a meta-analysis pooled 5 studies (funnel plots have very low power with <10 studies).',
    keyChecklistQuestion: 'Were trials prospectively registered, and did the meta-analysis evaluate publication bias?',
  },
  {
    id: 'ca-26-heterogeneity',
    number: 26,
    title: 'Meta-Analysis Heterogeneity (I² & Random vs Fixed Effects)',
    group: 'Evidence Synthesis & Diagnostic Evaluation',
    definition: 'Variation in true treatment effects across pooled studies beyond chance alone, quantified by Cochran Q and I² (0–25% low, 25–50% moderate, >50–75% substantial/high heterogeneity).',
    cardiologyContext: 'High clinical or statistical heterogeneity (e.g., pooling COAPT with MITRA-FR, or REDUCE-IT with STRENGTH) means a single pooled average may hide crucial patient-selection differences.',
    landmarkTrialIllustration: 'Pooling COAPT and MITRA-FR without recognising LV volume / EROA heterogeneity obscures why one succeeded and the other was neutral.',
    commonExaminationTrap: 'Using a fixed-effects model when I² is 80% and assuming the pooled estimate applies uniformly to every patient phenotype.',
    keyChecklistQuestion: 'Are the pooled trials clinically homogeneous enough to combine meaningfully, and what is I²?',
  },
  {
    id: 'ca-27-diagnostic-accuracy',
    number: 27,
    title: 'Diagnostic Test Evaluation (Sensitivity, Specificity, PPV, NPV, LRs)',
    group: 'Evidence Synthesis & Diagnostic Evaluation',
    definition: 'Sensitivity and Specificity (and Likelihood Ratios) are intrinsic test properties, whereas PPV and NPV depend heavily on disease PREVALENCE (pre-test probability).',
    cardiologyContext: 'High sensitivity rules OUT (SnNout: hs-cTn, D-dimer, CCTA); high specificity rules IN (SpPin: ST elevation in STEMI, SAI >1.1 in constriction).',
    landmarkTrialIllustration: 'CE-MARC evaluated diagnostic accuracy of CMR vs SPECT against invasive angiography; CCTA achieves very high NPV in low-to-intermediate pre-test CAD.',
    commonExaminationTrap: 'Claiming PPV and NPV stay constant across populations—when prevalence drops from 50% to 2%, PPV collapses even for a 95%-specific test.',
    keyChecklistQuestion: 'Was the test evaluated against an independent blinded reference standard across a realistic spectrum of disease (avoiding spectrum and verification bias)?',
  },
  {
    id: 'ca-28-roc-auc',
    number: 28,
    title: 'ROC Curves, C-Statistic & Calibration',
    group: 'Evidence Synthesis & Diagnostic Evaluation',
    definition: 'The ROC curve plots Sensitivity vs (1 − Specificity) across all cut-offs; Area Under the Curve (AUC / C-statistic) measures DISCRIMINATION (0.5 = chance, 1.0 = perfect), whereas calibration measures agreement between predicted and observed absolute risks.',
    cardiologyContext: 'A risk score (SCORE2, PREVENT, CHA2DS2-VA, GRACE) needs BOTH good discrimination (AUC) AND good calibration in the local population.',
    landmarkTrialIllustration: 'SCORE2 recalibrates baseline CVD risk across four European risk regions specifically to maintain calibration.',
    commonExaminationTrap: 'Assuming a high AUC (0.85) proves a risk score predicts accurate absolute 10-year risk percentages (a model can have great discrimination yet systematically double-predict risk if miscalibrated).',
    keyChecklistQuestion: 'Did validation report both discrimination (AUC/C-statistic) AND calibration in an external cohort?',
  },
  {
    id: 'ca-29-bayesian-pretest',
    number: 29,
    title: 'Bayesian Pre-Test to Post-Test Probability Updating',
    group: 'Evidence Synthesis & Diagnostic Evaluation',
    definition: 'Combining clinical pre-test probability (converted to odds) with a test Likelihood Ratio (LR+ or LR−) yields post-test odds and post-test probability.',
    cardiologyContext: 'Explains why 2024 ESC CCS restricts non-invasive testing to intermediate clinical likelihood (>5%–85%): when pre-test probability is <5%, even a positive stress test yields mostly false positives; when >85%, a negative test rarely excludes CAD.',
    landmarkTrialIllustration: 'ESC 2024 RF-CL pathway applies Bayesian reasoning directly to CCTA and functional stress imaging selection.',
    commonExaminationTrap: 'Ordering a functional stress test in a 30-year-old with non-cardiac chest pain (2% pre-test probability) and treating a mildly positive result as definitive CAD.',
    keyChecklistQuestion: 'Will a positive or negative test result meaningfully cross my diagnostic or treatment threshold given this patient pre-test probability?',
  },
];

/* ============================================================================
 * CONSTRUCTED EDUCATIONAL STATISTICAL VISUALISATION PRESETS (SECTION 17)
 * Explicitly labelled as constructed teaching examples — NEVER original trial data!
 * ========================================================================== */

export interface ConstructedForestRow {
  label: string;
  pointEstimate: number;
  ciLow: number;
  ciHigh: number;
  weightPct: number;
  isSummary?: boolean;
}

export interface ConstructedKmPoint {
  month: number;
  interventionSurvivalPct: number;
  controlSurvivalPct: number;
  atRiskIntervention: number;
  atRiskControl: number;
}

export const CONSTRUCTED_STAT_VISUAL_EXAMPLES = {
  disclaimer: CONSTRUCTED_STAT_VISUAL_DISCLAIMER,
  forestPlotExample: {
    title: 'Constructed Subgroup & Summary Forest Plot (Hazard Ratio Scale)',
    subtitle: 'Illustrates statistical significance (95% CI excluding 1.0), precision (CI width), and homogeneous subgroup interaction.',
    disclaimer: CONSTRUCTED_STAT_VISUAL_DISCLAIMER,
    rows: [
      { label: 'Constructed Stratum A (Age <65)', pointEstimate: 0.78, ciLow: 0.65, ciHigh: 0.94, weightPct: 38 },
      { label: 'Constructed Stratum B (Age ≥65)', pointEstimate: 0.81, ciLow: 0.69, ciHigh: 0.95, weightPct: 44 },
      { label: 'Constructed Stratum C (Small Subgroup, n=120)', pointEstimate: 0.84, ciLow: 0.52, ciHigh: 1.36, weightPct: 18 },
      { label: 'Pooled Constructed Summary (p-interaction = 0.82)', pointEstimate: 0.80, ciLow: 0.72, ciHigh: 0.89, weightPct: 100, isSummary: true },
    ] as ConstructedForestRow[],
  },
  nonInferiorityExample: {
    title: 'Constructed Non-Inferiority Margin Interpretation (Δ = 1.25)',
    subtitle: 'Demonstrates Superior, Non-Inferior, Inconclusive, and Inferior outcomes relative to null (1.0) and margin (1.25).',
    disclaimer: CONSTRUCTED_STAT_VISUAL_DISCLAIMER,
    margin: 1.25,
    scenarios: [
      { label: 'Example 1: Superior & Non-Inferior', hr: 0.82, low: 0.71, high: 0.94, verdict: 'Upper CI < 1.0 -> Meets non-inferiority AND superiority' },
      { label: 'Example 2: Non-Inferior (Not Superior)', hr: 1.04, low: 0.91, high: 1.19, verdict: 'Upper CI < 1.25 (crosses 1.0) -> Non-inferior' },
      { label: 'Example 3: Inconclusive (Fails NI)', hr: 1.10, low: 0.92, high: 1.32, verdict: 'Upper CI > 1.25 -> Fails non-inferiority' },
      { label: 'Example 4: Statistically Inferior', hr: 1.29, low: 1.09, high: 1.52, verdict: 'Lower CI > 1.0 & Upper CI > 1.25 -> Inferior' },
    ],
  },
  kaplanMeierSchematic: {
    title: 'Constructed Kaplan-Meier Event-Free Survival Schematic',
    subtitle: 'Illustrates proportional separation vs decreasing number-at-risk table across 36 months.',
    disclaimer: CONSTRUCTED_STAT_VISUAL_DISCLAIMER,
    points: [
      { month: 0, interventionSurvivalPct: 100, controlSurvivalPct: 100, atRiskIntervention: 500, atRiskControl: 500 },
      { month: 6, interventionSurvivalPct: 96, controlSurvivalPct: 93, atRiskIntervention: 472, atRiskControl: 458 },
      { month: 12, interventionSurvivalPct: 92, controlSurvivalPct: 87, atRiskIntervention: 444, atRiskControl: 421 },
      { month: 18, interventionSurvivalPct: 89, controlSurvivalPct: 82, atRiskIntervention: 410, atRiskControl: 378 },
      { month: 24, interventionSurvivalPct: 86, controlSurvivalPct: 78, atRiskIntervention: 360, atRiskControl: 325 },
      { month: 30, interventionSurvivalPct: 83, controlSurvivalPct: 74, atRiskIntervention: 220, atRiskControl: 196 },
      { month: 36, interventionSurvivalPct: 81, controlSurvivalPct: 71, atRiskIntervention: 95, atRiskControl: 84 },
    ] as ConstructedKmPoint[],
  },
} as const;
