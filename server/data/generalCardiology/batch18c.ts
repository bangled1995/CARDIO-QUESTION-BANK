/**
 * Phase 7A General Cardiology Question Bank — Batch 18C (GC-0876 to GC-0888)
 * Categories: Preventive cardiology and dyslipidaemia (3), Hypertension (1),
 * Pulmonary hypertension (1), Adult congenital heart disease (2),
 * Pericardial diseases and myocarditis (3), Aortic and peripheral vascular diseases (1),
 * Cardiovascular disease in pregnancy (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_18C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0876',
    batchId: 'phase-7a-batch-18',
    title: 'Primary prevention statin therapy & Coronary Artery Calcium (CAC) scoring — power of CAC = 0 vs CAC ≥100 / ≥75th percentile (2019 ACC/AHA & 2021 ESC)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Risk enhancers and coronary artery calcium (CAC) guided primary prevention',
    learningObjective: 'Use non-contrast coronary artery calcium (CAC) scoring as a tie-breaker in borderline/intermediate-risk primary prevention adults uncertain about statin initiation: CAC = 0 strongly de-risks (allows deferring statin for 5 years EXCEPT in active smokers, diabetes, or strong premature FH!), CAC 1–99 favours statin (especially age ≥55), and CAC ≥100 AU (or ≥75th age/sex percentile) firmly reclassifies upward and mandates statin initiation!',
    difficulty: 'Foundation',
    questionType: 'Risk stratification',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 70,
    patientDemographics: '57-year-old asymptomatic non-smoking, non-diabetic man with a 10-year ASCVD risk of 9.2% (intermediate risk), LDL-C 3.4 mmol/L (131 mg/dL), hesitant to start lifelong statin therapy, who undergoes a CAC scan showing Agatston score = 0.',
    medicalHistory: 'No family history of premature ASCVD, BP 126/76 mmHg, HbA1c 5.4%, no chronic kidney disease.',
    clinicalExamination: 'BP 126/76 mmHg, HR 66 bpm, BMI 26 kg/m², normal exam.',
    clinicalVignette:
      'A 57-year-old asymptomatic non-smoking, non-diabetic man with no family history of premature CAD has an intermediate 10-year ASCVD risk of 9.2% and LDL-C 3.4 mmol/L (131 mg/dL). Because he is hesitant to start a daily statin, a coronary artery calcium (CAC) score is obtained and returns an Agatston score of **0**. Under the 2019 ACC/AHA Primary Prevention and 2021 ESC CVD Prevention Guidelines, how should his CAC = 0 result guide statin therapy?',
    investigations: [
      { label: 'CAC Score', value: 'Agatston score = 0 (non-smoker, non-diabetic, no premature family history, LDL-C 3.4 mmol/L)', abnormal: false },
    ],
    options: [
      'Start high-intensity rosuvastatin 40 mg plus evolocumab immediately because CAC = 0 cannot alter intermediate risk',
      'Perform invasive coronary angiography immediately to rule out calcified left main stenosis',
      'Initiate lifelong daily aspirin 100 mg because CAC = 0 maximizes net aspirin benefit',
      'Repeat the CAC scan every 6 months to detect microscopic calcification early',
      'Defer statin therapy safely ("Power of Zero" — 10-year ASCVD event rate drops below ~5% when CAC = 0 in a non-smoking, non-diabetic adult without premature family history!), emphasize healthy lifestyle, and reassess risk / repeat CAC in 5–10 years (noting that CAC = 0 does NOT justify withholding statins in active cigarette smokers, diabetes mellitus, or strong premature family history / FH!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Under the **2019 ACC/AHA Primary Prevention Guidelines (Class IIa)** and **2021 ESC CVD Prevention Guidelines (Class IIb)**, non-contrast **Coronary Artery Calcium (CAC)** scoring is the best validated tie-breaker when primary prevention statin decisions are uncertain (borderline/intermediate 5–20% 10-yr ASCVD risk):\n- **CAC = 0 ("Power of Zero")**: Reclassifies 10-year event risk downward into the low-risk zone (<5%), making it reasonable to **withhold or defer statin therapy** and reassess in **5–10 years** — **PROVIDED** the patient does **NOT** have **diabetes mellitus**, is **NOT an active cigarette smoker**, does **NOT have strong premature family history of ASCVD**, and does **NOT have severe hypercholesterolaemia (LDL-C ≥4.9 mmol/L / FH)** (where non-calcified plaque risk stays high!).\n- **CAC 1–99 AU**: Favours starting statin therapy (especially age ≥55 years).\n- **CAC ≥100 AU (or ≥75th percentile)**: Firmly reclassifies risk UPWARD -> **initiate statin therapy**!',
    incorrectOptionExplanations: {
      '0': 'CAC = 0 powerfully de-risks an intermediate-risk non-smoker/non-diabetic without premature FH — jumping straight to rosuvastatin + evolocumab contradicts primary prevention guidelines.',
      '1': 'CAC = 0 has ~99% negative predictive value for significant calcified CAD in an asymptomatic low-intermediate risk patient; ICA is completely inappropriate.',
      '2': 'Primary prevention aspirin is AVOIDED when CAC = 0 (bleeding harm far exceeds tiny ischaemic benefit; aspirin only shows favourable net balance in select high-risk primary prevention with CAC ≥100–400 and low bleeding risk!).',
      '3': 'Warranty period of CAC = 0 is 3–5+ years (reassess at ~5–10 years; never scan every 6 months).',
    },
    pathophysiology:
      'Coronary calcification reflects cumulative subclinical atherosclerotic plaque burden; absence of detectable coronary calcium in an asymptomatic middle-aged non-smoker/non-diabetic predicts exceptionally low 5-to-10-year MI risk.',
    clinicalReasoning:
      'Intermediate risk (9.2%) + non-smoker + non-diabetic + no premature FH + statin-hesitant + CAC = 0 -> "Power of Zero" -> Safely defer statin, optimize lifestyle, reassess in 5–10 yr!',
    clinicalManagementImplications:
      'Remember the three classic **EXCEPTIONS where CAC = 0 does NOT defer a statin**: (1) **Diabetes mellitus**, (2) **Active smoking**, (3) **Strong premature family history of ASCVD / FH (LDL ≥4.9 mmol/L)**!',
    examinationPearl:
      'CAC Tie-Breaker in Intermediate-Risk Primary Prevention: CAC = 0 -> Safe to defer statin 5–10 yr (EXCEPT Diabetes, Active Smoking, or Premature FH/LDL ≥4.9!) | CAC 1–99 -> Favours statin (age ≥55) | CAC ≥100 (or ≥75th %) -> Initiate statin! (Primary prevention aspirin = avoid if CAC = 0!)',
    commonExaminationTrap:
      'Forgetting the three high-risk exceptions to CAC = 0 (diabetes, smoking, premature family history) or prescribing primary-prevention aspirin when CAC = 0.',
    guidelineIds: [
      { id: 'acc-aha-2019-primary-prevention', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-cvd-prevention', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0877',
    batchId: 'phase-7a-batch-18',
    title: 'Inclisiran (siRNA targeting PCSK9 mRNA) vs evolocumab/alirocumab (monoclonal antibodies) — mechanism, twice-yearly dosing, and ORION evidence',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'RNA-targeted PCSK9 inhibition (inclisiran)',
    learningObjective: 'Distinguish inclisiran (GalNAc-conjugated double-stranded siRNA silencing intracellular hepatic PCSK9 mRNA via RISC, administered subcutaneously at Day 0, Month 3, then every 6 months for ~50% sustained LDL-C reduction) from PCSK9 monoclonal antibodies (evolocumab/alirocumab binding circulating extracellular PCSK9 every 2–4 weeks, with proven hard-endpoint MACE reduction in FOURIER & ODYSSEY OUTCOMES).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '62-year-old man with established ASCVD (prior NSTEMI) on atorvastatin 80 mg + ezetimibe 10 mg with LDL-C still 2.2 mmol/L (85 mg/dL; goal <1.4 mmol/L) who struggles severely with adhering to biweekly self-injections.',
    medicalHistory: 'Normal renal and hepatic function; prefers healthcare-provider-administered infrequent dosing if effective.',
    clinicalExamination: 'BP 124/74 mmHg, HR 64 bpm, stable.',
    clinicalVignette:
      'A 62-year-old man with prior NSTEMI has persistent LDL-C 2.2 mmol/L (85 mg/dL; target <1.4 mmol/L) despite maximally tolerated atorvastatin 80 mg plus ezetimibe 10 mg. He has poor adherence to frequent self-injections and asks about inclisiran compared with evolocumab or alirocumab. Which pharmacological and clinical evidence comparison is MOST accurate?',
    investigations: [
      { label: 'Lipids on Statin + Ezetimibe', value: 'LDL-C 2.2 mmol/L (85 mg/dL; ESC very-high-risk target <1.4 mmol/L / <55 mg/dL)', abnormal: true },
    ],
    options: [
      'Inclisiran is a GalNAc-conjugated small interfering RNA (siRNA) selectively taken up by hepatocytes via ASGPR to degrade intracellular PCSK9 mRNA, lowering LDL-C by ~50% with subcutaneous injections at Day 0, Month 3, and every 6 MONTHS thereafter (ideal for adherence!), whereas evolocumab/alirocumab are monoclonal antibodies neutralizing circulating extracellular PCSK9 every 2–4 weeks (~55–60% LDL-C drop) that already have completed dedicated Phase 3 CV outcome trials (FOURIER / ODYSSEY OUTCOMES — Class I, Level A!)',
      'Inclisiran is a daily oral PCSK9 small-molecule pill that lowers LDL-C by 15% and requires weekly LFT monitoring',
      'Inclisiran permanently edits the human PCSK9 gene via CRISPR-Cas9 after a single lifetime injection',
      'Evolocumab and alirocumab cannot be combined with statins because they cause severe rhabdomyolysis',
      'Neither inclisiran nor PCSK9 monoclonal antibodies are needed here because LDL-C 2.2 mmol/L already meets the ESC very-high-risk target',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both **PCSK9 monoclonal antibodies** (evolocumab, alirocumab) and **inclisiran** prevent PCSK9-mediated lysosomal degradation of hepatic LDL receptors, increasing LDL-C clearance by ~50–60%:\n- **Evolocumab / Alirocumab (mAbs)**: Bind **EXTRACELLULAR circulating PCSK9** in plasma -> dosed SC **every 2 or 4 weeks** -> ~55–60% LDL-C drop -> **CLASS I, LEVEL A** in ESC/EAS Dyslipidaemia Guidelines based on completed CV outcome trials (**FOURIER** & **ODYSSEY OUTCOMES**).\n- **Inclisiran (siRNA)**: GalNAc-conjugated double-stranded **siRNA** selectively internalized by hepatocytes (asialoglycoprotein receptor, ASGPR) -> engages the RNA-induced silencing complex (RISC) to cleave **INTRACELLULAR PCSK9 mRNA** -> ~50% sustained LDL-C drop with **SC dosing at Day 0, Month 3, then EVERY 6 MONTHS** (massive adherence advantage when administered in clinic; dedicated CV outcome trials ORION-4 / VICTORION-2P ongoing!).',
    incorrectOptionExplanations: {
      '1': 'Inclisiran is a twice-yearly SC siRNA injection (not a daily oral pill) achieving ~50% LDL-C reduction with minimal hepatotoxicity.',
      '2': 'Inclisiran acts reversibly at the mRNA level via RNA interference (RISC), NOT permanent DNA CRISPR editing (which remains investigational, e.g., VERVE-101/102).',
      '3': 'PCSK9 inhibitors have ZERO incremental myopathy/rhabdomyolysis risk when combined with high-intensity statins!',
      '4': 'ESC very-high-risk ASCVD goal is **LDL-C <1.4 mmol/L (<55 mg/dL) AND ≥50% reduction** — 2.2 mmol/L is far above goal!',
    },
    pathophysiology:
      'Hepatic ASGPR-targeted siRNA harnesses endogenous RISC machinery to catalytically cleave PCSK9 mRNA for months, recycling LDL receptors to the hepatocyte surface to rapidly clear circulating apoB/LDL particles.',
    clinicalReasoning:
      'Prior NSTEMI + LDL 2.2 (>1.4 goal) on max statin + ezetimibe -> Compare PCSK9i options: mAbs (evolocumab/alirocumab q2–4 wk, extracellular PCSK9, FOURIER/ODYSSEY Class I, A) vs Inclisiran (siRNA, intracellular hepatic PCSK9 mRNA, Day 0 -> Mo 3 -> q6 mo, ~50% LDL drop, adherence edge)!',
    clinicalManagementImplications:
      'Remember **LDL-C escalation target in ESC/EAS**: Very-High-Risk ASCVD = **<1.4 mmol/L (<55 mg/dL)** (and **<1.0 mmol/L [<40 mg/dL]** Class IIb if a SECOND vascular event occurs within 2 years despite maximally tolerated statin!).',
    examinationPearl:
      'PCSK9 Therapies: Evolocumab/Alirocumab = mAbs binding extracellular PCSK9 q2–4 wk (~60% LDL↓, FOURIER/ODYSSEY Class I, A) | Inclisiran = GalNAc-siRNA cleaving hepatic PCSK9 mRNA at Day 0, Mo 3, then q6 months (~50% LDL↓, clinic-administered adherence advantage)!',
    commonExaminationTrap:
      'Confusing inclisiran reversible mRNA silencing with permanent gene editing or forgetting that PCSK9 mAbs already hold Class I, Level A CV outcome proof.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-2022-nonstatin-ecdp', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0878',
    batchId: 'phase-7a-batch-18',
    title: 'SELECT trial (semaglutide 2.4 mg weekly in non-diabetic overweight/obesity with established ASCVD) — 20% MACE reduction independent of diabetes',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Cardiovascular outcome trials in obesity and secondary prevention (SELECT)',
    learningObjective: 'Apply the landmark SELECT trial (17,604 NON-DIABETIC adults with BMI ≥27 kg/m² and established ASCVD -> semaglutide 2.4 mg SC weekly achieved a significant 20% reduction in 3-point MACE [CV death, non-fatal MI, non-fatal stroke], HR 0.80, p<0.001, earning a Class IIa, Level B recommendation in the 2024 ESC Chronic Coronary Syndromes Guidelines!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '59-year-old NON-DIABETIC man (HbA1c 5.8%) with established ASCVD (prior STEMI 2 years ago) and obesity (BMI 33.4 kg/m²) already on aspirin, rosuvastatin 40 mg, ezetimibe 10 mg, ramipril, and bisoprolol.',
    medicalHistory: 'LDL-C 1.2 mmol/L, BP 122/74 mmHg, eGFR 82 mL/min/1.73 m², no history of medullary thyroid carcinoma or MEN2.',
    clinicalExamination: 'BP 122/74 mmHg, HR 62 bpm, BMI 33.4 kg/m², waist circumference 112 cm.',
    clinicalVignette:
      'A 59-year-old NON-DIABETIC man (HbA1c 5.8%) with prior STEMI and obesity (BMI 33.4 kg/m²) has achieved target LDL-C (1.2 mmol/L) and BP (122/74 mmHg) on standard secondary prevention. He has no history of medullary thyroid carcinoma or MEN2. Based on the **SELECT trial** and the **2024 ESC Chronic Coronary Syndromes Guidelines**, which weight-loss pharmacotherapy carries a proven cardiovascular outcome reduction and a **CLASS IIa, LEVEL B** recommendation specifically to reduce CV death, MI, or stroke?',
    investigations: [
      { label: 'Cardiometabolic Profile', value: 'Prior STEMI + BMI 33.4 kg/m² + NON-DIABETIC (HbA1c 5.8%); LDL-C 1.2 mmol/L, BP 122/74', abnormal: true },
    ],
    options: [
      'Oral phentermine/topiramate because sympathomimetic appetite suppressants reduce MACE by 30% in CAD',
      'Oral orlistat 120 mg TDS because lipase inhibition is Class I proven to cut CV mortality in post-MI patients',
      'No obesity pharmacotherapy is ever indicated in non-diabetic CAD patients because GLP-1 RAs only reduce MACE when HbA1c >7.0%',
      'Subcutaneous SEMAGLUTIDE 2.4 mg once weekly (Class IIa, Level B in 2024 ESC CCS Guidelines for overweight/obese patients [BMI >27 kg/m²] with established CCS WITHOUT diabetes!) — proven in SELECT (17,604 patients) to significantly reduce 3-point MACE (CV death, non-fatal MI, or non-fatal stroke) by 20% (HR 0.80, p<0.001) with early curve separation independent of glycaemic status!',
      'Oral sibutramine 15 mg daily because SCOUT proved it safe and protective in established CAD',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The landmark **SELECT trial** (17,604 **NON-DIABETIC** adults aged ≥45 years with **established ASCVD [prior MI, stroke, or symptomatic PAD]** and **BMI ≥27 kg/m²**) was the FIRST obesity pharmacotherapy RCT in history to prove hard cardiovascular event reduction:\n- **Semaglutide 2.4 mg SC weekly** vs placebo reduced the primary 3-point MACE endpoint (CV death, non-fatal MI, or non-fatal stroke) by **20%** (**6.5% vs 8.0%, HR 0.80, p<0.001**), alongside −9.4% mean weight loss, lower hs-CRP (−38%), lower SBP, and lower composite heart failure events — with event curves diverging **early (within months)** before maximal weight loss, proving direct cardiometabolic/anti-inflammatory vascular benefit!\n- Consequently, the **2024 ESC Chronic Coronary Syndromes Guidelines** introduced a brand-new **CLASS IIa, LEVEL B** recommendation for **semaglutide** in overweight/obese (**BMI >27 kg/m²**) CCS patients **WITHOUT diabetes** to reduce CV mortality, MI, or stroke!\n- Key contraindications to screen for: personal/family history of **medullary thyroid carcinoma (MTC)** or **MEN2** (and caution with prior severe pancreatitis/gastroparesis).',
    incorrectOptionExplanations: {
      '0': 'Sympathomimetic weight-loss agents (phentermine) raise HR/BP and have ZERO proven MACE reduction in established CAD.',
      '1': 'Orlistat has no cardiovascular outcome trial proving MACE reduction.',
      '2': 'SELECT specifically enrolled ONLY NON-DIABETIC patients (HbA1c <6.5%) and proved a decisive 20% MACE reduction!',
      '4': 'Sibutramine was WITHDRAWN worldwide after the SCOUT trial proved it INCREASED non-fatal MI and stroke in CVD patients!',
    },
    pathophysiology:
      'GLP-1 receptor agonism reduces visceral/epicardial adiposity, lowers vascular inflammation (hs-CRP), improves endothelial nitric oxide signalling, lowers systolic BP, and stabilizes atherosclerotic plaque independent of diabetes.',
    clinicalReasoning:
      'Prior STEMI + BMI 33.4 (≥27) + NON-DIABETIC (HbA1c 5.8%) -> SELECT trial -> Semaglutide 2.4 mg SC weekly (-20% MACE, 2024 ESC CCS Class IIa, Level B)!',
    clinicalManagementImplications:
      'Also note: Semaglutide requires gradual dose titration over 16 weeks (0.25 -> 0.5 -> 1.0 -> 1.7 -> 2.4 mg) to minimize GI nausea/vomiting, and perioperative aspiration precautions apply before elective anaesthesia!',
    examinationPearl:
      'SELECT Trial (2024 ESC CCS Class IIa, Level B): NON-DIABETIC adults with established ASCVD + BMI ≥27 kg/m² -> Semaglutide 2.4 mg SC weekly reduces 3-point MACE by 20% (HR 0.80)! Screen against MTC/MEN2! (Contrast: sibutramine increased MI/stroke in SCOUT -> withdrawn!)',
    commonExaminationTrap:
      'Assuming GLP-1 receptor agonists only reduce cardiovascular events in patients with type 2 diabetes mellitus (refuted by SELECT!).',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0879',
    batchId: 'phase-7a-batch-18',
    title: 'Phaeochromocytoma perioperative preparation — MANDATORY α-blockade FIRST (phenoxybenzamine/doxazosin) BEFORE β-blockade to prevent unopposed α-hypertensive crisis',
    category: 'Hypertension',
    subcategory: 'Secondary hypertension — phaeochromocytoma and paraganglioma',
    learningObjective: 'Diagnose phaeochromocytoma with plasma free metanephrines (highest sensitivity ~97–99%) or 24-hour urinary fractionated metanephrines, and enforce the absolute perioperative rule: initiate α-adrenergic blockade (phenoxybenzamine or doxazosin) PLUS liberal sodium/fluid intake FOR 7–14 DAYS FIRST, and ONLY add a β-blocker AFTER adequate α-blockade if reflex tachycardia persists — NEVER start a β-blocker alone first (causes lethal unopposed α-mediated hypertensive crisis & pulmonary oedema!).',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '44-year-old woman with episodic paroxysmal headaches, profuse sweating, palpitations (BP spikes to 224/126 mmHg, HR 128 bpm), plasma free normetanephrine 6× upper limit of normal, and a 3.8 cm hypervascular right adrenal mass on CT.',
    medicalHistory: 'Scheduled for elective laparoscopic right adrenalectomy in 3 weeks; currently on no antihypertensive drugs.',
    clinicalExamination: 'BP 168/98 mmHg, HR 104 bpm, mild orthostatic light-headedness.',
    clinicalVignette:
      'A 44-year-old woman with paroxysmal headaches, diaphoresis, and palpitations has biochemically confirmed phaeochromocytoma (plasma free metanephrines 6× upper limit of normal) and a 3.8 cm right adrenal mass scheduled for laparoscopic adrenalectomy in 3 weeks. Her clinic BP is 168/98 mmHg and HR is 104 bpm. What is the MANDATORY preoperative pharmacological sequence — and which single action risks precipitating an immediate lethal hypertensive crisis and acute pulmonary oedema?',
    investigations: [
      { label: 'Biochemistry & Adrenal CT', value: 'Plasma free metanephrines 6× ULN; 3.8 cm right adrenal phaeochromocytoma', abnormal: true },
    ],
    options: [
      'Start oral propranolol 80 mg three times daily FIRST to control her tachycardia of 104 bpm before adding an α-blocker',
      'Perform immediate CT-guided percutaneous needle biopsy of the 3.8 cm adrenal mass to confirm histology before medical therapy',
      'Proceed straight to laparoscopic resection tomorrow without preoperative adrenergic blockade',
      'Administer high-dose IV furosemide and strict fluid/salt restriction for 2 weeks before surgery',
      'Initiate α-ADRENERGIC BLOCKADE FIRST (phenoxybenzamine or selective α1-blocker doxazosin) for 7–14 days alongside high-sodium diet and liberal fluid intake to restore contracted plasma volume, adding a β-blocker ONLY AFTER adequate α-blockade is established if tachycardia persists — NEVER initiate β-blockade BEFORE α-blockade (blocks vasodilatory β2 receptors, leaving unopposed α1-mediated vasoconstriction and precipitating catastrophic hypertensive crisis / cardiogenic shock!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Preoperative management of **phaeochromocytoma / paraganglioma** follows three inviolable physiological rules:\n1. **α-BLOCKADE FIRST (for 7–14 days pre-op)**: **Phenoxybenzamine** (non-competitive irreversible α1/α2 blocker) OR selective α1-blocker (**doxazosin** / prazosin / terazosin) — titrated until seated BP <130/80 mmHg and mild orthostatic drop (standing SBP >90 mmHg).\n2. **NEVER GIVE A β-BLOCKER BEFORE α-BLOCKADE!** Blocking peripheral **β2-mediated vasodilation** while massive circulating epinephrine/norepinephrine stimulates **unopposed α1-receptors** triggers explosive vasoconstriction, **malignant hypertensive crisis, acute Takotsubo-like cardiomyopathy, flash pulmonary oedema, and cardiac arrest!** Add a β1-selective blocker (e.g., metoprolol/atenolol) ONLY AFTER α-blockade is fully established (typically days 3–7) if tachycardia (>80–90 bpm) persists! *(Note: even labetalol has a ~7:1 β:α ratio orally, making it UNSAFE as first-line monotherapy!)*\n3. **HIGH-SODIUM DIET & LIBERAL FLUIDS** (start 2–3 days after α-blockade) to expand chronically contracted intravascular volume and prevent catastrophic post-resection hypotension once the tumour vein is ligated! (And NEVER biopsy an adrenal mass before biochemically excluding phaeochromocytoma!)',
    incorrectOptionExplanations: {
      '0': 'Starting propranolol FIRST before α-blockade causes unopposed α1 vasoconstriction and lethal hypertensive crisis/cardiogenic pulmonary oedema!',
      '1': 'Biopsying a phaeochromocytoma is strictly contraindicated — triggers massive fatal catecholamine storm and haemorrhage!',
      '2': 'Operating on an unblocked phaeochromocytoma carries ~20–40% intraoperative mortality from catecholamine surges during tumour manipulation.',
      '3': 'Phaeochromocytoma patients are chronically volume-CONTRACTED from severe vasoconstriction — diuretics and salt restriction worsen lethal post-resection shock!',
    },
    pathophysiology:
      'Catecholamine-secreting chromaffin tumours produce chronic α1-mediated vasoconstriction and plasma volume depletion; β2 receptors partially buffer systemic resistance, so blocking β2 before α1 unleashes extreme peripheral resistance spikes.',
    clinicalReasoning:
      'Confirmed phaeochromocytoma -> (1) α-blocker FIRST (phenoxybenzamine/doxazosin × 7–14 d) + liberal salt/fluids -> (2) β-blocker ONLY AFTER α-blockade for persistent tachycardia! NEVER β-blocker first & NEVER biopsy!',
    clinicalManagementImplications:
      'Remember genetic testing: ~35–40% of phaeochromocytomas/paragangliomas are **hereditary** (MEN2 [RET], VHL, NF1, SDHx — offer genetic counselling/testing to ALL patients!).',
    examinationPearl:
      'Phaeochromocytoma Golden Rules: Best screening test = Plasma free metanephrines (~98% sens) | Pre-op: α-BLOCKER FIRST (phenoxybenzamine/doxazosin × 7–14 d) + High salt/fluids -> β-blocker ONLY AFTER α-blockade! NEVER β-blocker first (unopposed α crisis!) & NEVER biopsy before biochemical exclusion!',
    commonExaminationTrap:
      'Giving propranolol or labetalol first to slow the heart rate of 104 bpm, or ordering an adrenal biopsy.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0880',
    batchId: 'phase-7a-batch-18',
    title: 'PAH risk stratification (2022 ESC/ERS 3-strata baseline & 4-strata follow-up) and sotatercept (STELLAR) activin-signalling inhibitor',
    category: 'Pulmonary hypertension',
    subcategory: 'PAH risk-guided escalation and sotatercept (2024 WSPH)',
    learningObjective: 'Apply the 2022 ESC/ERS & 2024 7th WSPH PAH follow-up 4-strata risk model (WHO FC, 6-minute walk distance, and BNP/NT-proBNP stratifying Low, Intermediate-Low, Intermediate-High, High risk) to escalate therapy aggressively whenever LOW-RISK status is not achieved — including adding parenteral prostacyclin (epoprostenol/treprostinil) in Intermediate-High/High risk and the new activin signalling inhibitor SOTATERCEPT (STELLAR trial)!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '44-year-old woman with idiopathic PAH without cardiopulmonary comorbidities re-evaluated 4 months after starting initial oral dual therapy (macitentan + tadalafil): remains WHO FC III, 6-minute walk distance 290 m (target >440 m), and NT-proBNP 1,450 pg/mL (target <300 pg/mL).',
    medicalHistory: 'Normal resting PAWP 8 mmHg, no left heart or lung disease; full adherence to macitentan 10 mg + tadalafil 40 mg.',
    clinicalExamination: 'BP 112/68 mmHg, HR 88 bpm, loud P2, mild JVP elevation, trace ankle oedema.',
    clinicalVignette:
      'A 44-year-old woman with idiopathic PAH (no cardiopulmonary comorbidities) is reassessed 4 months after starting initial oral dual combination therapy (macitentan plus tadalafil). Despite full adherence, she remains in **WHO FC III**, her **6-minute walk distance is 290 m**, and her **NT-proBNP is 1,450 pg/mL** (placing her in **Intermediate-High Risk** on the 2022 ESC/ERS 4-strata follow-up risk tool). Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines and 2024 7th WSPH Update, what is the MOST appropriate therapeutic step?',
    investigations: [
      { label: '4-Strata Follow-Up Risk', value: 'WHO FC III (3 pts), 6MWD 290 m (3 pts: 165–319 m), NT-proBNP 1,450 pg/mL (4 pts: >1,100) -> INTERMEDIATE-HIGH RISK!', abnormal: true },
    ],
    options: [
      'Maintain macitentan plus tadalafil unchanged for 2 years because WHO FC III is an acceptable stable maintenance goal',
      'Switch tadalafil to riociguat AND keep tadalafil concurrently for dual nitric-oxide pathway blockade',
      'Escalate therapy IMMEDIATELY toward achieving LOW-RISK status (WHO FC I–II, 6MWD >440 m, NT-proBNP <300 pg/mL): add parenteral prostacyclin therapy (IV epoprostenol or IV/SC treprostinil — Class IIa/I in Intermediate-High/High Risk!) AND/OR add the novel activin signalling inhibitor SOTATERCEPT (proven in STELLAR / endorsed by 2024 7th WSPH to dramatically improve 6MWD, PVR, and clinical worsening on top of background PAH therapy!), while simultaneously referring for early lung transplantation evaluation!',
      'Discontinue macitentan and switch to high-dose oral nifedipine monotherapy without vasoreactivity testing',
      'Add oral bosentan on top of macitentan to double endothelin receptor antagonism',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'The overarching treatment goal of modern Group 1 PAH management (2022 ESC/ERS Guidelines & 2024 7th WSPH) is achieving and maintaining **LOW-RISK STATUS** (WHO FC I–II, 6MWD >440 m, NT-proBNP <300 pg/mL — predicting <5% 1-year mortality!).\nUsing the simplified **4-Strata Follow-Up Risk Tool** (Low / Intermediate-Low / **Intermediate-High** / High — based on WHO FC, 6MWD, and BNP/NT-proBNP):\n- **Intermediate-Low Risk** on ERA + PDE5i -> Add oral prostacyclin receptor agonist (**selexipag**) OR switch PDE5i -> **riociguat** (REPLACE trial; NEVER combine PDE5i + riociguat!) OR add **sotatercept** (2024 WSPH).\n- **INTERMEDIATE-HIGH OR HIGH RISK** on dual oral therapy (THIS PATIENT: FC III, 6MWD 290 m, NT-proBNP 1,450!) -> **DO NOT settle for FC III!** Escalate aggressively by adding **IV/SC PROSTACYCLIN (epoprostenol or treprostinil)** (Class IIa/I) AND/OR **SOTATERCEPT** (activin receptor type IIA-Fc fusion protein restoring BMPR2/activin vascular antiproliferative balance — **STELLAR trial** showed +40.8 m 6MWD gain, −235 dyn·s·cm⁻⁵ PVR drop, and **84% reduction in time to clinical worsening/death**; monitor for erythrocytosis/Hb rise, thrombocytopenia, and telangiectasias/epistaxis!) AND refer early for **LUNG TRANSPLANTATION** evaluation!',
    incorrectOptionExplanations: {
      '0': 'Intermediate-high risk (FC III, 6MWD 290 m, NT-proBNP 1,450) carries >10–20% 1-year mortality — standing pat without escalating therapy violates 2022 ESC/ERS & 2024 WSPH guidelines!',
      '1': 'Combining a PDE5 inhibitor (sildenafil/tadalafil) WITH soluble guanylate cyclase stimulator (riociguat) is STRICTLY CLASS III CONTRAINDICATED (PATENT PLUS — severe systemic hypotension & zero benefit!).',
      '3': 'Never start high-dose CCBs in vasoreactivity-negative PAH patients (causes fatal hypotension/RV collapse).',
      '4': 'Combining two drugs from the same ERA class (bosentan + macitentan) is redundant and hepatotoxic.',
    },
    pathophysiology:
      'PAH pulmonary arterial smooth-muscle hyperproliferation is driven by suppressed antiproliferative BMPR2 signalling and excess pro-proliferative activin/Smad2/3 signalling; sotatercept traps activins to rebalance vascular remodelling.',
    clinicalReasoning:
      'IPAH on dual ERA+PDE5i -> 4-month check: FC III, 6MWD 290 m, NT-proBNP 1,450 -> INTERMEDIATE-HIGH RISK -> Escalate aggressively: IV/SC prostacyclin (epoprostenol/treprostinil) and/or Sotatercept (STELLAR / 2024 WSPH) + early lung transplant referral! (NEVER PDE5i + riociguat = Class III!)',
    clinicalManagementImplications:
      'Remember **PDE5i + Riociguat = STRICT CLASS III HARM** (must wash out tadalafil for ≥48 h or sildenafil for ≥24 h before switching to riociguat in REPLACE!). Also check **sotatercept** monitoring: check Hb and platelets before each 3-weekly SC dose!',
    examinationPearl:
      'PAH 4-Strata Follow-Up Goal = LOW RISK (FC I–II, 6MWD >440 m, NT-proBNP <300)! Intermediate-High/High Risk on ERA+PDE5i -> Escalate immediately to IV/SC Prostacyclin (epoprostenol/treprostinil) AND/OR Sotatercept (activin trap — STELLAR, 2024 WSPH; monitor ↑Hb/↓platelets!) + Lung Transplant eval! NEVER combine PDE5i + Riociguat (Class III)!',
    commonExaminationTrap:
      'Combining tadalafil with riociguat (Class III severe hypotension!) or failing to escalate an Intermediate-High risk WHO FC III patient.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0881',
    batchId: 'phase-7a-batch-18',
    title: 'Ebstein anomaly of the tricuspid valve — apical displacement ≥8 mm/m², atrialized RV, right-sided accessory pathways (WPW ~15–20%), and Cone surgical repair',
    category: 'Adult congenital heart disease',
    subcategory: 'Ebstein anomaly diagnosis, arrhythmia association, and Cone repair',
    learningObjective: 'Diagnose Ebstein anomaly on echocardiography (apical displacement of the septal tricuspid leaflet ≥8 mm/m² BSA from the anterior mitral leaflet hinge point, creating an "atrialized" RV and severe TR), recognize its high association with PFO/ASD (cyanosis/paradoxical embolism) and right-sided accessory pathways/WPW (~15–20% — requiring pre-op EP study/ablation!), and know surgical Cone reconstruction is preferred over replacement when symptomatic/progressive RV dilatation occurs.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '27-year-old man presenting with palpitations (pre-excited SVT on ECG), mild exertional cyanosis (SpO2 91%), huge globular "box-shaped" cardiomegaly on chest X-ray, and TTE showing 15 mm/m² apical displacement of the septal tricuspid leaflet with a tethered sail-like anterior leaflet and severe TR.',
    medicalHistory: 'Mother took lithium during the first trimester of pregnancy; echo also shows a secundum ASD with right-to-left shunting on exertion.',
    clinicalExamination: 'BP 118/72 mmHg, HR 78 bpm, SpO2 91%, widely split S1/S2 with quadruple rhythm, holosystolic murmur increasing on inspiration.',
    clinicalVignette:
      'A 27-year-old man whose mother took lithium during early pregnancy presents with recurrent pre-excited supraventricular tachycardia and mild exertional desaturation (SpO2 91%). Chest radiograph shows massive globular cardiomegaly with oligaemic lung fields. Echocardiography demonstrates apical displacement of the septal tricuspid leaflet by 15 mm/m² BSA toward the RV apex, a large sail-like anterior leaflet, an "atrialized" right ventricle, severe tricuspid regurgitation, and a secundum ASD with right-to-left shunting. What is the diagnosis and key pre-operative/surgical management principle under the 2020 ESC ACHD Guidelines?',
    investigations: [
      { label: 'Echocardiogram & ECG', value: 'Septal TV leaflet displaced 15 mm/m² (≥8 mm/m²!), atrialized RV, severe TR, ASD; pre-excited WPW SVT on ECG', abnormal: true },
    ],
    options: [
      'Arrhythmogenic right ventricular cardiomyopathy (ARVC) — treat with immediate mechanical tricuspid valve replacement',
      'Ebstein anomaly of the tricuspid valve (diagnostic echo cut-off: apical displacement of septal TV leaflet ≥8 mm/m² BSA, classically associated with maternal lithium exposure, ASD/PFO paradoxical embolism, and right-sided WPW accessory pathways in ~15–20%!) — perform pre-operative EP study and catheter ablation of the accessory pathway(s) (Class I!) AND refer to a specialized ACHD surgical centre for tricuspid valve repair (Cone reconstruction preferred over replacement) with concomitant ASD closure if RV function tolerates it!',
      'Congenitally corrected transposition of the great arteries (ccTGA) — perform immediate atrial switch (Mustard) operation',
      'Isolated Lutembacher syndrome — perform percutaneous mitral balloon commissurotomy',
      'Isolated secundum ASD — perform transcatheter ASD closure alone without addressing the tricuspid valve or WPW pathway',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      '**Ebstein Anomaly** is caused by failed delamination of the septal and posterior tricuspid valve leaflets from the RV myocardium during embryogenesis (classically associated with **first-trimester maternal lithium exposure**, though most cases are sporadic!).\nDiagnostic & Management Pillars (2020 ESC ACHD Guidelines):\n1. **Echo Diagnostic Cut-Off**: Apical displacement of the septal tricuspid leaflet hinge point **≥8 mm/m² BSA** relative to the anterior mitral leaflet insertion -> creates a thin **"atrialized" RV**, giant RA ("box-shaped" CXR), elongated **"sail-like" anterior leaflet**, and severe TR.\n2. **Classic Associations**: **ASD/PFO (~80%!)** causing cyanosis & paradoxical stroke, AND **multiple right-sided accessory pathways (WPW syndrome in ~15–20%!)** -> **Class I pre-operative EP study + catheter ablation** before surgical repair (because surgical plication/annuloplasty makes later catheter access to the true annulus very difficult!).\n3. **Surgical Indications & Technique**: Symptomatic severe TR, progressive RV dilation/dysfunction, cyanosis (SpO2 <90%), or paradoxical embolism -> **Cone repair (da Silva procedure)** by an expert ACHD surgeon (mobilizing and reshaping the native leaflets into a 360° cone — superior durability and freedom from anticoagulation compared with valve replacement!).',
    incorrectOptionExplanations: {
      '0': 'Septal TV leaflet apical displacement ≥8 mm/m² with an atrialized RV and WPW is pathognomonic of Ebstein anomaly, NOT ARVC.',
      '2': 'Although ccTGA has a morphologic systemic RV and an apically displaced left-sided tricuspid valve (sometimes "Ebstein-like"), true Ebstein anomaly is right-sided with right-to-left ASD cyanosis and globular CXR.',
      '3': 'Lutembacher syndrome is ASD + rheumatic mitral stenosis — completely unrelated.',
      '4': 'Closing the ASD alone in severe Ebstein TR without repairing the tricuspid valve can worsen right-sided failure (and leaves lethal pre-excited WPW untreated!).',
    },
    pathophysiology:
      'Apical displacement of the functional tricuspid orifice shrinks the effective pumping right ventricle while massive systolic TR regurgitates into the giant right atrium, pushing deoxygenated blood across an ASD/PFO into the left atrium.',
    clinicalReasoning:
      'Maternal lithium + WPW SVT + globular CXR + septal TV displacement 15 mm/m² (≥8 mm/m²) + atrialized RV + severe TR + ASD -> Ebstein anomaly -> Pre-op EP study/ablation (Class I) + surgical Cone repair at expert ACHD centre!',
    clinicalManagementImplications:
      'Note on ASD closure in severe Ebstein anomaly with very small/poorly functioning residual RV: a **bidirectional Glenn (cavopulmonary) shunt** ("1.5-ventricle repair") may be combined with Cone repair to offload RV volume!',
    examinationPearl:
      'Ebstein Anomaly Essentials: Septal TV apical displacement ≥8 mm/m² BSA | Maternal lithium link | Giant RA + atrialized RV + sail-like anterior leaflet | ~80% ASD/PFO (paradoxical embolism!) | ~15–20% right-sided WPW accessory pathways (Class I pre-op EP ablation!) | Surgery of choice = CONE repair!',
    commonExaminationTrap:
      'Forgetting the ≥8 mm/m² diagnostic cut-off or failing to perform EP ablation of right-sided WPW accessory pathways prior to surgical Cone repair.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0882',
    batchId: 'phase-7a-batch-18',
    title: 'Congenitally corrected transposition of the great arteries (ccTGA / L-TGA) — double discordance, systemic RV failure, complete AV block (~2%/year), and tricuspid valve replacement timing',
    category: 'Adult congenital heart disease',
    subcategory: 'Congenitally corrected transposition of the great arteries (ccTGA)',
    learningObjective: 'Recognize congenitally corrected TGA (L-TGA: atrioventricular AND ventriculoarterial "double discordance" leaving a morphologic RV and tricuspid valve pumping to the aorta!), anticipate its three major adult complications (spontaneous complete AV block ~2%/year from displaced anterior AV node, progressive systemic TR, and systemic RV failure), and operate on severe systemic TR BEFORE systemic RV EF falls <40%!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '42-year-old previously healthy man presenting with new spontaneous complete AV block (HR 40 bpm), Q waves in V1 and absent Q waves in V5–V6 (reversed septal depolarization), and echocardiography showing left-sided heavily trabeculated systemic ventricle with a moderator band and an apically displaced three-leaflet systemic AV valve with severe regurgitation.',
    medicalHistory: 'No childhood cyanosis or cardiac surgery; systemic ventricular ejection fraction is 44% on CMR.',
    clinicalExamination: 'BP 118/72 mmHg, HR 40 bpm regular, loud single anterior A2, holosystolic apical murmur.',
    clinicalVignette:
      'A 42-year-old man with NO history of childhood cyanosis or heart surgery presents with new spontaneous complete heart block (HR 40 bpm). His baseline ECG shows Q waves in lead V1 and ABSENT septal Q waves in V5–V6. Echocardiography and cardiac MRI reveal atrioventricular discordance AND ventriculoarterial discordance: the left-sided systemic ventricle feeding the aorta has coarse apical trabeculations, a moderator band, and an apically displaced trileaflet systemic AV valve with severe regurgitation (systemic ventricular EF 44%). What is the diagnosis and key surgical timing principle for his severe systemic AV valve regurgitation?',
    investigations: [
      { label: 'ECG & CMR Anatomy', value: 'AV + VA double discordance (morphologic RV = systemic ventricle, moderator band, systemic TV severe TR, sRVEF 44%), Q in V1 / no Q in V5–6, complete AV block', abnormal: true },
    ],
    options: [
      'Unrepaired D-TGA (complete transposition of the great arteries) — impossible to survive to age 42 without surgery',
      'Left ventricular non-compaction cardiomyopathy with primary mitral regurgitation',
      'Repaired Tetralogy of Fallot with missed surgical history',
      'Hypertrophic cardiomyopathy with apical pouch',
      'Congenitally corrected transposition of the great arteries (ccTGA / L-TGA — "double discordance" where systemic blood still reaches the lungs and oxygenated blood reaches the aorta, often presenting silently in adulthood with progressive complete AV block [~2%/yr due to abnormal anterior AV node!], reversed septal Q waves [Q in V1, absent in V5–6], severe systemic TR, and systemic RV failure!) — perform systemic TRICUSPID VALVE REPLACEMENT (Class IIa/I) BEFORE systemic RVEF deteriorates below 40% (and consider CRT/BiV pacing rather than univentricular pacing when pacing for complete AV block!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      '**Congenitally Corrected Transposition of the Great Arteries (ccTGA / L-TGA)** features **DOUBLE DISCORDANCE** (RA -> LV -> PA; LA -> **RV -> Aorta**), so physiology is "corrected" (no cyanosis!) and patients frequently reach their 30s–50s completely undiagnosed!\nFour Board-Exam Hallmarks of ccTGA:\n1. **Systemic Ventricle = Morphologic RV**: Identified on echo/CMR by **coarse trabeculations**, **moderator band**, and **apically displaced trileaflet tricuspid valve** (AV valves ALWAYS follow their respective ventricle!).\n2. **Classic ECG Clue**: Reversed ventricular inversion reverses septal depolarization (right-to-left instead of left-to-right!) -> **Q waves in V1/III/aVF** (mimicking inferior/septal MI!) and **ABSENT Q waves in I, aVL, V5–V6**!\n3. **Progressive Complete AV Block (~2%/year, >30–50% lifetime!)**: Due to an abnormally located anterior AV node with an elongated fragile His bundle -> when pacing is required, **biventricular CRT pacing** is preferred over univentricular LV-to-PA pacing to avoid worsening systemic RV failure!\n4. **Systemic Tricuspid Valve Replacement Timing (2020 ESC ACHD)**: Systemic TR accelerates irreversible systemic RV failure -> **Surgical Systemic Tricuspid Valve Replacement** (replacement is generally preferred over repair in dysplastic ccTGA TV!) is **Class IIa** in symptomatic severe systemic TR with **preserved or mildly impaired systemic RV function (sRVEF >40%)** — operating AFTER sRVEF drops <40% carries dramatically worse survival!',
    incorrectOptionExplanations: {
      '0': 'Unrepaired D-TGA (single VA discordance only) causes lethal neonatal cyanosis; only ccTGA (L-TGA, double discordance) allows asymptomatic survival to adulthood.',
      '1': 'Coarse trabeculations PLUS a moderator band PLUS an apically displaced trileaflet systemic AV valve in AV+VA discordance defines a morphologic systemic RV in ccTGA, NOT LVNC!',
      '2': 'rTOF has normal AV/VA concordance and childhood sternotomy.',
      '3': 'HCM does not exhibit AV/VA double discordance or a left-sided moderator band.',
    },
    pathophysiology:
      'A morphologic right ventricle (single RCA supply, crescentic geometry, trileaflet tricuspid valve) is ill-adapted for lifelong systemic 120 mmHg afterload, progressively dilating and developing severe systemic TR alongside fibrosis of its anomalous anterior conduction bundle.',
    clinicalReasoning:
      'Adult 42 yr + no prior surgery + new complete AV block + Q in V1 / no Q in V5–6 + double discordance + left-sided moderator band + severe systemic TR (sRVEF 44% >40%) -> ccTGA (L-TGA) -> Systemic TV replacement BEFORE sRVEF <40% + BiV/CRT pacing for AV block!',
    clinicalManagementImplications:
      'Also note: Standard HFrEF ACEi/ARB/ARNI/beta-blocker data in systemic RV (ccTGA and Mustard/Senning D-TGA) are far weaker than in systemic LV (no proven survival benefit in asymptomatic systemic RV — treat symptomatic systemic RV failure/hypertension cautiously and avoid aggressive afterload/heart-rate drops that worsen baffle/RV output!).',
    examinationPearl:
      'ccTGA (L-TGA = Double Discordance: LA -> RV -> Aorta!): Adult clues = Spontaneous Complete AV Block (~2%/yr!), Q in V1 / NO Q in V5–6 (reversed septal depolarization!), Left-sided Moderator Band + Apically Displaced Systemic TV! Replace severe systemic TV BEFORE sRVEF falls <40% (Class IIa)!',
    commonExaminationTrap:
      'Misdiagnosing Q waves in V1/III/aVF as an old MI or misreading the trabeculated systemic RV as LV non-compaction, or waiting until sRVEF falls <30% to replace the systemic tricuspid valve.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0883',
    batchId: 'phase-7a-batch-18',
    title: 'Tuberculous pericarditis — ADA >40 U/L exudative effusion, RIPE antituberculous therapy, and adjunctive prednisolone (IMPI trial) to prevent constriction',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Tuberculous pericarditis and constrictive pericarditis prevention',
    learningObjective: 'Diagnose tuberculous pericarditis (lymphocyte-predominant exudative pericardial fluid with adenosine deaminase [ADA] >40 U/L, unstimulated IFN-γ, or Xpert MTB/RIF positivity), treat with standard 6-month RIPE antituberculous therapy, and apply the IMPI trial / ESC Pericarditis Guidelines regarding adjunctive corticosteroids (significantly reduces progression to constrictive pericarditis by ~44%, though watch for HIV-associated malignancy risk in HIV-positive patients!).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '39-year-old HIV-negative man recently arrived from a TB-endemic region presenting with 6 weeks of night sweats, weight loss, dyspnoea, and a large fibrinous pericardial effusion yielding lymphocytic exudate with ADA 78 U/L and positive Xpert MTB/RIF for rifampicin-susceptible Mycobacterium tuberculosis.',
    medicalHistory: 'HIV test negative; pericardial drain placed with symptomatic relief; normal renal and hepatic function.',
    clinicalExamination: 'Temp 37.9°C, BP 118/72 mmHg, HR 94 bpm, thin build, post-pericardiocentesis stable.',
    clinicalVignette:
      'A 39-year-old HIV-negative man from a TB-endemic country presents with subacute night sweats, weight loss, and a large fibrinous pericardial effusion. Pericardiocentesis yields a lymphocyte-predominant exudate with adenosine deaminase (ADA) 78 U/L (>40 U/L) and positive Xpert MTB/RIF for rifampicin-susceptible Mycobacterium tuberculosis. Under ESC Pericarditis Guidelines (incorporating the IMPI trial), what is the MOST appropriate medical regimen to cure infection AND minimize progression to chronic constrictive pericarditis?',
    investigations: [
      { label: 'Pericardial Fluid Analysis', value: 'Lymphocytic exudate, ADA 78 U/L (>40 U/L), Xpert MTB/RIF positive (rifampicin-susceptible); HIV negative', abnormal: true },
    ],
    options: [
      'Standard 6-month four-drug antituberculous therapy (2 months RIPE [rifampicin, isoniazid, pyrazinamide, ethambutol] + 4 months RI) PLUS adjunctive tapered oral CORTICOSTEROIDS (prednisolone for 6 weeks — ESC Class IIa/IIb in HIV-NEGATIVE definite TB pericarditis, proven in IMPI to cut progression to constrictive pericarditis by ~44% and reduce hospitalizations!)',
      'Oral ibuprofen plus colchicine monotherapy without antituberculous antibiotics',
      'Four weeks of IV vancomycin and gentamicin plus immediate total pericardiectomy on Day 1',
      'Standard RIPE antituberculous therapy PLUS strict contraindication to corticosteroids in HIV-negative patients',
      'Two months of isoniazid monotherapy alone',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Tuberculous pericarditis is the #1 cause of pericardial effusion and constrictive pericarditis worldwide in TB-endemic regions, carrying a ~30–60% risk of progression to chronic constriction if untreated!\n- **Diagnosis**: Lymphocyte-predominant exudate with **ADA >40 U/L** (sensitivity ~88%, specificity ~83%), unstimulated IFN-γ, AFB/culture, or **Xpert MTB/RIF**.\n- **Cornerstone Cure**: Standard **6-month antituberculous chemotherapy** (2 months **RIPE**: rifampicin, isoniazid, pyrazinamide, ethambutol + pyridoxine -> 4 months rifampicin + isoniazid).\n- **Adjunctive Corticosteroids (IMPI trial, 1,400 patients, ESC Pericarditis Guidelines)**: Oral prednisolone taper over 6 weeks did NOT alter the primary composite including mortality, **HOWEVER it reduced progression to CONSTRICTIVE PERICARDITIS by 44% (4.4% vs 7.8%, p=0.009) and reduced hospitalizations!** Crucially, in **HIV-POSITIVE** patients, prednisolone significantly increased HIV-associated malignancies (Kaposi sarcoma) -> therefore ESC recommends **adjunctive corticosteroids MAY BE CONSIDERED (Class IIa/IIb) specifically in HIV-NEGATIVE TB pericarditis** (and avoided in HIV-positive patients unless severe/refractory constriction threat under ART!).',
    incorrectOptionExplanations: {
      '1': 'NSAIDs/colchicine alone without antituberculous therapy is lethal in TB pericarditis (and colchicine did NOT prevent constriction in TB pericarditis!).',
      '2': 'Vancomycin/gentamicin has zero activity against M. tuberculosis, and medical RIPE + steroids comes first (pericardiectomy is reserved for persistent constriction after 4–8 weeks of medical therapy!).',
      '3': 'The HIV-associated malignancy warning from IMPI applies to HIV-POSITIVE patients — in HIV-NEGATIVE patients (this man!), adjunctive prednisolone safely halves constrictive pericarditis!',
      '4': 'Isoniazid monotherapy causes rapid multidrug resistance and treatment failure.',
    },
    pathophysiology:
      'Cell-mediated delayed hypersensitivity to mycobacterial antigens in the pericardial space drives intense fibrin deposition, caseating granulomas, and dense fibrous scarring that rapidly progresses to constrictive pericarditis without mycobacterial eradication and anti-inflammatory modulation.',
    clinicalReasoning:
      'HIV-NEGATIVE + lymphocytic pericardial exudate + ADA 78 + Xpert MTB+ -> Definite TB Pericarditis -> 6-mo RIPE antituberculous therapy + 6-wk tapered oral prednisolone (IMPI -> cuts constriction by 44%!)!',
    clinicalManagementImplications:
      'Remember surgical timing in TB pericarditis: if clinical/echo constriction fails to improve or worsens after **4–8 weeks of antituberculous therapy**, proceed to surgical **pericardiectomy (Class I)**!',
    examinationPearl:
      'TB Pericarditis: Lymphocytic exudate + ADA >40 U/L + Xpert MTB/RIF! Treatment = 6-month RIPE + Adjunctive Prednisolone taper in HIV-NEGATIVE patients (IMPI: cuts constriction by 44%! AVOID routine steroids in HIV-POSITIVE due to ↑Kaposi sarcoma)! Persistent constriction after 4–8 wk therapy -> Pericardiectomy!',
    commonExaminationTrap:
      'Forgetting the HIV-status split from the IMPI trial (beneficial in HIV-negative; ↑HIV-associated malignancy in HIV-positive) or treating TB pericarditis with NSAIDs/colchicine alone.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0884',
    batchId: 'phase-7a-batch-18',
    title: 'Acute pericarditis high-risk hospital admission criteria (ESC) — fever >38°C, subacute onset, large effusion >20 mm, tamponade, and failure of NSAIDs at 7 days',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Acute pericarditis triage and poor-prognosis predictors',
    learningObjective: 'Identify ESC acute pericarditis MAJOR poor-prognosis predictors requiring mandatory inpatient admission and aetiological investigation (fever >38°C, subacute onset over days-weeks, large pericardial effusion >20 mm, cardiac tamponade, or failure to respond after 7 days of NSAID/aspirin therapy) plus MINOR predictors (myopericarditis/elevated troponin, immunosuppression, trauma, oral anticoagulation).',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '52-year-old man presenting to the ED with classic pleuritic positional pericarditic chest pain, diffuse concave ST elevation with PR depression, normal troponin, NO effusion on bedside echo, afebrile (36.9°C), acute onset 6 hours ago, taking NO anticoagulants, and immunocompetent.',
    medicalHistory: 'Mild viral URTI 5 days ago; no immunosuppression, trauma, or malignancy.',
    clinicalExamination: 'Temp 36.9°C, BP 126/74 mmHg, HR 82 bpm, pericardial rub, no JVP elevation.',
    clinicalVignette:
      'A 52-year-old immunocompetent man presents 6 hours after abrupt-onset pleuritic chest pain relieved by leaning forward, 5 days after a viral URTI. He is afebrile (36.9°C), haemodynamically stable (BP 126/74 mmHg), NOT on oral anticoagulation, has normal high-sensitivity troponin, diffuse concave ST elevation with PR depression on ECG, and ZERO pericardial effusion on bedside TTE. Under ESC Pericarditis Guidelines, which triage and initial management plan is MOST appropriate — and which feature WOULD mandate hospital admission?',
    investigations: [
      { label: 'Acute Pericarditis Triage', value: 'Afebrile (36.9°C), acute onset, ZERO effusion, normal troponin, no OAC/immunosuppression (ZERO high-risk features!)', abnormal: false },
    ],
    options: [
      'Admit every uncomplicated acute pericarditis patient to the CCU for 7 days and perform diagnostic pericardiocentesis routinely',
      'Discharge on oral prednisolone 40 mg daily monotherapy without colchicine',
      'Admit urgently for emergency coronary angiography because PR depression indicates proximal LAD occlusion',
      'Manage safely as an OUTPATIENT with empiric high-dose NSAID (e.g., ibuprofen 600 mg TDS with PPI) PLUS weight-adjusted COLCHICINE for 3 months (Class I, Level A — ICAP trial halves recurrence!) and exercise restriction until symptom/CRP resolution — reserving hospital admission for ANY major/minor high-risk predictor (fever >38°C, subacute onset, large effusion >20 mm, tamponade, NSAID failure >7 days, myopericarditis/elevated troponin, anticoagulation, trauma, or immunosuppression!)',
      'Prescribe 5 days of oral ibuprofen alone without colchicine because colchicine is reserved strictly for third recurrence',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Under ESC Pericarditis Guidelines, ~80–85% of acute pericarditis in Western countries is idiopathic/viral and benign when **ZERO poor-prognosis predictors** are present -> safe **OUTPATIENT management** (Class I) with:\n1. **NSAID (ibuprofen 600 mg q8h or aspirin 750–1,000 mg q8h) + PPI** tapered over 1–2 weeks once symptoms & CRP normalize.\n2. **Weight-adjusted COLCHICINE from the VERY FIRST EPISODE** (0.5 mg OD if <70 kg, 0.5 mg BD if ≥70 kg) for **3 MONTHS (Class I, Level A — ICAP trial** slashed recurrence from 37.5% -> 16.7%, NNT 4!).\n3. **Exercise restriction** until symptoms, CRP, ECG, and echo normalize.\n**MANDATORY HOSPITAL ADMISSION PREDICTORS (Imazio / ESC Criteria)**:\n- **MAJOR**: (1) **Fever >38°C**, (2) **Subacute course** (weeks), (3) **Large pericardial effusion (>20 mm)**, (4) **Cardiac tamponade**, (5) **Lack of response to NSAIDs after 7 days**.\n- **MINOR**: (1) **Myopericarditis (elevated troponin)**, (2) **Immunosuppression**, (3) **Trauma**, (4) **Oral anticoagulation**!',
    incorrectOptionExplanations: {
      '0': 'Routine admission for low-risk idiopathic acute pericarditis is unnecessary, and diagnostic pericardiocentesis is impossible/dangerous when there is zero effusion!',
      '1': 'Corticosteroids are strictly second-line in acute pericarditis because first-line steroids dramatically INCREASE future recurrence rates!',
      '2': 'Diffuse concave ST elevation with PR depression (and PR elevation/ST depression in aVR) with normal troponin and rub is classic acute pericarditis, not LAD STEMI.',
      '4': 'ICAP proved adding colchicine × 3 months during the FIRST episode of acute pericarditis cuts recurrence in half (Class I, Level A) — NEVER wait for recurrences!',
    },
    pathophysiology:
      'Colchicine concentrates in neutrophils and blocks microtubule-mediated NLRP3 inflammasome activation during the index flare, preventing immune-primed pericarditis recurrence.',
    clinicalReasoning:
      'Afebrile + acute onset + zero effusion + normal troponin + no OAC/immunosuppression -> Low-risk acute pericarditis -> Outpatient NSAID + PPI + Colchicine × 3 months (Class I, A — ICAP)! Know the 5 Major + 4 Minor Admission Criteria!',
    clinicalManagementImplications:
      'Also remember **pericarditis duration of colchicine**: **3 MONTHS** for a **FIRST** acute pericarditis episode (ICAP), and **≥6 MONTHS** for **RECURRENT** pericarditis (CORP / CORP-2)!',
    examinationPearl:
      'Acute Pericarditis Admission Predictors (ESC): MAJOR = Fever >38°C, Subacute onset, Large effusion >20 mm, Tamponade, NSAID failure >7 d | MINOR = Elevated troponin (myopericarditis), Immunosuppression, Trauma, Oral anticoagulation! First-episode Rx = NSAID + PPI + Colchicine × 3 mo (Class I, A — ICAP; ≥6 mo if recurrent)!',
    commonExaminationTrap:
      'Withholding colchicine on the first episode of acute pericarditis, or forgetting that oral anticoagulation and elevated troponin are minor admission criteria.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0885',
    batchId: 'phase-7a-batch-18',
    title: '2018 Updated Lake Louise CMR Criteria for acute myocarditis — requiring BOTH T1-based (native T1 / ECV / LGE) AND T2-based (T2 mapping / T2-STIR oedema) abnormality',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Cardiac MRI diagnosis of acute myocarditis (2018 Lake Louise Criteria)',
    learningObjective: 'Apply the 2018 Updated Lake Louise Criteria for CMR diagnosis of acute myocarditis: high specificity and sensitivity (~88%/96%) require AT LEAST ONE T2-based criterion (myocardial oedema: regional or global ↑T2 mapping or ↑T2-STIR signal) PLUS AT LEAST ONE T1-based criterion (non-ischaemic myocardial injury: ↑native T1, ↑ECV, or non-ischaemic subepicardial/mid-wall LGE) — distinguishing acute active myocarditis from healed chronic scar!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '29-year-old man presenting with acute chest pain 4 days after viral gastroenteritis, hs-cTnI 3,800 ng/L, unobstructed coronary arteries on CCTA, undergoing 1.5 T cardiac MRI.',
    medicalHistory: 'CMR reveals subepicardial inferolateral LGE, markedly elevated regional native T1 (1,140 ms), AND markedly elevated regional T2 mapping (64 ms; institutional normal <50 ms) with matching T2-STIR hyperintensity.',
    clinicalExamination: 'BP 122/74 mmHg, HR 74 bpm, normal heart sounds.',
    clinicalVignette:
      'A 29-year-old man presents with acute chest pain 4 days after viral gastroenteritis, hs-cTnI 3,800 ng/L, and normal coronary arteries on CCTA. Cardiac MRI at 1.5 T shows subepicardial inferolateral late gadolinium enhancement (LGE), elevated regional native T1 (1,140 ms), AND elevated regional T2 mapping (64 ms; normal <50 ms) with matching T2-STIR hyperintensity. Under the **2018 Updated Lake Louise CMR Criteria**, how do these findings confirm ACUTE myocarditis — and what if ONLY isolated subepicardial LGE were present with completely NORMAL T2 mapping/T2-STIR?',
    investigations: [
      { label: '1.5 T Cardiac MRI', value: 'T1-based POSITIVE (subepicardial LGE + ↑native T1 1,140 ms) + T2-based POSITIVE (↑T2 64 ms + T2-STIR oedema)', abnormal: true },
    ],
    options: [
      'Subendocardial LGE restricted to the LAD territory with normal T2 mapping is the Lake Louise signature of acute viral myocarditis',
      'Original 2009 Early Gadolinium Enhancement (EGE) ratio alone is required; T1 and T2 mapping are excluded from the 2018 Lake Louise Criteria',
      'Presence of isolated LGE with normal T2 mapping has 100% specificity for acute active myocardial inflammation',
      'Cardiac MRI cannot diagnose myocarditis without concurrent endomyocardial biopsy in every stable young patient',
      'Meeting BOTH a T2-based oedema criterion (↑T2 mapping / T2-STIR) AND a T1-based non-ischaemic injury criterion (↑native T1, ↑ECV, or subepicardial/mid-wall LGE) provides strong confirmation of ACUTE MYOCARDITIS under the 2018 Lake Louise Criteria (improving sensitivity to ~88% without losing specificity!) — whereas isolated subepicardial LGE with completely NORMAL T2 mapping/T2-STIR cannot prove active acute inflammation and typically reflects HEALED/CHRONIC prior myocarditis scar or non-ischaemic cardiomyopathy!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The **2018 Updated Lake Louise CMR Criteria** incorporated quantitative **parametric T1 and T2 mapping** (replacing the technically noisy 2009 Early Gadolinium Enhancement ratio) into an intuitive **"2-of-2 Main Criteria"** framework:\n1. **T2-Based Marker of MYOCARDIAL OEDEMA** (ACTIVE ACUTE inflammation!): Regional or global **elevated T2 relaxation time on T2 mapping** OR regional/global **hyperintensity on T2-weighted STIR**.\n2. **T1-Based Marker of NON-ISCHAEMIC MYOCARDIAL INJURY**: **Elevated native T1**, **elevated ECV**, OR **non-ischaemic LGE** (classically **subepicardial** inferolateral or **mid-wall** septal — strictly SPARING the subendocardium, unlike ischaemic MI!).\n- **BOTH T2 + T1 positive (THIS PATIENT!)** -> Strong diagnostic evidence of **ACUTE ACTIVE MYOCARDITIS** (sensitivity ~88%, specificity ~96%)!\n- **T1/LGE positive ONLY with NORMAL T2** -> Indicates chronic/healed prior myocarditis scar or non-ischaemic cardiomyopathy rather than acute active oedema (though supportive criteria such as pericardial effusion/LGE or LV dysfunction can still add context)!',
    incorrectOptionExplanations: {
      '0': 'Subendocardial LGE following a single coronary artery (LAD) distribution is classic **ISCHAEMIC MYOCARDIAL INFARCTION**, NOT myocarditis (which is non-ischaemic subepicardial/mid-wall sparing the subendocardium)!',
      '1': 'The 2018 Update specifically ADDED parametric T1 and T2 mapping as main criteria and relegated old EGE to obsolete/optional status.',
      '2': 'LGE persists permanently as healed fibrotic scar for years after myocarditis — T2 oedema imaging is what proves ACUTE/ACTIVE inflammation!',
      '3': 'In haemodynamically stable uncomplicated suspected acute myocarditis, CMR is the Class I non-invasive diagnostic gold standard; EMB is reserved for fulminant shock, refractory VA/high-grade AV block, suspected giant-cell/eosinophilic/ICI myocarditis, or failure to respond to therapy!',
    },
    pathophysiology:
      'Acute viral/immune myocyte necrosis expands interstitial water (prolonging T2 relaxation time) and disrupts cell membranes/extracellular matrix (prolonging native T1, ECV, and subepicardial gadolinium accumulation).',
    clinicalReasoning:
      'Post-viral chest pain + high troponin + normal CCTA + CMR T2-positive (T2 64 ms + STIR) + T1-positive (subepicardial LGE + T1 1,140 ms) -> Meets BOTH main 2018 Lake Louise Criteria -> Confirmed ACUTE Myocarditis! (Normal T2 + isolated LGE = healed scar!)',
    clinicalManagementImplications:
      'Note prognostic CMR risk stratification in myocarditis: **Anteroseptal mid-wall LGE** (especially ring-like or extensive LGE) carries a significantly higher long-term risk of MACE, DCM progression, and arrhythmias than small isolated inferolateral subepicardial LGE (ITAMY study)!',
    examinationPearl:
      '2018 Updated Lake Louise CMR Criteria for Acute Myocarditis = BOTH (1) T2-based OEDEMA (↑T2 mapping / T2-STIR — proves ACUTE!) + (2) T1-based NON-ISCHAEMIC INJURY (↑native T1 / ↑ECV / subepicardial or mid-wall LGE — spares subendocardium!). Isolated LGE with normal T2 = Healed/chronic scar! Septal LGE = worse prognosis (ITAMY)!',
    commonExaminationTrap:
      'Diagnosing acute myocarditis from subendocardial LAD-territory LGE (that is ischaemic MI!) or from chronic LGE without T2 oedema confirmation.',
    guidelineIds: [
      { id: 'lake-louise-2018-myocarditis-cmr', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0886',
    batchId: 'phase-7a-batch-18',
    title: 'Abdominal aortic aneurysm (AAA) surveillance and repair thresholds — ≥5.5 cm men / ≥5.0 cm women (2024 ESC PAAD), EVAR vs open repair, and smoking cessation',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Abdominal aortic aneurysm surveillance and elective intervention thresholds',
    learningObjective: 'Apply 2024 ESC PAAD & 2022 ACC/AHA Aortic Disease Guidelines elective repair thresholds for asymptomatic infrarenal AAA (Men ≥5.5 cm [55 mm] Class I; Women ≥5.0 cm [50 mm] Class I — lower threshold in women due to ~3–4× higher rupture risk at identical diameters!; OR rapid growth ≥10 mm/year / ≥5 mm in 6 months; OR any symptomatic/saccular AAA), and enforce strict smoking cessation (strongest driver of AAA expansion and rupture).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '68-year-old asymptomatic woman (current smoker) undergoing surveillance duplex ultrasound and CTA showing an asymptomatic fusiform infrarenal abdominal aortic aneurysm measuring 5.1 cm (51 mm), up from 4.6 cm 12 months ago.',
    medicalHistory: 'Hypertension, hyperlipidaemia, eGFR 74 mL/min/1.73 m²; suitable infrarenal neck anatomy for EVAR and acceptable fitness for open repair.',
    clinicalExamination: 'BP 132/78 mmHg, pulsatile non-tender mid-abdominal mass.',
    clinicalVignette:
      'A 68-year-old asymptomatic woman who smokes undergoes surveillance CT aortography for an infrarenal fusiform abdominal aortic aneurysm (AAA). Her AAA diameter now measures **5.1 cm (51 mm)** (increased by 5 mm over 12 months from 4.6 cm). Under the **2024 ESC PAAD Guidelines** and **2022 ACC/AHA Aortic Disease Guidelines**, what is the MOST appropriate management regarding elective AAA repair?',
    investigations: [
      { label: 'CT Aortography', value: 'Asymptomatic infrarenal fusiform AAA = 5.1 cm (51 mm) in a WOMAN (exceeds sex-specific ≥5.0 cm threshold!)', abnormal: true },
    ],
    options: [
      'Defer repair strictly until the AAA reaches ≥6.5 cm regardless of patient sex',
      'Prescribe oral fluoroquinolone (ciprofloxacin) prophylaxis to shrink the aneurysm wall',
      'Refer for elective AAA repair (EVAR or open surgical repair based on anatomy, life expectancy, and shared decision-making — Class I/IIa in 2024 ESC PAAD & 2022 ACC/AHA Guidelines!) because the elective repair threshold in WOMEN is ≥5.0 cm (50 mm) — LOWER than the ≥5.5 cm (55 mm) threshold in men due to women’s ~3–4× higher rupture risk at equivalent diameters — alongside urgent smoking cessation, statin, and BP control!',
      'Prescribe high-dose oral doxycycline because N-TA3CT proved doxycycline halts AAA growth completely',
      'Reassure and stop all ultrasound surveillance because infrarenal AAAs under 5.5 cm never rupture in women',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under the **2024 ESC PAAD Guidelines** and **2022 ACC/AHA Aortic Disease Guidelines**, sex-specific elective repair thresholds for asymptomatic fusiform infrarenal AAA are critical:\n- **MEN**: Elective repair at **≥55 mm (5.5 cm)** (Class I, Level A — UKSAT / ADAM proved NO survival advantage to repairing 4.0–5.4 cm AAAs in men!).\n- **WOMEN (THIS PATIENT: 5.1 cm!)**: Elective repair at **≥50 mm (5.0 cm)** (Class I in ESC 2024 PAAD / Class IIa in ACC-AHA 2022) — because women have smaller baseline aortas and suffer a **3–4× HIGHER rupture risk at any given diameter**!\n- **Rapid expansion** (≥10 mm/year or ≥5 mm in 6 months) or **ANY symptomatic AAA** -> Urgent repair regardless of diameter!\n- **EVAR vs Open Repair**: EVAR offers lower 30-day perioperative mortality (frail/older/higher surgical risk with suitable neck anatomy; requires lifelong endoleak imaging surveillance!), whereas Open Repair offers superior long-term durability without endoleak reinterventions in fit younger patients with long (>10–15 yr) life expectancy.\n- **Fluoroquinolones**: Strictly **AVOID (Class III)** in aortic aneurysm/dissection patients — associated with increased aortic aneurysm rupture/dissection (FDA/EMA warning)!',
    incorrectOptionExplanations: {
      '0': 'Waiting until 6.5 cm carries massive fatal rupture risk (~10–20%/year) — elective thresholds are 5.5 cm (men) and 5.0 cm (women)!',
      '1': 'Fluoroquinolones (ciprofloxacin/levofloxacin) degrade aortic extracellular matrix collagen and INCREASE aneurysm rupture/dissection risk — strictly AVOID in AAA/aortopathy!',
      '3': 'The N-TA3CT randomized trial proved doxycycline did NOT reduce AAA growth rate compared with placebo.',
      '4': 'Women rupture at substantially smaller diameters than men, which is precisely why their elective repair threshold is ≥5.0 cm (50 mm)!',
    },
    pathophysiology:
      'Laplace law (wall tension ∝ pressure × radius / wall thickness) coupled with smaller native aortic diameter in women causes critical wall stress and elastin-degradation rupture at smaller absolute diameters (≥5.0 cm) than in men (≥5.5 cm).',
    clinicalReasoning:
      '68-yr WOMAN + infrarenal AAA 5.1 cm (≥5.0 cm female threshold!) -> Refer for elective AAA repair (EVAR vs Open per anatomy/life expectancy) + smoking cessation + statin/BP control + AVOID fluoroquinolones!',
    clinicalManagementImplications:
      'Also remember **AAA screening (2024 ESC PAAD)**: One-time abdominal ultrasound screening is **Class I** in **men ≥65 years who have EVER smoked** (and Class I/IIa in men ≥65 overall and in first-degree relatives of AAA patients aged ≥50 years!).',
    examinationPearl:
      'Elective Infrarenal AAA Repair Thresholds (2024 ESC PAAD): MEN ≥5.5 cm (55 mm) | WOMEN ≥5.0 cm (50 mm — 3–4× higher rupture risk!) | Rapid growth ≥10 mm/yr (or ≥5 mm/6 mo) | Symptomatic = Urgent! AVOID Fluoroquinolones in aortic aneurysms! Smoking cessation = #1 modifier of expansion!',
    commonExaminationTrap:
      'Applying the 5.5 cm male AAA threshold to a woman with a 5.1 cm AAA, or forgetting the fluoroquinolone aortic rupture warning.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0887',
    batchId: 'phase-7a-batch-18',
    title: 'Pregnancy-associated acute myocardial infarction (PAMI) — SCAD as leading cause (#1), radial angiography with radiation shielding, and avoiding fibrinolysis',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Acute coronary syndrome and SCAD during pregnancy',
    learningObjective: 'Recognize spontaneous coronary artery dissection (SCAD) as the SINGLE MOST COMMON cause (~40–45%) of pregnancy-associated acute MI (especially in the third trimester and early postpartum!), prioritize primary PCI/radial angiography (with abdominal/pelvic radiation shielding and minimal fluoroscopy — fetal dose <1 mGy is far below teratogenic >50–100 mGy!) for STEMI, strictly AVOID routine fibrinolysis (risk of SCAD extension & placental haemorrhage!), and use safe pregnancy ACS drugs (low-dose aspirin, clopidogrel if stented, UFH, metoprolol/labetalol — AVOID ACEi/ARBs/statins during pregnancy!).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '36-year-old woman at 34 weeks gestation presenting with 45 minutes of crushing retrosternal chest pain, diaphoresis, anterior ST-segment elevation (4 mm in V1–V4), BP 116/72 mmHg, and fetal heart rate 145 bpm.',
    medicalHistory: 'No traditional cardiovascular risk factors; gravidity 3 para 2; onset 45 minutes ago; primary PCI cath lab available immediately onsite.',
    clinicalExamination: 'BP 116/72 mmHg, HR 96 bpm, mild diaphoresis, left-lateral tilt positioning, fetal heart rate 145 bpm.',
    clinicalVignette:
      'A 36-year-old woman at 34 weeks gestation with no traditional cardiovascular risk factors presents 45 minutes after sudden severe crushing chest pain with 4 mm ST-segment elevation across leads V1–V4. She is at a primary PCI-capable centre and fetal monitoring is reassuring (FHR 145 bpm). Under the ESC Cardiovascular Disease in Pregnancy Guidelines, what is the MOST likely underlying coronary pathology and MOST appropriate immediate reperfusion strategy?',
    investigations: [
      { label: '12-Lead ECG (34 wk Gestation)', value: '4 mm acute anterior ST-segment elevation V1–V4 (ongoing chest pain, 45 min)', abnormal: true },
    ],
    options: [
      'Avoid coronary angiography completely during pregnancy due to fetal radiation risk and administer immediate systemic tenecteplase instead',
      'Spontaneous coronary artery dissection (SCAD — the #1 cause of pregnancy-associated MI, ~40–45%, frequently involving the proximal LAD/left main!) — perform IMMEDIATE RADIAL CORONARY ANGIOGRAPHY (Class I, with fetal radiation dose <1 mGy far below safety thresholds, left-lateral tilt to avoid aortocaval compression, careful non-deep catheter engagement to avoid iatrogenic dissection, low-dose aspirin + UFH + clopidogrel ONLY if stented!), choosing conservative management if TIMI 3/stable OR targeted PCI if occluded/ongoing ischaemia — while AVOIDING fibrinolysis (propagates SCAD haematoma & causes placental/maternal bleeding!) and AVOIDING ACEi/ARBs/statins!',
      'Delay angiography for 6 weeks until after elective caesarean delivery at 40 weeks',
      'Load immediately with aspirin, prasugrel, atorvastatin 80 mg, and ramipril 10 mg before deferring angiography',
      'Perform immediate emergency caesarean section BEFORE treating acute ongoing anterior STEMI',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      '**Pregnancy-Associated Myocardial Infarction (PAMI)** differs critically from standard atherosclerotic ACS:\n1. **#1 Underlying Cause**: **SPONTANEOUS CORONARY ARTERY DISSECTION (SCAD)** accounts for **~40–45% of all pregnancy-associated MIs** (peaking in the **3rd trimester and first 4–6 weeks postpartum** due to progesterone/oestrogen-mediated medial weakening + haemodynamic shear stress!) — and pregnancy-SCAD disproportionately hits the **LEFT MAIN and PROXIMAL LAD**!\n2. **Immediate Reperfusion (ESC Pregnancy Guidelines — Class I)**: **Primary radial coronary angiography** (NEVER withhold life-saving angiography for radiation fear! A radial angiogram with collimation/low frame rate delivers **<1 mGy** to the fetus — 50–100× BELOW the 50–100 mGy deterministic threshold! Position in **left-lateral uterine tilt** to relieve IVC compression!). **AVOID systemic fibrinolysis** (worsens SCAD intramural haematoma AND risks catastrophic placental abruption/maternal haemorrhage!).\n3. **PCI vs Conservative**: In ongoing STEMI with occluded vessel / haemodynamic instability / left main involvement, perform meticulous PCI (clopidogrel is the preferred P2Y12 inhibitor in pregnancy — limited data for ticagrelor/prasugrel); if TIMI 3 flow and pain resolved in non-LM SCAD, manage conservatively!\n4. **Safe vs Contraindicated Drugs**: Low-dose aspirin, UFH/LMWH, clopidogrel (shortest duration), and metoprolol/labetalol are acceptable; **ACEi, ARBs, ARNI, MRAs** are strictly **CONTRAINDICATED (teratogenic/fetotoxic!)**, and statins are generally avoided in pregnancy!',
    incorrectOptionExplanations: {
      '0': 'Fibrinolysis is strictly avoided in pregnancy-associated STEMI when PCI is available because ~45% are SCAD (where lysis causes lethal haematoma extension/tamponade!) AND lysis risks placental haemorrhage; fetal radiation from radial angiography is tiny (<1 mGy)!',
      '2': 'Untreated ongoing anterior STEMI carries ~30–40% maternal and fetal mortality — stabilize the mother FIRST immediately!',
      '3': 'Ramipril (ACEi) is strictly fetotoxic/Class III in pregnancy, prasugrel lacks pregnancy safety data (prefer clopidogrel if stented), and withholding immediate STEMI angiography is unsafe.',
      '4': 'Emergency caesarean during active acute anterior STEMI carries massive maternal mortality (~25–35%) — reperfuse and stabilize the mother FIRST (delay delivery ≥2 weeks post-MI if maternally/fetally stable!).',
    },
    pathophysiology:
      'High pregnancy progesterone and oestrogen soften coronary arterial media elastin/collagen while +50% blood volume and cardiac output amplify proximal coronary wall shear stress, predisposing to left main/LAD SCAD.',
    clinicalReasoning:
      '34 wk pregnant + acute anterior STEMI + no risk factors -> #1 cause = SCAD! Immediate radial angiography (Class I, fetal dose <1 mGy, left-lateral tilt) + NO fibrinolysis + clopidogrel if stented + NO ACEi/ARB!',
    clinicalManagementImplications:
      'Remember **radiation safety benchmark** for all pregnancy cardiology exams: Fetal deterministic malformation/IQ-loss threshold is **>50–100 mGy** — standard chest X-ray (~0.01 mGy), CTPA (~0.1–0.2 mGy), and radial coronary angiography (~0.5–1.5 mGy) are ALL **orders of magnitude below** harm thresholds -> NEVER deny life-saving maternal imaging/angiography!',
    examinationPearl:
      'Pregnancy STEMI (PAMI): #1 Cause = SCAD (~40–45%, often LM/prox LAD, 3rd trimester/postpartum)! Action: Immediate RADIAL Angiography (Class I; fetal dose <1 mGy, left-lateral tilt)! AVOID Fibrinolysis (worsens SCAD + placental bleed!) & AVOID ACEi/ARBs/MRAs! Preferred P2Y12i if stented = Clopidogrel!',
    commonExaminationTrap:
      'Giving thrombolysis out of unfounded fear of fetal radiation during angiography, or prescribing ramipril/prasugrel during pregnancy.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['angio', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0888',
    batchId: 'phase-7a-batch-18',
    title: 'Severe mitral stenosis in pregnancy — intolerance of tachycardia/+50% blood volume, beta-1 selective rate control (metoprolol), and percutaneous mitral commissurotomy (PMC) after 20 weeks',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Valvular heart disease during pregnancy — severe mitral stenosis',
    learningObjective: 'Manage severe rheumatic mitral stenosis during pregnancy (poorly tolerated due to +50% blood volume & physiological tachycardia shortening diastole!): treat first-line with β1-selective beta-blockers (metoprolol/bisoprolol — NEVER atenolol!) + cautious diuretics + anticoagulation if AF/LA thrombus, and perform Percutaneous Mitral Commissurotomy (PMC — Class IIa) AFTER 20 weeks gestation if NYHA III–IV or sPAP ≥50 mmHg persists despite medical therapy!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '29-year-old woman at 24 weeks gestation with previously undiagnosed severe rheumatic mitral stenosis (MVA 0.9 cm², mean gradient 18 mmHg, sPAP 62 mmHg, Wilkins score 7/16, trace MR, NO LA appendage thrombus on TOE) remaining in NYHA class III pulmonary oedema despite maximally tolerated metoprolol and furosemide.',
    medicalHistory: 'Sinus rhythm HR 84 bpm on metoprolol; pliable non-calcified rheumatic leaflets.',
    clinicalExamination: 'BP 112/70 mmHg, HR 84 bpm, bibasal crackles, loud S1, opening snap, long mid-diastolic rumble.',
    clinicalVignette:
      'A 29-year-old woman at 24 weeks gestation with newly diagnosed severe rheumatic mitral stenosis (MVA 0.9 cm², mean transmitral gradient 18 mmHg, sPAP 62 mmHg) remains in NYHA class III with recurrent pulmonary oedema despite maximally tolerated oral metoprolol and cautious furosemide. Transoesophageal echocardiography shows pliable non-calcified leaflets (Wilkins score 7/16), only trace mitral regurgitation, and NO left atrial appendage thrombus. Under ESC Cardiovascular Disease in Pregnancy Guidelines, what is the MOST appropriate next intervention?',
    investigations: [
      { label: 'TOE at 24 Weeks Gestation', value: 'Severe rheumatic MS (MVA 0.9 cm², MG 18 mmHg, sPAP 62 mmHg), Wilkins 7/16, trace MR, NO LAA thrombus', abnormal: true },
    ],
    options: [
      'Start oral atenolol 100 mg daily and nifedipine 60 mg daily to dilate the stenotic mitral orifice',
      'Perform immediate open surgical mechanical mitral valve replacement on cardiopulmonary bypass as first-line over PMC',
      'Perform immediate elective preterm caesarean delivery at 24 weeks gestation without treating the mitral valve',
      'Withhold all intervention and prescribe strict bed rest with high-volume IV saline infusions',
      'Perform PERCUTANEOUS MITRAL COMMISSUROTOMY (PMC / balloon mitral valvuloplasty — Class IIa, Level C in ESC Pregnancy Guidelines!) now (>20 weeks gestation, avoiding 1st-trimester organogenesis radiation, using experienced operator + TOE/minimal fluoroscopy + abdominal shielding!) — indicated specifically for pregnant women with severe MS (MVA <1.0–1.5 cm²) who remain NYHA class III–IV and/or have sPAP ≥50 mmHg despite optimal medical therapy when valve morphology is favourable (no LAA thrombus, ≤mild MR)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Left-sided **STENOTIC valve lesions** (severe mitral stenosis & severe aortic stenosis) are FAR MORE DANGEROUS in pregnancy than regurgitant lesions (MR/AR actually improve with pregnancy’s drop in SVR!). In **severe mitral stenosis**, pregnancy’s +45–50% blood volume AND +15–20 bpm physiological tachycardia halve diastolic filling time, skyrocketing LA pressure and causing **flash pulmonary oedema** (peaking at 24–32 weeks and during delivery!).\nStepwise ESC Pregnancy Management:\n1. **Medical Therapy First**: **β1-selective beta-blocker** (**metoprolol** or bisoprolol — **NEVER atenolol**, which causes fetal growth restriction!) to slow HR and lengthen diastole + cautious loop diuretics + therapeutic anticoagulation if AF/LA thrombus/spontaneous echo contrast.\n2. **Intervention if Refractory (THIS PATIENT: NYHA III + sPAP 62 mmHg ≥50 mmHg!)**: **PERCUTANEOUS MITRAL COMMISSUROTOMY (PMC)** (**Class IIa, Level C**) performed **AFTER 20 WEEKS GESTATION** (minimizes fetal radiation risk after organogenesis, ideally with TOE guidance!) when morphology is favourable (Wilkins ≤8, ≤mild MR, NO LAA thrombus) — dramatically safer for the fetus (~2% fetal loss) than open-heart surgery on cardiopulmonary bypass (~20–30% fetal mortality!)!\n3. **Delivery**: Vaginal delivery with early epidural analgesia and assisted 2nd stage (avoiding pushing/tachycardia) is preferred for most stabilized MS patients (caesarean reserved for NYHA III–IV / severe PH despite therapy!).',
    incorrectOptionExplanations: {
      '0': 'Atenolol is specifically avoided in pregnancy (fetal IUGR!), and nifedipine causes reflex tachycardia that WORSENS mitral stenosis gradients and pulmonary oedema!',
      '1': 'Cardiopulmonary bypass during pregnancy carries a **20–30% fetal mortality rate** — PMC is vastly safer (~2% fetal risk) whenever mitral anatomy is suitable!',
      '2': 'Delivering a 24-week micro-preemie carries severe neonatal morbidity/mortality when PMC safely relieves maternal pulmonary oedema and allows delivery near term!',
      '3': 'IV saline infusions in severe MS with pulmonary oedema precipitate fatal respiratory failure!',
    },
    pathophysiology:
      'Transvalvular mitral gradient varies inversely with the SQUARE of diastolic filling time (ΔP ∝ [CO / Diastolic Period]²); pregnancy increases cardiac output by 50% and raises heart rate, quadrupling LA pressure across a 0.9 cm² orifice.',
    clinicalReasoning:
      '24 wk gestation (>20 wk!) + severe rheumatic MS (MVA 0.9, sPAP 62 ≥50, NYHA III refractory to metoprolol/furosemide) + Wilkins 7, trace MR, NO LAA thrombus -> Percutaneous Mitral Commissurotomy (PMC, Class IIa) — far safer than CPB surgery (~20–30% fetal loss)!',
    clinicalManagementImplications:
      'Pre-pregnancy rule: Any woman with severe MS (MVA <1.0 cm²; or <1.5 cm² even if asymptomatic!) planning pregnancy should undergo **prophylactic PMC BEFORE conception (Class I)**!',
    examinationPearl:
      'Severe Mitral Stenosis in Pregnancy: Stenotic lesions TOLERATE pregnancy POORLY (regurgitant MR/AR tolerate well due to ↓SVR!). Medical Rx = Metoprolol/bisoprolol (NO atenolol!) + cautious diuretics! Refractory NYHA III–IV or sPAP ≥50 mmHg -> PMC AFTER 20 weeks (Class IIa; avoids ~25% fetal mortality of CPB open surgery)!',
    commonExaminationTrap:
      'Referring directly for open-heart surgical MVR (20–30% fetal mortality) instead of PMC after 20 weeks, or prescribing atenolol/nifedipine.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics'],
  }),
];
