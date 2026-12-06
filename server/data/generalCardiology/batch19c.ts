import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_19C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    "id": "GC-0925",
    "batchId": "phase-7a-batch-19",
    "title": "Lipoprotein(a) measurement and cardiovascular risk reclassification",
    "category": "Preventive cardiology and dyslipidaemia",
    "subcategory": "Lipoprotein(a) measurement and cardiovascular risk reclassification",
    "learningObjective": "Interpret elevated lipoprotein(a) for lifetime risk reclassification and intensified LDL-C management.",
    "difficulty": "Advanced",
    "questionType": "Risk stratification",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 47-year-old non-smoking man with no diabetes and blood pressure 126/78 mmHg requests cardiovascular risk evaluation because his father had an anterior MI at age 49 and calcific aortic stenosis at age 61.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 47-year-old non-smoking man with no diabetes and blood pressure 126/78 mmHg requests cardiovascular risk evaluation because his father had an anterior MI at age 49 and calcific aortic stenosis at age 61. His standard fasting lipid panel shows LDL-C 3.1 mmol/L (120 mg/dL), HDL-C 1.4 mmol/L, and triglycerides 1.2 mmol/L. A once-in-a-lifetime lipoprotein(a) [Lp(a)] measurement returns 215 nmol/L (~95 mg/dL). How should this elevated Lp(a) level influence clinical risk assessment and current lipid-lowering management under ESC/EAS guidelines?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Lipoprotein(a) measurement and cardiovascular risk reclassification (2025 ESC/EAS Focused Update on Dyslipidaemias; 2021 ESC CVD Prevention Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Lp(a) is purely a benign familial marker and requires no adjustment to his low calculated SCORE2 risk",
      "Initiate high-dose oral niacin 2 g daily as the guideline-endorsed therapy to lower Lp(a) and reduce MACE",
      "Repeat fasting Lp(a) monthly to monitor response to dietary saturated fat restriction",
      "Reclassify his global cardiovascular risk upward as a risk-enhancing/very-high-risk inherited trait and intensify LDL-C lowering alongside strict control of all modifiable risk factors",
      "Prescribe omega-3 polyunsaturated fatty acids as specific targeted therapy for Lp(a)-mediated aortic stenosis"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Lp(a) levels are >80–90% genetically determined and independently causal for premature atherosclerotic cardiovascular disease and calcific aortic valve stenosis. ESC/EAS guidelines recommend measuring Lp(a) at least once in every adult lifetime; levels >50 mg/dL (>105–125 nmol/L) confer meaningfully increased CV risk (and >180 mg/dL [~430 nmol/L] approaches heterozygous FH lifetime risk). While dedicated Lp(a)-lowering antisense/siRNA agents await outcomes completion, current management mandates upward risk reclassification and aggressive lowering of LDL-C/apoB plus optimal blood pressure and lifestyle control.",
    "incorrectOptionExplanations": {
      "0": "Elevated Lp(a) is a causal atherogenic and pro-thrombotic lipoprotein that substantially underestimates risk if ignored in SCORE2.",
      "1": "Niacin lowers Lp(a) modestly (~20%) but failed to reduce cardiovascular events in AIM-HIGH and HPS2-THRIVE while increasing serious adverse effects.",
      "2": "Lp(a) is genetically determined and minimally responsive to diet, so serial monthly testing is unnecessary.",
      "4": "Omega-3 fatty acids lower triglycerides but do not meaningfully reduce Lp(a) or prevent calcific aortic stenosis."
    },
    "pathophysiology": "Lp(a) levels are >80–90% genetically determined and independently causal for premature atherosclerotic cardiovascular disease and calcific aortic valve stenosis. ESC/EAS guidelines recommend measuring Lp(a) at least once in every adult lifetime; levels >50 mg/dL (>105–125 nmol/L) confer meaningfully increased CV risk (and >180 mg/dL [~430 nmol/L] approaches heterozygous FH lifetime risk). While dedicated Lp(a)-lowering antisense/siRNA agents await outcomes completion, current management mandates upward risk reclassification and aggressive lowering of LDL-C/apoB plus optimal blood pressure and lifestyle control.",
    "clinicalReasoning": "Interpret elevated lipoprotein(a) for lifetime risk reclassification and intensified LDL-C management. Measure Lp(a) at least once in every adult — especially with premature family ASCVD or calcific aortic stenosis — and manage elevated levels by aggressively driving down total apoB/LDL-C.",
    "clinicalManagementImplications": "Measure Lp(a) at least once in every adult — especially with premature family ASCVD or calcific aortic stenosis — and manage elevated levels by aggressively driving down total apoB/LDL-C. (2025 ESC/EAS Focused Update on Dyslipidaemias; 2021 ESC CVD Prevention Guidelines).",
    "examinationPearl": "Measure Lp(a) at least once in every adult — especially with premature family ASCVD or calcific aortic stenosis — and manage elevated levels by aggressively driving down total apoB/LDL-C.",
    "commonExaminationTrap": "Elevated Lp(a) is a causal atherogenic and pro-thrombotic lipoprotein that substantially underestimates risk if ignored in SCORE2.",
    "guidelineIds": [
      {
        "id": "esc-eas-2025-dyslipidaemias"
      },
      {
        "id": "esc-eas-2019-dyslipidaemias"
      },
      {
        "id": "esc-2021-cvd-prevention"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0926",
    "batchId": "phase-7a-batch-19",
    "title": "Bempedoic acid in statin-intolerant high-risk patients (CLEAR Outcomes)",
    "category": "Preventive cardiology and dyslipidaemia",
    "subcategory": "Bempedoic acid in statin-intolerant high-risk patients (CLEAR Outcomes)",
    "learningObjective": "Select bempedoic acid plus ezetimibe as an evidence-based oral LDL-lowering regimen in true statin intolerance.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 65-year-old woman with established peripheral artery disease and carotid atherosclerosis experiences reproducible bilateral proximal myalgias on three separate statins including low-dose rosuvastatin 5 mg twice weekly (creatine kinase normal).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 65-year-old woman with established peripheral artery disease and carotid atherosclerosis experiences reproducible bilateral proximal myalgias on three separate statins including low-dose rosuvastatin 5 mg twice weekly (creatine kinase normal). She is taking ezetimibe 10 mg daily, yet her LDL-C remains 2.9 mmol/L (112 mg/dL). She declines injectable PCSK9 monoclonal antibody or siRNA therapy. Baseline uric acid is normal and she has no history of gout or tendon rupture. Which oral non-statin LDL-lowering agent has proven cardiovascular outcomes benefit in statin-intolerant patients and should be added to ezetimibe?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Bempedoic acid in statin-intolerant high-risk patients (CLEAR Outcomes) (2025 ESC/EAS Focused Update on Dyslipidaemias; 2022 ACC Nonstatin ECDP)",
        "abnormal": true
      }
    ],
    "options": [
      "Bempedoic acid 180 mg once daily (with monitoring for hyperuricaemia/gout)",
      "Fenofibrate 145 mg once daily",
      "Cholestyramine 4 g once weekly",
      "Red yeast rice supplement containing monacolin K",
      "Gemfibrozil 600 mg twice daily"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Bempedoic acid inhibits ATP citrate lyase upstream of HMG-CoA reductase and is a prodrug activated exclusively in the liver (not skeletal muscle), thereby avoiding statin-associated muscle symptoms. In the CLEAR Outcomes trial of statin-intolerant high-risk patients, bempedoic acid 180 mg daily reduced LDL-C by ~21% (and ~38% combined with ezetimibe) and significantly reduced 4-component MACE by 13%. Clinicians should monitor for mild elevations in serum uric acid/gout and rare tendon injury.",
    "incorrectOptionExplanations": {
      "1": "Fibrates primarily lower triglycerides and do not achieve substantial LDL-C reduction or proven MACE reduction in statin-intolerant ASCVD.",
      "2": "Once-weekly cholestyramine produces negligible LDL-C lowering and has poor GI tolerability.",
      "3": "Red yeast rice contains lovastatin (monacolin K), which triggers the same muscle symptoms with unstandardised potency.",
      "4": "Gemfibrozil does not adequately lower LDL-C and is not recommended for statin-intolerant LDL-C reduction."
    },
    "pathophysiology": "Bempedoic acid inhibits ATP citrate lyase upstream of HMG-CoA reductase and is a prodrug activated exclusively in the liver (not skeletal muscle), thereby avoiding statin-associated muscle symptoms. In the CLEAR Outcomes trial of statin-intolerant high-risk patients, bempedoic acid 180 mg daily reduced LDL-C by ~21% (and ~38% combined with ezetimibe) and significantly reduced 4-component MACE by 13%. Clinicians should monitor for mild elevations in serum uric acid/gout and rare tendon injury.",
    "clinicalReasoning": "Select bempedoic acid plus ezetimibe as an evidence-based oral LDL-lowering regimen in true statin intolerance. Bempedoic acid is activated solely by hepatic ACSVL1 (absent in skeletal muscle), making it ideal for statin-intolerant patients, while requiring vigilance for hyperuricaemia and gout.",
    "clinicalManagementImplications": "Bempedoic acid is activated solely by hepatic ACSVL1 (absent in skeletal muscle), making it ideal for statin-intolerant patients, while requiring vigilance for hyperuricaemia and gout. (2025 ESC/EAS Focused Update on Dyslipidaemias; 2022 ACC Nonstatin ECDP).",
    "examinationPearl": "Bempedoic acid is activated solely by hepatic ACSVL1 (absent in skeletal muscle), making it ideal for statin-intolerant patients, while requiring vigilance for hyperuricaemia and gout.",
    "commonExaminationTrap": "Fibrates primarily lower triglycerides and do not achieve substantial LDL-C reduction or proven MACE reduction in statin-intolerant ASCVD.",
    "guidelineIds": [
      {
        "id": "esc-eas-2025-dyslipidaemias"
      },
      {
        "id": "acc-2022-nonstatin-ecdp"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0927",
    "batchId": "phase-7a-batch-19",
    "title": "SGLT2 inhibitor and GLP-1 RA dual organ protection in T2DM with ASCVD",
    "category": "Preventive cardiology and dyslipidaemia",
    "subcategory": "SGLT2 inhibitor and GLP-1 RA dual organ protection in T2DM with ASCVD",
    "learningObjective": "Initiate SGLT2 inhibitors and/or GLP-1 receptor agonists in patients with T2DM and ASCVD independent of baseline HbA1c.",
    "difficulty": "Foundation",
    "questionType": "Guideline indication",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 75,
    "patientDemographics": "A 60-year-old man with type 2 diabetes mellitus (HbA1c 6.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 60-year-old man with type 2 diabetes mellitus (HbA1c 6.6% on metformin 1,000 mg twice daily), obesity (BMI 33 kg/m2), and prior non-ST-elevation myocardial infarction 1 year ago presents for routine secondary prevention review. His blood pressure is 124/76 mmHg, LDL-C is 1.3 mmol/L on atorvastatin plus ezetimibe, and eGFR is 72 mL/min/1.73m2 with normal urine albumin-to-creatinine ratio. Despite his HbA1c already being at target (<7.0%), what does the 2023 ESC Guideline on Cardiovascular Disease in Diabetes recommend?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "SGLT2 inhibitor and GLP-1 RA dual organ protection in T2DM with ASCVD (2023 ESC Guidelines for the management of cardiovascular disease in patients with diabetes)",
        "abnormal": true
      }
    ],
    "options": [
      "No additional glucose-lowering therapy is indicated because HbA1c is already <7.0%",
      "Add a sulfonylurea such as gliclazide to drive HbA1c below 5.5%",
      "Start a DPP-4 inhibitor (saxagliptin) to lower post-MI heart failure admissions",
      "Discontinue metformin and start basal insulin glargine for cardioprotection",
      "Initiate a GLP-1 receptor agonist and/or an SGLT2 inhibitor with proven cardiovascular benefit independent of baseline HbA1c"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "The 2023 ESC Guidelines for the management of cardiovascular disease in patients with diabetes issue a Class I, Level A recommendation to initiate an SGLT2 inhibitor and/or a GLP-1 receptor agonist with proven cardiovascular benefit in all patients with type 2 diabetes and established ASCVD — strictly independent of baseline or target HbA1c and independent of concomitant glucose-lowering medications — to reduce MACE and heart failure hospitalisations.",
    "incorrectOptionExplanations": {
      "0": "Cardiovascular benefit of SGLT2 inhibitors and GLP-1 RAs is independent of glycaemic control and applies even when HbA1c is at target.",
      "1": "Sulfonylureas do not confer cardioprotection and pushing HbA1c <5.5% increases dangerous hypoglycaemia.",
      "2": "Saxagliptin increased heart failure hospitalisation in SAVOR-TIMI 53 and is avoided in ASCVD/HF.",
      "3": "Basal insulin provides glycaemic lowering without the MACE and weight/cardiorenal reductions of GLP-1 RAs and SGLT2 inhibitors."
    },
    "pathophysiology": "The 2023 ESC Guidelines for the management of cardiovascular disease in patients with diabetes issue a Class I, Level A recommendation to initiate an SGLT2 inhibitor and/or a GLP-1 receptor agonist with proven cardiovascular benefit in all patients with type 2 diabetes and established ASCVD — strictly independent of baseline or target HbA1c and independent of concomitant glucose-lowering medications — to reduce MACE and heart failure hospitalisations.",
    "clinicalReasoning": "Initiate SGLT2 inhibitors and/or GLP-1 receptor agonists in patients with T2DM and ASCVD independent of baseline HbA1c. In T2DM with established ASCVD, prescribe proven SGLT2 inhibitors and/or GLP-1 RAs as cardiovascular disease-modifying drugs, not merely glucose-lowering agents.",
    "clinicalManagementImplications": "In T2DM with established ASCVD, prescribe proven SGLT2 inhibitors and/or GLP-1 RAs as cardiovascular disease-modifying drugs, not merely glucose-lowering agents. (2023 ESC Guidelines for the management of cardiovascular disease in patients with diabetes).",
    "examinationPearl": "In T2DM with established ASCVD, prescribe proven SGLT2 inhibitors and/or GLP-1 RAs as cardiovascular disease-modifying drugs, not merely glucose-lowering agents.",
    "commonExaminationTrap": "Cardiovascular benefit of SGLT2 inhibitors and GLP-1 RAs is independent of glycaemic control and applies even when HbA1c is at target.",
    "guidelineIds": [
      {
        "id": "esc-2023-diabetes-cvd"
      },
      {
        "id": "esc-2024-ccs"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0928",
    "batchId": "phase-7a-batch-19",
    "title": "2024 ESC hypertension blood pressure target range and elevated BP category",
    "category": "Hypertension",
    "subcategory": "2024 ESC hypertension blood pressure target range and elevated BP category",
    "learningObjective": "Apply the 2024 ESC systolic blood pressure target of 120–129 mmHg for treated adults.",
    "difficulty": "Advanced",
    "questionType": "Guideline indication",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 64-year-old man with treated hypertension, type 2 diabetes, and stable coronary artery disease takes perindopril 8 mg and amlodipine 5 mg daily.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 64-year-old man with treated hypertension, type 2 diabetes, and stable coronary artery disease takes perindopril 8 mg and amlodipine 5 mg daily. His home blood pressure averages 136/84 mmHg without orthostatic symptoms, frailty, or adverse effects. Serum creatinine and potassium are normal. According to the 2024 ESC Guidelines for the management of elevated blood pressure and hypertension, what is the recommended target systolic blood pressure range for most treated adults if well tolerated?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "2024 ESC hypertension blood pressure target range and elevated BP category (2024 ESC Guidelines for the management of elevated blood pressure and hypertension)",
        "abnormal": true
      }
    ],
    "options": [
      "140 to 149 mmHg to preserve coronary diastolic perfusion",
      "135 to 139 mmHg without further intensification",
      "120 to 129 mmHg (applying the \"as low as reasonably achievable\" [ALARA] principle if poorly tolerated)",
      "Strictly below 105 mmHg for all patients with coronary artery disease",
      "130 to 145 mmHg because blood pressure targets are relaxed in diabetes"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "A major update in the 2024 ESC Guidelines for elevated BP and hypertension is harmonising the treated systolic blood pressure target to 120–129 mmHg (Class I, Level A) for most adults receiving BP-lowering medication — including those with diabetes and CAD — provided treatment is well tolerated. Where 120–129 mmHg cannot be achieved due to intolerance, orthostatic hypotension, or severe frailty, clinicians apply the ALARA (\"as low as reasonably achievable\") principle.",
    "incorrectOptionExplanations": {
      "0": "Leaving systolic BP at 140–149 mmHg increases stroke, MI, and heart failure risk substantially.",
      "1": "136/84 mmHg remains above the 2024 ESC target of 120–129 mmHg and warrants titration (e.g., increasing amlodipine or adding a thiazide-like diuretic).",
      "3": "Targeting SBP <105 mmHg causes excess syncope, acute kidney injury, and hypoperfusion.",
      "4": "Patients with diabetes derive substantial stroke and microvascular protection from targeting 120–129 mmHg rather than relaxing targets."
    },
    "pathophysiology": "A major update in the 2024 ESC Guidelines for elevated BP and hypertension is harmonising the treated systolic blood pressure target to 120–129 mmHg (Class I, Level A) for most adults receiving BP-lowering medication — including those with diabetes and CAD — provided treatment is well tolerated. Where 120–129 mmHg cannot be achieved due to intolerance, orthostatic hypotension, or severe frailty, clinicians apply the ALARA (\"as low as reasonably achievable\") principle.",
    "clinicalReasoning": "Apply the 2024 ESC systolic blood pressure target of 120–129 mmHg for treated adults. The 2024 ESC Hypertension Guidelines unified the treated SBP target to 120–129 mmHg across most adult subgroups (with ALARA if poorly tolerated) and introduced the \"Elevated BP\" category (120–139 / 70–89 mmHg).",
    "clinicalManagementImplications": "The 2024 ESC Hypertension Guidelines unified the treated SBP target to 120–129 mmHg across most adult subgroups (with ALARA if poorly tolerated) and introduced the \"Elevated BP\" category (120–139 / 70–89 mmHg). (2024 ESC Guidelines for the management of elevated blood pressure and hypertension).",
    "examinationPearl": "The 2024 ESC Hypertension Guidelines unified the treated SBP target to 120–129 mmHg across most adult subgroups (with ALARA if poorly tolerated) and introduced the \"Elevated BP\" category (120–139 / 70–89 mmHg).",
    "commonExaminationTrap": "Leaving systolic BP at 140–149 mmHg increases stroke, MI, and heart failure risk substantially.",
    "guidelineIds": [
      {
        "id": "esc-2024-htn"
      },
      {
        "id": "aha-acc-2025-htn"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0929",
    "batchId": "phase-7a-batch-19",
    "title": "Primary aldosteronism screening and lateralisation in resistant hypertension",
    "category": "Hypertension",
    "subcategory": "Primary aldosteronism screening and lateralisation in resistant hypertension",
    "learningObjective": "Order adrenal venous sampling to lateralise primary aldosteronism before surgical adrenalectomy in adults aged >35 years.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate next investigation",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 49-year-old man with resistant hypertension (BP 164/98 mmHg on amlodipine 10 mg, olmesartan 40 mg, and indapamide 2.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 49-year-old man with resistant hypertension (BP 164/98 mmHg on amlodipine 10 mg, olmesartan 40 mg, and indapamide 2.5 mg) has spontaneous hypokalaemia (serum K+ 3.1 mmol/L). Plasma aldosterone-to-renin ratio is markedly elevated, plasma renin activity is suppressed, and a confirmatory saline infusion test confirms autonomous aldosterone hypersecretion. Dedicated adrenal CT reveals a 1.3 cm left adrenal nodule and a normal-appearing right adrenal gland. He is an acceptable surgical candidate who desires potentially curative unilateral adrenalectomy. Which diagnostic test is mandatory prior to proceeding with unilateral laparoscopic adrenalectomy in this 49-year-old patient?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Primary aldosteronism screening and lateralisation in resistant hypertension (2024 ESC Hypertension Guidelines; 2025 AHA/ACC High Blood Pressure Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Proceed directly to left laparoscopic adrenalectomy based on CT alone without further testing",
      "24-hour urinary vanillylmandelic acid collection only",
      "Renal artery duplex ultrasonography to confirm unilateral adrenal adenoma",
      "Empirical trial of bilateral adrenal radiotherapy",
      "Bilateral adrenal venous sampling (AVS) to confirm lateralisation of aldosterone hypersecretion"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "In adults aged >35 years with confirmed primary aldosteronism who are candidates for and willing to undergo surgery, bilateral adrenal venous sampling (AVS) is the gold-standard test to distinguish unilateral aldosterone-producing adenoma from bilateral adrenal hyperplasia. Cross-sectional CT alone misclassifies lateralisation in up to 30–40% of older adults because non-functioning adrenal incidentalomas are common while microadenomas on the contralateral gland may be invisible on CT.",
    "incorrectOptionExplanations": {
      "0": "Bypassing AVS based on CT alone is generally restricted only to young patients (<35 years) with florid hyperaldosteronism, marked hypokalaemia, and a clear solitary unilateral adenoma (>1 cm) with a strictly normal contralateral gland.",
      "1": "Urinary metanephrines/VMA screen for phaeochromocytoma, not aldosterone lateralisation.",
      "2": "Renal duplex evaluates renovascular stenosis and cannot lateralise adrenal aldosterone production.",
      "3": "Radiotherapy has no role in primary aldosteronism."
    },
    "pathophysiology": "In adults aged >35 years with confirmed primary aldosteronism who are candidates for and willing to undergo surgery, bilateral adrenal venous sampling (AVS) is the gold-standard test to distinguish unilateral aldosterone-producing adenoma from bilateral adrenal hyperplasia. Cross-sectional CT alone misclassifies lateralisation in up to 30–40% of older adults because non-functioning adrenal incidentalomas are common while microadenomas on the contralateral gland may be invisible on CT.",
    "clinicalReasoning": "Order adrenal venous sampling to lateralise primary aldosteronism before surgical adrenalectomy in adults aged >35 years. In patients >35 years with primary aldosteronism, never trust adrenal CT alone before surgery — non-functioning incidentalomas are frequent, making adrenal venous sampling essential.",
    "clinicalManagementImplications": "In patients >35 years with primary aldosteronism, never trust adrenal CT alone before surgery — non-functioning incidentalomas are frequent, making adrenal venous sampling essential. (2024 ESC Hypertension Guidelines; 2025 AHA/ACC High Blood Pressure Guideline).",
    "examinationPearl": "In patients >35 years with primary aldosteronism, never trust adrenal CT alone before surgery — non-functioning incidentalomas are frequent, making adrenal venous sampling essential.",
    "commonExaminationTrap": "Bypassing AVS based on CT alone is generally restricted only to young patients (<35 years) with florid hyperaldosteronism, marked hypokalaemia, and a clear solitary unilateral adenoma (>1 cm) with a strictly normal contralateral gland.",
    "guidelineIds": [
      {
        "id": "esc-2024-htn"
      },
      {
        "id": "aha-acc-2025-htn"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0930",
    "batchId": "phase-7a-batch-19",
    "title": "CTEPH diagnostic gold standard (V/Q scan) and operability assessment",
    "category": "Pulmonary hypertension",
    "subcategory": "CTEPH diagnostic gold standard (V/Q scan) and operability assessment",
    "learningObjective": "Perform V/Q lung scintigraphy as the mandatory screening test for CTEPH in patients with unexplained pulmonary hypertension.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate next investigation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 54-year-old woman reports progressive exertional dyspnoea 8 months after an unprovoked acute pulmonary embolism treated with apixaban.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 54-year-old woman reports progressive exertional dyspnoea 8 months after an unprovoked acute pulmonary embolism treated with apixaban. Echocardiography shows peak TR velocity 3.8 m/s, dilated right ventricle with D-shaped septum, and normal left ventricular filling pressures. High-resolution CT pulmonary angiography performed at a local hospital was reported as showing \"no acute central pulmonary emboli.\" Which investigation is the mandatory Class I screening test to exclude chronic thromboembolic pulmonary hypertension (CTEPH)?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "CTEPH diagnostic gold standard (V/Q scan) and operability assessment (2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension; 2024 WSPH Consensus)",
        "abnormal": true
      }
    ],
    "options": [
      "Repeat serum D-dimer level only",
      "Ventilation/perfusion (V/Q) lung scintigraphy",
      "Exercise treadmill ECG testing",
      "Coronary CT angiography",
      "Serum angiotensin-converting enzyme level"
    ],
    "correctIndex": 1,
    "correctAnswerExplanation": "Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines and 2024 WSPH consensus, planar or SPECT ventilation/perfusion (V/Q) lung scintigraphy is the Class I first-line screening modality of choice to rule out CTEPH in any patient with unexplained pulmonary hypertension, demonstrating sensitivity >96% (far superior to routine CTPA, which frequently misses distal webs, bands, and subsegmental chronic organised thrombi). A normal V/Q scan effectively excludes CTEPH; mismatched perfusion defects mandate referral to an expert CTEPH multidisciplinary team for RHC, pulmonary angiography, and assessment for pulmonary endarterectomy (PEA).",
    "incorrectOptionExplanations": {
      "0": "D-dimer is frequently normal in chronic organised thromboembolic disease and cannot rule out CTEPH.",
      "2": "Exercise ECG evaluates coronary ischaemia, not pulmonary vascular perfusion defects.",
      "3": "Coronary CT angiography does not assess pulmonary microvascular perfusion.",
      "4": "Serum ACE is used in suspected sarcoidosis and cannot exclude CTEPH."
    },
    "pathophysiology": "Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines and 2024 WSPH consensus, planar or SPECT ventilation/perfusion (V/Q) lung scintigraphy is the Class I first-line screening modality of choice to rule out CTEPH in any patient with unexplained pulmonary hypertension, demonstrating sensitivity >96% (far superior to routine CTPA, which frequently misses distal webs, bands, and subsegmental chronic organised thrombi). A normal V/Q scan effectively excludes CTEPH; mismatched perfusion defects mandate referral to an expert CTEPH multidisciplinary team for RHC, pulmonary angiography, and assessment for pulmonary endarterectomy (PEA).",
    "clinicalReasoning": "Perform V/Q lung scintigraphy as the mandatory screening test for CTEPH in patients with unexplained pulmonary hypertension. A negative routine CTPA NEVER rules out CTEPH — always perform a V/Q scan, because mismatched segmental perfusion defects identify the one form of PH potentially curable by pulmonary endarterectomy.",
    "clinicalManagementImplications": "A negative routine CTPA NEVER rules out CTEPH — always perform a V/Q scan, because mismatched segmental perfusion defects identify the one form of PH potentially curable by pulmonary endarterectomy. (2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension; 2024 WSPH Consensus).",
    "examinationPearl": "A negative routine CTPA NEVER rules out CTEPH — always perform a V/Q scan, because mismatched segmental perfusion defects identify the one form of PH potentially curable by pulmonary endarterectomy.",
    "commonExaminationTrap": "D-dimer is frequently normal in chronic organised thromboembolic disease and cannot rule out CTEPH.",
    "guidelineIds": [
      {
        "id": "esc-ers-2022-ph"
      },
      {
        "id": "wsph-2024-ph-definition-classification"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0931",
    "batchId": "phase-7a-batch-19",
    "title": "Pulmonary valve replacement timing in repaired Tetralogy of Fallot",
    "category": "Adult congenital heart disease",
    "subcategory": "Pulmonary valve replacement timing in repaired Tetralogy of Fallot",
    "learningObjective": "Apply CMR volumetric thresholds (RVEDVi >=160 mL/m2, RVESVi >=80 mL/m2) for pulmonary valve replacement in asymptomatic repaired Tetralogy of Fallot.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Guideline indication",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 31-year-old asymptomatic man who underwent transannular patch repair of Tetralogy of Fallot in infancy returns for routine ACHD surveillance.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 31-year-old asymptomatic man who underwent transannular patch repair of Tetralogy of Fallot in infancy returns for routine ACHD surveillance. He exercises regularly without syncope or palpitations. Cardiac MRI shows severe free pulmonary regurgitation (regurgitant fraction 46%), right ventricular end-diastolic volume index (RVEDVi) 168 mL/m2, right ventricular end-systolic volume index (RVESVi) 86 mL/m2, RVEF 49%, LVEF 58%, and no significant RVOT obstruction. His QRS duration on 12-lead ECG is 162 ms. Which management decision is recommended by the 2020 ESC ACHD guidelines?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Pulmonary valve replacement timing in repaired Tetralogy of Fallot (2020 ESC Guidelines for the management of adult congenital heart disease)",
        "abnormal": true
      }
    ],
    "options": [
      "Refer for pulmonary valve replacement (surgical or transcatheter) because asymptomatic progressive RV dilatation exceeds the Class IIa CMR volumetric thresholds (RVEDVi >=160 mL/m2 and/or RVESVi >=80 mL/m2)",
      "Continue observation indefinitely until NYHA class III right heart failure develops",
      "Initiate sildenafil monotherapy to reduce pulmonary regurgitant fraction",
      "Perform prophylactic implantable cardioverter-defibrillator insertion without addressing the pulmonary valve",
      "Restrict all physical activity and repeat cardiac MRI in 5 years"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "In adults with repaired Tetralogy of Fallot and severe pulmonary regurgitation, waiting for overt symptoms risks irreversible RV myocardial remodelling and failure to normalise RV volumes postoperatively. The 2020 ESC ACHD guidelines recommend considering pulmonary valve replacement (Class IIa) in asymptomatic patients when objective progressive RV dilatation reaches RVEDVi >=160 mL/m2 and/or RVESVi >=80 mL/m2 (or progressive RV systolic dysfunction, progressive >=moderate TR, or RVOT obstruction with RVSP >80 mmHg). This patient exceeds both RVEDVi (168 mL/m2) and RVESVi (86 mL/m2) cut-offs.",
    "incorrectOptionExplanations": {
      "1": "Deferring PVR until severe symptomatic RV failure leads to incomplete postoperative RV remodelling and higher arrhythmic mortality.",
      "2": "Pulmonary vasodilators do not correct structural transannular free pulmonary regurgitation.",
      "3": "Addressing haemodynamic RV volume overload with PVR is primary; QRS <180 ms without sustained VT/syncope/inducible VT does not alone mandate ICD.",
      "4": "A 5-year surveillance delay in an already severely dilated RV risks irreversible RV decompensation."
    },
    "pathophysiology": "In adults with repaired Tetralogy of Fallot and severe pulmonary regurgitation, waiting for overt symptoms risks irreversible RV myocardial remodelling and failure to normalise RV volumes postoperatively. The 2020 ESC ACHD guidelines recommend considering pulmonary valve replacement (Class IIa) in asymptomatic patients when objective progressive RV dilatation reaches RVEDVi >=160 mL/m2 and/or RVESVi >=80 mL/m2 (or progressive RV systolic dysfunction, progressive >=moderate TR, or RVOT obstruction with RVSP >80 mmHg). This patient exceeds both RVEDVi (168 mL/m2) and RVESVi (86 mL/m2) cut-offs.",
    "clinicalReasoning": "Apply CMR volumetric thresholds (RVEDVi >=160 mL/m2, RVESVi >=80 mL/m2) for pulmonary valve replacement in asymptomatic repaired Tetralogy of Fallot. In repaired Tetralogy of Fallot with free PR, remember the CMR PVR thresholds: RVEDVi >=160 mL/m2 or RVESVi >=80 mL/m2 — intervene before the RV reaches a point of no return.",
    "clinicalManagementImplications": "In repaired Tetralogy of Fallot with free PR, remember the CMR PVR thresholds: RVEDVi >=160 mL/m2 or RVESVi >=80 mL/m2 — intervene before the RV reaches a point of no return. (2020 ESC Guidelines for the management of adult congenital heart disease).",
    "examinationPearl": "In repaired Tetralogy of Fallot with free PR, remember the CMR PVR thresholds: RVEDVi >=160 mL/m2 or RVESVi >=80 mL/m2 — intervene before the RV reaches a point of no return.",
    "commonExaminationTrap": "Deferring PVR until severe symptomatic RV failure leads to incomplete postoperative RV remodelling and higher arrhythmic mortality.",
    "guidelineIds": [
      {
        "id": "esc-2020-achd"
      },
      {
        "id": "aha-acc-2018-achd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0932",
    "batchId": "phase-7a-batch-19",
    "title": "Ostium secundum ASD closure contraindication in Eisenmenger physiology",
    "category": "Adult congenital heart disease",
    "subcategory": "Ostium secundum ASD closure contraindication in Eisenmenger physiology",
    "learningObjective": "Recognise Eisenmenger physiology as an absolute contraindication (Class III Harm) to septal defect closure.",
    "difficulty": "Advanced",
    "questionType": "Treatment contraindication",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 43-year-old woman with a previously unrepaired 28-mm ostium secundum atrial septal defect presents with progressive exertional dyspnoea, digital clubbing, and central cyanosis (resting SpO2 84%).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 43-year-old woman with a previously unrepaired 28-mm ostium secundum atrial septal defect presents with progressive exertional dyspnoea, digital clubbing, and central cyanosis (resting SpO2 84%). Right heart catheterisation reveals mean pulmonary artery pressure 64 mmHg, pulmonary artery wedge pressure 10 mmHg, pulmonary vascular resistance (PVR) 11.4 Wood units, and net right-to-left shunting (Qp:Qs 0.78). Which intervention is strictly contraindicated (Class III Harm) in this clinical scenario?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Ostium secundum ASD closure contraindication in Eisenmenger physiology (2020 ESC ACHD Guidelines; 2018 AHA/ACC ACHD Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Referral to a specialist ACHD-pulmonary hypertension centre for targeted PAH vasodilator therapy",
      "Avoidance of dehydration, iron deficiency, and unnecessary routine phlebotomy",
      "Contraceptive counselling emphasising avoidance of pregnancy due to extreme maternal mortality",
      "Pneumococcal and annual influenza vaccination",
      "Transcatheter or surgical closure of the atrial septal defect"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "In patients with Eisenmenger physiology (severe irreversible pulmonary vascular disease with PVR >=5 Wood units failing to fall below 5 WU on PAH therapy, and net right-to-left shunting causing cyanosis), the septal defect acts as a vital right-to-left pop-off valve maintaining left ventricular preload and systemic cardiac output. Both ESC (2020) and AHA/ACC (2018) ACHD guidelines designate ASD closure as Class III (Harm) because closing the defect precipitates acute catastrophic right ventricular failure and death.",
    "incorrectOptionExplanations": {
      "0": "Targeted PAH therapy (e.g., endothelin receptor antagonists, PDE-5 inhibitors) improves exercise capacity and haemodynamics in Eisenmenger syndrome.",
      "1": "Preventing dehydration and iron deficiency (avoiding routine phlebotomy unless severe hyperviscosity symptoms occur with haematocrit >65%) is standard care.",
      "2": "Pregnancy carries very high maternal mortality (WHO class IV) in Eisenmenger syndrome, making effective contraception vital.",
      "3": "Vaccinations reduce life-threatening respiratory infections that destabilise pulmonary vascular resistance."
    },
    "pathophysiology": "In patients with Eisenmenger physiology (severe irreversible pulmonary vascular disease with PVR >=5 Wood units failing to fall below 5 WU on PAH therapy, and net right-to-left shunting causing cyanosis), the septal defect acts as a vital right-to-left pop-off valve maintaining left ventricular preload and systemic cardiac output. Both ESC (2020) and AHA/ACC (2018) ACHD guidelines designate ASD closure as Class III (Harm) because closing the defect precipitates acute catastrophic right ventricular failure and death.",
    "clinicalReasoning": "Recognise Eisenmenger physiology as an absolute contraindication (Class III Harm) to septal defect closure. Never close an ASD or VSD in Eisenmenger syndrome (PVR >=5 WU with net right-to-left shunting and cyanosis) — the defect is keeping the left ventricle filled.",
    "clinicalManagementImplications": "Never close an ASD or VSD in Eisenmenger syndrome (PVR >=5 WU with net right-to-left shunting and cyanosis) — the defect is keeping the left ventricle filled. (2020 ESC ACHD Guidelines; 2018 AHA/ACC ACHD Guideline).",
    "examinationPearl": "Never close an ASD or VSD in Eisenmenger syndrome (PVR >=5 WU with net right-to-left shunting and cyanosis) — the defect is keeping the left ventricle filled.",
    "commonExaminationTrap": "Targeted PAH therapy (e.g., endothelin receptor antagonists, PDE-5 inhibitors) improves exercise capacity and haemodynamics in Eisenmenger syndrome.",
    "guidelineIds": [
      {
        "id": "esc-2020-achd"
      },
      {
        "id": "aha-acc-2018-achd"
      },
      {
        "id": "esc-ers-2022-ph"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0933",
    "batchId": "phase-7a-batch-19",
    "title": "IL-1 blockade for corticosteroid-dependent recurrent pericarditis",
    "category": "Pericardial diseases and myocarditis",
    "subcategory": "IL-1 blockade for corticosteroid-dependent recurrent pericarditis",
    "learningObjective": "Use IL-1 pathway blockers (anakinra or rilonacept) for corticosteroid-dependent, colchicine-resistant recurrent inflammatory pericarditis.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 42-year-old woman has experienced four episodes of acute inflammatory pericarditis over the past 14 months, each presenting with pleuritic chest pain, markedly elevated CRP (78 mg/L), pericardial thickening with intense pericardial late gadolinium enhancement on CMR, and small pericardial effusion.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 42-year-old woman has experienced four episodes of acute inflammatory pericarditis over the past 14 months, each presenting with pleuritic chest pain, markedly elevated CRP (78 mg/L), pericardial thickening with intense pericardial late gadolinium enhancement on CMR, and small pericardial effusion. Her symptoms flare whenever oral prednisolone is tapered below 15 mg daily despite continuous colchicine 0.5 mg twice daily and high-dose ibuprofen. Infectious, tuberculous, autoimmune, and malignant causes have been excluded. Which targeted therapeutic class is specifically recommended to achieve steroid-free remission in corticosteroid-dependent, colchicine-resistant inflammatory recurrent pericarditis?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "IL-1 blockade for corticosteroid-dependent recurrent pericarditis (2025 ESC Guidelines for the management of myocarditis and pericardial diseases)",
        "abnormal": true
      }
    ],
    "options": [
      "Escalate prednisolone to 60 mg daily indefinitely",
      "Perform immediate total pericardiectomy before trying biologic immunomodulation",
      "Switch colchicine to chronic oral amiodarone",
      "Initiate an interleukin-1 (IL-1) receptor antagonist/trap (anakinra or rilonacept)",
      "Start empirical quadruple anti-tuberculous chemotherapy despite negative workup"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Recurrent idiopathic pericarditis with an inflammatory phenotype (markedly elevated CRP, fever, pericardial LGE) is an autoinflammatory disorder mediated by NLRP3 inflammasome activation and interleukin-1 (IL-1alpha/IL-1beta). Randomised trials (AIRTRIP with anakinra; RHAPSODY with rilonacept) demonstrated dramatic reductions in pericarditis recurrence and successful corticosteroid withdrawal. The 2025 ESC Myocarditis and Pericardial Diseases Guidelines endorse anti-IL-1 agents (anakinra or rilonacept) for corticosteroid-dependent, colchicine-resistant recurrent inflammatory pericarditis.",
    "incorrectOptionExplanations": {
      "0": "High-dose prolonged corticosteroids promote steroid dependence, osteoporosis, Cushingoid toxicity, and actually increase long-term recurrence risk.",
      "1": "Surgical pericardiectomy is reserved as a last-resort measure for truly refractory cases failing medical/biologic therapy or chronic fibrotic constriction.",
      "2": "Amiodarone is an antiarrhythmic agent with zero role in pericardial inflammation.",
      "4": "Empirical anti-TB therapy is only appropriate in endemic regions or suspected TB pericarditis, not excluded idiopathic autoinflammatory recurrence."
    },
    "pathophysiology": "Recurrent idiopathic pericarditis with an inflammatory phenotype (markedly elevated CRP, fever, pericardial LGE) is an autoinflammatory disorder mediated by NLRP3 inflammasome activation and interleukin-1 (IL-1alpha/IL-1beta). Randomised trials (AIRTRIP with anakinra; RHAPSODY with rilonacept) demonstrated dramatic reductions in pericarditis recurrence and successful corticosteroid withdrawal. The 2025 ESC Myocarditis and Pericardial Diseases Guidelines endorse anti-IL-1 agents (anakinra or rilonacept) for corticosteroid-dependent, colchicine-resistant recurrent inflammatory pericarditis.",
    "clinicalReasoning": "Use IL-1 pathway blockers (anakinra or rilonacept) for corticosteroid-dependent, colchicine-resistant recurrent inflammatory pericarditis. In steroid-dependent, colchicine-resistant recurrent pericarditis with high CRP and pericardial LGE, anti-IL-1 therapy (anakinra/rilonacept) rapidly induces durable steroid-free remission.",
    "clinicalManagementImplications": "In steroid-dependent, colchicine-resistant recurrent pericarditis with high CRP and pericardial LGE, anti-IL-1 therapy (anakinra/rilonacept) rapidly induces durable steroid-free remission. (2025 ESC Guidelines for the management of myocarditis and pericardial diseases).",
    "examinationPearl": "In steroid-dependent, colchicine-resistant recurrent pericarditis with high CRP and pericardial LGE, anti-IL-1 therapy (anakinra/rilonacept) rapidly induces durable steroid-free remission.",
    "commonExaminationTrap": "High-dose prolonged corticosteroids promote steroid dependence, osteoporosis, Cushingoid toxicity, and actually increase long-term recurrence risk.",
    "guidelineIds": [
      {
        "id": "esc-2025-myo-peri"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0934",
    "batchId": "phase-7a-batch-19",
    "title": "Giant cell myocarditis recognition and urgent endomyocardial biopsy",
    "category": "Pericardial diseases and myocarditis",
    "subcategory": "Giant cell myocarditis recognition and urgent endomyocardial biopsy",
    "learningObjective": "Recognise the fulminant triad of giant cell myocarditis and perform urgent endomyocardial biopsy to guide immediate immunosuppression.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate next investigation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 48-year-old previously healthy woman presents with 5 days of rapidly progressive heart failure (LVEF dropping from 52% to 22% over 48 hours), new complete AV block, and incessant polymorphic and monomorphic ventricular tachycardia refractory to amiodarone and lidocaine.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 48-year-old previously healthy woman presents with 5 days of rapidly progressive heart failure (LVEF dropping from 52% to 22% over 48 hours), new complete AV block, and incessant polymorphic and monomorphic ventricular tachycardia refractory to amiodarone and lidocaine. Urgent coronary angiography shows completely normal epicardial coronary arteries. She requires temporary mechanical circulatory support with VA-ECMO. Which diagnostic procedure is urgently indicated to establish a diagnosis that mandates immediate multi-agent immunosuppression?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Giant cell myocarditis recognition and urgent endomyocardial biopsy (2025 ESC Guidelines for the management of myocarditis and pericardial diseases)",
        "abnormal": true
      }
    ],
    "options": [
      "Wait 6 weeks for outpatient cardiac MRI after weaning VA-ECMO",
      "Serum viral serology panel alone",
      "Endomyocardial biopsy (EMB) to rule in giant cell myocarditis or necrotising eosinophilic myocarditis",
      "Repeat coronary angiography with fractional flow reserve",
      "Exercise stress echocardiography once AV block resolves"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "Fulminant acute myocarditis presenting with rapidly progressive cardiogenic shock, malignant refractory ventricular arrhythmias, and high-grade AV block is the classic clinical triad of giant cell myocarditis (GCM). Because GCM carries >80% mortality or need for transplant without prompt combined immunosuppression (high-dose corticosteroids, ciclosporin/tacrolimus, mycophenolate/azathioprine, or anti-thymocyte globulin), urgent endomyocardial biopsy (Class I) is mandatory to obtain a histological diagnosis and distinguish GCM/eosinophilic myocarditis from viral lymphocytic myocarditis.",
    "incorrectOptionExplanations": {
      "0": "Delaying histological diagnosis for 6 weeks in suspected giant cell myocarditis is fatal because targeted immunosuppression must start immediately.",
      "1": "Peripheral viral serology does not diagnose or exclude giant cell myocarditis and has poor specificity for myocardial infection.",
      "3": "Normal coronary arteries have already been documented; FFR adds nothing.",
      "4": "Exercise testing is contraindicated in cardiogenic shock and incessant ventricular arrhythmias."
    },
    "pathophysiology": "Fulminant acute myocarditis presenting with rapidly progressive cardiogenic shock, malignant refractory ventricular arrhythmias, and high-grade AV block is the classic clinical triad of giant cell myocarditis (GCM). Because GCM carries >80% mortality or need for transplant without prompt combined immunosuppression (high-dose corticosteroids, ciclosporin/tacrolimus, mycophenolate/azathioprine, or anti-thymocyte globulin), urgent endomyocardial biopsy (Class I) is mandatory to obtain a histological diagnosis and distinguish GCM/eosinophilic myocarditis from viral lymphocytic myocarditis.",
    "clinicalReasoning": "Recognise the fulminant triad of giant cell myocarditis and perform urgent endomyocardial biopsy to guide immediate immunosuppression. Rapidly progressive LV failure + refractory VT + new high-grade AV block with normal coronaries = think Giant Cell Myocarditis and perform urgent endomyocardial biopsy.",
    "clinicalManagementImplications": "Rapidly progressive LV failure + refractory VT + new high-grade AV block with normal coronaries = think Giant Cell Myocarditis and perform urgent endomyocardial biopsy. (2025 ESC Guidelines for the management of myocarditis and pericardial diseases).",
    "examinationPearl": "Rapidly progressive LV failure + refractory VT + new high-grade AV block with normal coronaries = think Giant Cell Myocarditis and perform urgent endomyocardial biopsy.",
    "commonExaminationTrap": "Delaying histological diagnosis for 6 weeks in suspected giant cell myocarditis is fatal because targeted immunosuppression must start immediately.",
    "guidelineIds": [
      {
        "id": "esc-2025-myo-peri"
      },
      {
        "id": "esc-2021-hf"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0935",
    "batchId": "phase-7a-batch-19",
    "title": "Return-to-sport restriction after acute myocarditis",
    "category": "Pericardial diseases and myocarditis",
    "subcategory": "Return-to-sport restriction after acute myocarditis",
    "learningObjective": "Enforce 3–6 month competitive sport abstinence and multimodal clearance after acute myocarditis.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 24-year-old competitive collegiate rower recovers clinically after an episode of uncomplicated acute viral myocarditis confirmed by cardiac MRI (subepicardial lateral LGE and oedema, nadir LVEF 48%).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 24-year-old competitive collegiate rower recovers clinically after an episode of uncomplicated acute viral myocarditis confirmed by cardiac MRI (subepicardial lateral LGE and oedema, nadir LVEF 48%). Two weeks after discharge he feels completely well and asks when he can resume competitive rowing. What is the guideline-recommended sports restriction duration and required pre-return evaluation?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Return-to-sport restriction after acute myocarditis (2025 ESC Myocarditis and Pericardial Diseases Guidelines; 2020 ESC Sports Cardiology Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Resume full competitive training immediately because his chest pain has resolved",
      "Restrict exercise for 14 days only, with no follow-up testing required",
      "Permanently ban all aerobic exercise for life regardless of myocardial recovery",
      "Allow high-intensity interval training immediately while taking ibuprofen",
      "Abstain from moderate-to-high intensity and competitive exercise for 3 to 6 months, followed by comprehensive reassessment (LVEF, biomarkers, 24h Holter, maximal exercise test, and repeat CMR)"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Exercise during active myocardial inflammation accelerates viral replication, worsens myocardial necrosis, and precipitates lethal ventricular arrhythmias. Both the 2020 ESC Sports Cardiology Guidelines and 2025 ESC Myocarditis Guidelines mandate abstaining from moderate-to-high-intensity and competitive sports for 3–6 months, followed by structured clearance verifying symptom resolution, normalised troponin/inflammatory markers, recovered LV systolic function, absence of clinically relevant arrhythmias on Holter and maximal exercise testing, and resolution of myocardial oedema on repeat CMR.",
    "incorrectOptionExplanations": {
      "0": "Symptom resolution does not equate to histological healing; premature return to sport risks sudden cardiac death.",
      "1": "14 days is far too short for myocardial inflammation and oedema to resolve.",
      "2": "Lifelong disqualification is unnecessary if LVEF normalises, oedema resolves, and no high-risk scar/arrhythmia persists.",
      "3": "NSAIDs are generally avoided in acute myocarditis (risk of impaired healing/increased inflammation in experimental models) and high-intensity exercise is contraindicated."
    },
    "pathophysiology": "Exercise during active myocardial inflammation accelerates viral replication, worsens myocardial necrosis, and precipitates lethal ventricular arrhythmias. Both the 2020 ESC Sports Cardiology Guidelines and 2025 ESC Myocarditis Guidelines mandate abstaining from moderate-to-high-intensity and competitive sports for 3–6 months, followed by structured clearance verifying symptom resolution, normalised troponin/inflammatory markers, recovered LV systolic function, absence of clinically relevant arrhythmias on Holter and maximal exercise testing, and resolution of myocardial oedema on repeat CMR.",
    "clinicalReasoning": "Enforce 3–6 month competitive sport abstinence and multimodal clearance after acute myocarditis. Never clear an athlete back to competition on symptom resolution alone after myocarditis — enforce 3–6 months rest and verify normalised LVEF, absent oedema on CMR, and clean Holter/exercise stress testing.",
    "clinicalManagementImplications": "Never clear an athlete back to competition on symptom resolution alone after myocarditis — enforce 3–6 months rest and verify normalised LVEF, absent oedema on CMR, and clean Holter/exercise stress testing. (2025 ESC Myocarditis and Pericardial Diseases Guidelines; 2020 ESC Sports Cardiology Guidelines).",
    "examinationPearl": "Never clear an athlete back to competition on symptom resolution alone after myocarditis — enforce 3–6 months rest and verify normalised LVEF, absent oedema on CMR, and clean Holter/exercise stress testing.",
    "commonExaminationTrap": "Symptom resolution does not equate to histological healing; premature return to sport risks sudden cardiac death.",
    "guidelineIds": [
      {
        "id": "esc-2025-myo-peri"
      },
      {
        "id": "esc-2020-sports-cardiology"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0936",
    "batchId": "phase-7a-batch-19",
    "title": "Dual pathway inhibition (COMPASS) in symptomatic lower-extremity PAD",
    "category": "Aortic and peripheral vascular diseases",
    "subcategory": "Dual pathway inhibition (COMPASS) in symptomatic lower-extremity PAD",
    "learningObjective": "Prescribe dual-pathway inhibition (rivaroxaban 2.5 mg BID + low-dose aspirin) in non-HBR symptomatic PAD and post-revascularisation.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 67-year-old man with hypertension, former smoking, and symptomatic peripheral artery disease (intermittent claudication at 120 metres; resting ankle-brachial index 0.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 67-year-old man with hypertension, former smoking, and symptomatic peripheral artery disease (intermittent claudication at 120 metres; resting ankle-brachial index 0.64) recently underwent uncomplicated femoropopliteal endovascular revascularisation 1 month ago. He has no history of major bleeding, no recent stroke, eGFR 68 mL/min/1.73m2, and no indication for full-dose anticoagulation. He takes atorvastatin 80 mg daily and ramipril 10 mg daily. Which antithrombotic regimen is specifically recommended by the 2024 ESC PAAD and 2024 ACC/AHA PAD guidelines (based on COMPASS and VOYAGER PAD) to reduce both major adverse cardiovascular events and major adverse limb events?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Dual pathway inhibition (COMPASS) in symptomatic lower-extremity PAD (2024 ESC Guidelines for peripheral arterial and aortic diseases; 2024 ACC/AHA PAD Guideline; COMPASS Trial)",
        "abnormal": true
      }
    ],
    "options": [
      "Low-dose rivaroxaban 2.5 mg twice daily combined with aspirin 75–100 mg once daily",
      "Full-dose warfarin (target INR 2.5–3.5) combined with aspirin and clopidogrel",
      "Full-dose apixaban 5 mg twice daily monotherapy",
      "No antithrombotic therapy because statin therapy alone prevents graft/limb thrombosis",
      "Indefinite prasugrel 10 mg daily plus full-dose rivaroxaban 20 mg daily"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "In patients with symptomatic lower-extremity PAD (and especially after lower-extremity revascularisation) without high bleeding risk, dual pathway inhibition with vascular-dose rivaroxaban 2.5 mg twice daily plus low-dose aspirin (75–100 mg daily) significantly reduced both MACE and major adverse limb events (acute limb ischaemia and major amputation) in COMPASS and VOYAGER PAD. Both the 2024 ESC PAAD (Class IIa) and 2024 ACC/AHA PAD (Class I after revascularisation / Class I in symptomatic PAD) guidelines strongly endorse this regimen.",
    "incorrectOptionExplanations": {
      "1": "Full-intensity warfarin plus antiplatelet therapy causes prohibitive major bleeding without net benefit in chronic PAD.",
      "2": "Full-dose DOAC monotherapy is not indicated for atherosclerotic PAD in the absence of AF or VTE.",
      "3": "Antiplatelet or dual-pathway antithrombotic therapy is mandatory in symptomatic PAD and post-revascularisation.",
      "4": "Combining prasugrel with full-dose rivaroxaban 20 mg daily produces unacceptably high life-threatening bleeding risk."
    },
    "pathophysiology": "In patients with symptomatic lower-extremity PAD (and especially after lower-extremity revascularisation) without high bleeding risk, dual pathway inhibition with vascular-dose rivaroxaban 2.5 mg twice daily plus low-dose aspirin (75–100 mg daily) significantly reduced both MACE and major adverse limb events (acute limb ischaemia and major amputation) in COMPASS and VOYAGER PAD. Both the 2024 ESC PAAD (Class IIa) and 2024 ACC/AHA PAD (Class I after revascularisation / Class I in symptomatic PAD) guidelines strongly endorse this regimen.",
    "clinicalReasoning": "Prescribe dual-pathway inhibition (rivaroxaban 2.5 mg BID + low-dose aspirin) in non-HBR symptomatic PAD and post-revascularisation. COMPASS & VOYAGER PAD: vascular-dose rivaroxaban (2.5 mg BID) + aspirin 81–100 mg daily is the premier antithrombotic strategy to prevent acute limb ischaemia and major amputation in non-HBR PAD.",
    "clinicalManagementImplications": "COMPASS & VOYAGER PAD: vascular-dose rivaroxaban (2.5 mg BID) + aspirin 81–100 mg daily is the premier antithrombotic strategy to prevent acute limb ischaemia and major amputation in non-HBR PAD. (2024 ESC Guidelines for peripheral arterial and aortic diseases; 2024 ACC/AHA PAD Guideline; COMPASS Trial).",
    "examinationPearl": "COMPASS & VOYAGER PAD: vascular-dose rivaroxaban (2.5 mg BID) + aspirin 81–100 mg daily is the premier antithrombotic strategy to prevent acute limb ischaemia and major amputation in non-HBR PAD.",
    "commonExaminationTrap": "Full-intensity warfarin plus antiplatelet therapy causes prohibitive major bleeding without net benefit in chronic PAD.",
    "guidelineIds": [
      {
        "id": "esc-2024-paad"
      },
      {
        "id": "acc-aha-2024-pad"
      }
    ],
    "trialIds": [
      "trial-compass"
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0937",
    "batchId": "phase-7a-batch-19",
    "title": "Modified WHO Class IV contraindications to pregnancy (severe pulmonary arterial hypertension)",
    "category": "Cardiovascular disease in pregnancy",
    "subcategory": "Modified WHO Class IV contraindications to pregnancy (severe pulmonary arterial hypertension)",
    "learningObjective": "Classify pulmonary arterial hypertension as mWHO Class IV and provide evidence-based preconception counselling and teratogen awareness.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Risk stratification",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 28-year-old woman with idiopathic pulmonary arterial hypertension (mean pulmonary artery pressure 52 mmHg, PVR 8.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 28-year-old woman with idiopathic pulmonary arterial hypertension (mean pulmonary artery pressure 52 mmHg, PVR 8.5 Wood units, NYHA class III on macitentan and tadalafil) attends a preconception cardiology clinic wishing to become pregnant. How is her maternal cardiovascular risk classified under the modified WHO (mWHO) classification, and what is the guideline-recommended preconception counsel?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Modified WHO Class IV contraindications to pregnancy (severe pulmonary arterial hypertension) (2025 ESC Guidelines for the management of cardiovascular diseases during pregnancy)",
        "abnormal": true
      }
    ],
    "options": [
      "mWHO Class I — no increased maternal mortality; proceed with routine obstetric care",
      "mWHO Class II — mild risk; continue macitentan throughout pregnancy without modification",
      "mWHO Class II–III — moderate risk; perform routine elective vaginal delivery at 40 weeks",
      "mWHO Class IV — extremely high risk of maternal mortality or severe morbidity; pregnancy is contraindicated (strongly advised against), and if pregnancy occurs, termination should be discussed with multidisciplinary Pregnancy Heart Team care",
      "mWHO Class III — replace tadalafil with bosentan during the first trimester as teratogen-safe therapy"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Pulmonary arterial hypertension of any cause carries one of the highest maternal mortality rates in cardiovascular medicine (historically 16–30% even in modern series) due to fixed elevated PVR inability to accommodate gestational plasma volume expansion and postpartum autotransfusion, leading to acute RV failure and circulatory collapse. Under the 2025 ESC Pregnancy Guidelines, PAH is classified as mWHO Class IV (extremely high risk: pregnancy contraindicated/strongly advised against; reliable contraception required; endothelin receptor antagonists like macitentan/bosentan are strictly teratogenic).",
    "incorrectOptionExplanations": {
      "0": "mWHO Class I applies to minor uncomplicated lesions such as mild pulmonary stenosis or successfully repaired simple shunts.",
      "1": "PAH is mWHO Class IV, and macitentan (an endothelin receptor antagonist) is strongly teratogenic and contraindicated in pregnancy.",
      "2": "PAH is not moderate risk, and prolonged Valsalva during vaginal delivery can precipitate catastrophic RV collapse.",
      "4": "Bosentan, like all endothelin receptor antagonists, is highly teratogenic and contraindicated in pregnancy."
    },
    "pathophysiology": "Pulmonary arterial hypertension of any cause carries one of the highest maternal mortality rates in cardiovascular medicine (historically 16–30% even in modern series) due to fixed elevated PVR inability to accommodate gestational plasma volume expansion and postpartum autotransfusion, leading to acute RV failure and circulatory collapse. Under the 2025 ESC Pregnancy Guidelines, PAH is classified as mWHO Class IV (extremely high risk: pregnancy contraindicated/strongly advised against; reliable contraception required; endothelin receptor antagonists like macitentan/bosentan are strictly teratogenic).",
    "clinicalReasoning": "Classify pulmonary arterial hypertension as mWHO Class IV and provide evidence-based preconception counselling and teratogen awareness. Remember the classic mWHO Class IV (pregnancy contraindicated) conditions: PAH of any cause, severe systemic ventricular dysfunction (LVEF <30% or NYHA III–IV), prior PPCM with residual LV impairment, severe symptomatic AS/MS, and severe Marfan/Loeys-Dietz aortopathy.",
    "clinicalManagementImplications": "Remember the classic mWHO Class IV (pregnancy contraindicated) conditions: PAH of any cause, severe systemic ventricular dysfunction (LVEF <30% or NYHA III–IV), prior PPCM with residual LV impairment, severe symptomatic AS/MS, and severe Marfan/Loeys-Dietz aortopathy. (2025 ESC Guidelines for the management of cardiovascular diseases during pregnancy).",
    "examinationPearl": "Remember the classic mWHO Class IV (pregnancy contraindicated) conditions: PAH of any cause, severe systemic ventricular dysfunction (LVEF <30% or NYHA III–IV), prior PPCM with residual LV impairment, severe symptomatic AS/MS, and severe Marfan/Loeys-Dietz aortopathy.",
    "commonExaminationTrap": "mWHO Class I applies to minor uncomplicated lesions such as mild pulmonary stenosis or successfully repaired simple shunts.",
    "guidelineIds": [
      {
        "id": "esc-2025-pregnancy"
      },
      {
        "id": "aha-2020-pregnancy-statement"
      },
      {
        "id": "esc-ers-2022-ph"
      }
    ]
  }),
];
