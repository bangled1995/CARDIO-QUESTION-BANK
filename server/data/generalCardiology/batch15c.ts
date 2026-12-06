/**
 * Phase 7A General Cardiology Question Bank — Batch 15C (GC-0726 to GC-0738)
 * Categories: Preventive cardiology and dyslipidaemia (3), Hypertension (2),
 * Pulmonary hypertension (1), Adult congenital heart disease (2),
 * Pericardial diseases and myocarditis (3), Aortic and peripheral vascular diseases (1),
 * Cardiovascular disease in pregnancy (1).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_15C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0726',
    batchId: 'phase-7a-batch-15',
    title: 'Heterozygous familial hypercholesterolaemia (HeFH): Dutch Lipid Clinic Network diagnosis, cascade screening, and LDL-C goals',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Familial hypercholesterolaemia (HeFH)',
    learningObjective: 'Diagnose heterozygous familial hypercholesterolaemia (HeFH) using Dutch Lipid Clinic Network criteria (untreated LDL-C ≥4.9 mmol/L / ≥190 mg/dL, tendon xanthomas, premature corneal arcus <45 y, family history, LDLR/APOB/PCSK9 mutation), initiate early high-intensity statin + ezetimibe (± PCSK9i/inclisiran) targeting <1.8 mmol/L (<1.4 mmol/L if ASCVD/risk factor), and mandate family cascade screening (Class I).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '34-year-old man with untreated LDL-C 7.6 mmol/L (294 mg/dL), bilateral Achilles tendon xanthomas, and premature paternal MI at age 44.',
    medicalHistory: 'Asymptomatic, non-smoker, normal TSH/HbA1c/renal function; father died of MI at age 44; bilateral thickened nodular Achilles tendons and premature corneal arcus.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm, bilateral Achilles tendon xanthomas and corneal arcus at age 34.',
    clinicalVignette:
      'A 34-year-old asymptomatic non-smoking man presents with an untreated fasting LDL-C of 7.6 mmol/L (294 mg/dL), normal triglycerides (1.1 mmol/L), bilateral Achilles tendon xanthomas, and premature corneal arcus. His father died of myocardial infarction at age 44. Secondary causes of hypercholesterolaemia (hypothyroidism, nephrotic syndrome, cholestasis) are excluded. Under the 2025 ESC/EAS Dyslipidaemia Guidelines, how should his risk, treatment, and family evaluation be managed?',
    investigations: [
      { label: 'Fasting Lipids', value: 'Untreated LDL-C 7.6 mmol/L (294 mg/dL), TG 1.1 mmol/L, HDL-C 1.2 mmol/L', abnormal: true },
      { label: 'Physical Exam', value: 'Achilles tendon xanthomas + premature corneal arcus (<45 y); DLCN score >8 (Definite HeFH)', abnormal: true },
    ],
    options: [
      'Calculate his 10-year SCORE2 risk (which is <1% at age 34) and defer statin therapy until age 45',
      'Diagnose definite heterozygous familial hypercholesterolaemia (HeFH — NEVER use SCORE2/PCE risk equations because they drastically underestimate lifetime risk in FH!); initiate immediate high-intensity statin + ezetimibe (adding a PCSK9 inhibitor if goal is not achieved) targeting LDL-C <1.8 mmol/L (<70 mg/dL) AND ≥50% reduction (<1.4 mmol/L if ASCVD or another major risk factor), AND perform Class I cascade screening of all first-degree relatives including children!',
      'Treat with dietary cholesterol restriction alone for 2 years before considering pharmacotherapy',
      'Prescribe fenofibrate 160 mg daily as first-line monotherapy for HeFH',
      'Confirm genetic testing is strictly required before initiating statin therapy in definite clinical HeFH',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Untreated LDL-C 7.6 mmol/L + Achilles tendon xanthomas (6 points) + premature corneal arcus <45 y (4 points) + premature paternal CAD yields a Dutch Lipid Clinic Network (DLCN) score >>8 (DEFINITE HeFH)! Crucial ESC/EAS board principles:\n1. NEVER apply standard 10-year risk calculators (SCORE2 / Pooled Cohort Equations) to FH patients — young FH patients have deceptively low 10-year scores yet extreme lifelong cumulative LDL-C exposure and >10–20× premature MI risk!\n2. Risk & LDL-C Goals: HeFH WITHOUT ASCVD or major risk factors = HIGH RISK (LDL-C <1.8 mmol/L [<70 mg/dL] AND ≥50% drop); HeFH WITH ASCVD or another major risk factor = VERY HIGH RISK (LDL-C <1.4 mmol/L [<55 mg/dL] AND ≥50% drop)!\n3. Therapy: Start high-intensity statin + ezetimibe immediately (escalating to PCSK9 mAb/inclisiran if target missed; NEVER delay statin awaiting genetic results!).\n4. Cascade Screening (Class I): Screen ALL first-degree relatives (50% autosomal-dominant transmission!), including children from age 5–10 years (starting statins in affected HeFH children from age 8–10 years!).',
    incorrectOptionExplanations: {
      '0': 'Standard 10-year risk calculators (SCORE2) are invalid in FH because age dominates 10-year equations and misses massive lifelong cumulative LDL exposure.',
      '2': 'Diet alone lowers LDL-C by only ~5–10%, leaving an untreated LDL-C of 7.6 mmol/L catastrophically atherogenic.',
      '3': 'Fibrates lower triglycerides, not LDL-C in HeFH.',
      '4': 'Genetic testing (LDLR, APOB, PCSK9) confirms diagnosis and facilitates family cascade testing, but pharmacotherapy must NEVER be delayed while awaiting genotyping.',
    },
    pathophysiology:
      'Autosomal-dominant loss-of-function LDLR (85–90%), APOB, or gain-of-function PCSK9 mutations halve hepatic LDL clearance from birth, depositing cholesterol in tendons, cornea, aortic valve, and coronary arteries.',
    clinicalReasoning:
      'Age 34 + LDL-C 7.6 + Achilles xanthomas + corneal arcus + paternal MI age 44 = Definite HeFH -> Bypass SCORE2 -> High-intensity statin + ezetimibe (± PCSK9i) targeting <1.8 mmol/L & ≥50% drop + Class I family cascade screening!',
    clinicalManagementImplications:
      'Remember to also measure Lipoprotein(a) once in HeFH patients (elevated Lp(a) frequently compounds risk and mimics severe HeFH) and counsel women of childbearing age on pausing statins during pregnancy/lactation.',
    examinationPearl:
      'HeFH Exam Rules (ESC/EAS): NEVER use SCORE2/PCE! HeFH alone = High Risk (LDL <1.8 mmol/L); HeFH + ASCVD or major RF = Very High Risk (LDL <1.4 mmol/L)! Start High-intensity Statin + Ezetimibe (± PCSK9i)! Mandatory Class I CASCADE SCREENING of first-degree relatives (children screened at age 5–10 y)!',
    commonExaminationTrap:
      'Calculating a low 10-year SCORE2 risk in a 34-year-old with HeFH and deferring statin therapy.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0727',
    batchId: 'phase-7a-batch-15',
    title: 'Coronary artery calcium (CAC) scoring in borderline/intermediate primary prevention: power of zero vs CAC ≥100–300',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Subclinical atherosclerosis imaging and statin decision-making',
    learningObjective: 'Apply ACC/AHA and ESC primary prevention guidance on Coronary Artery Calcium (CAC) scoring in uncertain/borderline-to-intermediate risk asymptomatic adults: CAC = 0 ("power of zero") safely defers statin therapy for 3–5 years (EXCEPT in smokers, diabetics, or strong premature FH!), whereas CAC ≥100 Agatston units (or ≥75th percentile) strongly favours initiating statin therapy (and CAC ≥300–400 identifies high-risk equivalence).',
    difficulty: 'Foundation',
    questionType: 'Risk stratification',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '58-year-old asymptomatic non-smoking man without diabetes, 10-year ASCVD risk 9.2%, reluctant to start a statin, with CAC = 0.',
    medicalHistory: 'No diabetes, non-smoker, no family history of premature CAD, LDL-C 3.3 mmol/L (128 mg/dL), BP 126/76 mmHg; CAC score = 0 Agatston units.',
    clinicalExamination: 'BP 126/76 mmHg, HR 66 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 58-year-old asymptomatic non-smoking man without diabetes or family history of premature CAD has an intermediate 10-year ASCVD risk of 9.2% and LDL-C of 3.3 mmol/L (128 mg/dL). Because he is reluctant to start lifelong statin therapy, a non-contrast coronary artery calcium (CAC) scan is performed and returns a score of 0 Agatston units. Under the 2019 ACC/AHA Primary Prevention and 2021 SCCT CAC Consensus guidelines, what is the most appropriate next step?',
    investigations: [
      { label: 'Risk & CAC Scan', value: '10-yr ASCVD risk 9.2%, non-smoker, non-diabetic, no premature FH; CAC = 0 Agatston units', abnormal: false },
    ],
    options: [
      'Reasonable to DEFER statin therapy (Class IIa — "power of zero" reclassifies his 10-year ASCVD event rate to <5%!) while reinforcing healthy lifestyle measures and repeating risk assessment/CAC in 5 years',
      'Proceed immediately to invasive coronary angiography because CAC = 0 misses 90% of calcified plaques',
      'Mandate immediate high-intensity rosuvastatin 40 mg plus evolocumab regardless of CAC = 0',
      'Initiate low-dose aspirin 100 mg daily for primary prevention because CAC = 0 indicates low bleeding risk',
      'Repeat the CAC scan every 6 months to catch early micro-calcification',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In asymptomatic borderline-to-intermediate-risk primary prevention adults (5–20% 10-year ASCVD risk) where the statin decision is uncertain, a CAC score of 0 Agatston units ("the power of zero") confers an exceptionally low 10-year ASCVD event rate (~1.5–3%) — making it Class IIa reasonable to WITHHOLD/DEFER statin therapy and reassess in 5 years! CRITICAL EXCEPTIONS where CAC = 0 does NOT justify withholding a statin: (1) Current CIGARETTE SMOKERS, (2) DIABETES MELLITUS, (3) Strong family history of premature ASCVD / Familial Hypercholesterolaemia (LDL ≥4.9 mmol/L), and (4) SYMPTOMATIC chest pain patients (CAC = 0 does not exclude non-calcified vulnerable plaque in acute/symptomatic patients!). Conversely, CAC ≥100 AU (or ≥75th age/sex/race percentile) strongly favours statin initiation (and CAC ≥300–400 identifies very high-risk primary prevention)!',
    incorrectOptionExplanations: {
      '1': 'Invasive coronary angiography has zero role in an asymptomatic adult with CAC = 0.',
      '2': 'The entire purpose of ordering CAC in an uncertain intermediate-risk non-diabetic non-smoker is to reclassify risk downward when CAC = 0.',
      '3': 'Routine aspirin is NOT recommended for primary prevention in low-risk adults with CAC = 0 (bleeding harm outweighs minimal benefit — aspirin primary prevention may only be considered in select high-risk CAC ≥100–300 adults with very low bleeding risk).',
      '4': 'When CAC = 0, the warranty period is 3–5+ years; scanning every 6 months adds needless radiation and cost.',
    },
    pathophysiology:
      'Calcification accompanies mature atherosclerotic plaque progression; complete absence of coronary calcium in an asymptomatic non-smoker without diabetes signals minimal plaque burden and very low 5–10 year MI risk.',
    clinicalReasoning:
      'Asymptomatic intermediate-risk (9.2%) non-smoker, non-diabetic, no premature FH + CAC = 0 -> "Power of zero" -> Safe to defer statin (Class IIa) + lifestyle + reassess in 5 years!',
    clinicalManagementImplications:
      'Remember that CAC scoring is NEVER repeated simply to "track statin response" — statins actually INCREASE coronary plaque calcium density (stabilizing soft lipid cores into dense calcified caps), so CAC scores often RISE on statin therapy despite falling MI risk!',
    examinationPearl:
      'CAC Primary Prevention Rules (ACC/AHA & SCCT): CAC = 0 -> Defer statin 3–5 yr (EXCEPT Smokers, Diabetes, Strong Premature FH, or LDL ≥190 mg/dL)! CAC ≥100 (or ≥75th %ile) -> Start Statin! NEVER re-scan CAC to monitor statin efficacy (statins INCREASE plaque calcium density while stabilizing plaques)!',
    commonExaminationTrap:
      'Repeating a CAC scan on statin therapy and mistaking a rising CAC score for statin failure, or using CAC = 0 to withhold statins in a diabetic or heavy smoker.',
    guidelineIds: [
      { id: 'acc-aha-2019-primary-prevention', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'scct-2021-plaque-cac-consensus', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0728',
    batchId: 'phase-7a-batch-15',
    title: 'Inclisiran (siRNA targeting hepatic PCSK9 mRNA) vs monoclonal anti-PCSK9 antibodies: mechanism and dosing schedule',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'RNA-targeted lipid-lowering therapeutics (PCSK9 siRNA)',
    learningObjective: 'Distinguish inclisiran (GalNAc-conjugated small interfering RNA [siRNA] inhibiting intracellular hepatic PCSK9 mRNA translation via RISC, dosed Day 0, Month 3, then every 6 months subcutaneously, lowering LDL-C ~50%) from evolocumab/alirocumab (extracellular monoclonal antibodies dosed every 2–4 weeks with completed CVOTs FOURIER/ODYSSEY OUTCOMES).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '65-year-old man with established ASCVD, poor adherence to self-injected biweekly pens, and LDL-C 2.4 mmol/L despite rosuvastatin 40 mg + ezetimibe 10 mg.',
    medicalHistory: 'Prior 2-vessel PCI; LDL-C 2.4 mmol/L (93 mg/dL) on maximally tolerated rosuvastatin 40 mg + ezetimibe 10 mg; asks about twice-yearly clinic-administered inclisiran vs evolocumab/alirocumab.',
    clinicalExamination: 'BP 124/72 mmHg, HR 64 bpm, stable CCS.',
    clinicalVignette:
      'A 65-year-old man with prior multivessel PCI has an LDL-C of 2.4 mmol/L (93 mg/dL) despite rosuvastatin 40 mg plus ezetimibe 10 mg daily. He struggles with self-administering biweekly subcutaneous injections and asks how inclisiran differs from evolocumab and alirocumab in mechanism of action, dosing schedule, and current cardiovascular outcomes evidence. Which statement is MOST accurate?',
    investigations: [
      { label: 'Lipid Panel on Max Oral Rx', value: 'LDL-C 2.4 mmol/L (93 mg/dL; goal <1.4 mmol/L / <55 mg/dL)', abnormal: true },
    ],
    options: [
      'Inclisiran is an oral daily ATP-citrate lyase inhibitor that lowers LDL-C by 20%',
      'Inclisiran is a GalNAc-conjugated small interfering RNA (siRNA) taken up selectively by hepatocytes that degrades intracellular PCSK9 mRNA via the RISC complex, lowering LDL-C by ~50% with healthcare-administered subcutaneous dosing at Day 0, Month 3, and every 6 months thereafter (improving adherence), whereas evolocumab/alirocumab are monoclonal antibodies binding circulating PCSK9 every 2–4 weeks with already-completed large CV outcome trials (FOURIER / ODYSSEY OUTCOMES)',
      'Inclisiran permanently edits the human genomic DNA PCSK9 gene via CRISPR',
      'Inclisiran lowers LDL-C by only 15% and requires monthly intravenous infusions',
      'Inclisiran eliminates the need to continue statin therapy once started',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Inclisiran is a first-in-class double-stranded small interfering RNA (siRNA) conjugated to triantennary N-acetylgalactosamine (GalNAc), which targets hepatocyte asialoglycoprotein receptors with high liver specificity. Inside hepatocytes, inclisiran loads into the RNA-induced silencing complex (RISC) and catalytically cleaves PCSK9 mRNA — blocking hepatic PCSK9 synthesis for months! This yields durable ~50% LDL-C reduction (ORION-9/10/11) with clinic-administered subcutaneous dosing on Day 0, Month 3, and then TWICE YEARLY (every 6 months) — a major adherence advantage! By contrast, evolocumab and alirocumab are monoclonal antibodies that bind circulating extracellular PCSK9 (requiring self-injection every 2–4 weeks, ~55–60% LDL-C reduction) and currently hold the completed Class I large cardiovascular outcome trials (FOURIER, ODYSSEY OUTCOMES; dedicated inclisiran CVOTs ORION-4 and VICTORION-2P are ongoing).',
    incorrectOptionExplanations: {
      '0': 'That describes bempedoic acid, not inclisiran.',
      '2': 'Inclisiran acts reversibly at the mRNA level via RISC degradation; it does NOT alter genomic DNA.',
      '3': 'Inclisiran lowers LDL-C by ~50% (similar to PCSK9 mAbs) and is given subcutaneously at Month 0, Month 3, then every 6 months.',
      '4': 'PCSK9-targeted therapies (mAbs and inclisiran) are added ON TOP OF maximally tolerated statin + ezetimibe (unless truly statin-intolerant).',
    },
    pathophysiology:
      'Silencing hepatic PCSK9 mRNA prevents PCSK9-mediated lysosomal degradation of hepatocyte LDL receptors, allowing continuous LDL receptor recycling to the cell surface and rapid clearance of circulating LDL particles.',
    clinicalReasoning:
      'Inclisiran = Liver-targeted GalNAc siRNA degrading PCSK9 mRNA (RISC) -> ~50% LDL-C drop, dosed Day 0, Month 3, then Q6M SC -> Adherence edge vs biweekly mAbs (evolocumab/alirocumab) which hold completed FOURIER/ODYSSEY CVOTs!',
    clinicalManagementImplications:
      'Under the 2022 ACC Nonstatin ECDP and 2025 ESC/EAS guidelines, PCSK9 mAbs (evolocumab/alirocumab) remain preferred first-line injectable PCSK9 therapy when proven CV outcome data are prioritized, while inclisiran is an excellent alternative especially when adherence to frequent self-injections is poor.',
    examinationPearl:
      'PCSK9 Therapy Comparison: Evolocumab / Alirocumab = mAbs binding extracellular PCSK9, Q2W–Q4W SC, ~60% ↓LDL, completed CVOTs (FOURIER / ODYSSEY)! Inclisiran = GalNAc-siRNA cleaving hepatic PCSK9 mRNA (RISC), Day 0 -> Mo 3 -> Q6M SC, ~50% ↓LDL (ORION-10/11)!',
    commonExaminationTrap:
      'Confusing inclisiran (siRNA Q6M) with bempedoic acid (oral ACL inhibitor) or claiming inclisiran permanently edits genomic DNA.',
    guidelineIds: [
      { id: 'acc-2022-nonstatin-ecdp', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0729',
    batchId: 'phase-7a-batch-15',
    title: 'Resistant hypertension pharmacotherapy (PATHWAY-2): spironolactone as 4th-line agent and renal denervation criteria',
    category: 'Hypertension',
    subcategory: 'True resistant hypertension management (2024 ESC & 2025 AHA/ACC)',
    learningObjective: 'Confirm true resistant hypertension (office BP ≥140/90 on optimal doses of 3 drugs including a thiazide/thiazide-like diuretic + RAS blocker + CCB, after excluding pseudo-resistance/non-adherence/white-coat via ABPM), add SPIRONOLACTONE (25–50 mg/day) as the Class I/IIa preferred 4th-line drug (PATHWAY-2 — when eGFR ≥30 and K+ <4.5), and consider catheter renal denervation (Class IIb) only at high-volume centres for selected uncontrolled resistant HTN.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '60-year-old man with confirmed true resistant hypertension (24-h ABPM 154/92 mmHg) on maximal single-pill amlodipine + perindopril + indapamide.',
    medicalHistory: 'Adherence verified by pharmacy refill and witnessed dosing; secondary causes (primary aldosteronism, renal artery stenosis, phaeochromocytoma, OSA) excluded; eGFR 66 mL/min/1.73m², serum K+ 4.0 mmol/L.',
    clinicalExamination: 'Office BP 162/96 mmHg, HR 72 bpm, BMI 29 kg/m², normal physical examination.',
    clinicalVignette:
      'A 60-year-old man has confirmed true resistant hypertension (24-hour ambulatory BP 154/92 mmHg, witnessed medication adherence, secondary hypertension excluded) despite maximally tolerated triple therapy with perindopril 8 mg, amlodipine 10 mg, and indapamide 2.5 mg daily. His eGFR is 66 mL/min/1.73m² and serum potassium is 4.0 mmol/L. Under the 2024 ESC and 2025 AHA/ACC Hypertension Guidelines (based on the PATHWAY-2 randomized trial), which 4th-line antihypertensive medication is MOST effective?',
    investigations: [
      { label: 'BP & Renal Labs', value: '24-h ABPM 154/92 mmHg on max ACEi + CCB + thiazide-like diuretic; eGFR 66 mL/min, K+ 4.0 mmol/L', abnormal: true },
    ],
    options: [
      'Add an angiotensin receptor blocker (valsartan 160 mg) on top of perindopril 8 mg',
      'Add hydralazine 25 mg twice daily as first-choice 4th-line agent',
      'Add low-dose spironolactone 25–50 mg daily (superior to bisoprolol and doxazosin in PATHWAY-2; if spironolactone is not tolerated, use eplerenone, amiloride, beta-blocker, or alpha-blocker) while monitoring serum potassium and renal function',
      'Refer immediately for bilateral adrenalectomy despite negative primary aldosteronism screening',
      'Stop indapamide and switch to oral minoxidil monotherapy',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'True resistant hypertension requires confirmed uncontrolled out-of-office BP (ABPM/HBPM) and verified adherence on maximally tolerated doses of 3 complementary agents: RAS blocker (ACEi/ARB) + CCB + thiazide/thiazide-like diuretic (chlorthalidone/indapamide preferred!). In the landmark PATHWAY-2 crossover randomized trial, SPIRONOLACTONE (25–50 mg daily) lowered systolic BP roughly TWICE as much as bisoprolol or doxazosin (achieving BP control in ~60% of resistant HTN patients!) — establishing spironolactone as the clear preferred 4th-line drug in BOTH the 2024 ESC and 2025 AHA/ACC Hypertension Guidelines (provided eGFR ≥30–45 mL/min and K+ <4.5 mmol/L; use eplerenone or amiloride if gynaecomastia occurs, or beta-blocker/doxazosin/chlorthalidone-loop switch if eGFR <30 / hyperkalaemia!).',
    incorrectOptionExplanations: {
      '0': 'Combining an ACE inhibitor with an ARB (dual RAS blockade) is strictly CLASS III CONTRAINDICATED (ONTARGET: ↑AKI, ↑hyperkalaemia, ↑hypotension, zero CV benefit!).',
      '1': 'Hydralazine causes reflex tachycardia, fluid retention, and drug-induced lupus and is reserved as late-line therapy behind MRA, beta-blockers, and alpha-blockers.',
      '3': 'Adrenalectomy is reserved strictly for unilateral aldosterone-producing adenoma confirmed by AVS, never non-aldosteronism resistant hypertension.',
      '4': 'Minoxidil causes severe fluid retention, pericardial effusion, reflex tachycardia, and hirsutism and is a last-resort agent requiring potent loop diuretic + beta-blocker co-therapy.',
    },
    pathophysiology:
      'True resistant hypertension is overwhelmingly driven by subclinical sodium/volume retention and inappropriate aldosterone excess, explaining the dramatic superiority of mineralocorticoid receptor blockade (spironolactone) over beta- or alpha-blockers.',
    clinicalReasoning:
      'Confirmed true resistant HTN (max ACEi + CCB + thiazide-like diuretic, adherent, ABPM 154/92, eGFR 66, K+ 4.0) -> 4th-line SPIRONOLACTONE 25–50 mg/day (PATHWAY-2 winner)! NEVER combine ACEi + ARB (Class III)!',
    clinicalManagementImplications:
      'Remember the 2024 ESC Hypertension Guidelines stance on catheter-based RENAL DENERVATION (RDN): Class IIb (may be considered at high-volume centres after shared decision-making in true resistant HTN on ≥3 drugs with eGFR ≥40 mL/min; Class III if eGFR <40 or secondary HTN!).',
    examinationPearl:
      'Resistant HTN Ladder (PATHWAY-2 / 2024 ESC): Confirm adherence + ABPM + exclude secondary HTN -> Core 3 = RASi + CCB + Thiazide-like diuretic -> 4th-line WINNER = SPIRONOLACTONE (if eGFR ≥30 & K+ <4.5; else eplerenone/amiloride/beta-blocker/doxazosin)! NEVER ACEi + ARB (Class III)!',
    commonExaminationTrap:
      'Adding an ARB to an ACE inhibitor (Class III!) or choosing hydralazine/doxazosin ahead of spironolactone in resistant hypertension with normal K+ and eGFR.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0730',
    batchId: 'phase-7a-batch-15',
    title: 'Atherosclerotic renal artery stenosis (ARAS) vs fibromuscular dysplasia (FMD): medical therapy (CORAL) vs angioplasty indications',
    category: 'Hypertension',
    subcategory: 'Renovascular hypertension and renal artery revascularisation',
    learningObjective: 'Distinguish atherosclerotic renal artery stenosis (ARAS — optimal medical therapy first-line per CORAL/ASTRAL; stenting reserved ONLY for flash pulmonary oedema [Pickering syndrome], rapidly progressive renal failure in bilateral/solitary-kidney stenosis, or truly refractory severe HTN) from fibromuscular dysplasia (FMD — "string-of-beads" medial fibroplasia in young women, treated effectively with balloon angioplasty WITHOUT routine stenting!).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '71-year-old man with bilateral severe atherosclerotic renal artery stenosis presenting with 3 recurrent episodes of sudden flash pulmonary oedema despite normal LVEF.',
    medicalHistory: 'Diffuse atherosclerosis, smoker, LVEF 60% with normal valves; 3 sudden admissions for flash pulmonary oedema (Pickering syndrome) accompanied by BP 210/110 mmHg and transient acute kidney injury when ramipril was tried; CTA confirms 85% bilateral ostial atherosclerotic renal artery stenoses.',
    clinicalExamination: 'BP 178/94 mmHg, HR 86 bpm, paraumbilical systolic-diastolic bruit, recovering from pulmonary oedema.',
    clinicalVignette:
      'A 71-year-old man with preserved LVEF (60%) and normal cardiac valves has been hospitalised THREE times in 4 months with sudden, unexplained "flash" pulmonary oedema (Pickering syndrome) accompanied by severe hypertension (BP 210/110 mmHg) and a 45% acute rise in serum creatinine whenever an ACE inhibitor is introduced. CT angiography confirms bilateral 85% ostial atherosclerotic renal artery stenoses. Applying the 2024 ESC PAAD and 2024 ESC Hypertension Guidelines, what is the appropriate management?',
    investigations: [
      { label: 'Renal CT Angiography', value: 'Bilateral 85% ostial atherosclerotic renal artery stenoses', abnormal: true },
      { label: 'Clinical Syndrome', value: '3× recurrent flash pulmonary oedema (Pickering syndrome) + LVEF 60% + severe AKI with ACEi', abnormal: true },
    ],
    options: [
      'Avoid renal artery stenting strictly because CORAL proved renal revascularisation is NEVER indicated in any atherosclerotic renal artery stenosis',
      'Perform percutaneous renal artery stenting (Class IIa/IIb rescue indication!) because although routine stenting of UNCOMPLICATED unilateral ARAS is Class III (CORAL/ASTRAL), recurrent FLASH PULMONARY OEDEMA (Pickering syndrome) with high-grade bilateral ARAS (or solitary kidney) is a classic accepted clinical indication for renal artery revascularisation alongside intensive medical therapy!',
      'Perform plain balloon angioplasty without stenting because ostial atherosclerotic plaque never recoils',
      'Start maximal dual RAS blockade (ramipril + losartan) despite bilateral 85% stenosis and acute creatinine surge',
      'Initiate chronic loop diuretics alone without evaluating revascularisation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'This tests the EXACT nuance between routine vs high-risk atherosclerotic renal artery stenosis (ARAS):\n1. Routine uncomplicated ARAS (especially unilateral, well-controlled BP, stable eGFR): ASTRAL and CORAL proved stenting adds NO benefit over optimal medical therapy (statin, antiplatelet, BP control) -> Routine revascularisation is CLASS III (NOT recommended)! Note also that in UNILATERAL ARAS, ACEi/ARB IS safe and first-line!\n2. HIGH-RISK COMPLICATED ARAS (THIS PATIENT!): Recurrent unexplained FLASH PULMONARY OEDEMA ("Pickering syndrome") or acute decompensated HF with bilateral ≥70–80% ARAS (or solitary functioning kidney), rapidly declining renal function/AKI on RAS blockade, or refractory hypertension failing ≥3 drugs IS a classic accepted indication for percutaneous renal artery STENTING (ostial calcified plaque requires a STENT to prevent elastic recoil — unlike FMD where plain balloon angioplasty WITHOUT stenting is first-line!)!',
    incorrectOptionExplanations: {
      '0': 'CORAL explicitly EXCLUDED patients with recurrent flash pulmonary oedema and rapidly progressive renal failure in bilateral high-grade stenosis — Pickering syndrome remains the quintessential clinical indication for renal artery stenting!',
      '2': 'Ostial ATHEROSCLEROTIC stenosis recoils severely after balloon angioplasty alone and requires STENTING (contrast with mid-distal Fibromuscular Dysplasia [FMD], where plain BALLOON angioplasty without stenting is preferred!).',
      '3': 'Dual RAS blockade is always Class III contraindicated, and ACEi/ARB in severe bilateral ≥85% ARAS caused a >30% (45%) acute drop in GFR due to loss of efferent arteriolar tone.',
      '4': 'Diuretics alone fail to stop recurrent Pickering flash pulmonary oedema driven by bilateral renal ischaemia and episodic surges in angiotensin II/fluid retention.',
    },
    pathophysiology:
      'Bilateral renal ischaemia prevents pressure natriuresis (no contralateral normal kidney to excrete sodium!) while driving surges of angiotensin II and sympathetic vasoconstriction, abruptly flooding the pulmonary capillaries with fluid despite normal LVEF.',
    clinicalReasoning:
      'Normal LVEF + 3× Flash pulmonary oedema (Pickering syndrome) + Bilateral 85% ostial ARAS + AKI on ACEi -> Classic high-risk exception to CORAL -> Percutaneous Renal Artery STENTING + statin/antiplatelet/BP control!',
    clinicalManagementImplications:
      'Always contrast ARAS vs FMD cleanly: ARAS = older, ostial, CORAL -> medical therapy unless Pickering/bilateral AKI/refractory HTN -> STENTING! FMD = younger woman, mid-distal "string of beads" -> Plain BALLOON ANGIOPLASTY (no routine stent!)!',
    examinationPearl:
      'Renal Artery Stenosis Board Contrast: (1) Routine Uncomplicated ARAS -> Medical Therapy ONLY (CORAL/ASTRAL; stenting Class III)! (2) Bilateral/Solitary ARAS + Flash Pulmonary Oedema (Pickering) / Rapid AKI -> Renal Artery STENTING! (3) Fibromuscular Dysplasia (FMD, "string-of-beads") -> Plain BALLOON ANGIOPLASTY (no stent)!',
    commonExaminationTrap:
      'Misapplying CORAL to deny renal artery stenting in a patient with bilateral 85% stenosis and recurrent Pickering flash pulmonary oedema, or confusing FMD (balloon alone) with ostial ARAS (stent).',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['angio', 'ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0731',
    batchId: 'phase-7a-batch-15',
    title: 'Pulmonary veno-occlusive disease (PVOD / PCH): fatal pulmonary oedema trap after PAH vasodilators and urgent transplant referral',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1\' pulmonary veno-occlusive disease (PVOD/PCH)',
    learningObjective: 'Recognize Pulmonary Veno-Occlusive Disease (PVOD / EIF2AK4 mutation or alkylating chemotherapy exposure): severe pre-capillary PH with strikingly LOW DLCO (<50%), severe resting/exercise hypoxaemia, classic HRCT triad (centrilobular ground-glass opacities, interlobular septal thickening, mediastinal lymphadenopathy), and catastrophic acute pulmonary oedema upon initiating PAH vasodilators -> refer IMMEDIATELY for lung transplantation!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '34-year-old man with severe pre-capillary PH, DLCO 32%, HRCT septal lines/ground-glass nodules/lymphadenopathy, who develops flash pulmonary oedema within 48 hours of starting IV epoprostenol.',
    medicalHistory: 'Prior cyclophosphamide chemotherapy for lymphoma 4 years ago; RHC showed mPAP 54 mmHg, PAWP 10 mmHg, PVR 11 WU; DLCO 32% predicted, resting SpO2 87%; developed severe bilateral pulmonary oedema 48 hours after initiating IV epoprostenol.',
    clinicalExamination: 'BP 98/62 mmHg, HR 114 bpm, SpO2 82% on 10 L/min O2, diffuse bilateral crackles, elevated JVP.',
    clinicalVignette:
      'A 34-year-old man (history of cyclophosphamide exposure 4 years ago) diagnosed with severe pre-capillary pulmonary hypertension (mPAP 54 mmHg, PAWP 10 mmHg, PVR 11 WU) has a strikingly reduced diffusing capacity (DLCO 32% predicted) and severe resting hypoxaemia (SpO2 87%). High-resolution chest CT shows smooth interlobular septal thickening, centrilobular ground-glass opacities, and enlarged mediastinal lymph nodes. Within 48 hours of starting intravenous epoprostenol, he develops severe acute bilateral pulmonary oedema and worsening hypoxaemia. What is the diagnosis and ONLY definitive life-saving therapy?',
    investigations: [
      { label: 'RHC & PFTs', value: 'mPAP 54, PAWP 10 (normal!), PVR 11 WU; DLCO 32% predicted; SpO2 87%', abnormal: true },
      { label: 'HRCT Chest', value: 'Smooth interlobular septal thickening + centrilobular ground-glass opacities + mediastinal lymphadenopathy', abnormal: true },
    ],
    options: [
      'Idiopathic PAH with inadequate vasodilator dosing; triple the epoprostenol infusion rate immediately',
      'Chronic thromboembolic pulmonary hypertension (CTEPH); refer for surgical pulmonary endarterectomy',
      'Occult HFpEF; switch to high-dose sildenafil plus macitentan',
      'Pulmonary veno-occlusive disease / pulmonary capillary haemangiomatosis (PVOD/PCH — often EIF2AK4 biallelic or alkylating-agent induced): arteriolar vasodilators flood obstructed post-capillary venules causing lethal pulmonary oedema (while PAWP looks falsely normal because the wedged catheter reflects large unaffected veins!); immediately stop/avoid aggressive PAH vasodilators, provide supportive O2/diuretics, and refer URGENTLY for LUNG TRANSPLANTATION (Class I)!',
      'Acute viral pneumonia unrelated to epoprostenol therapy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Pulmonary Veno-Occlusive Disease / Pulmonary Capillary Haemangiomatosis (PVOD/PCH — Group 1.6, linked to biallelic EIF2AK4 mutations, alkylating agents like cyclophosphamide/mitomycin, or organic solvents) is the MOST CLASSIC BOARD TRAP IN PULMONARY HYPERTENSION!\nWhy PAWP looks NORMAL (10 mmHg): The wedged PA catheter reflects downstream pressure in LARGER unaffected pulmonary veins, completely missing fibrotic occlusion of the microscopic small pulmonary VENULES!\nDiagnostic Clinical-Radiologic Signature (avoiding dangerous lung biopsy!):\n1. Pre-capillary RHC haemodynamics (mPAP 54, PAWP 10, PVR 11) WITH disproportionately severe hypoxaemia and VERY LOW DLCO (<50% — here 32%!).\n2. Classic HRCT TRIAD: (a) Smooth interlobular septal thickening (Kerley B lines), (b) Centrilobular ground-glass opacities, and (c) Mediastinal lymphadenopathy!\n3. Catastrophic FLASH PULMONARY OEDEMA after starting PAH vasodilators (epoprostenol/ERA/PDE5i), which dilate pre-capillary arterioles and massively raise capillary hydrostatic pressure against fixed occluded downstream venules!\nDefinitive Management (2022 ESC/ERS PH Guidelines, Class I): IMMEDIATE referral for LUNG TRANSPLANTATION at diagnosis (no proven curative medical therapy; avoid lung biopsy due to extreme mortality!).',
    incorrectOptionExplanations: {
      '0': 'Escalating epoprostenol in PVOD causes fatal flooding pulmonary oedema by dilating arterioles upstream of fixed occluded pulmonary venules!',
      '1': 'CTEPH shows mismatched V/Q defects and thromboembolic webs, not the PVOD HRCT triad + flash pulmonary oedema on epoprostenol.',
      '2': 'PAWP is normal (10 mmHg) and HRCT shows classic PVOD triad; PDE5i/ERAs also precipitate pulmonary oedema in PVOD.',
      '4': 'Abrupt bilateral pulmonary oedema triggered within 48 hours of epoprostenol in a patient with DLCO 32% and the classic HRCT triad is pathognomonic for PVOD.',
    },
    pathophysiology:
      'Fibrous obliteration of small pulmonary venules obstructs capillary outflow; vasodilating upstream arterioles spikes pulmonary capillary transudation while normal large-vein pressure masks the obstruction on PAWP.',
    clinicalReasoning:
      'Cyclophosphamide history + Pre-capillary RHC (normal PAWP 10) + DLCO 32% + HRCT triad (septal lines + centrilobular GGO + mediastinal nodes) + Flash pulmonary oedema on epoprostenol = PVOD -> Stop/avoid vasodilators + IMMEDIATE Lung Transplant Referral (Class I)!',
    clinicalManagementImplications:
      'Also remember that surgical lung biopsy is CONTRAINDICATED in suspected PVOD because of prohibitive perioperative mortality — diagnosis is made non-invasively via HRCT triad + very low DLCO + EIF2AK4 genetic testing!',
    examinationPearl:
      'PVOD / PCH Board Classic (2022 ESC/ERS): Normal PAWP + Very Low DLCO (<50%) + Severe Hypoxaemia + HRCT Triad (Septal thickening + Centrilobular GGO + Mediastinal Nodes) + Cyclophosphamide / EIF2AK4 + FLASH PULMONARY OEDEMA on Epoprostenol! Action: NO lung biopsy, avoid aggressive PAH vasodilators, URGENT LUNG TRANSPLANT (Class I)!',
    commonExaminationTrap:
      'Escalating epoprostenol or ordering a surgical lung biopsy in a patient with suspected pulmonary veno-occlusive disease.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['haemodynamics', 'ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0732',
    batchId: 'phase-7a-batch-15',
    title: 'Congenitally corrected transposition of the great arteries (ccTGA / L-TGA): systemic RV failure, complete AV block, and Ebsteinoid tricuspid valve',
    category: 'Adult congenital heart disease',
    subcategory: 'Transposition of the great arteries (ccTGA / L-TGA)',
    learningObjective: 'Recognize congenitally corrected transposition of the great arteries (ccTGA / L-TGA — double discordance: AV discordance + VA discordance, morphological RV serving as systemic ventricle): classic late adult complications are progressive systemic RV systolic failure, severe systemic TR (often Ebstein-like), and progressive COMPLETE AV BLOCK (~2%/year due to abnormal anterior elongated His bundle!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Complication recognition',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '46-year-old man with previously undiagnosed ccTGA (L-TGA) presenting with exertional dyspnoea, complete AV block, and severe systemic AV valve regurgitation.',
    medicalHistory: 'No childhood cyanosis or heart surgery; presents at age 46 with syncope and dyspnoea; ECG shows Q waves in V1–V2 (absent in V5–V6 due to reversed septal depolarisation) and complete heart block; echo shows AV and VA discordance with a heavily trabeculated systemic right ventricle (RVEF 38%) and severe systemic tricuspid regurgitation.',
    clinicalExamination: 'BP 114/70 mmHg, HR 42 bpm, pansystolic apical murmur, elevated JVP.',
    clinicalVignette:
      'A 46-year-old man with no history of childhood cyanosis or cardiac surgery presents with syncope and progressive dyspnoea. His 12-lead ECG shows complete AV block and Q waves in V1–V2 with absent Q waves in I, aVL, and V5–V6 (reversed ventricular septal depolarisation). Echocardiography and cardiac MRI diagnose congenitally corrected transposition of the great arteries (ccTGA / L-TGA: double AV and VA discordance), with a dilated, heavily trabeculated systemic morphological right ventricle (systemic RVEF 38%) and severe systemic tricuspid valve regurgitation. Which statement accurately describes the natural history and management of ccTGA in adults?',
    investigations: [
      { label: 'ECG', value: 'Complete AV block + Q waves in V1–V2 with ABSENT Q waves in V5–V6 (reversed septal depolarisation)', abnormal: true },
      { label: 'Echo & CMR', value: 'Double discordance (ccTGA): morphological RV is systemic ventricle (EF 38%) with severe systemic TR', abnormal: true },
    ],
    options: [
      'Complete AV block is extremely rare in ccTGA because the His bundle is normally positioned',
      'ccTGA patients classically present in mid-adulthood with THREE hallmark complications: (1) progressive COMPLETE AV BLOCK (~2%/year due to an abnormally long anterior AV node/His bundle), (2) progressive SYSTEMIC TRICUSPID REGURGITATION (often Ebstein-like malformation), and (3) SYSTEMIC RV FAILURE — warranting systemic tricuspid valve REPLACEMENT (preferred over repair!) BEFORE systemic RVEF drops below 40% AND CRT/physiologic pacing (rather than univentricular pacing alone, which worsens systemic RV failure!)',
      'Because he has never been cyanotic, the systemic morphological RV has identical lifelong durability to a normal LV',
      'Transcatheter mitral clip of the subpulmonary mitral valve is first-line therapy',
      'Immediate arterial switch operation (Jatene procedure) is Class I indicated at age 46',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In Congenitally Corrected Transposition of the Great Arteries (ccTGA / L-TGA), blood flows physiologically in series (RA -> morphologic LV -> PA -> lungs -> LA -> morphologic RV -> Aorta) because of DOUBLE DISCORDANCE (both AV and VA discordance), so patients have NO cyanosis and often go undiagnosed until age 40–60! Three signature board-exam hallmarks of ccTGA:\n1. Reversed Septal Depolarisation on ECG: Q waves in RIGHT precordial leads (V1–V2) and NO Q waves in left leads (I, aVL, V5–V6) — frequently misread as "prior anteroseptal MI"!\n2. High Incidence of Spontaneous COMPLETE AV BLOCK (~2% per year!) because the displaced anterior AV node sends an abnormally long, fragile His bundle around the pulmonary outflow tract! Crucially, standard single-site subpulmonary LV pacing causes severe dyssynchrony and precipitates systemic RV failure — so BIVENTRICULAR CRT (or conduction system pacing) should be strongly considered when pacing is needed in ccTGA!\n3. Systemic Tricuspid Valve Regurgitation & Systemic RV Failure: Because the tricuspid valve is often dysplastic/Ebstein-like and exposed to systemic pressure, severe systemic TR accelerates systemic RV failure -> under the 2020 ESC ACHD Guidelines, SYSTEMIC TRICUSPID VALVE REPLACEMENT (preferred over repair, which has high recurrence!) is recommended BEFORE systemic RVEF declines below 40%!',
    incorrectOptionExplanations: {
      '0': 'Spontaneous complete AV block is ONE OF THE MOST CHARACTERISTIC complications of ccTGA (~2%/year cumulative risk, affecting >30–40% by adulthood!).',
      '2': 'A morphological right ventricle (triangular, single RCA blood supply, tricuspid AV valve) is poorly suited to lifelong systemic pressures and progressively fails in mid-adulthood.',
      '3': 'The failing systemic AV valve is the morphologic TRICUSPID valve (the mitral valve sits on the low-pressure subpulmonary side!).',
      '4': 'Arterial switch (or double switch) is performed in childhood/infancy before LV deconditioning; it is NOT performed at age 46 with a failing systemic RV.',
    },
    pathophysiology:
      'Double AV/VA discordance places the morphological RV and tricuspid valve under chronic systemic afterload while displacing the AV conduction axis anteriorly, predisposing to progressive conduction fibrosis, systemic TR, and systemic RV failure.',
    clinicalReasoning:
      'Adult without childhood cyanosis + Q waves V1–V2 (absent V5–V6) + Complete AV block + Systemic RV + Severe systemic TR = ccTGA (L-TGA) -> Systemic TV REPLACEMENT before systemic RVEF <40% + CRT pacing (avoiding pure univentricular pacing dyssynchrony)!',
    clinicalManagementImplications:
      'Note that standard HFrEF neurohormonal trials (ACEi/ARB/ARNI/beta-blockers) have much weaker/neutral evidence in asymptomatic systemic RV failure compared with systemic LV failure, making timely systemic TV replacement and CRT/arrhythmia management paramount!',
    examinationPearl:
      'ccTGA (L-TGA) Adult Board Triad: (1) ECG = Reversed septal Q waves (Q in V1–V2, NO Q in V5–V6 -> mimics anteroseptal MI!) + COMPLETE AV BLOCK (~2%/yr -> consider CRT, avoid simple single-site pacing!). (2) Severe Systemic TR (often Ebstein-like) -> TV REPLACEMENT (beats repair!) BEFORE systemic RVEF <40%! (3) Systemic RV failure!',
    commonExaminationTrap:
      'Misreading reversed septal Q waves in V1–V2 as prior anteroseptal MI, or waiting until systemic RVEF falls <30% before replacing the systemic tricuspid valve.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'cmr', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0733',
    batchId: 'phase-7a-batch-15',
    title: 'Sinus venosus atrial septal defect (ASD) with partial anomalous pulmonary venous return (PAPVR): surgical repair vs transcatheter closure',
    category: 'Adult congenital heart disease',
    subcategory: 'Atrial septal defect subtypes and closure selection',
    learningObjective: 'Distinguish secundum ASD (amenable to transcatheter device closure when rims are adequate and PVR <3–5 WU) from superior sinus venosus ASD (almost universally associated with PAPVR of the right upper pulmonary vein into the SVC, requiring SURGICAL repair [Warden or two-patch baffle] or specialist covered-stent SVC exclusion — NEVER a standard Amplatzer septal occluder!).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '39-year-old man with unexplained right ventricular dilatation, normal TTE interatrial septum, and a superior sinus venosus ASD + anomalous RUPV draining into the SVC on TEE/CMR.',
    medicalHistory: 'Exertional dyspnoea, fixed split S2; TTE missed the septal defect but showed dilated RV; CMR reveals a 16 mm superior sinus venosus ASD with the right upper and middle pulmonary veins draining anomalously into the lower SVC (Qp/Qs 2.2:1, PVR 1.5 WU).',
    clinicalExamination: 'BP 120/74 mmHg, HR 70 bpm, fixed wide split S2, grade 2/6 systolic ejection murmur at upper left sternal border.',
    clinicalVignette:
      'A 39-year-old man with exertional dyspnoea and fixed split S2 has significant right ventricular enlargement on TTE with an apparently intact central fossa ovalis. Cardiac MRI and TEE reveal a 16 mm superior sinus venosus ASD located high at the SVC–RA junction, accompanied by partial anomalous pulmonary venous return (PAPVR) of the right upper and middle pulmonary veins into the distal SVC. Calculated Qp/Qs is 2.2:1, mPAP is 22 mmHg, and PVR is 1.5 WU. Under the 2020 ESC ACHD Guidelines, what is the standard definitive treatment?',
    investigations: [
      { label: 'CMR & Cath', value: '16 mm superior sinus venosus ASD + PAPVR (RUPV/RMPV into SVC); RV dilated, Qp/Qs 2.2:1, PVR 1.5 WU', abnormal: true },
    ],
    options: [
      'Standard percutaneous Amplatzer septal occluder device implantation across the superior sinus venosus defect',
      'Watchful waiting forever because PVR is normal at 1.5 WU',
      'Initiate bosentan and sildenafil instead of anatomical repair',
      'Perform transcatheter closure of the anomalous right upper pulmonary vein with a vascular plug',
      'Surgical repair (e.g., two-patch baffle or Warden procedure redirecting the anomalous right pulmonary veins through the ASD into the left atrium while closing the defect and preserving SVC flow and sinus node function — Class I), because standard transcatheter ASD occluders are unsuitable for sinus venosus, primum, and coronary sinus ASDs!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Whenever an adult has unexplained right ventricular dilatation on TTE with an intact-appearing fossa ovalis, ALWAYS perform TEE or CMR/CT specifically looking for a SINUS VENOSUS ASD and/or PAPVR (and unroofed coronary sinus)! Superior sinus venosus ASDs lie high at the SVC–RA junction and coexist with anomalous drainage of the right upper pulmonary vein into the SVC in ~90% of cases. Because they lack superior/posterior septal rims and require rerouting anomalous pulmonary veins into the left atrium without obstructing the SVC or injuring the adjacent sinoatrial node, standard transcatheter septal occluder devices (Amplatzer) are CONTRAINDICATED (reserved exclusively for SECUNDUM ASDs with adequate ≥5 mm rims!). SURGICAL REPAIR (Class I when RV volume overload + PVR <3 WU, e.g., Warden procedure or two-patch baffling; note select expert centres perform covered-stent SVC exclusion in specific anatomy, but surgery remains the Class I guideline standard!) is indicated for ALL primum, sinus venosus, and coronary sinus ASDs!',
    incorrectOptionExplanations: {
      '0': 'Standard transcatheter septal occluder devices can ONLY close OSTIUM SECUNDUM ASDs with adequate rims — they cannot close sinus venosus, primum, or coronary sinus ASDs and would obstruct the SVC/anomalous pulmonary veins!',
      '1': 'Significant RV volume overload with Qp/Qs 2.2:1 and low PVR (1.5 WU) is a Class I indication for ASD closure to prevent progressive RV failure, atrial arrhythmias, and late pulmonary hypertension.',
      '2': 'PVR is normal (1.5 WU); PAH drugs are not indicated.',
      '3': 'Plugging a pulmonary vein causes acute haemorrhagic pulmonary venous infarction!',
    },
    pathophysiology:
      'Deficient unroofing between the right upper pulmonary vein and SVC creates a superior interatrial communication and anomalous pulmonary venous return, shunting oxygenated blood left-to-right into the right heart.',
    clinicalReasoning:
      'Unexplained RV dilatation + intact central septum on TTE -> CMR/TEE finds Superior Sinus Venosus ASD + PAPVR (RUPV -> SVC) + Qp/Qs 2.2 + PVR 1.5 -> SURGICAL repair (Warden / two-patch baffle, Class I; NEVER standard Amplatzer septal occluder)!',
    clinicalManagementImplications:
      'Monitor long-term after sinus venosus repair specifically for sinus node dysfunction (due to surgical proximity to the SA node at the SVC–RA junction — reduced by the Warden procedure!) and baffle/SVC stenosis.',
    examinationPearl:
      'ASD Subtypes & Repair Rules (2020 ESC ACHD): Only OSTIUM SECUNDUM ASD gets standard transcatheter device closure! Primum (AV canal — cleft MV + left axis!), Sinus Venosus (90% PAPVR of RUPV -> SVC! Misses on TTE -> do TEE/CMR!), & Coronary Sinus ASD -> SURGERY (Class I if RV overload & PVR <3 WU; Class III if PVR ≥5 WU/Eisenmenger)!',
    commonExaminationTrap:
      'Attempting standard Amplatzer septal occluder closure on a superior sinus venosus ASD with PAPVR, or stopping the workup of RV enlargement after a negative TTE.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0734',
    batchId: 'phase-7a-batch-15',
    title: 'Tuberculous pericarditis: ADA diagnostic cutoff, quadruple anti-TB therapy, and adjunctive corticosteroids (IMPI trial)',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Tuberculous pericarditis and prevention of constriction',
    learningObjective: 'Diagnose tuberculous pericarditis (lymphocytic exudative pericardial fluid with elevated adenosine deaminase [ADA ≥40 U/L] or unstimulated IFN-gamma / AFB / GeneXpert), treat with standard 6-month RIPE anti-tuberculous chemotherapy, and recognize from the IMPI trial that adjunctive corticosteroids reduce progression to constrictive pericarditis (Class IIb in HIV-negative) while increasing HIV-associated malignancies in HIV-positive patients (avoid routine steroids in HIV+!).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '42-year-old HIV-negative man from a TB-endemic region with a large lymphocytic pericardial effusion and pericardial fluid ADA of 68 U/L.',
    medicalHistory: '6 weeks of night sweats, weight loss, low-grade fever, and dyspnoea; HIV-negative; pericardiocentesis drains 900 mL straw-coloured lymphocytic exudate with adenosine deaminase (ADA) 68 U/L (≥40 U/L) and positive GeneXpert MTB/RIF.',
    clinicalExamination: 'Temp 37.8°C, BP 116/72 mmHg, HR 94 bpm, post-pericardiocentesis stable.',
    clinicalVignette:
      'A 42-year-old HIV-negative man from a tuberculosis-endemic country presents with 6 weeks of night sweats, weight loss, and a large pericardial effusion drained by pericardiocentesis. Pericardial fluid analysis shows a lymphocytic exudate with adenosine deaminase (ADA) of 68 U/L (threshold ≥40 U/L) and positive GeneXpert MTB/RIF (rifampicin-sensitive). Alongside standard 6-month quadruple anti-tuberculous therapy (RIPE), what is the evidence from the IMPI randomized trial and ESC Myo-Pericardial Guidelines regarding adjunctive oral corticosteroids?',
    investigations: [
      { label: 'Pericardial Fluid', value: 'Lymphocytic exudate, ADA 68 U/L (≥40 U/L), GeneXpert MTB/RIF positive (rifampicin-sensitive); HIV negative', abnormal: true },
    ],
    options: [
      'Adjunctive prednisolone may be considered in HIV-NEGATIVE tuberculous pericarditis (Class IIb) because in the IMPI trial it significantly reduced progression to constrictive pericarditis (4.4% vs 7.8%) and hospitalisations (though neutral for mortality) — whereas routine adjunctive steroids should be AVOIDED in HIV-POSITIVE patients due to increased HIV-associated malignancies (Kaposi sarcoma)!',
      'Adjunctive corticosteroids are strictly Class III contraindicated in HIV-negative tuberculous pericarditis because they double constriction rates',
      'Colchicine plus ibuprofen monotherapy cures tuberculous pericarditis without anti-tuberculous drugs',
      'Routine empirical surgical pericardiectomy must be performed on Day 1 of anti-TB therapy',
      'Adjunctive corticosteroids should be given exclusively to HIV-positive patients and withheld in HIV-negative patients',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Tuberculous pericarditis is the #1 cause of constrictive pericarditis worldwide (developing in ~20–30% despite anti-TB therapy). Pericardial fluid ADA ≥40 U/L (or unstimulated IFN-gamma / GeneXpert MTB/RIF) in a lymphocytic exudate confirms diagnosis, and 6-month quadruple anti-TB therapy (RIPE: 2 mo rifampicin/isoniazid/pyrazinamide/ethambutol + 4 mo RI) is Class I mandatory! In the landmark IMPI randomized trial (1,400 patients, NEJM 2014), adjunctive tapered oral prednisolone for 6 weeks did NOT reduce the primary composite endpoint (death/tamponade/constriction) overall, BUT significantly reduced progression to CONSTRICTIVE PERICARDITIS by 44% (4.4% vs 7.8%) and hospitalisations — at the cost of a significant increase in HIV-associated cancers (Kaposi sarcoma) specifically in HIV-POSITIVE patients! Consequently, ESC guidelines assign Class IIb to adjunctive steroids in HIV-NEGATIVE TB pericarditis (to reduce constriction), while AVOIDING routine steroids in HIV-POSITIVE TB pericarditis!',
    incorrectOptionExplanations: {
      '1': 'In IMPI, corticosteroids REDUCED (not doubled) progression to constrictive pericarditis (4.4% vs 7.8%).',
      '2': 'Untreated tuberculous pericarditis has >80% mortality; 6-month RIPE anti-TB chemotherapy is Class I essential.',
      '3': 'Surgical pericardiectomy is reserved for persistent/worsening constriction after 4–8 weeks of anti-TB therapy, not Day 1.',
      '4': 'That is completely backwards — IMPI showed increased malignancies (Kaposi sarcoma) in HIV-POSITIVE patients, so adjunctive steroids are considered specifically in HIV-NEGATIVE patients!',
    },
    pathophysiology:
      'Cell-mediated delayed hypersensitivity to mycobacterial antigens drives intense granulomatous fibrinous pericardial thickening and collagenous scarring, progressing rapidly to effusive-constrictive and chronic calcific constriction.',
    clinicalReasoning:
      'Endemic TB + Lymphocytic pericardial exudate + ADA 68 (≥40) + GeneXpert+ + HIV-NEGATIVE -> 6-mo RIPE (Class I) + Consider adjunctive Prednisolone (Class IIb, IMPI trial cut constriction 4.4% vs 7.8%; AVOID in HIV+ due to Kaposi sarcoma)!',
    clinicalManagementImplications:
      'If persistent or worsening constrictive haemodynamics persist despite 4–8 weeks of anti-TB therapy, proceed to surgical pericardiectomy (Class I).',
    examinationPearl:
      'Tuberculous Pericarditis & IMPI Trial: Diagnostic Fluid ADA ≥40 U/L! Core Rx = 6-mo RIPE! Adjunctive Steroids (IMPI): Cuts constriction (4.4% vs 7.8%) -> Class IIb in HIV-NEGATIVE, AVOID in HIV-POSITIVE (↑Kaposi sarcoma)! Persistent constriction after 4–8 wk anti-TB -> Pericardiectomy!',
    commonExaminationTrap:
      'Giving routine adjunctive steroids to HIV-positive TB pericarditis patients (increased malignancies in IMPI) or missing ADA ≥40 U/L as a key TB pericarditis marker.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class IIb', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0735',
    batchId: 'phase-7a-batch-15',
    title: 'Eosinophilic myocarditis (Loeffler / hypersensitivity / EGPA): endomyocardial biopsy, mural thrombus, and corticosteroids',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Eosinophilic myocarditis and endomyocardial fibrosis',
    learningObjective: 'Recognize eosinophilic myocarditis (peripheral eosinophilia >1.5 × 10⁹/L [though absent in ~25% early!], drug hypersensitivity [DRESS], EGPA, or hypereosinophilic syndrome; subendocardial LGE + laminated apical mural thrombus on CMR), diagnose via CMR/endomyocardial biopsy, withdraw offending drug, and treat urgently with systemic corticosteroids + anticoagulation if mural thrombus is present.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '47-year-old woman with late-onset asthma, nasal polyps, peripheral eosinophilia (4.8 × 10⁹/L), troponin elevation, and diffuse subendocardial LGE with apical thrombus.',
    medicalHistory: 'Adult-onset asthma, chronic rhinosinusitis, mononeuritis multiplex (foot drop), ANCA-negative; absolute eosinophil count 4.8 × 10⁹/L; hs-cTnI 2,200 ng/L; normal coronary angiogram; CMR reveals diffuse non-coronary circumferential subendocardial LGE and a layered apical LV thrombus (LVEF 44%).',
    clinicalExamination: 'BP 118/72 mmHg, HR 96 bpm, bilateral wheezes, right foot drop, mild bibasal crackles.',
    clinicalVignette:
      'A 47-year-old woman with adult-onset asthma, chronic rhinosinusitis with nasal polyps, and recent right foot drop presents with dyspnoea and chest pain. Labs show absolute eosinophil count 4.8 × 10⁹/L and hs-cTnI 2,200 ng/L; coronary angiography is completely normal. Cardiac MRI demonstrates LVEF 44%, diffuse circumferential subendocardial LGE crossing multiple coronary territories, and a laminated apical left ventricular mural thrombus. What is the diagnosis and urgent first-line disease-specific therapy?',
    investigations: [
      { label: 'Labs & Angiogram', value: 'Eosinophils 4.8 × 10⁹/L, hs-cTnI 2,200 ng/L; completely normal epicardial coronary arteries', abnormal: true },
      { label: 'Cardiac MRI', value: 'LVEF 44%, diffuse non-coronary circumferential subendocardial LGE + laminated LV apical thrombus', abnormal: true },
    ],
    options: [
      'Acute viral lymphocytic myocarditis; avoid corticosteroids and give ibuprofen only',
      'Transthyretin cardiac amyloidosis; start tafamidis',
      'Eosinophilic myocarditis secondary to Eosinophilic Granulomatosis with Polyangiitis (EGPA / Churg-Strauss syndrome); initiate immediate high-dose systemic CORTICOSTEROIDS (plus cyclophosphamide/rituximab/mepolizumab for organ-threatening EGPA) AND therapeutic ANTICOAGULATION for the LV apical mural thrombus, alongside HFrEF/HFmrEF GDMT',
      'Classic subendocardial LAD myocardial infarction; perform PCI of the normal LAD',
      'Takotsubo stress cardiomyopathy; manage purely with supportive observation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Adult-onset asthma + nasal polyps + mononeuritis multiplex (foot drop) + marked peripheral eosinophilia (4.8 × 10⁹/L) + cardiac involvement (normal coronaries, diffuse circumferential subendocardial LGE crossing coronary territories, and laminated apical thrombus — classic Loeffler endomyocarditis!) is diagnostic of EOSINOPHILIC MYOCARDITIS due to EGPA (Churg-Strauss syndrome — cardiac involvement is the #1 cause of death in EGPA and frequently ANCA-negative!). Eosinophilic cationic proteins (MBP, ECP) directly injure endocardium and activate tissue factor/thrombosis, progressing through 3 classic stages: (1) Acute necrotic, (2) Thrombotic (apical mural thrombus!), and (3) Fibrotic (endomyocardial fibrosis / restrictive cardiomyopathy!). Urgent high-dose systemic CORTICOSTEROIDS (IV methylprednisolone -> oral prednisone, plus cyclophosphamide/mepolizumab in severe EGPA — or imatinib specifically if FIP1L1-PDGFRA myeloproliferative HES!) + therapeutic ANTICOAGULATION for the LV mural thrombus are immediately life-saving!',
    incorrectOptionExplanations: {
      '0': 'Unlike typical uncomplicated viral myocarditis, eosinophilic myocarditis is a Class I indication for immediate systemic corticosteroids (and NSAIDs are avoided in myocarditis).',
      '1': 'Amyloidosis does not cause marked eosinophilia (4.8 × 10⁹/L), foot drop, asthma, or acute troponin 2,200 ng/L.',
      '3': 'Coronary angiography is completely normal and LGE is diffuse circumferential across all territories (classic for endomyocardial eosinophilic injury, NOT a single epicardial territory).',
      '4': 'Takotsubo does not produce circumferential subendocardial LGE, peripheral eosinophilia of 4.8 × 10⁹/L, or mononeuritis multiplex.',
    },
    pathophysiology:
      'Degranulating eosinophils release major basic protein (MBP) and eosinophil cationic protein (ECP), inducing subendocardial myocyte necrosis, hypercoagulable mural thrombosis, and eventual obliterative endomyocardial fibrosis.',
    clinicalReasoning:
      'Asthma + nasal polyps + foot drop + Eosinophils 4.8 + Normal coronaries + Circumferential subendocardial LGE + Apical thrombus = EGPA Eosinophilic Myocarditis -> Immediate High-Dose Corticosteroids (+ cyclophosphamide/mepolizumab) + Therapeutic Anticoagulation!',
    clinicalManagementImplications:
      'Remember the 4 classic causes of eosinophilic myocarditis on board exams: (1) Drug hypersensitivity/DRESS (minocycline, beta-lactams, clozapine, anticonvulsants — STOP drug + steroids!), (2) EGPA (Churg-Strauss — asthma/polyps/mononeuritis), (3) Myeloproliferative HES (FIP1L1-PDGFRA -> responds dramatically to IMATINIB!), and (4) Parasitic infections (exclude Strongyloides before giving steroids!).',
    examinationPearl:
      'Eosinophilic Myocarditis Classic CMR = Diffuse non-coronary SUBENDOCARDIAL LGE + Apical Mural Thrombus! 3 Stages: Necrotic -> Thrombotic -> Endomyocardial Fibrosis! Always give HIGH-DOSE STEROIDS (+ Anticoagulation for thrombus)! Check FIP1L1-PDGFRA (-> Imatinib!) & exclude Strongyloides before steroids!',
    commonExaminationTrap:
      'Withholding corticosteroids because of a generic rule against steroids in viral myocarditis, or mistaking circumferential subendocardial LGE for triple-vessel MI despite normal coronaries.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0736',
    batchId: 'phase-7a-batch-15',
    title: 'Acute pericarditis risk stratification: high-risk predictors mandating hospital admission and inpatient workup',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Acute pericarditis triage and poor-prognosis predictors',
    learningObjective: 'Apply ESC acute pericarditis triage criteria: patients WITH any major poor-prognosis predictor (fever >38°C, subacute onset, large pericardial effusion >20 mm, cardiac tamponade, or failure to respond to NSAIDs within 7 days) OR minor risk factors (myopericarditis, immunosuppression, trauma, oral anticoagulation) require HOSPITAL ADMISSION and targeted aetiologic workup rather than outpatient discharge.',
    difficulty: 'Foundation',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '55-year-old man on warfarin for prior DVT presenting with subacute onset pericarditis, fever 38.7°C, and a 23 mm pericardial effusion without tamponade.',
    medicalHistory: '3 weeks of progressive malaise and pleuritic chest pain; taking warfarin (INR 2.6); TTE shows a large 23 mm circumferential pericardial effusion without RV collapse; troponin normal.',
    clinicalExamination: 'Temp 38.7°C, BP 122/74 mmHg, HR 98 bpm, no pulsus paradoxus, audible pericardial rub.',
    clinicalVignette:
      'A 55-year-old man taking warfarin (INR 2.6) for a recent DVT presents with a 3-week subacute history of progressive pleuritic chest pain and malaise. His temperature is 38.7°C, BP is 122/74 mmHg, HR is 98 bpm, and troponin is normal. Transthoracic echocardiography reveals a large 23 mm circumferential pericardial effusion without echocardiographic tamponade. Under the 2025 ESC Myo-Pericardial Guidelines, what is the appropriate disposition?',
    investigations: [
      { label: 'Risk Features', value: 'Subacute onset (3 wk), Fever 38.7°C (>38°C), Large pericardial effusion 23 mm (>20 mm), Oral anticoagulation (INR 2.6)', abnormal: true },
    ],
    options: [
      'Discharge home directly from the emergency department on ibuprofen and colchicine because troponin is normal and tamponade is absent',
      'ADMIT to hospital immediately for close haemodynamic monitoring and systematic aetiologic workup (excluding TB, purulent bacterial, neoplastic, or autoimmune pericarditis — Class I!), because he exhibits THREE MAJOR poor-prognosis predictors (fever >38°C, subacute course, large effusion >20 mm) PLUS oral anticoagulation (high risk of progression to haemorrhagic tamponade)!',
      'Discharge home after a single dose of oral prednisone 60 mg',
      'Administer intravenous tenecteplase to prevent pericardial loculation',
      'Reassure that large effusions >20 mm carry the same benign prognosis as dry viral pericarditis',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'While ~80% of uncomplicated low-risk acute viral/idiopathic pericarditis patients can be safely managed as OUTPATIENTS with NSAID + colchicine, the ESC Myo-Pericardial Guidelines mandate HOSPITAL ADMISSION and targeted aetiologic search (Class I, Level B) whenever ANY MAJOR or relevant MINOR high-risk predictor is present:\n- 5 MAJOR Poor-Prognosis Predictors: (1) High fever >38.0°C (here 38.7°C!), (2) Subacute onset (days to weeks without acute sharp onset — here 3 weeks!), (3) LARGE pericardial effusion (>20 mm diastolic echo-free space — here 23 mm!), (4) Cardiac tamponade, and (5) Lack of response to NSAID/aspirin after 7 days!\n- 4 MINOR Risk Predictors: (1) Myopericarditis (elevated troponin), (2) Immunosuppression, (3) Trauma, and (4) ORAL ANTICOAGULATION (here warfarin INR 2.6 — markedly elevates haemorrhagic tamponade risk!).\nThese predictors strongly correlate with a specific NON-viral aetiology (TB, neoplastic, purulent, or systemic autoimmune disease) and imminent progression to tamponade!',
    incorrectOptionExplanations: {
      '0': 'Discharging a febrile (>38°C) anticoagulated patient with a subacute 23 mm effusion risks catastrophic out-of-hospital haemorrhagic tamponade and missed purulent/TB/neoplastic pericarditis.',
      '2': 'Empirical outpatient corticosteroids before excluding TB/bacterial pericarditis can be fatal and increase recurrence.',
      '3': 'Thrombolysis causes fatal intrapericardial haemorrhage.',
      '4': 'Large effusions >20 mm carry high likelihood of non-idiopathic cause (neoplasia/TB/purulent) and rapid progression to tamponade.',
    },
    pathophysiology:
      'Subacute high-fever large effusions reflect high-burden serosal infiltration (malignancy, mycobacteria, bacteria, autoimmune serositis) rather than self-limited viral pericarditis, and concurrent anticoagulation promotes rapid intrapericardial bleeding.',
    clinicalReasoning:
      'Fever 38.7°C (>38°C) + Subacute course + Large effusion 23 mm (>20 mm) + Oral anticoagulation -> 4 high-risk ESC predictors -> MANDATORY Hospital Admission + Targeted aetiologic workup (Class I)!',
    clinicalManagementImplications:
      'Reassess whether warfarin can be temporarily paused/switched to reversible UFH or held safely depending on VTE timing, and prepare for diagnostic/therapeutic pericardiocentesis if effusion progresses or specific aetiology remains elusive.',
    examinationPearl:
      'ESC Acute Pericarditis Admission Criteria ("F-S-L-T-N"): 5 MAJOR = Fever >38°C, Subacute onset, Large effusion (>20 mm), Tamponade, NSAID failure (>7 d)! 4 MINOR = Myopericarditis, Immunosuppression, Trauma, Oral Anticoagulation! ANY present -> ADMIT (Class I)!',
    commonExaminationTrap:
      'Discharging an acute pericarditis patient home simply because troponin is normal and tamponade is not yet present, while ignoring fever >38°C, 23 mm effusion, and warfarin.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0737',
    batchId: 'phase-7a-batch-15',
    title: 'Abdominal aortic aneurysm (AAA) surveillance intervals, surgical repair thresholds (55 mm men / 50 mm women), and EVAR vs open repair',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Abdominal aortic aneurysm (AAA) screening and repair thresholds',
    learningObjective: 'Apply the 2024 ESC PAAD & 2022 ACC/AHA Aortic Disease Guidelines for infrarenal AAA: Class I elective repair at ≥55 mm in MEN and ≥50 mm in WOMEN (or rapid growth ≥10 mm/year or ≥5 mm/6 months, or ANY symptomatic/saccular AAA!), screen men ≥65 years who ever smoked with one-time abdominal ultrasound, and mandate strict smoking cessation.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '68-year-old asymptomatic woman (ex-smoker) with an infrarenal fusiform abdominal aortic aneurysm measuring 52 mm on CT angiography.',
    medicalHistory: 'Hypertension, ex-smoker (quit 2 years ago); asymptomatic infrarenal fusiform AAA expanded from 46 mm to 52 mm over 18 months; favourable infrarenal neck (22 mm length, <30° angulation) and adequate iliac access.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, non-tender pulsatile midline abdominal mass.',
    clinicalVignette:
      'A 68-year-old asymptomatic woman (ex-smoker) undergoes surveillance CT angiography for a fusiform infrarenal abdominal aortic aneurysm (AAA). The maximal outer-to-outer anteroposterior diameter now measures 52 mm (increased from 46 mm 18 months ago). She has good functional capacity (life expectancy >10 years) and suitable infrarenal anatomy for both endovascular aneurysm repair (EVAR) and open surgical repair. Under the 2024 ESC PAAD and 2022 ACC/AHA Aortic Disease Guidelines, what is the recommended management?',
    investigations: [
      { label: 'CT Aortography', value: 'Asymptomatic infrarenal fusiform AAA = 52 mm in a WOMAN (grown +6 mm in 18 months); suitable for EVAR or open repair', abnormal: true },
    ],
    options: [
      'Defer repair and repeat ultrasound annually until the AAA reaches 55 mm',
      'Refer for elective AAA repair (EVAR or open surgical repair based on surgical risk, life expectancy, and shared decision-making) NOW, because the elective intervention threshold for infrarenal AAA is LOWER IN WOMEN (≥50 mm) than in men (≥55 mm) due to a 3–4× higher rupture risk at equivalent diameters!',
      'Start oral doxycycline 100 mg twice daily because antibiotics shrink infrarenal AAAs',
      'Prescribe high-dose fluoroquinolone prophylaxis to stabilize the aortic wall',
      'Defer repair until abdominal or back pain develops because only symptomatic AAAs should be repaired',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Under BOTH the 2024 ESC PAAD Guidelines and 2022 ACC/AHA Aortic Disease Guidelines, elective repair of an asymptomatic fusiform infrarenal AAA is indicated at:\n- MEN: Diameter ≥55 mm (Class I, Level A — UKSAT & ADAM showed no benefit of early repair <55 mm in men).\n- WOMEN: Diameter ≥50 mm (Class IIa/I — women have smaller baseline native aortas and a 3-to-4-FOLD HIGHER annual rupture rate at 50–54 mm than men!).\n- ANY SEX: Rapid expansion (≥5 mm in 6 months or ≥10 mm/year), ANY SYMPTOMATIC AAA (pain/tenderness/embolisation -> URGENT repair!), or saccular morphology (lower repair threshold!).\nBetween EVAR and open repair: EVAR offers lower 30-day perioperative mortality (preferred in older/higher-risk patients with suitable anatomy) but requires lifelong surveillance for endoleaks and carries higher late re-intervention rates (so open repair remains an excellent durable choice in younger low-risk patients with long life expectancy >10–15 years!).',
    incorrectOptionExplanations: {
      '0': '55 mm is the threshold for MEN; in WOMEN, rupture risk spikes sharply above 50 mm, so repair is recommended at ≥50 mm!',
      '2': 'Doxycycline failed to slow AAA growth in randomized trials (N-TA3CT).',
      '3': 'FLUOROQUINOLONES (ciprofloxacin, levofloxacin) degrade aortic wall collagen/MMPs and INCREASE the risk of aortic aneurysm rupture and dissection — AVOID fluoroquinolones in all patients with aortic aneurysms (Class III/FDA warning)!',
      '4': 'Waiting for abdominal/back pain (symptomatic/rupturing AAA) carries >50–80% mortality compared with <1–4% elective repair mortality!',
    },
    pathophysiology:
      'Laplace law (wall tension ∝ pressure × radius / wall thickness) combined with smaller baseline female aortic calibre produces disproportionately higher relative expansion and wall stress at 50–54 mm in women.',
    clinicalReasoning:
      'Asymptomatic infrarenal AAA 52 mm in a WOMAN -> Crosses sex-specific ≥50 mm threshold (vs ≥55 mm in men!) -> Elective repair (EVAR vs open shared decision) + strict smoking cessation + AVOID fluoroquinolones!',
    clinicalManagementImplications:
      'Always remember the two high-yield AAA drug boards traps: (1) SMOKING CESSATION is the #1 medical intervention proven to slow AAA expansion, and (2) FLUOROQUINOLONES are strictly avoided in aortic aneurysm/HTAD patients due to collagen degradation and rupture risk!',
    examinationPearl:
      'Infrarenal AAA Elective Repair Thresholds (2024 ESC / 2022 ACC/AHA): MEN ≥55 mm | WOMEN ≥50 mm! Any sex: Rapid growth ≥5 mm/6 mo or ≥10 mm/yr, or Symptomatic -> Repair! AVOID FLUOROQUINOLONES (increase aortic rupture/dissection)!',
    commonExaminationTrap:
      'Using the 55 mm male AAA threshold in a woman with a 52 mm infrarenal aneurysm, or prescribing fluoroquinolones in an aortic aneurysm patient.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0738',
    batchId: 'phase-7a-batch-15',
    title: 'Hypertensive disorders of pregnancy (preeclampsia/chronic HTN): safe vs teratogenic drugs and CHAP (<140/90) target',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Hypertension in pregnancy and preeclampsia prevention',
    learningObjective: 'Apply modern pregnancy hypertension management (2025 ESC Pregnancy / 2024 ESC HTN / CHAP trial): initiate antihypertensive treatment at ≥140/90 mmHg (CHAP proved lowering to <140/90 improved maternal/preeclampsia outcomes without harming fetal growth!), use safe first-line agents (labetalol, extended-release nifedipine, methyldopa), strictly AVOID ACEi/ARB/ARNI/MRA/atenolol (teratogenic/IUGR), and give low-dose aspirin (100–150 mg nightly from weeks 12–36) to high-risk women to prevent preeclampsia.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '34-year-old woman at 14 weeks gestation with chronic hypertension (BP 148/94 mmHg) previously taking ramipril and hydrochlorothiazide.',
    medicalHistory: 'Chronic hypertension for 4 years, BMI 31 kg/m², prior preeclampsia in first pregnancy; stopped ramipril at 6 weeks gestation when pregnancy was discovered; now at 14 weeks with clinic BP 148/94 mmHg and home BP 146/92 mmHg.',
    clinicalExamination: 'BP 148/94 mmHg, HR 78 bpm, no proteinuria, normal fetal heart tones.',
    clinicalVignette:
      'A 34-year-old woman with chronic hypertension and a history of preeclampsia in a prior pregnancy is now at 14 weeks gestation. She stopped ramipril upon discovering she was pregnant. Her confirmed clinic and home blood pressures are 148/94 mmHg, with no proteinuria. Based on the CHAP trial and the 2025 ESC Pregnancy & 2024 ESC Hypertension Guidelines, what is the optimal pharmacologic regimen?',
    investigations: [
      { label: 'Pregnancy BP & Risk', value: '14 weeks gestation, chronic HTN BP 148/94 mmHg, prior preeclampsia (high risk), no proteinuria', abnormal: true },
    ],
    options: [
      'Withhold all antihypertensive medications until blood pressure exceeds 160/110 mmHg to avoid fetal growth restriction',
      'Restart ramipril 5 mg daily because organogenesis is complete at 14 weeks gestation',
      'Start oral atenolol 50 mg daily plus spironolactone 25 mg daily',
      'Initiate a pregnancy-safe first-line antihypertensive (oral labetalol, extended-release nifedipine, or methyldopa) targeting BP <140/90 mmHg (CHAP trial — Class I!) PLUS start low-dose aspirin 100–150 mg nightly (weeks 12–36, Class I) to prevent recurrent preeclampsia, while strictly avoiding ACEi/ARB/ARNI/MRA and atenolol throughout ALL trimesters!',
      'Start oral losartan 50 mg daily because ARBs are safe in the second trimester',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The landmark CHAP randomized trial (NEJM 2022, 2,408 pregnant women with mild chronic HTN) overturned historical reluctance to treat mild pregnancy hypertension, proving that active antihypertensive therapy targeting BP <140/90 mmHg (rather than waiting until ≥160/105–110 mmHg) significantly reduced severe preeclampsia, medically indicated preterm birth <35 weeks, abruption, and fetal/neonatal death by 18% WITH NO INCREASE in small-for-gestational-age infants! Under the 2025 ESC Pregnancy & 2024 ESC HTN Guidelines:\n1. Safe first-line oral drugs: LABETALOL, EXTENDED-RELEASE NIFEDIPINE, and METHYLDOPA (IV labetalol, IV nicardipine, or IV hydralazine for acute severe HTN ≥160/110 mmHg).\n2. Strictly CONTRAINDICATED (Class III) throughout ALL trimesters: ACE inhibitors, ARBs, ARNIs, direct renin inhibitors (cause fetal renal dysplasia, oligohydramnios, skull hypoplasia, neonatal renal failure — WORST in 2nd & 3rd trimesters!), MRAs (anti-androgenic), and ATENOLOL (fetal growth restriction/IUGR!).\n3. Preeclampsia prophylaxis (Class I): Low-dose ASPIRIN (100–150 mg nightly) started from Week 12 through Week 36 in high-risk women (chronic HTN, prior preeclampsia, diabetes, CKD, autoimmune disease)!',
    incorrectOptionExplanations: {
      '0': 'Waiting until ≥160/110 mmHg is obsolete after CHAP — treating chronic HTN at ≥140/90 mmHg targeting <140/90 reduces severe preeclampsia and preterm birth without harming fetal growth!',
      '1': 'ACE inhibitors cause catastrophic FETOPATHY (renal tubular dysgenesis, anuria, oligohydramnios, pulmonary hypoplasia) specifically during the 2ND AND 3RD trimesters and are strictly Class III throughout ALL of pregnancy!',
      '2': 'Atenolol is specifically avoided in pregnancy due to IUGR, and spironolactone crosses the placenta causing anti-androgenic feminisation of male fetuses.',
      '4': 'ARBs carry the exact same severe 2nd/3rd trimester fetal renal toxicity and oligohydramnios contraindication (Class III) as ACE inhibitors.',
    },
    pathophysiology:
      'Maintaining maternal BP <140/90 prevents endothelial shear damage, placental abruption, and maternal stroke while preserving uteroplacental perfusion; low-dose aspirin restores the prostacyclin/thromboxane A2 balance during spiral artery remodelling.',
    clinicalReasoning:
      '14 wk pregnant + chronic HTN 148/94 + prior preeclampsia -> CHAP target <140/90 with Labetalol / ER Nifedipine / Methyldopa + Low-dose Aspirin (100–150 mg wk 12–36)! NEVER ACEi/ARB/ARNI/MRA/Atenolol!',
    clinicalManagementImplications:
      'Also remember postpartum cardiovascular prevention: preeclampsia and gestational hypertension double a woman\'s lifetime risk of premature ASCVD, chronic hypertension, and heart failure, mandating lifelong structured CV risk surveillance!',
    examinationPearl:
      'Pregnancy HTN Rules (CHAP / 2025 ESC): Treat at ≥140/90 targeting <140/90 mmHg! Safe 1st-line = LABETALOL, ER NIFEDIPINE, METHYLDOPA! Strictly AVOID = ACEi/ARB/ARNI (lethal 2nd/3rd trimester renal dysgenesis!), MRA, ATENOLOL (IUGR)! Preeclampsia Prophylaxis = Aspirin 100–150 mg nightly (wk 12–36)!',
    commonExaminationTrap:
      'Thinking ACEi/ARBs are safe after the 1st trimester (their worst fetal renal toxicity occurs in the 2nd & 3rd trimesters!) or waiting until BP ≥160/110 to treat chronic HTN in pregnancy.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),
];
