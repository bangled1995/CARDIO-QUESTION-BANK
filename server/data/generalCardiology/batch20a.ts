import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_20A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    "id": "GC-0951",
    "batchId": "phase-7a-batch-20",
    "title": "Spontaneous coronary artery dissection (SCAD) conservative management",
    "category": "Acute coronary syndromes",
    "subcategory": "Spontaneous coronary artery dissection (SCAD) conservative management",
    "learningObjective": "Manage stable spontaneous coronary artery dissection conservatively with beta-blockers and screen for fibromuscular dysplasia.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 44-year-old woman without traditional atherosclerotic risk factors presents with an acute NSTEMI (peak high-sensitivity troponin I 3,800 ng/L) following severe emotional stress.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 44-year-old woman without traditional atherosclerotic risk factors presents with an acute NSTEMI (peak high-sensitivity troponin I 3,800 ng/L) following severe emotional stress. Coronary angiography reveals a smooth, long, diffuse 75% narrowing of the distal LAD (Type 2 spontaneous coronary artery dissection) with TIMI 3 antegrade flow. Her chest pain has completely resolved, ECG shows only mild T-wave inversions, and she is haemodynamically stable with normal left main and proximal LAD. What is the most appropriate initial revascularisation and medical management strategy?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Spontaneous coronary artery dissection (SCAD) conservative management (2023 ESC ACS Guidelines; 2025 ACC/AHA ACS Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Immediate multivessel drug-eluting stenting across the entire dissected distal LAD segment",
      "Systemic intravenous thrombolysis to dissolve the intramural haematoma",
      "Conservative medical management with beta-blocker therapy, blood pressure control, and screening for fibromuscular dysplasia, reserving PCI strictly for ongoing ischaemia, haemodynamic instability, or left main involvement",
      "Urgent coronary artery bypass grafting of the distal LAD",
      "Lifelong triple antithrombotic therapy with warfarin, aspirin, and prasugrel"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "In haemodynamically stable patients with spontaneous coronary artery dissection (SCAD) without left main involvement or ongoing ischaemia and with preserved TIMI 3 flow, conservative medical management is strongly preferred over PCI because instrumentation of fragile dissected coronary walls carries high rates of iatrogenic dissection propagation, guidewire entry into the false lumen, and late stent malapposition as the intramural haematoma resorbs. Most SCAD vessels heal spontaneously within 1–3 months. Beta-blockers and tight hypertension control reduce recurrent SCAD, and cross-sectional vascular imaging (head-to-pelvis CTA/MRA) is recommended to screen for fibromuscular dysplasia.",
    "incorrectOptionExplanations": {
      "0": "Routine PCI in stable distal SCAD with TIMI 3 flow carries high technical failure rates and propagation of the intramural haematoma.",
      "1": "Thrombolysis is contraindicated in SCAD because it worsens intramural haematoma expansion and risks coronary rupture.",
      "3": "Urgent CABG is reserved for left main or severe proximal multivessel SCAD with ongoing ischaemia/instability when PCI fails or is unfeasible.",
      "4": "Anticoagulation and potent triple therapy increase intramural bleeding and are avoided unless an independent indication (e.g., LV thrombus) exists."
    },
    "pathophysiology": "In haemodynamically stable patients with spontaneous coronary artery dissection (SCAD) without left main involvement or ongoing ischaemia and with preserved TIMI 3 flow, conservative medical management is strongly preferred over PCI because instrumentation of fragile dissected coronary walls carries high rates of iatrogenic dissection propagation, guidewire entry into the false lumen, and late stent malapposition as the intramural haematoma resorbs. Most SCAD vessels heal spontaneously within 1–3 months. Beta-blockers and tight hypertension control reduce recurrent SCAD, and cross-sectional vascular imaging (head-to-pelvis CTA/MRA) is recommended to screen for fibromuscular dysplasia.",
    "clinicalReasoning": "Manage stable spontaneous coronary artery dissection conservatively with beta-blockers and screen for fibromuscular dysplasia. In SCAD with TIMI 3 flow and resolved symptoms, \"less is more\" — avoid unnecessary PCI and thrombolysis, start a beta-blocker, control BP, and screen head-to-pelvis for fibromuscular dysplasia.",
    "clinicalManagementImplications": "In SCAD with TIMI 3 flow and resolved symptoms, \"less is more\" — avoid unnecessary PCI and thrombolysis, start a beta-blocker, control BP, and screen head-to-pelvis for fibromuscular dysplasia. (2023 ESC ACS Guidelines; 2025 ACC/AHA ACS Guidelines).",
    "examinationPearl": "In SCAD with TIMI 3 flow and resolved symptoms, \"less is more\" — avoid unnecessary PCI and thrombolysis, start a beta-blocker, control BP, and screen head-to-pelvis for fibromuscular dysplasia.",
    "commonExaminationTrap": "Routine PCI in stable distal SCAD with TIMI 3 flow carries high technical failure rates and propagation of the intramural haematoma.",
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
    "id": "GC-0952",
    "batchId": "phase-7a-batch-20",
    "title": "MINOCA diagnostic workup with cardiac MRI",
    "category": "Acute coronary syndromes",
    "subcategory": "MINOCA diagnostic workup with cardiac MRI",
    "learningObjective": "Order early cardiac MRI as the Class I investigation to differentiate ischaemic MINOCA from myocarditis and Takotsubo syndrome.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate next investigation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 53-year-old woman presents with acute central chest pain, dynamic inferior T-wave inversions, and a clear rise-and-fall pattern of high-sensitivity troponin T (peak 640 ng/L).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 53-year-old woman presents with acute central chest pain, dynamic inferior T-wave inversions, and a clear rise-and-fall pattern of high-sensitivity troponin T (peak 640 ng/L). Urgent coronary angiography shows no epicardial stenosis >=50% and normal TIMI 3 flow. Transthoracic echocardiography reveals mild hypokinesis of the basal-to-mid inferior wall with LVEF 55% and no valvular disease or pericardial effusion. Which non-invasive investigation carries a Class I recommendation under the 2023 ESC ACS Guidelines to establish the underlying diagnosis in working MINOCA?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "MINOCA diagnostic workup with cardiac MRI (2023 ESC Guidelines for the management of acute coronary syndromes)",
        "abnormal": true
      }
    ],
    "options": [
      "Repeat resting 12-lead ECG in 6 months only",
      "Exercise treadmill ECG testing prior to discharge",
      "Non-contrast chest CT for coronary calcium scoring",
      "Routine right ventricular endomyocardial biopsy",
      "Early cardiac magnetic resonance imaging (CMR) with T2 oedema mapping and late gadolinium enhancement"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Myocardial infarction with non-obstructive coronary arteries (MINOCA) is a working diagnosis encompassing true ischaemic plaque disruption/embolism/spasm as well as non-ischaemic mimics such as acute myocarditis and Takotsubo syndrome. Under the 2023 ESC ACS Guidelines, early cardiac MRI (ideally within 1–2 weeks of presentation) is a Class I, Level B recommendation because tissue characterisation (T2 oedema + ischaemic subendocardial/transmural LGE vs non-ischaemic subepicardial/mid-wall LGE vs absent LGE with regional Takotsubo oedema) establishes a definitive underlying diagnosis in >70–80% of patients and directs targeted therapy.",
    "incorrectOptionExplanations": {
      "0": "Passive follow-up fails to distinguish myocarditis, Takotsubo syndrome, and true ischaemic infarction.",
      "1": "Exercise ECG cannot differentiate myocarditis from microvascular infarction or Takotsubo syndrome.",
      "2": "Calcium scoring does not evaluate myocardial necrosis, oedema, or non-ischaemic cardiomyopathies.",
      "3": "Endomyocardial biopsy is invasive and unnecessary for uncomplicated working MINOCA."
    },
    "pathophysiology": "Myocardial infarction with non-obstructive coronary arteries (MINOCA) is a working diagnosis encompassing true ischaemic plaque disruption/embolism/spasm as well as non-ischaemic mimics such as acute myocarditis and Takotsubo syndrome. Under the 2023 ESC ACS Guidelines, early cardiac MRI (ideally within 1–2 weeks of presentation) is a Class I, Level B recommendation because tissue characterisation (T2 oedema + ischaemic subendocardial/transmural LGE vs non-ischaemic subepicardial/mid-wall LGE vs absent LGE with regional Takotsubo oedema) establishes a definitive underlying diagnosis in >70–80% of patients and directs targeted therapy.",
    "clinicalReasoning": "Order early cardiac MRI as the Class I investigation to differentiate ischaemic MINOCA from myocarditis and Takotsubo syndrome. In working MINOCA, perform CMR early (within 1–2 weeks) while myocardial oedema is still visible — it separates true subendocardial MI, myocarditis, and Takotsubo syndrome in up to 85% of cases.",
    "clinicalManagementImplications": "In working MINOCA, perform CMR early (within 1–2 weeks) while myocardial oedema is still visible — it separates true subendocardial MI, myocarditis, and Takotsubo syndrome in up to 85% of cases. (2023 ESC Guidelines for the management of acute coronary syndromes).",
    "examinationPearl": "In working MINOCA, perform CMR early (within 1–2 weeks) while myocardial oedema is still visible — it separates true subendocardial MI, myocarditis, and Takotsubo syndrome in up to 85% of cases.",
    "commonExaminationTrap": "Passive follow-up fails to distinguish myocarditis, Takotsubo syndrome, and true ischaemic infarction.",
    "guidelineIds": [
      {
        "id": "esc-2023-acs"
      },
      {
        "id": "scmr-2020-standardized-protocols"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0953",
    "batchId": "phase-7a-batch-20",
    "title": "Timing of invasive strategy in NSTE-ACS with GRACE score >140",
    "category": "Acute coronary syndromes",
    "subcategory": "Timing of invasive strategy in NSTE-ACS with GRACE score >140",
    "learningObjective": "Stratify NSTE-ACS patients into immediate (<2 h) versus early (<24 h) invasive coronary angiography windows.",
    "difficulty": "Foundation",
    "questionType": "Guideline indication",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 75,
    "patientDemographics": "A 72-year-old man presents with an NSTEMI (rising high-sensitivity troponin I 1,100 ng/L, dynamic 1.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 72-year-old man presents with an NSTEMI (rising high-sensitivity troponin I 1,100 ng/L, dynamic 1.5 mm horizontal ST-segment depression in V4–V6, GRACE risk score 156). Following intravenous nitrate, aspirin, fondaparinux, and beta-blocker, his chest pain completely resolves, BP is 134/78 mmHg, HR is 72/min, and he has no acute heart failure or ventricular arrhythmias. Which invasive coronary angiography timing window is recommended by the 2023 ESC ACS Guidelines for this high-risk NSTEMI patient?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Timing of invasive strategy in NSTE-ACS with GRACE score >140 (2023 ESC Guidelines for the management of acute coronary syndromes)",
        "abnormal": true
      }
    ],
    "options": [
      "Early invasive strategy (inpatient coronary angiography within 24 hours of admission)",
      "Immediate emergent angiography (<2 hours) identical to cardiogenic shock",
      "Selective non-invasive ischaemia-guided strategy with outpatient stress echo in 4 weeks",
      "Mandatory surgical revascularisation without prior coronary angiography",
      "Delay angiography for 7 days to allow troponin to normalise"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Under the 2023 ESC ACS Guidelines, NSTE-ACS patients are stratified into Very High Risk (haemodynamic instability/cardiogenic shock, refractory angina, life-threatening arrhythmias, mechanical complications, acute HF clearly linked to NSTE-ACS, or recurrent dynamic ST-T changes -> immediate invasive <2 h) and High Risk (confirmed NSTEMI diagnosis, dynamic ST/T changes, transient ST elevation, or GRACE score >140 -> early invasive strategy within 24 hours, Class IIa, and inpatient invasive strategy Class I). Because this patient is pain-free and haemodynamically stable with confirmed NSTEMI, dynamic ST depression, and GRACE >140, an early inpatient invasive strategy within 24 hours is indicated.",
    "incorrectOptionExplanations": {
      "1": "Immediate <2 h invasive angiography is reserved for very-high-risk features (shock, refractory pain, electrical instability, acute HF).",
      "2": "A purely selective outpatient strategy is inappropriate for high-risk confirmed NSTEMI with GRACE >140.",
      "3": "Coronary anatomy must be defined by angiography before deciding PCI vs CABG.",
      "4": "Waiting 7 days for troponin normalisation increases recurrent ischaemia and hospital stay without benefit."
    },
    "pathophysiology": "Under the 2023 ESC ACS Guidelines, NSTE-ACS patients are stratified into Very High Risk (haemodynamic instability/cardiogenic shock, refractory angina, life-threatening arrhythmias, mechanical complications, acute HF clearly linked to NSTE-ACS, or recurrent dynamic ST-T changes -> immediate invasive <2 h) and High Risk (confirmed NSTEMI diagnosis, dynamic ST/T changes, transient ST elevation, or GRACE score >140 -> early invasive strategy within 24 hours, Class IIa, and inpatient invasive strategy Class I). Because this patient is pain-free and haemodynamically stable with confirmed NSTEMI, dynamic ST depression, and GRACE >140, an early inpatient invasive strategy within 24 hours is indicated.",
    "clinicalReasoning": "Stratify NSTE-ACS patients into immediate (<2 h) versus early (<24 h) invasive coronary angiography windows. NSTE-ACS invasive timing: Shock/refractory pain/VT/acute HF = <2 h (Very High Risk); Confirmed NSTEMI, dynamic ST/T changes, or GRACE >140 = <24 h (Early Invasive).",
    "clinicalManagementImplications": "NSTE-ACS invasive timing: Shock/refractory pain/VT/acute HF = <2 h (Very High Risk); Confirmed NSTEMI, dynamic ST/T changes, or GRACE >140 = <24 h (Early Invasive). (2023 ESC Guidelines for the management of acute coronary syndromes).",
    "examinationPearl": "NSTE-ACS invasive timing: Shock/refractory pain/VT/acute HF = <2 h (Very High Risk); Confirmed NSTEMI, dynamic ST/T changes, or GRACE >140 = <24 h (Early Invasive).",
    "commonExaminationTrap": "Immediate <2 h invasive angiography is reserved for very-high-risk features (shock, refractory pain, electrical instability, acute HF).",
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
    "id": "GC-0954",
    "batchId": "phase-7a-batch-20",
    "title": "ISCHEMIA trial interpretation in stable CAD with moderate-to-severe ischaemia",
    "category": "Chronic coronary syndromes",
    "subcategory": "ISCHEMIA trial interpretation in stable CAD with moderate-to-severe ischaemia",
    "learningObjective": "Apply ISCHEMIA trial evidence to shared decision-making between initial OMT and revascularisation in stable non-left-main CAD.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Landmark trial interpretation",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 66-year-old man with mild stable angina (CCS class I, rare exertional chest tightness on steep hills) undergoes stress myocardial perfusion imaging demonstrating moderate (12% LV) anterior-apical ischaemia.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 66-year-old man with mild stable angina (CCS class I, rare exertional chest tightness on steep hills) undergoes stress myocardial perfusion imaging demonstrating moderate (12% LV) anterior-apical ischaemia. Coronary CT angiography excludes left main stenosis (>=50%) and reveals a 75% mid-LAD stenosis and a 70% obtuse marginal stenosis. LVEF is 60% and he is already on aspirin, high-intensity statin, ramipril, and bisoprolol. Based on the ISCHEMIA trial and 2023 AHA/ACC CCD / 2024 ESC CCS guidelines, how should this patient be counselled regarding an initial invasive revascularisation strategy versus optimal medical therapy (OMT) alone?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "ISCHEMIA trial interpretation in stable CAD with moderate-to-severe ischaemia (2023 AHA/ACC Chronic Coronary Disease Guideline; 2024 ESC CCS Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Immediate PCI will halve his 5-year all-cause mortality compared with optimal medical therapy",
      "Optimal medical therapy should be discontinued if he chooses PCI",
      "Coronary CT angiography was invalid because left main disease can never be excluded by CCTA",
      "An initial invasive strategy does not reduce all-cause mortality or major composite ischaemic events compared with OMT alone in stable non-left-main CAD with preserved LVEF, so OMT is safe as initial therapy with revascularisation reserved for refractory symptoms",
      "Routine CABG is mandatory (Class I) for all asymptomatic or mildly symptomatic two-vessel disease without left main or proximal LAD involvement and normal LVEF"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "The ISCHEMIA trial randomised 5,179 stable CAD patients with moderate-to-severe ischaemia (after CCTA excluded >=50% left main disease, and excluding LVEF <35%, recent ACS, or unacceptable angina) to initial invasive management + OMT versus conservative OMT alone. Over median 3.2 years (and extended 5.7-year ISCHEMIA-EXTEND follow-up), an initial invasive strategy did NOT reduce all-cause mortality or the primary composite CV outcome (early procedural MI offset later spontaneous MI reduction), though invasive therapy yielded greater angina relief in patients with frequent baseline angina. Thus, in mildly symptomatic non-left-main CAD with preserved LVEF, OMT first is completely safe.",
    "incorrectOptionExplanations": {
      "0": "ISCHEMIA and ISCHEMIA-EXTEND demonstrated no reduction in all-cause mortality with initial invasive therapy vs OMT.",
      "1": "Optimal medical therapy is the lifelong foundation of CCS care regardless of whether revascularisation is performed.",
      "2": "Blinded CCTA in ISCHEMIA was specifically validated and used to exclude unprotected left main stenosis >=50%.",
      "4": "Non-proximal two-vessel disease with normal LVEF and minimal symptoms does not carry a Class I survival indication for CABG."
    },
    "pathophysiology": "The ISCHEMIA trial randomised 5,179 stable CAD patients with moderate-to-severe ischaemia (after CCTA excluded >=50% left main disease, and excluding LVEF <35%, recent ACS, or unacceptable angina) to initial invasive management + OMT versus conservative OMT alone. Over median 3.2 years (and extended 5.7-year ISCHEMIA-EXTEND follow-up), an initial invasive strategy did NOT reduce all-cause mortality or the primary composite CV outcome (early procedural MI offset later spontaneous MI reduction), though invasive therapy yielded greater angina relief in patients with frequent baseline angina. Thus, in mildly symptomatic non-left-main CAD with preserved LVEF, OMT first is completely safe.",
    "clinicalReasoning": "Apply ISCHEMIA trial evidence to shared decision-making between initial OMT and revascularisation in stable non-left-main CAD. In stable CAD with moderate-severe ischaemia (once left main >=50% and LVEF <=35% are excluded), OMT matches initial PCI for survival — revascularise primarily to relieve angina refractory to medical therapy.",
    "clinicalManagementImplications": "In stable CAD with moderate-severe ischaemia (once left main >=50% and LVEF <=35% are excluded), OMT matches initial PCI for survival — revascularise primarily to relieve angina refractory to medical therapy. (2023 AHA/ACC Chronic Coronary Disease Guideline; 2024 ESC CCS Guidelines).",
    "examinationPearl": "In stable CAD with moderate-severe ischaemia (once left main >=50% and LVEF <=35% are excluded), OMT matches initial PCI for survival — revascularise primarily to relieve angina refractory to medical therapy.",
    "commonExaminationTrap": "ISCHEMIA and ISCHEMIA-EXTEND demonstrated no reduction in all-cause mortality with initial invasive therapy vs OMT.",
    "guidelineIds": [
      {
        "id": "aha-acc-2023-ccd"
      },
      {
        "id": "esc-2024-ccs"
      },
      {
        "id": "acc-aha-2023-ccd-auc"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0955",
    "batchId": "phase-7a-batch-20",
    "title": "Tailored antianginal selection in CCS with low heart rate and low blood pressure",
    "category": "Chronic coronary syndromes",
    "subcategory": "Tailored antianginal selection in CCS with low heart rate and low blood pressure",
    "learningObjective": "Personalise antianginal therapy using haemodynamically neutral agents (ranolazine/trimetazidine) in patients with both low HR and low BP.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 71-year-old man with chronic diffuse three-vessel coronary artery disease unsuitable for further revascularisation continues to have daily exertional angina (CCS class III).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 71-year-old man with chronic diffuse three-vessel coronary artery disease unsuitable for further revascularisation continues to have daily exertional angina (CCS class III). His current vital signs on low-dose metoprolol 25 mg daily are BP 100/62 mmHg and resting HR 52/min. His QTc interval is 415 ms and eGFR is 65 mL/min/1.73m2. Which antianginal agent can be added safely without further depressing heart rate or lowering systemic blood pressure?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Tailored antianginal selection in CCS with low heart rate and low blood pressure (2024 ESC Guidelines for the management of chronic coronary syndromes)",
        "abnormal": true
      }
    ],
    "options": [
      "Verapamil 240 mg daily",
      "Ivabradine 7.5 mg twice daily",
      "Amlodipine 10 mg daily",
      "Isosorbide mononitrate 120 mg daily",
      "Ranolazine 500 mg twice daily (or trimetazidine where available)"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "The 2024 ESC CCS Guidelines recommend a personalised \"diamond approach\" selecting antianginal drugs according to haemodynamic profile and comorbidities. In a patient with both bradycardia (HR 52/min) and borderline hypotension (BP 100/62 mmHg), beta-blocker up-titration, non-DHP CCBs (verapamil/diltiazem), and ivabradine (requires resting sinus HR >=70/min) are unsuitable due to bradycardia, while DHP CCBs (amlodipine) and high-dose nitrates risk symptomatic hypotension. Ranolazine (late sodium current inhibitor, provided QTc is not prolonged) and trimetazidine act metabolically/electrophysiologically without reducing heart rate or blood pressure.",
    "incorrectOptionExplanations": {
      "0": "Verapamil slows SA/AV nodal conduction and lowers BP, risking severe bradycardia and hypotension when combined with a beta-blocker at HR 52/min.",
      "1": "Ivabradine lowers sinus rate further and is only indicated when resting sinus heart rate is >=70/min.",
      "2": "High-dose amlodipine causes systemic vasodilation and symptomatic hypotension at BP 100/62 mmHg.",
      "3": "High-dose long-acting nitrates cause venodilation and orthostatic hypotension at BP 100/62 mmHg."
    },
    "pathophysiology": "The 2024 ESC CCS Guidelines recommend a personalised \"diamond approach\" selecting antianginal drugs according to haemodynamic profile and comorbidities. In a patient with both bradycardia (HR 52/min) and borderline hypotension (BP 100/62 mmHg), beta-blocker up-titration, non-DHP CCBs (verapamil/diltiazem), and ivabradine (requires resting sinus HR >=70/min) are unsuitable due to bradycardia, while DHP CCBs (amlodipine) and high-dose nitrates risk symptomatic hypotension. Ranolazine (late sodium current inhibitor, provided QTc is not prolonged) and trimetazidine act metabolically/electrophysiologically without reducing heart rate or blood pressure.",
    "clinicalReasoning": "Personalise antianginal therapy using haemodynamically neutral agents (ranolazine/trimetazidine) in patients with both low HR and low BP. Remember the haemodynamic-neutral antianginals for low HR + low BP: Ranolazine (check QTc/CYP3A4) and Trimetazidine (avoid in Parkinsonism).",
    "clinicalManagementImplications": "Remember the haemodynamic-neutral antianginals for low HR + low BP: Ranolazine (check QTc/CYP3A4) and Trimetazidine (avoid in Parkinsonism). (2024 ESC Guidelines for the management of chronic coronary syndromes).",
    "examinationPearl": "Remember the haemodynamic-neutral antianginals for low HR + low BP: Ranolazine (check QTc/CYP3A4) and Trimetazidine (avoid in Parkinsonism).",
    "commonExaminationTrap": "Verapamil slows SA/AV nodal conduction and lowers BP, risking severe bradycardia and hypotension when combined with a beta-blocker at HR 52/min.",
    "guidelineIds": [
      {
        "id": "esc-2024-ccs"
      },
      {
        "id": "aha-acc-2023-ccd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0956",
    "batchId": "phase-7a-batch-20",
    "title": "CABG versus PCI in diabetic multivessel coronary artery disease (FREEDOM)",
    "category": "Chronic coronary syndromes",
    "subcategory": "CABG versus PCI in diabetic multivessel coronary artery disease (FREEDOM)",
    "learningObjective": "Recommend CABG over PCI for low-surgical-risk diabetic patients with complex multivessel CAD (FREEDOM).",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 61-year-old man with insulin-treated type 2 diabetes mellitus (HbA1c 7.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 61-year-old man with insulin-treated type 2 diabetes mellitus (HbA1c 7.9%) and stable CCS class III angina despite triple antianginal therapy undergoes coronary angiography. He has diffuse three-vessel CAD involving the proximal LAD (85% calcified stenosis), mid-circumflex (80%), and proximal RCA (90%) with an anatomical SYNTAX score of 31 and LVEF 48%. Surgical risk is low (STS score 1.4%, EuroSCORE II 1.8%). Which revascularisation modality holds a Class I, Level A recommendation over the alternative in both ESC and ACC/AHA guidelines?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "CABG versus PCI in diabetic multivessel coronary artery disease (FREEDOM) (2024 ESC CCS Guidelines; 2021 ACC/AHA/SCAI Coronary Revascularization Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Percutaneous coronary intervention with bioresorbable vascular scaffolds",
      "Coronary artery bypass grafting (CABG) using an internal thoracic artery graft to the LAD",
      "Balloon angioplasty without stenting to preserve future surgical targets",
      "Single-vessel PCI of the RCA only while leaving the proximal LAD untreated",
      "Routine transmyocardial laser revascularisation"
    ],
    "correctIndex": 1,
    "correctAnswerExplanation": "In patients with diabetes mellitus and complex multivessel CAD (especially involving the proximal LAD and/or SYNTAX score >22) who are appropriate surgical candidates, the FREEDOM trial and long-term SYNTAX data demonstrated a substantial survival advantage and lower rates of myocardial infarction and repeat revascularisation with CABG compared with multivessel PCI. Both the 2024 ESC CCS Guidelines and 2021 ACC/AHA/SCAI Revascularisation Guidelines assign CABG (with LITA-to-LAD grafting) a Class I, Level A recommendation over PCI.",
    "incorrectOptionExplanations": {
      "0": "Bioresorbable scaffolds carry excess scaffold thrombosis and are not recommended; furthermore, PCI is inferior to CABG in complex diabetic 3VD.",
      "2": "Plain balloon angioplasty has unacceptable restenosis and acute recoil rates.",
      "3": "Leaving a critical proximal LAD stenosis untreated forfeits both survival and symptom benefit.",
      "4": "Transmyocardial laser revascularisation has no role as primary revascularisation for operable CAD."
    },
    "pathophysiology": "In patients with diabetes mellitus and complex multivessel CAD (especially involving the proximal LAD and/or SYNTAX score >22) who are appropriate surgical candidates, the FREEDOM trial and long-term SYNTAX data demonstrated a substantial survival advantage and lower rates of myocardial infarction and repeat revascularisation with CABG compared with multivessel PCI. Both the 2024 ESC CCS Guidelines and 2021 ACC/AHA/SCAI Revascularisation Guidelines assign CABG (with LITA-to-LAD grafting) a Class I, Level A recommendation over PCI.",
    "clinicalReasoning": "Recommend CABG over PCI for low-surgical-risk diabetic patients with complex multivessel CAD (FREEDOM). Diabetes + multivessel CAD involving the LAD + low surgical risk = CABG (Class I, Level A) — proven survival benefit over PCI in FREEDOM.",
    "clinicalManagementImplications": "Diabetes + multivessel CAD involving the LAD + low surgical risk = CABG (Class I, Level A) — proven survival benefit over PCI in FREEDOM. (2024 ESC CCS Guidelines; 2021 ACC/AHA/SCAI Coronary Revascularization Guideline).",
    "examinationPearl": "Diabetes + multivessel CAD involving the LAD + low surgical risk = CABG (Class I, Level A) — proven survival benefit over PCI in FREEDOM.",
    "commonExaminationTrap": "Bioresorbable scaffolds carry excess scaffold thrombosis and are not recommended; furthermore, PCI is inferior to CABG in complex diabetic 3VD.",
    "guidelineIds": [
      {
        "id": "esc-2024-ccs"
      },
      {
        "id": "acc-aha-scai-2021-revasc"
      },
      {
        "id": "esc-2023-diabetes-cvd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0957",
    "batchId": "phase-7a-batch-20",
    "title": "Intravenous ferric carboxymaltose/derisomaltose in HFrEF with iron deficiency",
    "category": "Heart failure",
    "subcategory": "Intravenous ferric carboxymaltose/derisomaltose in HFrEF with iron deficiency",
    "learningObjective": "Diagnose non-anaemic iron deficiency in HFrEF and treat with intravenous ferric carboxymaltose or ferric derisomaltose.",
    "difficulty": "Advanced",
    "questionType": "Guideline indication",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 69-year-old woman with symptomatic HFrEF (LVEF 34%, NYHA class III) on optimised quadruple GDMT reports persistent exertional fatigue and reduced walking distance.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 69-year-old woman with symptomatic HFrEF (LVEF 34%, NYHA class III) on optimised quadruple GDMT reports persistent exertional fatigue and reduced walking distance. Laboratory tests reveal haemoglobin 12.8 g/dL (non-anaemic), serum ferritin 72 ng/mL, and transferrin saturation (TSAT) 16%. Renal function and thyroid function are normal. Which iron-deficiency diagnosis and treatment recommendation are supported by the 2023 ESC Heart Failure Focused Update?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Intravenous ferric carboxymaltose/derisomaltose in HFrEF with iron deficiency (2023 ESC Heart Failure Focused Update; 2022 AHA/ACC/HFSA Heart Failure Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Iron deficiency is present (ferritin <100 ng/mL and TSAT <20%); administer intravenous iron (ferric carboxymaltose or ferric derisomaltose) to improve symptoms, quality of life, and reduce heart failure hospitalisations",
      "Iron deficiency is excluded because haemoglobin is normal (12.8 g/dL); no iron therapy is indicated",
      "Start oral ferrous sulfate 325 mg three times daily because oral iron performs identically to intravenous iron in HFrEF",
      "Administer an erythropoiesis-stimulating agent (darbepoetin alfa) to target haemoglobin >14.5 g/dL",
      "Transfuse 2 units of packed red blood cells to improve myocardial oxygen delivery"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "In heart failure, iron deficiency is defined independently of anaemia as serum ferritin <100 ng/mL, OR ferritin 100–299 ng/mL with TSAT <20% (note emerging evidence highlights TSAT <20% as the strongest predictor of benefit). Based on AFFIRM-AHF, IRONMAN, and meta-analyses, the 2023 ESC HF Focused Update recommends IV iron supplementation (ferric carboxymaltose or ferric derisomaltose) in symptomatic HFrEF/HFmrEF with iron deficiency to alleviate symptoms and improve quality of life (Class I, Level A) and to reduce HF hospitalisations (Class IIa, Level A). Oral iron is poorly absorbed due to elevated hepcidin and failed in IRONOUT HF.",
    "incorrectOptionExplanations": {
      "1": "Iron deficiency impairs skeletal and cardiac mitochondrial energetics even in non-anaemic HFrEF patients.",
      "2": "Oral iron failed to improve exercise capacity or replenish iron stores in the IRONOUT HF trial due to hepcidin-mediated gut blockade.",
      "3": "Darbepoetin alfa failed to reduce mortality/HF hospitalisation and increased thromboembolic events in RED-HF (Class III Harm).",
      "4": "Blood transfusion at Hb 12.8 g/dL is inappropriate and risks volume overload."
    },
    "pathophysiology": "In heart failure, iron deficiency is defined independently of anaemia as serum ferritin <100 ng/mL, OR ferritin 100–299 ng/mL with TSAT <20% (note emerging evidence highlights TSAT <20% as the strongest predictor of benefit). Based on AFFIRM-AHF, IRONMAN, and meta-analyses, the 2023 ESC HF Focused Update recommends IV iron supplementation (ferric carboxymaltose or ferric derisomaltose) in symptomatic HFrEF/HFmrEF with iron deficiency to alleviate symptoms and improve quality of life (Class I, Level A) and to reduce HF hospitalisations (Class IIa, Level A). Oral iron is poorly absorbed due to elevated hepcidin and failed in IRONOUT HF.",
    "clinicalReasoning": "Diagnose non-anaemic iron deficiency in HFrEF and treat with intravenous ferric carboxymaltose or ferric derisomaltose. Screen every HFrEF/HFmrEF patient with ferritin + TSAT regardless of haemoglobin; treat ferritin <100 (or 100–299 with TSAT <20%) with IV iron — never oral iron or erythropoietin.",
    "clinicalManagementImplications": "Screen every HFrEF/HFmrEF patient with ferritin + TSAT regardless of haemoglobin; treat ferritin <100 (or 100–299 with TSAT <20%) with IV iron — never oral iron or erythropoietin. (2023 ESC Heart Failure Focused Update; 2022 AHA/ACC/HFSA Heart Failure Guideline).",
    "examinationPearl": "Screen every HFrEF/HFmrEF patient with ferritin + TSAT regardless of haemoglobin; treat ferritin <100 (or 100–299 with TSAT <20%) with IV iron — never oral iron or erythropoietin.",
    "commonExaminationTrap": "Iron deficiency impairs skeletal and cardiac mitochondrial energetics even in non-anaemic HFrEF patients.",
    "guidelineIds": [
      {
        "id": "esc-2023-hf-update"
      },
      {
        "id": "aha-acc-hfsa-2022-hf"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0958",
    "batchId": "phase-7a-batch-20",
    "title": "HFpEF SGLT2 inhibitor and non-steroidal MRA/GLP-1 RA evidence",
    "category": "Heart failure",
    "subcategory": "HFpEF SGLT2 inhibitor and non-steroidal MRA/GLP-1 RA evidence",
    "learningObjective": "Initiate SGLT2 inhibitors (empagliflozin or dapagliflozin) as Class I foundational therapy in HFpEF irrespective of diabetes.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 73-year-old woman with obesity (BMI 35 kg/m2), hypertension, and atrial fibrillation presents with NYHA class II–III exertional dyspnoea, peripheral oedema, LVEF 58%, E/e' ratio 16, LAVI 44 mL/m2, and NT-proBNP 920 pg/mL.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 73-year-old woman with obesity (BMI 35 kg/m2), hypertension, and atrial fibrillation presents with NYHA class II–III exertional dyspnoea, peripheral oedema, LVEF 58%, E/e' ratio 16, LAVI 44 mL/m2, and NT-proBNP 920 pg/mL. She is currently taking furosemide 40 mg daily, amlodipine 5 mg daily, and apixaban 5 mg twice daily. Serum potassium is 4.2 mmol/L and eGFR is 58 mL/min/1.73m2. She does not have diabetes. Which foundational disease-modifying drug class holds a Class I, Level A recommendation in the 2023 ESC Heart Failure Focused Update for HFpEF regardless of diabetes status?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "HFpEF SGLT2 inhibitor and non-steroidal MRA/GLP-1 RA evidence (2023 ESC Heart Failure Focused Update; 2023 ACC HFpEF ECDP)",
        "abnormal": true
      }
    ],
    "options": [
      "Digoxin monotherapy",
      "Long-acting isosorbide mononitrate",
      "High-dose sildenafil three times daily",
      "An SGLT2 inhibitor (empagliflozin or dapagliflozin)",
      "Ivabradine 7.5 mg twice daily"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Following EMPEROR-Preserved (empagliflozin) and DELIVER (dapagliflozin), both showing significant ~18–21% reductions in the composite of cardiovascular death or worsening heart failure events across the entire LVEF spectrum regardless of diabetes status, the 2023 ESC Heart Failure Focused Update upgraded SGLT2 inhibitors (empagliflozin or dapagliflozin) to Class I, Level A for both HFmrEF and HFpEF (and Class IIa in 2022 AHA/ACC/HFSA and 2023 ACC HFpEF ECDP).",
    "incorrectOptionExplanations": {
      "0": "Digoxin has no mortality or primary composite benefit in HFpEF.",
      "1": "Isosorbide mononitrate reduced daily activity levels without improving symptoms in the NEAT-HFpEF trial.",
      "2": "Sildenafil failed to improve exercise capacity or clinical status in HFpEF (RELAX trial).",
      "4": "Ivabradine is ineffective in HFpEF and contraindicated in atrial fibrillation (acts only on the sinus node If current)."
    },
    "pathophysiology": "Following EMPEROR-Preserved (empagliflozin) and DELIVER (dapagliflozin), both showing significant ~18–21% reductions in the composite of cardiovascular death or worsening heart failure events across the entire LVEF spectrum regardless of diabetes status, the 2023 ESC Heart Failure Focused Update upgraded SGLT2 inhibitors (empagliflozin or dapagliflozin) to Class I, Level A for both HFmrEF and HFpEF (and Class IIa in 2022 AHA/ACC/HFSA and 2023 ACC HFpEF ECDP).",
    "clinicalReasoning": "Initiate SGLT2 inhibitors (empagliflozin or dapagliflozin) as Class I foundational therapy in HFpEF irrespective of diabetes. SGLT2 inhibitors (empagliflozin/dapagliflozin) are the first universal Class I, Level A therapy across the full spectrum of heart failure — HFrEF, HFmrEF, and HFpEF — with or without diabetes.",
    "clinicalManagementImplications": "SGLT2 inhibitors (empagliflozin/dapagliflozin) are the first universal Class I, Level A therapy across the full spectrum of heart failure — HFrEF, HFmrEF, and HFpEF — with or without diabetes. (2023 ESC Heart Failure Focused Update; 2023 ACC HFpEF ECDP).",
    "examinationPearl": "SGLT2 inhibitors (empagliflozin/dapagliflozin) are the first universal Class I, Level A therapy across the full spectrum of heart failure — HFrEF, HFmrEF, and HFpEF — with or without diabetes.",
    "commonExaminationTrap": "Digoxin has no mortality or primary composite benefit in HFpEF.",
    "guidelineIds": [
      {
        "id": "esc-2023-hf-update"
      },
      {
        "id": "acc-2023-hfpef-ecdp"
      },
      {
        "id": "aha-acc-hfsa-2022-hf"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0959",
    "batchId": "phase-7a-batch-20",
    "title": "Non-invasive diagnosis of ATTR cardiac amyloidosis (bone scintigraphy + monoclonal protein screen)",
    "category": "Cardiomyopathies",
    "subcategory": "Non-invasive diagnosis of ATTR cardiac amyloidosis (bone scintigraphy + monoclonal protein screen)",
    "learningObjective": "Mandate complete monoclonal protein exclusion (sFLC + SIFE + UIFE) before non-invasive ATTR diagnosis via bone scintigraphy.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate next investigation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 78-year-old man with bilateral carpal tunnel syndrome, lumbar spinal stenosis, and HFpEF has concentric LV wall thickness of 17 mm, low limb-lead QRS voltage on ECG, and apical-sparing longitudinal strain pattern (\"cherry-on-top\") on echocardiography.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 78-year-old man with bilateral carpal tunnel syndrome, lumbar spinal stenosis, and HFpEF has concentric LV wall thickness of 17 mm, low limb-lead QRS voltage on ECG, and apical-sparing longitudinal strain pattern (\"cherry-on-top\") on echocardiography. A 99mTc-PYP (pyrophosphate) nuclear bone scintigraphy scan shows intense Grade 3 myocardial uptake (heart-to-contralateral lung ratio 1.85). Which mandatory laboratory battery MUST be negative before diagnosing transthyretin (ATTR) cardiac amyloidosis non-invasively without endomyocardial biopsy?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Non-invasive diagnosis of ATTR cardiac amyloidosis (bone scintigraphy + monoclonal protein screen) (2019 ASNC/AHA/ASE/EANM/HFSA/ISA/SCMR/SNMMI Cardiac Amyloidosis Consensus; 2023 ESC Cardiomyopathy Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Serum ACE level and 24-hour urinary calcium alone",
      "Serum troponin I and fasting lipid panel alone",
      "Serum alpha-galactosidase A enzyme assay alone",
      "Serum anti-nuclear antibodies and rheumatoid factor alone",
      "Serum free light chain (kappa/lambda) assay PLUS serum AND urine immunofixation electrophoresis (to rigorously exclude AL amyloidosis)"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Up to 20–40% of patients with immunoglobulin light-chain (AL) cardiac amyloidosis can show false-positive myocardial uptake (even Grade 2–3) on 99mTc-PYP/DPD/HMDP bone scintigraphy! Therefore, per the ASNC/SCMR/ESC diagnostic algorithm, non-invasive diagnosis of ATTR cardiac amyloidosis via Grade 2–3 bone scintigraphy is valid ONLY when a monoclonal gammopathy has been exhaustively excluded by ALL THREE tests: (1) serum free light chain (sFLC) ratio, (2) serum immunofixation electrophoresis (SIFE), AND (3) urine immunofixation electrophoresis (UIFE). Standard SPEP/UPEP alone misses low-level paraproteins. If any monoclonal protein is detected, tissue biopsy with mass spectrometry typing is mandatory.",
    "incorrectOptionExplanations": {
      "0": "ACE and urinary calcium screen for sarcoidosis, not AL amyloidosis.",
      "1": "Troponin and lipids cannot distinguish AL from ATTR amyloidosis.",
      "2": "Alpha-galactosidase A screens for Fabry disease, not monoclonal gammopathy.",
      "3": "Autoimmune panels do not exclude plasma cell dyscrasia or AL amyloidosis."
    },
    "pathophysiology": "Up to 20–40% of patients with immunoglobulin light-chain (AL) cardiac amyloidosis can show false-positive myocardial uptake (even Grade 2–3) on 99mTc-PYP/DPD/HMDP bone scintigraphy! Therefore, per the ASNC/SCMR/ESC diagnostic algorithm, non-invasive diagnosis of ATTR cardiac amyloidosis via Grade 2–3 bone scintigraphy is valid ONLY when a monoclonal gammopathy has been exhaustively excluded by ALL THREE tests: (1) serum free light chain (sFLC) ratio, (2) serum immunofixation electrophoresis (SIFE), AND (3) urine immunofixation electrophoresis (UIFE). Standard SPEP/UPEP alone misses low-level paraproteins. If any monoclonal protein is detected, tissue biopsy with mass spectrometry typing is mandatory.",
    "clinicalReasoning": "Mandate complete monoclonal protein exclusion (sFLC + SIFE + UIFE) before non-invasive ATTR diagnosis via bone scintigraphy. Never diagnose ATTR from a positive PYP/DPD scan alone — AL amyloidosis can light up PYP! Always verify negative sFLC + serum IFE + urine IFE, and then perform TTR genetic testing.",
    "clinicalManagementImplications": "Never diagnose ATTR from a positive PYP/DPD scan alone — AL amyloidosis can light up PYP! Always verify negative sFLC + serum IFE + urine IFE, and then perform TTR genetic testing. (2019 ASNC/AHA/ASE/EANM/HFSA/ISA/SCMR/SNMMI Cardiac Amyloidosis Consensus; 2023 ESC Cardiomyopathy Guidelines).",
    "examinationPearl": "Never diagnose ATTR from a positive PYP/DPD scan alone — AL amyloidosis can light up PYP! Always verify negative sFLC + serum IFE + urine IFE, and then perform TTR genetic testing.",
    "commonExaminationTrap": "ACE and urinary calcium screen for sarcoidosis, not AL amyloidosis.",
    "guidelineIds": [
      {
        "id": "asnc-scmr-2019-amyloidosis-imaging"
      },
      {
        "id": "esc-2023-cardiomyopathies"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0960",
    "batchId": "phase-7a-batch-20",
    "title": "Anderson-Fabry disease cardiac MRI native T1 signature",
    "category": "Cardiomyopathies",
    "subcategory": "Anderson-Fabry disease cardiac MRI native T1 signature",
    "learningObjective": "Identify low myocardial native T1 with basal inferolateral LGE on CMR as the pathognomonic signature of Anderson-Fabry disease.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Cardiac MRI interpretation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 46-year-old man with unexplained concentric left ventricular hypertrophy (maximal wall thickness 16 mm), mild proteinuria, acroparesthesias, and short PR interval (112 ms) undergoes cardiac MRI at 1.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 46-year-old man with unexplained concentric left ventricular hypertrophy (maximal wall thickness 16 mm), mild proteinuria, acroparesthesias, and short PR interval (112 ms) undergoes cardiac MRI at 1.5 Tesla. Cine imaging confirms concentric LVH with prominent papillary muscles; late gadolinium enhancement reveals focal mid-wall fibrosis restricted to the basal inferolateral wall; and global myocardial native T1 mapping time is markedly REDUCED at 865 ms (local normal 960–1,030 ms). Which underlying infiltrative/storage cardiomyopathy characteristically produces LOW myocardial native T1 time alongside basal inferolateral LGE?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Anderson-Fabry disease cardiac MRI native T1 signature (2023 ESC Cardiomyopathy Guidelines; 2017 SCMR/EACVI Parametric Mapping Consensus)",
        "abnormal": true
      }
    ],
    "options": [
      "Cardiac AL amyloidosis",
      "Anderson-Fabry disease (X-linked alpha-galactosidase A deficiency causing glycosphingolipid accumulation)",
      "Cardiac sarcoidosis",
      "Sarcomeric hypertrophic cardiomyopathy",
      "Acute viral lymphocytic myocarditis"
    ],
    "correctIndex": 1,
    "correctAnswerExplanation": "Nearly all infiltrative, fibrotic, and inflammatory cardiomyopathies (amyloidosis, HCM, myocarditis, sarcoidosis) INCREASE myocardial native T1 relaxation time. Only two cardiac pathologies characteristically LOWER native T1 time: (1) Anderson-Fabry disease (intracellular glycosphingolipid/fat deposition lowering T1, typically accompanied by basal inferolateral mid-wall LGE where pseudo-normalisation of T1 occurs, concentric LVH, prominent papillary muscles, and short PR interval), and (2) myocardial iron overload (haemochromatosis/thalassaemia, which also markedly shortens T2* <20 ms).",
    "incorrectOptionExplanations": {
      "0": "Cardiac amyloidosis produces markedly ELEVATED native T1 and extracellular volume (ECV >40–50%).",
      "2": "Cardiac sarcoidosis elevates native T1 and T2 in regions of active granulomatous inflammation and fibrosis.",
      "3": "Sarcomeric HCM increases native T1 in hypertrophied fibrotic segments.",
      "4": "Acute myocarditis elevates both native T1 and T2 due to oedema and necrosis."
    },
    "pathophysiology": "Nearly all infiltrative, fibrotic, and inflammatory cardiomyopathies (amyloidosis, HCM, myocarditis, sarcoidosis) INCREASE myocardial native T1 relaxation time. Only two cardiac pathologies characteristically LOWER native T1 time: (1) Anderson-Fabry disease (intracellular glycosphingolipid/fat deposition lowering T1, typically accompanied by basal inferolateral mid-wall LGE where pseudo-normalisation of T1 occurs, concentric LVH, prominent papillary muscles, and short PR interval), and (2) myocardial iron overload (haemochromatosis/thalassaemia, which also markedly shortens T2* <20 ms).",
    "clinicalReasoning": "Identify low myocardial native T1 with basal inferolateral LGE on CMR as the pathognomonic signature of Anderson-Fabry disease. Think \"Low native T1 = Fat or Iron\": Low native T1 + concentric LVH + basal inferolateral LGE + short PR = Anderson-Fabry disease (confirm with alpha-galactosidase A activity / GLA sequencing).",
    "clinicalManagementImplications": "Think \"Low native T1 = Fat or Iron\": Low native T1 + concentric LVH + basal inferolateral LGE + short PR = Anderson-Fabry disease (confirm with alpha-galactosidase A activity / GLA sequencing). (2023 ESC Cardiomyopathy Guidelines; 2017 SCMR/EACVI Parametric Mapping Consensus).",
    "examinationPearl": "Think \"Low native T1 = Fat or Iron\": Low native T1 + concentric LVH + basal inferolateral LGE + short PR = Anderson-Fabry disease (confirm with alpha-galactosidase A activity / GLA sequencing).",
    "commonExaminationTrap": "Cardiac amyloidosis produces markedly ELEVATED native T1 and extracellular volume (ECV >40–50%).",
    "guidelineIds": [
      {
        "id": "esc-2023-cardiomyopathies"
      },
      {
        "id": "scmr-eacvi-2017-mapping-consensus"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0961",
    "batchId": "phase-7a-batch-20",
    "title": "2024 ESC AF guideline transition to CHA2DS2-VA score",
    "category": "Arrhythmias",
    "subcategory": "2024 ESC AF guideline transition to CHA2DS2-VA score",
    "learningObjective": "Apply the updated 2024 ESC CHA2DS2-VA score without sex category for atrial fibrillation stroke risk stratification.",
    "difficulty": "Advanced",
    "questionType": "Risk stratification",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 62-year-old woman with paroxysmal non-valvular atrial fibrillation has no hypertension, no diabetes, no heart failure, no vascular disease, and no prior stroke/TIA.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 62-year-old woman with paroxysmal non-valvular atrial fibrillation has no hypertension, no diabetes, no heart failure, no vascular disease, and no prior stroke/TIA. She asks whether her female sex alone places her at sufficient stroke risk to mandate lifelong oral anticoagulation. Under the 2024 ESC Guidelines for the management of atrial fibrillation, how is sex category handled in thromboembolic risk stratification?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "2024 ESC AF guideline transition to CHA2DS2-VA score (2024 ESC Guidelines for the management of atrial fibrillation)",
        "abnormal": true
      }
    ],
    "options": [
      "Female sex has been removed from the baseline scoring tool (now CHA2DS2-VA), as sex is an age-dependent risk modifier rather than an independent risk factor; her CHA2DS2-VA score is 0 and oral anticoagulation is not indicated",
      "Female sex awards 2 points independently, mandating immediate lifelong warfarin",
      "Female sex awards 1 point, mandating immediate DOAC initiation in all women aged >50 years",
      "Aspirin 100 mg daily is recommended as Class I stroke prophylaxis for CHA2DS2-VA score 0",
      "Left atrial appendage occlusion is recommended as first-line stroke prevention for CHA2DS2-VA score 0"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "A major simplification introduced in the 2024 ESC Atrial Fibrillation Guidelines is replacing CHA2DS2-VASc with CHA2DS2-VA (removing the Sex Category \"Sc\" point). Female sex is recognised as an age-dependent stroke risk modifier rather than an independent indication for anticoagulation, simplifying decisions across sexes and non-binary individuals: CHA2DS2-VA >=2 triggers a Class I recommendation for oral anticoagulation, score 1 is Class IIa, and score 0 requires no anticoagulation (nor antiplatelet therapy, which is Class III Harm for AF stroke prevention).",
    "incorrectOptionExplanations": {
      "1": "Female sex never awarded 2 points and does not independently mandate anticoagulation.",
      "2": "Even previously under CHA2DS2-VASc, a score of 1 solely from female sex did not warrant anticoagulation.",
      "3": "Antiplatelet therapy (aspirin) is ineffective for AF stroke prevention and carries bleeding harm (Class III).",
      "4": "LAA occlusion is reserved for patients with high stroke risk and contraindications to long-term OAC, never low-risk score 0 patients."
    },
    "pathophysiology": "A major simplification introduced in the 2024 ESC Atrial Fibrillation Guidelines is replacing CHA2DS2-VASc with CHA2DS2-VA (removing the Sex Category \"Sc\" point). Female sex is recognised as an age-dependent stroke risk modifier rather than an independent indication for anticoagulation, simplifying decisions across sexes and non-binary individuals: CHA2DS2-VA >=2 triggers a Class I recommendation for oral anticoagulation, score 1 is Class IIa, and score 0 requires no anticoagulation (nor antiplatelet therapy, which is Class III Harm for AF stroke prevention).",
    "clinicalReasoning": "Apply the updated 2024 ESC CHA2DS2-VA score without sex category for atrial fibrillation stroke risk stratification. 2024 ESC AF update: CHA2DS2-VA drops the \"Sc\" (sex category) point — OAC is Class I at >=2, Class IIa at 1, and not indicated at 0 (never substitute aspirin).",
    "clinicalManagementImplications": "2024 ESC AF update: CHA2DS2-VA drops the \"Sc\" (sex category) point — OAC is Class I at >=2, Class IIa at 1, and not indicated at 0 (never substitute aspirin). (2024 ESC Guidelines for the management of atrial fibrillation).",
    "examinationPearl": "2024 ESC AF update: CHA2DS2-VA drops the \"Sc\" (sex category) point — OAC is Class I at >=2, Class IIa at 1, and not indicated at 0 (never substitute aspirin).",
    "commonExaminationTrap": "Female sex never awarded 2 points and does not independently mandate anticoagulation.",
    "guidelineIds": [
      {
        "id": "esc-2024-af"
      },
      {
        "id": "acc-aha-2023-af"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0962",
    "batchId": "phase-7a-batch-20",
    "title": "Brugada syndrome drug provocation and fever/sodium-channel blocker avoidance",
    "category": "Arrhythmias",
    "subcategory": "Brugada syndrome drug provocation and fever/sodium-channel blocker avoidance",
    "learningObjective": "Manage asymptomatic fever-induced Type 1 Brugada pattern with antipyretic education, drug avoidance, and appropriate ICD restraint.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 37-year-old asymptomatic man presents to the emergency department with influenza (temperature 39.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 37-year-old asymptomatic man presents to the emergency department with influenza (temperature 39.2 C). His ECG during the febrile illness demonstrates 2.5 mm coved ST-segment elevation followed by negative T waves in leads V1 and V2 (spontaneous/fever-induced Type 1 Brugada pattern), which resolves completely once paracetamol normalises his temperature. He has no history of syncope, nocturnal agonal respiration, or family history of sudden cardiac death. Which management plan is most appropriate under the 2022 ESC VA/SCD Guidelines?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Brugada syndrome drug provocation and fever/sodium-channel blocker avoidance (2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death)",
        "abnormal": true
      }
    ],
    "options": [
      "Implant a primary-prevention ICD immediately solely because of fever-induced Type 1 pattern in an asymptomatic patient",
      "Prescribe daily oral flecainide to stabilise cardiac sodium channels",
      "Perform immediate ajmaline provocation testing despite an already documented Type 1 Brugada ECG",
      "Discharge without counselling because fever-induced Brugada ECGs carry zero arrhythmic risk",
      "Provide strict lifestyle counselling: immediate aggressive antipyretic treatment of any fever, lifelong avoidance of Brugada-triggering drugs (brugadadrugs.org) and excessive alcohol, plus periodic follow-up without immediate ICD"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Fever impairs mutant SCN5A sodium-channel inactivation kinetics and can unmask a diagnostic Type 1 Brugada ECG pattern. In an asymptomatic individual with exclusively fever-induced Type 1 Brugada pattern and no syncope or cardiac arrest, the annual arrhythmic risk is low and prophylactic ICD implantation is NOT indicated (risk of device complications outweighs benefit). Class I universal management comprises aggressive prompt antipyretic treatment of fevers, strict avoidance of sodium-channel-blocking and Brugada-aggravating medications (brugadadrugs.org) plus excessive alcohol/cocaine, and structured clinical follow-up.",
    "incorrectOptionExplanations": {
      "0": "Asymptomatic patients with solely fever-induced Type 1 pattern do not qualify for Class I ICD implantation (which is reserved for aborted arrest, documented sustained VT, or arrhythmic syncope with spontaneous Type 1 pattern).",
      "1": "Flecainide is a Class IC sodium-channel blocker that provokes lethal VF in Brugada syndrome and is strictly contraindicated.",
      "2": "Sodium-channel blocker provocation is unnecessary once a diagnostic Type 1 pattern has already been documented.",
      "3": "Fever and sodium-channel-blocking drugs can precipitate fatal VF even in previously asymptomatic patients, making strict preventive counselling essential."
    },
    "pathophysiology": "Fever impairs mutant SCN5A sodium-channel inactivation kinetics and can unmask a diagnostic Type 1 Brugada ECG pattern. In an asymptomatic individual with exclusively fever-induced Type 1 Brugada pattern and no syncope or cardiac arrest, the annual arrhythmic risk is low and prophylactic ICD implantation is NOT indicated (risk of device complications outweighs benefit). Class I universal management comprises aggressive prompt antipyretic treatment of fevers, strict avoidance of sodium-channel-blocking and Brugada-aggravating medications (brugadadrugs.org) plus excessive alcohol/cocaine, and structured clinical follow-up.",
    "clinicalReasoning": "Manage asymptomatic fever-induced Type 1 Brugada pattern with antipyretic education, drug avoidance, and appropriate ICD restraint. In Brugada syndrome, fever is a lethal trigger — treat every fever aggressively with antipyretics, avoid sodium-channel blockers (brugadadrugs.org), and reserve ICDs for cardiac arrest, sustained VT, or arrhythmic syncope.",
    "clinicalManagementImplications": "In Brugada syndrome, fever is a lethal trigger — treat every fever aggressively with antipyretics, avoid sodium-channel blockers (brugadadrugs.org), and reserve ICDs for cardiac arrest, sustained VT, or arrhythmic syncope. (2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death).",
    "examinationPearl": "In Brugada syndrome, fever is a lethal trigger — treat every fever aggressively with antipyretics, avoid sodium-channel blockers (brugadadrugs.org), and reserve ICDs for cardiac arrest, sustained VT, or arrhythmic syncope.",
    "commonExaminationTrap": "Asymptomatic patients with solely fever-induced Type 1 pattern do not qualify for Class I ICD implantation (which is reserved for aborted arrest, documented sustained VT, or arrhythmic syncope with spontaneous Type 1 pattern).",
    "guidelineIds": [
      {
        "id": "esc-2022-va-scd"
      },
      {
        "id": "aha-acc-hrs-2017-va-scd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0963",
    "batchId": "phase-7a-batch-20",
    "title": "Catheter ablation as first-line rhythm control in HFrEF with AF (CASTLE-AF / CASTLE-HTx)",
    "category": "Arrhythmias",
    "subcategory": "Catheter ablation as first-line rhythm control in HFrEF with AF (CASTLE-AF / CASTLE-HTx)",
    "learningObjective": "Recommend catheter ablation for atrial fibrillation in selected HFrEF patients to improve LVEF and survival.",
    "difficulty": "Advanced",
    "questionType": "Guideline indication",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 61-year-old man with non-ischaemic HFrEF (LVEF 30%, NYHA class II–III on quadruple GDMT) develops recurrent symptomatic persistent atrial fibrillation over the past 6 months despite amiodarone loading.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 61-year-old man with non-ischaemic HFrEF (LVEF 30%, NYHA class II–III on quadruple GDMT) develops recurrent symptomatic persistent atrial fibrillation over the past 6 months despite amiodarone loading. Ventricular rates average 105 bpm during AF, and his heart failure symptoms worsen markedly whenever he reverts from sinus rhythm into AF. Left atrial diameter is 46 mm. Which rhythm-control intervention carries a Class I recommendation in both the 2023 ACC/AHA and 2024 ESC AF guidelines to reduce heart failure hospitalisation and mortality in this setting?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Catheter ablation as first-line rhythm control in HFrEF with AF (CASTLE-AF / CASTLE-HTx) (2023 ACC/AHA AF Guideline; 2024 ESC AF Guidelines; 2024 EHRA/HRS AF Ablation Consensus)",
        "abnormal": true
      }
    ],
    "options": [
      "Switch amiodarone to dronedarone 400 mg twice daily",
      "Switch amiodarone to oral flecainide 100 mg twice daily",
      "Discontinue all beta-blockers and initiate oral diltiazem",
      "Refer for catheter ablation (pulmonary vein isolation) of atrial fibrillation",
      "Discontinue apixaban once rate control reaches <110 bpm"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "In patients with HFrEF and symptomatic atrial fibrillation (especially suspected tachycardia-induced or AF-aggravated cardiomyopathy), randomised trials (CASTLE-AF, CABANA HF subgroup, and CASTLE-HTx) demonstrated that catheter ablation improves LVEF, quality of life, HF hospitalisations, and all-cause mortality compared with medical therapy alone. Both the 2023 ACC/AHA (Class I, Level A) and 2024 ESC AF guidelines (Class I for tachycardia-induced cardiomyopathy; Class IIa for selected HFrEF) strongly endorse catheter ablation.",
    "incorrectOptionExplanations": {
      "0": "Dronedarone increased mortality in patients with decompensated/NYHA III–IV HF or permanent AF (ANDROMEDA, PALLAS) and is contraindicated in HFrEF.",
      "1": "Flecainide is Class III Harm in structural heart disease and reduced LVEF (CAST trial).",
      "2": "Non-dihydropyridine calcium channel blockers (diltiazem/verapamil) are negatively inotropic and contraindicated in HFrEF.",
      "4": "Oral anticoagulation must be maintained according to stroke risk score regardless of rate or rhythm control."
    },
    "pathophysiology": "In patients with HFrEF and symptomatic atrial fibrillation (especially suspected tachycardia-induced or AF-aggravated cardiomyopathy), randomised trials (CASTLE-AF, CABANA HF subgroup, and CASTLE-HTx) demonstrated that catheter ablation improves LVEF, quality of life, HF hospitalisations, and all-cause mortality compared with medical therapy alone. Both the 2023 ACC/AHA (Class I, Level A) and 2024 ESC AF guidelines (Class I for tachycardia-induced cardiomyopathy; Class IIa for selected HFrEF) strongly endorse catheter ablation.",
    "clinicalReasoning": "Recommend catheter ablation for atrial fibrillation in selected HFrEF patients to improve LVEF and survival. In HFrEF with AF, flecainide, propafenone, dronedarone, and diltiazem/verapamil are all contraindicated — catheter ablation improves LVEF, HF admissions, and survival (CASTLE-AF / CASTLE-HTx).",
    "clinicalManagementImplications": "In HFrEF with AF, flecainide, propafenone, dronedarone, and diltiazem/verapamil are all contraindicated — catheter ablation improves LVEF, HF admissions, and survival (CASTLE-AF / CASTLE-HTx). (2023 ACC/AHA AF Guideline; 2024 ESC AF Guidelines; 2024 EHRA/HRS AF Ablation Consensus).",
    "examinationPearl": "In HFrEF with AF, flecainide, propafenone, dronedarone, and diltiazem/verapamil are all contraindicated — catheter ablation improves LVEF, HF admissions, and survival (CASTLE-AF / CASTLE-HTx).",
    "commonExaminationTrap": "Dronedarone increased mortality in patients with decompensated/NYHA III–IV HF or permanent AF (ANDROMEDA, PALLAS) and is contraindicated in HFrEF.",
    "guidelineIds": [
      {
        "id": "acc-aha-2023-af"
      },
      {
        "id": "esc-2024-af"
      },
      {
        "id": "ehra-hrs-2024-af-ablation"
      }
    ]
  }),
];
