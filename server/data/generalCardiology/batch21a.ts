import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_21A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    "id": "GC-1001",
    "batchId": "phase-7a-batch-21",
    "title": "Wellens syndrome Type A and Type B ECG recognition",
    "category": "Acute coronary syndromes",
    "subcategory": "Wellens syndrome Type A and Type B ECG recognition",
    "learningObjective": "Recognise Wellens Type A and B ECG patterns as critical proximal LAD stenosis requiring early angiography and avoidance of stress testing.",
    "difficulty": "Foundation",
    "questionType": "ECG interpretation",
    "guidelineFramework": "ACC/AHA",
    "estimatedTimeSec": 75,
    "patientDemographics": "A 56-year-old male smoker presents after an episode of crushing exertional chest pain 3 hours earlier that has now completely resolved at rest.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 56-year-old male smoker presents after an episode of crushing exertional chest pain 3 hours earlier that has now completely resolved at rest. His initial high-sensitivity troponin I is minimally elevated at 42 ng/L. His pain-free resting 12-lead ECG reveals normal precordial R-wave progression, isoelectric ST segments, and deeply biphasic (positive-then-negative) T waves in leads V2 and V3, with deep symmetric T-wave inversions in V4. What is the most critical anatomical implication and next clinical step?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Wellens syndrome Type A and Type B ECG recognition (2025 ACC/AHA ACS Guideline; 2023 ESC ACS Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Benign early repolarisation; reassure and discharge without further testing",
      "Acute pericarditis; initiate high-dose ibuprofen and discharge",
      "Right ventricular strain from acute pulmonary embolism; order exercise stress testing",
      "Wellens syndrome indicating critical proximal LAD stenosis (likely recent spontaneous reperfusion); admit for early invasive coronary angiography and strictly avoid exercise stress testing",
      "Hyperkalaemia; give intravenous calcium gluconate and perform treadmill stress ECG"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Wellens syndrome (Type A: biphasic positive-then-negative T waves in V2–V3; Type B: deep symmetric T-wave inversions in V2–V3/V4) seen in a PAIN-FREE state following recent angina with preserved precordial R waves and minimal/normal troponin is highly specific (>85%) for critical proximal LAD stenosis (often transient thrombotic occlusion with spontaneous lysis). Exercise or pharmacological stress testing is strictly contraindicated because it can precipitate massive anterior STEMI or cardiac arrest; prompt admission with ACS therapy and early invasive coronary angiography is required.",
    "incorrectOptionExplanations": {
      "0": "Discharging a patient with Wellens syndrome carries a ~75% risk of extensive anterior wall STEMI within days to weeks.",
      "1": "Acute pericarditis produces diffuse concave ST elevation and PR depression across multiple territories, not focal biphasic V2–V3 T waves.",
      "2": "Exercise stress testing is dangerous and contraindicated in Wellens syndrome.",
      "4": "Hyperkalaemia causes tall peaked symmetric T waves, not biphasic V2–V3 Wellens T waves."
    },
    "pathophysiology": "Wellens syndrome (Type A: biphasic positive-then-negative T waves in V2–V3; Type B: deep symmetric T-wave inversions in V2–V3/V4) seen in a PAIN-FREE state following recent angina with preserved precordial R waves and minimal/normal troponin is highly specific (>85%) for critical proximal LAD stenosis (often transient thrombotic occlusion with spontaneous lysis). Exercise or pharmacological stress testing is strictly contraindicated because it can precipitate massive anterior STEMI or cardiac arrest; prompt admission with ACS therapy and early invasive coronary angiography is required.",
    "clinicalReasoning": "Recognise Wellens Type A and B ECG patterns as critical proximal LAD stenosis requiring early angiography and avoidance of stress testing. Wellens T waves appear when the patient is PAIN-FREE — never put a Wellens patient on a treadmill; take them to the cath lab for their critical proximal LAD lesion.",
    "clinicalManagementImplications": "Wellens T waves appear when the patient is PAIN-FREE — never put a Wellens patient on a treadmill; take them to the cath lab for their critical proximal LAD lesion. (2025 ACC/AHA ACS Guideline; 2023 ESC ACS Guidelines).",
    "examinationPearl": "Wellens T waves appear when the patient is PAIN-FREE — never put a Wellens patient on a treadmill; take them to the cath lab for their critical proximal LAD lesion.",
    "commonExaminationTrap": "Discharging a patient with Wellens syndrome carries a ~75% risk of extensive anterior wall STEMI within days to weeks.",
    "guidelineIds": [
      {
        "id": "acc-aha-2025-acs"
      },
      {
        "id": "esc-2023-acs"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1002",
    "batchId": "phase-7a-batch-21",
    "title": "Modified Sgarbossa criteria for diagnosing STEMI in left bundle branch block",
    "category": "Acute coronary syndromes",
    "subcategory": "Modified Sgarbossa criteria for diagnosing STEMI in left bundle branch block",
    "learningObjective": "Apply Smith-Modified Sgarbossa criteria to diagnose acute myocardial infarction in the presence of LBBB or ventricular pacing.",
    "difficulty": "Advanced",
    "questionType": "ECG interpretation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 74-year-old man with known chronic left bundle branch block (LBBB) presents with 50 minutes of severe substernal chest pain and diaphoresis.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 74-year-old man with known chronic left bundle branch block (LBBB) presents with 50 minutes of severe substernal chest pain and diaphoresis. His 12-lead ECG shows sinus rhythm with LBBB (QRS 154 ms). In leads V2 and V3, deep S waves measure 20 mm while discordant ST-segment elevation measures 6.5 mm (ST/S ratio = -0.325), and lead V5 demonstrates 1.5 mm concordant ST-segment elevation. How should this ECG be interpreted using the Smith-Modified Sgarbossa Criteria?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Modified Sgarbossa criteria for diagnosing STEMI in left bundle branch block (2023 ESC ACS Guidelines; 2025 ACC/AHA ACS Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "LBBB makes ECG interpretation completely impossible; wait 3 hours for serial troponins before activating the cath lab",
      "Only discordant ST elevation >=10 mm is diagnostic in LBBB, so reperfusion is not indicated",
      "Concordant ST elevation in V5 is a normal secondary repolarisation feature of benign LBBB",
      "Both criteria are negative because concordant ST depression in V1–V3 is required alongside ST elevation",
      "Positive for acute coronary occlusion (STEMI equivalent) on BOTH concordant ST elevation >=1 mm in a positive QRS lead (V5) AND excessively discordant ST elevation with ST/S ratio <= -0.25 in V2–V3; activate immediate primary PCI"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "In LBBB (and ventricularly paced rhythms), normal secondary repolarisation is ALWAYS discordant (opposite polarity to the terminal QRS deflection). The Smith-Modified Sgarbossa Criteria diagnose acute coronary occlusion (STEMI equivalent) if ANY ONE of three criteria is met: (1) concordant ST elevation >=1 mm in >=1 lead with a positive QRS (here V5 has 1.5 mm), (2) concordant ST depression >=1 mm in >=1 lead of V1–V3, OR (3) proportionally excessive discordant ST elevation where |ST elevation / S-wave amplitude| >= 0.25 (ST/S <= -0.25; here 6.5/20 = 0.325). This patient meets two criteria and warrants immediate primary PCI activation.",
    "incorrectOptionExplanations": {
      "0": "Waiting 3 hours for troponins in a Modified-Sgarbossa-positive LBBB causes massive preventable myocardial necrosis.",
      "1": "The modified criterion uses a proportional ST/S ratio (>=25% of S-wave depth), which is far more sensitive than the old fixed >=5 mm rule.",
      "2": "Concordant ST elevation is NEVER normal in LBBB and carries >95% specificity for acute transmural infarction.",
      "3": "Meeting ANY ONE of the three Sgarbossa/Smith-modified criteria establishes acute occlusion."
    },
    "pathophysiology": "In LBBB (and ventricularly paced rhythms), normal secondary repolarisation is ALWAYS discordant (opposite polarity to the terminal QRS deflection). The Smith-Modified Sgarbossa Criteria diagnose acute coronary occlusion (STEMI equivalent) if ANY ONE of three criteria is met: (1) concordant ST elevation >=1 mm in >=1 lead with a positive QRS (here V5 has 1.5 mm), (2) concordant ST depression >=1 mm in >=1 lead of V1–V3, OR (3) proportionally excessive discordant ST elevation where |ST elevation / S-wave amplitude| >= 0.25 (ST/S <= -0.25; here 6.5/20 = 0.325). This patient meets two criteria and warrants immediate primary PCI activation.",
    "clinicalReasoning": "Apply Smith-Modified Sgarbossa criteria to diagnose acute myocardial infarction in the presence of LBBB or ventricular pacing. Modified Sgarbossa (any 1 of 3 = Cath Lab NOW): >=1 mm concordant STE (any lead), >=1 mm concordant STD (V1–V3), or discordant STE >=25% of the preceding S-wave depth (ST/S <= -0.25).",
    "clinicalManagementImplications": "Modified Sgarbossa (any 1 of 3 = Cath Lab NOW): >=1 mm concordant STE (any lead), >=1 mm concordant STD (V1–V3), or discordant STE >=25% of the preceding S-wave depth (ST/S <= -0.25). (2023 ESC ACS Guidelines; 2025 ACC/AHA ACS Guidelines).",
    "examinationPearl": "Modified Sgarbossa (any 1 of 3 = Cath Lab NOW): >=1 mm concordant STE (any lead), >=1 mm concordant STD (V1–V3), or discordant STE >=25% of the preceding S-wave depth (ST/S <= -0.25).",
    "commonExaminationTrap": "Waiting 3 hours for troponins in a Modified-Sgarbossa-positive LBBB causes massive preventable myocardial necrosis.",
    "guidelineIds": [
      {
        "id": "esc-2023-acs"
      },
      {
        "id": "acc-aha-2025-acs"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1003",
    "batchId": "phase-7a-batch-21",
    "title": "Left ventricular mural thrombus detection and anticoagulation after anterior STEMI",
    "category": "Acute coronary syndromes",
    "subcategory": "Left ventricular mural thrombus detection and anticoagulation after anterior STEMI",
    "learningObjective": "Anticoagulate post-MI left ventricular mural thrombus for 3–6 months with imaging-confirmed resolution while minimising triple-therapy bleeding.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 62-year-old man who presented late (14 hours) with an acute anterior STEMI undergoes primary PCI with a drug-eluting stent to the proximal LAD.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 62-year-old man who presented late (14 hours) with an acute anterior STEMI undergoes primary PCI with a drug-eluting stent to the proximal LAD. A contrast-enhanced transthoracic echocardiogram on day 3 shows apical akinesis (LVEF 36%) and a protruding 16 x 12 mm mobile apical left ventricular mural thrombus. He is in sinus rhythm. What is the most appropriate antithrombotic regimen and imaging follow-up plan?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Left ventricular mural thrombus detection and anticoagulation after anterior STEMI (2023 ESC ACS Guidelines; 2025 ACC/AHA ACS Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Initiate therapeutic oral anticoagulation (VKA targeting INR 2.0–3.0 or a DOAC as reasonable alternative per AHA/ESC statements) combined with antiplatelet therapy (limiting triple therapy duration to minimise bleeding) for 3–6 months, and confirm thrombus resolution on repeat contrast echo or CMR before stopping anticoagulation",
      "Continue aspirin and ticagrelor dual antiplatelet therapy alone without anticoagulation because DAPT dissolves LV mural thrombi",
      "Administer systemic intravenous alteplase on day 3 to lyse the apical thrombus",
      "Start prophylactic low-dose enoxaparin 40 mg subcutaneously once daily for 7 days only",
      "Refer immediately for emergent surgical left ventricular thrombectomy in every stable post-MI LV thrombus case"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Apical LV mural thrombus complicates 5–15% of large/late anterior STEMIs and carries a high risk of ischaemic stroke and systemic embolisation. Antiplatelet therapy alone does not prevent embolisation or induce thrombus resolution; therapeutic oral anticoagulation (warfarin INR 2.0–3.0, or an off-label full-dose DOAC which observational/RCT data and 2022 AHA Scientific Statement / 2023 ESC ACS guidelines support as a reasonable alternative) for 3–6 months is required alongside post-PCI antiplatelet therapy (typically brief triple therapy of 1–4 weeks then OAC + clopidogrel), guided by repeat imaging (contrast echo or CMR) to confirm thrombus resolution before stopping OAC.",
    "incorrectOptionExplanations": {
      "1": "DAPT inhibits platelets but fails to prevent fibrin-rich stasis thrombus propagation and embolisation.",
      "2": "Systemic thrombolysis for an established mobile LV thrombus risks fragmenting the clot and causing catastrophic embolic stroke and bleeding.",
      "3": "Prophylactic VTE-dose LMWH is subtherapeutic for intracardiac LV mural thrombus.",
      "4": "Surgical thrombectomy is reserved only for rare refractory embolising thrombi or concurrent cardiac surgery."
    },
    "pathophysiology": "Apical LV mural thrombus complicates 5–15% of large/late anterior STEMIs and carries a high risk of ischaemic stroke and systemic embolisation. Antiplatelet therapy alone does not prevent embolisation or induce thrombus resolution; therapeutic oral anticoagulation (warfarin INR 2.0–3.0, or an off-label full-dose DOAC which observational/RCT data and 2022 AHA Scientific Statement / 2023 ESC ACS guidelines support as a reasonable alternative) for 3–6 months is required alongside post-PCI antiplatelet therapy (typically brief triple therapy of 1–4 weeks then OAC + clopidogrel), guided by repeat imaging (contrast echo or CMR) to confirm thrombus resolution before stopping OAC.",
    "clinicalReasoning": "Anticoagulate post-MI left ventricular mural thrombus for 3–6 months with imaging-confirmed resolution while minimising triple-therapy bleeding. Post-anterior STEMI LV thrombus: start therapeutic OAC (warfarin or DOAC), keep post-PCI triple therapy brief (then OAC + clopidogrel), and repeat contrast echo/CMR at 3–6 months before stopping OAC.",
    "clinicalManagementImplications": "Post-anterior STEMI LV thrombus: start therapeutic OAC (warfarin or DOAC), keep post-PCI triple therapy brief (then OAC + clopidogrel), and repeat contrast echo/CMR at 3–6 months before stopping OAC. (2023 ESC ACS Guidelines; 2025 ACC/AHA ACS Guidelines).",
    "examinationPearl": "Post-anterior STEMI LV thrombus: start therapeutic OAC (warfarin or DOAC), keep post-PCI triple therapy brief (then OAC + clopidogrel), and repeat contrast echo/CMR at 3–6 months before stopping OAC.",
    "commonExaminationTrap": "DAPT inhibits platelets but fails to prevent fibrin-rich stasis thrombus propagation and embolisation.",
    "guidelineIds": [
      {
        "id": "esc-2023-acs"
      },
      {
        "id": "acc-aha-2025-acs"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1004",
    "batchId": "phase-7a-batch-21",
    "title": "Early intensive combination lipid lowering (\"strike early and strong\") during ACS admission",
    "category": "Acute coronary syndromes",
    "subcategory": "Early intensive combination lipid lowering (\"strike early and strong\") during ACS admission",
    "learningObjective": "Initiate upfront combination high-intensity statin plus ezetimibe during index ACS admission when monotherapy cannot reach LDL-C <1.4 mmol/L.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 58-year-old man is admitted with an acute anterior STEMI treated with primary PCI.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 58-year-old man is admitted with an acute anterior STEMI treated with primary PCI. He has never taken lipid-lowering medication previously. His admission fasting lipid profile reveals an LDL-C of 4.6 mmol/L (178 mg/dL). His liver enzymes and renal function are normal. Which inpatient lipid-lowering strategy best aligns with the 2023 ESC ACS Guidelines and 2025 ESC/EAS Focused Update on Dyslipidaemias to rapidly achieve the <1.4 mmol/L (<55 mg/dL) and >=50% reduction target?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Early intensive combination lipid lowering (\"strike early and strong\") during ACS admission (2025 ESC/EAS Dyslipidaemias Focused Update; 2023 ESC ACS Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Delay starting any statin for 6 weeks post-MI because acute phase reactions invalidate lipid measurements",
      "Start low-dose pravastatin 20 mg daily and recheck LDL-C in 12 months",
      "Initiate high-intensity statin therapy (atorvastatin 80 mg or rosuvastatin 40 mg daily) PLUS early upfront ezetimibe 10 mg daily during the index ACS hospitalisation, and recheck lipids in 4–6 weeks to escalate to PCSK9 inhibitor if LDL-C remains >=1.4 mmol/L",
      "Prescribe dietary modification alone for 3 months before starting statin therapy",
      "Start fibrate monotherapy to reduce LDL-C below 1.4 mmol/L"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "A patient presenting with ACS and baseline LDL-C 4.6 mmol/L requires a ~70% reduction to reach the very-high-risk ESC goal (<1.4 mmol/L AND >=50% reduction). High-intensity statin monotherapy achieves ~50% reduction on average (bringing LDL-C only to ~2.3 mmol/L), guaranteeing failure to meet target if used alone. Both the 2023 ESC ACS Guidelines (Class IIb -> upgraded to Class IIa in 2025 ESC/EAS Focused Update) endorse upfront inpatient combination therapy (high-intensity statin + ezetimibe, achieving ~65% reduction immediately — and considering in-hospital PCSK9i if still unlikely to hit goal), with lipid reassessment at 4–6 weeks.",
    "incorrectOptionExplanations": {
      "0": "Delaying statin initiation wastes the highest-risk early post-ACS recurrent event window; baseline lipids drawn within 24 hours of admission are reliable.",
      "1": "Low-dose pravastatin reduces LDL-C by only ~25% and is wholly inadequate after STEMI.",
      "3": "Lifestyle alone is never sufficient after acute MI and delays plaque stabilisation.",
      "4": "Fibrates primarily lower triglycerides and cannot achieve the <1.4 mmol/L LDL-C goal."
    },
    "pathophysiology": "A patient presenting with ACS and baseline LDL-C 4.6 mmol/L requires a ~70% reduction to reach the very-high-risk ESC goal (<1.4 mmol/L AND >=50% reduction). High-intensity statin monotherapy achieves ~50% reduction on average (bringing LDL-C only to ~2.3 mmol/L), guaranteeing failure to meet target if used alone. Both the 2023 ESC ACS Guidelines (Class IIb -> upgraded to Class IIa in 2025 ESC/EAS Focused Update) endorse upfront inpatient combination therapy (high-intensity statin + ezetimibe, achieving ~65% reduction immediately — and considering in-hospital PCSK9i if still unlikely to hit goal), with lipid reassessment at 4–6 weeks.",
    "clinicalReasoning": "Initiate upfront combination high-intensity statin plus ezetimibe during index ACS admission when monotherapy cannot reach LDL-C <1.4 mmol/L. In ACS with baseline LDL-C >3.0 mmol/L (statin-naive), high-intensity statin alone (~50% drop) will mathematically miss <1.4 mmol/L — strike early and strong with statin + ezetimibe before discharge!",
    "clinicalManagementImplications": "In ACS with baseline LDL-C >3.0 mmol/L (statin-naive), high-intensity statin alone (~50% drop) will mathematically miss <1.4 mmol/L — strike early and strong with statin + ezetimibe before discharge! (2025 ESC/EAS Dyslipidaemias Focused Update; 2023 ESC ACS Guidelines).",
    "examinationPearl": "In ACS with baseline LDL-C >3.0 mmol/L (statin-naive), high-intensity statin alone (~50% drop) will mathematically miss <1.4 mmol/L — strike early and strong with statin + ezetimibe before discharge!",
    "commonExaminationTrap": "Delaying statin initiation wastes the highest-risk early post-ACS recurrent event window; baseline lipids drawn within 24 hours of admission are reliable.",
    "guidelineIds": [
      {
        "id": "esc-eas-2025-dyslipidaemias"
      },
      {
        "id": "esc-2023-acs"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1005",
    "batchId": "phase-7a-batch-21",
    "title": "Risk-factor-weighted clinical likelihood (RF-CL) model in 2024 ESC CCS Guidelines",
    "category": "Chronic coronary syndromes",
    "subcategory": "Risk-factor-weighted clinical likelihood (RF-CL) model in 2024 ESC CCS Guidelines",
    "learningObjective": "Apply the 2024 ESC Risk-Factor-Weighted Clinical Likelihood (RF-CL) model to defer CAD testing when pre-test probability is <=5%.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Risk stratification",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 43-year-old non-smoking, non-diabetic woman with normal blood pressure, normal lipids, and no family history of premature CAD presents with occasional brief non-exertional sharp chest discomfort lasting seconds.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 43-year-old non-smoking, non-diabetic woman with normal blood pressure, normal lipids, and no family history of premature CAD presents with occasional brief non-exertional sharp chest discomfort lasting seconds. Resting ECG and physical examination are completely normal. Using the 2024 ESC Risk-Factor-Weighted Clinical Likelihood (RF-CL) table, her estimated pre-test probability of obstructive epicardial CAD is 3% (very low, <=5%). According to the 2024 ESC Chronic Coronary Syndromes Guidelines, what is the recommended diagnostic testing pathway for a patient with very low (<=5%) RF-CL of obstructive CAD?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Risk-factor-weighted clinical likelihood (RF-CL) model in 2024 ESC CCS Guidelines (2024 ESC Guidelines for the management of chronic coronary syndromes)",
        "abnormal": true
      }
    ],
    "options": [
      "Immediate invasive coronary angiography with routine IVUS of all three vessels",
      "Routine stress cardiac MRI followed by coronary CT angiography",
      "Mandatory nuclear SPECT myocardial perfusion scintigraphy",
      "Routine coronary artery calcium scoring in every very-low-risk 43-year-old",
      "Defer further diagnostic testing for obstructive CAD (Class I) and evaluate alternative non-cardiac causes of chest pain"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "The 2024 ESC CCS Guidelines replaced the 2019 age/sex/symptom-only PTP table with the Risk-Factor-Weighted Clinical Likelihood (RF-CL) model, incorporating number of risk factors (family history, smoking, dyslipidaemia, hypertension, diabetes) alongside symptoms, age, and sex — which reclassifies roughly half of patients into the \"Very Low\" (<=5%) likelihood bracket where false-positive tests overwhelmingly outnumber true obstructive CAD. For very low (<=5%) RF-CL, deferring further diagnostic CAD testing is recommended (Class I), avoiding unnecessary radiation, contrast, and downstream invasive cascades.",
    "incorrectOptionExplanations": {
      "0": "Invasive angiography is reserved for very high clinical likelihood (>85%) or refractory symptoms/high-risk non-invasive findings.",
      "1": "Advanced stress imaging or CCTA is indicated for low-to-moderate (>5–50%) or moderate-to-high (>15–85%) clinical likelihood, not <=5%.",
      "2": "Nuclear SPECT exposes a young woman to unnecessary ionising radiation with very high false-positive rate at 3% pre-test probability.",
      "3": "CAC scoring is used selectively to adjust low (>5–15%) likelihood patients, not routinely when RF-CL is already <=5%."
    },
    "pathophysiology": "The 2024 ESC CCS Guidelines replaced the 2019 age/sex/symptom-only PTP table with the Risk-Factor-Weighted Clinical Likelihood (RF-CL) model, incorporating number of risk factors (family history, smoking, dyslipidaemia, hypertension, diabetes) alongside symptoms, age, and sex — which reclassifies roughly half of patients into the \"Very Low\" (<=5%) likelihood bracket where false-positive tests overwhelmingly outnumber true obstructive CAD. For very low (<=5%) RF-CL, deferring further diagnostic CAD testing is recommended (Class I), avoiding unnecessary radiation, contrast, and downstream invasive cascades.",
    "clinicalReasoning": "Apply the 2024 ESC Risk-Factor-Weighted Clinical Likelihood (RF-CL) model to defer CAD testing when pre-test probability is <=5%. 2024 ESC CCS RF-CL testing tiers: <=5% (Very Low) -> defer testing; >5–50% (Low-Moderate) -> CCTA preferred; >15–85% (Moderate-High) -> functional stress imaging (stress echo/CMR/PET/SPECT); >85% -> consider direct ICA.",
    "clinicalManagementImplications": "2024 ESC CCS RF-CL testing tiers: <=5% (Very Low) -> defer testing; >5–50% (Low-Moderate) -> CCTA preferred; >15–85% (Moderate-High) -> functional stress imaging (stress echo/CMR/PET/SPECT); >85% -> consider direct ICA. (2024 ESC Guidelines for the management of chronic coronary syndromes).",
    "examinationPearl": "2024 ESC CCS RF-CL testing tiers: <=5% (Very Low) -> defer testing; >5–50% (Low-Moderate) -> CCTA preferred; >15–85% (Moderate-High) -> functional stress imaging (stress echo/CMR/PET/SPECT); >85% -> consider direct ICA.",
    "commonExaminationTrap": "Invasive angiography is reserved for very high clinical likelihood (>85%) or refractory symptoms/high-risk non-invasive findings.",
    "guidelineIds": [
      {
        "id": "esc-2024-ccs"
      },
      {
        "id": "aha-acc-2021-chest-pain"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1006",
    "batchId": "phase-7a-batch-21",
    "title": "REVIVED-BCIS2 trial and PCI in ischaemic LV systolic dysfunction",
    "category": "Chronic coronary syndromes",
    "subcategory": "REVIVED-BCIS2 trial and PCI in ischaemic LV systolic dysfunction",
    "learningObjective": "Contrast REVIVED-BCIS2 (neutral PCI in ischaemic HFrEF) with STICHES (10-year CABG survival benefit) when counselling ischaemic cardiomyopathy patients.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Landmark trial interpretation",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 71-year-old man with chronic ischaemic cardiomyopathy (LVEF 28%, NYHA class II, NO limiting angina) on full quadruple GDMT plus CRT-D undergoes coronary angiography showing diffuse two-vessel CAD (75% mid-LAD and 80% mid-RCA; no left main stenosis).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 71-year-old man with chronic ischaemic cardiomyopathy (LVEF 28%, NYHA class II, NO limiting angina) on full quadruple GDMT plus CRT-D undergoes coronary angiography showing diffuse two-vessel CAD (75% mid-LAD and 80% mid-RCA; no left main stenosis). Cardiac MRI shows viability in 75% of dysfunctional segments. He is deemed high surgical risk for CABG. Based on the REVIVED-BCIS2 trial, what effect did adding percutaneous coronary intervention (PCI) to optimal medical therapy have on death, heart failure hospitalisation, and LVEF recovery in this exact population?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "REVIVED-BCIS2 trial and PCI in ischaemic LV systolic dysfunction (REVIVED-BCIS2 Trial; 2024 ESC CCS Guidelines; STICHES Trial)",
        "abnormal": true
      }
    ],
    "options": [
      "PCI added to optimal medical therapy did NOT reduce all-cause death or heart failure hospitalisation and did NOT produce greater LVEF improvement compared with optimal medical therapy alone, even when myocardial viability was present",
      "PCI halved 3-year all-cause mortality and restored LVEF to >55% in all patients with viable myocardium",
      "PCI completely eliminated the need for beta-blockers and ARNI",
      "Myocardial viability on CMR strongly predicted dramatic survival benefit specifically from PCI",
      "REVIVED-BCIS2 demonstrated that PCI is strictly superior to CABG in all ischaemic cardiomyopathy patients"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "In the landmark REVIVED-BCIS2 randomised trial (700 patients with severe ischaemic LV dysfunction LVEF <=35%, extensive CAD amenable to PCI, and demonstrable myocardial viability), adding PCI to contemporary optimal medical therapy (+ device therapy) did NOT reduce the primary composite of all-cause mortality or heart failure hospitalisation over 3.4 years (HR 0.99, p=0.96) and did NOT improve LVEF more than OMT alone, regardless of baseline viability extent. In contrast, CABG retains a survival benefit over OMT at 10 years in surgically eligible patients (STICHES trial, Class I in 2024 ESC CCS).",
    "incorrectOptionExplanations": {
      "1": "PCI showed zero survival or LVEF advantage over modern quadruple GDMT in REVIVED-BCIS2.",
      "2": "GDMT remains the primary life-saving cornerstone of ischaemic HFrEF.",
      "3": "REVIVED-BCIS2 viability sub-analysis showed that extent of viable myocardium did NOT identify a subgroup benefitting from PCI (though scar burden predicted overall prognosis).",
      "4": "REVIVED-BCIS2 compared PCI vs OMT (not vs CABG); STICHES remains the positive 10-year survival trial for CABG."
    },
    "pathophysiology": "In the landmark REVIVED-BCIS2 randomised trial (700 patients with severe ischaemic LV dysfunction LVEF <=35%, extensive CAD amenable to PCI, and demonstrable myocardial viability), adding PCI to contemporary optimal medical therapy (+ device therapy) did NOT reduce the primary composite of all-cause mortality or heart failure hospitalisation over 3.4 years (HR 0.99, p=0.96) and did NOT improve LVEF more than OMT alone, regardless of baseline viability extent. In contrast, CABG retains a survival benefit over OMT at 10 years in surgically eligible patients (STICHES trial, Class I in 2024 ESC CCS).",
    "clinicalReasoning": "Contrast REVIVED-BCIS2 (neutral PCI in ischaemic HFrEF) with STICHES (10-year CABG survival benefit) when counselling ischaemic cardiomyopathy patients. Ischaemic HFrEF (LVEF <=35%) without limiting angina: CABG improves 10-year survival (STICHES), whereas routine PCI does NOT improve survival, HF hospitalisation, or LVEF over modern GDMT even with viable myocardium (REVIVED-BCIS2).",
    "clinicalManagementImplications": "Ischaemic HFrEF (LVEF <=35%) without limiting angina: CABG improves 10-year survival (STICHES), whereas routine PCI does NOT improve survival, HF hospitalisation, or LVEF over modern GDMT even with viable myocardium (REVIVED-BCIS2). (REVIVED-BCIS2 Trial; 2024 ESC CCS Guidelines; STICHES Trial).",
    "examinationPearl": "Ischaemic HFrEF (LVEF <=35%) without limiting angina: CABG improves 10-year survival (STICHES), whereas routine PCI does NOT improve survival, HF hospitalisation, or LVEF over modern GDMT even with viable myocardium (REVIVED-BCIS2).",
    "commonExaminationTrap": "PCI showed zero survival or LVEF advantage over modern quadruple GDMT in REVIVED-BCIS2.",
    "guidelineIds": [
      {
        "id": "esc-2024-ccs"
      },
      {
        "id": "aha-acc-2023-ccd"
      },
      {
        "id": "esc-2023-hf-update"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1007",
    "batchId": "phase-7a-batch-21",
    "title": "Perioperative aspirin and beta-blocker management before non-cardiac surgery",
    "category": "Chronic coronary syndromes",
    "subcategory": "Perioperative aspirin and beta-blocker management before non-cardiac surgery",
    "learningObjective": "Manage chronic beta-blockers, statins, and aspirin appropriately before elective non-cardiac surgery.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 68-year-old man with chronic stable coronary artery disease (prior LAD drug-eluting stent 4 years ago) taking chronic aspirin 81 mg daily, bisoprolol 5 mg daily, and atorvastatin 40 mg daily is scheduled for elective laparoscopic hemicolectomy (intermediate-risk non-cardiac surgery).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 68-year-old man with chronic stable coronary artery disease (prior LAD drug-eluting stent 4 years ago) taking chronic aspirin 81 mg daily, bisoprolol 5 mg daily, and atorvastatin 40 mg daily is scheduled for elective laparoscopic hemicolectomy (intermediate-risk non-cardiac surgery). He has good functional capacity (>4 METs) and no angina. Which perioperative management of his chronic beta-blocker, statin, and aspirin best aligns with the 2022 ESC and 2024 AHA/ACC Perioperative Cardiovascular Guidelines?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Perioperative aspirin and beta-blocker management before non-cardiac surgery (2022 ESC Non-Cardiac Surgery Guidelines; 2024 AHA/ACC Perioperative Cardiovascular Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Stop bisoprolol abruptly 48 hours before surgery to prevent intraoperative bradycardia",
      "Continue chronic bisoprolol and atorvastatin perioperatively without interruption, and generally continue low-dose aspirin in patients with prior coronary stents (unless bleeding risk clearly outweighs thrombotic risk, e.g., intracranial/intraspinal surgery)",
      "Initiate brand-new high-dose metoprolol 200 mg on the morning of surgery in all beta-blocker-naive patients",
      "Stop atorvastatin 7 days before surgery to avoid perioperative rhabdomyolysis",
      "Perform routine prophylactic preoperative coronary angiography and stenting despite >4 METs functional capacity and zero symptoms"
    ],
    "correctIndex": 1,
    "correctAnswerExplanation": "Both the 2022 ESC Non-Cardiac Surgery and 2024 AHA/ACC Perioperative Guidelines issue Class I recommendations to CONTINUE chronic beta-blockers (stopping them precipitates rebound tachycardia, ischaemia, and mortality) and CONTINUE chronic statins throughout the perioperative period. Conversely, starting high-dose beta-blockers on the day of surgery in beta-blocker-naive patients is Class III Harm (POISE trial — increased stroke and death). For patients with prior coronary stents undergoing non-cardiac surgery where haemostasis permits (non-neurosurgical/non-posterior-eye), continuing low-dose aspirin perioperatively prevents catastrophic late stent thrombosis.",
    "incorrectOptionExplanations": {
      "0": "Abrupt withdrawal of chronic beta-blockers causes rebound adrenergic tachycardia, MI, and increased perioperative mortality.",
      "2": "POISE demonstrated that starting acute high-dose metoprolol on the day of surgery significantly increased stroke and all-cause mortality (Class III Harm).",
      "3": "Discontinuing chronic statins perioperatively increases postoperative myocardial injury and MACE.",
      "4": "Routine prophylactic revascularisation before non-cardiac surgery in stable asymptomatic CAD does not improve outcomes (CARP trial)."
    },
    "pathophysiology": "Both the 2022 ESC Non-Cardiac Surgery and 2024 AHA/ACC Perioperative Guidelines issue Class I recommendations to CONTINUE chronic beta-blockers (stopping them precipitates rebound tachycardia, ischaemia, and mortality) and CONTINUE chronic statins throughout the perioperative period. Conversely, starting high-dose beta-blockers on the day of surgery in beta-blocker-naive patients is Class III Harm (POISE trial — increased stroke and death). For patients with prior coronary stents undergoing non-cardiac surgery where haemostasis permits (non-neurosurgical/non-posterior-eye), continuing low-dose aspirin perioperatively prevents catastrophic late stent thrombosis.",
    "clinicalReasoning": "Manage chronic beta-blockers, statins, and aspirin appropriately before elective non-cardiac surgery. Perioperative medication rules: CONTINUE chronic beta-blockers and statins (Class I); NEVER start beta-blockers on the morning of surgery (POISE — Class III Harm); CONTINUE aspirin in prior-stent patients unless closed-space neuro/ocular surgery.",
    "clinicalManagementImplications": "Perioperative medication rules: CONTINUE chronic beta-blockers and statins (Class I); NEVER start beta-blockers on the morning of surgery (POISE — Class III Harm); CONTINUE aspirin in prior-stent patients unless closed-space neuro/ocular surgery. (2022 ESC Non-Cardiac Surgery Guidelines; 2024 AHA/ACC Perioperative Cardiovascular Guideline).",
    "examinationPearl": "Perioperative medication rules: CONTINUE chronic beta-blockers and statins (Class I); NEVER start beta-blockers on the morning of surgery (POISE — Class III Harm); CONTINUE aspirin in prior-stent patients unless closed-space neuro/ocular surgery.",
    "commonExaminationTrap": "Abrupt withdrawal of chronic beta-blockers causes rebound adrenergic tachycardia, MI, and increased perioperative mortality.",
    "guidelineIds": [
      {
        "id": "esc-2022-noncardiac-surgery"
      },
      {
        "id": "aha-acc-2024-perioperative"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1008",
    "batchId": "phase-7a-batch-21",
    "title": "ACE inhibitor to ARNI (sacubitril/valsartan) mandatory 36-hour washout period",
    "category": "Heart failure",
    "subcategory": "ACE inhibitor to ARNI (sacubitril/valsartan) mandatory 36-hour washout period",
    "learningObjective": "Enforce the mandatory 36-hour washout period when switching from an ACE inhibitor (but not an ARB) to sacubitril/valsartan.",
    "difficulty": "Advanced",
    "questionType": "Treatment contraindication",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 63-year-old man with symptomatic HFrEF (LVEF 30%, NYHA class II) is currently taking enalapril 10 mg twice daily, bisoprolol 10 mg daily, eplerenone 50 mg daily, and empagliflozin 10 mg daily.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 63-year-old man with symptomatic HFrEF (LVEF 30%, NYHA class II) is currently taking enalapril 10 mg twice daily, bisoprolol 10 mg daily, eplerenone 50 mg daily, and empagliflozin 10 mg daily. His cardiologist decides to switch enalapril to sacubitril/valsartan to further reduce cardiovascular mortality and heart failure hospitalisations (PARADIGM-HF). What mandatory safety precaution is required during the transition from enalapril to sacubitril/valsartan, and why?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "ACE inhibitor to ARNI (sacubitril/valsartan) mandatory 36-hour washout period (2021 ESC Heart Failure Guidelines; 2022 AHA/ACC/HFSA Heart Failure Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "No washout period is needed; take sacubitril/valsartan simultaneously with the last enalapril dose",
      "Wait 14 full days without any RAAS inhibition before starting sacubitril/valsartan",
      "Enforce a mandatory 36-hour washout period after the final dose of enalapril before taking the first dose of sacubitril/valsartan, because dual inhibition of ACE and neprilysin causes dangerous bradykinin accumulation and life-threatening angioedema",
      "Enforce a 36-hour washout only when switching from an ARB (losartan/valsartan) to sacubitril/valsartan",
      "Permanently stop bisoprolol and empagliflozin before initiating sacubitril/valsartan"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "Both ACE and neprilysin degrade bradykinin. Concurrent exposure to an ACE inhibitor (enalapril/ramipril/lisinopril) and a neprilysin inhibitor (sacubitril) blocks both degradation pathways simultaneously, precipitating severe airway-threatening angioedema (as seen with omapatrilat in OVERTURE). Therefore, a strict minimum 36-hour washout period after the last ACE inhibitor dose is mandatory (Class III Harm if violated) before initiating sacubitril/valsartan. By contrast, NO washout period is required when switching from an ARB (e.g., valsartan, candesartan, losartan) to sacubitril/valsartan, because ARBs do not inhibit bradykinin breakdown.",
    "incorrectOptionExplanations": {
      "0": "Simultaneous co-administration of an ACE inhibitor and sacubitril/valsartan is strictly contraindicated due to severe angioedema risk.",
      "1": "A 14-day gap is excessive and destabilises HFrEF; 36 hours is the exact pharmacological washout requirement.",
      "3": "Switching from an ARB to sacubitril/valsartan requires ZERO washout because ARBs do not block bradykinin metabolism.",
      "4": "Beta-blockers and SGLT2 inhibitors are synergistic pillars of HFrEF GDMT and must be continued."
    },
    "pathophysiology": "Both ACE and neprilysin degrade bradykinin. Concurrent exposure to an ACE inhibitor (enalapril/ramipril/lisinopril) and a neprilysin inhibitor (sacubitril) blocks both degradation pathways simultaneously, precipitating severe airway-threatening angioedema (as seen with omapatrilat in OVERTURE). Therefore, a strict minimum 36-hour washout period after the last ACE inhibitor dose is mandatory (Class III Harm if violated) before initiating sacubitril/valsartan. By contrast, NO washout period is required when switching from an ARB (e.g., valsartan, candesartan, losartan) to sacubitril/valsartan, because ARBs do not inhibit bradykinin breakdown.",
    "clinicalReasoning": "Enforce the mandatory 36-hour washout period when switching from an ACE inhibitor (but not an ARB) to sacubitril/valsartan. ACEi -> ARNI = mandatory 36-hour washout (prevents dual bradykinin-mediated angioedema); ARB -> ARNI = NO washout needed; any history of prior angioedema = absolute contraindication to ARNI.",
    "clinicalManagementImplications": "ACEi -> ARNI = mandatory 36-hour washout (prevents dual bradykinin-mediated angioedema); ARB -> ARNI = NO washout needed; any history of prior angioedema = absolute contraindication to ARNI. (2021 ESC Heart Failure Guidelines; 2022 AHA/ACC/HFSA Heart Failure Guideline).",
    "examinationPearl": "ACEi -> ARNI = mandatory 36-hour washout (prevents dual bradykinin-mediated angioedema); ARB -> ARNI = NO washout needed; any history of prior angioedema = absolute contraindication to ARNI.",
    "commonExaminationTrap": "Simultaneous co-administration of an ACE inhibitor and sacubitril/valsartan is strictly contraindicated due to severe angioedema risk.",
    "guidelineIds": [
      {
        "id": "esc-2021-hf"
      },
      {
        "id": "aha-acc-hfsa-2022-hf"
      },
      {
        "id": "acc-2024-hfref-ecdp"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1009",
    "batchId": "phase-7a-batch-21",
    "title": "Sequential nephron blockade with acetazolamide or thiazide in acute decompensated HF (ADVOR / CLOROTIC)",
    "category": "Heart failure",
    "subcategory": "Sequential nephron blockade with acetazolamide or thiazide in acute decompensated HF (ADVOR / CLOROTIC)",
    "learningObjective": "Recognise loop-diuretic resistance via spot urine sodium (<50–70 mmol/L) and apply sequential nephron blockade (acetazolamide or thiazide).",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate immediate management",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 74-year-old man admitted with acute decompensated heart failure and severe volume overload (jugular venous pressure 14 cmH2O, pitting oedema to thighs, bilateral pleural effusions) has inadequate natriuresis (spot urine sodium 38 mmol/L at 2 hours and urine output 65 mL/h) despite escalating intravenous furosemide to 120 mg twice daily.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 74-year-old man admitted with acute decompensated heart failure and severe volume overload (jugular venous pressure 14 cmH2O, pitting oedema to thighs, bilateral pleural effusions) has inadequate natriuresis (spot urine sodium 38 mmol/L at 2 hours and urine output 65 mL/h) despite escalating intravenous furosemide to 120 mg twice daily. Serum sodium is 136 mmol/L, potassium 4.1 mmol/L, creatinine 1.5 mg/dL, and BP is 118/72 mmHg. Which evidence-based diuretic escalation strategy directly overcomes distal/proximal tubular loop-diuretic resistance to accelerate decongestion?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Sequential nephron blockade with acetazolamide or thiazide in acute decompensated HF (ADVOR / CLOROTIC) (2021 ESC HF Guidelines; ADVOR & CLOROTIC Trials)",
        "abnormal": true
      }
    ],
    "options": [
      "Reduce intravenous furosemide to 20 mg orally once daily because creatinine is 1.5 mg/dL",
      "Administer 2 litres of intravenous normal saline to flush the nephrons",
      "Start intravenous dopamine 2 mcg/kg/min solely to improve renal perfusion",
      "Add sequential nephron blockade — such as a thiazide/thiazide-like diuretic (metolazone or hydrochlorothiazide, CLOROTIC) or intravenous acetazolamide 500 mg daily (ADVOR) — while monitoring spot urine sodium, urine output, and serum potassium/sodium closely",
      "Switch immediately to vaptans (tolvaptan) as first-line monotherapy without loop diuretics"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "In acute decompensated heart failure, an inadequate diuretic response is objectively identified early by spot urine sodium <50–70 mmol/L at 2 hours or hourly urine output <100–150 mL/h over the first 6 hours after IV loop diuretic dosing. When high-dose IV loop diuretics fail to achieve adequate natriuresis (due to compensatory proximal and distal tubular sodium hyper-reabsorption), ESC Heart Failure guidelines recommend sequential nephron blockade: adding a thiazide/thiazide-like diuretic (hydrochlorothiazide — CLOROTIC trial; or metolazone) OR proximal tubular carbonic anhydrase inhibition with IV acetazolamide 500 mg once daily (ADVOR trial, which significantly increased successful decongestion at 72 hours), with close monitoring of electrolytes (especially hypokalaemia and hyponatraemia).",
    "incorrectOptionExplanations": {
      "0": "Mild transient creatinine elevation during active decongestion should not halt diuresis when overt congestion persists; reducing to low-dose oral furosemide guarantees worsening congestion.",
      "1": "Infusing 2 L normal saline worsens pulmonary oedema and venous congestion.",
      "2": "Low-dose dopamine failed to improve decongestion or renal function in the ROSE-AHF trial.",
      "4": "Tolvaptan is reserved for refractory severe hyponatraemia and does not replace loop diuretics as first-line decongestive therapy."
    },
    "pathophysiology": "In acute decompensated heart failure, an inadequate diuretic response is objectively identified early by spot urine sodium <50–70 mmol/L at 2 hours or hourly urine output <100–150 mL/h over the first 6 hours after IV loop diuretic dosing. When high-dose IV loop diuretics fail to achieve adequate natriuresis (due to compensatory proximal and distal tubular sodium hyper-reabsorption), ESC Heart Failure guidelines recommend sequential nephron blockade: adding a thiazide/thiazide-like diuretic (hydrochlorothiazide — CLOROTIC trial; or metolazone) OR proximal tubular carbonic anhydrase inhibition with IV acetazolamide 500 mg once daily (ADVOR trial, which significantly increased successful decongestion at 72 hours), with close monitoring of electrolytes (especially hypokalaemia and hyponatraemia).",
    "clinicalReasoning": "Recognise loop-diuretic resistance via spot urine sodium (<50–70 mmol/L) and apply sequential nephron blockade (acetazolamide or thiazide). Check 2-hour spot urine Na+ after IV loop diuretic: if <50–70 mmol/L (or urine output <100–150 mL/h), escalate dose and add sequential nephron blockade (IV acetazolamide [ADVOR] or thiazide/metolazone [CLOROTIC]).",
    "clinicalManagementImplications": "Check 2-hour spot urine Na+ after IV loop diuretic: if <50–70 mmol/L (or urine output <100–150 mL/h), escalate dose and add sequential nephron blockade (IV acetazolamide [ADVOR] or thiazide/metolazone [CLOROTIC]). (2021 ESC HF Guidelines; ADVOR & CLOROTIC Trials).",
    "examinationPearl": "Check 2-hour spot urine Na+ after IV loop diuretic: if <50–70 mmol/L (or urine output <100–150 mL/h), escalate dose and add sequential nephron blockade (IV acetazolamide [ADVOR] or thiazide/metolazone [CLOROTIC]).",
    "commonExaminationTrap": "Mild transient creatinine elevation during active decongestion should not halt diuresis when overt congestion persists; reducing to low-dose oral furosemide guarantees worsening congestion.",
    "guidelineIds": [
      {
        "id": "esc-2021-hf"
      },
      {
        "id": "esc-2023-hf-update"
      },
      {
        "id": "aha-acc-hfsa-2022-hf"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1010",
    "batchId": "phase-7a-batch-21",
    "title": "Arrhythmogenic right ventricular cardiomyopathy (ARVC) exercise restriction and ECG epsilon/TWI clues",
    "category": "Cardiomyopathies",
    "subcategory": "Arrhythmogenic right ventricular cardiomyopathy (ARVC) exercise restriction and ECG epsilon/TWI clues",
    "learningObjective": "Mandate avoidance of high-intensity and competitive endurance exercise in patients with ARVC (even after ICD implantation).",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 28-year-old endurance marathon runner is diagnosed with definite arrhythmogenic right ventricular cardiomyopathy (ARVC) carrying a pathogenic PKP2 (plakophilin-2) variant after presenting with sustained LBBB-morphology ventricular tachycardia with superior axis.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 28-year-old endurance marathon runner is diagnosed with definite arrhythmogenic right ventricular cardiomyopathy (ARVC) carrying a pathogenic PKP2 (plakophilin-2) variant after presenting with sustained LBBB-morphology ventricular tachycardia with superior axis. His resting ECG shows T-wave inversions in V1–V4 and a terminal QRS notch (epsilon wave) in V1; cardiac MRI shows RV dilatation (RVEDVi 124 mL/m2) with regional RV free-wall dyskinesis. An ICD is implanted and metoprolol is initiated. Which non-pharmacological lifestyle recommendation carries a Class I indication in the 2023 ESC Cardiomyopathy and 2020 ESC Sports Cardiology Guidelines to slow disease progression and prevent recurrent ICD shocks?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Arrhythmogenic right ventricular cardiomyopathy (ARVC) exercise restriction and ECG epsilon/TWI clues (2023 ESC Cardiomyopathy Guidelines; 2020 ESC Sports Cardiology Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Continue competitive marathon training at high intensity because an ICD guarantees complete protection",
      "Substitute competitive endurance running with daily high-intensity cross-fit and competitive triathlon training",
      "Avoid all beta-blockers during light daily walking",
      "Perform high-altitude mountaineering to strengthen right ventricular myocardium",
      "Strictly avoid high-intensity and competitive endurance exercise (restricting to low-to-moderate recreational physical activity only), because intense endurance exercise accelerates desmosomal RV wall stress, fibrofatty replacement, and malignant ventricular arrhythmias"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "In desmosomal ARVC (especially PKP2 mutation carriers), repetitive right ventricular haemodynamic wall stress during high-intensity and competitive endurance exercise directly accelerates cardiomyocyte detachment, fibrofatty replacement, RV dilatation/failure, and life-threatening ventricular arrhythmias (and even triggers phenotypic penetrance in genotype-positive/phenotype-negative carriers!). An ICD treats arrhythmias but CANNOT stop progressive myocardial destruction or electrical storms. Therefore, both the 2020 ESC Sports Cardiology and 2023 ESC Cardiomyopathy Guidelines assign a Class I recommendation to strictly avoid high-intensity and competitive sports in ARVC.",
    "incorrectOptionExplanations": {
      "0": "An ICD does not halt exercise-accelerated RV fibrofatty degeneration and exposes the athlete to electrical storm and painful appropriate shocks.",
      "1": "High-intensity endurance and mixed power/endurance sports worsen ARVC structural progression equally severely.",
      "2": "Beta-blockers are foundational therapy to suppress exercise-triggered catecholaminergic arrhythmias in ARVC.",
      "3": "High altitude induces hypoxic pulmonary vasoconstriction, raising RV afterload and accelerating RV failure."
    },
    "pathophysiology": "In desmosomal ARVC (especially PKP2 mutation carriers), repetitive right ventricular haemodynamic wall stress during high-intensity and competitive endurance exercise directly accelerates cardiomyocyte detachment, fibrofatty replacement, RV dilatation/failure, and life-threatening ventricular arrhythmias (and even triggers phenotypic penetrance in genotype-positive/phenotype-negative carriers!). An ICD treats arrhythmias but CANNOT stop progressive myocardial destruction or electrical storms. Therefore, both the 2020 ESC Sports Cardiology and 2023 ESC Cardiomyopathy Guidelines assign a Class I recommendation to strictly avoid high-intensity and competitive sports in ARVC.",
    "clinicalReasoning": "Mandate avoidance of high-intensity and competitive endurance exercise in patients with ARVC (even after ICD implantation). ARVC is the one cardiomyopathy where intense endurance exercise directly accelerates structural myocardial destruction — Class I mandate to stop competitive/high-intensity sports, even with an ICD in place!",
    "clinicalManagementImplications": "ARVC is the one cardiomyopathy where intense endurance exercise directly accelerates structural myocardial destruction — Class I mandate to stop competitive/high-intensity sports, even with an ICD in place! (2023 ESC Cardiomyopathy Guidelines; 2020 ESC Sports Cardiology Guidelines).",
    "examinationPearl": "ARVC is the one cardiomyopathy where intense endurance exercise directly accelerates structural myocardial destruction — Class I mandate to stop competitive/high-intensity sports, even with an ICD in place!",
    "commonExaminationTrap": "An ICD does not halt exercise-accelerated RV fibrofatty degeneration and exposes the athlete to electrical storm and painful appropriate shocks.",
    "guidelineIds": [
      {
        "id": "esc-2023-cardiomyopathies"
      },
      {
        "id": "esc-2020-sports-cardiology"
      },
      {
        "id": "esc-2022-va-scd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1011",
    "batchId": "phase-7a-batch-21",
    "title": "Takotsubo syndrome acute LVOT obstruction haemodynamic trap",
    "category": "Cardiomyopathies",
    "subcategory": "Takotsubo syndrome acute LVOT obstruction haemodynamic trap",
    "learningObjective": "Recognise dynamic LVOT obstruction in Takotsubo cardiogenic shock and avoid catecholamines and IABP in favour of phenylephrine, cautious fluids, and esmolol.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate immediate management",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 71-year-old woman presents with acute chest pain and pulmonary oedema 2 hours after learning of her spouse's sudden death.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 71-year-old woman presents with acute chest pain and pulmonary oedema 2 hours after learning of her spouse's sudden death. Urgent coronary angiography shows normal epicardial coronary arteries, and left ventriculography shows classic apical ballooning with hypercontractile basal segments (Takotsubo syndrome). In the CCU, her BP drops to 82/50 mmHg with HR 122/min and a harsh new systolic murmur. Bedside echocardiography demonstrates systolic anterior motion (SAM) of the anterior mitral leaflet with a dynamic LVOT peak gradient of 78 mmHg and moderate-to-severe posteriorly directed mitral regurgitation. Which pharmacological intervention is CONTRAINDICATED because it will worsen shock, and what is the correct haemodynamic therapy instead?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Takotsubo syndrome acute LVOT obstruction haemodynamic trap (ESC Takotsubo Syndrome Consensus; 2021 ESC HF Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Avoid catecholamine inotropes (dobutamine/epinephrine/milrinone) and vasodilators/aggressive diuretics; treat cautiously with gentle intravenous fluid boluses (if lung status allows), pure alpha-1 vasoconstriction (phenylephrine), and short-acting intravenous beta-blocker (esmolol) to relieve hyperdynamic basal LVOT obstruction",
      "Start high-dose intravenous dobutamine and furosemide boluses immediately to increase LV contractility",
      "Insert an intra-aortic balloon pump (IABP) immediately to reduce afterload across the LVOT",
      "Administer intravenous nitroglycerin and milrinone to reduce preload and afterload",
      "Administer systemic thrombolysis for presumed apical thromboembolism"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Up to 15–20% of Takotsubo syndrome patients develop acute dynamic LVOT obstruction driven by compensatory basal hyperkinesis, SAM, and mitral regurgitation — mimicking obstructive HCM. Standard cardiogenic shock therapy with catecholamine inotropes (dobutamine, dopamine, epinephrine), vasodilators, aggressive diuresis, or an intra-aortic balloon pump (which drops afterload) catastrophically worsens basal hypercontractility and LVOT obstruction! Correct physiology-guided therapy restores LV cavity preload (cautious IV fluids), increases systemic afterload with a pure alpha-agonist (phenylephrine), and slows/blunts basal hyperkinesis with a short-acting IV beta-blocker (esmolol) — reserving VA-ECMO/mechanical support if refractory.",
    "incorrectOptionExplanations": {
      "1": "Dobutamine exacerbates basal hypercontractility and catecholamine surge, collapsing cardiac output further.",
      "2": "IABP decreases systolic afterload, which paradoxically worsens dynamic LVOT gradient and SAM.",
      "3": "Nitroglycerin and milrinone drop preload and afterload while stimulating contractility, severely worsening LVOT obstruction.",
      "4": "Coronary arteries are normal; thrombolysis has no role."
    },
    "pathophysiology": "Up to 15–20% of Takotsubo syndrome patients develop acute dynamic LVOT obstruction driven by compensatory basal hyperkinesis, SAM, and mitral regurgitation — mimicking obstructive HCM. Standard cardiogenic shock therapy with catecholamine inotropes (dobutamine, dopamine, epinephrine), vasodilators, aggressive diuresis, or an intra-aortic balloon pump (which drops afterload) catastrophically worsens basal hypercontractility and LVOT obstruction! Correct physiology-guided therapy restores LV cavity preload (cautious IV fluids), increases systemic afterload with a pure alpha-agonist (phenylephrine), and slows/blunts basal hyperkinesis with a short-acting IV beta-blocker (esmolol) — reserving VA-ECMO/mechanical support if refractory.",
    "clinicalReasoning": "Recognise dynamic LVOT obstruction in Takotsubo cardiogenic shock and avoid catecholamines and IABP in favour of phenylephrine, cautious fluids, and esmolol. Before starting dobutamine or an IABP in Takotsubo shock, ALWAYS echo the LVOT! If SAM/LVOT obstruction is present, catecholamines and IABP kill — use phenylephrine, gentle fluids, and esmolol.",
    "clinicalManagementImplications": "Before starting dobutamine or an IABP in Takotsubo shock, ALWAYS echo the LVOT! If SAM/LVOT obstruction is present, catecholamines and IABP kill — use phenylephrine, gentle fluids, and esmolol. (ESC Takotsubo Syndrome Consensus; 2021 ESC HF Guidelines).",
    "examinationPearl": "Before starting dobutamine or an IABP in Takotsubo shock, ALWAYS echo the LVOT! If SAM/LVOT obstruction is present, catecholamines and IABP kill — use phenylephrine, gentle fluids, and esmolol.",
    "commonExaminationTrap": "Dobutamine exacerbates basal hypercontractility and catecholamine surge, collapsing cardiac output further.",
    "guidelineIds": [
      {
        "id": "esc-2023-acs"
      },
      {
        "id": "esc-2021-hf"
      },
      {
        "id": "scai-2022-shock-classification"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1012",
    "batchId": "phase-7a-batch-21",
    "title": "Syncope high-risk features mandating inpatient cardiac evaluation",
    "category": "Arrhythmias",
    "subcategory": "Syncope high-risk features mandating inpatient cardiac evaluation",
    "learningObjective": "Triage syncope using ESC high-risk features (exertional/supine syncope, absent prodrome, bifascicular block) to prioritise inpatient cardiac telemetry.",
    "difficulty": "Advanced",
    "questionType": "Risk stratification",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "Four adult patients present to the emergency department after a single episode of transient loss of consciousness (syncope) with complete spontaneous recovery.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "Four adult patients present to the emergency department after a single episode of transient loss of consciousness (syncope) with complete spontaneous recovery. Which patient has the HIGHEST-RISK cardiac syncope feature mandating immediate inpatient telemetry monitoring and urgent structural/arrhythmic workup under the 2018 ESC Syncope Guidelines?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Syncope high-risk features mandating inpatient cardiac evaluation (2018 ESC Guidelines for the diagnosis and management of syncope; 2017 ACC/AHA/HRS Syncope Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "A 22-year-old woman who felt warm, nauseated, and diaphoretic while standing in a crowded subway car before fainting briefly; normal ECG and exam",
      "A 34-year-old man who fainted immediately during venepuncture with rapid recovery; normal ECG",
      "A 59-year-old man who experienced abrupt loss of consciousness without prodrome while climbing stairs during vigorous exertion, with resting ECG showing bifascicular block (RBBB + left anterior fascicular block) and QRS 146 ms",
      "A 48-year-old woman with dehydration who fainted upon standing rapidly from bed with documented 30 mmHg orthostatic systolic BP drop and normal ECG",
      "A 29-year-old man who fainted during vigorous coughing in a viral bronchitis illness with normal ECG"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "Under the 2018 ESC and 2017 ACC/AHA/HRS Syncope Guidelines, major high-risk cardiac red flags mandating inpatient telemetry monitoring and urgent evaluation include: syncope during exertion or while supine, syncope without prodrome preceded by sudden palpitations, structural heart disease or coronary artery disease, family history of SCD at young age, and high-risk ECG abnormalities (bifascicular block, Mobitz II/3rd-degree AV block, QTc >460 ms, Brugada pattern, epsilon waves, ventricular pre-excitation, or ischaemic changes). Exertional syncope without prodrome plus bifascicular block predicts life-threatening intermittent complete heart block, VT, or severe aortic stenosis/HCM.",
    "incorrectOptionExplanations": {
      "0": "Prolonged standing with classic autonomic prodrome (warmth, nausea, diaphoresis) and normal ECG is low-risk vasovagal syncope.",
      "1": "Syncope triggered by venepuncture with normal ECG is classic low-risk situational/vasovagal syncope.",
      "3": "Documented orthostatic hypotension with dehydration and normal ECG is managed by volume repletion and medication review.",
      "4": "Cough-induced syncope with normal ECG is situational syncope."
    },
    "pathophysiology": "Under the 2018 ESC and 2017 ACC/AHA/HRS Syncope Guidelines, major high-risk cardiac red flags mandating inpatient telemetry monitoring and urgent evaluation include: syncope during exertion or while supine, syncope without prodrome preceded by sudden palpitations, structural heart disease or coronary artery disease, family history of SCD at young age, and high-risk ECG abnormalities (bifascicular block, Mobitz II/3rd-degree AV block, QTc >460 ms, Brugada pattern, epsilon waves, ventricular pre-excitation, or ischaemic changes). Exertional syncope without prodrome plus bifascicular block predicts life-threatening intermittent complete heart block, VT, or severe aortic stenosis/HCM.",
    "clinicalReasoning": "Triage syncope using ESC high-risk features (exertional/supine syncope, absent prodrome, bifascicular block) to prioritise inpatient cardiac telemetry. High-risk syncope red flags (admit to telemetry): Exertional or supine syncope, zero prodrome/sudden palpitations, structural heart disease, family SCD, or abnormal ECG (bifascicular block, long QT, Brugada, WPW).",
    "clinicalManagementImplications": "High-risk syncope red flags (admit to telemetry): Exertional or supine syncope, zero prodrome/sudden palpitations, structural heart disease, family SCD, or abnormal ECG (bifascicular block, long QT, Brugada, WPW). (2018 ESC Guidelines for the diagnosis and management of syncope; 2017 ACC/AHA/HRS Syncope Guideline).",
    "examinationPearl": "High-risk syncope red flags (admit to telemetry): Exertional or supine syncope, zero prodrome/sudden palpitations, structural heart disease, family SCD, or abnormal ECG (bifascicular block, long QT, Brugada, WPW).",
    "commonExaminationTrap": "Prolonged standing with classic autonomic prodrome (warmth, nausea, diaphoresis) and normal ECG is low-risk vasovagal syncope.",
    "guidelineIds": [
      {
        "id": "esc-2018-syncope"
      },
      {
        "id": "acc-aha-hrs-2017-syncope"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-1013",
    "batchId": "phase-7a-batch-21",
    "title": "Catecholaminergic polymorphic ventricular tachycardia (CPVT) bidirectional VT and nadolol",
    "category": "Arrhythmias",
    "subcategory": "Catecholaminergic polymorphic ventricular tachycardia (CPVT) bidirectional VT and nadolol",
    "learningObjective": "Diagnose CPVT from exercise-induced bidirectional VT and treat with nadolol, exercise restriction, and add-on flecainide.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 14-year-old boy suffers syncope while swimming competitively.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 14-year-old boy suffers syncope while swimming competitively. His resting 12-lead ECG shows normal sinus bradycardia with a completely normal QTc interval (405 ms), and transthoracic echocardiography and cardiac MRI are completely normal. During an exercise treadmill stress test, once his sinus heart rate exceeds 130 bpm, he develops isolated PVCs progressing to polymorphic ventricular couplets and a brief run of bidirectional ventricular tachycardia (beat-to-beat 180-degree alternating QRS axis), resolving rapidly upon stopping exercise. Genetic testing identifies a pathogenic RYR2 variant. Which pharmacological regimen is the Class I first-line treatment (and second-line add-on if arrhythmias persist) under the 2022 ESC VA/SCD Guidelines?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Catecholaminergic polymorphic ventricular tachycardia (CPVT) bidirectional VT and nadolol (2022 ESC Guidelines for ventricular arrhythmias and SCD prevention)",
        "abnormal": true
      }
    ],
    "options": [
      "Oral amiodarone monotherapy with unrestricted competitive swimming",
      "Oral verapamil monotherapy without beta-blockade",
      "Immediate primary-prevention ICD implantation as sole therapy without beta-blocker",
      "First-line non-selective beta-blocker (nadolol preferred, or propranolol) PLUS strict avoidance of competitive/strenuous exercise — adding oral flecainide (Class IIa) if recurrent syncope or complex exercise-induced ventricular ectopy persists (and left cardiac sympathetic denervation if still refractory)",
      "Oral digoxin and potassium supplementation alone"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Normal resting ECG (normal QTc), structurally normal heart, exertional/swimming-induced syncope, and exercise-triggered bidirectional/polymorphic VT above HR ~120–130 bpm with RYR2 mutation define Catecholaminergic Polymorphic Ventricular Tachycardia (CPVT). First-line Class I therapy under the 2022 ESC VA/SCD Guidelines is a NON-SELECTIVE beta-blocker (nadolol is strongly superior to beta-1-selective metoprolol!) plus strict exercise/stress restriction. Unlike structural heart disease, FLECAINIDE directly inhibits RyR2 calcium release channels and is the Class IIa add-on drug of choice in CPVT if ventricular arrhythmias persist on beta-blocker; left cardiac sympathetic denervation is added for refractory disease. Note that ICDs in CPVT must be used very cautiously because painful shocks provoke adrenaline surges and lethal catecholaminergic electrical storm!",
    "incorrectOptionExplanations": {
      "0": "Amiodarone is ineffective in CPVT, and competitive swimming is a classic lethal trigger.",
      "1": "Verapamil is far inferior to non-selective beta-blockade plus flecainide in CPVT.",
      "2": "An ICD without maximal beta-blockade in CPVT triggers fatal shock-induced adrenergic VT storm.",
      "4": "Digoxin increases intracellular calcium overload and is dangerous in CPVT (digitalis toxicity itself mimics bidirectional VT!)."
    },
    "pathophysiology": "Normal resting ECG (normal QTc), structurally normal heart, exertional/swimming-induced syncope, and exercise-triggered bidirectional/polymorphic VT above HR ~120–130 bpm with RYR2 mutation define Catecholaminergic Polymorphic Ventricular Tachycardia (CPVT). First-line Class I therapy under the 2022 ESC VA/SCD Guidelines is a NON-SELECTIVE beta-blocker (nadolol is strongly superior to beta-1-selective metoprolol!) plus strict exercise/stress restriction. Unlike structural heart disease, FLECAINIDE directly inhibits RyR2 calcium release channels and is the Class IIa add-on drug of choice in CPVT if ventricular arrhythmias persist on beta-blocker; left cardiac sympathetic denervation is added for refractory disease. Note that ICDs in CPVT must be used very cautiously because painful shocks provoke adrenaline surges and lethal catecholaminergic electrical storm!",
    "clinicalReasoning": "Diagnose CPVT from exercise-induced bidirectional VT and treat with nadolol, exercise restriction, and add-on flecainide. CPVT pearls: Normal resting ECG/QTc + exercise bidirectional VT (RYR2) -> Nadolol (far better than metoprolol) + add Flecainide (uniquely blocks RyR2 channels in CPVT!) + extreme caution with ICDs (shocks trigger fatal catecholamine storm).",
    "clinicalManagementImplications": "CPVT pearls: Normal resting ECG/QTc + exercise bidirectional VT (RYR2) -> Nadolol (far better than metoprolol) + add Flecainide (uniquely blocks RyR2 channels in CPVT!) + extreme caution with ICDs (shocks trigger fatal catecholamine storm). (2022 ESC Guidelines for ventricular arrhythmias and SCD prevention).",
    "examinationPearl": "CPVT pearls: Normal resting ECG/QTc + exercise bidirectional VT (RYR2) -> Nadolol (far better than metoprolol) + add Flecainide (uniquely blocks RyR2 channels in CPVT!) + extreme caution with ICDs (shocks trigger fatal catecholamine storm).",
    "commonExaminationTrap": "Amiodarone is ineffective in CPVT, and competitive swimming is a classic lethal trigger.",
    "guidelineIds": [
      {
        "id": "esc-2022-va-scd"
      },
      {
        "id": "aha-acc-hrs-2017-va-scd"
      }
    ]
  }),
];
