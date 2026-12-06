/**
 * Phase 7A General Cardiology Question Bank — Batch 14C (GC-0676 to GC-0688)
 * Categories: Preventive cardiology and dyslipidaemia (3), Hypertension (2),
 * Pulmonary hypertension (1), Adult congenital heart disease (2),
 * Pericardial diseases and myocarditis (3), Aortic and peripheral vascular diseases (1),
 * Cardiovascular disease in pregnancy (1).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_14C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0676',
    batchId: 'phase-7a-batch-14',
    title: 'GLP-1 receptor agonist (semaglutide) cardiovascular benefit in non-diabetic patients with ASCVD and BMI ≥27 kg/m² (SELECT trial)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Cardiometabolic risk reduction and obesity pharmacotherapy',
    learningObjective: 'Apply the SELECT trial and 2024 ESC CCS Guidelines (with 2025 Corrigendum): subcutaneous semaglutide 2.4 mg weekly reduces 3-point MACE by 20% in overweight/obese patients (BMI ≥27 kg/m²) with established ASCVD without diabetes mellitus (Class IIa, Level B).',
    difficulty: 'Foundation',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '59-year-old man with prior myocardial infarction, BMI 32 kg/m², and normal HbA1c (5.6%).',
    medicalHistory: 'Prior inferior STEMI 2 years ago; taking aspirin, atorvastatin 80 mg, ezetimibe 10 mg, ramipril, bisoprolol; LDL-C 1.1 mmol/L, BP 122/74 mmHg, HbA1c 5.6% (non-diabetic).',
    clinicalExamination: 'BP 122/74 mmHg, HR 62 bpm, BMI 32 kg/m², waist circumference 108 cm.',
    clinicalVignette:
      'A 59-year-old man with a history of inferior myocardial infarction 2 years ago presents for secondary prevention review. His LDL-C is 1.1 mmol/L on atorvastatin 80 mg plus ezetimibe, BP is 122/74 mmHg, and HbA1c is 5.6% (no diabetes mellitus). Despite structured diet and exercise, his BMI remains 32 kg/m². Under the 2024 ESC Chronic Coronary Syndromes Guidelines (incorporating the SELECT trial and 2025 ESC Corrigendum), which pharmacologic addition has proven 3-point MACE reduction in this non-diabetic patient?',
    investigations: [
      { label: 'Metabolic & Lipid Profile', value: 'BMI 32 kg/m², HbA1c 5.6% (non-diabetic), LDL-C 1.1 mmol/L, BP 122/74 mmHg', abnormal: true },
    ],
    options: [
      'Subcutaneous semaglutide (titrated to 2.4 mg weekly) — shown in the SELECT trial to reduce 3-point MACE (CV death, non-fatal MI, or non-fatal stroke) by 20% in overweight/obese (BMI ≥27 kg/m²) patients with established ASCVD without diabetes (Class IIa, Level B in 2024 ESC CCS)',
      'Oral phentermine-topiramate because sympathomimetic weight loss reduces recurrent MI',
      'Oral metformin 2,000 mg daily because metformin is Class I for MACE reduction in non-diabetic obesity',
      'Oral pioglitazone 45 mg daily because thiazolidinediones induce weight loss and reduce HF',
      'Withhold GLP-1 receptor agonists completely because cardiovascular benefit occurs exclusively when HbA1c exceeds 7.0%',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the landmark SELECT randomised trial (17,604 patients aged ≥45 years with established ASCVD, BMI ≥27 kg/m², and no history of diabetes; NEJM 2023;389:2221-2232), once-weekly subcutaneous semaglutide 2.4 mg reduced 3-point MACE (CV death, non-fatal MI, or non-fatal stroke) by 20% (HR 0.80, 95% CI 0.72-0.90, P<0.001; 6.5% vs 8.0%) alongside ~9.4% mean weight loss and lower hs-CRP. Early separation of Kaplan-Meier event curves before maximal weight loss has led to the hypothesis that weight-independent anti-inflammatory or direct vascular effects may also contribute, although SELECT was not designed to prove this mechanism. Accordingly, the 2024 ESC CCS Guidelines (Recommendation Table 19, updated by the 2025 ESC Corrigendum, Eur Heart J 2025;46(16):1565) provide a Class IIa, Level B recommendation for semaglutide in overweight or obese (BMI ≥27 kg/m²) CCS patients without diabetes to reduce CV mortality, MI, or stroke.',
    incorrectOptionExplanations: {
      '1': 'Sympathomimetic appetite suppressants raise heart rate and BP and lack CV outcome benefit in ASCVD.',
      '2': 'Metformin has no proven MACE reduction in non-diabetic ASCVD patients.',
      '3': 'Pioglitazone causes weight gain and fluid retention (contraindicated in HF).',
      '4': 'SELECT specifically proved 20% MACE reduction in patients WITHOUT diabetes mellitus (HbA1c <6.5%).',
    },
    pathophysiology:
      'GLP-1 receptor agonism reduces visceral adiposity, blood pressure, and systemic inflammatory markers (hs-CRP); whether direct weight-independent vascular or anti-inflammatory effects independently drive part of the cardiovascular event reduction in SELECT remains a plausible hypothesis under investigation.',
    clinicalReasoning:
      'Prior MI (ASCVD) + BMI 32 (≥27 kg/m²) + Non-diabetic (HbA1c 5.6%) -> Semaglutide 2.4 mg weekly (SELECT trial, HR 0.80 for 3-point MACE; 2024 ESC CCS Class IIa, Level B with BMI ≥27 kg/m² threshold confirmed in 2025 ESC Corrigendum).',
    clinicalManagementImplications:
      'Titrate semaglutide slowly over 16 weeks to minimize gastrointestinal side effects and screen for personal/family history of medullary thyroid carcinoma or MEN2 (contraindications).',
    examinationPearl:
      'SELECT Trial (2024 ESC CCS Class IIa, Level B; 2025 Corrigendum BMI ≥27 kg/m²): Semaglutide 2.4 mg weekly in ASCVD + BMI ≥27 kg/m² without diabetes reduces 3-point MACE by 20% (HR 0.80); any weight-independent anti-inflammatory/vascular benefit remains a hypothesis.',
    commonExaminationTrap:
      'Assuming GLP-1 receptor agonists only reduce cardiovascular events in patients with type 2 diabetes, using an inconsistent BMI cutoff (>27 vs ≥27 kg/m²), or stating weight-independent mechanisms as proven rather than a hypothesis.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-cvd-prevention', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
    version: 2,
    workflowStatus: 'Specialist Review',
    dateOfEvidenceVerification: '2026-12-06',
    flaggedForAudit: true,
    reviewNotes: 'Audit revision v2 (pending specialist review): Standardised BMI cutoff to BMI >=27 kg/m2 across all text per 2025 ESC Corrigendum to the 2024 ESC CCS Guidelines (Eur Heart J 2025;46(16):1565, Table 3 and Recommendation Table 19); explicitly identified proposed weight-independent anti-inflammatory/vascular effects in SELECT (NEJM 2023;389:2221-2232, primary endpoint HR 0.80, 6.5% vs 8.0%) as a hypothesis.',
    additionalApprovalHistory: [
      {
        action: 'edited',
        fromStatus: 'Draft',
        toStatus: 'Specialist Review',
        timestampIso: '2026-12-06T09:18:00.000Z',
        notes: 'v2 audit correction routed to Specialist Review (excluded from guest practice pending specialist sign-off). Sources: SELECT Trial (NEJM 2023;389:2221-2232); 2024 ESC CCS Guidelines & 2025 Corrigendum (Eur Heart J 2025;46(16):1565, Rec Table 19).',
      },
    ],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0677',
    batchId: 'phase-7a-batch-14',
    title: 'Low-dose colchicine (0.5 mg daily) for secondary prevention in chronic coronary syndrome (LoDoCo2 / COLCOT)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Residual inflammatory risk in atherosclerosis',
    learningObjective: 'Apply the 2024 ESC CCS Guidelines Class IIa, Level A upgrade for low-dose colchicine (0.5 mg once daily) to reduce MI, stroke, and urgent revascularisation in atherosclerotic CCS (LoDoCo2), while strictly avoiding colchicine in severe renal impairment (eGFR <30 mL/min) or with strong CYP3A4/P-gp inhibitors (clarithromycin, cyclosporine).',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '67-year-old man with recurrent coronary events despite LDL-C 1.0 mmol/L, on cyclosporine after renal transplantation (eGFR 26 mL/min).',
    medicalHistory: 'Prior PCI ×2, renal transplant 8 years ago on cyclosporine + mycophenolate, chronic eGFR 26 mL/min/1.73m², hs-CRP 4.2 mg/L.',
    clinicalExamination: 'BP 126/76 mmHg, HR 64 bpm, stable CCS.',
    clinicalVignette:
      'A 67-year-old man with recurrent atherosclerotic CCS despite LDL-C 1.0 mmol/L has elevated residual inflammatory risk (hs-CRP 4.2 mg/L). He underwent a kidney transplant 8 years ago, takes cyclosporine and mycophenolate, and has a stable eGFR of 26 mL/min/1.73m². A colleague proposes adding low-dose colchicine 0.5 mg once daily based on LoDoCo2 and the 2024 ESC CCS Guidelines. What is the critical safety determination here?',
    investigations: [
      { label: 'Renal & Drug Profile', value: 'eGFR 26 mL/min/1.73m² (<30); concomitant cyclosporine (potent CYP3A4 + P-gp inhibitor)', abnormal: true },
      { label: 'Inflammation', value: 'hs-CRP 4.2 mg/L, LDL-C 1.0 mmol/L', abnormal: true },
    ],
    options: [
      'Start colchicine 0.5 mg twice daily to overcome reduced renal clearance',
      'Low-dose colchicine 0.5 mg daily is Class IIa, Level A in standard CCS (LoDoCo2), BUT it is STRICTLY CONTRAINDICATED in this patient due to BOTH severe renal impairment (eGFR <30 mL/min) AND concomitant strong CYP3A4/P-gp inhibition (cyclosporine), which risk fatal colchicine neuromyopathy and pancytopenia',
      'Start colchicine 0.5 mg daily and stop atorvastatin to prevent myopathy',
      'Switch cyclosporine to clarithromycin before initiating colchicine',
      'Administer intravenous canakinumab routinely as first-line outpatient CCS therapy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'While low-dose colchicine 0.5 mg once daily was upgraded to Class IIa, Level A in the 2024 ESC CCS Guidelines (and FDA-approved for secondary CV prevention based on LoDoCo2 [31% MACE drop] and COLCOT [23% MACE drop]), colchicine has a NARROW THERAPEUTIC INDEX and is cleared jointly via renal excretion and CYP3A4 / P-glycoprotein transport. Therefore, colchicine is STRICTLY CONTRAINDICATED in patients with severe CKD (eGFR <30 mL/min/1.73m² / CrCl <30) AND in patients taking strong CYP3A4 or P-gp inhibitors (cyclosporine, clarithromycin, ketoconazole, ritonavir, verapamil/diltiazem with CKD) due to life-threatening colchicine toxicity (pancytopenia, multiorgan failure, rhabdomyolysis/neuromyopathy)!',
    incorrectOptionExplanations: {
      '0': 'Doubling colchicine in severe CKD + cyclosporine is potentially lethal.',
      '2': 'Stopping statin therapy in recurrent ASCVD is harmful and does not remove fatal cyclosporine-colchicine bone marrow/neuromuscular toxicity.',
      '3': 'Clarithromycin is also a potent CYP3A4/P-gp inhibitor that causes fatal colchicine toxicity (and cannot replace transplant immunosuppression!).',
      '4': 'Canakinumab (CANTOS) was never licensed for atherosclerotic CVD due to fatal infection risk and cost.',
    },
    pathophysiology:
      'Cyclosporine blocks P-gp efflux and CYP3A4 metabolism while eGFR 26 impairs renal elimination, causing massive intracellular colchicine accumulation that arrests mitotic spindles in marrow and skeletal myocytes.',
    clinicalReasoning:
      'Colchicine 0.5 mg/d in CCS = Class IIa, Level A (LoDoCo2) — EXCEPT strictly contraindicated with eGFR <30 AND strong CYP3A4/P-gp inhibitors (cyclosporine, clarithromycin)!',
    clinicalManagementImplications:
      'In eligible CCS patients with eGFR ≥30–60 and no strong CYP3A4/P-gp interactions, low-dose colchicine 0.5 mg daily is safe, inexpensive, and effective alongside statin therapy.',
    examinationPearl:
      'Colchicine in CCS (2024 ESC Class IIa, LoDoCo2): Dose = 0.5 mg ONCE daily! Strict CONTRAINDICATIONS = Severe CKD (eGFR <30) OR Strong CYP3A4/P-gp inhibitors (Cyclosporine, Clarithromycin, Ritonavir, Ketoconazole) -> Fatal pancytopenia & neuromyopathy!',
    commonExaminationTrap:
      'Prescribing low-dose colchicine for CCS without checking eGFR (<30) or cyclosporine/clarithromycin interactions.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-lodoco2'],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0678',
    batchId: 'phase-7a-batch-14',
    title: 'ESC/EAS SCORE2-Diabetes and very high cardiovascular risk LDL-C target (<1.4 mmol/L) in type 2 diabetes',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Diabetes cardiovascular risk stratification (SCORE2-Diabetes)',
    learningObjective: 'Apply the 2023 ESC Diabetes & CVD Guidelines: classify patients with type 2 diabetes AND established ASCVD or severe target-organ damage (eGFR <45, or eGFR 45–59 + UACR 30–300, or UACR >300, or microvascular disease in ≥3 sites) as VERY HIGH RISK (LDL-C target <1.4 mmol/L and ≥50% reduction), and use SCORE2-Diabetes for those without ASCVD/TOD.',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old woman with type 2 diabetes, eGFR 42 mL/min/1.73m², and UACR 380 mg/g, without known coronary disease.',
    medicalHistory: 'T2DM for 9 years, diabetic retinopathy, eGFR 42 mL/min/1.73m², UACR 380 mg/g; no chest pain or prior MI/stroke; LDL-C 2.8 mmol/L.',
    clinicalExamination: 'BP 132/78 mmHg, HR 72 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 58-year-old woman with a 9-year history of type 2 diabetes and no history of myocardial infarction, stroke, or peripheral arterial disease attends for cardiovascular risk assessment. Labs show eGFR 42 mL/min/1.73m², urine albumin-to-creatinine ratio (UACR) 380 mg/g, HbA1c 7.4%, and LDL-C 2.8 mmol/L (108 mg/dL). Under the 2023 ESC Guidelines for Cardiovascular Disease in Patients with Diabetes, what is her cardiovascular risk category, LDL-C goal, and key cardio-renal pharmacotherapy?',
    investigations: [
      { label: 'Renal & Glycaemic Labs', value: 'eGFR 42 mL/min/1.73m² (<45), UACR 380 mg/g (>300), HbA1c 7.4%', abnormal: true },
      { label: 'Lipid Panel', value: 'LDL-C 2.8 mmol/L (108 mg/dL)', abnormal: true },
    ],
    options: [
      'Moderate cardiovascular risk; LDL-C target <2.6 mmol/L with lifestyle changes only',
      'High cardiovascular risk; LDL-C target <1.8 mmol/L and withhold SGLT2 inhibitors because eGFR is 42',
      'Very high cardiovascular risk solely if SCORE2-Diabetes exceeds 30%; no renal drug indicated',
      'Low cardiovascular risk because she has no prior myocardial infarction or stroke',
      'VERY HIGH cardiovascular risk due to SEVERE target-organ damage (eGFR <45 mL/min and UACR >300 mg/g) — mandating LDL-C target <1.4 mmol/L (<55 mg/dL) AND ≥50% reduction, plus Class I cardio-renal protection with maximally tolerated ACEi/ARB, an SGLT2 inhibitor, and finerenone (non-steroidal MRA)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Under the 2023 ESC Diabetes & CVD Guidelines, patients with T2DM are automatically classified as VERY HIGH CARDIOVASCULAR RISK (bypassing SCORE2-Diabetes!) if they have either established ASCVD OR SEVERE TARGET-ORGAN DAMAGE (TOD), defined as ANY ONE of: (1) eGFR <45 mL/min/1.73m² irrespective of albuminuria, (2) eGFR 45–59 + UACR 30–300 mg/g, (3) UACR >300 mg/g irrespective of eGFR, OR (4) microvascular disease in ≥3 sites (e.g., microalbuminuria + retinopathy + neuropathy). This woman meets TWO severe TOD criteria (eGFR 42 and UACR 380)! Therefore her LDL-C target is <1.4 mmol/L (<55 mg/dL) AND ≥50% reduction (Class I), AND she has Class I, Level A indications for maximally tolerated ACEi/ARB + SGLT2 inhibitor (safe down to eGFR ≥20!) + FINERENONE (FIDELIO-DKD / FIGARO-DKD — Class I, Level A in T2DM + CKD with albuminuria to reduce CV events and kidney failure)!',
    incorrectOptionExplanations: {
      '0': 'Severe diabetic kidney disease (eGFR 42, UACR 380) automatically confers VERY HIGH (not moderate) CV risk.',
      '1': 'SGLT2 inhibitors (empagliflozin/dapagliflozin) are Class I, Level A down to eGFR ≥20 mL/min/1.73m² to prevent kidney failure and CV death/HF!',
      '2': 'SCORE2-Diabetes is used ONLY in T2DM patients WITHOUT ASCVD or severe TOD (where ≥20% = very high, 10–<20% = high, 5–<10% = moderate, <5% = low).',
      '3': 'Severe target-organ damage places T2DM patients directly in the very high risk tier even without prior MI or stroke.',
    },
    pathophysiology:
      'Diabetic glomerular hyperfiltration, podocyte injury, and endothelial glycocalyx loss accelerate both renal fibrosis and diffuse coronary/microvascular atherosclerosis; SGLT2i lowers intraglomerular pressure while finerenone blocks MR-mediated inflammation and fibrosis.',
    clinicalReasoning:
      'T2DM + eGFR 42 (<45) + UACR 380 (>300) = Severe Target-Organ Damage -> Automatic VERY HIGH RISK -> LDL-C <1.4 mmol/L (≥50% drop) + ACEi/ARB + SGLT2i + Finerenone (all Class I, Level A)!',
    clinicalManagementImplications:
      'Monitor serum potassium when initiating finerenone (start if K+ ≤4.8–5.0 mmol/L and eGFR ≥25 mL/min/1.73m²); concomitant SGLT2i actually lowers hyperkalaemia risk!',
    examinationPearl:
      '2023 ESC T2DM Severe Target-Organ Damage (= Automatic VERY HIGH RISK, LDL <1.4!): eGFR <45 | OR eGFR 45–59 + UACR 30–300 | OR UACR >300 | OR Microvascular disease in ≥3 sites! Cardio-Renal Triad (ALL Class I, Level A): ACEi/ARB + SGLT2i + Finerenone!',
    commonExaminationTrap:
      'Withholding SGLT2 inhibitors at eGFR 42 mL/min or missing finerenone and the <1.4 mmol/L LDL-C target in T2DM with severe target-organ damage.',
    guidelineIds: [
      { id: 'esc-2023-diabetes-cvd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0679',
    batchId: 'phase-7a-batch-14',
    title: 'ESC 2024 Hypertension Guidelines: new "Elevated BP" category (120–139/70–89) and unified 120–129 mmHg treatment target',
    category: 'Hypertension',
    subcategory: 'Hypertension classification and systolic BP targets (2024 ESC update)',
    learningObjective: 'Apply the 2024 ESC Hypertension Guidelines classification (Non-elevated <120/70, Elevated BP 120–139/70–89, Hypertension ≥140/90) and unified on-treatment systolic BP target of 120–129 mmHg (if tolerated, ALARA if not) for most treated adults.',
    difficulty: 'Foundation',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '64-year-old man with established coronary artery disease and confirmed office BP 134/82 mmHg (home BP 133/80 mmHg) on no antihypertensives.',
    medicalHistory: 'Prior LAD PCI 3 years ago, taking aspirin and rosuvastatin; lifestyle changes optimised for 4 months; office BP persistently 134/82 mmHg.',
    clinicalExamination: 'BP 134/82 mmHg (no orthostatic hypotension), HR 68 bpm, robust functional status (non-frail).',
    clinicalVignette:
      'A 64-year-old robust man with prior LAD stenting has a persistent office blood pressure of 134/82 mmHg (confirmed on home BP monitoring at 133/80 mmHg) despite 4 months of sodium restriction and regular exercise. He has no orthostatic hypotension. Under the 2024 ESC Guidelines for the Management of Elevated Blood Pressure and Hypertension, how is his blood pressure categorized, should antihypertensive drugs be initiated, and what is his target systolic BP?',
    investigations: [
      { label: 'Blood Pressure', value: 'Office 134/82 mmHg, Home 133/80 mmHg; established ASCVD (prior LAD PCI)', abnormal: true },
    ],
    options: [
      'Classified as "Elevated BP" (120–139/70–89 mmHg); because he has established CVD and BP ≥130/80 mmHg despite 3 months of lifestyle measures, initiate BP-lowering medication (Class I) targeting an on-treatment systolic BP of 120–129 mmHg (Class I, if tolerated)',
      'Classified as completely normal BP; withhold antihypertensives until BP reaches ≥140/90 mmHg regardless of prior MI/PCI',
      'Classified as Stage 2 Hypertension; target an on-treatment systolic BP of 135–145 mmHg to avoid the J-curve',
      'Initiate medication targeting systolic BP <110 mmHg regardless of dizziness or orthostasis',
      'Antihypertensive drugs are Class III in "Elevated BP" even with established ASCVD or diabetes',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The 2024 ESC Hypertension Guidelines introduced TWO major paradigm shifts: (1) A streamlined 3-tier classification: Non-elevated BP (<120/70 mmHg), ELEVATED BP (120–139/70–89 mmHg), and HYPERTENSION (≥140/90 mmHg). While all Hypertension (≥140/90) receives immediate drug + lifestyle therapy, patients in the ELEVATED BP range who have SUFFICIENTLY HIGH CVD RISK (established CVD, moderate-to-severe CKD, HMOD, diabetes, FH, or SCORE2 ≥10%) AND persistent BP ≥130/80 mmHg after 3 months of lifestyle measures receive a CLASS I recommendation for BP-lowering medication! (2) A unified on-treatment systolic BP target of 120–129 mmHg (Class I, Level A) for most treated adults if well tolerated (following ALARA — "as low as reasonably achievable" — in frail/older ≥85 y/orthostatic patients). This aligns closely with the 2025 AHA/ACC HTN goal of <130/80 (encouraging <120 mmHg in higher-risk adults)!',
    incorrectOptionExplanations: {
      '1': 'Waiting for ≥140/90 in a patient with established coronary artery disease and confirmed BP 134/82 misses a Class I secondary prevention indication in both 2024 ESC and 2025 AHA/ACC guidelines.',
      '2': '134/82 is Elevated BP under 2024 ESC (Stage 1 HTN under AHA/ACC), and targeting 135–145 mmHg is outdated — SPRINT, STEP, ESPRIT, and BPROAD all proved superior MACE reduction targeting 120–129 mmHg.',
      '3': 'Targeting <110 mmHg increases syncope, AKI, and falls; ESC explicitly recommends 120–129 mmHg (and ALARA if intolerance/orthostasis occurs).',
      '4': 'Elevated BP ≥130/80 with established CVD, diabetes, CKD, or high SCORE2 (≥10%) is a Class I indication for pharmacotherapy.',
    },
    pathophysiology:
      'Cardiovascular risk rises log-linearly starting from systolic BP 115 mmHg; lowering SBP into the 120–129 mmHg range maximizes stroke, heart failure, and coronary event reduction in high-risk adults.',
    clinicalReasoning:
      'BP 134/82 + Prior PCI (high risk) -> 2024 ESC "Elevated BP" (≥130/80 + high CVD risk) -> Start BP drug (Class I) -> Target SBP 120–129 mmHg (Class I, ALARA if not tolerated)!',
    clinicalManagementImplications:
      'Notice the subtle contrast with AHA/ACC: AHA/ACC labels 130–139/80–89 as "Stage 1 Hypertension" whereas ESC 2024 keeps the diagnostic hypertension cutoff at ≥140/90 while creating the "Elevated BP" (120–139/70–89) category that triggers Class I drug treatment at ≥130/80 in high-risk patients — converging on the SAME practical treatment threshold!',
    examinationPearl:
      '2024 ESC HTN Big Updates: 3 categories = Non-elevated (<120/70), Elevated BP (120–139/70–89), Hypertension (≥140/90)! Treat Elevated BP ≥130/80 if HIGH CVD risk (ASCVD/DM/CKD/HMOD/SCORE2 ≥10%)! Unified SBP Target = 120–129 mmHg (Class I) or ALARA if frail/≥85 y/orthostatic!',
    commonExaminationTrap:
      'Withholding antihypertensive therapy at BP 134/82 mmHg in a patient with established CAD because BP is below 140/90.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0680',
    batchId: 'phase-7a-batch-14',
    title: 'Hypertensive emergency with acute aortic dissection vs acute ischaemic stroke: distinct BP lowering targets',
    category: 'Hypertension',
    subcategory: 'Hypertensive emergencies and organ-specific BP targets',
    learningObjective: 'Distinguish immediate organ-specific BP targets in hypertensive emergencies: acute aortic dissection requires immediate rapid reduction of SBP <120 mmHg AND HR <60 bpm within 20 minutes (IV beta-blocker FIRST — esmolol/labetalol — BEFORE any vasodilator!), whereas acute ischaemic stroke avoids aggressive lowering unless ≥220/120 mmHg (or ≥185/110 if thrombolysis).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old man presenting with sudden tearing interscapular pain, BP 208/112 mmHg, HR 104 bpm, and Type B aortic dissection on CT.',
    medicalHistory: 'Longstanding uncontrolled hypertension; CT aortography confirms uncomplicated acute Stanford Type B aortic dissection starting distal to the left subclavian artery.',
    clinicalExamination: 'BP 208/112 mmHg (symmetric), HR 104 bpm, intact distal pulses, no neurological deficit, normal urine output.',
    clinicalVignette:
      'A 62-year-old man with uncontrolled hypertension presents with sudden tearing interscapular pain. Emergency CT aortography confirms an acute uncomplicated Stanford Type B aortic dissection distal to the left subclavian artery. His blood pressure is 208/112 mmHg and heart rate is 104 bpm. What is the correct immediate sequence and haemodynamic target for intravenous anti-impulse therapy?',
    investigations: [
      { label: 'CT Aortography', value: 'Acute uncomplicated Stanford Type B aortic dissection (no malperfusion, no rupture)', abnormal: true },
      { label: 'Vitals', value: 'BP 208/112 mmHg, HR 104 bpm', abnormal: true },
    ],
    options: [
      'Lower SBP gradually by no more than 15% over the first 24 hours to prevent spinal cord ischaemia',
      'Administer intravenous nicardipine or nitroprusside FIRST to rapidly drop BP to <120 mmHg, adding a beta-blocker later if tachycardia persists',
      'Administer an intravenous beta-blocker FIRST (esmolol or labetalol) to immediately reduce ventricular ejection velocity (dP/dt) and heart rate to <60 bpm, followed by an IV vasodilator (nicardipine or clevidipine) ONLY if needed to achieve SBP <120 mmHg within 20 minutes, alongside IV opiate analgesia',
      'Administer sublingual nifedipine 20 mg and oral clonidine',
      'Perform immediate open surgical replacement of the descending thoracic aorta',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Acute aortic dissection is the ONE hypertensive emergency demanding IMMEDIATE, ULTRA-RAPID blood pressure AND heart rate lowering (within 20 minutes) to SBP <120 mmHg (100–120 mmHg) AND HR <60 bpm! Critically, an INTRAVENOUS BETA-BLOCKER (esmolol [ultra-short half-life] or labetalol; or IV non-DHP CCB if severe bronchospasm) MUST BE GIVEN FIRST — BEFORE ANY VASODILATOR (nicardipine, clevidipine, nitroprusside)! Giving a vasodilator first triggers baroreceptor-mediated reflex tachycardia and surge in LV contractility (dP/dt), dramatically increasing aortic wall shear stress and propagating the dissection tear or causing fatal rupture! Intravenous opiate analgesia (morphine/fentanyl) is given concurrently to blunt pain-driven sympathetic surge.',
    incorrectOptionExplanations: {
      '0': 'Slow 15–25% BP reduction over 24 hours applies to malignant hypertension or hypertensive encephalopathy, NOT acute aortic dissection where immediate SBP <120 & HR <60 is life-saving.',
      '1': 'Giving nicardipine or nitroprusside BEFORE beta-blockade triggers reflex tachycardia and increases dP/dt shear force, propagating the dissection (classic exam error!).',
      '3': 'Sublingual nifedipine causes unpredictable hypotension and severe reflex tachycardia and is contraindicated in all hypertensive emergencies.',
      '4': 'Uncomplicated acute Type B aortic dissection is treated initially with optimal anti-impulse medical therapy (and TEVAR if complicated by malperfusion, rupture, refractory pain/HTN, or high-risk features), NOT open surgical replacement.',
    },
    pathophysiology:
      'Aortic tear propagation is driven by pulsatile shear force (dP/dtmax) as much as absolute systolic pressure; beta-1 blockade reduces both heart rate and peak LV ejection velocity before afterload is vasodilated.',
    clinicalReasoning:
      'Acute Type B Aortic Dissection + BP 208/112 + HR 104 -> IV Beta-Blocker FIRST (esmolol/labetalol) -> HR <60 bpm -> Then IV Nicardipine/Clevidipine if needed -> SBP <120 mmHg within 20 min + IV opiates!',
    clinicalManagementImplications:
      'Always measure blood pressure in BOTH arms in aortic dissection and titrate therapy to the HIGHER arm reading (the lower reading may reflect false-lumen subclavian compression!).',
    examinationPearl:
      'Acute Aortic Dissection Anti-Impulse Rule: BETA-BLOCKER FIRST (esmolol/labetalol -> HR <60 bpm) -> VASODILATOR SECOND (nicardipine/clevidipine -> SBP <120 mmHg within 20 min)! NEVER give a pure vasodilator before beta-blockade (reflex ↑dP/dt rips the aorta further)!',
    commonExaminationTrap:
      'Starting IV nicardipine or sodium nitroprusside before establishing beta-blockade in acute aortic dissection.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0681',
    batchId: 'phase-7a-batch-14',
    title: 'Chronic thromboembolic pulmonary hypertension (CTEPH): V/Q scan screening, lifelong anticoagulation, and PEA vs riociguat/BPA',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 4 pulmonary hypertension (CTEPH)',
    learningObjective: 'Diagnose CTEPH using ventilation/perfusion (V/Q) scintigraphy as the Class I highest-sensitivity screening test (never excluding CTEPH by normal CTPA alone!), mandate lifelong anticoagulation, and refer ALL patients to an expert CTEPH multidisciplinary team to assess operability for curative pulmonary endarterectomy (PEA), with BPA and riociguat for inoperable or persistent/recurrent PH.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '56-year-old man with persistent dyspnoea and pulmonary hypertension 9 months after an acute pulmonary embolism.',
    medicalHistory: 'Unprovoked PE 9 months ago treated with apixaban; RHC shows mPAP 46 mmHg, PAWP 10 mmHg, PVR 7.8 WU; V/Q scan shows multiple bilateral unmatched segmental perfusion defects; pulmonary angiography shows proximal main/lobar organised thromboembolic webs.',
    clinicalExamination: 'BP 120/74 mmHg, HR 82 bpm, loud P2, mild pedal oedema, clear lungs.',
    clinicalVignette:
      'A 56-year-old man remains severely dyspnoeic (WHO FC III) 9 months after an acute pulmonary embolism despite uninterrupted anticoagulation. Ventilation/perfusion (V/Q) scintigraphy reveals multiple bilateral mismatched segmental perfusion defects, right heart catheterisation confirms pre-capillary PH (mPAP 46 mmHg, PAWP 10 mmHg, PVR 7.8 WU), and invasive pulmonary angiography confirms proximal main and lobar organised thromboembolic webs. Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines, what is the FIRST-LINE definitive treatment of choice?',
    investigations: [
      { label: 'V/Q & Pulmonary Angio', value: 'Multiple bilateral mismatched segmental perfusion defects; proximal lobar/main PA organised webs', abnormal: true },
      { label: 'Right Heart Cath', value: 'mPAP 46 mmHg, PAWP 10 mmHg, PVR 7.8 WU', abnormal: true },
    ],
    options: [
      'Surgical pulmonary endarterectomy (PEA) at an expert CTEPH centre (Class I — potentially CURATIVE!) plus lifelong therapeutic anticoagulation (Class I)',
      'Start upfront macitentan plus sildenafil and avoid surgery because medical therapy cures proximal CTEPH',
      'Administer intravenous alteplase 100 mg to dissolve the 9-month-old organised fibrotic webs',
      'Perform balloon pulmonary angioplasty (BPA) as first-line therapy over surgical PEA for proximal main PA lesions',
      'Stop anticoagulation after 12 months once pulmonary pressures fall',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Group 4 CTEPH is the ONLY potentially CURABLE form of pulmonary hypertension! Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines: (1) V/Q scintigraphy is the Class I screening test of choice (sensitivity 96–97%, far superior to routine CTPA which misses distal webs!), (2) LIFELONG therapeutic anticoagulation is Class I mandatory for ALL CTEPH patients (note: VKA is strictly mandatory over DOACs if antiphospholipid syndrome is present!), and (3) SURGICAL PULMONARY ENDARTERECTOMY (PEA) at an expert multidisciplinary CTEPH centre is the Class I, Level B treatment of choice for operable proximal disease—often normalizing mPAP and achieving >90% 5-year survival! Riociguat (Class I, CHEST-1) and balloon pulmonary angioplasty (BPA, Class I for distal/subsegmental lesions) are indicated for technically INOPERABLE CTEPH or persistent/recurrent PH after PEA.',
    incorrectOptionExplanations: {
      '1': 'Medical vasodilators do not remove proximal organised fibrotic thromboemboli; delaying surgical PEA in operable proximal CTEPH worsens microvascular remodelling and mortality.',
      '2': 'Organised fibrotic scar webs at 9 months cannot be lysed by fibrinolytics like alteplase.',
      '3': 'BPA is reserved for technically INOPERABLE distal segmental/subsegmental CTEPH or residual PH post-PEA — proximal main/lobar disease is treated surgically with PEA.',
      '4': 'Anticoagulation in CTEPH is strictly LIFELONG (Class I) even after curative surgical PEA.',
    },
    pathophysiology:
      'Incomplete resolution of pulmonary emboli leads to fibrous intravascular webs and bands causing fixed proximal obstruction plus secondary small-vessel vasculopathy in unobstructed vascular beds.',
    clinicalReasoning:
      'Post-PE pre-capillary PH + mismatched V/Q defects + proximal lobar webs = Operable CTEPH -> Lifelong anticoagulation (screen for APS -> VKA!) + Surgical Pulmonary Endarterectomy (PEA, Class I curative)!',
    clinicalManagementImplications:
      'Always screen every CTEPH patient for antiphospholipid syndrome (APS) because triple-positive or definite APS mandates warfarin (VKA) rather than DOACs (TRAPS trial).',
    examinationPearl:
      'CTEPH 4 Exam Rules (2022 ESC/ERS): (1) Screen with V/Q SCAN (normal V/Q rules out CTEPH; CTPA misses distal webs!). (2) LIFELONG anticoagulation for ALL (VKA if APS!). (3) Operable proximal disease -> Surgical PEA (Class I, CURATIVE!). (4) Inoperable / persistent post-PEA -> Riociguat (CHEST-1) + Balloon Pulmonary Angioplasty (BPA)!',
    commonExaminationTrap:
      'Using riociguat or balloon pulmonary angioplasty instead of surgical pulmonary endarterectomy for operable proximal CTEPH, or ruling out CTEPH with a negative CTPA without a V/Q scan.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['haemodynamics', 'ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0682',
    batchId: 'phase-7a-batch-14',
    title: 'Coarctation of the aorta in adults: haemodynamic intervention criteria, bicuspid valve association, and berry aneurysm screening',
    category: 'Adult congenital heart disease',
    subcategory: 'Coarctation of the aorta (CoA)',
    learningObjective: 'Apply the 2020 ESC ACHD intervention criteria for adult aortic coarctation (hypertensive patients with ≥20 mmHg invasive peak-to-peak gradient OR ≥50% aortic narrowing relative to diaphragm on CMR/CT), prefer covered stenting as first-line when anatomically feasible, and recognize key associations (bicuspid aortic valve ~50–70%, Turner syndrome, intracranial berry aneurysms).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '33-year-old man with severe upper-extremity hypertension, radio-femoral delay, and native juxtaductal aortic coarctation.',
    medicalHistory: 'Refractory hypertension on 3 drugs; right arm BP 174/96 mmHg, leg BP 136/80 mmHg; bicuspid aortic valve without stenosis; CT shows discrete 65% juxtaductal coarctation.',
    clinicalExamination: 'Right arm BP 174/96 mmHg, leg BP 136/80 mmHg, prominent radio-femoral delay, continuous interscapular murmur.',
    clinicalVignette:
      'A 33-year-old man with difficult-to-control hypertension (right arm BP 174/96 mmHg, leg BP 136/80 mmHg) and radio-femoral delay undergoes cardiac MRI and CT aortography, confirming a discrete native juxtaductal coarctation with 65% luminal narrowing relative to the descending aorta at the diaphragm (invasive peak-to-peak gradient 34 mmHg) and extensive intercostal collaterals. He also has a non-stenotic bicuspid aortic valve (ascending aorta 37 mm). Under the 2020 ESC ACHD guidelines, what is the preferred definitive intervention and long-term follow-up requirement?',
    investigations: [
      { label: 'BP & Catheter Gradient', value: 'Arm-leg SBP gradient 38 mmHg; invasive peak-to-peak coarctation gradient 34 mmHg (≥20 mmHg)', abnormal: true },
      { label: 'CT Aortography', value: 'Discrete 65% juxtaductal coarctation (>50% narrowing vs diaphragmatic aorta); bicuspid aortic valve', abnormal: true },
    ],
    options: [
      'Manage solely with escalating antihypertensive drugs because adult coarctation intervention does not reduce stroke or mortality',
      'Perform simple balloon angioplasty alone without stenting as first-line therapy in native adult coarctation',
      'Perform transcatheter COVERED STENT implantation (Class I — preferred over surgery/balloon alone in suitable native/re-coarctation anatomy in adults) AND maintain LIFELONG follow-up for persistent/exercise hypertension, re-coarctation, stent aneurysm, bicuspid aortopathy, and intracranial berry aneurysms if symptomatic/screened',
      'Perform immediate surgical ascending aortic replacement for the 37 mm ascending aorta',
      'Prescribe high-dose sildenafil to dilate the aortic isthmus',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under the 2020 ESC ACHD Guidelines, repair of native or recurrent coarctation of the aorta is Class I indicated in hypertensive patients with an increased noninvasive arm-leg gradient confirmed by invasive peak-to-peak gradient ≥20 mmHg (or Class IIa if ≥50% aortic narrowing relative to the diaphragmatic aorta on CMR/CT even with lower gradient due to abundant collaterals!). In adults with anatomically suitable discrete juxtaductal coarctation, TRANSCATHETER STENTING (specifically COVERED STENTS to prevent catastrophic aortic wall rupture/pseudoaneurysm!) is the Class I first-line intervention of choice (preferred over plain balloon angioplasty [high aneurysm/re-coarctation rate] and open thoracotomy!). Lifelong specialized ACHD surveillance is mandatory because hypertension frequently persists despite anatomical cure, alongside risks of BAV progression/aortopathy, premature CAD, re-coarctation/pseudoaneurysm, and intracranial aneurysms (~10%).',
    incorrectOptionExplanations: {
      '0': 'Untreated significant adult coarctation carries severe risks of premature stroke, aortic dissection, heart failure, and early mortality (mean survival ~35–40 years historically).',
      '1': 'Balloon angioplasty WITHOUT stenting carries high rates of elastic recoil, re-coarctation, and late aortic aneurysm/rupture in adults.',
      '3': 'A 37 mm ascending aorta in a non-stenotic BAV is well below surgical replacement thresholds (50–55 mm).',
      '4': 'PDE5 inhibitors have zero effect on structural fibrous/muscular aortic coarctation.',
    },
    pathophysiology:
      'Fixed isthmic obstruction causes upper-body hypertension, LV pressure overload, renal hypoperfusion (RAAS activation), and impaired arterial baroreceptor/vascular compliance that often sustains hypertension even after repair.',
    clinicalReasoning:
      'Adult discrete native CoA + HTN + 34 mmHg peak-to-peak gradient (≥20) & 65% narrowing -> Transcatheter COVERED STENT (Class I) + lifelong ACHD follow-up (HTN, BAV/aortopathy, aneurysm)!',
    clinicalManagementImplications:
      'Note that abundant intercostal collaterals can artificially BLUNT the trans-coarctation pressure gradient to <20 mmHg even when narrowing is >50–70% — hence the Class IIa anatomical ≥50% narrowing criterion!',
    examinationPearl:
      'Adult Coarctation Rules (2020 ESC ACHD): Intervene if HTN + invasive peak-to-peak gradient ≥20 mmHg (Class I) OR ≥50% narrowing vs diaphragm (Class IIa even if collaterals blunt gradient)! First-line in adults = Transcatheter COVERED STENT! Associations = Bicuspid AV (~60%), Turner syndrome (45,X), Berry aneurysms (~10%)!',
    commonExaminationTrap:
      'Choosing plain balloon angioplasty without a covered stent in native adult coarctation, or stopping follow-up after successful stenting.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0683',
    batchId: 'phase-7a-batch-14',
    title: 'Fontan circulation late complications: protein-losing enteropathy (PLE), Fontan-associated liver disease (FALD), and anticoagulation',
    category: 'Adult congenital heart disease',
    subcategory: 'Single ventricle and Fontan circulation',
    learningObjective: 'Recognize the unique non-pulsatile passive pulmonary blood flow physiology of the Fontan circulation (dependent on low PVR, low atrial pressure, and sinus rhythm) and its classic late complications: protein-losing enteropathy (diagnosed by elevated faecal alpha-1-antitrypsin), plastic bronchitis, Fontan-associated liver disease (cirrhosis/HCC), and atrial tachyarrhythmias requiring urgent rhythm restoration + anticoagulation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '25-year-old man with tricuspid atresia palliated with an extracardiac Fontan presenting with chronic diarrhoea, ascites, and hypoalbuminaemia.',
    medicalHistory: 'Extracardiac Fontan completed at age 4; 3 months of watery diarrhoea, bilateral leg oedema, ascites, and recurrent pleural effusions; serum albumin 19 g/L, IgG low, lymphopenia, normal urinary protein.',
    clinicalExamination: 'BP 108/68 mmHg, HR 74 bpm, marked peripheral oedema, moderate ascites, SpO2 94%.',
    clinicalVignette:
      'A 25-year-old man with tricuspid atresia palliated with an extracardiac Fontan presents with 3 months of progressive peripheral oedema, ascites, chronic diarrhoea, and recurrent pleural effusions. Labs reveal serum albumin 19 g/L, total protein 42 g/L, profound lymphopenia, hypogammaglobulinaemia, normal urinalysis (no proteinuria), and a markedly elevated spot stool alpha-1-antitrypsin level. What is the diagnosis and essential initial haemodynamic evaluation?',
    investigations: [
      { label: 'Blood & Urine Labs', value: 'Serum albumin 19 g/L, IgG markedly low, lymphopenia; urine protein negative', abnormal: true },
      { label: 'Stool Assay', value: 'Markedly elevated faecal alpha-1-antitrypsin', abnormal: true },
    ],
    options: [
      'Nephrotic syndrome secondary to cyanotic glomerulopathy',
      'Viral gastroenteritis requiring 5 days of oral ciprofloxacin only',
      'Constrictive pericarditis curable by radical pericardiectomy',
      'Protein-losing enteropathy (PLE) secondary to chronic elevated Fontan systemic venous pressure and intestinal lymphatic congestion — requiring urgent comprehensive catheterisation to identify and relieve ANY reversible Fontan pathway obstruction, arrhythmia, AV valve regurgitation, or elevated PVR alongside enteric budesonide/high-protein MCT diet/pulmonary vasodilators',
      'Primary coeliac disease unrelated to his Fontan circulation',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In a Fontan circulation, there is NO subpulmonary ventricle: systemic venous blood flows passively through the lungs driven solely by elevated central venous pressure (typically 12–16 mmHg) minus systemic atrial pressure. Chronic systemic venous hypertension congests mesenteric lymphatics and causes intestinal mucosal leak of serum proteins, lymphocytes, and immunoglobulins into the gut lumen — PROTEIN-LOSING ENTEROPATHY (PLE, occurring in 5–10% of Fontan patients), confirmed by hypoalbuminaemia + lymphopenia + hypogammaglobulinaemia + elevated STOOL ALPHA-1-ANTITRYPSIN (with NO proteinuria)! Because PLE signals failing Fontan haemodynamics (high mortality if untreated), the mandatory first step is full haemodynamic catheterisation to rule out and treat ANY correctable anatomical/haemodynamic driver (pathway stenosis, pulmonary artery narrowing, collateral vessels, AV valve regurgitation, loss of sinus rhythm, or elevated PVR), combined with high-protein/medium-chain triglyceride (MCT) diet, enteric oral budesonide, diuretics/spironolactone, sildenafil/bosentan, and transplant evaluation if refractory.',
    incorrectOptionExplanations: {
      '0': 'Urinalysis shows NO proteinuria, excluding nephrotic syndrome; protein loss is enteric (elevated faecal alpha-1-antitrypsin).',
      '1': 'Three months of hypoalbuminaemia, lymphopenia, hypogammaglobulinaemia, and high stool alpha-1-antitrypsin in a Fontan patient is classic PLE, not self-limited viral gastroenteritis.',
      '2': 'Fontan venous hypertension is inherent to cavopulmonary physiology (or pathway obstruction), not constrictive pericarditis.',
      '4': 'Coeliac disease does not explain systemic venous lymphatic leak with lymphopenia and hypogammaglobulinaemia in a Fontan patient.',
    },
    pathophysiology:
      'Chronically elevated cavopulmonary venous pressure (>15–18 mmHg) raises thoracic duct and mesenteric lymphatic pressures, causing intestinal lymphangiectasia and enteric extravasation of albumin, immunoglobulins, and T-lymphocytes.',
    clinicalReasoning:
      'Fontan patient + oedema/ascites/diarrhoea + albumin 19 + lymphopenia + no proteinuria + high STOOL ALPHA-1-ANTITRYPSIN = Protein-Losing Enteropathy (PLE) -> Urgent cath for correctable Fontan obstruction + MCT/high-protein diet + budesonide + pulmonary vasodilators/transplant workup!',
    clinicalManagementImplications:
      'Also watch for two other classic Fontan board topics: (1) Plastic bronchitis (expectoration of branching rubbery bronchial casts!), and (2) Fontan-associated liver disease (FALD — universal hepatic fibrosis/cirrhosis requiring surveillance for hepatocellular carcinoma!). Moreover, ANY new atrial arrhythmia in a Fontan patient is a haemodynamic emergency requiring prompt cardioversion + anticoagulation!',
    examinationPearl:
      'Fontan Late Complication Triad: (1) Protein-Losing Enteropathy = Low albumin + lymphopenia + High STOOL alpha-1-antitrypsin -> Cath for Fontan obstruction + budesonide/MCT diet! (2) Plastic Bronchitis = Rubber bronchial casts! (3) FALD = Congestive cirrhosis/HCC surveillance! New AF/flutter in Fontan = Emergency cardioversion + Anticoagulation!',
    commonExaminationTrap:
      'Diagnosing nephrotic syndrome without checking urinalysis, or treating Fontan PLE symptomatically without catheterising to look for reversible Fontan pathway obstruction.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0684',
    batchId: 'phase-7a-batch-14',
    title: 'Post-cardiac injury syndrome (Dressler / post-pericardiotomy syndrome): colchicine prophylaxis and anti-inflammatory treatment',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Post-cardiac injury syndrome (PCIS)',
    learningObjective: 'Diagnose post-cardiac injury syndrome (PCIS — fever, pleuritic pain, pleural/pericardial effusions, and elevated CRP occurring 1–6 weeks after cardiac surgery, MI, or catheter ablation/CIED lead perforation) and treat with NSAID/aspirin + colchicine (avoiding NSAIDs except aspirin in recent MI!) while recognizing colchicine prophylaxis post-cardiac surgery (COPPS/COPPS-2).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '66-year-old man presenting 3 weeks after CABG with fever, pleuritic chest pain, left pleural effusion, and small pericardial effusion.',
    medicalHistory: 'Uncomplicated CABG 21 days ago; sternal wound completely clean and healed; blood cultures negative ×3; CRP 118 mg/L.',
    clinicalExamination: 'Temp 38.1°C, BP 124/76 mmHg, HR 88 bpm, pericardial friction rub, dullness at left lung base, clean non-tender sternotomy.',
    clinicalVignette:
      'A 66-year-old man presents 3 weeks after uncomplicated coronary artery bypass grafting (CABG) with low-grade fever (38.1°C), sharp pleuritic chest pain worse supine and better leaning forward, a pericardial rub, CRP of 118 mg/L, a moderate left pleural effusion, and a small circumferential pericardial effusion without tamponade. His sternotomy wound is completely clean and intact, and 3 sets of blood cultures are sterile. What is the diagnosis and optimal first-line medical therapy?',
    investigations: [
      { label: 'Inflammatory & Micro', value: 'CRP 118 mg/L, ESR 72 mm/h; 3/3 blood cultures negative; clean sternotomy', abnormal: true },
      { label: 'Imaging', value: 'Small circumferential pericardial effusion (no tamponade) + moderate left pleural effusion', abnormal: true },
    ],
    options: [
      'Acute graft occlusion; proceed immediately to emergency redo CABG',
      'Post-cardiac injury syndrome (post-pericardiotomy syndrome); initiate high-dose aspirin (or NSAID if post-CABG without recent transmural MI) PLUS weight-adjusted colchicine (0.5 mg once or twice daily) for 3 months, with proton pump inhibitor protection, after excluding infection',
      'Sternal osteomyelitis and mediastinitis; administer 6 weeks of IV vancomycin and meropenem',
      'Initiate therapeutic IV unfractionated heparin to dissolve pericardial fibrin',
      'Start high-dose oral prednisone 60 mg daily as first-line monotherapy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Post-cardiac injury syndrome (PCIS — encompassing post-pericardiotomy syndrome, Dressler post-MI syndrome, and post-ablation/device pericarditis) is an immune-mediated pleuropericarditis developing days to weeks (classically 1–6 weeks) after myocardial or pericardial injury. Diagnosis requires ≥2 of 5 criteria: (1) fever without alternative cause, (2) pleuritic/pericarditic chest pain, (3) pericardial or pleural rub, (4) pericardial effusion, and (5) pleural effusion with elevated CRP. After excluding infection/mediastinitis, first-line treatment under the 2025 ESC Myo-Pericardial Guidelines is ASPIRIN (especially preferred in patients with CAD/post-MI — avoiding non-aspirin NSAIDs like ibuprofen/indomethacin after acute MI because they impair infarct scar healing!) PLUS COLCHICINE (0.5 mg OD if <70 kg, 0.5 mg BID if ≥70 kg) for 3 months!',
    incorrectOptionExplanations: {
      '0': 'Fever, rub, CRP 118, and pleuropericardial effusions 3 weeks post-CABG represent immune-mediated PCIS, not acute bypass graft occlusion.',
      '2': 'The sternotomy is clean and non-tender and blood cultures are sterile, arguing strongly against mediastinitis.',
      '3': 'Full anticoagulation is contraindicated in acute/post-operative pericarditis without a separate mandatory indication because it precipitates haemorrhagic tamponade.',
      '4': 'Corticosteroids are second-line only (for NSAID/aspirin contraindications or failure) because first-line steroids increase recurrence rates.',
    },
    pathophysiology:
      'Surgical or ischaemic pericardial/myocardial injury exposes cryptic cardiac antigens to the immune system, forming immune complexes that trigger complement- and inflammasome-mediated pleuropericardial inflammation.',
    clinicalReasoning:
      '3 weeks post-CABG + fever + pleuritic pain + rub + pericardial/pleural effusion + CRP 118 + sterile cultures = Post-Cardiac Injury Syndrome -> Aspirin + Colchicine (3 months) + PPI!',
    clinicalManagementImplications:
      'Also remember that prophylactic perioperative colchicine for 1 month after cardiac surgery (COPPS / COPPS-2) carries a Class IIa recommendation in ESC guidelines to halve the incidence of post-pericardiotomy syndrome!',
    examinationPearl:
      'Post-Cardiac Injury Syndrome (PCIS / Dressler): 1–6 wk post-CABG/MI/ablation + Fever + Pleuritic pain + Rub + Pleural/Pericardial effusion + High CRP! Treat with ASPIRIN (avoid non-ASA NSAIDs after acute MI!) + COLCHICINE (3 mo)! Steroids = 2nd line ONLY! Never anticoagulate unnecessarily (haemopericardium)!',
    commonExaminationTrap:
      'Prescribing ibuprofen/indomethacin after a recent MI (impairs scar healing) or starting high-dose corticosteroids first-line for PCIS.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0685',
    batchId: 'phase-7a-batch-14',
    title: 'Cardiac tamponade physiology and pulsus paradoxus: when pulsus paradoxus is ABSENT despite severe tamponade',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Cardiac tamponade haemodynamics and bedside pitfalls',
    learningObjective: 'Understand cardiac tamponade haemodynamics (equalised elevated diastolic pressures, prominent x descent, ABSENT y descent, pulsus paradoxus >10 mmHg) and recognize classic clinical scenarios where pulsus paradoxus is ABSENT despite life-threatening tamponade (severe aortic regurgitation, large ASD, severe LVH/elevated LVEDP, regional post-op tamponade).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '58-year-old man with severe chronic aortic regurgitation and malignant pericardial effusion presenting in shock WITHOUT pulsus paradoxus.',
    medicalHistory: 'Metastatic lung adenocarcinoma, known chronic severe aortic regurgitation (LVEF 56%); presents with hypotension (BP 82/46 mmHg), JVP 18 cm, muffled heart sounds, large swinging pericardial effusion, and RA/RV diastolic collapse on echo.',
    clinicalExamination: 'BP 82/46 mmHg, HR 122 bpm, JVP 18 cm (x descent present, y descent blunted), inspiratory SBP drop is ONLY 4 mmHg (no pulsus paradoxus).',
    clinicalVignette:
      'A 58-year-old man with metastatic lung cancer and known severe chronic aortic regurgitation presents with hypotension (BP 82/46 mmHg), sinus tachycardia (122 bpm), JVP 18 cm with a blunted y descent, and a large circumferential pericardial effusion with right atrial systolic and right ventricular early diastolic collapse on echocardiography. However, careful cuff and arterial line assessment shows an inspiratory drop in systolic blood pressure of only 4 mmHg (absent pulsus paradoxus). Why is pulsus paradoxus absent despite severe cardiac tamponade?',
    investigations: [
      { label: 'Bedside Echo', value: 'Large circumferential effusion, swinging heart, RA systolic and RV diastolic collapse, plethoric IVC', abnormal: true },
      { label: 'Arterial Line', value: 'BP 82/46 mmHg, inspiratory SBP drop 4 mmHg (pulsus paradoxus absent); severe chronic AR present', abnormal: true },
    ],
    options: [
      'Absence of pulsus paradoxus definitively rules out cardiac tamponade, so pericardiocentesis is contraindicated',
      'Severe chronic aortic regurgitation fills the left ventricle directly from the aorta throughout diastole independent of pulmonary venous return, blunting inspiratory LV underfilling and masking pulsus paradoxus despite true life-threatening tamponade requiring urgent pericardiocentesis',
      'Severe aortic regurgitation reverses tamponade physiology into constrictive pericarditis',
      'Malignant pericardial effusions never cause pulsus paradoxus because tumour fluid has high viscosity',
      'Sinus tachycardia above 110 bpm eliminates respiratory blood pressure variation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Pulsus paradoxus (>10 mmHg inspiratory fall in SBP) occurs in tamponade because increased inspiratory RV venous return bows the interventricular septum leftward inside the tense pericardial sac, sharply cutting LV filling and stroke volume. However, pulsus paradoxus can be ABSENT in true life-threatening cardiac tamponade in FIVE classic board-exam situations: (1) SEVERE AORTIC REGURGITATION (retrograde diastolic aortic leak continues to fill the LV independently of inspiration, preventing LV underfilling!), (2) Large ATRIAL SEPTAL DEFECT (excess inspiratory RV venous return decompresses across the ASD into the LA, balancing LV/RV filling!), (3) Severe pre-existing LVH / markedly elevated LVEDP (stiff LV resists leftward septal shift), (4) Regional/loculated post-surgical tamponade (e.g., isolated LA/RA clot compression), and (5) Severe hypovolaemia ("low-pressure tamponade") or positive-pressure mechanical ventilation! Urgent echo-guided pericardiocentesis is STILL immediately required!',
    incorrectOptionExplanations: {
      '0': 'Absence of pulsus paradoxus NEVER excludes tamponade when Beck triad, shock, plethoric IVC, and RA/RV collapse are present — delaying pericardiocentesis is fatal.',
      '2': 'Aortic regurgitation masks pulsus paradoxus but does not convert liquid tamponade into constrictive pericarditis.',
      '3': 'Malignant effusions are among the most common causes of classic tamponade with marked pulsus paradoxus (unless masked by AR, ASD, or severe LVH).',
      '4': 'Tachycardia does not abolish pulsus paradoxus in uncomplicated cardiac tamponade.',
    },
    pathophysiology:
      'Retrograde diastolic regurgitation across the incompetent aortic valve sustains LV preload during inspiration regardless of septal shift or decreased pulmonary venous inflow, eliminating respiratory stroke volume variation.',
    clinicalReasoning:
      'Large effusion + shock + RA/RV collapse + blunted y descent = Definite Cardiac Tamponade! Absent pulsus paradoxus is explained by SEVERE AORTIC REGURGITATION (classic board exception alongside ASD, severe LVH, loculated tamponade, PPV) -> Urgent pericardiocentesis!',
    clinicalManagementImplications:
      'Conversely, remember causes of pulsus paradoxus WITHOUT tamponade: severe acute asthma/COPD (huge negative intrathoracic swings), massive PE, RV infarction, and severe hypovolaemic shock.',
    examinationPearl:
      '5 Classic Reasons Pulsus Paradoxus is ABSENT in True Tamponade: (1) Severe AORTIC REGURGITATION! (2) Large ASD! (3) Severe LVH / High LVEDP! (4) Loculated/Regional post-op tamponade! (5) Positive-Pressure Ventilation / Severe Hypovolaemia! Never withhold pericardiocentesis for missing pulsus paradoxus!',
    commonExaminationTrap:
      'Ruling out cardiac tamponade because pulsus paradoxus is <10 mmHg in a patient with severe aortic regurgitation or ASD.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0686',
    batchId: 'phase-7a-batch-14',
    title: 'Return-to-play and sports restriction after acute myocarditis (2025 ESC Myo-Pericardial & 2020 ESC Sports guidelines)',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Acute myocarditis recovery and exercise clearance',
    learningObjective: 'Apply ESC exercise restriction rules after acute myocarditis: abstain from moderate-to-high intensity and competitive exercise during the acute inflammatory phase (traditionally 3–6 months; individualized reassessment with normalized troponin/CRP, normal LV function, absence of arrhythmias on Holter/exercise test, and resolution of active oedema on CMR — noting persistent non-ischaemic LGE warrants careful arrhythmic risk stratification).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '22-year-old semi-professional footballer recovering from uncomplicated acute viral myocarditis (troponin normalized at 3 weeks).',
    medicalHistory: 'Admitted 4 weeks ago with chest pain, hs-cTnI 3,100 ng/L, LVEF 56%, and subepicardial lateral oedema + LGE on CMR; now completely asymptomatic with normal resting ECG and normal hs-cTnI.',
    clinicalExamination: 'BP 118/70 mmHg, HR 58 bpm, completely asymptomatic.',
    clinicalVignette:
      'A 22-year-old semi-professional footballer was diagnosed 4 weeks ago with acute viral myocarditis confirmed by 2018 Lake Louise CMR criteria (elevated T2 oedema and patchy subepicardial inferolateral LGE; LVEF 56%). Today he feels completely well and his resting troponin, CRP, and ECG have normalized. He asks whether he can resume full competitive football matches next week. Under the 2025 ESC Myo-Pericardial Disease and 2020 ESC Sports Cardiology Guidelines, what is the correct advice?',
    investigations: [
      { label: 'Index CMR (4 wk ago)', value: 'Elevated T2 oedema + patchy subepicardial inferolateral LGE, LVEF 56%', abnormal: true },
      { label: 'Week 4 Labs', value: 'hs-cTnI normal, CRP normal, resting ECG normal', abnormal: false },
    ],
    options: [
      'Clear him immediately for competitive matches next week because resting troponin has normalized at 4 weeks',
      'Advise abstinence from moderate-to-high intensity and competitive sports for a structured recovery window (at least 3–6 months historically, or until full clinical/biomarker/CMR oedema resolution on individualized reassessment) AND require comprehensive pre-clearance testing (normal biomarkers/LVEF, 24 h Holter, maximal exercise test without arrhythmias, and repeat CMR to confirm oedema resolution and evaluate residual LGE scar)',
      'Permanently ban him from all physical activity for life regardless of full healing',
      'Clear him immediately if he takes low-dose colchicine and ibuprofen before each match',
      'Implant a prophylactic ICD immediately so he can play next week',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Vigorous exercise during active or resolving myocardial inflammation amplifies viral replication, necrosis, and lethal catecholamine-triggered ventricular arrhythmias (acute myocarditis is a leading cause of sudden cardiac death in young athletes!). Under ESC Sports Cardiology (2020) and Myo-Pericardial Disease (2025) guidelines, athletes MUST abstain from moderate-to-high intensity and competitive exercise during the acute inflammatory/healing phase (classically 3–6 months, with 2025 ESC allowing individualized duration based on clinical recovery and imaging) and undergo FULL COMPREHENSIVE PRE-RETURN EVALUATION before resumption: (1) complete symptom resolution, (2) normalized troponin and CRP, (3) normal LVEF/chamber function, (4) absence of frequent/complex ventricular arrhythmias on 24-hour Holter AND maximal exercise stress testing, and (5) repeat CMR confirming resolution of active myocardial oedema (T2) and assessing the extent/location of residual LGE scar (extensive or septal/ring-like LGE carries elevated long-term arrhythmic risk requiring continued caution!).',
    incorrectOptionExplanations: {
      '0': 'Normalization of resting serum troponin at 4 weeks does NOT confirm histological or CMR oedema resolution; premature return to competitive sport risks sudden arrhythmic death.',
      '2': 'Most young patients with uncomplicated myocarditis who heal completely (normal LVEF, no oedema, no arrhythmias, no high-risk extensive scar) can safely return to sport after formal clearance.',
      '3': 'NSAIDs (ibuprofen) are generally avoided/not recommended in pure myocarditis (experimental models suggest worsened myocardial inflammation/mortality) and never make premature sport safe.',
      '4': 'Prophylactic ICD implantation is completely inappropriate in uncomplicated healed myocarditis with preserved LVEF.',
    },
    pathophysiology:
      'Catecholamine surges and high wall stress during strenuous exercise provoke triggered activity and re-entry in oedematous, inflamed myocardium even after peripheral troponin levels have normalized.',
    clinicalReasoning:
      '4 weeks post-acute myocarditis -> Too early despite normal troponin -> Restrict moderate-to-high/competitive sport (3–6 mo / individualized until full healing) -> Pre-return clearance requires normal biomarkers + echo + Holter + maximal exercise ECG + repeat CMR!',
    clinicalManagementImplications:
      'Also note an important distinction: for isolated uncomplicated acute PERICARDITIS (without myocardial involvement/troponin rise), athletes may resume sport earlier once symptoms, CRP, ECG, and echo completely normalize (typically after 1–3 months) — whereas MYOCARDITIS requires stricter prolonged restriction and full arrhythmic/CMR clearance!',
    examinationPearl:
      'Myocarditis Return-to-Play Checklist (ESC): Abstain from competitive/high-intensity sport during healing (typically 3–6 mo)! Clearance requires ALL 5: (1) Asymptomatic, (2) Normal troponin/CRP, (3) Normal LVEF, (4) Clean Holter + Maximal Exercise Test (no VT/frequent PVCs), (5) Repeat CMR (oedema resolved; watch for extensive/septal LGE)!',
    commonExaminationTrap:
      'Clearing a young athlete to return to competitive sport at 4 weeks simply because symptoms and serum troponin normalized.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2020-sports-cardiology', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0687',
    batchId: 'phase-7a-batch-14',
    title: 'Symptomatic peripheral arterial disease (PAD): COMPASS dual-pathway antithrombotic therapy and supervised exercise',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Chronic lower extremity peripheral arterial disease (PAD)',
    learningObjective: 'Apply the 2024 ESC PAAD and 2024 ACC/AHA PAD Guidelines for symptomatic chronic lower-extremity PAD: supervised exercise therapy (Class I), aggressive LDL-C <1.4 mmol/L, smoking cessation, and dual-pathway inhibition (aspirin 100 mg + rivaroxaban 2.5 mg BID — COMPASS/VOYAGER-PAD, Class IIa/I) in high ischaemic risk / post-revascularisation patients without high bleeding risk.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '66-year-old man with severe symptomatic intermittent claudication (ABI 0.62) and prior femoral-popliteal endovascular revascularisation.',
    medicalHistory: 'Prior superficial femoral artery angioplasty 2 weeks ago, type 2 diabetes, ex-smoker, eGFR 68 mL/min/1.73m², no prior bleeding, LDL-C 1.2 mmol/L on rosuvastatin + ezetimibe.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, ABI 0.62 left leg (improved to 0.88 post-revasc), warm foot, no rest pain or ulcer.',
    clinicalVignette:
      'A 66-year-old man with type 2 diabetes and symptomatic lower-extremity peripheral arterial disease undergoes successful endovascular revascularisation of a severely stenosed left superficial femoral artery. He has no history of major bleeding, normal renal function (eGFR 68 mL/min/1.73m²), and no indication for full-dose anticoagulation. Under the 2024 ESC PAAD and 2024 ACC/AHA PAD Guidelines (incorporating VOYAGER-PAD and COMPASS), which long-term antithrombotic regimen significantly reduces both major adverse cardiovascular events (MACE) AND major adverse limb events (MALE — acute limb ischaemia and major amputation)?',
    investigations: [
      { label: 'Vascular Profile', value: 'Symptomatic PAD post-SFA revascularisation, T2DM, eGFR 68 mL/min, low bleeding risk', abnormal: true },
    ],
    options: [
      'Full-dose warfarin targeting INR 2.5–3.5 plus aspirin 100 mg daily',
      'Dipyridamole monotherapy without aspirin or P2Y12 inhibitor',
      'Low-dose rivaroxaban 2.5 mg twice daily PLUS aspirin 75–100 mg once daily (dual-pathway inhibition — VOYAGER-PAD / COMPASS, Class IIa in 2024 ESC PAAD and Class I in 2024 ACC/AHA PAD post-revascularisation in non-HBR patients)',
      'Stop all antiplatelet and antithrombotic therapy once ABI exceeds 0.85',
      'Cilostazol monotherapy as the sole antithrombotic agent',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Patients with symptomatic PAD — especially immediately after lower-extremity endovascular or surgical revascularisation — face extreme risks of BOTH major adverse cardiovascular events (MACE) and catastrophic acute limb ischaemia/amputation (MALE). Both COMPASS (chronic PAD/CAD) and VOYAGER-PAD (specifically post-lower-extremity revascularisation!) proved that DUAL-PATHWAY INHIBITION with VASCULAR-DOSE RIVAROXABAN 2.5 mg TWICE DAILY + ASPIRIN 75–100 mg ONCE DAILY significantly reduces the composite of acute limb ischaemia, major amputation, MI, ischaemic stroke, and CV death (HR 0.85 in VOYAGER-PAD, with a 33% drop in acute limb ischaemia!), earning a Class I (2024 ACC/AHA PAD post-revasc) / Class IIa (2024 ESC PAAD) recommendation in patients WITHOUT high bleeding risk! (Clopidogrel may be added briefly for ≤30–90 days if stented, then continued on aspirin + rivaroxaban 2.5 mg BID.)',
    incorrectOptionExplanations: {
      '0': 'Full-dose VKA plus aspirin causes severe major/intracranial bleeding without net clinical benefit over low-dose rivaroxaban + aspirin (WAVE trial, Class III!).',
      '1': 'Dipyridamole monotherapy is ineffective in PAD.',
      '3': 'Symptomatic PAD represents lifelong systemic polyvascular atherosclerosis requiring lifelong antithrombotic and lipid-lowering (<1.4 mmol/L) therapy.',
      '4': 'Cilostazol is a PDE3 inhibitor used strictly for claudication walking-distance symptom relief (contraindicated in ANY heart failure!) and is NOT a substitute for proven antiplatelet/antithrombotic therapy.',
    },
    pathophysiology:
      'Factor Xa drives thrombin-mediated platelet activation (PAR-1) and fibrin clot propagation inside diseased/revascularised peripheral arteries; low-dose Factor Xa inhibition synergizes with COX-1 blockade to prevent limb thrombosis with less bleeding than full anticoagulation.',
    clinicalReasoning:
      'Symptomatic PAD post-SFA revascularisation + T2DM + low bleeding risk -> Dual-pathway inhibition: Aspirin 100 mg OD + Rivaroxaban 2.5 mg BID (VOYAGER-PAD / COMPASS)!',
    clinicalManagementImplications:
      'Also remember: (1) Supervised exercise training (≥30–45 min, ≥3×/wk for ≥12 wk) is Class I first-line for intermittent claudication, (2) Cilostazol is Class III CONTRAINDICATED in ANY severity of heart failure (LVEF reduced OR preserved!), and (3) PAD is automatically VERY HIGH CV RISK (LDL-C target <1.4 mmol/L / <55 mg/dL)!',
    examinationPearl:
      'PAD 2024 Guidelines Pearls: Post-revasc / high-risk symptomatic PAD (non-HBR) -> Aspirin + Rivaroxaban 2.5 mg BID (VOYAGER-PAD/COMPASS)! Full-dose VKA + ASA = Class III (WAVE)! Cilostazol = CONTRAINDICATED in ANY heart failure! PAD = Automatic VERY HIGH RISK (LDL <1.4 mmol/L)!',
    commonExaminationTrap:
      'Using full-dose warfarin plus aspirin (WAVE trial harm) or forgetting vascular-dose rivaroxaban 2.5 mg BID + aspirin post-PAD revascularisation.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2024-pad', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-compass'],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0688',
    batchId: 'phase-7a-batch-14',
    title: 'Mechanical prosthetic valve anticoagulation in pregnancy: warfarin ≤5 mg/day vs anti-Xa-monitored LMWH in the first trimester',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Mechanical heart valves and anticoagulation in pregnancy',
    learningObjective: 'Apply the 2025 ESC Pregnancy & CVD Guidelines for mechanical heart valves: vitamin K antagonists (warfarin) are the SAFEST regimen for the mother (lowest valve thrombosis rate ~2–4%); if daily warfarin dose is LOW (≤5 mg/day), continuing warfarin throughout the first trimester (weeks 6–12) is Class IIa (very low embryopathy risk <2%), whereas if dose >5 mg/day, switching to strictly anti-Xa-monitored therapeutic twice-daily LMWH (peak 4 h anti-Xa 0.8–1.2 U/mL AND trough ≥0.6 U/mL) during weeks 6–12 is preferred, returning to warfarin in trimesters 2–3, and NEVER using DOACs (Class III).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '29-year-old woman with a mechanical tilting-disc mitral valve who just had a positive pregnancy test at 5 weeks gestation.',
    medicalHistory: 'Mechanical MVR 4 years ago; requires warfarin 8.5 mg/day (HIGH dose >5 mg/day) to maintain target INR 2.5–3.5; no valve dysfunction.',
    clinicalExamination: 'BP 112/68 mmHg, HR 76 bpm, crisp mechanical closure clicks, 5 weeks pregnant.',
    clinicalVignette:
      'A 29-year-old woman with a mechanical mitral valve (target INR 2.5–3.5) presents at 5 weeks gestation with a newly confirmed pregnancy. Her pre-pregnancy warfarin requirement is 8.5 mg/day (>5 mg/day). She asks about the safest anticoagulation plan during weeks 6–12 (first trimester organogenesis) and across the remainder of pregnancy. Under the 2025 ESC Pregnancy and Cardiovascular Disease Guidelines, what is the optimal strategy?',
    investigations: [
      { label: 'Valve & Anticoagulation', value: 'Mechanical mitral valve (target INR 2.5–3.5); pre-pregnancy warfarin dose 8.5 mg/day (>5 mg/day); 5 weeks pregnant', abnormal: true },
    ],
    options: [
      'Switch immediately to apixaban 5 mg twice daily throughout pregnancy because DOACs avoid embryopathy',
      'Stop all anticoagulation during weeks 6–12 and administer aspirin 150 mg daily alone',
      'Because her warfarin requirement exceeds 5 mg/day (high embryopathy risk >8–10%), switch during weeks 6–12 to weight-adjusted TWICE-DAILY therapeutic LMWH with strict weekly PEAK (4–6 h post-dose: 1.0–1.2 U/mL for mitral valve) AND TROUGH (≥0.6 U/mL) anti-Xa monitoring (or IV UFH), resume warfarin during trimesters 2 and 3 (weeks 13–36), and switch back to LMWH/UFH at 36 weeks prior to planned delivery',
      'Continue unmonitored fixed once-daily enoxaparin 1 mg/kg throughout all 40 weeks of pregnancy',
      'Deliver the baby vaginally while taking full-dose warfarin at INR 3.2 at 39 weeks',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Managing mechanical valves in pregnancy balances maternal valve thrombosis (which carries ~20% maternal mortality!) against fetal warfarin embryopathy (concentrated in weeks 6–12 and strongly dose-dependent!). Under the 2025 ESC Pregnancy & CVD Guidelines:\n1. If pre-pregnancy warfarin dose is LOW (≤5 mg/day), continuing warfarin in weeks 6–12 is Class IIa (embryopathy <2%, lowest maternal thrombosis risk!).\n2. If warfarin dose is HIGH (>5 mg/day — here 8.5 mg/day, embryopathy ~8–10%!), switch during weeks 6–12 to TWICE-DAILY dose-adjusted LMWH WITH MANDATORY WEEKLY ANTI-XA MONITORING (both peak 4–6 h target 1.0–1.2 U/mL for mitral/right valves [0.8–1.2 for aortic] AND pre-dose trough ≥0.6 U/mL — Class I, because unmonitored LMWH carries >10% fatal valve thrombosis!) or continuous IV UFH.\n3. During weeks 13–36 (2nd & 3rd trimesters), switch back to WARFARIN (Class IIa — organogenesis is complete and maternal valve protection is superior!).\n4. At ~36 weeks, switch to LMWH/UFH before delivery (NEVER deliver vaginally while on warfarin — risks fatal fetal intracranial haemorrhage because warfarin crosses the placenta and anticoagulates the fetus!).\n5. DOACs are STRICTLY CONTRAINDICATED (Class III) for all mechanical valves AND in pregnancy!',
    incorrectOptionExplanations: {
      '0': 'DOACs are strictly Class III contraindicated for mechanical valves (RE-ALIGN, PROACT Xa) AND contraindicated in pregnancy.',
      '1': 'Stopping anticoagulation with a mechanical mitral valve causes catastrophic fatal prosthetic valve thrombosis within days.',
      '3': 'Once-daily or unmonitored LMWH fails catastrophically in pregnancy due to dramatically increased GFR and volume of distribution; TWICE-DAILY dosing with strict anti-Xa monitoring is mandatory (Class III without anti-Xa monitoring!).',
      '4': 'Vaginal delivery on therapeutic warfarin risks lethal neonatal intracranial haemorrhage (if spontaneous labour starts on VKA, Caesarean delivery + neonatal vitamin K/FFP is required!).',
    },
    pathophysiology:
      'Warfarin crosses the placenta (teratogenic during weeks 6–12 and anticoagulating the fetus at delivery), whereas LMWH does not cross the placenta but undergoes rapid renal clearance in pregnancy requiring twice-daily anti-Xa-guided titration.',
    clinicalReasoning:
      'Mechanical MVR + High warfarin dose (8.5 mg > 5 mg/d) -> Weeks 6–12: BID LMWH with strict weekly peak+trough anti-Xa -> Weeks 13–36: Warfarin -> Week 36 to delivery: LMWH/IV UFH! NEVER DOACs, NEVER unmonitored LMWH, NEVER vaginal birth on warfarin!',
    clinicalManagementImplications:
      'If a pregnant woman with a mechanical valve goes into unplanned active labour while fully anticoagulated on warfarin (INR >2), emergency Caesarean section (NOT vaginal delivery!) is performed to protect the anticoagulated fetal brain from birth-canal trauma.',
    examinationPearl:
      'Mechanical Valve in Pregnancy 5-mg Rule (2025 ESC): Warfarin ≤5 mg/d -> Can continue warfarin wk 6–12 (Class IIa)! Warfarin >5 mg/d -> Switch wk 6–12 to BID LMWH with mandatory weekly PEAK+TROUGH anti-Xa (Class III if unmonitored!) -> Back to warfarin wk 13–36 -> Switch to LMWH/UFH at wk 36! NEVER DOACs! NEVER vaginal delivery on warfarin!',
    commonExaminationTrap:
      'Prescribing unmonitored weight-based LMWH in pregnancy or allowing vaginal delivery while fully anticoagulated on warfarin.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),
];
