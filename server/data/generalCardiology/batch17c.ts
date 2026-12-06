/**
 * Phase 7A General Cardiology Question Bank — Batch 17C (GC-0826 to GC-0838)
 * Categories: Preventive cardiology and dyslipidaemia (3), Hypertension (1),
 * Pulmonary hypertension (1), Adult congenital heart disease (2),
 * Pericardial diseases and myocarditis (3), Aortic and peripheral vascular diseases (1),
 * Cardiovascular disease in pregnancy (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_17C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0826',
    batchId: 'phase-7a-batch-17',
    title: 'Familial hypercholesterolaemia (FH) — Dutch Lipid Clinic Network criteria, cascade family screening, and aggressive LDL-C goals',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Familial hypercholesterolaemia diagnosis and cascade screening',
    learningObjective: 'Diagnose heterozygous familial hypercholesterolaemia (HeFH) using Dutch Lipid Clinic Network criteria (untreated LDL-C ≥4.9 mmol/L / ≥190 mg/dL, tendon xanthomas, corneal arcus <45 years, premature CAD, LDLR/APOB/PCSK9 mutation), initiate immediate high-intensity statin + ezetimibe (± PCSK9i) targeting LDL-C <1.8 mmol/L (<1.4 if ASCVD/major risk factor), and perform Class I cascade screening of first-degree relatives.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '34-year-old man with Achilles tendon xanthomas, premature corneal arcus, untreated LDL-C 7.4 mmol/L (286 mg/dL), and father who died of myocardial infarction at age 44.',
    medicalHistory: 'Asymptomatic, non-smoker, normotensive, normal HbA1c; no prior ASCVD events.',
    clinicalExamination: 'BP 118/72 mmHg, thickened nodular bilateral Achilles tendons (xanthomas), bilateral corneal arcus.',
    clinicalVignette:
      'A 34-year-old asymptomatic man presents for lipid evaluation after his father died of myocardial infarction at age 44. Examination shows bilateral Achilles tendon xanthomas and premature corneal arcus. Fasting LDL-C is 7.4 mmol/L (286 mg/dL) with normal triglycerides (1.2 mmol/L) and HDL-C (1.3 mmol/L). He has no prior ASCVD and no other major cardiovascular risk factors. Under ESC/EAS Dyslipidaemia Guidelines, what is the MOST appropriate management and LDL-C goal?',
    investigations: [
      { label: 'Fasting Lipids & Physical Signs', value: 'Untreated LDL-C 7.4 mmol/L (286 mg/dL), Achilles tendon xanthomas, arcus <45 yr (Definite FH >8 DLCN points)', abnormal: true },
    ],
    options: [
      'Calculate SCORE2 risk and withhold statin therapy because his 10-year SCORE2 risk is <2% at age 34',
      'Prescribe low-intensity pravastatin 10 mg daily targeting LDL-C <3.0 mmol/L without family screening',
      'Advise plant sterols and low-cholesterol diet alone for 5 years before considering pharmacotherapy',
      'Start fibrate monotherapy because Achilles tendon xanthomas indicate severe chylomicronaemia',
      'Diagnose definite heterozygous familial hypercholesterolaemia (DO NOT apply SCORE2 — FH patients are automatically High or Very High risk!), initiate high-intensity statin + ezetimibe (adding a PCSK9 inhibitor if needed) targeting ≥50% LDL-C reduction AND LDL-C <1.8 mmol/L (<70 mg/dL; or <1.4 mmol/L if ASCVD/another major risk factor), perform genetic testing (LDLR/APOB/PCSK9), and initiate Class I cascade screening of all first-degree relatives!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Achilles tendon xanthomas (+6 pts), premature corneal arcus <45 yr (+4 pts), LDL-C 6.5–8.4 mmol/L (+5 pts), and first-degree relative with premature CAD (+1 pt) give a Dutch Lipid Clinic Network (DLCN) score of 16 (>8 = DEFINITE Heterozygous Familial Hypercholesterolaemia!).\nKey ESC/EAS Rules for FH:\n1. NEVER use SCORE2 / Pooled Cohort Equations in FH — standard risk charts grossly underestimate lifelong cumulative LDL-cholesterol burden!\n2. Risk & Targets: FH WITHOUT ASCVD or another major risk factor = HIGH RISK -> target **≥50% LDL-C reduction AND LDL-C <1.8 mmol/L (<70 mg/dL)** (FH WITH ASCVD or ≥1 major risk factor = VERY HIGH RISK -> **<1.4 mmol/L [<55 mg/dL]**!).\n3. Treatment: High-intensity statin + ezetimibe immediately (often upfront combination given baseline 7.4 mmol/L!), adding a PCSK9 inhibitor (evolocumab/alirocumab/inclisiran) if goal not achieved (Class I in Very High Risk FH, Class IIa in High Risk FH).\n4. Cascade Screening: CLASS I recommendation to screen all first-degree relatives (including children from age 5–10 years, where statins can start at age 8–10!).',
    incorrectOptionExplanations: {
      '0': 'Standard 10-year risk calculators (SCORE2) are INVALID in familial hypercholesterolaemia because lifelong extreme LDL exposure causes premature MI in the 30s–40s.',
      '1': 'Low-intensity pravastatin targeting <3.0 mmol/L is grossly insufficient; FH requires ≥50% LDL-C reduction and <1.8 mmol/L (<1.4 if ASCVD/major risk factor) plus mandatory cascade family screening.',
      '2': 'Diet alone lowers LDL-C by only ~5–10% and cannot safely manage LDL-C 7.4 mmol/L.',
      '3': 'Tendon xanthomas signify severe LDL-C elevation (FH), NOT chylomicronaemia (which causes eruptive cutaneous xanthomas and lipaemia retinalis).',
    },
    pathophysiology:
      'Autosomal dominant loss-of-function LDLR (or APOB / gain-of-function PCSK9) mutations impair hepatic LDL clearance from birth, depositing cholesterol in arterial intima and Achilles/extensor tendons.',
    clinicalReasoning:
      'Age 34 + LDL 7.4 mmol/L + Achilles xanthomas + corneal arcus + dad MI age 44 -> Definite HeFH -> Skip SCORE2 -> High-intensity statin + ezetimibe (± PCSK9i) to <1.8 mmol/L + genetic test + Class I cascade screening!',
    clinicalManagementImplications:
      'In homozygous FH (HoFH — LDL-C >13 mmol/L, cutaneous/planar xanthomas in childhood, supravalvular aortic stenosis), LDLR-independent therapies such as evinacumab (ANGPTL3 inhibitor), lomitapide, and lipoprotein apheresis are required!',
    examinationPearl:
      'Heterozygous FH (ESC/EAS): NEVER use SCORE2! Target ≥50% LDL reduction AND <1.8 mmol/L (no ASCVD/other major risk) or <1.4 mmol/L (with ASCVD/major risk). High-intensity statin + ezetimibe ± PCSK9i + Class I Cascade Family Screening (children tested from age 5–10 yr)!',
    commonExaminationTrap:
      'Using SCORE2 in a 34-year-old FH patient and withholding statins because of young age.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0827',
    batchId: 'phase-7a-batch-17',
    title: 'Type 2 diabetes mellitus and CVD — 2023 ESC Diabetes & CVD Guidelines Class I mandate for SGLT2i AND GLP-1 RA independent of HbA1c or metformin',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Cardiometabolic prevention in diabetes and ASCVD',
    learningObjective: 'Apply the 2023 ESC Diabetes & CVD Guidelines Class I, Level A recommendation to initiate BOTH an SGLT2 inhibitor AND a GLP-1 receptor agonist with proven cardiovascular benefit in patients with type 2 diabetes and established ASCVD — COMPLETELY INDEPENDENT of baseline HbA1c, target HbA1c, or background metformin use!',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '62-year-old man with type 2 diabetes (HbA1c 6.3% — already at glycaemic goal on metformin 1 g BD alone!) and established coronary artery disease (prior NSTEMI 1 year ago, LVEF 55%, eGFR 74 mL/min/1.73 m²).',
    medicalHistory: 'BMI 29 kg/m²; taking aspirin, atorvastatin 80 mg, ramipril, bisoprolol, and metformin 1 g BD.',
    clinicalExamination: 'BP 122/74 mmHg, HR 62 bpm, well.',
    clinicalVignette:
      'A 62-year-old man with type 2 diabetes and prior NSTEMI (LVEF 55%, eGFR 74 mL/min/1.73 m², BMI 29 kg/m²) attends cardiology clinic. His HbA1c is already well controlled at 6.3% on metformin monotherapy. Under the 2023 ESC Guidelines for the Management of Cardiovascular Disease in Patients with Diabetes, what is the MOST appropriate cardiometabolic medication change today?',
    investigations: [
      { label: 'Glycaemic & Renal Status', value: 'HbA1c 6.3% on metformin alone; established ASCVD (prior NSTEMI); eGFR 74 mL/min/1.73 m²', abnormal: false },
    ],
    options: [
      'Initiate an SGLT2 inhibitor (e.g., empagliflozin/dapagliflozin) AND/OR a GLP-1 receptor agonist (e.g., semaglutide/liraglutide/dulaglutide) with proven CV benefit (BOTH carry Class I, Level A recommendations in T2DM + ASCVD!) — STRICTLY INDEPENDENT of baseline HbA1c (6.3%) or background metformin use, specifically to reduce MACE and CV death!',
      'Make no changes to diabetes therapy because HbA1c is already <6.5% on metformin alone',
      'Switch metformin to saxagliptin (DPP-4 inhibitor) to further reduce heart failure hospitalizations',
      'Add pioglitazone 45 mg daily to prevent ischaemic events and heart failure',
      'Add sulfonylurea (glibenclamide) because lowering HbA1c below 5.5% eliminates coronary risk',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A defining principle of the 2023 ESC Guidelines on CVD in Diabetes is decoupling cardioprotective drug initiation from glycaemic control! In patients with **Type 2 Diabetes AND Established ASCVD**:\n- **SGLT2 inhibitors** with proven CV benefit (empagliflozin, canagliflozin, dapagliflozin) -> **CLASS I, LEVEL A**, **INDEPENDENT of baseline or target HbA1c AND independent of background glucose-lowering therapy (metformin)!**\n- **GLP-1 receptor agonists** with proven CV benefit (semaglutide, liraglutide, dulaglutide, efpeglenatide) -> **CLASS I, LEVEL A**, **INDEPENDENT of baseline or target HbA1c AND independent of background therapy!**\n- Moreover, combining BOTH classes provides complementary protection (GLP-1 RA excels at atherosclerotic MACE/stroke/weight reduction; SGLT2i excels at HF hospitalization and CKD progression reduction) without causing hypoglycaemia (especially alongside metformin)!',
    incorrectOptionExplanations: {
      '1': 'Waiting for HbA1c to rise above 7.0% before adding SGLT2i/GLP-1 RA violates 2023 ESC Class I, Level A guidance — cardioprotection is independent of glucose lowering!',
      '2': 'Saxagliptin (DPP-4i) INCREASED heart failure hospitalization by 27% in SAVOR-TIMI 53 and is strictly Class III contraindicated in HF/at-risk patients!',
      '3': 'Thiazolidinediones (pioglitazone/rosiglitazone) cause fluid retention and precipitate heart failure (Class III in HF).',
      '4': 'Intensive sulfonylurea therapy causes severe hypoglycaemia, weight gain, and zero MACE reduction (ACCORD/ADVANCE).',
    },
    pathophysiology:
      'SGLT2i and GLP-1 RA reduce CV death, MI, stroke, HF, and CKD through glucose-independent anti-inflammatory, natriuretic, haemodynamic, endothelial, and anti-atherogenic mechanisms.',
    clinicalReasoning:
      'T2DM + Prior NSTEMI (ASCVD) + HbA1c 6.3% on metformin -> DO NOT defer because HbA1c is 6.3%! Start SGLT2i AND/OR GLP-1 RA with proven CV benefit (BOTH Class I, Level A in 2023 ESC Diabetes Guidelines)!',
    clinicalManagementImplications:
      'Remember also: in T2DM + CKD (eGFR ≥20 and/or albuminuria), 2023 ESC Diabetes Guidelines give Class I, Level A to BOTH an SGLT2i AND the non-steroidal MRA **finerenone** (FIDELIO-DKD / FIGARO-DKD) alongside RAS blockade!',
    examinationPearl:
      '2023 ESC Diabetes & CVD: T2DM + ASCVD -> Start SGLT2i (Class I, A) AND GLP-1 RA (Class I, A) with proven CV benefit REGARDLESS of HbA1c (even 6.3%!) or metformin use! T2DM + CKD -> SGLT2i + Finerenone (BOTH Class I, A)! Avoid saxagliptin & pioglitazone in HF (Class III)!',
    commonExaminationTrap:
      'Withholding SGLT2i or GLP-1 RA in a patient with T2DM + ASCVD simply because HbA1c is already well controlled at 6.3%.',
    guidelineIds: [
      { id: 'esc-2023-diabetes-cvd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2021-cvd-prevention', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0828',
    batchId: 'phase-7a-batch-17',
    title: 'Icosapent ethyl (REDUCE-IT) vs mixed EPA/DHA omega-3 fatty acids (STRENGTH) and atrial fibrillation risk trade-off',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Residual triglyceride cardiovascular risk reduction',
    learningObjective: 'Distinguish high-dose purified icosapent ethyl (EPA 2 g twice daily — REDUCE-IT: 25% MACE reduction in statin-treated ASCVD/high-risk diabetes with TG 1.5–5.6 mmol/L [135–499 mg/dL], Class IIa ESC 2025) from mixed EPA+DHA carboxylic acids (STRENGTH: neutral!) and monitor for the known modest increase in atrial fibrillation and minor bleeding.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old man with established coronary artery disease and type 2 diabetes on rosuvastatin 40 mg + ezetimibe 10 mg with LDL-C 1.2 mmol/L (46 mg/dL) at goal, but persistent fasting triglycerides 3.2 mmol/L (283 mg/dL).',
    medicalHistory: 'Sinus rhythm, no history of atrial fibrillation; well-controlled HbA1c 6.6%; abstains from alcohol.',
    clinicalExamination: 'BP 124/74 mmHg, HR 64 bpm regular.',
    clinicalVignette:
      'A 64-year-old man with established CAD and type 2 diabetes is already at his LDL-C target (1.2 mmol/L on rosuvastatin 40 mg plus ezetimibe 10 mg) with well-controlled HbA1c (6.6%) and no alcohol intake. His fasting triglycerides remain persistently elevated at 3.2 mmol/L (283 mg/dL). Based on REDUCE-IT, STRENGTH, PROMINENT, and the 2025 ESC/EAS Dyslipidaemia Update, which statement is MOST accurate regarding residual triglyceride-risk pharmacotherapy?',
    investigations: [
      { label: 'Lipid Panel on Max Statin + Ezetimibe', value: 'LDL-C 1.2 mmol/L (at target <1.4), persistent fasting TG 3.2 mmol/L (283 mg/dL)', abnormal: true },
    ],
    options: [
      'Over-the-counter fish oil supplements (mixed EPA+DHA 1 g daily) have identical Class I MACE reduction to icosapent ethyl',
      'Pemafibrate (SPPARMα) reduced MACE by 30% in statin-treated diabetic patients with hypertriglyceridaemia in PROMINENT',
      'Adding fenofibrate to statin therapy carries a Class I, Level A recommendation for MACE reduction in all ASCVD patients with TG >1.7 mmol/L',
      'High-dose purified icosapent ethyl (2 g twice daily) should be considered in combination with a statin (Class IIa, Level B in ESC/EAS Guidelines — REDUCE-IT showed 25% RRR in 5-point MACE), whereas mixed EPA+DHA formulations (STRENGTH) and pemafibrate (PROMINENT) showed NO MACE benefit — while counselling on a modestly higher risk of atrial fibrillation (~3.1% vs 2.1%) and minor bleeding!',
      'Icosapent ethyl reduces MACE exclusively by lowering LDL-C by 50%',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Three pivotal trials define modern residual hypertriglyceridaemia evidence on top of statins:\n1. **REDUCE-IT (Icosapent ethyl [pure EPA] 2 g BD, n=8,179, TG 1.5–5.6 mmol/L [135–499 mg/dL] in ASCVD or diabetes + risk factors)**: Significant **25% relative risk reduction** in 5-point MACE (HR 0.75, NNT 21 over 4.9 yr) -> **Class IIa, Level B** in ESC/EAS Dyslipidaemia Guidelines! Important safety trade-off: modest excess of **atrial fibrillation/flutter hospitalization (3.1% vs 2.1%)** and minor bleeding (avoid/weigh carefully in active AF or severe bleeding risk).\n2. **STRENGTH (Mixed EPA+DHA 4 g/day, n=13,078)**: Completely NEUTRAL for MACE (HR 0.99; stopped for futility) AND also increased AF — proving EPA/DHA mixes and OTC fish oils are NOT interchangeable with icosapent ethyl!\n3. **PROMINENT (Pemafibrate in T2DM + TG 200–499 mg/dL + low HDL)**: Lowered TG by 26% but produced ZERO MACE reduction (HR 1.03) and increased VTE/renal adverse events!',
    incorrectOptionExplanations: {
      '0': 'STRENGTH and ASCEND/VITAL proved mixed EPA+DHA and low-dose 1 g OTC fish oil do NOT reduce MACE.',
      '1': 'PROMINENT was completely NEUTRAL for MACE (HR 1.03) despite lowering triglycerides by 26%!',
      '2': 'Neither ACCORD-Lipid nor PROMINENT achieved a Class I MACE indication for adding fibrates to statins (fibrates remain essential for severe TG >10 mmol/L pancreatitis prevention).',
      '4': 'Icosapent ethyl has minimal effect on LDL-C; its benefit in REDUCE-IT correlated with achieved serum EPA levels (anti-inflammatory, plaque-stabilizing, antithrombotic effects) beyond TG lowering.',
    },
    pathophysiology:
      'Pure eicosapentaenoic acid (EPA) integrates into atherosclerotic plaque cell membranes without raising LDL-C (unlike DHA), stabilizing thin-cap fibroatheroma and reducing oxidative/inflammatory signalling.',
    clinicalReasoning:
      'Statin-treated ASCVD + T2DM + LDL at goal (1.2) + persistent TG 3.2 mmol/L -> REDUCE-IT candidate -> High-dose pure icosapent ethyl 2 g BD (ESC Class IIa, B), NOT mixed EPA+DHA (STRENGTH neutral) and NOT pemafibrate (PROMINENT neutral)! Watch for AF risk!',
    clinicalManagementImplications:
      'Note the debated mineral-oil placebo critique in REDUCE-IT (which mildly elevated hsCRP/LDL-C in the control arm); nevertheless, ESC/EAS 2025 maintains Class IIa, Level B specifically for high-dose icosapent ethyl (2 g BD) in high/very-high-risk statin-treated patients with TG 1.5–5.6 mmol/L.',
    examinationPearl:
      'Residual TG Risk on Statin (TG 1.5–5.6 mmol/L): Pure Icosapent Ethyl 2 g BD = REDUCE-IT (-25% MACE, ESC Class IIa, B; watch for ↑AF!) | Mixed EPA+DHA = STRENGTH (NEUTRAL!) | Pemafibrate = PROMINENT (NEUTRAL!) — NOT interchangeable!',
    commonExaminationTrap:
      'Substituting generic mixed EPA+DHA fish oil capsules for purified icosapent ethyl, or citing PROMINENT as a positive MACE trial.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-2022-nonstatin-ecdp', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0829',
    batchId: 'phase-7a-batch-17',
    title: 'True resistant hypertension (PATHWAY-2) — fourth-line spironolactone superiority, excluding pseudo-resistance, and renal denervation role (2024 ESC HTN)',
    category: 'Hypertension',
    subcategory: 'Resistant hypertension pharmacotherapy and device therapy',
    learningObjective: 'Confirm true resistant hypertension (office BP ≥140/90 on optimal triple therapy A+C+D including a thiazide-like diuretic, verified adherence, and ABPM/HBPM confirmation), initiate fourth-line SPIRONOLACTONE (Class IIa/I — PATHWAY-2 superior to bisoprolol and doxazosin!) if eGFR ≥30 and K+ <4.5, and recognize renal denervation as Class IIb (2024 ESC HTN) ONLY at high-volume expert centres when eGFR >40 and shared decision-making is completed.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '61-year-old man with confirmed true resistant hypertension (24-hour ABPM daytime mean 154/92 mmHg, verified adherence, secondary causes excluded) despite maximal perindopril 10 mg, amlodipine 10 mg, and indapamide 2.5 mg.',
    medicalHistory: 'eGFR 72 mL/min/1.73 m², serum K+ 4.1 mmol/L, HR 68 bpm, no diabetes or heart failure.',
    clinicalExamination: 'BP 158/96 mmHg, HR 68 bpm, BMI 28 kg/m², normal exam.',
    clinicalVignette:
      'A 61-year-old man has confirmed true resistant hypertension (daytime ABPM 154/92 mmHg; pharmacy refill/directly observed therapy confirms full adherence; primary aldosteronism, renal artery stenosis, and phaeochromocytoma have been excluded) despite maximal triple therapy with perindopril 10 mg, amlodipine 10 mg, and indapamide 2.5 mg. His eGFR is 72 mL/min/1.73 m², serum potassium is 4.1 mmol/L, and resting heart rate is 68 bpm. Based on PATHWAY-2 and the 2024 ESC Hypertension Guidelines, what is the MOST effective fourth-line pharmacological agent?',
    investigations: [
      { label: 'ABPM & Labs', value: 'Daytime ABPM 154/92 mmHg on full A+C+D; eGFR 72, K+ 4.1 mmol/L, HR 68 bpm', abnormal: true },
    ],
    options: [
      'Add candesartan 32 mg daily (dual ACEi + ARB blockade)',
      'Add oral hydralazine 25 mg TDS as first-choice fourth-line therapy',
      'Replace indapamide with oral furosemide 20 mg daily despite normal eGFR 72 mL/min/1.73 m²',
      'Perform mandatory catheter-based renal denervation before trying any fourth antihypertensive drug',
      'Add low-dose SPIRONOLACTONE 25 mg daily (Class IIa/I — proven in PATHWAY-2 to lower systolic BP nearly twice as effectively as bisoprolol or doxazosin in true resistant hypertension!), monitoring serum potassium and creatinine within 2–4 weeks (or eplerenone/amiloride if intolerant)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'True resistant hypertension requires BP ≥140/90 mmHg despite maximally tolerated triple therapy (RAS blocker + CCB + thiazide/thiazide-like diuretic), WITH pseudo-resistance excluded (confirm elevated out-of-office BP via ABPM/HBPM, verify true medication adherence [responsible for ~50% of apparent resistance!], and exclude secondary causes).\nIn the landmark **PATHWAY-2** randomized crossover trial, **SPIRONOLACTONE (25–50 mg daily)** was decisively superior to BOTH bisoprolol and doxazosin (lowering home SBP by −8.7 mmHg vs −4.5 mmHg for bisoprolol and −4.0 mmHg for doxazosin!), reflecting occult sodium retention / aldosterone excess even when formal primary aldosteronism is excluded!\n- 2024 ESC HTN Guidelines: Spironolactone is first-choice fourth-line agent (eplerenone if gynaecomastia/intolerance; beta-blocker/alpha-blocker/centrally acting if MRA contraindicated e.g. eGFR <30 or K+ >4.5–5.0).\n- Catheter-based renal denervation: Class IIb ONLY in uncontrolled/resistant HTN at experienced centres with eGFR >40 after multidisciplinary shared decision-making (NEVER Class III in ESC 2024 anymore, but NOT mandatory before trying spironolactone!).',
    incorrectOptionExplanations: {
      '0': 'Combining an ACE inhibitor + ARB (dual RAS blockade) is strictly CLASS III HARM (ONTARGET — hyperkalaemia, AKI, hypotension with zero CV benefit)!',
      '1': 'Hydralazine causes reflex tachycardia, fluid retention, and drug-induced lupus and is reserved for late-line refractory hypertension (or pregnancy/HFrEF with nitrates).',
      '2': 'Thiazide-like diuretics (indapamide/chlorthalidone) are superior to short-acting loop diuretics for BP control when eGFR is ≥30 mL/min/1.73 m² (switch to loop diuretics mainly when eGFR <30 mL/min/1.73 m²!).',
      '3': 'Renal denervation carries a Class IIb option after evaluating medical therapy including spironolactone, not as mandatory therapy before trying a fourth drug.',
    },
    pathophysiology:
      'Subclinical aldosterone excess and inappropriate distal tubular Na+ retention drive volume-dependent vasoconstriction in true resistant hypertension, explaining the superior response to mineralocorticoid receptor antagonism.',
    clinicalReasoning:
      'Confirmed true resistant HTN on max A+C+D + eGFR 72 + K+ 4.1 -> PATHWAY-2 winner = Fourth-line SPIRONOLACTONE 25 mg daily (monitor K+/Cr)! (NEVER combine ACEi + ARB = Class III HARM!)',
    clinicalManagementImplications:
      'Before adding any fourth drug in apparent resistant hypertension, ALWAYS verify adherence (up to 40–50% are partially or completely non-adherent — single-pill combinations dramatically improve adherence!) and exclude white-coat effect via ABPM.',
    examinationPearl:
      'True Resistant HTN (on max A+C+D + verified adherence + ABPM): #1 Fourth-Line Drug = SPIRONOLACTONE (PATHWAY-2 beat bisoprolol & doxazosin by ~2×!; check eGFR ≥30 & K+ <4.5)! ACEi + ARB = Class III HARM! Renal denervation = Class IIb at expert centre if eGFR >40!',
    commonExaminationTrap:
      'Combining an ACEi with an ARB, switching to furosemide at eGFR 72, or choosing doxazosin/bisoprolol over spironolactone when eGFR and K+ are normal.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0830',
    batchId: 'phase-7a-batch-17',
    title: 'Idiopathic PAH vasoreactivity testing — exact positive Sitbon criteria and high-dose CCB eligibility (vs NO vasodilators in non-responders)',
    category: 'Pulmonary hypertension',
    subcategory: 'Acute vasoreactivity testing and calcium channel blocker therapy in PAH',
    learningObjective: 'Apply the exact acute vasoreactivity testing (AVT) rules in Group 1 PAH (2022 ESC/ERS Guidelines): perform AVT ONLY in idiopathic, heritable, or drug/toxin-associated PAH using inhaled nitric oxide/iloprost/IV epoprostenol; positive Sitbon response = mPAP drop ≥10 mmHg to reach an absolute mPAP ≤40 mmHg with unchanged or increased cardiac output -> treat with high-dose CCBs ONLY in responders (<10% of IPAH)!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '38-year-old woman with idiopathic PAH (baseline mPAP 56 mmHg, PAWP 8 mmHg, CO 4.4 L/min, PVR 10.9 WU) undergoing acute inhaled nitric oxide vasoreactivity testing during right heart catheterisation.',
    medicalHistory: 'No connective tissue disease, HIV, portal hypertension, or congenital shunts; WHO FC II.',
    clinicalExamination: 'BP 116/72 mmHg, HR 74 bpm, loud P2, clear lungs.',
    clinicalVignette:
      'A 38-year-old woman newly diagnosed with idiopathic PAH (baseline mPAP 56 mmHg, PAWP 8 mmHg, cardiac output 4.4 L/min) undergoes acute vasoreactivity testing with inhaled nitric oxide (20 ppm) during right heart catheterisation. On inhaled nitric oxide, her haemodynamics change to: mPAP 44 mmHg (drop of 12 mmHg), PAWP 8 mmHg, and cardiac output 4.6 L/min. Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines, is her vasoreactivity test POSITIVE (Sitbon criteria) and should she be treated with high-dose calcium channel blockers?',
    investigations: [
      { label: 'Acute Vasoreactivity Test (iNO)', value: 'Baseline mPAP 56, CO 4.4 -> On iNO: mPAP 44 (drop −12 mmHg, BUT absolute mPAP >40 mmHg!), CO 4.6', abnormal: true },
    ],
    options: [
      'YES — positive because mPAP fell by ≥10 mmHg (−12 mmHg) and cardiac output rose; start high-dose nifedipine 180 mg daily immediately',
      'YES — positive because any ≥10% decrease in PVR qualifies for high-dose diltiazem monotherapy',
      'NO — NEGATIVE vasoreactivity test! Positive Sitbon criteria require ALL THREE conditions: (1) mPAP fall ≥10 mmHg, (2) reaching an ABSOLUTE mPAP ≤40 mmHg (her mPAP remained 44 mmHg!), AND (3) unchanged or increased cardiac output — therefore high-dose CCBs are CONTRAINDICATED (risk fatal hypotension/RV collapse!), and she requires PAH-targeted initial dual combination therapy (ERA + PDE5i)!',
      'Perform acute vasoreactivity testing with sublingual nifedipine instead of inhaled nitric oxide to confirm',
      'Vasoreactivity testing is indicated ONLY in systemic sclerosis-associated PAH and Eisenmenger syndrome',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Acute vasoreactivity testing (AVT) during RHC is recommended (Class I, Level C) EXCLUSIVELY in **idiopathic (IPAH), heritable (HPAH), and drug/toxin-associated PAH** (NEVER in systemic sclerosis, CHD, portopulmonary, or Group 2–5 PH!) using short-acting pulmonary vasodilators (inhaled nitric oxide [preferred], inhaled iloprost, or IV epoprostenol — NEVER oral/sublingual CCBs during RHC due to prolonged fatal hypotension!).\nExact **SITBON POSITIVE CRITERIA** (ALL THREE MUST BE MET):\n1. Decrease in mPAP by **≥10 mmHg** (met: 56 -> 44 = −12 mmHg)\n2. Reaching an **ABSOLUTE mPAP ≤40 mmHg** (**FAILED!** Absolute mPAP remained 44 mmHg!)\n3. **Unchanged or increased cardiac output** (met: 4.4 -> 4.6 L/min).\nBecause she FAILED the absolute ≤40 mmHg criterion, her test is **NEGATIVE**! Giving high-dose CCBs to a vasoreactivity non-responder causes severe systemic hypotension, worsening RV ischaemia, and death -> Initiate guideline-directed PAH-targeted therapy (initial oral dual combination ERA + PDE5i in low/intermediate risk without cardiopulmonary comorbidities)!',
    incorrectOptionExplanations: {
      '0': 'Falling by 12 mmHg alone is INSUFFICIENT — the absolute mPAP MUST reach ≤40 mmHg (44 mmHg fails Sitbon criteria!).',
      '1': 'A 10% PVR drop is NOT a Sitbon criterion; giving high-dose diltiazem to non-responders risks fatal RV collapse.',
      '3': 'NEVER use CCBs (nifedipine/diltiazem) or adenosine/sildenafil as acute challenge agents during RHC — CCBs cause prolonged catastrophic hypotension if negative!',
      '4': 'AVT is indicated ONLY in idiopathic, heritable, and drug/toxin PAH (vasoreactivity is virtually absent in SSc-PAH and Eisenmenger syndrome).',
    },
    pathophysiology:
      'Only the ~5–10% of IPAH patients with dominant reversible pulmonary arteriolar vasoconstriction (meeting all three Sitbon thresholds) achieve sustained long-term survival on high-dose CCBs (nifedipine, diltiazem, or amlodipine).',
    clinicalReasoning:
      'IPAH + iNO challenge: mPAP 56 -> 44 (drop 12, BUT 44 > 40 mmHg!) -> FAILS Sitbon criteria! NO high-dose CCBs -> Start PAH-targeted dual combination therapy (ERA + PDE5i)!',
    clinicalManagementImplications:
      'Even in true acute vasoreactivity responders started on high-dose CCBs, repeat RHC at 3–4 months is mandatory to verify sustained "long-term responder" status (WHO FC I–II + near-normal mPAP <30 mmHg & PVR <4 WU) — otherwise switch to PAH-targeted therapy!',
    examinationPearl:
      'PAH Acute Vasoreactivity Testing (IPAH / HPAH / Drug-PAH ONLY, using iNO/iloprost/epoprostenol): Positive Sitbon = ALL THREE: (1) ↓mPAP ≥10 mmHg, (2) Absolute mPAP ≤40 mmHg, (3) CO unchanged/↑! If ANY fails -> NO CCBs -> Start PAH-targeted therapy (ERA + PDE5i)!',
    commonExaminationTrap:
      'Calling a 12 mmHg mPAP drop "positive" while missing that absolute mPAP stayed above 40 mmHg (44 mmHg).',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0831',
    batchId: 'phase-7a-batch-17',
    title: 'Coarctation of the aorta in adults — diagnostic criteria (non-invasive upper-to-lower limb gradient ≥20 mmHg), covered stent repair, and lifelong aortic/cerebral aneurysm surveillance',
    category: 'Adult congenital heart disease',
    subcategory: 'Coarctation of the aorta (CoA) and recoarctation',
    learningObjective: 'Diagnose adult coarctation/recoarctation of the aorta (upper-to-lower extremity SBP gradient ≥20 mmHg, radio-femoral delay, rib notching, diastolic tail in abdominal aorta Doppler), apply 2020 ESC ACHD Class I intervention criteria (invasive peak-to-peak gradient ≥20 mmHg with hypertension, OR ≥50% narrowing relative to diaphragmatic aorta with hypertension -> catheter-based COVERED STENTING first-line in adults!), and maintain lifelong BP and imaging follow-up.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '28-year-old man investigated for secondary hypertension (right arm BP 166/96 mmHg, leg BP 128/78 mmHg; gradient 38 mmHg) with CT angiography showing 70% discrete juxtaductal aortic coarctation and a bicuspid aortic valve.',
    medicalHistory: 'Hypertension on two drugs; rib notching on CXR; invasive peak-to-peak trans-coarctation gradient 32 mmHg.',
    clinicalExamination: 'Right brachial BP 166/96 mmHg, femoral BP 128/78 mmHg, marked radio-femoral pulse delay, continuous interscapular collateral murmur.',
    clinicalVignette:
      'A 28-year-old man evaluated for severe hypertension has right arm BP 166/96 mmHg, femoral BP 128/78 mmHg (gradient 38 mmHg), and marked radio-femoral delay. CT aortography reveals a discrete juxtaductal coarctation of the aorta with 70% luminal narrowing relative to the aorta at the diaphragm (confirmed invasive peak-to-peak gradient 32 mmHg), extensive intercostal collaterals, and a normally functioning bicuspid aortic valve (ascending aorta 36 mm). Under the 2020 ESC ACHD Guidelines, what is the FIRST-LINE treatment of choice?',
    investigations: [
      { label: 'BP & Catheter Gradient', value: 'Arm-to-leg SBP gradient 38 mmHg; invasive peak-to-peak gradient 32 mmHg (≥20 mmHg!)', abnormal: true },
      { label: 'CT Aortography', value: 'Discrete 70% juxtaductal CoA (≥50% diaphragmatic aorta narrowing); normal ascending aorta 36 mm; BAV', abnormal: true },
    ],
    options: [
      'Medical antihypertensive therapy alone indefinitely because adult coarctation should not be repaired once collaterals develop',
      'Transcatheter COVERED STENT implantation (Class I, Level C in 2020 ESC ACHD Guidelines — first-line therapy in technically feasible adults with hypertensive CoA and peak-to-peak gradient ≥20 mmHg or ≥50% narrowing!) followed by lifelong surveillance for persistent hypertension, recoarctation, and ascending/aneurysmal/BAV complications!',
      'Isolated balloon angioplasty WITHOUT stenting because bare balloon dilatation avoids aortic wall injury and aneurysm formation',
      'Open surgical extra-anatomical ascending-to-descending aortic bypass as mandatory first-line therapy in all 28-year-olds with discrete juxtaductal CoA',
      'Discharge from cardiology follow-up permanently once the gradient is eliminated because cure is complete and hypertension never persists',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Under the 2020 ESC ACHD Guidelines, intervention for native coarctation or recoarctation of the aorta is **CLASS I, LEVEL C** in hypertensive patients with an **increased non-invasive gradient ≥20 mmHg confirmed by invasive peak-to-peak gradient ≥20 mmHg** (and **Class IIa** even if invasive gradient <20 mmHg when extensive collaterals decompress the gradient AND CT/CMR shows **≥50% narrowing** relative to the diaphragmatic aorta!).\n- **FIRST-LINE ADULT MODALITY**: **Transcatheter STENTING (preferentially COVERED STENT)** is the treatment of choice in technically feasible adults (fewer procedural complications than redo/adult open surgery and much lower aneurysm/rupture/recoarctation risk than plain balloon angioplasty alone!).\n- **LIFELONG SURVEILLANCE MANDATORY**: Even after anatomically flawless adult repair, ~30–50% have persistent/late systemic hypertension (plus ongoing BAV/ascending aortopathy, recoarctation/stent aneurysm, and intracranial berry aneurysm risks — check CMR/CT every 3–5 years!).',
    incorrectOptionExplanations: {
      '0': 'Unrepaired adult coarctation carries severe premature mortality (mean survival ~35–40 years without repair from aortic dissection, intracranial haemorrhage, heart failure, and CAD).',
      '2': 'Plain balloon angioplasty without stenting in adults carries high rates of aortic tear, late pseudoaneurysm formation, and elastic recoil/recoarctation — covered stenting is preferred!',
      '3': 'Open surgical repair in adults is reserved for anatomically unsuitable complex/arch hypoplasia or concomitant ascending aortic/valve surgery.',
      '4': 'Coarctation is NEVER "cured" — lifelong ACHD follow-up for persistent/exercise hypertension, BAV, ascending aortopathy, and stent-site aneurysms is mandatory!',
    },
    pathophysiology:
      'Juxtaductal aortic narrowing elevates proximal aortic systolic pressure and baroreceptor setpoint (causing persistent hypertension even post-repair) while recruiting internal mammary/intercostal collaterals (producing inferior rib notching on CXR).',
    clinicalReasoning:
      '28-yr man + HTN + arm-leg gradient 38 / invasive 32 mmHg (≥20) + discrete 70% juxtaductal CoA -> 2020 ESC ACHD Class I -> Transcatheter COVERED STENT + lifelong ACHD surveillance!',
    clinicalManagementImplications:
      'Remember classic CoA associations: Bicuspid aortic valve (~50–80%), Turner syndrome (45,X), Circle of Willis berry aneurysms (~10%), and Shone complex!',
    examinationPearl:
      'Adult Coarctation of Aorta (2020 ESC ACHD): Class I repair if HTN + invasive peak-to-peak gradient ≥20 mmHg (Class IIa if ≥50% narrowing + HTN even with gradient <20 due to collaterals!). First-line adult repair = Transcatheter COVERED STENT! Lifelong follow-up mandatory (HTN, BAV, aortopathy, recoarctation)!',
    commonExaminationTrap:
      'Choosing plain balloon angioplasty without stenting (high dissection/aneurysm risk in adults) or discharging the patient as "cured" after stenting.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0832',
    batchId: 'phase-7a-batch-17',
    title: 'Fontan circulation complications in adults — Fontan-associated liver disease (FALD), protein-losing enteropathy (PLE), and thromboembolism anticoagulation',
    category: 'Adult congenital heart disease',
    subcategory: 'Single-ventricle Fontan circulation long-term complications',
    learningObjective: 'Recognize the unique low-pressure passive-cavopulmonary physiology of the adult Fontan circulation (dependent on low PVR, sinus rhythm, and unobstructed baffle flow), diagnose classic failing-Fontan complications (protein-losing enteropathy [PLE: elevated stool α1-antitrypsin, hypoalbuminaemia, diarrhoea, oedema] and Fontan-associated liver disease [FALD: cirrhosis/HCC risk]), and apply Class I anticoagulation when atrial arrhythmia or thrombus occurs.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '29-year-old man with tricuspid atresia palliated with a lateral-tunnel Fontan at age 4 presenting with 3 months of chronic watery diarrhoea, severe peripheral oedema, ascites, and serum albumin 19 g/L with normal urine protein.',
    medicalHistory: 'Mildly elevated Fontan baffle pressure (18 mmHg) on recent cath; normal systemic LV EF 55%; negative urinalysis for proteinuria; elevated faecal α1-antitrypsin clearance.',
    clinicalExamination: 'BP 108/68 mmHg, HR 72 bpm, SpO2 94%, marked anasarca, ascites, pleural effusions.',
    clinicalVignette:
      'A 29-year-old man with tricuspid atresia palliated with a lateral-tunnel Fontan circulation in childhood presents with 3 months of chronic diarrhoea, bilateral pleural effusions, ascites, and severe peripheral oedema. Laboratory testing reveals serum albumin 19 g/L, lymphopenia, hypocalcaemia, hypogammaglobulinaemia, normal urinalysis (NO proteinuria), and markedly elevated stool α1-antitrypsin clearance. Systemic LV ejection fraction is preserved at 55%, while Fontan conduit pressure is elevated at 18 mmHg. What is the diagnosis and essential immediate cardiac work-up?',
    investigations: [
      { label: 'Protein & Stool Studies', value: 'Albumin 19 g/L, lymphopenia, hypogammaglobulinaemia, ZERO urine protein, markedly elevated faecal α1-antitrypsin', abnormal: true },
      { label: 'Fontan Haemodynamics', value: 'Fontan pathway pressure 18 mmHg (high for Fontan; optimal <12–15 mmHg), systemic EF 55%', abnormal: true },
    ],
    options: [
      'Nephrotic syndrome secondary to chronic cyanosis — treat with high-dose cyclophosphamide',
      'Coeliac disease — start gluten-free diet without evaluating the Fontan circuit',
      'Primary systemic ventricular systolic heart failure — start high-dose IV dobutamine alone',
      'Fontan-associated hepatocellular carcinoma — perform immediate partial hepatectomy',
      'Fontan-associated Protein-Losing Enteropathy (PLE) — driven by chronically elevated systemic venous/Fontan pressure (>15 mmHg) and mesenteric lymphatic congestion; IMMEDIATELY perform comprehensive haemodynamic catheterisation/imaging to identify and relieve any reversible Fontan baffle obstruction, AV valve regurgitation, aortopulmonary collaterals, or arrhythmia (plus consider oral budesonide, diuretics, sildenafil/fenestration, and early transplant evaluation!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'PROTEIN-LOSING ENTEROPATHY (PLE) occurs in ~5–15% of adult Fontan patients and carries a serious prognosis (~50% 5-year mortality historically, improving with modern multidisciplinary care). Classic diagnostic triad:\n1. Hypoalbuminaemia (19 g/L) + oedema/ascites/pleural effusions + chronic diarrhoea (WITHOUT proteinuria!), accompanied by lymphopenia, hypocalcaemia, and low IgG (enteric leakage of protein-rich lymph!).\n2. Confirmed by markedly elevated **FAECAL α1-ANTITRYPSIN** level/clearance!\n3. **CRITICAL MANAGEMENT STEP (2020 ESC ACHD Guidelines)**: PLE is a hallmark of a **FAILING FONTAN** (high central venous/Fontan pressure, here 18 mmHg!). ALWAYS perform comprehensive cardiac catheterisation/imaging FIRST to hunt down and fix any reversible haemodynamic obstruction (baffle/PA stenosis -> stenting; loss of sinus rhythm -> restore rhythm/ablate; AV valve regurgitation; aortopulmonary collaterals -> coiling!), alongside targeted medical therapy (enteral controlled-release **budesonide**, spironolactone/diuretics, high-protein/MCT diet, pulmonary vasodilator [sildenafil/bosentan], subcutaneous heparin, or Fontan fenestration/heart transplant evaluation)!',
    incorrectOptionExplanations: {
      '0': 'Urinalysis shows ZERO proteinuria, completely excluding nephrotic syndrome; elevated faecal α1-antitrypsin proves enteric protein loss (PLE).',
      '1': 'Ignoring an elevated Fontan pressure (18 mmHg) in a Fontan patient with classic PLE misses a life-threatening failing Fontan circuit.',
      '2': 'Systemic EF is preserved at 55%; Fontan failure frequently occurs with preserved ventricular EF ("diastolic/lymphatic/passive-flow Fontan failure").',
      '3': 'While all adult Fontan patients require regular FALD liver imaging surveillance (fibrosis/cirrhosis/HCC), elevated faecal α1-antitrypsin with lymphopenia/hypoalbuminaemia specifically diagnoses PLE.',
    },
    pathophysiology:
      'Absence of a subpulmonary ventricle forces passive systemic venous return through the lungs; chronically high CVP (>15 mmHg) impedes thoracic duct drainage, distending intestinal lacteals and leaking albumin, immunoglobulins, and lymphocytes into the gut lumen.',
    clinicalReasoning:
      'Adult Fontan + diarrhoea + anasarca + albumin 19 + lymphopenia + NO proteinuria + HIGH faecal α1-antitrypsin -> Fontan Protein-Losing Enteropathy (PLE) -> Urgent cath to relieve Fontan pathway obstruction + budesonide/sildenafil/diuretics + transplant assessment!',
    clinicalManagementImplications:
      'Remember two more Fontan exam staples: (1) **Fontan-Associated Liver Disease (FALD)**: universal hepatic congestion/fibrosis -> regular liver ultrasound/elastography/AFP surveillance for cirrhosis & HCC! (2) **Atrial arrhythmias in Fontan**: poorly tolerated (precipitate rapid haemodynamic collapse!) -> aggressive rhythm control + **Class I anticoagulation (VKA/DOAC)** for any atrial arrhythmia or thrombus!',
    examinationPearl:
      'Adult Fontan Triad to Know: (1) PLE = Low albumin + oedema + diarrhoea + lymphopenia + HIGH faecal α1-antitrypsin (no proteinuria) -> Cath to relieve Fontan obstruction + oral budesonide + transplant eval! (2) FALD = Universal liver fibrosis/cirrhosis/HCC surveillance! (3) Atrial arrhythmias = Poorly tolerated -> Rhythm control + Class I anticoagulation!',
    commonExaminationTrap:
      'Missing PLE because systemic ventricular EF is normal (55%) or failing to perform haemodynamic catheterisation to rule out reversible Fontan pathway stenosis.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0833',
    batchId: 'phase-7a-batch-17',
    title: 'Post-cardiac injury syndrome (Dressler syndrome / post-pericardiotomy syndrome) — colchicine prophylaxis (COPPS) and NSAID/aspirin + colchicine therapy',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Post-cardiac injury syndrome (PCIS)',
    learningObjective: 'Recognize Post-Cardiac Injury Syndrome (Dressler syndrome / post-pericardiotomy / post-EP ablation pericarditis presenting weeks after myocardial/pericardial trauma with fever, pleuritic pain, pericardial/pleural effusions, and elevated CRP), treat first-line with aspirin/NSAID + colchicine (3 months), and know colchicine reduces post-pericardiotomy syndrome by ~50% (COPPS / COPPS-2).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '63-year-old man presenting 4 weeks after uncomplicated surgical mitral valve repair (sternotomy) with pleuritic chest pain relieved by sitting forward, fever 38.1°C, CRP 112 mg/L, small pericardial effusion, and bilateral small pleural effusions.',
    medicalHistory: 'Negative blood cultures (3 sets), normal prosthetic/repaired mitral valve on TOE, normal sternum without wound erythema, no PE on CTPA.',
    clinicalExamination: 'Temp 38.1°C, BP 126/74 mmHg, HR 88 bpm, triphasic pericardial friction rub, clear sternal incision.',
    clinicalVignette:
      'A 63-year-old man presents 4 weeks after surgical mitral valve repair with pleuritic chest pain relieved by leaning forward, fever 38.1°C, CRP 112 mg/L, a small circumferential pericardial effusion (no tamponade), and small bilateral exudative pleural effusions. Three sets of blood cultures are negative, TOE shows an intact repaired mitral valve without vegetations, CTPA excludes pulmonary embolism, and the sternotomy wound is clean and dry. What is the MOST likely diagnosis and Class I first-line therapy?',
    investigations: [
      { label: 'Inflammatory & Imaging Work-Up', value: '4 wk post-cardiotomy: fever 38.1°C, CRP 112, pericardial + bilateral pleural effusions; neg blood cultures, normal TOE, neg CTPA', abnormal: true },
    ],
    options: [
      'Post-cardiac injury syndrome (post-pericardiotomy syndrome / PCIS) — initiate first-line high-dose aspirin (or ibuprofen) with PPI gastroprotection PLUS weight-adjusted colchicine (0.5 mg OD if <70 kg, 0.5 mg BD if ≥70 kg) for 3 months (Class I, Level A/B) and exercise restriction until symptom/CRP resolution',
      'Acute bacterial mediastinitis — start 6 weeks of IV vancomycin and meropenem and perform immediate sternal debridement',
      'Early prosthetic endocarditis — perform urgent redo valve replacement despite negative TOE and blood cultures',
      'Late post-operative cardiac tamponade — perform immediate emergency pericardiocentesis for a small effusion with BP 126/74',
      'High-dose IV methylprednisolone 1 g daily as mandatory first-line therapy ahead of NSAIDs and colchicine',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'POST-CARDIAC INJURY SYNDROME (PCIS — encompassing Dressler syndrome post-MI, post-pericardiotomy syndrome post-surgery, and post-traumatic/ablation/pacemaker pericarditis) presents typically 1–6 weeks (occasionally months) after myocardial/pericardial injury with ≥2 of 5 diagnostic criteria: (1) fever without alternative cause, (2) pericarditic/pleuritic chest pain, (3) pericardial/pleural friction rub, (4) pericardial effusion, and (5) pleural effusion with elevated CRP!\n- First-line treatment (ESC Myocarditis & Pericarditis Guidelines): **Anti-inflammatory therapy with ASPIRIN (especially preferred if concomitant CAD/post-MI!) or NSAID (ibuprofen)** tapered according to symptoms/CRP **PLUS COLCHICINE for 3 months (Class I, Level A/B)**!\n- Note also: Prophylactic perioperative colchicine (starting post-op for 1 month — **COPPS / COPPS-2** trials) cuts post-pericardiotomy syndrome incidence by ~45–50% (Class IIa)!\n- Corticosteroids (low-dose only!) are strictly SECOND-LINE if NSAIDs/aspirin are contraindicated or fail (high-dose steroids promote chronic recurrences!).',
    incorrectOptionExplanations: {
      '1': 'Clean dry sternotomy wound, negative blood cultures, and classic pleuropericardial effusions + rub at 4 weeks point to immune-mediated PCIS, not bacterial mediastinitis.',
      '2': 'Normal TOE and 3 negative blood cultures argue strongly against endocarditis.',
      '3': 'BP 126/74 mmHg with a small non-compressive effusion has NO tamponade physiology; unnecessary pericardiocentesis risks ventricular laceration.',
      '4': 'Corticosteroids are strictly second-line in PCIS (and high-dose steroids promote recurrent pericarditis!).',
    },
    pathophysiology:
      'Surgical/ischaemic pericardial and myocardial damage exposes hidden cardiac autoantigens, triggering an immune-complex and autoinflammatory pleuropericardial response weeks later.',
    clinicalReasoning:
      '4 wk post-cardiotomy + fever + pleuritic pain + rub + pericardial/pleural effusions + CRP 112 + infections/PE excluded -> Post-Cardiac Injury Syndrome (PCIS) -> Aspirin/NSAID + Colchicine (3 mo, Class I)!',
    clinicalManagementImplications:
      'In Dressler syndrome occurring after recent acute MI, **ASPIRIN** is specifically preferred over non-aspirin NSAIDs (like ibuprofen/indomethacin) because non-aspirin NSAIDs impair myocardial infarct scar healing and increase cardiac rupture/MACE!',
    examinationPearl:
      'Post-Cardiac Injury Syndrome (Dressler / Post-Pericardiotomy): 1–6 wk post-injury + fever + pleuritic pain + rub + pericardial/pleural effusions + high CRP -> First-line = Aspirin (preferred post-MI!) or NSAID + Colchicine × 3 mo (Class I)! Avoid first-line steroids! Perioperative colchicine halves PPS (COPPS)!',
    commonExaminationTrap:
      'Giving high-dose corticosteroids first-line or prescribing indomethacin/ibuprofen instead of aspirin after recent myocardial infarction.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0834',
    batchId: 'phase-7a-batch-17',
    title: 'Cardiac tamponade — Beck triad, pulsus paradoxus >10 mmHg, echo chamber collapse hierarchy (RA systolic -> RV diastolic), and avoiding positive-pressure ventilation',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Cardiac tamponade pathophysiology and emergency management',
    learningObjective: 'Recognize echocardiographic signs of cardiac tamponade (right atrial late-diastolic/early-systolic collapse [earliest/most sensitive] -> right ventricular early-diastolic collapse [more specific] -> plethoric non-collapsing IVC -> exaggerated respiratory mitral >25% / tricuspid >40% inflow variation), perform urgent echo-guided pericardiocentesis, and avoid rapid intubation/positive-pressure ventilation before drainage whenever possible.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '58-year-old woman with stage IV lung adenocarcinoma presenting with hypotension (BP 86/62 mmHg), HR 122 bpm, pulsus paradoxus 18 mmHg, muffled heart sounds, and elevated JVP (+12 cm).',
    medicalHistory: 'Large circumferential pericardial effusion (28 mm) seen on emergency bedside TTE; awake and maintaining SpO2 95% on 4 L nasal cannula.',
    clinicalExamination: 'BP 86/62 mmHg (falls to 68 mmHg on inspiration), HR 122 bpm, JVP +12 cm with steep x-descent and absent y-descent, clear lungs.',
    clinicalVignette:
      'A 58-year-old woman with lung adenocarcinoma presents with hypotension (BP 86/62 mmHg), tachycardia (122 bpm), pulsus paradoxus of 18 mmHg, and JVP elevated to +12 cm with an absent y-descent. She is alert with SpO2 95% on 4 L/min oxygen. Bedside TTE confirms a 28 mm circumferential pericardial effusion with right ventricular early-diastolic free-wall collapse and a 26 mm non-collapsing IVC. Which statement regarding echocardiographic diagnosis and emergency stabilization is MOST accurate?',
    investigations: [
      { label: 'Bedside Echo', value: '28 mm circumferential pericardial effusion, RV early-diastolic collapse, plethoric IVC 26 mm (0% collapse)', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 86/62 mmHg, HR 122 bpm, pulsus paradoxus 18 mmHg (>10 mmHg), absent JVP y-descent', abnormal: true },
    ],
    options: [
      'Intubate and apply high PEEP (12 cmH2O) immediately BEFORE performing pericardiocentesis to improve cardiac filling',
      'Administer IV furosemide 80 mg and IV nitroglycerin infusion immediately to lower the elevated JVP (+12 cm)',
      'Left ventricular systolic collapse is the earliest and most sensitive echocardiographic sign of cardiac tamponade',
      'Perform urgent echo- or fluoroscopy-guided pericardiocentesis (Class I) — noting that RV early-diastolic collapse is highly specific for tamponade (RA late-diastolic/systolic collapse >1/3 cardiac cycle is earliest/most sensitive; plethoric IVC has ~97% sensitivity), AVOID preload-lowering diuretics/vasodilators AND AVOID positive-pressure intubation prior to drainage (which abruptly crashes venous return and precipitates cardiac arrest!)',
      'Cardiac tamponade cannot occur unless the pericardial effusion exceeds 1,000 mL on echocardiography',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Cardiac tamponade is a CLINICAL-HAEMODYNAMIC emergency (determined by the RATE of fluid accumulation and pericardial compliance — acute trauma/rupture causes fatal tamponade with just 150–200 mL, whereas slow malignant effusions can exceed 1,000 mL!).\nEchocardiographic Hierarchy:\n- **Plethoric non-collapsing IVC** (<50% collapse): Most sensitive sign (~97% sensitivity — normal collapsing IVC virtually rules out tamponade unless severely hypovolaemic!).\n- **RA collapse** (late diastole / early systole; >1/3 cardiac cycle = high specificity): Earliest chamber collapse.\n- **RV free-wall collapse in EARLY DIASTOLE**: Highly SPECIFIC for haemodynamically significant tamponade!\n- **Exaggerated respiratory Doppler variation**: Mitral E inflow falls **>25%** and tricuspid E rises **>40%** on inspiration.\nCRITICAL EMERGENCY PITFALLS:\n1. **Urgent guided pericardiocentesis** is Class I life-saving therapy (UNLESS caused by **Type A aortic dissection** or **myocardial free-wall rupture** -> emergent cardiac surgery, avoid routine pericardiocentesis which spikes BP and causes fatal exsanguination!).\n2. **NEVER give diuretics/vasodilators** (destroys compensatory high venous filling pressure!).\n3. **AVOID intubation + positive-pressure ventilation before drainage** (sedation + positive intrathoracic pressure obliterates transmural filling gradient -> instant PEA cardiac arrest!).',
    incorrectOptionExplanations: {
      '0': 'Induction sedation + positive-pressure ventilation/PEEP in un-drained tamponade frequently causes immediate fatal PEA cardiac arrest by abolishing venous return!',
      '1': 'Diuretics and nitroglycerin drop venous filling pressure below intrapericardial pressure, causing immediate cardiovascular collapse!',
      '2': 'Thin-walled low-pressure RIGHT-sided chambers collapse first (RA collapse earliest -> RV early-diastolic collapse highly specific); LV collapse occurs only in extreme localized/late tamponade.',
      '4': 'Tamponade depends on the RATE of accumulation (pericardial pressure-volume curve), not absolute volume — acute haemopericardium of just 150–200 mL causes lethal tamponade!',
    },
    pathophysiology:
      'Intrapericardial pressure rises above intracardiac diastolic pressures, equalizing RA, RV, LA, and LV diastolic pressures, halting early diastolic ventricular filling (blunting the JVP y-descent!), and forcing exaggerated inspiratory leftward septal shift (pulsus paradoxus >10 mmHg).',
    clinicalReasoning:
      'Lung cancer + BP 86/62 + HR 122 + pulsus paradoxus 18 + absent y-descent + RV early-diastolic collapse + plethoric IVC -> Cardiac Tamponade -> Urgent guided pericardiocentesis (Class I); NO diuretics, NO vasodilators, NO pre-drainage positive-pressure intubation!',
    clinicalManagementImplications:
      'Remember two classic conditions that MASK pulsus paradoxus despite severe tamponade: **severe aortic regurgitation** (regurgitant LV filling overrides respiratory variation) and **large ASD** (buffers inspiratory RV filling surge)!',
    examinationPearl:
      'Cardiac Tamponade: RA collapse = earliest | RV EARLY-DIASTOLIC collapse = specific | Plethoric IVC = most sensitive (~97%) | JVP = preserved x, ABSENT y-descent! Treatment = Urgent guided pericardiocentesis (EXCEPT Type A aortic dissection -> Surgery!). NEVER give diuretics or intubate/PEEP before drainage!',
    commonExaminationTrap:
      'Intubating a stable-oxygenating tamponade patient before drainage or administering furosemide for elevated JVP.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0835',
    batchId: 'phase-7a-batch-17',
    title: 'Acute myocarditis return-to-play & sports cardiology rules (2020 ESC Sports Cardiology & 2025 ESC Myocarditis) — 3–6 month exercise restriction and CMR LGE reassessment',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Acute myocarditis recovery and return to competitive sport',
    learningObjective: 'Apply 2020 ESC Sports Cardiology & 2025 ESC Myocarditis return-to-play criteria: strictly prohibit competitive and moderate-to-high-intensity leisure exercise for 3–6 months during active myocarditis (Class III HARM — exercise accelerates viral replication, necrosis, and sudden arrhythmic death!), and require normalization of troponin/CRP, LV function, absence of active CMR oedema, and negative maximal exercise/Holter arrhythmia testing before clearance.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '24-year-old semi-professional cyclist recovering from CMR-confirmed acute viral myocarditis (peak hs-cTnI 6,200 ng/L, LVEF 50% at admission, subepicardial lateral-wall T2 oedema and LGE) who feels completely asymptomatic at Day 14 and asks to resume competitive racing next week.',
    medicalHistory: 'Repeat troponin at Day 14 is still mildly elevated (68 ng/L, upper normal <19 ng/L); follow-up echo shows LVEF 56%.',
    clinicalExamination: 'BP 116/68 mmHg, HR 54 bpm, completely asymptomatic at rest.',
    clinicalVignette:
      'A 24-year-old semi-professional cyclist was hospitalized 14 days ago with CMR-confirmed acute viral myocarditis (normal coronaries, subepicardial lateral-wall T2 oedema and LGE, peak hs-cTnI 6,200 ng/L). He now feels completely well at rest with LVEF 56%, though his hs-cTnI remains mildly elevated at 68 ng/L (URL <19 ng/L). He asks whether he can return to competitive cycling training next week. Under the 2020 ESC Sports Cardiology and 2025 ESC Myocarditis Guidelines, what is the MOST appropriate recommendation?',
    investigations: [
      { label: 'Day 14 Recovery Status', value: 'Asymptomatic, LVEF 56%, hs-cTnI still elevated at 68 ng/L (URL <19); Day 3 CMR showed active T2 oedema + subepicardial LGE', abnormal: true },
    ],
    options: [
      'Clear him for full competitive cycling next week because he is asymptomatic and LVEF has normalized to 56%',
      'Permanently ban him from all recreational and competitive exercise for life regardless of future recovery',
      'Start oral ibuprofen 600 mg TDS so he can safely resume high-intensity training in 7 days',
      'Implant a primary-prevention subcutaneous ICD immediately so he can race next week',
      'Prohibit moderate-to-high-intensity and competitive exercise for 3–6 months (Class III HARM during active myocarditis — myocardial inflammation/necrosis carries high risk of sudden cardiac death during exertion!), then reassess comprehensively at 3–6 months (normalized troponin/CRP, normal LVEF, repeat CMR confirming resolution of oedema and assessing residual LGE scar extent, plus 24-h Holter and maximal exercise ECG confirming NO ventricular arrhythmias!) before individualized return-to-play clearance!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Active myocarditis is one of the leading causes of sudden cardiac death in young athletes — vigorous exercise during active myocardial inflammation accelerates viral replication, enlarges myocardial necrosis, and triggers lethal ventricular fibrillation even when resting symptoms resolve and LVEF normalizes!\nUnder the 2020 ESC Sports Cardiology and 2025 ESC Myocarditis Guidelines:\n1. **Strict abstinence from competitive and moderate-to-high-intensity exercise for 3–6 months** while active inflammation persists (Class III against participation during active myocarditis!).\n2. **Comprehensive pre-return-to-play evaluation at 3–6 months** (Class I): ALL of the following must be verified before clearance:\n   - Complete symptom resolution\n   - Normalization of **troponin and inflammatory biomarkers (CRP)**\n   - Normalization of **LV systolic function (LVEF)**\n   - **Absence of frequent/complex ventricular arrhythmias** on 24–48 h Holter AND maximal symptom-limited exercise stress test\n   - **Follow-up Cardiac MRI** confirming complete resolution of myocardial oedema (T2) and evaluating persistent LGE scar (note: extensive residual LGE >20% or septal/ring-like LGE warrants cautious restriction/ongoing surveillance due to persistent arrhythmic risk!).',
    incorrectOptionExplanations: {
      '0': 'Returning to competitive sport at Day 14 with still-elevated troponin (68 ng/L) and active CMR inflammation is Class III HARM and risks sudden death!',
      '1': 'Most uncomplicated myocarditis patients recover completely without extensive scar or arrhythmia and CAN safely return to full sport after 3–6 months once comprehensive reassessment passes.',
      '2': 'NSAIDs are avoided in acute myocarditis (worsen myocardial necrosis/mortality in experimental models) and never permit early return to sport.',
      '3': 'Acute myocarditis is a transient reversible inflammatory condition; ICD implantation is NOT indicated in uncomplicated acute myocarditis (and never justifies racing during active myocarditis!).',
    },
    pathophysiology:
      'Adrenergic surges and elevated wall stress during intense exercise amplify inflammatory myocyte necrosis and trigger triggered-activity/reentrant VF within oedematous myocardium.',
    clinicalReasoning:
      'Athlete + Day 14 post-myocarditis + persistent troponin 68 -> Strict 3–6 month exercise restriction (Class III HARM!) -> Reassess at 3–6 mo with biomarkers + echo + Holter + exercise test + repeat CMR (oedema resolved / LGE extent) before return to play!',
    clinicalManagementImplications:
      'Contrast with UNCOMPLICATED acute pericarditis (normal troponin, NO myocardial involvement): exercise restriction lasts until symptoms and CRP/ECG/echo normalize (typically weeks to ~1–3 months for athletes), whereas MYOCARDITIS requires the full 3–6 month window!',
    examinationPearl:
      'Acute Myocarditis & Athletes (ESC Sports Cardiology): Strictly restrict moderate-high/competitive exercise for 3–6 MONTHS (Class III during active inflammation)! Clear ONLY after: normal troponin/CRP + normal LVEF + negative Holter/exercise ECG for VA + repeat CMR showing oedema resolution (caution if extensive residual LGE)!',
    commonExaminationTrap:
      'Clearing an athlete to resume sport at 2 weeks simply because symptoms disappeared and LVEF returned to 56%.',
    guidelineIds: [
      { id: 'esc-2020-sports-cardiology', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0836',
    batchId: 'phase-7a-batch-17',
    title: '2024 ESC PAAD & 2024 ACC/AHA PAD Guidelines — chronic limb-threatening ischaemia / symptomatic PAD dual-pathway inhibition (COMPASS / VOYAGER PAD)',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Antithrombotic therapy in symptomatic PAD and post-revascularisation',
    learningObjective: 'Apply 2024 ESC PAAD & 2024 ACC/AHA PAD Guidelines for symptomatic lower-extremity PAD: low-dose rivaroxaban 2.5 mg twice daily PLUS aspirin 100 mg daily (dual-pathway inhibition — Class IIa ESC / Class I ACC-AHA!) reduces BOTH MACE and major adverse limb events (MALE / major amputation) in stable high-ischaemic/low-bleeding-risk PAD (COMPASS) AND immediately after lower-extremity surgical or endovascular revascularisation (VOYAGER PAD)!',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '67-year-old man with symptomatic peripheral arterial disease (ABI 0.54) and type 2 diabetes who has just undergone successful superficial femoral artery endovascular revascularisation (no atrial fibrillation, low bleeding risk, eGFR 76 mL/min/1.73 m²).',
    medicalHistory: 'Ex-smoker, taking rosuvastatin 40 mg, ramipril 10 mg, and empagliflozin; no history of stroke, intracranial haemorrhage, or GI bleeding.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, restored palpable pedal pulses post-SFA intervention.',
    clinicalVignette:
      'A 67-year-old man with symptomatic peripheral arterial disease (pre-procedure ABI 0.54) and type 2 diabetes has just undergone successful endovascular revascularisation of a long superficial femoral artery occlusion. He is in sinus rhythm, has eGFR 76 mL/min/1.73 m², and has LOW bleeding risk. Based on the VOYAGER PAD and COMPASS trials and the 2024 ESC PAAD and 2024 ACC/AHA PAD Guidelines, which antithrombotic regimen significantly reduces BOTH major adverse cardiovascular events (MACE) AND major adverse limb events (acute limb ischaemia and major amputation)?',
    investigations: [
      { label: 'Vascular Status', value: 'Post-SFA endovascular revascularisation for symptomatic PAD; sinus rhythm; eGFR 76; low bleeding risk', abnormal: true },
    ],
    options: [
      'Full-dose warfarin (INR 2.0–3.0) plus aspirin 100 mg daily',
      'Full-dose rivaroxaban 20 mg once daily monotherapy without antiplatelet therapy',
      'Low-dose rivaroxaban 2.5 mg twice daily PLUS aspirin 75–100 mg daily (dual-pathway inhibition — VOYAGER PAD / COMPASS; Class IIa, Level A in 2024 ESC PAAD and Class I, Level A in 2024 ACC/AHA PAD for symptomatic/post-revascularisation PAD without high bleeding risk! Short ≤30-day clopidogrel may be added post-stenting if needed)',
      'Lifelong triple therapy with aspirin, ticagrelor 90 mg BD, and apixaban 5 mg BD',
      'No antithrombotic therapy at all once successful SFA revascularisation restores pedal pulses',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Two landmark RCTs transformed PAD antithrombotic care and are enshrined in BOTH the **2024 ESC PAAD Guidelines (Class IIa, Level A/B)** and **2024 ACC/AHA PAD Guidelines (Class I, Level A)**:\n1. **COMPASS (PAD subgroup)**: Vascular-dose **rivaroxaban 2.5 mg twice daily + aspirin 100 mg daily** reduced MACE by 28% AND **major adverse limb events (MALE) by 46%** (including a **70% reduction in major amputation!**) vs aspirin alone.\n2. **VOYAGER PAD (n=6,564 immediately after lower-extremity surgical or endovascular revascularisation)**: **Rivaroxaban 2.5 mg twice daily + aspirin 100 mg daily** (with optional ≤30 days of clopidogrel post-endovascular stenting) significantly reduced the primary composite of **acute limb ischaemia, major amputation for vascular causes, MI, ischaemic stroke, or CV death** by 15% (HR 0.85, p=0.009) without increasing fatal or intracranial bleeding!\nBy contrast, full-dose anticoagulation (warfarin + aspirin in WAVE) caused unacceptable fatal bleeding without benefit (Class III!).',
    incorrectOptionExplanations: {
      '0': 'Full-dose VKA + aspirin in PAD was proved harmful in the WAVE trial (3.4× life-threatening bleeding with NO MACE reduction — strictly Class III!).',
      '1': 'Full-dose rivaroxaban 20 mg OD is NOT proven for PAD limb protection (and rivaroxaban 5 mg BD alone in COMPASS did not meet primary MACE superiority over aspirin).',
      '3': 'Triple antithrombotic therapy in sinus rhythm causes prohibitive major haemorrhage.',
      '4': 'Post-revascularisation PAD carries extreme risk of acute limb ischaemia, stent/graft thrombosis, and MI/stroke — lifelong antithrombotic therapy + high-intensity statin (LDL-C <1.4 mmol/L!) is Class I mandatory!',
    },
    pathophysiology:
      'Dual-pathway inhibition simultaneously blocks platelet thromboxane A2 (aspirin) and Factor Xa-mediated thrombin generation (vascular-dose rivaroxaban 2.5 mg BD), preventing microvascular and conduit arterial thrombosis without full-anticoagulation haemorrhage.',
    clinicalReasoning:
      'Post-SFA revascularisation PAD + sinus rhythm + low bleeding risk -> VOYAGER PAD / COMPASS -> Rivaroxaban 2.5 mg BD + Aspirin 75–100 mg OD (Class I ACC/AHA 2024, Class IIa ESC 2024)!',
    clinicalManagementImplications:
      'Also remember the 2024 ESC PAAD lifestyle & lipid cornerstones: Supervised exercise therapy (Class I, Level A for claudication!), strict smoking cessation, and Very High Risk LDL-C goal **<1.4 mmol/L (<55 mg/dL) AND ≥50% reduction** (Class I, Level A)!',
    examinationPearl:
      'Symptomatic / Post-Revascularisation PAD (Low Bleeding Risk, Sinus Rhythm): Rivaroxaban 2.5 mg BD + Aspirin 100 mg OD (COMPASS & VOYAGER PAD — slashes acute limb ischaemia & major amputation; Class I ACC/AHA 2024 / Class IIa ESC 2024)! Full-dose VKA + aspirin = Class III HARM (WAVE)!',
    commonExaminationTrap:
      'Prescribing full-dose warfarin + aspirin (Class III WAVE harm) or full-dose rivaroxaban 20 mg OD instead of vascular-dose 2.5 mg twice daily + aspirin.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2024-pad', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-compass'],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0837',
    batchId: 'phase-7a-batch-17',
    title: 'Modified WHO (mWHO) Class IV absolute pregnancy contraindications — severe PAH, severe mitral stenosis, Marfan aorta >45 mm, and severe systemic ventricular dysfunction (LVEF <30%)',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Pre-pregnancy maternal risk stratification (mWHO IV)',
    learningObjective: 'Identify modified WHO (mWHO) Class IV maternal conditions carrying extremely high maternal mortality/severe morbidity (40–100% cardiac event rate) in which pregnancy is CONTRAINDICATED (advise against pregnancy; discuss termination if pregnant): PAH of any cause, severe systemic ventricular dysfunction (LVEF <30% or NYHA III–IV), prior PPCM with residual LV impairment, severe mitral stenosis, severe symptomatic aortic stenosis, Marfan aorta >45 mm / BAV aorta >50 mm / vascular Ehlers-Danlos, and severe recoarctation.',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: 'Four women of childbearing age attending pre-pregnancy cardio-obstetrics counselling: (A) repaired small secundum ASD with normal RV, (B) idiopathic pulmonary arterial hypertension (mPAP 48 mmHg), (C) mild congenital pulmonary stenosis (peak gradient 24 mmHg), (D) well-controlled uncomplicated MVP with mild MR.',
    medicalHistory: 'Comparing mWHO Class I vs Class IV maternal cardiovascular risk stratification under ESC Pregnancy Guidelines.',
    clinicalExamination: 'All four are currently clinically stable at outpatient pre-conception clinic.',
    clinicalVignette:
      'Four women attend a pre-conception cardio-obstetrics clinic seeking pregnancy risk counselling under the ESC Cardiovascular Disease in Pregnancy Guidelines (modified WHO [mWHO] classification). WHICH patient falls into **mWHO Class IV** (extremely high maternal mortality risk — pregnancy is CONTRAINDICATED and effective contraception / avoidance of pregnancy must be advised)?',
    investigations: [
      { label: 'Pre-Conception Risk Profiles', value: 'Comparing repaired ASD, idiopathic PAH (mPAP 48 mmHg), mild PS (24 mmHg), and mild MVP/MR', abnormal: true },
    ],
    options: [
      'Patient A: Successfully repaired secundum ASD in childhood with normal RV size and normal pulmonary pressures (mWHO I)',
      'Patient B: Idiopathic pulmonary arterial hypertension with mPAP 48 mmHg (mWHO Class IV — pregnancy carries ~16–30%+ maternal mortality due to inability of the fixed high-resistance pulmonary vascular bed to accommodate the 45–50% rise in pregnancy cardiac output and postpartum fluid shifts; pregnancy is strictly CONTRAINDICATED!)',
      'Patient C: Mild congenital pulmonary valve stenosis with peak gradient 24 mmHg and normal RV function (mWHO I)',
      'Patient D: Mitral valve prolapse with mild mitral regurgitation and normal LVEF 62% (mWHO I)',
      'All four patients are mWHO Class IV because any structural cardiac history contraindicates pregnancy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'The modified WHO (mWHO) classification is the most accurate maternal cardiovascular risk predictor (ESC Pregnancy Guidelines):\n- **mWHO Class I** (very low risk, 2–5% event rate — Patients A, C, D!): Uncomplicated mild PS/PDA/MVP, successfully repaired simple shunts (ASD/VSD/PDA/PAPVR), isolated benign ectopic beats.\n- **mWHO Class IV — PREGNANCY CONTRAINDICATED (40–100% severe cardiac events / high maternal death!)**:\n  1. **Pulmonary arterial hypertension (PAH) of ANY cause** (Patient B! Fixed elevated PVR cannot vasodilate to accept the +50% pregnancy blood volume/cardiac output surge or postpartum autotransfusion -> lethal acute RV failure & shock!)\n  2. **Severe systemic ventricular dysfunction** (LVEF <30% or NYHA III–IV)\n  3. **Previous PPCM with any residual LV impairment**\n  4. **Severe mitral stenosis** or **severe SYMPTOMATIC aortic stenosis**\n  5. **Systemic RV with moderate-to-severe dysfunction**\n  6. **Severe aortic dilatation**: Marfan >45 mm, BAV >50 mm, Turner ASI >25 mm/m², vascular Ehlers-Danlos (vEDS)!\n  7. **Severe (re)coarctation** or **Fontan with any complication**.',
    incorrectOptionExplanations: {
      '0': 'Successfully repaired secundum ASD without residual pulmonary hypertension or arrhythmia is mWHO Class I (near-normal pregnancy risk!).',
      '2': 'Mild pulmonary stenosis (<36 mmHg) is mWHO Class I.',
      '3': 'MVP with mild MR and normal LVEF is mWHO Class I.',
      '4': 'Most women with simple/mild structural heart disease (mWHO I–II) tolerate pregnancy safely with routine cardiology oversight!',
    },
    pathophysiology:
      'Normal pregnancy increases plasma volume and cardiac output by 40–50% and drops SVR; in PAH, a rigid obstructed pulmonary vascular bed triggers catastrophic RV afterload mismatch, particularly during delivery and the first 1–2 postpartum weeks.',
    clinicalReasoning:
      'Compare 4 pre-conception patients -> Repaired ASD, mild PS, mild MVP/MR = all mWHO I! Idiopathic PAH (mPAP 48) = Classic mWHO Class IV (pregnancy strictly contraindicated)!',
    clinicalManagementImplications:
      'If a woman with PAH declines termination and continues pregnancy, manage at an expert PH/Pregnancy Heart Team centre with prostacyclins + PDE5i (STOP teratogenic ERAs [bosentan/macitentan/ambrisentan] and riociguat immediately!), planned caesarean delivery around 34–36 weeks, and intensive ICU surveillance for at least 1–2 weeks postpartum (peak mortality window!).',
    examinationPearl:
      'mWHO Class IV (Pregnancy CONTRAINDICATED): (1) ANY PAH! (2) LVEF <30% / NYHA III–IV! (3) Prior PPCM with residual dysfunction! (4) Severe MS or severe symptomatic AS! (5) Marfan aorta >45 mm / BAV >50 mm / vEDS! (6) Severe coarctation / complicated Fontan! Remember: ERAs & riociguat are TERATOGENIC!',
    commonExaminationTrap:
      'Confusing well-tolerated mWHO I lesions (repaired ASD, mild PS, MVP) with mWHO IV contraindications, or continuing teratogenic endothelin receptor antagonists in pregnancy.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0838',
    batchId: 'phase-7a-batch-17',
    title: 'Severe hypertension & pre-eclampsia in pregnancy — safe antihypertensives (labetalol, nifedipine, methyldopa) vs strictly contraindicated ACEi/ARBs/MRAs and IV magnesium sulfate',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Hypertensive disorders of pregnancy and teratogenic drug avoidance',
    learningObjective: 'Manage acute severe hypertension in pregnancy (BP ≥160/110 mmHg = obstetric emergency requiring immediate controlled BP reduction with IV labetalol, oral nifedipine, or IV hydralazine — avoiding ACEi, ARBs, ARNI, MRAs, and atenolol!), administer IV magnesium sulfate for pre-eclampsia with severe features to prevent eclampsia, and start low-dose aspirin (100–150 mg nightly from weeks 12–36) in high-risk pregnancies.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '34-year-old woman at 32 weeks gestation presenting with severe headache, visual scotomas, BP 174/112 mmHg, 3+ proteinuria, hyperreflexia, and platelets 92 × 10^9/L.',
    medicalHistory: 'Chronic hypertension treated earlier with labetalol; fetal heart tracing reactive; no pulmonary oedema.',
    clinicalExamination: 'BP 174/112 mmHg (confirmed 15 minutes later at 172/110 mmHg), HR 86 bpm, brisk patellar reflexes with 3 beats of clonus, clear lungs.',
    clinicalVignette:
      'A 34-year-old woman at 32 weeks gestation presents with severe frontal headache, flashing visual scotomas, BP 174/112 mmHg (confirmed 172/110 mmHg 15 minutes later), 3+ proteinuria, clonus, and platelets 92 × 10^9/L. Fetal heart tracing is reactive and lungs are clear. Under ESC Pregnancy and 2024 ESC Hypertension Guidelines, what is the MOST appropriate immediate pharmacological management?',
    investigations: [
      { label: 'Maternal Status', value: '32 wk gestation: BP 174/112 mmHg, 3+ proteinuria, headache/scotomas/clonus, platelets 92 × 10^9/L (Pre-eclampsia with severe features)', abnormal: true },
    ],
    options: [
      'Administer IV enalaprilat bolus to rapidly drop BP to 110/70 mmHg within 5 minutes',
      'Start oral losartan 100 mg plus atenolol 100 mg daily and discharge with 2-week clinic review',
      'Administer IV sodium nitroprusside infusion for 72 hours as first-line pregnancy antihypertensive',
      'Withhold antihypertensives until BP exceeds 200/130 mmHg to protect placental perfusion',
      'Admit immediately for obstetric/cardiology emergency management: initiate IV labetalol (or immediate-release oral nifedipine / IV hydralazine) to smoothly lower BP below 160/105–110 mmHg (Class I — avoiding precipitous hypotension!), administer IV MAGNESIUM SULFATE (Class I) for seizure/eclampsia prophylaxis, avoid ALL ACEi/ARBs/atenolol, and coordinate expedited delivery planning with obstetrics (plus antenatal corticosteroids if <34 weeks)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Sustained BP ≥160/110 mmHg in pregnancy is an OBSTETRIC HYPERTENSIVE EMERGENCY (major risk of maternal intracranial haemorrhage!), and paired with proteinuria + CNS symptoms (headache/scotomas/clonus) + thrombocytopenia (<100×10^9/L) defines **PRE-ECLAMPSIA WITH SEVERE FEATURES**!\nImmediate Class I Management (ESC Pregnancy & 2024 ESC HTN Guidelines):\n1. **Controlled urgent BP lowering**: First-line agents = **IV LABETALOL**, **oral nifedipine**, or **IV hydralazine** (or IV urapidil/nicardipine), lowering BP smoothly to <160/105 mmHg (target ~140–150/90–100 mmHg acutely — avoid crashing BP too low, which impairs uteroplacental perfusion!). Note: **IV nitroglycerin** is preferred specifically if pre-eclampsia is complicated by **ACUTE PULMONARY OEDEMA**!\n2. **Seizure prophylaxis**: **IV MAGNESIUM SULFATE** (4–6 g loading + 1–2 g/h infusion — Class I, superior to phenytoin/diazepam for eclampsia prevention!).\n3. **STRICTLY CONTRAINDICATED IN PREGNANCY**: **ACE inhibitors, ARBs, ARNI, direct renin inhibitors, MRAs** (fetal renal dysplasia, oligohydramnios, skull hypoplasia, fetal death!), **atenolol** (fetal growth restriction!), and **prolonged sodium nitroprusside** (fetal cyanide toxicity!).',
    incorrectOptionExplanations: {
      '0': 'Enalaprilat (ACEi) is strictly contraindicated/fetotoxic in pregnancy (Class III!), AND crashing BP abruptly to 110/70 risks fetal distress/placental hypoperfusion.',
      '1': 'Losartan (ARB) is strictly teratogenic/fetotoxic (Class III), atenolol causes IUGR, and BP 174/112 with severe pre-eclampsia is an inpatient emergency!',
      '2': 'Prolonged sodium nitroprusside causes fetal cyanide toxicity and is avoided in pregnancy.',
      '3': 'Untreated BP ≥160/110 mmHg carries high risk of fatal maternal intracerebral haemorrhage — treat urgently once sustained ≥160/110 mmHg!',
    },
    pathophysiology:
      'Defective spiral-artery trophoblast invasion causes placental ischaemia and release of anti-angiogenic sFlt-1 and endoglin, inducing widespread maternal endothelial dysfunction, vasospasm, cerebral hyperperfusion/oedema, and microangiopathic platelet consumption.',
    clinicalReasoning:
      '32 wk + BP 174/112 + proteinuria + headache/scotomas/clonus + Plt 92k -> Severe pre-eclampsia + hypertensive emergency -> IV Labetalol (or oral nifedipine) + IV Magnesium Sulfate + obstetrics delivery plan + NEVER ACEi/ARB/atenolol!',
    clinicalManagementImplications:
      'Also remember **pre-eclampsia prevention**: Low-dose **aspirin 100–150 mg nightly** from **week 12 to week 36–37** is Class I, Level A in women at high/moderate risk of pre-eclampsia — AND remember women with prior pre-eclampsia have ~2–4× higher lifelong risk of chronic HTN, CAD, HF, and stroke (requiring long-term cardiovascular preventive follow-up!).',
    examinationPearl:
      'Pregnancy Severe HTN (≥160/110) & Severe Pre-eclampsia: Treat urgently with IV Labetalol / Oral Nifedipine / IV Hydralazine (IV GTN if pulmonary oedema!) + IV Magnesium Sulfate (Class I)! Strictly AVOID ACEi, ARBs, ARNI, MRAs, Atenolol (IUGR), & prolonged Nitroprusside! Prevention = Aspirin 100–150 mg wk 12–36!',
    commonExaminationTrap:
      'Using IV enalaprilat/losartan or sodium nitroprusside in pregnancy, or forgetting IV magnesium sulfate for severe pre-eclampsia.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),
];
