import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_20C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    "id": "GC-0975",
    "batchId": "phase-7a-batch-20",
    "title": "Inclisiran mechanism of action and dosing schedule",
    "category": "Preventive cardiology and dyslipidaemia",
    "subcategory": "Inclisiran mechanism of action and dosing schedule",
    "learningObjective": "Distinguish inclisiran (PCSK9 siRNA, biannual maintenance dosing) from anti-PCSK9 monoclonal antibodies.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 59-year-old man with heterozygous familial hypercholesterolaemia and prior anterior MI has an LDL-C of 2.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 59-year-old man with heterozygous familial hypercholesterolaemia and prior anterior MI has an LDL-C of 2.6 mmol/L (101 mg/dL) despite rosuvastatin 40 mg daily plus ezetimibe 10 mg daily. He struggles with remembering fortnightly self-injections and prefers a clinic-administered agent with infrequent dosing. Which pharmacological agent silences hepatic PCSK9 mRNA translation via small interfering RNA (siRNA) and maintains ~50% LDL-C lowering with twice-yearly maintenance dosing?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Inclisiran mechanism of action and dosing schedule (2025 ESC/EAS Focused Update on Dyslipidaemias; 2022 ACC Nonstatin ECDP)",
        "abnormal": true
      }
    ],
    "options": [
      "Evolocumab administered subcutaneously every 2 weeks",
      "Alirocumab administered subcutaneously every 2 weeks",
      "Evinacumab targeting angiopoietin-like 3 every 4 weeks",
      "Icosapent ethyl 2 g orally twice daily",
      "Inclisiran administered subcutaneously at baseline, month 3, and every 6 months thereafter"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Inclisiran is a GalNAc-conjugated small interfering RNA (siRNA) selectively taken up by hepatocytes, where it engages the RNA-induced silencing complex (RISC) to cleave PCSK9 mRNA and suppress intracellular PCSK9 synthesis. This increases hepatic LDL-receptor recycling and lowers LDL-C by ~50% with subcutaneous administration at day 1, month 3, and every 6 months thereafter (ORION-10/11), offering an adherence advantage over biweekly/monthly anti-PCSK9 monoclonal antibodies (evolocumab, alirocumab).",
    "incorrectOptionExplanations": {
      "0": "Evolocumab is a monoclonal antibody binding extracellular PCSK9, dosed every 2 weeks (140 mg) or monthly (420 mg), not an siRNA.",
      "1": "Alirocumab is a monoclonal antibody dosed every 2 or 4 weeks, not an siRNA.",
      "2": "Evinacumab is an intravenous anti-ANGPTL3 monoclonal antibody approved primarily for homozygous familial hypercholesterolaemia.",
      "3": "Icosapent ethyl is a purified EPA omega-3 fatty acid used for hypertriglyceridaemia (REDUCE-IT), not PCSK9 silencing."
    },
    "pathophysiology": "Inclisiran is a GalNAc-conjugated small interfering RNA (siRNA) selectively taken up by hepatocytes, where it engages the RNA-induced silencing complex (RISC) to cleave PCSK9 mRNA and suppress intracellular PCSK9 synthesis. This increases hepatic LDL-receptor recycling and lowers LDL-C by ~50% with subcutaneous administration at day 1, month 3, and every 6 months thereafter (ORION-10/11), offering an adherence advantage over biweekly/monthly anti-PCSK9 monoclonal antibodies (evolocumab, alirocumab).",
    "clinicalReasoning": "Distinguish inclisiran (PCSK9 siRNA, biannual maintenance dosing) from anti-PCSK9 monoclonal antibodies. Inclisiran targets hepatic PCSK9 mRNA via GalNAc-siRNA (dosed day 1, month 3, then every 6 months), achieving ~50% LDL-C reduction ideal for adherence-challenged high-risk patients.",
    "clinicalManagementImplications": "Inclisiran targets hepatic PCSK9 mRNA via GalNAc-siRNA (dosed day 1, month 3, then every 6 months), achieving ~50% LDL-C reduction ideal for adherence-challenged high-risk patients. (2025 ESC/EAS Focused Update on Dyslipidaemias; 2022 ACC Nonstatin ECDP).",
    "examinationPearl": "Inclisiran targets hepatic PCSK9 mRNA via GalNAc-siRNA (dosed day 1, month 3, then every 6 months), achieving ~50% LDL-C reduction ideal for adherence-challenged high-risk patients.",
    "commonExaminationTrap": "Evolocumab is a monoclonal antibody binding extracellular PCSK9, dosed every 2 weeks (140 mg) or monthly (420 mg), not an siRNA.",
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
    "id": "GC-0976",
    "batchId": "phase-7a-batch-20",
    "title": "Icosapent ethyl (REDUCE-IT) versus mixed EPA/DHA omega-3 fatty acids",
    "category": "Preventive cardiology and dyslipidaemia",
    "subcategory": "Icosapent ethyl (REDUCE-IT) versus mixed EPA/DHA omega-3 fatty acids",
    "learningObjective": "Differentiate prescription purified icosapent ethyl (REDUCE-IT) from neutral mixed EPA/DHA omega-3 preparations and fibrates.",
    "difficulty": "Advanced",
    "questionType": "Landmark trial interpretation",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 64-year-old man with type 2 diabetes mellitus and prior coronary stenting takes atorvastatin 80 mg daily.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 64-year-old man with type 2 diabetes mellitus and prior coronary stenting takes atorvastatin 80 mg daily. His LDL-C is well controlled at 1.3 mmol/L (50 mg/dL), but fasting triglycerides remain persistently elevated at 2.8 mmol/L (248 mg/dL). He asks whether he should purchase over-the-counter fish oil capsules (mixed EPA + DHA) or start prescription icosapent ethyl. Which evidence-based statement accurately guides therapy for persistent hypertriglyceridaemia on statin therapy?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Icosapent ethyl (REDUCE-IT) versus mixed EPA/DHA omega-3 fatty acids (2025 ESC/EAS Dyslipidaemias Update; 2023 ESC Diabetes Guidelines; REDUCE-IT & STRENGTH Trials)",
        "abnormal": true
      }
    ],
    "options": [
      "Prescription icosapent ethyl 2 g twice daily (purified EPA) significantly reduced MACE in REDUCE-IT (with monitoring for a small increase in atrial fibrillation and bleeding), whereas mixed EPA/DHA formulations failed to reduce events in STRENGTH",
      "Over-the-counter mixed EPA/DHA fish oil capsules have identical 25% MACE reduction to icosapent ethyl and are Class I recommended",
      "Fenofibrate added to high-intensity statin reduced cardiovascular mortality by 30% in PROMINENT",
      "Niacin 2 g daily is superior to icosapent ethyl for triglyceride-driven MACE reduction",
      "Triglycerides of 2.8 mmol/L require immediate plasmapheresis to prevent pancreatitis"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "In REDUCE-IT, high-dose purified eicosapentaenoic acid (icosapent ethyl 2 g twice daily) added to statin therapy in patients with established ASCVD or diabetes + additional risk factors and fasting triglycerides 1.5–5.6 mmol/L (135–499 mg/dL) reduced 5-point MACE by 25% (HR 0.75), with a modest increase in hospitalisation for atrial fibrillation and minor bleeding. Conversely, mixed omega-3 carboxylic acids (EPA + DHA) in STRENGTH and pemafibrate in PROMINENT showed zero cardiovascular event reduction.",
    "incorrectOptionExplanations": {
      "1": "Mixed EPA/DHA formulations showed no cardiovascular benefit in STRENGTH or VITAL and are NOT interchangeable with icosapent ethyl.",
      "2": "Pemafibrate in PROMINENT lowered triglycerides by 26% yet failed to reduce MACE.",
      "3": "Niacin failed to reduce MACE in AIM-HIGH and HPS2-THRIVE while increasing adverse events.",
      "4": "Acute pancreatitis risk rises markedly when triglycerides exceed 10 mmol/L (~885–1,000 mg/dL), not 2.8 mmol/L."
    },
    "pathophysiology": "In REDUCE-IT, high-dose purified eicosapentaenoic acid (icosapent ethyl 2 g twice daily) added to statin therapy in patients with established ASCVD or diabetes + additional risk factors and fasting triglycerides 1.5–5.6 mmol/L (135–499 mg/dL) reduced 5-point MACE by 25% (HR 0.75), with a modest increase in hospitalisation for atrial fibrillation and minor bleeding. Conversely, mixed omega-3 carboxylic acids (EPA + DHA) in STRENGTH and pemafibrate in PROMINENT showed zero cardiovascular event reduction.",
    "clinicalReasoning": "Differentiate prescription purified icosapent ethyl (REDUCE-IT) from neutral mixed EPA/DHA omega-3 preparations and fibrates. Purified EPA (icosapent ethyl 2 g BID) reduced MACE by 25% in REDUCE-IT (watch for slightly higher AF risk); mixed EPA/DHA fish oil (STRENGTH) and fibrates (PROMINENT) did not.",
    "clinicalManagementImplications": "Purified EPA (icosapent ethyl 2 g BID) reduced MACE by 25% in REDUCE-IT (watch for slightly higher AF risk); mixed EPA/DHA fish oil (STRENGTH) and fibrates (PROMINENT) did not. (2025 ESC/EAS Dyslipidaemias Update; 2023 ESC Diabetes Guidelines; REDUCE-IT & STRENGTH Trials).",
    "examinationPearl": "Purified EPA (icosapent ethyl 2 g BID) reduced MACE by 25% in REDUCE-IT (watch for slightly higher AF risk); mixed EPA/DHA fish oil (STRENGTH) and fibrates (PROMINENT) did not.",
    "commonExaminationTrap": "Mixed EPA/DHA formulations showed no cardiovascular benefit in STRENGTH or VITAL and are NOT interchangeable with icosapent ethyl.",
    "guidelineIds": [
      {
        "id": "esc-eas-2025-dyslipidaemias"
      },
      {
        "id": "esc-2023-diabetes-cvd"
      },
      {
        "id": "acc-2022-nonstatin-ecdp"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0977",
    "batchId": "phase-7a-batch-20",
    "title": "Coronary artery calcium score of zero (\"power of zero\") in borderline primary prevention",
    "category": "Preventive cardiology and dyslipidaemia",
    "subcategory": "Coronary artery calcium score of zero (\"power of zero\") in borderline primary prevention",
    "learningObjective": "Use a CAC score of 0 to down-reclassify statin decisions in selected intermediate-risk primary-prevention adults.",
    "difficulty": "Foundation",
    "questionType": "Risk stratification",
    "guidelineFramework": "ACC/AHA",
    "estimatedTimeSec": 75,
    "patientDemographics": "A 56-year-old asymptomatic, non-smoking, non-diabetic woman with no family history of premature CAD has an estimated 10-year ASCVD risk of 7.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 56-year-old asymptomatic, non-smoking, non-diabetic woman with no family history of premature CAD has an estimated 10-year ASCVD risk of 7.8% (intermediate risk) and LDL-C of 3.4 mmol/L (132 mg/dL). She is reluctant to start lifelong statin therapy without further risk clarification. A non-contrast ECG-gated cardiac CT yields a coronary artery calcium (CAC) score of 0 Agatston units. How should a CAC score of 0 be applied to primary-prevention statin decision-making in this patient?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Coronary artery calcium score of zero (\"power of zero\") in borderline primary prevention (2018 AHA/ACC Cholesterol Guideline; 2019 ACC/AHA Primary Prevention Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "A CAC score of 0 mandates immediate high-intensity statin plus PCSK9 inhibitor",
      "A CAC score of 0 is invalid in women and must be followed by invasive coronary angiography",
      "A CAC score of 0 guarantees lifelong immunity from atherosclerosis so lifestyle measures are unnecessary",
      "A CAC score of 0 down-reclassifies her 10-year ASCVD risk substantially below the statin treatment threshold, making it reasonable to withhold or defer statin therapy and reassess in 5 years while maintaining healthy lifestyle",
      "A CAC score of 0 mandates low-dose aspirin 100 mg daily instead of a statin"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "In asymptomatic intermediate-risk adults (10-year ASCVD risk 7.5% to <20%) without diabetes, active smoking, or strong premature family history, a CAC score of 0 carries an exceptionally low 10-year event rate (<3–5%, the \"power of zero\"). Both the 2018 AHA/ACC Cholesterol Guideline and 2019 ACC/AHA Primary Prevention Guideline state it is reasonable (Class IIa) to withhold or delay statin therapy and reassess in 5–10 years, provided high-risk exclusions (diabetes, active smoking, premature family history, LDL-C >=190 mg/dL) are absent.",
    "incorrectOptionExplanations": {
      "0": "CAC = 0 lowers estimated risk rather than triggering aggressive dual lipid therapy.",
      "1": "CAC scoring is well validated in both women and men; invasive angiography has no role in asymptomatic screening.",
      "2": "Non-calcified plaque can still develop later, so lifestyle modification and 5-year reassessment remain important.",
      "4": "Primary-prevention aspirin has an unfavourable bleeding-to-benefit ratio, especially when CAC = 0."
    },
    "pathophysiology": "In asymptomatic intermediate-risk adults (10-year ASCVD risk 7.5% to <20%) without diabetes, active smoking, or strong premature family history, a CAC score of 0 carries an exceptionally low 10-year event rate (<3–5%, the \"power of zero\"). Both the 2018 AHA/ACC Cholesterol Guideline and 2019 ACC/AHA Primary Prevention Guideline state it is reasonable (Class IIa) to withhold or delay statin therapy and reassess in 5–10 years, provided high-risk exclusions (diabetes, active smoking, premature family history, LDL-C >=190 mg/dL) are absent.",
    "clinicalReasoning": "Use a CAC score of 0 to down-reclassify statin decisions in selected intermediate-risk primary-prevention adults. The \"Power of Zero\" (CAC = 0) lets you safely defer statins in borderline/intermediate-risk patients — EXCEPT do not use CAC = 0 to withhold statins in active smokers, diabetics, or strong premature family ASCVD.",
    "clinicalManagementImplications": "The \"Power of Zero\" (CAC = 0) lets you safely defer statins in borderline/intermediate-risk patients — EXCEPT do not use CAC = 0 to withhold statins in active smokers, diabetics, or strong premature family ASCVD. (2018 AHA/ACC Cholesterol Guideline; 2019 ACC/AHA Primary Prevention Guideline).",
    "examinationPearl": "The \"Power of Zero\" (CAC = 0) lets you safely defer statins in borderline/intermediate-risk patients — EXCEPT do not use CAC = 0 to withhold statins in active smokers, diabetics, or strong premature family ASCVD.",
    "commonExaminationTrap": "CAC = 0 lowers estimated risk rather than triggering aggressive dual lipid therapy.",
    "guidelineIds": [
      {
        "id": "aha-acc-2018-cholesterol"
      },
      {
        "id": "acc-aha-2019-primary-prevention"
      },
      {
        "id": "scct-2021-plaque-cac-consensus"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0978",
    "batchId": "phase-7a-batch-20",
    "title": "Renal denervation eligibility in resistant hypertension (2024 ESC Guidelines)",
    "category": "Hypertension",
    "subcategory": "Renal denervation eligibility in resistant hypertension (2024 ESC Guidelines)",
    "learningObjective": "Identify patient eligibility criteria for catheter-based renal denervation in confirmed true resistant hypertension.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Guideline indication",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 57-year-old man has confirmed true resistant hypertension (24-hour ambulatory BP 156/94 mmHg) despite verified adherence (witnessed dosing) to amlodipine 10 mg, valsartan 320 mg, indapamide 2.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 57-year-old man has confirmed true resistant hypertension (24-hour ambulatory BP 156/94 mmHg) despite verified adherence (witnessed dosing) to amlodipine 10 mg, valsartan 320 mg, indapamide 2.5 mg, and spironolactone 50 mg daily. Secondary causes (primary aldosteronism, phaeochromocytoma, Cushing syndrome, renal artery stenosis, obstructive sleep apnoea) have been excluded. His eGFR is 74 mL/min/1.73m2 and renal CTA shows normal bilateral single main renal arteries. Which device-based option may be considered (Class IIb) at an experienced medium-to-high-volume hypertension centre following multidisciplinary shared decision-making under the 2024 ESC Hypertension Guidelines?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Renal denervation eligibility in resistant hypertension (2024 ESC Guidelines) (2024 ESC Guidelines for the management of elevated blood pressure and hypertension)",
        "abnormal": true
      }
    ],
    "options": [
      "Bilateral surgical nephrectomy",
      "Implantation of a permanent atrial pacemaker set to 40 bpm",
      "Catheter-based renal sympathetic denervation (radiofrequency or ultrasound)",
      "Empirical bilateral renal artery stenting despite absence of stenosis",
      "Routine thoracic sympathectomy via open thoracotomy"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "Following sham-controlled randomised trials (SPYRAL HTN-ON/OFF MED, RADIANCE-HTN SOLO/TRIO/II) proving safe, modest-to-moderate sustained BP reductions (~5–8 mmHg office SBP), the 2024 ESC Hypertension Guidelines endorse catheter-based renal denervation as a Class IIb option at experienced medium-to-high-volume centres after multidisciplinary assessment and shared decision-making in patients with true resistant hypertension uncontrolled on >=3 drugs (or high-risk patients intolerant to multiple drugs) provided eGFR >=40 mL/min/1.73m2 and secondary causes/anatomical exclusions are ruled out.",
    "incorrectOptionExplanations": {
      "0": "Nephrectomy is absurd and causes end-stage renal disease.",
      "1": "Bradycardia pacing does not treat resistant systemic hypertension.",
      "3": "Renal stenting is ineffective even for most atherosclerotic stenoses (CORAL/ASTRAL) and has zero role in normal renal arteries.",
      "4": "Open surgical sympathectomy has been obsolete for decades due to severe morbidity."
    },
    "pathophysiology": "Following sham-controlled randomised trials (SPYRAL HTN-ON/OFF MED, RADIANCE-HTN SOLO/TRIO/II) proving safe, modest-to-moderate sustained BP reductions (~5–8 mmHg office SBP), the 2024 ESC Hypertension Guidelines endorse catheter-based renal denervation as a Class IIb option at experienced medium-to-high-volume centres after multidisciplinary assessment and shared decision-making in patients with true resistant hypertension uncontrolled on >=3 drugs (or high-risk patients intolerant to multiple drugs) provided eGFR >=40 mL/min/1.73m2 and secondary causes/anatomical exclusions are ruled out.",
    "clinicalReasoning": "Identify patient eligibility criteria for catheter-based renal denervation in confirmed true resistant hypertension. Before considering renal denervation (2024 ESC Class IIb), confirm true adherence on >=3 drugs (including diuretic/MRA), exclude secondary hypertension via ABPM/workup, and verify eGFR >=40 mL/min/1.73m2.",
    "clinicalManagementImplications": "Before considering renal denervation (2024 ESC Class IIb), confirm true adherence on >=3 drugs (including diuretic/MRA), exclude secondary hypertension via ABPM/workup, and verify eGFR >=40 mL/min/1.73m2. (2024 ESC Guidelines for the management of elevated blood pressure and hypertension).",
    "examinationPearl": "Before considering renal denervation (2024 ESC Class IIb), confirm true adherence on >=3 drugs (including diuretic/MRA), exclude secondary hypertension via ABPM/workup, and verify eGFR >=40 mL/min/1.73m2.",
    "commonExaminationTrap": "Nephrectomy is absurd and causes end-stage renal disease.",
    "guidelineIds": [
      {
        "id": "esc-2024-htn"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0979",
    "batchId": "phase-7a-batch-20",
    "title": "Sotatercept (activin signalling inhibitor) in symptomatic pulmonary arterial hypertension",
    "category": "Pulmonary hypertension",
    "subcategory": "Sotatercept (activin signalling inhibitor) in symptomatic pulmonary arterial hypertension",
    "learningObjective": "Describe the fourth PAH therapeutic pathway targeted by sotatercept and its key laboratory monitoring requirements.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 44-year-old woman with idiopathic pulmonary arterial hypertension remains at intermediate-low/intermediate-high risk (WHO functional class III, 6-minute walk distance 345 m, NT-proBNP 1,180 pg/mL, PVR 7.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 44-year-old woman with idiopathic pulmonary arterial hypertension remains at intermediate-low/intermediate-high risk (WHO functional class III, 6-minute walk distance 345 m, NT-proBNP 1,180 pg/mL, PVR 7.8 Wood units) despite stable background triple vasodilator therapy (macitentan, tadalafil, and selexipag). Which novel fourth-pathway disease-modifying therapy targeting the TGF-beta / BMPR2–activin proliferative balance demonstrated major improvements in 6-minute walk distance, PVR, and time to clinical worsening in the STELLAR trial?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Sotatercept (activin signalling inhibitor) in symptomatic pulmonary arterial hypertension (2024 7th World Symposium on Pulmonary Hypertension (WSPH); STELLAR Trial)",
        "abnormal": true
      }
    ],
    "options": [
      "Riociguat added concurrently on top of tadalafil",
      "Sacubitril/valsartan combined with ivabradine",
      "Oral colchicine 0.5 mg daily",
      "High-dose nifedipine without acute vasoreactivity testing",
      "Subcutaneous sotatercept (an activin receptor type IIA-Fc fusion protein trapping activin ligands), monitoring haemoglobin and platelets"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Sotatercept is a first-in-class activin signalling inhibitor (ActRIIA-Fc fusion ligand trap) that rebalances anti-proliferative BMPR2 signalling against pro-proliferative activin/GDF signalling in remodelled pulmonary arterioles. In the Phase 3 STELLAR trial (and incorporated into the 2024 7th World Symposium on Pulmonary Hypertension treatment algorithm), adding subcutaneous sotatercept every 3 weeks on top of background PAH therapy increased 6MWD by +40.8 m, dramatically lowered PVR and NT-proBNP, and reduced clinical worsening by 84%, requiring monitoring for erythrocytosis (elevated haemoglobin), thrombocytopenia, epistaxis/telangiectasia, and bleeding.",
    "incorrectOptionExplanations": {
      "0": "Combining riociguat (sGC stimulator) with a PDE-5 inhibitor (tadalafil) is strictly contraindicated (Class III Harm — PATENT PLUS) due to severe hypotension.",
      "1": "Sacubitril/valsartan and ivabradine are not PAH disease-modifying therapies.",
      "2": "Colchicine has no proven role in Group 1 PAH.",
      "3": "Calcium channel blockers are strictly restricted to the <10% of idiopathic/heritable/drug-induced PAH patients who demonstrate positive acute vasoreactivity during RHC."
    },
    "pathophysiology": "Sotatercept is a first-in-class activin signalling inhibitor (ActRIIA-Fc fusion ligand trap) that rebalances anti-proliferative BMPR2 signalling against pro-proliferative activin/GDF signalling in remodelled pulmonary arterioles. In the Phase 3 STELLAR trial (and incorporated into the 2024 7th World Symposium on Pulmonary Hypertension treatment algorithm), adding subcutaneous sotatercept every 3 weeks on top of background PAH therapy increased 6MWD by +40.8 m, dramatically lowered PVR and NT-proBNP, and reduced clinical worsening by 84%, requiring monitoring for erythrocytosis (elevated haemoglobin), thrombocytopenia, epistaxis/telangiectasia, and bleeding.",
    "clinicalReasoning": "Describe the fourth PAH therapeutic pathway targeted by sotatercept and its key laboratory monitoring requirements. Sotatercept introduces the 4th PAH pathway (BMPR2/activin signalling) alongside endothelin, nitric oxide, and prostacyclin — always monitor haemoglobin (erythrocytosis) and platelets, and NEVER combine riociguat with PDE-5 inhibitors.",
    "clinicalManagementImplications": "Sotatercept introduces the 4th PAH pathway (BMPR2/activin signalling) alongside endothelin, nitric oxide, and prostacyclin — always monitor haemoglobin (erythrocytosis) and platelets, and NEVER combine riociguat with PDE-5 inhibitors. (2024 7th World Symposium on Pulmonary Hypertension (WSPH); STELLAR Trial).",
    "examinationPearl": "Sotatercept introduces the 4th PAH pathway (BMPR2/activin signalling) alongside endothelin, nitric oxide, and prostacyclin — always monitor haemoglobin (erythrocytosis) and platelets, and NEVER combine riociguat with PDE-5 inhibitors.",
    "commonExaminationTrap": "Combining riociguat (sGC stimulator) with a PDE-5 inhibitor (tadalafil) is strictly contraindicated (Class III Harm — PATENT PLUS) due to severe hypotension.",
    "guidelineIds": [
      {
        "id": "wsph-2024-ph-definition-classification"
      },
      {
        "id": "esc-ers-2022-ph"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0980",
    "batchId": "phase-7a-batch-20",
    "title": "Aortic coarctation diagnosis and hypertension intervention threshold in adults",
    "category": "Adult congenital heart disease",
    "subcategory": "Aortic coarctation diagnosis and hypertension intervention threshold in adults",
    "learningObjective": "Apply intervention thresholds and select transcatheter covered stenting for adult native aortic coarctation.",
    "difficulty": "Advanced",
    "questionType": "Guideline indication",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 26-year-old man is referred for newly diagnosed hypertension (right brachial BP 162/94 mmHg, left brachial BP 158/92 mmHg, right ankle systolic BP 122 mmHg — upper-to-lower extremity gradient 40 mmHg) with radio-femoral pulse delay and a continuous interscapular murmur.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 26-year-old man is referred for newly diagnosed hypertension (right brachial BP 162/94 mmHg, left brachial BP 158/92 mmHg, right ankle systolic BP 122 mmHg — upper-to-lower extremity gradient 40 mmHg) with radio-femoral pulse delay and a continuous interscapular murmur. Cardiac MRI angiography confirms a discrete juxtaductal aortic coarctation with 65% luminal narrowing, abundant intercostal collaterals, and a bicuspid aortic valve with normal aortic root diameter (34 mm). Which definitive intervention carries a Class I recommendation in the 2020 ESC ACHD Guidelines for this adult with native discrete coarctation and hypertension?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Aortic coarctation diagnosis and hypertension intervention threshold in adults (2020 ESC ACHD Guidelines; 2018 AHA/ACC ACHD Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Antihypertensive medication alone with no mechanical relief of the coarctation",
      "Transcatheter covered stent implantation (preferred when anatomically feasible in adults) to relieve the coarctation gradient, combined with lifelong blood pressure and aortic/intracranial surveillance",
      "Isolated surgical aortic valve replacement despite a normally functioning bicuspid valve",
      "Balloon angioplasty alone without stenting as first-line in all adult native coarctations",
      "No intervention unless upper-to-lower extremity systolic gradient exceeds 80 mmHg"
    ],
    "correctIndex": 1,
    "correctAnswerExplanation": "Under the 2020 ESC ACHD Guidelines, repair of native or recurrent coarctation of the aorta is Class I indicated in hypertensive patients with an increased non-invasive upper-to-lower extremity systolic pressure gradient (>=20 mmHg) confirmed by invasive peak-to-peak gradient >=20 mmHg (or >=50% aortic narrowing relative to the aorta at the diaphragm on MRI/CT even with lower gradient when collateralised). In adults with suitable discrete juxtaductal anatomy, transcatheter stenting (commonly covered stents to minimise aortic wall injury/pseudoaneurysm) is the treatment of first choice, followed by lifelong surveillance for residual/recurrent hypertension, re-coarctation, aortic aneurysm, and bicuspid valvulopathy.",
    "incorrectOptionExplanations": {
      "0": "Medical therapy alone leaves the proximal aorta exposed to chronic severe pressure overload, premature CAD, stroke, and aortic dissection.",
      "2": "A normally functioning bicuspid aortic valve does not warrant surgical replacement.",
      "3": "Plain balloon angioplasty without stenting in adults carries higher rates of aneurysm formation and re-coarctation than primary covered stenting.",
      "4": "The Class I threshold is a gradient >=20 mmHg (or >=50% narrowing at the diaphragm with hypertension), far below 80 mmHg."
    },
    "pathophysiology": "Under the 2020 ESC ACHD Guidelines, repair of native or recurrent coarctation of the aorta is Class I indicated in hypertensive patients with an increased non-invasive upper-to-lower extremity systolic pressure gradient (>=20 mmHg) confirmed by invasive peak-to-peak gradient >=20 mmHg (or >=50% aortic narrowing relative to the aorta at the diaphragm on MRI/CT even with lower gradient when collateralised). In adults with suitable discrete juxtaductal anatomy, transcatheter stenting (commonly covered stents to minimise aortic wall injury/pseudoaneurysm) is the treatment of first choice, followed by lifelong surveillance for residual/recurrent hypertension, re-coarctation, aortic aneurysm, and bicuspid valvulopathy.",
    "clinicalReasoning": "Apply intervention thresholds and select transcatheter covered stenting for adult native aortic coarctation. In adult coarctation of the aorta, >=20 mmHg arm-to-leg gradient with hypertension (or >=50% narrowing) is Class I for covered stenting — and remember to screen for bicuspid aortic valve (present in ~50–70%) and persistent hypertension lifelong.",
    "clinicalManagementImplications": "In adult coarctation of the aorta, >=20 mmHg arm-to-leg gradient with hypertension (or >=50% narrowing) is Class I for covered stenting — and remember to screen for bicuspid aortic valve (present in ~50–70%) and persistent hypertension lifelong. (2020 ESC ACHD Guidelines; 2018 AHA/ACC ACHD Guideline).",
    "examinationPearl": "In adult coarctation of the aorta, >=20 mmHg arm-to-leg gradient with hypertension (or >=50% narrowing) is Class I for covered stenting — and remember to screen for bicuspid aortic valve (present in ~50–70%) and persistent hypertension lifelong.",
    "commonExaminationTrap": "Medical therapy alone leaves the proximal aorta exposed to chronic severe pressure overload, premature CAD, stroke, and aortic dissection.",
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
    "id": "GC-0981",
    "batchId": "phase-7a-batch-20",
    "title": "Fontan circulation protein-losing enteropathy and failing Fontan haemodynamics",
    "category": "Adult congenital heart disease",
    "subcategory": "Fontan circulation protein-losing enteropathy and failing Fontan haemodynamics",
    "learningObjective": "Diagnose Fontan-associated protein-losing enteropathy using stool alpha-1 antitrypsin and prioritise haemodynamic evaluation of the Fontan pathway.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most likely diagnosis",
    "guidelineFramework": "ACC/AHA",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 25-year-old man who underwent lateral-tunnel Fontan palliation in childhood for tricuspid atresia presents with 3 months of chronic watery diarrhoea, severe bilateral leg oedema, ascites, and pleural effusions.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 25-year-old man who underwent lateral-tunnel Fontan palliation in childhood for tricuspid atresia presents with 3 months of chronic watery diarrhoea, severe bilateral leg oedema, ascites, and pleural effusions. Laboratory results reveal serum albumin 2.1 g/dL, total protein 4.0 g/dL, absolute lymphopenia (450/uL), hypocalcaemia, normal urinalysis (no proteinuria), and markedly elevated stool alpha-1 antitrypsin clearance. Which serious Fontan-specific complication has developed, and what underlying haemodynamic derangement drives it?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Fontan circulation protein-losing enteropathy and failing Fontan haemodynamics (2018 AHA/ACC ACHD Guideline; 2020 ESC ACHD Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Protein-losing enteropathy (PLE) driven by chronically elevated systemic venous/Fontan pressure causing intestinal lymphatic congestion and enteric protein leakage; mandates urgent comprehensive haemodynamic catheterisation to exclude correctable Fontan pathway obstruction",
      "Nephrotic syndrome secondary to cyanotic nephropathy",
      "Acute bacterial gastroenteritis unrelated to his Fontan physiology",
      "Hepatic encephalopathy solely from acute viral hepatitis",
      "Coeliac disease triggered by warfarin anticoagulation"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Protein-losing enteropathy (PLE) affects 5–15% of Fontan patients and presents with severe hypoalbuminaemia, oedema, ascites, pleural effusions, chronic diarrhoea, lymphopenia, and elevated faecal alpha-1 antitrypsin without urinary protein loss. It results from chronically elevated systemic venous/central venous pressure (>14–15 mmHg) and low cardiac output impairing thoracic duct lymphatic drainage into the venous system, causing intestinal lymphangiectasia and enteric leakage of protein and lymphocytes. Immediate workup MUST include cardiac catheterisation to rule out treatable Fontan baffle obstruction, branch pulmonary artery stenosis, AV valve regurgitation, or arrhythmias, alongside therapies such as oral budesonide, diuretics, sildenafil, midodrine, fenestration creation, or heart transplantation evaluation.",
    "incorrectOptionExplanations": {
      "1": "Normal urinalysis with zero proteinuria rules out nephrotic syndrome.",
      "2": "Elevated faecal alpha-1 antitrypsin, severe hypoalbuminaemia, lymphopenia, and effusions over 3 months are classic Fontan PLE, not acute viral/bacterial gastroenteritis.",
      "3": "While Fontan-associated liver disease (FALD) coexists, enteric protein loss confirmed by stool alpha-1 antitrypsin specifically diagnoses PLE.",
      "4": "Warfarin does not cause coeliac disease or elevated alpha-1 antitrypsin enteric leakage."
    },
    "pathophysiology": "Protein-losing enteropathy (PLE) affects 5–15% of Fontan patients and presents with severe hypoalbuminaemia, oedema, ascites, pleural effusions, chronic diarrhoea, lymphopenia, and elevated faecal alpha-1 antitrypsin without urinary protein loss. It results from chronically elevated systemic venous/central venous pressure (>14–15 mmHg) and low cardiac output impairing thoracic duct lymphatic drainage into the venous system, causing intestinal lymphangiectasia and enteric leakage of protein and lymphocytes. Immediate workup MUST include cardiac catheterisation to rule out treatable Fontan baffle obstruction, branch pulmonary artery stenosis, AV valve regurgitation, or arrhythmias, alongside therapies such as oral budesonide, diuretics, sildenafil, midodrine, fenestration creation, or heart transplantation evaluation.",
    "clinicalReasoning": "Diagnose Fontan-associated protein-losing enteropathy using stool alpha-1 antitrypsin and prioritise haemodynamic evaluation of the Fontan pathway. In any Fontan patient with oedema, ascites, diarrhoea, hypoalbuminaemia, and lymphopenia, check stool alpha-1 antitrypsin for PLE and catheterise early to hunt for any stentable Fontan pathway obstruction.",
    "clinicalManagementImplications": "In any Fontan patient with oedema, ascites, diarrhoea, hypoalbuminaemia, and lymphopenia, check stool alpha-1 antitrypsin for PLE and catheterise early to hunt for any stentable Fontan pathway obstruction. (2018 AHA/ACC ACHD Guideline; 2020 ESC ACHD Guidelines).",
    "examinationPearl": "In any Fontan patient with oedema, ascites, diarrhoea, hypoalbuminaemia, and lymphopenia, check stool alpha-1 antitrypsin for PLE and catheterise early to hunt for any stentable Fontan pathway obstruction.",
    "commonExaminationTrap": "Normal urinalysis with zero proteinuria rules out nephrotic syndrome.",
    "guidelineIds": [
      {
        "id": "aha-acc-2018-achd"
      },
      {
        "id": "esc-2020-achd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0982",
    "batchId": "phase-7a-batch-20",
    "title": "Transient inflammatory constrictive pericarditis medical trial before pericardiectomy",
    "category": "Pericardial diseases and myocarditis",
    "subcategory": "Transient inflammatory constrictive pericarditis medical trial before pericardiectomy",
    "learningObjective": "Identify reversible transient inflammatory constrictive pericarditis via CRP and pericardial CMR LGE to guide medical therapy before surgery.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 55-year-old man presents 6 weeks after an episode of post-cardiotomy acute pericarditis with new peripheral oedema, elevated JVP, septal bounce, and annulus reversus on echocardiography.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 55-year-old man presents 6 weeks after an episode of post-cardiotomy acute pericarditis with new peripheral oedema, elevated JVP, septal bounce, and annulus reversus on echocardiography. His CRP is elevated at 54 mg/L, and cardiac MRI reveals markedly thickened pericardium (5 mm) with intense pericardial late gadolinium enhancement and high T2 oedema signal, with no pericardial calcification on CT. Which management strategy is recommended as first-line before considering surgical pericardiectomy?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Transient inflammatory constrictive pericarditis medical trial before pericardiectomy (2025 ESC Guidelines for the management of myocarditis and pericardial diseases)",
        "abnormal": true
      }
    ],
    "options": [
      "Immediate total surgical pericardiectomy without trying anti-inflammatory therapy",
      "Observation with loop diuretics alone because constrictive physiology never resolves medically",
      "Immediate pericardiocentesis despite absence of significant effusion",
      "Systemic anticoagulation with warfarin for 6 months",
      "A 2-to-3-month trial of empirical anti-inflammatory therapy (NSAIDs plus colchicine, adding corticosteroids or anti-IL-1 therapy if needed) because active pericardial inflammation/LGE predicts reversible transient constriction"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Transient constrictive pericarditis occurs in ~10–15% of patients with effusive-constrictive or subacute inflammatory pericarditis (typically <3 months duration). Key predictors of reversibility are elevated CRP/ESR, intense pericardial LGE and T2 oedema on CMR, and absence of chronic heavy pericardial calcification on CT. Under the 2025 ESC Pericardial Disease Guidelines, haemodynamically stable patients with active pericardial inflammation should receive a 2–3 month trial of intensive anti-inflammatory therapy (NSAID + colchicine, or corticosteroids / anti-IL-1 therapy) before committing to high-risk surgical pericardiectomy, which is reserved for chronic (>3–6 months) fibrotic/calcific non-inflammatory constriction.",
    "incorrectOptionExplanations": {
      "0": "Operating immediately on inflamed transient constriction exposes the patient to unnecessary 5–10% surgical mortality when medical therapy often achieves complete resolution.",
      "1": "Diuretics relieve congestion transiently but do not resolve active pericardial inflammation.",
      "2": "Pericardiocentesis is unhelpful without a drainable haemodynamically significant effusion.",
      "3": "Anticoagulation risks haemorrhagic pericarditis and does not reverse inflammatory constriction."
    },
    "pathophysiology": "Transient constrictive pericarditis occurs in ~10–15% of patients with effusive-constrictive or subacute inflammatory pericarditis (typically <3 months duration). Key predictors of reversibility are elevated CRP/ESR, intense pericardial LGE and T2 oedema on CMR, and absence of chronic heavy pericardial calcification on CT. Under the 2025 ESC Pericardial Disease Guidelines, haemodynamically stable patients with active pericardial inflammation should receive a 2–3 month trial of intensive anti-inflammatory therapy (NSAID + colchicine, or corticosteroids / anti-IL-1 therapy) before committing to high-risk surgical pericardiectomy, which is reserved for chronic (>3–6 months) fibrotic/calcific non-inflammatory constriction.",
    "clinicalReasoning": "Identify reversible transient inflammatory constrictive pericarditis via CRP and pericardial CMR LGE to guide medical therapy before surgery. Before sending a patient with constrictive physiology to pericardiectomy, check CRP and CMR pericardial LGE: bright LGE + high CRP + no calcium = transient inflammatory constriction that often melts away with anti-inflammatory therapy!",
    "clinicalManagementImplications": "Before sending a patient with constrictive physiology to pericardiectomy, check CRP and CMR pericardial LGE: bright LGE + high CRP + no calcium = transient inflammatory constriction that often melts away with anti-inflammatory therapy! (2025 ESC Guidelines for the management of myocarditis and pericardial diseases).",
    "examinationPearl": "Before sending a patient with constrictive physiology to pericardiectomy, check CRP and CMR pericardial LGE: bright LGE + high CRP + no calcium = transient inflammatory constriction that often melts away with anti-inflammatory therapy!",
    "commonExaminationTrap": "Operating immediately on inflamed transient constriction exposes the patient to unnecessary 5–10% surgical mortality when medical therapy often achieves complete resolution.",
    "guidelineIds": [
      {
        "id": "esc-2025-myo-peri"
      },
      {
        "id": "scmr-2020-standardized-protocols"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0983",
    "batchId": "phase-7a-batch-20",
    "title": "Tuberculous pericarditis adjunctive corticosteroid use",
    "category": "Pericardial diseases and myocarditis",
    "subcategory": "Tuberculous pericarditis adjunctive corticosteroid use",
    "learningObjective": "Manage tuberculous pericarditis with 6-month RIPE therapy and selective adjunctive corticosteroids in HIV-negative patients.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 39-year-old HIV-negative man who recently emigrated from a tuberculosis-endemic region presents with fever, night sweats, weight loss, and a large exudative pericardial effusion causing early tamponade.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 39-year-old HIV-negative man who recently emigrated from a tuberculosis-endemic region presents with fever, night sweats, weight loss, and a large exudative pericardial effusion causing early tamponade. Pericardiocentesis yields lymphocytic straw-coloured fluid with markedly elevated adenosine deaminase (ADA 68 U/L) and positive GeneXpert MTB/RIF PCR without rifampicin resistance. Standard four-drug anti-tuberculous chemotherapy (RIPE) is initiated. Based on the IMPI trial and ESC Pericardial Guidelines, what is the role of adjunctive corticosteroids in HIV-negative tuberculous pericarditis?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Tuberculous pericarditis adjunctive corticosteroid use (2025 ESC Guidelines for the management of myocarditis and pericardial diseases; IMPI Trial)",
        "abnormal": true
      }
    ],
    "options": [
      "Corticosteroids are strictly contraindicated in all patients with tuberculous pericarditis",
      "Adjunctive corticosteroids cure tuberculous pericarditis so anti-TB antibiotics can be shortened to 4 weeks",
      "Intrapericardial bleomycin is preferred over systemic anti-TB therapy",
      "Adjunctive oral prednisolone (tapered over 6 weeks) may be considered in HIV-negative tuberculous pericarditis to reduce the incidence of progression to constrictive pericarditis and hospitalisations (while avoiding steroids in HIV-positive patients due to malignancy risk)",
      "Colchicine monotherapy replaces RIPE chemotherapy in PCR-confirmed TB pericarditis"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "In tuberculous pericarditis (diagnosed via fluid AFB/culture, Xpert MTB/RIF PCR, or high ADA >40 U/L in endemic regions), 6 months of standard RIPE anti-tuberculous chemotherapy is the cornerstone. In the landmark IMPI trial, adjunctive tapered oral prednisolone (6 weeks) did not reduce the primary composite including mortality, but significantly reduced the incidence of constrictive pericarditis by ~44% and hospitalisations — at the cost of increased HIV-associated malignancies (Kaposi sarcoma) in HIV-positive patients. Accordingly, ESC guidelines support considering adjunctive corticosteroids in HIV-negative TB pericarditis (especially effusive-constrictive disease) while avoiding them in HIV-positive patients.",
    "incorrectOptionExplanations": {
      "0": "Corticosteroids are avoided in HIV-positive TB pericarditis (IMPI malignancy signal), NOT universally contraindicated in HIV-negative patients.",
      "1": "Full 6-month anti-tuberculous chemotherapy is mandatory; corticosteroids never shorten antibiotic duration.",
      "2": "Intrapericardial bleomycin/cisplatin is used for malignant neoplastic effusions, not tuberculosis.",
      "4": "Colchicine does not kill Mycobacterium tuberculosis and cannot replace RIPE therapy."
    },
    "pathophysiology": "In tuberculous pericarditis (diagnosed via fluid AFB/culture, Xpert MTB/RIF PCR, or high ADA >40 U/L in endemic regions), 6 months of standard RIPE anti-tuberculous chemotherapy is the cornerstone. In the landmark IMPI trial, adjunctive tapered oral prednisolone (6 weeks) did not reduce the primary composite including mortality, but significantly reduced the incidence of constrictive pericarditis by ~44% and hospitalisations — at the cost of increased HIV-associated malignancies (Kaposi sarcoma) in HIV-positive patients. Accordingly, ESC guidelines support considering adjunctive corticosteroids in HIV-negative TB pericarditis (especially effusive-constrictive disease) while avoiding them in HIV-positive patients.",
    "clinicalReasoning": "Manage tuberculous pericarditis with 6-month RIPE therapy and selective adjunctive corticosteroids in HIV-negative patients. In TB pericarditis (IMPI trial): ALWAYS give 6 months of RIPE; add tapered prednisolone to prevent constriction in HIV-negative patients, but AVOID steroids in HIV-positive patients (Kaposi sarcoma risk).",
    "clinicalManagementImplications": "In TB pericarditis (IMPI trial): ALWAYS give 6 months of RIPE; add tapered prednisolone to prevent constriction in HIV-negative patients, but AVOID steroids in HIV-positive patients (Kaposi sarcoma risk). (2025 ESC Guidelines for the management of myocarditis and pericardial diseases; IMPI Trial).",
    "examinationPearl": "In TB pericarditis (IMPI trial): ALWAYS give 6 months of RIPE; add tapered prednisolone to prevent constriction in HIV-negative patients, but AVOID steroids in HIV-positive patients (Kaposi sarcoma risk).",
    "commonExaminationTrap": "Corticosteroids are avoided in HIV-positive TB pericarditis (IMPI malignancy signal), NOT universally contraindicated in HIV-negative patients.",
    "guidelineIds": [
      {
        "id": "esc-2025-myo-peri"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0984",
    "batchId": "phase-7a-batch-20",
    "title": "Cardiac sarcoidosis diagnosis and corticosteroid plus ICD management",
    "category": "Pericardial diseases and myocarditis",
    "subcategory": "Cardiac sarcoidosis diagnosis and corticosteroid plus ICD management",
    "learningObjective": "Diagnose cardiac sarcoidosis in young/middle-aged adults with AV block and basal septal thinning, initiating immunosuppression plus ICD/CRT-D.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most likely diagnosis",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 47-year-old man with no history of coronary artery disease presents with new-onset complete AV block requiring temporary pacing and recurrent monomorphic ventricular tachycardia.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 47-year-old man with no history of coronary artery disease presents with new-onset complete AV block requiring temporary pacing and recurrent monomorphic ventricular tachycardia. Coronary angiography is normal. Echocardiography reveals LVEF 44% with focal thinning and dyskinesia of the basal interventricular septum. Cardiac 18F-FDG PET (after prolonged high-fat, zero-carbohydrate myocardial suppression diet) shows intense focal patchy FDG uptake in the basal septum and lateral wall alongside hypermetabolic bilateral hilar lymphadenopathy; lymph node EBUS biopsy confirms non-caseating epithelioid granulomas. What is the diagnosis and dual management priority?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Cardiac sarcoidosis diagnosis and corticosteroid plus ICD management (2022 ESC VA/SCD Guidelines; 2023 ESC Cardiomyopathy Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Post-viral dilated cardiomyopathy; implant a single-chamber VVI pacemaker only without immunosuppression",
      "Arrhythmogenic right ventricular cardiomyopathy; prescribe flecainide and defer immunosuppression",
      "Active cardiac sarcoidosis; initiate systemic immunosuppression (corticosteroids with steroid-sparing methotrexate as needed) AND implant a dual-chamber ICD (or CRT-D if high ventricular pacing expected) given complete AV block and sustained VT",
      "Left ventricular non-compaction; anticoagulate with warfarin only",
      "Hypertrophic cardiomyopathy; perform alcohol septal ablation"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "Unexplained high-grade/complete AV block in a young or middle-aged adult (<60 years), basal interventricular septal thinning, sustained ventricular tachycardia, patchy focal myocardial 18F-FDG PET avidity, and biopsy-proven extracardiac non-caseating granulomas establish active cardiac sarcoidosis (HRS / Japanese Circulation Society criteria). Dual management is mandatory: (1) systemic immunosuppression (prednisolone +/- methotrexate) to suppress active granulomatous inflammation, AND (2) ICD implantation (Class I for sustained VT, LVEF <=35%, OR whenever a permanent pacing indication such as complete AV block exists in cardiac sarcoidosis — consider CRT-D if high RV pacing burden with LVEF <=50%).",
    "incorrectOptionExplanations": {
      "0": "Implanting a simple pacemaker without defibrillation capability leaves a cardiac sarcoidosis patient with VT and conduction block unprotected against sudden arrhythmic death.",
      "1": "Basal septal thinning, complete AV block, hilar non-caseating granulomas, and FDG-PET avidity are textbook cardiac sarcoidosis, not ARVC; flecainide is contraindicated.",
      "3": "Non-caseating granulomas and basal septal thinning do not represent LV non-compaction.",
      "4": "Alcohol septal ablation treats obstructive HCM, not basal septal thinning from sarcoidosis."
    },
    "pathophysiology": "Unexplained high-grade/complete AV block in a young or middle-aged adult (<60 years), basal interventricular septal thinning, sustained ventricular tachycardia, patchy focal myocardial 18F-FDG PET avidity, and biopsy-proven extracardiac non-caseating granulomas establish active cardiac sarcoidosis (HRS / Japanese Circulation Society criteria). Dual management is mandatory: (1) systemic immunosuppression (prednisolone +/- methotrexate) to suppress active granulomatous inflammation, AND (2) ICD implantation (Class I for sustained VT, LVEF <=35%, OR whenever a permanent pacing indication such as complete AV block exists in cardiac sarcoidosis — consider CRT-D if high RV pacing burden with LVEF <=50%).",
    "clinicalReasoning": "Diagnose cardiac sarcoidosis in young/middle-aged adults with AV block and basal septal thinning, initiating immunosuppression plus ICD/CRT-D. Think Cardiac Sarcoidosis in any adult <60 with unexplained Mobitz II/complete AV block or basal septal thinning — whenever a cardiac sarcoidosis patient needs a pacemaker, implant an ICD/CRT-D (Class I)!",
    "clinicalManagementImplications": "Think Cardiac Sarcoidosis in any adult <60 with unexplained Mobitz II/complete AV block or basal septal thinning — whenever a cardiac sarcoidosis patient needs a pacemaker, implant an ICD/CRT-D (Class I)! (2022 ESC VA/SCD Guidelines; 2023 ESC Cardiomyopathy Guidelines).",
    "examinationPearl": "Think Cardiac Sarcoidosis in any adult <60 with unexplained Mobitz II/complete AV block or basal septal thinning — whenever a cardiac sarcoidosis patient needs a pacemaker, implant an ICD/CRT-D (Class I)!",
    "commonExaminationTrap": "Implanting a simple pacemaker without defibrillation capability leaves a cardiac sarcoidosis patient with VT and conduction block unprotected against sudden arrhythmic death.",
    "guidelineIds": [
      {
        "id": "esc-2022-va-scd"
      },
      {
        "id": "esc-2023-cardiomyopathies"
      },
      {
        "id": "esc-2025-myo-peri"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0985",
    "batchId": "phase-7a-batch-20",
    "title": "Loeys-Dietz syndrome versus Marfan syndrome prophylactic aortic root surgery thresholds",
    "category": "Aortic and peripheral vascular diseases",
    "subcategory": "Loeys-Dietz syndrome versus Marfan syndrome prophylactic aortic root surgery thresholds",
    "learningObjective": "Compare genotype-specific prophylactic aortic root surgery thresholds across Loeys-Dietz syndrome, Marfan syndrome, and tricuspid degenerative aneurysms.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Guideline indication",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 29-year-old woman with genetically confirmed Loeys-Dietz syndrome carrying a pathogenic TGFBR2 mutation has bifid uvula, hypertelorism, arterial tortuosity, and an aortic root (sinuses of Valsalva) maximal diameter of 43 mm on gated CT angiography (up from 40 mm 1 year ago).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 29-year-old woman with genetically confirmed Loeys-Dietz syndrome carrying a pathogenic TGFBR2 mutation has bifid uvula, hypertelorism, arterial tortuosity, and an aortic root (sinuses of Valsalva) maximal diameter of 43 mm on gated CT angiography (up from 40 mm 1 year ago). She is taking losartan and atenolol. Why do both the 2022 ACC/AHA Aortic Disease and 2024 ESC PAAD Guidelines recommend prophylactic valve-sparing aortic root replacement at a substantially smaller aortic diameter (~40–45 mm) in Loeys-Dietz syndrome than in standard Marfan syndrome (50 mm)?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Loeys-Dietz syndrome versus Marfan syndrome prophylactic aortic root surgery thresholds (2024 ESC Guidelines for peripheral arterial and aortic diseases; 2022 ACC/AHA Aortic Disease Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Because TGFBR1/TGFBR2-associated Loeys-Dietz syndrome carries aggressive early aortic dissection and rupture at much smaller diameters (<45 mm), mandating earlier prophylactic surgical root replacement (typically >=40–45 mm, especially with TGFBR2/rapid growth >=3 mm/year)",
      "Because Loeys-Dietz syndrome exclusively affects the abdominal aorta and spares the aortic root",
      "Because medical beta-blocker therapy is strictly contraindicated in Loeys-Dietz syndrome",
      "Because surgical root replacement is delayed until 60 mm in Loeys-Dietz syndrome",
      "Because endovascular stent grafting (TEVAR) is the Class I first-line elective therapy for aortic root dilatation in genetic aortopathies"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Heritable thoracic aortic diseases differ markedly in dissection risk by genotype: in Marfan syndrome (FBN1), prophylactic root surgery is generally recommended at >=50 mm (or >=45 mm with risk factors such as family history of dissection, rapid growth >=3 mm/yr, severe AR/MR, or desired pregnancy). By contrast, Loeys-Dietz syndrome (TGFBR1, TGFBR2, SMAD3, TGFB2/3) — especially TGFBR1/TGFBR2 mutations — causes catastrophic aortic dissections at small diameters and young ages, prompting prophylactic valve-sparing root replacement at >=40–45 mm (2022 ACC/AHA >=40 mm for high-risk TGFBR2 female/small BSA or >=45 mm; 2024 ESC >=45 mm, or >=40 mm with high-risk features like growth >=3 mm/yr).",
    "incorrectOptionExplanations": {
      "1": "Loeys-Dietz syndrome causes widespread arterial aneurysms including aggressive aortic root dilatation and dissection.",
      "2": "Beta-blockers and ARBs (losartan/irbesartan) are foundational medical therapy to slow root growth in Marfan and Loeys-Dietz syndromes.",
      "3": "Waiting until 60 mm in Loeys-Dietz syndrome would result in fatal aortic dissection.",
      "4": "Open surgical valve-sparing root replacement (David procedure) is standard; TEVAR is generally avoided in genetic connective tissue disorders except as life-saving emergency bridging."
    },
    "pathophysiology": "Heritable thoracic aortic diseases differ markedly in dissection risk by genotype: in Marfan syndrome (FBN1), prophylactic root surgery is generally recommended at >=50 mm (or >=45 mm with risk factors such as family history of dissection, rapid growth >=3 mm/yr, severe AR/MR, or desired pregnancy). By contrast, Loeys-Dietz syndrome (TGFBR1, TGFBR2, SMAD3, TGFB2/3) — especially TGFBR1/TGFBR2 mutations — causes catastrophic aortic dissections at small diameters and young ages, prompting prophylactic valve-sparing root replacement at >=40–45 mm (2022 ACC/AHA >=40 mm for high-risk TGFBR2 female/small BSA or >=45 mm; 2024 ESC >=45 mm, or >=40 mm with high-risk features like growth >=3 mm/yr).",
    "clinicalReasoning": "Compare genotype-specific prophylactic aortic root surgery thresholds across Loeys-Dietz syndrome, Marfan syndrome, and tricuspid degenerative aneurysms. Elective aortic root surgery thresholds: Tricuspid non-syndromic >=55 mm (52 mm at expert centres in low-risk 2024 ESC/50 mm ACC/AHA), Marfan >=50 mm (>=45 mm with risk factors), Loeys-Dietz (TGFBR1/2) >=40–45 mm.",
    "clinicalManagementImplications": "Elective aortic root surgery thresholds: Tricuspid non-syndromic >=55 mm (52 mm at expert centres in low-risk 2024 ESC/50 mm ACC/AHA), Marfan >=50 mm (>=45 mm with risk factors), Loeys-Dietz (TGFBR1/2) >=40–45 mm. (2024 ESC Guidelines for peripheral arterial and aortic diseases; 2022 ACC/AHA Aortic Disease Guideline).",
    "examinationPearl": "Elective aortic root surgery thresholds: Tricuspid non-syndromic >=55 mm (52 mm at expert centres in low-risk 2024 ESC/50 mm ACC/AHA), Marfan >=50 mm (>=45 mm with risk factors), Loeys-Dietz (TGFBR1/2) >=40–45 mm.",
    "commonExaminationTrap": "Loeys-Dietz syndrome causes widespread arterial aneurysms including aggressive aortic root dilatation and dissection.",
    "guidelineIds": [
      {
        "id": "esc-2024-paad"
      },
      {
        "id": "acc-aha-2022-aortic"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0986",
    "batchId": "phase-7a-batch-20",
    "title": "Acute Type A aortic dissection initial impulse control (anti-impulse therapy)",
    "category": "Aortic and peripheral vascular diseases",
    "subcategory": "Acute Type A aortic dissection initial impulse control (anti-impulse therapy)",
    "learningObjective": "Administer IV beta-blocker anti-impulse therapy prior to vasodilators in acute aortic dissection.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate immediate management",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 62-year-old man presents with abrupt tearing interscapular chest pain.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 62-year-old man presents with abrupt tearing interscapular chest pain. CT aortography confirms an acute Stanford Type A aortic dissection extending from the sinotubular junction to the iliac bifurcation without coronary malperfusion. While cardiothoracic surgery prepares the operating theatre for emergent open repair, his BP is 188/104 mmHg and HR is 112/min. Which sequence of intravenous anti-impulse pharmacotherapy is mandatory BEFORE administering any pure vasodilator?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Acute Type A aortic dissection initial impulse control (anti-impulse therapy) (2024 ESC PAAD Guidelines; 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease)",
        "abnormal": true
      }
    ],
    "options": [
      "Administer intravenous hydralazine first to drop systolic BP rapidly, followed by atropine",
      "Administer intravenous sodium nitroprusside monotherapy immediately without beta-blockade",
      "Administer intravenous heparin bolus and aspirin 300 mg to prevent false-lumen thrombosis",
      "Administer intravenous norepinephrine to maintain systolic BP >160 mmHg",
      "Initiate intravenous beta-blocker (esmolol or labetalol) FIRST to reduce heart rate (<60 bpm) and dP/dt, adding an intravenous vasodilator (nicardipine or clevidipine) ONLY after rate control if systolic BP remains >100–120 mmHg, alongside IV opioid analgesia"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "In acute aortic dissection, aortic wall propagation stress is driven by ventricular ejection shear force (dP/dt) as much as absolute blood pressure. Administering a pure vasodilator (nitroprusside, hydralazine, nicardipine) BEFORE beta-blockade triggers reflex sympathetic tachycardia and increased LV dP/dt, tearing the dissection flap further. Both 2024 ESC PAAD and 2022 ACC/AHA Aortic guidelines mandate IV beta-blockade FIRST (esmolol or labetalol, targeting HR <=60 bpm) plus IV opiate analgesia, adding IV nicardipine/clevidipine only afterwards if SBP remains >100–120 mmHg, while expediting emergent open surgical repair for Type A dissection.",
    "incorrectOptionExplanations": {
      "0": "Hydralazine causes unpredictable BP drops and marked reflex tachycardia/elevated dP/dt, worsening dissection propagation.",
      "1": "Unopposed nitroprusside before beta-blockade induces reflex tachycardia and increases aortic shear stress.",
      "2": "Anticoagulation and antiplatelet loading are strictly contraindicated in acute aortic dissection as they worsen rupture and operative haemorrhage.",
      "3": "Vasopressors worsen wall tension and false-lumen extension when BP is already 188/104 mmHg."
    },
    "pathophysiology": "In acute aortic dissection, aortic wall propagation stress is driven by ventricular ejection shear force (dP/dt) as much as absolute blood pressure. Administering a pure vasodilator (nitroprusside, hydralazine, nicardipine) BEFORE beta-blockade triggers reflex sympathetic tachycardia and increased LV dP/dt, tearing the dissection flap further. Both 2024 ESC PAAD and 2022 ACC/AHA Aortic guidelines mandate IV beta-blockade FIRST (esmolol or labetalol, targeting HR <=60 bpm) plus IV opiate analgesia, adding IV nicardipine/clevidipine only afterwards if SBP remains >100–120 mmHg, while expediting emergent open surgical repair for Type A dissection.",
    "clinicalReasoning": "Administer IV beta-blocker anti-impulse therapy prior to vasodilators in acute aortic dissection. Acute aortic dissection anti-impulse rule: Beta-blocker FIRST (esmolol/labetalol -> HR <=60 bpm), THEN vasodilator (nicardipine/clevidipine -> SBP 100–120 mmHg), plus IV opioids — never vasodilate first!",
    "clinicalManagementImplications": "Acute aortic dissection anti-impulse rule: Beta-blocker FIRST (esmolol/labetalol -> HR <=60 bpm), THEN vasodilator (nicardipine/clevidipine -> SBP 100–120 mmHg), plus IV opioids — never vasodilate first! (2024 ESC PAAD Guidelines; 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease).",
    "examinationPearl": "Acute aortic dissection anti-impulse rule: Beta-blocker FIRST (esmolol/labetalol -> HR <=60 bpm), THEN vasodilator (nicardipine/clevidipine -> SBP 100–120 mmHg), plus IV opioids — never vasodilate first!",
    "commonExaminationTrap": "Hydralazine causes unpredictable BP drops and marked reflex tachycardia/elevated dP/dt, worsening dissection propagation.",
    "guidelineIds": [
      {
        "id": "esc-2024-paad"
      },
      {
        "id": "acc-aha-2022-aortic"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0987",
    "batchId": "phase-7a-batch-20",
    "title": "Anticoagulation of mechanical heart valves during the first trimester of pregnancy",
    "category": "Cardiovascular disease in pregnancy",
    "subcategory": "Anticoagulation of mechanical heart valves during the first trimester of pregnancy",
    "learningObjective": "Balance maternal valve thrombosis and fetal embryopathy risks using warfarin <=5 mg/day versus strictly anti-Xa-monitored LMWH in pregnant women with mechanical valves.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 30-year-old woman with a mechanical bileaflet mitral valve prosthesis becomes pregnant (5 weeks gestation).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 30-year-old woman with a mechanical bileaflet mitral valve prosthesis becomes pregnant (5 weeks gestation). Her stable therapeutic warfarin dose prior to pregnancy to maintain INR 2.5–3.5 has consistently been 3.5 mg daily (a low daily dose <5 mg/day). She attends the Pregnancy Heart Team clinic to plan first-trimester anticoagulation. According to the ESC Pregnancy Guidelines, which anticoagulation option offers the lowest maternal valve thrombosis risk while maintaining very low fetal embryopathy risk (<1–2%) in women requiring <=5 mg/day of warfarin?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Anticoagulation of mechanical heart valves during the first trimester of pregnancy (2025 ESC Guidelines for the management of cardiovascular diseases during pregnancy)",
        "abnormal": true
      }
    ],
    "options": [
      "Switch to apixaban 5 mg twice daily throughout pregnancy",
      "Stop all anticoagulation during weeks 6–12 to eliminate fetal risk completely",
      "Switch to aspirin 75 mg daily alone during the first trimester",
      "Continuation of low-dose warfarin (<=5 mg/day) throughout the first trimester should be considered (Class IIa) after thorough shared decision-making; alternatively, dose-adjusted LMWH with strict weekly peak AND trough anti-Xa monitoring (peak 1.0–1.2 IU/mL for mitral valve) may be used",
      "Use fixed weight-based prophylactic LMWH once daily without anti-Xa monitoring"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Managing mechanical heart valves in pregnancy balances maternal prosthetic valve thrombosis (highest risk with LMWH, especially unmonitored) against warfarin embryopathy (weeks 6–12, which is strongly dose-dependent: very low [<1–2%] when warfarin dose <=5 mg/day, higher when >5 mg/day). Under ESC Pregnancy Guidelines, in women requiring low-dose warfarin (<=5 mg/day), continuing warfarin throughout the first trimester should be considered (Class IIa) after informed discussion; if LMWH is chosen in the first trimester instead, strict dose-adjusted twice-daily LMWH with weekly peak (4–6 h post-dose: 1.0–1.2 IU/mL for mitral/high-risk) AND pre-dose trough (>=0.6 IU/mL) anti-Xa monitoring is mandatory (Class I). All DOACs are contraindicated.",
    "incorrectOptionExplanations": {
      "0": "DOACs are strictly contraindicated both for mechanical heart valves AND in pregnancy.",
      "1": "Stopping anticoagulation in a mechanical mitral prosthesis carries catastrophic risk of fatal valve thrombosis.",
      "2": "Aspirin alone provides zero adequate protection against mechanical valve thrombosis.",
      "4": "Fixed-dose unmonitored LMWH in pregnant women with mechanical valves causes high rates of fatal valve thrombosis (Class III Harm)."
    },
    "pathophysiology": "Managing mechanical heart valves in pregnancy balances maternal prosthetic valve thrombosis (highest risk with LMWH, especially unmonitored) against warfarin embryopathy (weeks 6–12, which is strongly dose-dependent: very low [<1–2%] when warfarin dose <=5 mg/day, higher when >5 mg/day). Under ESC Pregnancy Guidelines, in women requiring low-dose warfarin (<=5 mg/day), continuing warfarin throughout the first trimester should be considered (Class IIa) after informed discussion; if LMWH is chosen in the first trimester instead, strict dose-adjusted twice-daily LMWH with weekly peak (4–6 h post-dose: 1.0–1.2 IU/mL for mitral/high-risk) AND pre-dose trough (>=0.6 IU/mL) anti-Xa monitoring is mandatory (Class I). All DOACs are contraindicated.",
    "clinicalReasoning": "Balance maternal valve thrombosis and fetal embryopathy risks using warfarin <=5 mg/day versus strictly anti-Xa-monitored LMWH in pregnant women with mechanical valves. Mechanical valve in pregnancy: warfarin embryopathy is dose-dependent (<=5 mg/day = low fetal risk, safest for mother); if using LMWH, ALWAYS measure weekly peak AND trough anti-Xa levels — never use fixed weight-based dosing!",
    "clinicalManagementImplications": "Mechanical valve in pregnancy: warfarin embryopathy is dose-dependent (<=5 mg/day = low fetal risk, safest for mother); if using LMWH, ALWAYS measure weekly peak AND trough anti-Xa levels — never use fixed weight-based dosing! (2025 ESC Guidelines for the management of cardiovascular diseases during pregnancy).",
    "examinationPearl": "Mechanical valve in pregnancy: warfarin embryopathy is dose-dependent (<=5 mg/day = low fetal risk, safest for mother); if using LMWH, ALWAYS measure weekly peak AND trough anti-Xa levels — never use fixed weight-based dosing!",
    "commonExaminationTrap": "DOACs are strictly contraindicated both for mechanical heart valves AND in pregnancy.",
    "guidelineIds": [
      {
        "id": "esc-2025-pregnancy"
      },
      {
        "id": "aha-2020-pregnancy-statement"
      }
    ]
  }),
];
