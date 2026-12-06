import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_20B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    "id": "GC-0964",
    "batchId": "phase-7a-batch-20",
    "title": "Cardiac resynchronisation therapy (CRT) Class I LBBB QRS duration threshold",
    "category": "Electrophysiology and cardiac devices",
    "subcategory": "Cardiac resynchronisation therapy (CRT) Class I LBBB QRS duration threshold",
    "learningObjective": "Identify the Class I, Level A criteria for CRT implantation (sinus rhythm, LVEF <=35% on GDMT, LBBB >=150 ms).",
    "difficulty": "Foundation",
    "questionType": "Guideline indication",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 75,
    "patientDemographics": "A 66-year-old woman with non-ischaemic dilated cardiomyopathy remains in NYHA class II–III despite 4 months of optimised quadruple GDMT (sacubitril/valsartan, carvedilol, eplerenone, empagliflozin).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 66-year-old woman with non-ischaemic dilated cardiomyopathy remains in NYHA class II–III despite 4 months of optimised quadruple GDMT (sacubitril/valsartan, carvedilol, eplerenone, empagliflozin). Repeat echocardiography confirms LVEF 28%. Her 12-lead ECG shows sinus rhythm at 66 bpm with true complete left bundle branch block (LBBB) morphology and QRS duration of 162 ms. Which device therapy carries the strongest Class I, Level A recommendation to reduce both mortality and heart failure hospitalisations?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Cardiac resynchronisation therapy (CRT) Class I LBBB QRS duration threshold (2021 ESC Pacing and CRT Guidelines; 2022 AHA/ACC/HFSA Heart Failure Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Single-chamber VVI permanent pacemaker",
      "Subcutaneous implantable cardioverter-defibrillator (S-ICD) alone",
      "Leadless right ventricular pacemaker",
      "Implantable loop recorder with remote monitoring",
      "Cardiac resynchronisation therapy with defibrillator (CRT-D) or CRT-P"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Patients with symptomatic HFrEF (NYHA II–ambulatory IV), LVEF <=35% despite >=3 months of optimal GDMT, sinus rhythm, and LBBB morphology with QRS duration >=150 ms have the highest probability of reverse remodelling and survival benefit from cardiac resynchronisation therapy (Class I, Level A in both 2021 ESC Pacing/CRT and 2022 AHA/ACC/HFSA HF guidelines). Because she has primary-prevention ICD eligibility (non-ischaemic HFrEF LVEF <=35%, good functional longevity), CRT-D (or CRT-P after individualised discussion in older/comorbid non-ischaemic patients) is indicated.",
    "incorrectOptionExplanations": {
      "0": "Single-chamber RV pacing worsens electrical dyssynchrony and fails to treat HFrEF.",
      "1": "An S-ICD cannot provide biventricular resynchronisation pacing or antitachycardia pacing.",
      "2": "A leadless RV pacemaker provides no LV resynchronisation and no defibrillation.",
      "3": "An implantable loop recorder is diagnostic only and provides no therapy."
    },
    "pathophysiology": "Patients with symptomatic HFrEF (NYHA II–ambulatory IV), LVEF <=35% despite >=3 months of optimal GDMT, sinus rhythm, and LBBB morphology with QRS duration >=150 ms have the highest probability of reverse remodelling and survival benefit from cardiac resynchronisation therapy (Class I, Level A in both 2021 ESC Pacing/CRT and 2022 AHA/ACC/HFSA HF guidelines). Because she has primary-prevention ICD eligibility (non-ischaemic HFrEF LVEF <=35%, good functional longevity), CRT-D (or CRT-P after individualised discussion in older/comorbid non-ischaemic patients) is indicated.",
    "clinicalReasoning": "Identify the Class I, Level A criteria for CRT implantation (sinus rhythm, LVEF <=35% on GDMT, LBBB >=150 ms). The strongest CRT responders have LBBB >=150 ms, sinus rhythm, LVEF <=35% on GDMT, non-ischaemic aetiology, and female sex; never implant an S-ICD when CRT pacing is indicated.",
    "clinicalManagementImplications": "The strongest CRT responders have LBBB >=150 ms, sinus rhythm, LVEF <=35% on GDMT, non-ischaemic aetiology, and female sex; never implant an S-ICD when CRT pacing is indicated. (2021 ESC Pacing and CRT Guidelines; 2022 AHA/ACC/HFSA Heart Failure Guideline).",
    "examinationPearl": "The strongest CRT responders have LBBB >=150 ms, sinus rhythm, LVEF <=35% on GDMT, non-ischaemic aetiology, and female sex; never implant an S-ICD when CRT pacing is indicated.",
    "commonExaminationTrap": "Single-chamber RV pacing worsens electrical dyssynchrony and fails to treat HFrEF.",
    "guidelineIds": [
      {
        "id": "esc-2021-pacing-crt"
      },
      {
        "id": "aha-acc-hfsa-2022-hf"
      },
      {
        "id": "esc-2021-hf"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0965",
    "batchId": "phase-7a-batch-20",
    "title": "CIED pocket infection complete system extraction",
    "category": "Electrophysiology and cardiac devices",
    "subcategory": "CIED pocket infection complete system extraction",
    "learningObjective": "Mandate complete system extraction (generator and all leads) for CIED pocket infection or erosion.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 71-year-old man who underwent dual-chamber ICD generator replacement 7 weeks ago presents with an erythematous, fluctuant, tender generator pocket with purulent wound dehiscence exposing the header of the pulse generator.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 71-year-old man who underwent dual-chamber ICD generator replacement 7 weeks ago presents with an erythematous, fluctuant, tender generator pocket with purulent wound dehiscence exposing the header of the pulse generator. Blood cultures are negative, and TEE shows no lead vegetations. What is the mandatory Class I definitive management strategy for this cardiac implantable electronic device (CIED) pocket infection?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "CIED pocket infection complete system extraction (2023 ESC Endocarditis Guidelines (CIED Infection Section); 2021 ESC Pacing Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Complete transvenous removal of the entire CIED system (pulse generator AND all transvenous leads) combined with targeted systemic antibiotic therapy",
      "Oral cephalexin for 14 days with bedside needle aspiration of the pocket while leaving the device in situ",
      "Remove the pulse generator only, cap the existing leads inside the pocket, and give 7 days of IV vancomycin",
      "Local surgical wound debridement and re-closure over the intact infected generator",
      "Immediate contralateral implantation of a new ICD before extracting the infected system"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Generator exposure or frank pocket infection represents biofilm colonisation along the entire contiguous hardware track (pulse generator and intravascular leads), even when blood cultures and TEE appear negative. Under ESC and HRS CIED infection guidelines, complete extraction of the ENTIRE system (generator + all leads, Class I, Level B) alongside systemic antibiotics is mandatory; conservative salvage, pocket revision, or partial generator removal with retained capped leads results in very high relapse and sepsis mortality.",
    "incorrectOptionExplanations": {
      "1": "Aspirating a CIED pocket risks deeper seeding and antibiotics alone cannot eradicate hardware biofilm.",
      "2": "Leaving capped infected leads behind leaves a permanent intravascular biofilm nidus causing relapsing infection and endocarditis.",
      "3": "Re-closing skin over an exposed/infected generator invariably fails and risks systemic sepsis.",
      "4": "Re-implantation (if still indicated) is deferred on the contralateral side only after infected hardware removal and documented bloodstream/local clearance."
    },
    "pathophysiology": "Generator exposure or frank pocket infection represents biofilm colonisation along the entire contiguous hardware track (pulse generator and intravascular leads), even when blood cultures and TEE appear negative. Under ESC and HRS CIED infection guidelines, complete extraction of the ENTIRE system (generator + all leads, Class I, Level B) alongside systemic antibiotics is mandatory; conservative salvage, pocket revision, or partial generator removal with retained capped leads results in very high relapse and sepsis mortality.",
    "clinicalReasoning": "Mandate complete system extraction (generator and all leads) for CIED pocket infection or erosion. Never aspirate a fluctuant pacemaker/ICD pocket and never \"just remove the box\" — pocket infection or generator erosion mandates complete removal of both generator and ALL leads.",
    "clinicalManagementImplications": "Never aspirate a fluctuant pacemaker/ICD pocket and never \"just remove the box\" — pocket infection or generator erosion mandates complete removal of both generator and ALL leads. (2023 ESC Endocarditis Guidelines (CIED Infection Section); 2021 ESC Pacing Guidelines).",
    "examinationPearl": "Never aspirate a fluctuant pacemaker/ICD pocket and never \"just remove the box\" — pocket infection or generator erosion mandates complete removal of both generator and ALL leads.",
    "commonExaminationTrap": "Aspirating a CIED pocket risks deeper seeding and antibiotics alone cannot eradicate hardware biofilm.",
    "guidelineIds": [
      {
        "id": "esc-2023-endocarditis"
      },
      {
        "id": "esc-2021-pacing-crt"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0966",
    "batchId": "phase-7a-batch-20",
    "title": "MRI scanning in patients with MR-conditional versus legacy non-conditional CIEDs",
    "category": "Electrophysiology and cardiac devices",
    "subcategory": "MRI scanning in patients with MR-conditional versus legacy non-conditional CIEDs",
    "learningObjective": "Apply the HRS safety protocol enabling 1.5T MRI in patients with intact legacy non-MR-conditional transvenous CIEDs.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Guideline indication",
    "guidelineFramework": "ACC/AHA",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 68-year-old man with a 9-year-old legacy (non-MR-conditional) dual-chamber pacemaker implanted for intermittent sick sinus syndrome requires a 1.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 68-year-old man with a 9-year-old legacy (non-MR-conditional) dual-chamber pacemaker implanted for intermittent sick sinus syndrome requires a 1.5-Tesla brain MRI to evaluate new focal neurological deficits. Device interrogation shows normal battery longevity, stable normal lead impedances (520 ohms atrial, 610 ohms ventricular), normal capture thresholds (<1.0 V), and no abandoned or epicardial leads. He has an underlying sinus rhythm of 58 bpm. According to the 2017 HRS Expert Consensus Statement on MRI in Patients with CIEDs, how should this MRI request be managed?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "MRI scanning in patients with MR-conditional versus legacy non-conditional CIEDs (2017 HRS Expert Consensus Statement on Magnetic Resonance Imaging and Radiation Exposure in Patients with CIEDs)",
        "abnormal": true
      }
    ],
    "options": [
      "MRI is strictly prohibited for all non-MR-conditional pacemakers under every circumstance",
      "Perform the MRI immediately without device interrogation or reprogramming because he is not pacing-dependent",
      "Extract his functioning legacy leads solely to implant an MR-conditional system before performing the brain MRI",
      "Perform the 1.5T MRI safely under a standardised institutional protocol with pre-MRI interrogation, reprogramming to ODO/OAO (or DOO/VOO if pacing-dependent), continuous ECG/pulse oximetry monitoring with resuscitation readiness, and post-MRI interrogation/restoration",
      "Place a clinical magnet over his chest inside the MRI bore during scanning"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Large prospective registries (MagnaSafe) and the 2017 HRS Consensus Statement established that 1.5-Tesla MRI can be performed safely (Class IIa) in patients with legacy non-MR-conditional transvenous CIEDs provided there are NO fractured, epicardial, or abandoned leads and a structured institutional safety checklist is followed: pre-scan interrogation (confirming normal battery, impedance, thresholds), appropriate reprogramming (ODO/OVO for non-dependent or asynchronous DOO/VOO for pacing-dependent; tachytherapies OFF for ICDs), continuous monitoring with ACLS personnel, and immediate post-scan interrogation/reprogramming.",
    "incorrectOptionExplanations": {
      "0": "Legacy non-MR-conditional intact transvenous systems without abandoned/epicardial leads can safely undergo 1.5T MRI under HRS protocol.",
      "1": "Scanning without pre/post interrogation and reprogramming risks inappropriate inhibition, oversensing, or power-on-reset hazards.",
      "2": "Extracting well-functioning chronic leads solely to perform an MRI carries far greater procedural risk than following the validated HRS MRI protocol.",
      "4": "Never bring ferromagnetic magnets into the MRI suite — they become lethal projectiles!"
    },
    "pathophysiology": "Large prospective registries (MagnaSafe) and the 2017 HRS Consensus Statement established that 1.5-Tesla MRI can be performed safely (Class IIa) in patients with legacy non-MR-conditional transvenous CIEDs provided there are NO fractured, epicardial, or abandoned leads and a structured institutional safety checklist is followed: pre-scan interrogation (confirming normal battery, impedance, thresholds), appropriate reprogramming (ODO/OVO for non-dependent or asynchronous DOO/VOO for pacing-dependent; tachytherapies OFF for ICDs), continuous monitoring with ACLS personnel, and immediate post-scan interrogation/reprogramming.",
    "clinicalReasoning": "Apply the HRS safety protocol enabling 1.5T MRI in patients with intact legacy non-MR-conditional transvenous CIEDs. Intact legacy CIEDs without abandoned, fractured, or epicardial leads can safely undergo 1.5T MRI under HRS protocol — just verify lead integrity, reprogram appropriately, monitor continuously, and restore settings immediately afterwards.",
    "clinicalManagementImplications": "Intact legacy CIEDs without abandoned, fractured, or epicardial leads can safely undergo 1.5T MRI under HRS protocol — just verify lead integrity, reprogram appropriately, monitor continuously, and restore settings immediately afterwards. (2017 HRS Expert Consensus Statement on Magnetic Resonance Imaging and Radiation Exposure in Patients with CIEDs).",
    "examinationPearl": "Intact legacy CIEDs without abandoned, fractured, or epicardial leads can safely undergo 1.5T MRI under HRS protocol — just verify lead integrity, reprogram appropriately, monitor continuously, and restore settings immediately afterwards.",
    "commonExaminationTrap": "Legacy non-MR-conditional intact transvenous systems without abandoned/epicardial leads can safely undergo 1.5T MRI under HRS protocol.",
    "guidelineIds": [
      {
        "id": "hrs-2017-cied-mri-consensus"
      },
      {
        "id": "esc-2021-pacing-crt"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0967",
    "batchId": "phase-7a-batch-20",
    "title": "Transcatheter edge-to-edge repair (TEER) selection in secondary mitral regurgitation (COAPT criteria)",
    "category": "Valvular heart disease",
    "subcategory": "Transcatheter edge-to-edge repair (TEER) selection in secondary mitral regurgitation (COAPT criteria)",
    "learningObjective": "Identify COAPT-eligible severe secondary mitral regurgitation patients for transcatheter edge-to-edge repair (M-TEER).",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Guideline indication",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 68-year-old man with ischaemic HFrEF (LVEF 30%) remains in NYHA class III despite 6 months of maximally tolerated quadruple GDMT and CRT-D implantation.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 68-year-old man with ischaemic HFrEF (LVEF 30%) remains in NYHA class III despite 6 months of maximally tolerated quadruple GDMT and CRT-D implantation. Echocardiography reveals severe secondary (functional) mitral regurgitation with EROA 0.42 cm2, regurgitant volume 62 mL, left ventricular end-systolic diameter (LVESD) 58 mm, estimated PASP 52 mmHg, and preserved RV systolic function. Coronary angiography shows no target for further revascularisation, and mitral anatomy is suitable for clip grasping. Which intervention is strongly supported (Class IIa in ACC/AHA and Class I/IIa in ESC VHD guidelines) because this patient matches COAPT trial criteria?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Transcatheter edge-to-edge repair (TEER) selection in secondary mitral regurgitation (COAPT criteria) (2025 ESC/EACTS VHD Guidelines; 2020 ACC/AHA VHD Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Isolated surgical mechanical mitral valve replacement as first-line therapy",
      "Defer all mitral interventions and double his loop diuretic dose indefinitely",
      "Transcatheter edge-to-edge mitral valve repair (M-TEER)",
      "Percutaneous balloon mitral valvuloplasty",
      "Routine surgical tricuspid valve replacement alone"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "This patient fulfils the exact COAPT (\"disproportionate\" severe secondary MR) criteria: persistent NYHA II–IV symptoms despite maximally tolerated GDMT + CRT (if indicated), LVEF 20–50%, LVESD <=70 mm, severe secondary MR (EROA >=0.30–0.40 cm2), PASP <=70 mmHg, absence of severe RV dysfunction, and suitable leaflet anatomy. In COAPT, M-TEER dramatically reduced both heart failure hospitalisations (NNT ~3.1) and all-cause mortality (NNT ~5.9), earning strong guideline endorsement when COAPT criteria are met.",
    "incorrectOptionExplanations": {
      "0": "Isolated mitral valve surgery for secondary MR without concurrent CABG carries high perioperative risk without proven survival benefit over M-TEER.",
      "1": "Escalating diuretics alone fails to reverse volume overload and leaves high hospitalisation and mortality risk untreated.",
      "3": "Balloon valvuloplasty treats rheumatic mitral stenosis, not functional mitral regurgitation.",
      "4": "Tricuspid replacement does not correct severe functional mitral regurgitation."
    },
    "pathophysiology": "This patient fulfils the exact COAPT (\"disproportionate\" severe secondary MR) criteria: persistent NYHA II–IV symptoms despite maximally tolerated GDMT + CRT (if indicated), LVEF 20–50%, LVESD <=70 mm, severe secondary MR (EROA >=0.30–0.40 cm2), PASP <=70 mmHg, absence of severe RV dysfunction, and suitable leaflet anatomy. In COAPT, M-TEER dramatically reduced both heart failure hospitalisations (NNT ~3.1) and all-cause mortality (NNT ~5.9), earning strong guideline endorsement when COAPT criteria are met.",
    "clinicalReasoning": "Identify COAPT-eligible severe secondary mitral regurgitation patients for transcatheter edge-to-edge repair (M-TEER). COAPT-like M-TEER sweet spot: optimised GDMT (+CRT if indicated), LVEF 20–50%, LVESD <=70 mm, severe MR (large EROA relative to LV size), PASP <=70 mmHg, and preserved RV function.",
    "clinicalManagementImplications": "COAPT-like M-TEER sweet spot: optimised GDMT (+CRT if indicated), LVEF 20–50%, LVESD <=70 mm, severe MR (large EROA relative to LV size), PASP <=70 mmHg, and preserved RV function. (2025 ESC/EACTS VHD Guidelines; 2020 ACC/AHA VHD Guideline).",
    "examinationPearl": "COAPT-like M-TEER sweet spot: optimised GDMT (+CRT if indicated), LVEF 20–50%, LVESD <=70 mm, severe MR (large EROA relative to LV size), PASP <=70 mmHg, and preserved RV function.",
    "commonExaminationTrap": "Isolated mitral valve surgery for secondary MR without concurrent CABG carries high perioperative risk without proven survival benefit over M-TEER.",
    "guidelineIds": [
      {
        "id": "esc-eacts-2025-vhd"
      },
      {
        "id": "acc-aha-2020-vhd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0968",
    "batchId": "phase-7a-batch-20",
    "title": "Prosthetic heart valve anticoagulation: mechanical valve prohibition of DOACs",
    "category": "Valvular heart disease",
    "subcategory": "Prosthetic heart valve anticoagulation: mechanical valve prohibition of DOACs",
    "learningObjective": "Enforce the Class III Harm contraindication to all DOACs in patients with mechanical prosthetic valves (RE-ALIGN and PROACT Xa).",
    "difficulty": "Advanced",
    "questionType": "Treatment contraindication",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 56-year-old man who underwent bileaflet mechanical aortic valve replacement (On-X valve) 2 years ago presents to clinic frustrated with frequent INR checks on warfarin.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 56-year-old man who underwent bileaflet mechanical aortic valve replacement (On-X valve) 2 years ago presents to clinic frustrated with frequent INR checks on warfarin. He asks whether he can switch to apixaban 5 mg twice daily or dabigatran 150 mg twice daily. What is the guideline-mandated response regarding direct oral anticoagulants (DOACs) in patients with mechanical heart valves?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Prosthetic heart valve anticoagulation: mechanical valve prohibition of DOACs (2025 ESC/EACTS VHD Guidelines; 2020 ACC/AHA VHD Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Switch to apixaban 5 mg twice daily because it is proven non-inferior for On-X mechanical valves",
      "Switch to dabigatran 150 mg twice daily because direct thrombin inhibition prevents valve thrombosis",
      "Switch to aspirin plus clopidogrel dual antiplatelet therapy indefinitely",
      "Switch to rivaroxaban 20 mg once daily after 1 year post-implantation",
      "DOACs (dabigatran, apixaban, rivaroxaban, edoxaban) are strictly contraindicated (Class III Harm) in all patients with mechanical prosthetic valves; lifelong vitamin K antagonist (warfarin) therapy is mandatory"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Both RE-ALIGN (dabigatran in mechanical valves) and PROACT Xa (apixaban specifically in On-X mechanical aortic valves) were halted early due to excess valve thrombosis and thromboembolic events compared with warfarin. Under both ESC/EACTS (2025) and ACC/AHA (2020) VHD guidelines, DOACs carry a Class III (Harm) contraindication in ALL patients with mechanical prosthetic heart valves. Lifelong VKA (warfarin) remains mandatory (for On-X AVR >=3 months post-op without additional risk factors, a lower INR target of 1.5–2.0 plus low-dose aspirin may be considered under ACC/AHA, whereas standard bileaflet AVR uses INR 2.0–3.0 or 2.5).",
    "incorrectOptionExplanations": {
      "0": "PROACT Xa specifically tested apixaban in On-X mechanical aortic valves and was terminated early due to higher thromboembolic events compared with warfarin.",
      "1": "RE-ALIGN demonstrated excess valve thrombosis, stroke, and bleeding with dabigatran in mechanical valves.",
      "2": "Antiplatelet therapy alone is grossly insufficient to prevent mechanical valve thrombosis.",
      "3": "Factor Xa inhibitors are strictly contraindicated across all mechanical valves."
    },
    "pathophysiology": "Both RE-ALIGN (dabigatran in mechanical valves) and PROACT Xa (apixaban specifically in On-X mechanical aortic valves) were halted early due to excess valve thrombosis and thromboembolic events compared with warfarin. Under both ESC/EACTS (2025) and ACC/AHA (2020) VHD guidelines, DOACs carry a Class III (Harm) contraindication in ALL patients with mechanical prosthetic heart valves. Lifelong VKA (warfarin) remains mandatory (for On-X AVR >=3 months post-op without additional risk factors, a lower INR target of 1.5–2.0 plus low-dose aspirin may be considered under ACC/AHA, whereas standard bileaflet AVR uses INR 2.0–3.0 or 2.5).",
    "clinicalReasoning": "Enforce the Class III Harm contraindication to all DOACs in patients with mechanical prosthetic valves (RE-ALIGN and PROACT Xa). Never prescribe ANY DOAC for a mechanical heart valve (including On-X valves — PROACT Xa failed) or for moderate-to-severe rheumatic mitral stenosis (INVICTUS failed).",
    "clinicalManagementImplications": "Never prescribe ANY DOAC for a mechanical heart valve (including On-X valves — PROACT Xa failed) or for moderate-to-severe rheumatic mitral stenosis (INVICTUS failed). (2025 ESC/EACTS VHD Guidelines; 2020 ACC/AHA VHD Guideline).",
    "examinationPearl": "Never prescribe ANY DOAC for a mechanical heart valve (including On-X valves — PROACT Xa failed) or for moderate-to-severe rheumatic mitral stenosis (INVICTUS failed).",
    "commonExaminationTrap": "PROACT Xa specifically tested apixaban in On-X mechanical aortic valves and was terminated early due to higher thromboembolic events compared with warfarin.",
    "guidelineIds": [
      {
        "id": "esc-eacts-2025-vhd"
      },
      {
        "id": "acc-aha-2020-vhd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0969",
    "batchId": "phase-7a-batch-20",
    "title": "2025 ASE Diastolic Function evaluation in preserved LVEF",
    "category": "Echocardiography principles",
    "subcategory": "2025 ASE Diastolic Function evaluation in preserved LVEF",
    "learningObjective": "Grade diastolic dysfunction and determine elevated left ventricular filling pressures using mitral inflow, tissue Doppler e', E/e', TR velocity, and LAVI.",
    "difficulty": "Advanced",
    "questionType": "Echocardiography interpretation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 68-year-old woman with exertional dyspnoea and preserved LVEF (60%) undergoes comprehensive transthoracic echocardiography in sinus rhythm.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 68-year-old woman with exertional dyspnoea and preserved LVEF (60%) undergoes comprehensive transthoracic echocardiography in sinus rhythm. Measured parameters are: mitral inflow E/A ratio 1.4, septal e' 5.5 cm/s, lateral e' 6.8 cm/s (average E/e' ratio 16.5), peak tricuspid regurgitation velocity 3.2 m/s, and left atrial volume index (LAVI) 42 mL/m2. What do these diastolic Doppler and structural parameters indicate?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "2025 ASE Diastolic Function evaluation in preserved LVEF (2025 ASE Guidelines for the Evaluation of Left Ventricular Diastolic Function by Echocardiography)",
        "abnormal": true
      }
    ],
    "options": [
      "Normal diastolic function with normal left ventricular filling pressures",
      "Elevated left ventricular filling pressures (Grade II / pseudonormal diastolic dysfunction)",
      "Grade I impaired relaxation with unequivocally normal left atrial pressure",
      "Isolated severe tricuspid stenosis without left heart involvement",
      "Indeterminate study because E/A ratio is between 0.8 and 2.0"
    ],
    "correctIndex": 1,
    "correctAnswerExplanation": "With preserved LVEF and an E/A ratio between 0.8 and 2.0 (1.4), elevated filling pressures are diagnosed when key criteria are abnormal: reduced annular tissue Doppler velocities (septal e' <7 cm/s, lateral e' <10 cm/s), elevated average E/e' (>14, here 16.5), elevated TR velocity (>2.8 m/s, here 3.2 m/s), and enlarged left atrium (LAVI >34 mL/m2, here 42 mL/m2). Because all markers are abnormal alongside E/A 1.4, this represents Grade II (pseudonormal) diastolic dysfunction with elevated left ventricular filling pressures.",
    "incorrectOptionExplanations": {
      "0": "Severely reduced e', average E/e' >14, TR velocity >2.8 m/s, and LAVI >34 mL/m2 confirm clearly abnormal diastolic function and elevated LAP.",
      "2": "Grade I diastolic dysfunction has E/A <=0.8 with E <=50 cm/s and normal filling pressures.",
      "3": "An elevated TR velocity reflects elevated pulmonary artery systolic pressure secondary to elevated left atrial pressure, not tricuspid stenosis.",
      "4": "The study is fully diagnostic (not indeterminate) because all confirmatory criteria concordantly show elevated filling pressures."
    },
    "pathophysiology": "With preserved LVEF and an E/A ratio between 0.8 and 2.0 (1.4), elevated filling pressures are diagnosed when key criteria are abnormal: reduced annular tissue Doppler velocities (septal e' <7 cm/s, lateral e' <10 cm/s), elevated average E/e' (>14, here 16.5), elevated TR velocity (>2.8 m/s, here 3.2 m/s), and enlarged left atrium (LAVI >34 mL/m2, here 42 mL/m2). Because all markers are abnormal alongside E/A 1.4, this represents Grade II (pseudonormal) diastolic dysfunction with elevated left ventricular filling pressures.",
    "clinicalReasoning": "Grade diastolic dysfunction and determine elevated left ventricular filling pressures using mitral inflow, tissue Doppler e', E/e', TR velocity, and LAVI. When E/A looks \"normal\" (0.8–2.0), check the triad of elevated LAP: average E/e' >14, TR velocity >2.8 m/s, and LAVI >34 mL/m2 (plus LA reservoir strain <18% in 2025 ASE).",
    "clinicalManagementImplications": "When E/A looks \"normal\" (0.8–2.0), check the triad of elevated LAP: average E/e' >14, TR velocity >2.8 m/s, and LAVI >34 mL/m2 (plus LA reservoir strain <18% in 2025 ASE). (2025 ASE Guidelines for the Evaluation of Left Ventricular Diastolic Function by Echocardiography).",
    "examinationPearl": "When E/A looks \"normal\" (0.8–2.0), check the triad of elevated LAP: average E/e' >14, TR velocity >2.8 m/s, and LAVI >34 mL/m2 (plus LA reservoir strain <18% in 2025 ASE).",
    "commonExaminationTrap": "Severely reduced e', average E/e' >14, TR velocity >2.8 m/s, and LAVI >34 mL/m2 confirm clearly abnormal diastolic function and elevated LAP.",
    "guidelineIds": [
      {
        "id": "ase-2025-diastolic-function"
      },
      {
        "id": "hfa-esc-2019-hfpef-consensus"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0970",
    "batchId": "phase-7a-batch-20",
    "title": "Proximal isovelocity surface area (PISA) EROA calculation in mitral regurgitation",
    "category": "Echocardiography principles",
    "subcategory": "Proximal isovelocity surface area (PISA) EROA calculation in mitral regurgitation",
    "learningObjective": "Compute mitral regurgitant EROA from hemispheric PISA radius, aliasing velocity, and peak CW regurgitant velocity.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Clinical calculation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 105,
    "patientDemographics": "During colour Doppler evaluation of a central primary mitral regurgitation jet from the apical four-chamber view, the Nyquist aliasing velocity (Va) is shifted downward in the direction of the jet to 40 cm/s.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "During colour Doppler evaluation of a central primary mitral regurgitation jet from the apical four-chamber view, the Nyquist aliasing velocity (Va) is shifted downward in the direction of the jet to 40 cm/s. The measured hemispheric PISA radius (r) is 1.0 cm at mid-systole, and the continuous-wave Doppler peak regurgitant velocity (Vmax) is 500 cm/s (5.0 m/s). What is the calculated effective regurgitant orifice area (EROA) and severity grading for primary mitral regurgitation?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Proximal isovelocity surface area (PISA) EROA calculation in mitral regurgitation (2017 ASE Recommendations for Noninvasive Evaluation of Native Valvular Regurgitation)",
        "abnormal": true
      }
    ],
    "options": [
      "0.16 cm2 — mild mitral regurgitation",
      "0.25 cm2 — moderate mitral regurgitation",
      "0.31 cm2 — moderate-to-severe mitral regurgitation",
      "0.80 cm2 — severe mitral regurgitation (calculation error omitting pi)",
      "0.50 cm2 — severe primary mitral regurgitation (EROA >=0.40 cm2)"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Using the hemispheric PISA formula: Regurgitant flow rate Q = 2 x pi x r^2 x Va = 2 x 3.1416 x (1.0 cm)^2 x 40 cm/s = 251.3 mL/s. Then EROA = Q / Vmax = 251.3 / 500 = 0.50 cm2. (Quick bedside shortcut when Va = 40 cm/s and Vmax = 500 cm/s: EROA approx 0.5 x r^2 = 0.50 cm2!) An EROA >=0.40 cm2 defines severe primary mitral regurgitation under ASE/EACVI guidelines.",
    "incorrectOptionExplanations": {
      "0": "0.16 cm2 underestimates 2*pi*r^2*Va / Vmax by roughly threefold.",
      "1": "0.25 cm2 omits the factor of 2 in the hemisphere surface area formula (2*pi*r^2).",
      "2": "0.31 cm2 does not match 251.3 / 500.",
      "3": "0.80 cm2 is arithmetically incorrect."
    },
    "pathophysiology": "Using the hemispheric PISA formula: Regurgitant flow rate Q = 2 x pi x r^2 x Va = 2 x 3.1416 x (1.0 cm)^2 x 40 cm/s = 251.3 mL/s. Then EROA = Q / Vmax = 251.3 / 500 = 0.50 cm2. (Quick bedside shortcut when Va = 40 cm/s and Vmax = 500 cm/s: EROA approx 0.5 x r^2 = 0.50 cm2!) An EROA >=0.40 cm2 defines severe primary mitral regurgitation under ASE/EACVI guidelines.",
    "clinicalReasoning": "Compute mitral regurgitant EROA from hemispheric PISA radius, aliasing velocity, and peak CW regurgitant velocity. PISA shortcut: when baseline-shifted aliasing velocity is 40 cm/s and MR Vmax is 500 cm/s, EROA ≈ r^2 / 2 — so a PISA radius >=0.9 cm immediately signals severe primary MR (EROA >=0.40 cm2).",
    "clinicalManagementImplications": "PISA shortcut: when baseline-shifted aliasing velocity is 40 cm/s and MR Vmax is 500 cm/s, EROA ≈ r^2 / 2 — so a PISA radius >=0.9 cm immediately signals severe primary MR (EROA >=0.40 cm2). (2017 ASE Recommendations for Noninvasive Evaluation of Native Valvular Regurgitation).",
    "examinationPearl": "PISA shortcut: when baseline-shifted aliasing velocity is 40 cm/s and MR Vmax is 500 cm/s, EROA ≈ r^2 / 2 — so a PISA radius >=0.9 cm immediately signals severe primary MR (EROA >=0.40 cm2).",
    "commonExaminationTrap": "0.16 cm2 underestimates 2*pi*r^2*Va / Vmax by roughly threefold.",
    "guidelineIds": [
      {
        "id": "ase-2017-native-regurgitation"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0971",
    "batchId": "phase-7a-batch-20",
    "title": "Right ventricular systolic function assessment (TAPSE, S', FAC, RV free-wall strain)",
    "category": "Echocardiography principles",
    "subcategory": "Right ventricular systolic function assessment (TAPSE, S', FAC, RV free-wall strain)",
    "learningObjective": "Avoid misdiagnosing postoperative RV failure from isolated reduced TAPSE/S' after sternotomy by integrating FAC and 3D RVEF.",
    "difficulty": "Advanced",
    "questionType": "Echocardiography interpretation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 64-year-old man who underwent uncomplicated surgical aortic valve replacement via median sternotomy 3 months ago returns for routine postoperative transthoracic echocardiography.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 64-year-old man who underwent uncomplicated surgical aortic valve replacement via median sternotomy 3 months ago returns for routine postoperative transthoracic echocardiography. He feels completely well with excellent exercise capacity. Echocardiography shows normal prosthetic valve function, normal LVEF (62%), normal right ventricular size, RV fractional area change (FAC) 44%, 3D RVEF 52%, and RV free-wall longitudinal strain -24%, but his tricuspid annular plane systolic excursion (TAPSE) is 13 mm and lateral tricuspid annular S' is 7.8 cm/s. How should the isolated reduction in TAPSE and S' alongside normal FAC, 3D RVEF, and RV free-wall strain be interpreted?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Right ventricular systolic function assessment (TAPSE, S', FAC, RV free-wall strain) (2025 ASE Guidelines for the Echocardiographic Assessment of the Right Heart in Adults)",
        "abnormal": true
      }
    ],
    "options": [
      "Expected post-pericardiotomy loss of basal longitudinal annular excursion despite preserved global right ventricular systolic function",
      "Acute severe postoperative right ventricular infarction requiring emergent coronary angiography",
      "Severe pulmonary arterial hypertension requiring immediate epoprostenol infusion",
      "Constrictive pericarditis requiring urgent pericardiectomy",
      "Severe prosthetic valve paravalvular leak causing acute right heart failure"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Following cardiac surgery with pericardiotomy (median sternotomy), disruption of pericardial restraint and postoperative anterior adhesions predictably reduce longitudinal basal tricuspid annular excursion (TAPSE <17 mm and tissue Doppler S' <9.5 cm/s) while compensatory radial/transverse contraction preserves overall RV ejection. Under the 2025 ASE Right Heart Guidelines, clinicians must NOT diagnose RV failure from isolated low TAPSE/S' after cardiac surgery; global RV metrics such as RV FAC (>=35%), 3D RVEF (>=45%), and RV free-wall strain confirm preserved global RV systolic function.",
    "incorrectOptionExplanations": {
      "1": "Normal RV size, normal FAC (44%), normal 3D RVEF (52%), and asymptomatic status exclude acute RV infarction.",
      "2": "There is no evidence of pulmonary hypertension or RV dilatation.",
      "3": "Postoperative low TAPSE is a universal benign post-sternotomy phenomenon and does not indicate constrictive pericarditis.",
      "4": "Prosthetic valve function is explicitly normal."
    },
    "pathophysiology": "Following cardiac surgery with pericardiotomy (median sternotomy), disruption of pericardial restraint and postoperative anterior adhesions predictably reduce longitudinal basal tricuspid annular excursion (TAPSE <17 mm and tissue Doppler S' <9.5 cm/s) while compensatory radial/transverse contraction preserves overall RV ejection. Under the 2025 ASE Right Heart Guidelines, clinicians must NOT diagnose RV failure from isolated low TAPSE/S' after cardiac surgery; global RV metrics such as RV FAC (>=35%), 3D RVEF (>=45%), and RV free-wall strain confirm preserved global RV systolic function.",
    "clinicalReasoning": "Avoid misdiagnosing postoperative RV failure from isolated reduced TAPSE/S' after sternotomy by integrating FAC and 3D RVEF. After median sternotomy, TAPSE and RV S' almost always drop below normal thresholds despite normal global RV function — rely on RV FAC (>=35%), 3D RVEF (>=45%), and RV size.",
    "clinicalManagementImplications": "After median sternotomy, TAPSE and RV S' almost always drop below normal thresholds despite normal global RV function — rely on RV FAC (>=35%), 3D RVEF (>=45%), and RV size. (2025 ASE Guidelines for the Echocardiographic Assessment of the Right Heart in Adults).",
    "examinationPearl": "After median sternotomy, TAPSE and RV S' almost always drop below normal thresholds despite normal global RV function — rely on RV FAC (>=35%), 3D RVEF (>=45%), and RV size.",
    "commonExaminationTrap": "Normal RV size, normal FAC (44%), normal 3D RVEF (52%), and asymptomatic status exclude acute RV infarction.",
    "guidelineIds": [
      {
        "id": "ase-2025-right-heart-ph"
      },
      {
        "id": "ase-eacvi-2015-chamber-quantification"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0972",
    "batchId": "phase-7a-batch-20",
    "title": "Pre-TAVI cardiac CT annular sizing and coronary ostial height risk",
    "category": "Advanced cardiac imaging",
    "subcategory": "Pre-TAVI cardiac CT annular sizing and coronary ostial height risk",
    "learningObjective": "Use mid-systolic TAVI CT reconstructions for annular sizing and recognise predictors of acute coronary ostial obstruction.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Investigation interpretation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 105,
    "patientDemographics": "An 81-year-old woman with symptomatic severe trileaflet aortic stenosis undergoes ECG-gated multi-detector CT angiography for TAVI planning.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "An 81-year-old woman with symptomatic severe trileaflet aortic stenosis undergoes ECG-gated multi-detector CT angiography for TAVI planning. Mid-systolic (30% R-R interval) reconstruction at the basal aortic virtual annulus demonstrates an annular area of 430 mm2, perimeter 74 mm, left coronary ostium height 8.2 mm above the annular plane, narrow sinus of Valsalva diameter 26.5 mm, and a bulky 15-mm calcified left coronary cusp leaflet. Which high-risk procedural complication is specifically predicted by this CT geometry, and why is mid-systolic gating used for annular sizing?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Pre-TAVI cardiac CT annular sizing and coronary ostial height risk (2019 SCCT Expert Consensus Document on Computed Tomography Imaging Before TAVI)",
        "abnormal": true
      }
    ],
    "options": [
      "Aortic coarctation; mid-systole is used because the annulus is smallest during systole",
      "Mitral annular disjunction; diastole is preferred for all TAVI valve sizing",
      "High risk of acute left main coronary ostial obstruction during TAVI (low coronary height <10 mm, narrow SoV <30 mm, long calcified cusp); mid-systolic gating is used because the aortic annulus achieves its maximal area/perimeter in systole, preventing valve undersizing",
      "Acute tricuspid regurgitation; systolic gating eliminates motion artefact only in the right heart",
      "Zero procedural risk because a coronary height of 8.2 mm exceeds all safety margins"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "Under the 2019 SCCT TAVI CT Consensus, aortic annular area and perimeter are measured in mid-systole (20–40% R-R interval) when the annulus attains its largest, most circular conformation — measuring in diastole risks valve undersizing and paravalvular leak. Furthermore, coronary height <10–12 mm (especially <10 mm), narrow sinuses of Valsalva (<30 mm), and a bulky calcified leaflet longer than the coronary height predict catastrophic acute coronary ostial obstruction upon native leaflet displacement, requiring protective strategies (e.g., coronary wire/chimney stent protection, BASILICA leaflet laceration, or SAVR).",
    "incorrectOptionExplanations": {
      "0": "The aortic annulus is LARGEST (not smallest) in mid-systole, and these findings do not indicate coarctation.",
      "1": "Measuring the TAVI annulus exclusively in diastole underestimates true systolic dimensions and risks undersizing.",
      "3": "TAVI CT planning addresses the aortic root/coronaries/iliofemoral access, not tricuspid regurgitation.",
      "4": "A left main height of 8.2 mm (<10 mm) with narrow sinuses (26.5 mm) is a classic high-risk feature for coronary obstruction."
    },
    "pathophysiology": "Under the 2019 SCCT TAVI CT Consensus, aortic annular area and perimeter are measured in mid-systole (20–40% R-R interval) when the annulus attains its largest, most circular conformation — measuring in diastole risks valve undersizing and paravalvular leak. Furthermore, coronary height <10–12 mm (especially <10 mm), narrow sinuses of Valsalva (<30 mm), and a bulky calcified leaflet longer than the coronary height predict catastrophic acute coronary ostial obstruction upon native leaflet displacement, requiring protective strategies (e.g., coronary wire/chimney stent protection, BASILICA leaflet laceration, or SAVR).",
    "clinicalReasoning": "Use mid-systolic TAVI CT reconstructions for annular sizing and recognise predictors of acute coronary ostial obstruction. Pre-TAVI CT red flags for coronary obstruction: coronary ostial height <10 mm, sinus of Valsalva diameter <30 mm, and native leaflet length exceeding coronary height (consider BASILICA or chimney protection).",
    "clinicalManagementImplications": "Pre-TAVI CT red flags for coronary obstruction: coronary ostial height <10 mm, sinus of Valsalva diameter <30 mm, and native leaflet length exceeding coronary height (consider BASILICA or chimney protection). (2019 SCCT Expert Consensus Document on Computed Tomography Imaging Before TAVI).",
    "examinationPearl": "Pre-TAVI CT red flags for coronary obstruction: coronary ostial height <10 mm, sinus of Valsalva diameter <30 mm, and native leaflet length exceeding coronary height (consider BASILICA or chimney protection).",
    "commonExaminationTrap": "The aortic annulus is LARGEST (not smallest) in mid-systole, and these findings do not indicate coarctation.",
    "guidelineIds": [
      {
        "id": "scct-2019-tavi-ct-consensus"
      },
      {
        "id": "eacvi-scct-2020-structural-ct"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0973",
    "batchId": "phase-7a-batch-20",
    "title": "Intravascular lithotripsy for deep concentric calcified coronary stenosis",
    "category": "Interventional cardiology",
    "subcategory": "Intravascular lithotripsy for deep concentric calcified coronary stenosis",
    "learningObjective": "Apply the OCT Rule of 5s calcium criteria and perform dedicated calcium modification (IVL or atherectomy) prior to stent deployment.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 73-year-old man with stable angina undergoes PCI of a severe mid-LAD stenosis.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 73-year-old man with stable angina undergoes PCI of a severe mid-LAD stenosis. Optical coherence tomography (OCT) prior to stenting demonstrates a 360-degree circumferential arc of coronary calcium with maximal calcium thickness of 1.1 mm and longitudinal calcium length of 14 mm (OCT calcium score 4/4). A 3.0 mm non-compliant balloon inflated to 20 atm leaves a pronounced focal \"dog-bone\" waist. Which lesion preparation step is essential BEFORE deploying a drug-eluting stent to prevent severe stent under-expansion?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Intravascular lithotripsy for deep concentric calcified coronary stenosis (EAPCI Consensus on Intracoronary Imaging; 2024 ESC CCS Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Deploy a drug-eluting stent directly into the unexpanded calcified waist and hope it expands later",
      "Abandon the procedure immediately because circumferential calcium cannot be modified percutaneously",
      "Inflate an oversized 4.0 mm semi-compliant balloon to 28 atm in the 3.0 mm vessel",
      "Perform plain thrombectomy aspiration across the calcified plaque",
      "Perform dedicated calcium modification (such as intravascular lithotripsy [IVL] or rotational/orbital atherectomy) to fracture the concentric calcium ring and confirm full balloon expansion before stent implantation"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "On OCT, the validated \"Rule of 5s\" (calcium arc >180 degrees, thickness >0.5 mm, length >5 mm — score 4/4 here) predicts a very high risk of stent under-expansion if standard balloon dilatation alone is used. Deploying a stent across an undilatable \"dog-bone\" waist traps the stent permanently under-expanded (a major cause of stent thrombosis and restenosis). Dedicated calcium modification — particularly intravascular lithotripsy (IVL, which fractures both superficial and deep concentric circumferential calcium with low perforation risk) or rotational/orbital atherectomy — must achieve calcium fracture and full 1:1 non-compliant balloon expansion PRIOR to stent deployment.",
    "incorrectOptionExplanations": {
      "0": "Never deploy a stent before achieving full balloon expansion across a calcified lesion — rescuing an under-expanded stent is far more hazardous.",
      "1": "Modern calcium modification (IVL, atherectomy, cutting/scoring balloons) reliably treats concentric calcified lesions.",
      "2": "Grossly oversizing a semi-compliant balloon at extreme pressure causes catastrophic coronary perforation.",
      "3": "Thrombectomy catheters remove soft thrombus and have zero effect on rock-hard calcified plaque."
    },
    "pathophysiology": "On OCT, the validated \"Rule of 5s\" (calcium arc >180 degrees, thickness >0.5 mm, length >5 mm — score 4/4 here) predicts a very high risk of stent under-expansion if standard balloon dilatation alone is used. Deploying a stent across an undilatable \"dog-bone\" waist traps the stent permanently under-expanded (a major cause of stent thrombosis and restenosis). Dedicated calcium modification — particularly intravascular lithotripsy (IVL, which fractures both superficial and deep concentric circumferential calcium with low perforation risk) or rotational/orbital atherectomy — must achieve calcium fracture and full 1:1 non-compliant balloon expansion PRIOR to stent deployment.",
    "clinicalReasoning": "Apply the OCT Rule of 5s calcium criteria and perform dedicated calcium modification (IVL or atherectomy) prior to stent deployment. OCT \"Rule of 5s\" (>180° arc, >0.5 mm thickness, >5 mm length) = high risk of stent under-expansion; fracture the calcium ring with IVL or atherectomy and prove full balloon expansion BEFORE stenting.",
    "clinicalManagementImplications": "OCT \"Rule of 5s\" (>180° arc, >0.5 mm thickness, >5 mm length) = high risk of stent under-expansion; fracture the calcium ring with IVL or atherectomy and prove full balloon expansion BEFORE stenting. (EAPCI Consensus on Intracoronary Imaging; 2024 ESC CCS Guidelines).",
    "examinationPearl": "OCT \"Rule of 5s\" (>180° arc, >0.5 mm thickness, >5 mm length) = high risk of stent under-expansion; fracture the calcium ring with IVL or atherectomy and prove full balloon expansion BEFORE stenting.",
    "commonExaminationTrap": "Never deploy a stent before achieving full balloon expansion across a calcified lesion — rescuing an under-expanded stent is far more hazardous.",
    "guidelineIds": [
      {
        "id": "eapci-2018-intracoronary-imaging-p1"
      },
      {
        "id": "esc-2024-ccs"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0974",
    "batchId": "phase-7a-batch-20",
    "title": "Ellis Type III free-jet coronary perforation immediate catheterisation laboratory management",
    "category": "Interventional cardiology",
    "subcategory": "Ellis Type III free-jet coronary perforation immediate catheterisation laboratory management",
    "learningObjective": "Execute immediate low-pressure balloon tamponade, pericardiocentesis, and covered-stent sealing for Ellis Type III coronary perforation.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate immediate management",
    "guidelineFramework": "ACC/AHA",
    "estimatedTimeSec": 90,
    "patientDemographics": "During high-pressure post-dilatation of a calcified mid-RCA stent, the patient suddenly develops severe chest pain and hypotension (BP 76/48 mmHg).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "During high-pressure post-dilatation of a calcified mid-RCA stent, the patient suddenly develops severe chest pain and hypotension (BP 76/48 mmHg). Repeat contrast injection shows brisk, continuous extravasation of contrast directly into the pericardial space (Ellis Type III coronary perforation) with rapid pericardial staining. What is the immediate first-second mechanical manoeuvre inside the coronary artery to halt pericardial bleeding while preparing definitive sealing?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Ellis Type III free-jet coronary perforation immediate catheterisation laboratory management (2021 ACC/AHA/SCAI Coronary Artery Revascularization Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Administer full-dose intravenous protamine sulfate immediately before removing or inflating any intracoronary equipment",
      "Remove the coronary guidewire completely so the vessel can clot spontaneously",
      "Administer intravenous glycoprotein IIb/IIIa inhibitor to prevent stent thrombosis",
      "Immediately inflate a 1:1 sized balloon catheter at low pressure (4–6 atm) across the perforation site to achieve temporary tamponade while preparing pericardiocentesis and a covered stent (using a dual-guide \"ping-pong\" technique if needed)",
      "Inject 50 mL of high-pressure contrast repeatedly to measure perforation diameter"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "In Ellis Type III (free-jet) coronary perforation of a large epicardial vessel, the absolute first immediate step (within seconds) is inflating a 1:1 sized balloon catheter at low pressure (4–6 atm) directly over the perforation site to arrest ongoing extravasation into the pericardium. Simultaneously, summon echocardiography/pericardiocentesis for cardiac tamponade, maintain wire position, and prepare definitive sealing with a PTFE/polyurethane covered stent (often via a second guiding catheter \"ping-pong\" technique to minimise balloon-deflation bleeding). Avoid premature protamine while intracoronary equipment remains in place unless refractory bleeding persists after sealing, as it triggers catastrophic catheter/stent thrombosis.",
    "incorrectOptionExplanations": {
      "0": "Giving protamine while wires and balloons remain inside the coronary tree causes lethal acute thrombosis of the vessel and guide catheter.",
      "1": "Pulling the coronary guidewire sacrifices access to the perforation and makes delivering a tamponade balloon or covered stent impossible.",
      "2": "GP IIb/IIIa inhibitors dramatically worsen catastrophic intrapericardial haemorrhage and must be stopped/avoided.",
      "4": "Repeated high-pressure contrast injections pump more fluid directly into the pericardial sac, accelerating cardiac tamponade."
    },
    "pathophysiology": "In Ellis Type III (free-jet) coronary perforation of a large epicardial vessel, the absolute first immediate step (within seconds) is inflating a 1:1 sized balloon catheter at low pressure (4–6 atm) directly over the perforation site to arrest ongoing extravasation into the pericardium. Simultaneously, summon echocardiography/pericardiocentesis for cardiac tamponade, maintain wire position, and prepare definitive sealing with a PTFE/polyurethane covered stent (often via a second guiding catheter \"ping-pong\" technique to minimise balloon-deflation bleeding). Avoid premature protamine while intracoronary equipment remains in place unless refractory bleeding persists after sealing, as it triggers catastrophic catheter/stent thrombosis.",
    "clinicalReasoning": "Execute immediate low-pressure balloon tamponade, pericardiocentesis, and covered-stent sealing for Ellis Type III coronary perforation. Ellis Type III perforation rule #1: NEVER pull the wire and IMMEDIATELY inflate a 1:1 balloon at low pressure across the tear, treat tamponade with pericardiocentesis, and seal with a covered stent.",
    "clinicalManagementImplications": "Ellis Type III perforation rule #1: NEVER pull the wire and IMMEDIATELY inflate a 1:1 balloon at low pressure across the tear, treat tamponade with pericardiocentesis, and seal with a covered stent. (2021 ACC/AHA/SCAI Coronary Artery Revascularization Guideline).",
    "examinationPearl": "Ellis Type III perforation rule #1: NEVER pull the wire and IMMEDIATELY inflate a 1:1 balloon at low pressure across the tear, treat tamponade with pericardiocentesis, and seal with a covered stent.",
    "commonExaminationTrap": "Giving protamine while wires and balloons remain inside the coronary tree causes lethal acute thrombosis of the vessel and guide catheter.",
    "guidelineIds": [
      {
        "id": "acc-aha-scai-2021-revasc"
      }
    ]
  }),
];
