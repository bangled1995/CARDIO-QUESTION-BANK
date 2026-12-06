import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_19A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    "id": "GC-0901",
    "batchId": "phase-7a-batch-19",
    "title": "Left main STEMI equivalent and aVR elevation",
    "category": "Acute coronary syndromes",
    "subcategory": "Left main STEMI equivalent and aVR elevation",
    "learningObjective": "Recognise the high-risk aVR ST-elevation plus diffuse ST-depression ECG signature and activate immediate invasive management.",
    "difficulty": "Advanced",
    "questionType": "ECG interpretation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 68-year-old man presents to the emergency department with 45 minutes of crushing retrosternal chest pain, diaphoresis, and hypotension (BP 86/54 mmHg, HR 108/min).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 68-year-old man presents to the emergency department with 45 minutes of crushing retrosternal chest pain, diaphoresis, and hypotension (BP 86/54 mmHg, HR 108/min). His 12-lead ECG shows 2.5 mm ST-segment elevation in lead aVR, 1.5 mm ST-segment elevation in lead V1, and widespread horizontal ST-segment depression of 2.5 to 3.5 mm across leads I, II, aVL, and V3 to V6. Point-of-care echocardiography shows global left ventricular hypokinesis without pericardial effusion or aortic intimal flap. Which coronary anatomical lesion and immediate management pathway are most strongly indicated?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Left main STEMI equivalent and aVR elevation (2023 ESC Guidelines for the management of acute coronary syndromes)",
        "abnormal": true
      }
    ],
    "options": [
      "Distal right coronary artery occlusion; manage with delayed angiography within 24 hours",
      "Isolated first diagonal branch occlusion; initiate intravenous beta-blocker and observe",
      "Vasospastic angina affecting the obtuse marginal branch; treat exclusively with oral diltiazem",
      "Severe left main coronary artery or proximal multivessel occlusion; activate emergent coronary angiography",
      "Critical unprotected left main or severe proximal three-vessel ischaemia; initiate immediate primary PCI pathway with haemodynamic readiness"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Widespread horizontal ST-segment depression in six or more leads accompanied by ST-segment elevation in aVR (typically exceeding V1) with haemodynamic compromise is a high-risk ECG pattern indicating severe subendocardial ischaemia from left main coronary artery obstruction, proximal LAD occlusion, or severe multivessel disease. Under the 2023 ESC ACS guidelines, haemodynamic instability or ongoing refractory ischaemia warrants an immediate invasive strategy (<2 hours) with readiness for mechanical circulatory support and multidisciplinary Heart Team input.",
    "incorrectOptionExplanations": {
      "0": "Distal RCA occlusion produces inferior ST elevation (II, III, aVF) rather than diffuse anterior-lateral depression with aVR elevation, and cardiogenic shock forbids a 24-hour delay.",
      "1": "First diagonal occlusion typically causes focal ST elevation in I, aVL, and V2, and intravenous beta-blockers are contraindicated in acute hypotension.",
      "2": "Haemodynamic collapse with diffuse ischaemia mandates urgent coronary angiography to exclude critical obstructive left main or multivessel disease.",
      "3": "Although left main or multivessel disease is accurate, option E more completely specifies the primary PCI pathway and haemodynamic support readiness required for cardiogenic shock."
    },
    "pathophysiology": "Widespread horizontal ST-segment depression in six or more leads accompanied by ST-segment elevation in aVR (typically exceeding V1) with haemodynamic compromise is a high-risk ECG pattern indicating severe subendocardial ischaemia from left main coronary artery obstruction, proximal LAD occlusion, or severe multivessel disease. Under the 2023 ESC ACS guidelines, haemodynamic instability or ongoing refractory ischaemia warrants an immediate invasive strategy (<2 hours) with readiness for mechanical circulatory support and multidisciplinary Heart Team input.",
    "clinicalReasoning": "Recognise the high-risk aVR ST-elevation plus diffuse ST-depression ECG signature and activate immediate invasive management. ST elevation in aVR > V1 with diffuse ST depression in >=6 leads predicts left main or severe three-vessel disease and mandates urgent catheterisation when accompanied by ongoing ischaemia or shock.",
    "clinicalManagementImplications": "ST elevation in aVR > V1 with diffuse ST depression in >=6 leads predicts left main or severe three-vessel disease and mandates urgent catheterisation when accompanied by ongoing ischaemia or shock. (2023 ESC Guidelines for the management of acute coronary syndromes).",
    "examinationPearl": "ST elevation in aVR > V1 with diffuse ST depression in >=6 leads predicts left main or severe three-vessel disease and mandates urgent catheterisation when accompanied by ongoing ischaemia or shock.",
    "commonExaminationTrap": "Distal RCA occlusion produces inferior ST elevation (II, III, aVF) rather than diffuse anterior-lateral depression with aVR elevation, and cardiogenic shock forbids a 24-hour delay.",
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
    "id": "GC-0902",
    "batchId": "phase-7a-batch-19",
    "title": "Post-MI acute papillary muscle rupture",
    "category": "Acute coronary syndromes",
    "subcategory": "Post-MI acute papillary muscle rupture",
    "learningObjective": "Identify posteromedial papillary muscle rupture after inferior MI and explain its vascular vulnerability.",
    "difficulty": "Foundation",
    "questionType": "Complication recognition",
    "guidelineFramework": "ACC/AHA",
    "estimatedTimeSec": 75,
    "patientDemographics": "A 71-year-old woman presents 4 days after a late-presenting inferior STEMI treated with delayed stenting of the right coronary artery.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 71-year-old woman presents 4 days after a late-presenting inferior STEMI treated with delayed stenting of the right coronary artery. She suddenly develops severe dyspnoea, pulmonary oedema, and hypotension (BP 78/50 mmHg, HR 124/min). Auscultation reveals a soft, short systolic murmur at the apex and bibasilar crackles. Urgent transthoracic echocardiography demonstrates a flail posterior mitral leaflet with torrential eccentric mitral regurgitation directed anteriorly and a hyperdynamic left ventricle. Which anatomical structure has most likely ruptured and why is it uniquely vulnerable?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Post-MI acute papillary muscle rupture (2025 ACC/AHA Guideline for the Management of Patients With Acute Coronary Syndromes)",
        "abnormal": true
      }
    ],
    "options": [
      "Posteromedial papillary muscle, because it typically receives a single blood supply from the posterior descending artery",
      "Anterolateral papillary muscle, because it is perfused exclusively by the conus branch of the right coronary artery",
      "Interventricular septum, because the posterior descending artery does not supply septal perforators",
      "Anterior mitral chordae tendineae, because they lack collateral flow from the left circumflex artery",
      "Right ventricular free wall moderator band, because inferior infarction selectively causes apical thinning"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Acute severe mitral regurgitation 3 to 5 days after an inferior myocardial infarction is classically caused by rupture of the posteromedial papillary muscle. Unlike the anterolateral papillary muscle (which receives dual blood supply from both the LAD and left circumflex arteries), the posteromedial papillary muscle typically has a single blood supply from the posterior descending artery, making it highly vulnerable to necrosis and rupture.",
    "incorrectOptionExplanations": {
      "1": "The anterolateral papillary muscle enjoys dual blood supply from the LAD and circumflex arteries, making rupture far less common.",
      "2": "Ventricular septal rupture causes a left-to-right shunt across the septum rather than a flail mitral leaflet with torrential mitral regurgitation.",
      "3": "Ischaemic papillary muscle rupture occurs at the infarcted muscular head rather than isolated avulsion of anterior chordae.",
      "4": "The moderator band is a right ventricular structure and does not support the mitral valve apparatus."
    },
    "pathophysiology": "Acute severe mitral regurgitation 3 to 5 days after an inferior myocardial infarction is classically caused by rupture of the posteromedial papillary muscle. Unlike the anterolateral papillary muscle (which receives dual blood supply from both the LAD and left circumflex arteries), the posteromedial papillary muscle typically has a single blood supply from the posterior descending artery, making it highly vulnerable to necrosis and rupture.",
    "clinicalReasoning": "Identify posteromedial papillary muscle rupture after inferior MI and explain its vascular vulnerability. In acute post-MI papillary muscle rupture, rapid equalisation of LV and LA pressures often renders the systolic murmur deceptively soft or even absent.",
    "clinicalManagementImplications": "In acute post-MI papillary muscle rupture, rapid equalisation of LV and LA pressures often renders the systolic murmur deceptively soft or even absent. (2025 ACC/AHA Guideline for the Management of Patients With Acute Coronary Syndromes).",
    "examinationPearl": "In acute post-MI papillary muscle rupture, rapid equalisation of LV and LA pressures often renders the systolic murmur deceptively soft or even absent.",
    "commonExaminationTrap": "The anterolateral papillary muscle enjoys dual blood supply from the LAD and circumflex arteries, making rupture far less common.",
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
    "id": "GC-0903",
    "batchId": "phase-7a-batch-19",
    "title": "Antithrombotic de-escalation after ACS in high bleeding risk",
    "category": "Acute coronary syndromes",
    "subcategory": "Antithrombotic de-escalation after ACS in high bleeding risk",
    "learningObjective": "Select evidence-based shortened DAPT followed by P2Y12 monotherapy for high-bleeding-risk ACS patients after PCI.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 76-year-old man with chronic kidney disease (eGFR 38 mL/min/1.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 76-year-old man with chronic kidney disease (eGFR 38 mL/min/1.73m2), mild anaemia (haemoglobin 10.6 g/dL), and a history of peptic ulcer bleeding 14 months ago undergoes uncomplicated drug-eluting stent implantation to the mid-LAD for NSTEMI. He has no atrial fibrillation and no indication for oral anticoagulation. He tolerates aspirin plus ticagrelor during his initial recovery without bleeding. Which antiplatelet de-escalation strategy is best supported by current guidelines and trial evidence to reduce bleeding without increasing ischaemic events?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Antithrombotic de-escalation after ACS in high bleeding risk (2023 ESC ACS Guidelines; 2025 ACC/AHA ACS Guidelines; TWILIGHT Trial)",
        "abnormal": true
      }
    ],
    "options": [
      "Stop all antiplatelet therapy after 1 month because anaemia is a contraindication to P2Y12 inhibition",
      "Continue full-dose aspirin plus prasugrel 10 mg daily for 24 months to guarantee stent patency",
      "Switch immediately at discharge to aspirin monotherapy combined with low-dose rivaroxaban 2.5 mg twice daily",
      "Transition after 3 months of dual antiplatelet therapy to ticagrelor monotherapy while discontinuing aspirin",
      "Replace ticagrelor with dipyridamole after 1 month while continuing aspirin 325 mg daily"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "In patients undergoing PCI for ACS who carry high bleeding risk (HBR) criteria (age >=75, moderate CKD, mild anaemia), the TWILIGHT trial and the 2023 ESC / 2025 ACC/AHA ACS guidelines support shortening DAPT to 3 months (or 1–3 months in very high bleeding risk) followed by P2Y12 inhibitor monotherapy (such as ticagrelor monotherapy), which significantly lowers clinically relevant bleeding without increasing death, MI, or stroke.",
    "incorrectOptionExplanations": {
      "0": "Complete cessation of all antiplatelet therapy at 1 month after DES implantation carries a catastrophic risk of stent thrombosis.",
      "1": "Prasugrel 10 mg is generally avoided in patients aged >=75 years and prolonged 24-month potent DAPT worsens HBR bleeding.",
      "2": "Rivaroxaban 2.5 mg twice daily plus aspirin (COMPASS regimen) is a chronic vascular strategy and does not replace early post-stent P2Y12 inhibition.",
      "4": "Dipyridamole is not an evidence-based antiplatelet agent for preventing coronary stent thrombosis, and high-dose aspirin 325 mg increases gastrointestinal haemorrhage."
    },
    "pathophysiology": "In patients undergoing PCI for ACS who carry high bleeding risk (HBR) criteria (age >=75, moderate CKD, mild anaemia), the TWILIGHT trial and the 2023 ESC / 2025 ACC/AHA ACS guidelines support shortening DAPT to 3 months (or 1–3 months in very high bleeding risk) followed by P2Y12 inhibitor monotherapy (such as ticagrelor monotherapy), which significantly lowers clinically relevant bleeding without increasing death, MI, or stroke.",
    "clinicalReasoning": "Select evidence-based shortened DAPT followed by P2Y12 monotherapy for high-bleeding-risk ACS patients after PCI. In high-bleeding-risk patients after uncomplicated DES PCI, dropping aspirin at 1 to 3 months while retaining P2Y12 monotherapy halves clinically relevant bleeding without an ischaemic penalty.",
    "clinicalManagementImplications": "In high-bleeding-risk patients after uncomplicated DES PCI, dropping aspirin at 1 to 3 months while retaining P2Y12 monotherapy halves clinically relevant bleeding without an ischaemic penalty. (2023 ESC ACS Guidelines; 2025 ACC/AHA ACS Guidelines; TWILIGHT Trial).",
    "examinationPearl": "In high-bleeding-risk patients after uncomplicated DES PCI, dropping aspirin at 1 to 3 months while retaining P2Y12 monotherapy halves clinically relevant bleeding without an ischaemic penalty.",
    "commonExaminationTrap": "Complete cessation of all antiplatelet therapy at 1 month after DES implantation carries a catastrophic risk of stent thrombosis.",
    "guidelineIds": [
      {
        "id": "esc-2023-acs"
      },
      {
        "id": "acc-aha-2025-acs"
      },
      {
        "id": "arc-hbr-2019-consensus"
      }
    ],
    "trialIds": [
      "trial-twilight"
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0904",
    "batchId": "phase-7a-batch-19",
    "title": "Coronary microvascular dysfunction endotyping",
    "category": "Chronic coronary syndromes",
    "subcategory": "Coronary microvascular dysfunction endotyping",
    "learningObjective": "Interpret invasive FFR, CFR, IMR, and acetylcholine testing to diagnose coronary microvascular dysfunction and tailor medical therapy.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Investigation interpretation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 59-year-old woman with hypertension and persistent Canadian Cardiovascular Society class III exertional angina undergoes invasive coronary angiography showing only mild non-obstructive atheroma (<30% stenosis) in the LAD.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 59-year-old woman with hypertension and persistent Canadian Cardiovascular Society class III exertional angina undergoes invasive coronary angiography showing only mild non-obstructive atheroma (<30% stenosis) in the LAD. Invasive coronary physiology testing with adenosine and thermodilution reveals fractional flow reserve (FFR) 0.91, coronary flow reserve (CFR) 1.6, and index of microcirculatory resistance (IMR) 36. Intracoronary acetylcholine provocation produces neither >=90% epicardial spasm nor ischaemic ECG changes. Which diagnosis and first-line pharmacological regimen are most appropriate?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Coronary microvascular dysfunction endotyping (2024 ESC Guidelines for the management of chronic coronary syndromes; EAPCI INOCA Consensus)",
        "abnormal": true
      }
    ],
    "options": [
      "Epicardial vasospastic angina; start high-dose non-selective beta-blocker",
      "Normal coronary physiology; discontinue all antianginal drugs and reassure",
      "Structural coronary microvascular dysfunction; initiate beta-blocker, ACE inhibitor, and statin therapy",
      "Silent left main myocardial bridging; refer immediately for surgical myotomy",
      "False-positive thermodilution artefact; repeat angiography with intra-aortic balloon counterpulsation"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "An FFR >0.80 excludes flow-limiting epicardial stenosis, whereas a reduced CFR (<2.0) combined with an elevated IMR (>=25) and negative acetylcholine spasm testing establishes structural coronary microvascular dysfunction (CMD). Under the 2024 ESC CCS guidelines and EAPCI INOCA consensus, stratified medical therapy for microvascular angina starts with a beta-blocker (or calcium channel blocker if intolerant), alongside vascular protective therapy with an ACE inhibitor and statin, plus ranolazine or trimetazidine if symptoms persist.",
    "incorrectOptionExplanations": {
      "0": "Epicardial vasospastic angina requires >=90% epicardial vasoconstriction with ischaemic ECG changes and angina on acetylcholine provocation; furthermore, non-selective beta-blockers can worsen vasospasm.",
      "1": "CFR 1.6 (<2.0) and IMR 36 (>=25) represent unequivocal microvascular impairment, not normal coronary physiology.",
      "3": "Myocardial bridging is an epicardial systolic compression phenomenon and does not explain elevated resting microvascular resistance with negative spasm provocation.",
      "4": "Thermodilution CFR and IMR are guideline-endorsed diagnostic standards for INOCA endotyping; IABP is completely inappropriate."
    },
    "pathophysiology": "An FFR >0.80 excludes flow-limiting epicardial stenosis, whereas a reduced CFR (<2.0) combined with an elevated IMR (>=25) and negative acetylcholine spasm testing establishes structural coronary microvascular dysfunction (CMD). Under the 2024 ESC CCS guidelines and EAPCI INOCA consensus, stratified medical therapy for microvascular angina starts with a beta-blocker (or calcium channel blocker if intolerant), alongside vascular protective therapy with an ACE inhibitor and statin, plus ranolazine or trimetazidine if symptoms persist.",
    "clinicalReasoning": "Interpret invasive FFR, CFR, IMR, and acetylcholine testing to diagnose coronary microvascular dysfunction and tailor medical therapy. In ANOCA/INOCA, FFR >0.80 + CFR <2.0 + IMR >=25 confirms structural microvascular dysfunction, whereas normal IMR with spasm on acetylcholine indicates vasospastic angina.",
    "clinicalManagementImplications": "In ANOCA/INOCA, FFR >0.80 + CFR <2.0 + IMR >=25 confirms structural microvascular dysfunction, whereas normal IMR with spasm on acetylcholine indicates vasospastic angina. (2024 ESC Guidelines for the management of chronic coronary syndromes; EAPCI INOCA Consensus).",
    "examinationPearl": "In ANOCA/INOCA, FFR >0.80 + CFR <2.0 + IMR >=25 confirms structural microvascular dysfunction, whereas normal IMR with spasm on acetylcholine indicates vasospastic angina.",
    "commonExaminationTrap": "Epicardial vasospastic angina requires >=90% epicardial vasoconstriction with ischaemic ECG changes and angina on acetylcholine provocation; furthermore, non-selective beta-blockers can worsen vasospasm.",
    "guidelineIds": [
      {
        "id": "esc-2024-ccs"
      },
      {
        "id": "eapci-2020-inoca-consensus"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0905",
    "batchId": "phase-7a-batch-19",
    "title": "Low-dose colchicine in chronic coronary disease",
    "category": "Chronic coronary syndromes",
    "subcategory": "Low-dose colchicine in chronic coronary disease",
    "learningObjective": "Apply anti-inflammatory secondary prevention with low-dose colchicine in chronic coronary syndromes.",
    "difficulty": "Advanced",
    "questionType": "Guideline indication",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 63-year-old man with stable multivessel chronic coronary syndrome (prior LAD stent 3 years ago) remains asymptomatic on aspirin 81 mg daily, rosuvastatin 40 mg daily, ezetimibe 10 mg daily, and ramipril 10 mg daily.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 63-year-old man with stable multivessel chronic coronary syndrome (prior LAD stent 3 years ago) remains asymptomatic on aspirin 81 mg daily, rosuvastatin 40 mg daily, ezetimibe 10 mg daily, and ramipril 10 mg daily. His LDL-C is 1.2 mmol/L (46 mg/dL), blood pressure is 124/76 mmHg, eGFR is 74 mL/min/1.73m2, and high-sensitivity CRP is 3.4 mg/L. Which additional evidence-based anti-inflammatory therapy is specifically recommended by the 2024 ESC CCS guidelines (Class IIa) and supported by the LoDoCo2 trial to reduce recurrent cardiovascular events?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Low-dose colchicine in chronic coronary disease (2024 ESC CCS Guidelines; 2023 AHA/ACC Chronic Coronary Disease Guideline; LoDoCo2 Trial)",
        "abnormal": true
      }
    ],
    "options": [
      "Oral prednisolone 10 mg daily indefinitely",
      "Low-dose methotrexate 15 mg once weekly",
      "Hydroxychloroquine 400 mg daily",
      "Celecoxib 200 mg twice daily",
      "Low-dose colchicine 0.5 mg once daily"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "The LoDoCo2 trial demonstrated that low-dose colchicine (0.5 mg once daily) reduced the composite of cardiovascular death, spontaneous MI, ischaemic stroke, or ischaemia-driven revascularisation by 31% in patients with chronic coronary disease. In the 2024 ESC CCS guidelines, low-dose colchicine 0.5 mg daily carries a Class IIa recommendation (and Class IIb in 2023 AHA/ACC CCD) for patients with atherosclerotic chronic coronary syndrome without severe renal impairment or strong CYP3A4/P-gp drug interactions.",
    "incorrectOptionExplanations": {
      "0": "Chronic systemic corticosteroids worsen hypertension, dysglycaemia, and cardiovascular mortality.",
      "1": "Low-dose methotrexate failed to reduce cardiovascular events or inflammatory markers in the CIRT trial.",
      "2": "Hydroxychloroquine has no proven secondary prevention benefit in non-autoimmune chronic coronary syndrome.",
      "3": "NSAIDs such as celecoxib increase atherothrombotic and heart failure risk and should be avoided."
    },
    "pathophysiology": "The LoDoCo2 trial demonstrated that low-dose colchicine (0.5 mg once daily) reduced the composite of cardiovascular death, spontaneous MI, ischaemic stroke, or ischaemia-driven revascularisation by 31% in patients with chronic coronary disease. In the 2024 ESC CCS guidelines, low-dose colchicine 0.5 mg daily carries a Class IIa recommendation (and Class IIb in 2023 AHA/ACC CCD) for patients with atherosclerotic chronic coronary syndrome without severe renal impairment or strong CYP3A4/P-gp drug interactions.",
    "clinicalReasoning": "Apply anti-inflammatory secondary prevention with low-dose colchicine in chronic coronary syndromes. Before prescribing colchicine 0.5 mg daily in CCS, always verify eGFR (>30 mL/min/1.73m2) and screen for strong CYP3A4 or P-glycoprotein inhibitors (e.g., clarithromycin, ciclosporin).",
    "clinicalManagementImplications": "Before prescribing colchicine 0.5 mg daily in CCS, always verify eGFR (>30 mL/min/1.73m2) and screen for strong CYP3A4 or P-glycoprotein inhibitors (e.g., clarithromycin, ciclosporin). (2024 ESC CCS Guidelines; 2023 AHA/ACC Chronic Coronary Disease Guideline; LoDoCo2 Trial).",
    "examinationPearl": "Before prescribing colchicine 0.5 mg daily in CCS, always verify eGFR (>30 mL/min/1.73m2) and screen for strong CYP3A4 or P-glycoprotein inhibitors (e.g., clarithromycin, ciclosporin).",
    "commonExaminationTrap": "Chronic systemic corticosteroids worsen hypertension, dysglycaemia, and cardiovascular mortality.",
    "guidelineIds": [
      {
        "id": "esc-2024-ccs"
      },
      {
        "id": "aha-acc-2023-ccd"
      }
    ],
    "trialIds": [
      "trial-lodoco2"
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0906",
    "batchId": "phase-7a-batch-19",
    "title": "Rapid post-discharge GDMT up-titration (STRONG-HF)",
    "category": "Heart failure",
    "subcategory": "Rapid post-discharge GDMT up-titration (STRONG-HF)",
    "learningObjective": "Implement the STRONG-HF rapid post-discharge GDMT initiation and up-titration strategy.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 61-year-old man is ready for hospital discharge following an admission for acute decompensated heart failure with LVEF 32%.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 61-year-old man is ready for hospital discharge following an admission for acute decompensated heart failure with LVEF 32%. He is euvolaemic with BP 122/74 mmHg, HR 82/min, serum potassium 4.3 mmol/L, eGFR 68 mL/min/1.73m2, and NT-proBNP 1,850 pg/mL. Prior to discharge, he is started on half-target doses of sacubitril/valsartan, bisoprolol, spironolactone, and dapagliflozin. Which post-discharge follow-up and titration protocol reflects the 2023 ESC Heart Failure Focused Update (Class I recommendation)?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Rapid post-discharge GDMT up-titration (STRONG-HF) (2023 ESC Focused Update of the 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure)",
        "abnormal": true
      }
    ],
    "options": [
      "Intensive rapid up-titration to target doses within 2 weeks after discharge with frequent clinical, NT-proBNP, renal, and potassium checks during the first 6 weeks",
      "Maintain discharge doses unchanged for 6 months before attempting any titration to avoid outpatient hypotension",
      "Titrate only one drug class every 3 months sequentially, beginning with beta-blocker after stopping SGLT2 inhibitor",
      "Discontinue spironolactone and sacubitril/valsartan until LVEF improves above 40% on repeat echocardiography at 1 year",
      "Schedule a single routine outpatient clinic visit at 4 months without interim laboratory monitoring"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Based on the STRONG-HF trial, the 2023 ESC Heart Failure Focused Update issued a Class I, Level B recommendation for an intensive strategy of initiating and rapidly up-titrating evidence-based oral GDMT before discharge and during frequent, careful follow-up visits over the first 6 weeks (with clinical review, renal function, potassium, and NT-proBNP monitoring) to reduce all-cause mortality and heart failure readmissions.",
    "incorrectOptionExplanations": {
      "1": "Delayed titration leaves patients exposed to the highest-risk vulnerable post-discharge window.",
      "2": "Sequential 3-month titration is outdated; simultaneous four-pillar GDMT initiation and rapid titration is superior.",
      "3": "Stopping foundational GDMT before remodelling occurs guarantees suboptimal recovery and higher readmission rates.",
      "4": "Early post-discharge clinical and biochemical follow-up within 1–2 weeks is mandatory for safety and titration."
    },
    "pathophysiology": "Based on the STRONG-HF trial, the 2023 ESC Heart Failure Focused Update issued a Class I, Level B recommendation for an intensive strategy of initiating and rapidly up-titrating evidence-based oral GDMT before discharge and during frequent, careful follow-up visits over the first 6 weeks (with clinical review, renal function, potassium, and NT-proBNP monitoring) to reduce all-cause mortality and heart failure readmissions.",
    "clinicalReasoning": "Implement the STRONG-HF rapid post-discharge GDMT initiation and up-titration strategy. The first 6 weeks after an acute heart failure hospitalisation carry the greatest risk of readmission; structured early clinic visits enable safe, rapid target-dose GDMT achievement.",
    "clinicalManagementImplications": "The first 6 weeks after an acute heart failure hospitalisation carry the greatest risk of readmission; structured early clinic visits enable safe, rapid target-dose GDMT achievement. (2023 ESC Focused Update of the 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure).",
    "examinationPearl": "The first 6 weeks after an acute heart failure hospitalisation carry the greatest risk of readmission; structured early clinic visits enable safe, rapid target-dose GDMT achievement.",
    "commonExaminationTrap": "Delayed titration leaves patients exposed to the highest-risk vulnerable post-discharge window.",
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
    "id": "GC-0907",
    "batchId": "phase-7a-batch-19",
    "title": "Heart failure with improved ejection fraction (HFimpEF) therapy continuation",
    "category": "Heart failure",
    "subcategory": "Heart failure with improved ejection fraction (HFimpEF) therapy continuation",
    "learningObjective": "Counsel patients with HFimpEF on the Class I mandate to continue GDMT indefinitely.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ACC/AHA",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 52-year-old woman with non-ischaemic dilated cardiomyopathy initially presented 18 months ago with LVEF 24% and NYHA class III symptoms.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 52-year-old woman with non-ischaemic dilated cardiomyopathy initially presented 18 months ago with LVEF 24% and NYHA class III symptoms. She has been adherent to sacubitril/valsartan, carvedilol, eplerenone, and empagliflozin. Today she is completely asymptomatic (NYHA class I), NT-proBNP is 68 pg/mL, and repeat transthoracic echocardiography shows LVEF 54% with normal left ventricular end-diastolic volume. She asks if she can stop her heart failure medications. What is the most appropriate guideline recommendation regarding her heart failure pharmacotherapy?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Heart failure with improved ejection fraction (HFimpEF) therapy continuation (2022 AHA/ACC/HFSA Heart Failure Guideline; 2024 ACC HFrEF ECDP)",
        "abnormal": true
      }
    ],
    "options": [
      "Discontinue all four medications immediately because her cardiomyopathy is permanently cured",
      "Continue guideline-directed medical therapy indefinitely even though LVEF and symptoms have normalised",
      "Stop beta-blocker and ARNI now and maintain loop diuretic monotherapy for relapse prevention",
      "Taper off all GDMT over 8 weeks and restart only if LVEF falls below 35% again",
      "Replace all oral heart failure drugs with low-dose aspirin and a statin"
    ],
    "correctIndex": 1,
    "correctAnswerExplanation": "In patients with heart failure with improved ejection fraction (HFimpEF: baseline LVEF <=40% improving to >40% with >=10-point increase), the TRED-HF trial demonstrated that ~40% of patients experience rapid relapse of LV dysfunction within 6 months of GDMT withdrawal. Consequently, the 2022 AHA/ACC/HFSA and ESC Heart Failure guidelines give a Class I recommendation to continue GDMT indefinitely to prevent relapse of heart failure and LV dilatation.",
    "incorrectOptionExplanations": {
      "0": "Normalised LVEF represents remission under therapy rather than permanent myocardial cure.",
      "2": "Loop diuretics treat congestion only and do not prevent neurohormonal relapse; withdrawing ARNI and beta-blocker precipitates deterioration.",
      "3": "Planned withdrawal exposes the patient to recurrent heart failure, arrhythmias, and incomplete recovery upon re-initiation.",
      "4": "Aspirin and statins have no disease-modifying role in preventing relapse of non-ischaemic dilated cardiomyopathy."
    },
    "pathophysiology": "In patients with heart failure with improved ejection fraction (HFimpEF: baseline LVEF <=40% improving to >40% with >=10-point increase), the TRED-HF trial demonstrated that ~40% of patients experience rapid relapse of LV dysfunction within 6 months of GDMT withdrawal. Consequently, the 2022 AHA/ACC/HFSA and ESC Heart Failure guidelines give a Class I recommendation to continue GDMT indefinitely to prevent relapse of heart failure and LV dilatation.",
    "clinicalReasoning": "Counsel patients with HFimpEF on the Class I mandate to continue GDMT indefinitely. Think of HFimpEF as \"heart failure in remission\" — stopping GDMT after LVEF normalisation triggers relapse in roughly 40% of patients within 6 months (TRED-HF).",
    "clinicalManagementImplications": "Think of HFimpEF as \"heart failure in remission\" — stopping GDMT after LVEF normalisation triggers relapse in roughly 40% of patients within 6 months (TRED-HF). (2022 AHA/ACC/HFSA Heart Failure Guideline; 2024 ACC HFrEF ECDP).",
    "examinationPearl": "Think of HFimpEF as \"heart failure in remission\" — stopping GDMT after LVEF normalisation triggers relapse in roughly 40% of patients within 6 months (TRED-HF).",
    "commonExaminationTrap": "Normalised LVEF represents remission under therapy rather than permanent myocardial cure.",
    "guidelineIds": [
      {
        "id": "aha-acc-hfsa-2022-hf"
      },
      {
        "id": "esc-2021-hf"
      },
      {
        "id": "acc-2024-hfref-ecdp"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0908",
    "batchId": "phase-7a-batch-19",
    "title": "Cardiac myosin inhibitor management in obstructive HCM",
    "category": "Cardiomyopathies",
    "subcategory": "Cardiac myosin inhibitor management in obstructive HCM",
    "learningObjective": "Prescribe cardiac myosin inhibitors appropriately in symptomatic obstructive HCM with mandatory LVEF safety monitoring.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 55-year-old man with sarcomeric obstructive hypertrophic cardiomyopathy remains in NYHA class III with exertional dyspnoea and presyncope despite maximal tolerated metoprolol succinate 200 mg daily.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 55-year-old man with sarcomeric obstructive hypertrophic cardiomyopathy remains in NYHA class III with exertional dyspnoea and presyncope despite maximal tolerated metoprolol succinate 200 mg daily. Resting LVOT gradient is 58 mmHg, Valsalva gradient is 92 mmHg, LVEF is 68%, and maximal septal thickness is 22 mm. He prefers to avoid surgical septal myectomy or alcohol septal ablation if an effective oral medical alternative exists. Which pharmacological option and mandatory safety monitoring protocol are indicated by the 2023 ESC Cardiomyopathy and 2024 AHA/ACC HCM guidelines?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Cardiac myosin inhibitor management in obstructive HCM (2023 ESC Guidelines for the management of cardiomyopathies; 2024 AHA/ACC HCM Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Initiate digoxin and amlodipine with annual ECG monitoring only",
      "Start high-dose intravenous dobutamine infusions monthly with weekly troponin checks",
      "Add sildenafil 50 mg three times daily to lower pulmonary pressures without echo surveillance",
      "Initiate mavacamten with structured serial echocardiography to monitor Valsalva LVOT gradient and interrupt therapy if LVEF falls below 50%",
      "Switch metoprolol to nifedipine monotherapy and re-evaluate clinically in 12 months"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Mavacamten, a first-in-class selective cardiac myosin ATPase inhibitor, reduces actin-myosin cross-bridge hypercontractility and LVOT obstruction, improving NYHA class and peak VO2 (EXPLORER-HCM, VALOR-HCM). Both the 2023 ESC Cardiomyopathy and 2024 AHA/ACC HCM guidelines recommend cardiac myosin inhibitors as second-line therapy in symptomatic obstructive HCM refractory to beta-blockers or non-dihydropyridine calcium channel blockers, requiring mandatory serial LVEF surveillance with temporary interruption if LVEF falls <50%.",
    "incorrectOptionExplanations": {
      "0": "Digoxin (positive inotrope) and dihydropyridine vasodilators (amlodipine) worsen LVOT obstruction in obstructive HCM.",
      "1": "Dobutamine exacerbates dynamic LVOT gradients and is contraindicated in obstructive HCM.",
      "2": "Phosphodiesterase-5 inhibitors reduce afterload and can severely worsen dynamic LVOT obstruction and syncope.",
      "4": "Nifedipine causes systemic arterial vasodilation, worsening dynamic LVOT obstruction."
    },
    "pathophysiology": "Mavacamten, a first-in-class selective cardiac myosin ATPase inhibitor, reduces actin-myosin cross-bridge hypercontractility and LVOT obstruction, improving NYHA class and peak VO2 (EXPLORER-HCM, VALOR-HCM). Both the 2023 ESC Cardiomyopathy and 2024 AHA/ACC HCM guidelines recommend cardiac myosin inhibitors as second-line therapy in symptomatic obstructive HCM refractory to beta-blockers or non-dihydropyridine calcium channel blockers, requiring mandatory serial LVEF surveillance with temporary interruption if LVEF falls <50%.",
    "clinicalReasoning": "Prescribe cardiac myosin inhibitors appropriately in symptomatic obstructive HCM with mandatory LVEF safety monitoring. In obstructive HCM, avoid positive inotropes and arterial vasodilators; when starting mavacamten, monitor LVEF serially and hold dosing immediately if LVEF drops below 50%.",
    "clinicalManagementImplications": "In obstructive HCM, avoid positive inotropes and arterial vasodilators; when starting mavacamten, monitor LVEF serially and hold dosing immediately if LVEF drops below 50%. (2023 ESC Guidelines for the management of cardiomyopathies; 2024 AHA/ACC HCM Guideline).",
    "examinationPearl": "In obstructive HCM, avoid positive inotropes and arterial vasodilators; when starting mavacamten, monitor LVEF serially and hold dosing immediately if LVEF drops below 50%.",
    "commonExaminationTrap": "Digoxin (positive inotrope) and dihydropyridine vasodilators (amlodipine) worsen LVOT obstruction in obstructive HCM.",
    "guidelineIds": [
      {
        "id": "esc-2023-cardiomyopathies"
      },
      {
        "id": "aha-acc-2024-hcm"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0909",
    "batchId": "phase-7a-batch-19",
    "title": "High-risk genotype-guided ICD implantation in non-dilated/dilated cardiomyopathy (LMNA)",
    "category": "Cardiomyopathies",
    "subcategory": "High-risk genotype-guided ICD implantation in non-dilated/dilated cardiomyopathy (LMNA)",
    "learningObjective": "Apply genotype-specific sudden cardiac death risk stratification for primary-prevention ICD implantation in LMNA cardiomyopathy.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Risk stratification",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 41-year-old man is evaluated after cascade genetic testing identifies a pathogenic truncating variant in the LMNA (lamin A/C) gene.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 41-year-old man is evaluated after cascade genetic testing identifies a pathogenic truncating variant in the LMNA (lamin A/C) gene. His brother died suddenly at age 38. His ECG shows sinus rhythm with first-degree AV block (PR 248 ms) and left anterior fascicular block. Cardiac MRI demonstrates LVEF 46% with mild linear mid-wall septal late gadolinium enhancement, and 48-hour Holter monitoring reveals a 7-beat run of non-sustained ventricular tachycardia at 165 bpm. His estimated 5-year risk of life-threatening ventricular arrhythmia using the LMNA-risk VTA calculator is 26%. Which management decision is most strongly aligned with the 2023 ESC Cardiomyopathy and 2022 ESC VA/SCD guidelines?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "High-risk genotype-guided ICD implantation in non-dilated/dilated cardiomyopathy (LMNA) (2023 ESC Cardiomyopathy Guidelines; 2022 ESC VA/SCD Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Defer ICD implantation until LVEF declines strictly below 35% because current LVEF is 46%",
      "Implant a leadless single-chamber ventricular pacemaker alone for first-degree AV block",
      "Reassure the patient and repeat cardiac MRI in 5 years without further intervention",
      "Prescribe prophylactic flecainide to suppress non-sustained ventricular tachycardia",
      "Recommend primary-prevention ICD implantation given the pathogenic LMNA variant and high predicted 5-year malignant arrhythmia risk (>=10% with NSVT/LVEF <50%/AV conduction disease)"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Lamin A/C (LMNA) cardiomyopathy carries an exceptionally high risk of malignant ventricular arrhythmias and progressive conduction disease even when LVEF is preserved or only mildly reduced (>35%). Under the 2022 ESC VA/SCD and 2023 ESC Cardiomyopathy guidelines, primary-prevention ICD implantation is recommended (Class IIa) in LMNA mutation carriers with an estimated 5-year life-threatening ventricular arrhythmia risk >=10% accompanied by manifest cardiac phenotype (NSVT, LVEF <50%, or AV conduction delay).",
    "incorrectOptionExplanations": {
      "0": "Waiting for LVEF <35% misses a substantial proportion of sudden cardiac deaths in high-risk genotypes such as LMNA, FLNC, RBM20, and PLN.",
      "1": "A pacemaker alone treats bradycardia but offers zero protection against lethal ventricular tachycardia or fibrillation.",
      "2": "Deferring intervention for 5 years in a high-risk LMNA carrier with NSVT, AV block, and LVEF <50% exposes the patient to high sudden death risk.",
      "3": "Class IC antiarrhythmics (flecainide) are contraindicated in structural heart disease and cardiomyopathies due to proarrhythmic mortality."
    },
    "pathophysiology": "Lamin A/C (LMNA) cardiomyopathy carries an exceptionally high risk of malignant ventricular arrhythmias and progressive conduction disease even when LVEF is preserved or only mildly reduced (>35%). Under the 2022 ESC VA/SCD and 2023 ESC Cardiomyopathy guidelines, primary-prevention ICD implantation is recommended (Class IIa) in LMNA mutation carriers with an estimated 5-year life-threatening ventricular arrhythmia risk >=10% accompanied by manifest cardiac phenotype (NSVT, LVEF <50%, or AV conduction delay).",
    "clinicalReasoning": "Apply genotype-specific sudden cardiac death risk stratification for primary-prevention ICD implantation in LMNA cardiomyopathy. Never rely solely on the LVEF <=35% threshold in LMNA, FLNC, PLN, or DSP cardiomyopathies — conduction disease, NSVT, and LGE trigger earlier primary-prevention ICD consideration.",
    "clinicalManagementImplications": "Never rely solely on the LVEF <=35% threshold in LMNA, FLNC, PLN, or DSP cardiomyopathies — conduction disease, NSVT, and LGE trigger earlier primary-prevention ICD consideration. (2023 ESC Cardiomyopathy Guidelines; 2022 ESC VA/SCD Guidelines).",
    "examinationPearl": "Never rely solely on the LVEF <=35% threshold in LMNA, FLNC, PLN, or DSP cardiomyopathies — conduction disease, NSVT, and LGE trigger earlier primary-prevention ICD consideration.",
    "commonExaminationTrap": "Waiting for LVEF <35% misses a substantial proportion of sudden cardiac deaths in high-risk genotypes such as LMNA, FLNC, RBM20, and PLN.",
    "guidelineIds": [
      {
        "id": "esc-2023-cardiomyopathies"
      },
      {
        "id": "esc-2022-va-scd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0910",
    "batchId": "phase-7a-batch-19",
    "title": "Early rhythm control in newly diagnosed atrial fibrillation (EAST-AFNET 4)",
    "category": "Arrhythmias",
    "subcategory": "Early rhythm control in newly diagnosed atrial fibrillation (EAST-AFNET 4)",
    "learningObjective": "Integrate early rhythm control into the management of newly diagnosed AF with cardiovascular comorbidities.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 70-year-old woman with hypertension, type 2 diabetes mellitus, and prior transient ischaemic attack is diagnosed with persistent atrial fibrillation during a primary care visit 3 weeks ago.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 70-year-old woman with hypertension, type 2 diabetes mellitus, and prior transient ischaemic attack is diagnosed with persistent atrial fibrillation during a primary care visit 3 weeks ago. She reports mild fatigue (EHRA class IIa). Echocardiography shows normal LVEF (60%) and mild left atrial enlargement (LAVI 36 mL/m2). She is started on apixaban 5 mg twice daily and bisoprolol 2.5 mg daily. Based on EAST-AFNET 4 and the 2023 ACC/AHA and 2024 ESC AF guidelines, which additional management strategy should be prioritised?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Early rhythm control in newly diagnosed atrial fibrillation (EAST-AFNET 4) (2024 ESC Guidelines for the management of atrial fibrillation; 2023 ACC/AHA/ACCP/HRS AF Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Initiate an early rhythm-control strategy (antiarrhythmic drug therapy and/or catheter ablation) alongside continued oral anticoagulation and comorbidity control",
      "Pursue strict rate control (<70 bpm) exclusively and avoid rhythm control unless she becomes severely symptomatic",
      "Stop apixaban once sinus rhythm is restored on a 24-hour Holter monitor",
      "Start digoxin monotherapy as first-line rhythm control to maintain sinus rhythm",
      "Perform immediate AV node ablation and permanent VVI pacing as initial therapy"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "In EAST-AFNET 4, patients with recently diagnosed AF (<12 months) and cardiovascular risk factors (CHA2DS2-VASc >=2 / age >75 or prior TIA/stroke or >=2 risk factors) assigned to early rhythm control (antiarrhythmic drugs and/or AF ablation) achieved a 21% relative reduction in the composite of cardiovascular death, stroke, or hospitalisation for heart failure or ACS compared with usual care. Oral anticoagulation must be continued independently of rhythm status based on thromboembolic risk.",
    "incorrectOptionExplanations": {
      "1": "Deferring rhythm control until refractory symptoms forfeits the prognostic benefit demonstrated in EAST-AFNET 4.",
      "2": "Anticoagulation decisions are governed by stroke risk scores (CHA2DS2-VA / CHA2DS2-VASc), never by apparent maintenance of sinus rhythm.",
      "3": "Digoxin is a rate-control agent and has no efficacy for maintaining sinus rhythm.",
      "4": "Pace-and-ablate is a last-resort rate-control option, not first-line therapy in newly diagnosed AF."
    },
    "pathophysiology": "In EAST-AFNET 4, patients with recently diagnosed AF (<12 months) and cardiovascular risk factors (CHA2DS2-VASc >=2 / age >75 or prior TIA/stroke or >=2 risk factors) assigned to early rhythm control (antiarrhythmic drugs and/or AF ablation) achieved a 21% relative reduction in the composite of cardiovascular death, stroke, or hospitalisation for heart failure or ACS compared with usual care. Oral anticoagulation must be continued independently of rhythm status based on thromboembolic risk.",
    "clinicalReasoning": "Integrate early rhythm control into the management of newly diagnosed AF with cardiovascular comorbidities. Early rhythm control (within 1 year of AF diagnosis) lowers cardiovascular death and stroke in comorbid AF patients, but never justifies discontinuing oral anticoagulation.",
    "clinicalManagementImplications": "Early rhythm control (within 1 year of AF diagnosis) lowers cardiovascular death and stroke in comorbid AF patients, but never justifies discontinuing oral anticoagulation. (2024 ESC Guidelines for the management of atrial fibrillation; 2023 ACC/AHA/ACCP/HRS AF Guideline).",
    "examinationPearl": "Early rhythm control (within 1 year of AF diagnosis) lowers cardiovascular death and stroke in comorbid AF patients, but never justifies discontinuing oral anticoagulation.",
    "commonExaminationTrap": "Deferring rhythm control until refractory symptoms forfeits the prognostic benefit demonstrated in EAST-AFNET 4.",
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
    "id": "GC-0911",
    "batchId": "phase-7a-batch-19",
    "title": "Pre-excited atrial fibrillation management",
    "category": "Arrhythmias",
    "subcategory": "Pre-excited atrial fibrillation management",
    "learningObjective": "Identify pre-excited atrial fibrillation and avoid AV nodal blocking drugs that precipitate ventricular fibrillation.",
    "difficulty": "Advanced",
    "questionType": "Treatment contraindication",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 29-year-old man presents to the emergency department with palpitations and lightheadedness.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 29-year-old man presents to the emergency department with palpitations and lightheadedness. BP is 108/68 mmHg and he is alert. His 12-lead ECG shows an irregular, very rapid wide-complex tachycardia with varying QRS morphology and shortest pre-excited R-R interval of 210 ms (ventricular rate ~230 bpm). Which pharmacological agent is strictly contraindicated because it can precipitate ventricular fibrillation?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Pre-excited atrial fibrillation management (2019 ESC SVT Guidelines; 2015 ACC/AHA/HRS SVT Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Intravenous procainamide",
      "Intravenous ibutilide",
      "Intravenous verapamil",
      "Synchronised direct-current cardioversion under procedural sedation",
      "Intravenous vernakalant (in the absence of hypotension or severe structural heart disease)"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "An irregular wide-complex tachycardia with beat-to-beat variation in QRS width/morphology and very short R-R intervals (<250 ms) is pre-excited atrial fibrillation conducting rapidly down an accessory pathway (Wolff-Parkinson-White syndrome). AV nodal blocking drugs — including verapamil, diltiazem, adenosine, digoxin, beta-blockers, and intravenous amiodarone — are strictly contraindicated (Class III Harm) because blocking AV nodal conduction and/or causing reflex sympathetic surge accelerates anterograde conduction across the accessory pathway and can trigger ventricular fibrillation.",
    "incorrectOptionExplanations": {
      "0": "Intravenous procainamide prolongs accessory pathway refractoriness and is an acceptable pharmacological option in haemodynamically stable pre-excited AF.",
      "1": "Intravenous ibutilide slows accessory pathway conduction and is guideline-supported in stable pre-excited AF.",
      "3": "Synchronised DC cardioversion is the safest and most definitive acute intervention, especially if any haemodynamic compromise exists.",
      "4": "Intravenous procainamide or ibutilide (or DC cardioversion) are preferred; AV nodal blockers like verapamil are the classic Class III Harm trap."
    },
    "pathophysiology": "An irregular wide-complex tachycardia with beat-to-beat variation in QRS width/morphology and very short R-R intervals (<250 ms) is pre-excited atrial fibrillation conducting rapidly down an accessory pathway (Wolff-Parkinson-White syndrome). AV nodal blocking drugs — including verapamil, diltiazem, adenosine, digoxin, beta-blockers, and intravenous amiodarone — are strictly contraindicated (Class III Harm) because blocking AV nodal conduction and/or causing reflex sympathetic surge accelerates anterograde conduction across the accessory pathway and can trigger ventricular fibrillation.",
    "clinicalReasoning": "Identify pre-excited atrial fibrillation and avoid AV nodal blocking drugs that precipitate ventricular fibrillation. Never administer \"ABCD\" AV nodal blockers (Adenosine, Beta-blockers, Calcium channel blockers, Digoxin — plus IV Amiodarone) in pre-excited AF; use synchronised cardioversion or IV procainamide/ibutilide.",
    "clinicalManagementImplications": "Never administer \"ABCD\" AV nodal blockers (Adenosine, Beta-blockers, Calcium channel blockers, Digoxin — plus IV Amiodarone) in pre-excited AF; use synchronised cardioversion or IV procainamide/ibutilide. (2019 ESC SVT Guidelines; 2015 ACC/AHA/HRS SVT Guideline).",
    "examinationPearl": "Never administer \"ABCD\" AV nodal blockers (Adenosine, Beta-blockers, Calcium channel blockers, Digoxin — plus IV Amiodarone) in pre-excited AF; use synchronised cardioversion or IV procainamide/ibutilide.",
    "commonExaminationTrap": "Intravenous procainamide prolongs accessory pathway refractoriness and is an acceptable pharmacological option in haemodynamically stable pre-excited AF.",
    "guidelineIds": [
      {
        "id": "esc-2019-svt"
      },
      {
        "id": "acc-aha-hrs-2015-svt"
      },
      {
        "id": "esc-2024-af"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0912",
    "batchId": "phase-7a-batch-19",
    "title": "Drug-induced torsades de pointes acute management",
    "category": "Arrhythmias",
    "subcategory": "Drug-induced torsades de pointes acute management",
    "learningObjective": "Manage acquired pause-dependent torsades de pointes using IV magnesium, potassium repletion, and rate acceleration.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate immediate management",
    "guidelineFramework": "ACC/AHA",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 66-year-old woman admitted with community-acquired pneumonia receiving levofloxacin and haloperidol develops recurrent self-terminating runs of polymorphic ventricular tachycardia preceded by long-short R-R cycles.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 66-year-old woman admitted with community-acquired pneumonia receiving levofloxacin and haloperidol develops recurrent self-terminating runs of polymorphic ventricular tachycardia preceded by long-short R-R cycles. Between episodes, her ECG shows sinus bradycardia at 46 bpm with QTc 590 ms and prominent T-U waves. Serum potassium is 3.3 mmol/L and magnesium is 0.85 mmol/L (normal). She remains haemodynamically stable between paroxysms. In addition to stopping QT-prolonging drugs and repleting potassium to >4.5 mmol/L, which immediate pair of interventions is most effective for preventing further episodes?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Drug-induced torsades de pointes acute management (2017 AHA/ACC/HRS VA/SCD Guideline; 2022 ESC VA/SCD Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Administer intravenous amiodarone 300 mg bolus and initiate intravenous metoprolol",
      "Give intravenous lidocaine and start oral sotalol 80 mg twice daily",
      "Perform urgent coronary angiography and administer intravenous adenosine",
      "Administer intravenous magnesium sulfate 2 g regardless of normal serum magnesium and increase heart rate with temporary pacing or isoproterenol",
      "Give intravenous calcium gluconate and infuse intravenous procainamide"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Pause-dependent (acquired) torsades de pointes is driven by early afterdepolarisations amplified by bradycardia and QT prolongation. Intravenous magnesium sulfate (2 g IV over 1–2 minutes) is the immediate first-line membrane-stabilising agent even when serum magnesium is normal. Because bradycardia and post-ectopic pauses perpetuate QT dispersion, increasing the heart rate to 90–110 bpm via temporary transvenous overdrive pacing (or carefully titrated IV isoproterenol if congenital LQTS is excluded) eliminates pauses and terminates recurrent torsades.",
    "incorrectOptionExplanations": {
      "0": "Amiodarone further prolongs QT interval, and beta-blockers worsen bradycardia and pause-dependent acquired torsades (unlike congenital LQT1/LQT2).",
      "1": "Sotalol is a potent QT-prolonging Class III agent and is strictly contraindicated in torsades de pointes.",
      "2": "Adenosine induces transient AV block and long pauses, which catastrophically exacerbate pause-dependent torsades.",
      "4": "Procainamide (and its metabolite NAPA) prolongs QT interval and worsens torsades de pointes."
    },
    "pathophysiology": "Pause-dependent (acquired) torsades de pointes is driven by early afterdepolarisations amplified by bradycardia and QT prolongation. Intravenous magnesium sulfate (2 g IV over 1–2 minutes) is the immediate first-line membrane-stabilising agent even when serum magnesium is normal. Because bradycardia and post-ectopic pauses perpetuate QT dispersion, increasing the heart rate to 90–110 bpm via temporary transvenous overdrive pacing (or carefully titrated IV isoproterenol if congenital LQTS is excluded) eliminates pauses and terminates recurrent torsades.",
    "clinicalReasoning": "Manage acquired pause-dependent torsades de pointes using IV magnesium, potassium repletion, and rate acceleration. In acquired pause-dependent torsades de pointes, give IV magnesium 2 g even with a normal serum level, push K+ to 4.5–5.0 mmol/L, and eliminate pauses by raising heart rate (pacing/isoproterenol).",
    "clinicalManagementImplications": "In acquired pause-dependent torsades de pointes, give IV magnesium 2 g even with a normal serum level, push K+ to 4.5–5.0 mmol/L, and eliminate pauses by raising heart rate (pacing/isoproterenol). (2017 AHA/ACC/HRS VA/SCD Guideline; 2022 ESC VA/SCD Guidelines).",
    "examinationPearl": "In acquired pause-dependent torsades de pointes, give IV magnesium 2 g even with a normal serum level, push K+ to 4.5–5.0 mmol/L, and eliminate pauses by raising heart rate (pacing/isoproterenol).",
    "commonExaminationTrap": "Amiodarone further prolongs QT interval, and beta-blockers worsen bradycardia and pause-dependent acquired torsades (unlike congenital LQT1/LQT2).",
    "guidelineIds": [
      {
        "id": "aha-acc-hrs-2017-va-scd"
      },
      {
        "id": "esc-2022-va-scd"
      }
    ]
  }),
];
