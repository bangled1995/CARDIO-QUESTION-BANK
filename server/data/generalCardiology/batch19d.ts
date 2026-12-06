import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_19D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    "id": "GC-0938",
    "batchId": "phase-7a-batch-19",
    "title": "Peripartum cardiomyopathy bromocriptine and anticoagulation considerations",
    "category": "Cardiovascular disease in pregnancy",
    "subcategory": "Peripartum cardiomyopathy bromocriptine and anticoagulation considerations",
    "learningObjective": "Apply the BOARD framework for peripartum cardiomyopathy, including mandatory anticoagulation alongside bromocriptine.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 33-year-old woman presents 3 weeks postpartum with acute orthopnoea, bilateral pulmonary oedema, and severe left ventricular systolic dysfunction (LVEF 24%, LVEDD 64 mm) without pre-existing cardiac disease.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 33-year-old woman presents 3 weeks postpartum with acute orthopnoea, bilateral pulmonary oedema, and severe left ventricular systolic dysfunction (LVEF 24%, LVEDD 64 mm) without pre-existing cardiac disease. Coronary angiography is normal and she has no intracardiac thrombus on echocardiography. She is started on intravenous furosemide, beta-blocker once stabilised, ACE inhibitor (compatible with non-lactating status), and MRA. Under the 2025 ESC Pregnancy Guidelines, if bromocriptine is considered to block prolactin-derived 16-kDa vasculotoxic fragments in severe peripartum cardiomyopathy (LVEF <25%), what concomitant medication MUST be prescribed?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Peripartum cardiomyopathy bromocriptine and anticoagulation considerations (2025 ESC Guidelines for the management of cardiovascular diseases during pregnancy)",
        "abnormal": true
      }
    ],
    "options": [
      "High-dose oral oestrogen to suppress lactation",
      "Prophylactic oral ergometrine to prevent postpartum haemorrhage",
      "No concomitant antithrombotic therapy is needed because postpartum thrombosis risk is low",
      "Routine intravenous streptokinase for 72 hours",
      "At least prophylactic-dose anticoagulation (LMWH or UFH) for the duration of bromocriptine therapy, due to increased thromboembolic risk in severe PPCM and bromocriptine use"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Severe peripartum cardiomyopathy (especially LVEF <25–35%) carries an exceptionally high incidence of LV thrombus and arterial/venous thromboembolism due to the hypercoagulable postpartum state plus severe ventricular stasis, and bromocriptine itself has been associated with thrombotic events (MI, stroke). Therefore, under ESC guidelines (BOARD scheme: Bromocriptine, Oral HF drugs, Anticoagulants, vasoRelaxants, Diuretics), whenever bromocriptine is administered for PPCM, at least prophylactic-dose anticoagulation MUST be co-administered (Class IIa/I safety requirement), and therapeutic anticoagulation is given if LVEF is severely reduced/thrombus present.",
    "incorrectOptionExplanations": {
      "0": "Exogenous oestrogen markedly increases postpartum thromboembolism and is contraindicated.",
      "1": "Ergometrine causes severe coronary vasospasm and hypertension and is strictly contraindicated in PPCM.",
      "2": "The postpartum state combined with LVEF 24% creates a high risk of LV mural thrombus and systemic embolism.",
      "3": "Systemic fibrinolysis carries catastrophic postpartum haemorrhagic risk."
    },
    "pathophysiology": "Severe peripartum cardiomyopathy (especially LVEF <25–35%) carries an exceptionally high incidence of LV thrombus and arterial/venous thromboembolism due to the hypercoagulable postpartum state plus severe ventricular stasis, and bromocriptine itself has been associated with thrombotic events (MI, stroke). Therefore, under ESC guidelines (BOARD scheme: Bromocriptine, Oral HF drugs, Anticoagulants, vasoRelaxants, Diuretics), whenever bromocriptine is administered for PPCM, at least prophylactic-dose anticoagulation MUST be co-administered (Class IIa/I safety requirement), and therapeutic anticoagulation is given if LVEF is severely reduced/thrombus present.",
    "clinicalReasoning": "Apply the BOARD framework for peripartum cardiomyopathy, including mandatory anticoagulation alongside bromocriptine. Never prescribe bromocriptine in peripartum cardiomyopathy without co-prescribing anticoagulation (BOARD = Bromocriptine, Oral HF therapy, Anticoagulation, vasoRelaxants, Diuretics).",
    "clinicalManagementImplications": "Never prescribe bromocriptine in peripartum cardiomyopathy without co-prescribing anticoagulation (BOARD = Bromocriptine, Oral HF therapy, Anticoagulation, vasoRelaxants, Diuretics). (2025 ESC Guidelines for the management of cardiovascular diseases during pregnancy).",
    "examinationPearl": "Never prescribe bromocriptine in peripartum cardiomyopathy without co-prescribing anticoagulation (BOARD = Bromocriptine, Oral HF therapy, Anticoagulation, vasoRelaxants, Diuretics).",
    "commonExaminationTrap": "Exogenous oestrogen markedly increases postpartum thromboembolism and is contraindicated.",
    "guidelineIds": [
      {
        "id": "esc-2025-pregnancy"
      },
      {
        "id": "aha-2020-pregnancy-statement"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0939",
    "batchId": "phase-7a-batch-19",
    "title": "Immune checkpoint inhibitor myocarditis immediate management",
    "category": "Cardio-oncology",
    "subcategory": "Immune checkpoint inhibitor myocarditis immediate management",
    "learningObjective": "Recognise the ICI myocarditis–myositis–myasthenia overlap syndrome and start immediate high-dose IV methylprednisolone.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate immediate management",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 64-year-old man with metastatic melanoma receives his second cycle of combination nivolumab plus ipilimumab 18 days ago.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 64-year-old man with metastatic melanoma receives his second cycle of combination nivolumab plus ipilimumab 18 days ago. He presents with new diplopia, proximal limb weakness, mild dyspnoea, elevated high-sensitivity troponin T (1,450 ng/L), creatine kinase 3,200 U/L, new right bundle branch block with PR prolongation (230 ms), and LVEF 54% with reduced global longitudinal strain (-13.2%). Urgent coronary angiography excludes obstructive CAD. What is the most appropriate immediate management step under the 2022 ESC Cardio-Oncology Guidelines?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Immune checkpoint inhibitor myocarditis immediate management (2022 ESC Guidelines on cardio-oncology)",
        "abnormal": true
      }
    ],
    "options": [
      "Continue nivolumab/ipilimumab because LVEF remains >50%",
      "Interrupt immune checkpoint inhibitor therapy immediately and initiate high-dose intravenous methylprednisolone (500–1,000 mg daily for 3–5 days) without delaying for cardiac MRI or biopsy",
      "Start oral ibuprofen and colchicine and recheck troponin in 2 weeks",
      "Administer prophylactic digoxin and discharge home with outpatient Holter monitoring",
      "Delay corticosteroids until endomyocardial biopsy histopathology is reported 5 days later"
    ],
    "correctIndex": 1,
    "correctAnswerExplanation": "Immune checkpoint inhibitor (ICI) myocarditis — especially with combination anti-PD-1 + anti-CTLA-4 therapy and the classic overlap syndrome of myositis/myasthenia gravis (diplopia, high CK) — carries up to 40–50% fatality and frequently presents initially with preserved LVEF before abrupt malignant arrhythmias or complete heart block. The 2022 ESC Cardio-Oncology Guidelines issue a Class I recommendation to IMMEDIATELY interrupt ICI therapy and start high-dose IV methylprednisolone (500–1,000 mg/day for 3–5 days) as soon as ICI myocarditis is suspected (within 24 hours), while admitting to continuous ECG telemetry; never delay steroids awaiting CMR or biopsy.",
    "incorrectOptionExplanations": {
      "0": "Preserved LVEF occurs in roughly half of ICI myocarditis cases and NEVER indicates benign disease; continuing ICI is potentially fatal.",
      "2": "NSAIDs and colchicine treat pericarditis, not T-cell-mediated fulminant ICI myocarditis.",
      "3": "Discharging a patient with ICI myocarditis and new conduction disease risks sudden complete heart block and cardiac arrest.",
      "4": "Early corticosteroid administration (<24 hours) significantly lowers MACE and mortality; waiting days for biopsy histology is dangerous."
    },
    "pathophysiology": "Immune checkpoint inhibitor (ICI) myocarditis — especially with combination anti-PD-1 + anti-CTLA-4 therapy and the classic overlap syndrome of myositis/myasthenia gravis (diplopia, high CK) — carries up to 40–50% fatality and frequently presents initially with preserved LVEF before abrupt malignant arrhythmias or complete heart block. The 2022 ESC Cardio-Oncology Guidelines issue a Class I recommendation to IMMEDIATELY interrupt ICI therapy and start high-dose IV methylprednisolone (500–1,000 mg/day for 3–5 days) as soon as ICI myocarditis is suspected (within 24 hours), while admitting to continuous ECG telemetry; never delay steroids awaiting CMR or biopsy.",
    "clinicalReasoning": "Recognise the ICI myocarditis–myositis–myasthenia overlap syndrome and start immediate high-dose IV methylprednisolone. ICI myocarditis often presents within the first 1–3 cycles with normal LVEF, conduction blocks, and overlap myositis/diplopia — stop the ICI and give IV methylprednisolone 500–1,000 mg immediately.",
    "clinicalManagementImplications": "ICI myocarditis often presents within the first 1–3 cycles with normal LVEF, conduction blocks, and overlap myositis/diplopia — stop the ICI and give IV methylprednisolone 500–1,000 mg immediately. (2022 ESC Guidelines on cardio-oncology).",
    "examinationPearl": "ICI myocarditis often presents within the first 1–3 cycles with normal LVEF, conduction blocks, and overlap myositis/diplopia — stop the ICI and give IV methylprednisolone 500–1,000 mg immediately.",
    "commonExaminationTrap": "Preserved LVEF occurs in roughly half of ICI myocarditis cases and NEVER indicates benign disease; continuing ICI is potentially fatal.",
    "guidelineIds": [
      {
        "id": "esc-2022-cardio-oncology"
      },
      {
        "id": "esc-2025-myo-peri"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0940",
    "batchId": "phase-7a-batch-19",
    "title": "2023 Duke-ISCVID diagnostic criteria updates (imaging and microbiology)",
    "category": "Infective endocarditis",
    "subcategory": "2023 Duke-ISCVID diagnostic criteria updates (imaging and microbiology)",
    "learningObjective": "Apply the 2023 Duke-ISCVID Major Criteria updates including Enterococcus faecalis and 18F-FDG PET/CT for prosthetic valve endocarditis.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most likely diagnosis",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 70-year-old man who underwent transcatheter aortic valve implantation (TAVI) 11 months ago presents with 3 weeks of fever (38.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 70-year-old man who underwent transcatheter aortic valve implantation (TAVI) 11 months ago presents with 3 weeks of fever (38.4 C) and fatigue. Three sets of blood cultures grow Enterococcus faecalis without an alternative primary focus. Transthoracic and transoesophageal echocardiography are degraded by prosthetic frame acoustic shadowing and show no definite vegetation. A dedicated cardiac 18F-FDG PET/CT reveals intense, focal hypermetabolic uptake around the TAVI stent frame. Under the 2023 Duke-ISCVID Criteria and 2023 ESC Infective Endocarditis Guidelines, how are these findings classified?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "2023 Duke-ISCVID diagnostic criteria updates (imaging and microbiology) (2023 Duke-ISCVID Criteria for Infective Endocarditis; 2023 ESC Endocarditis Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Definite infective endocarditis: both Enterococcus faecalis (now a typical organism regardless of source/setting) and abnormal focal 18F-FDG PET/CT uptake on a prosthesis implanted >3 months ago qualify as Major Criteria",
      "Rejected infective endocarditis because TEE showed no discrete mobile vegetation",
      "Possible infective endocarditis only because 18F-FDG PET/CT is strictly a Minor Criterion",
      "Rejected infective endocarditis because Enterococcus faecalis is no longer considered a typical pathogen",
      "False-positive PET/CT artefact because physiological postoperative FDG uptake persists for 5 years after TAVI"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Both the 2023 Duke-ISCVID Criteria and 2023 ESC Endocarditis Guidelines substantially expanded diagnostic sensitivity for prosthetic valve/TAVI endocarditis: (1) Enterococcus faecalis is now classified as a typical microorganism regardless of primary source or healthcare acquisition (Major Microbiologic Criterion when >=2 blood cultures are positive), and (2) abnormal focal metabolic activity around a prosthetic valve on 18F-FDG PET/CT performed >3 months after implantation constitutes a Major Imaging Criterion. Two Major Criteria establish Definite IE.",
    "incorrectOptionExplanations": {
      "1": "Acoustic shadowing on TAVI frames frequently limits TEE sensitivity, which is precisely why 18F-FDG PET/CT and cardiac CT are elevated to Major Criteria.",
      "2": "Abnormal prosthetic 18F-FDG PET/CT uptake (>3 months post-implant) is a Major Imaging Criterion, not a minor one.",
      "3": "In 2023 Duke-ISCVID, E. faecalis was explicitly strengthened as a typical IE pathogen regardless of source.",
      "4": "Post-implantation inflammatory FDG uptake typically resolves within 3 months (not 5 years), and focal intense uptake at 11 months strongly confirms prosthetic IE."
    },
    "pathophysiology": "Both the 2023 Duke-ISCVID Criteria and 2023 ESC Endocarditis Guidelines substantially expanded diagnostic sensitivity for prosthetic valve/TAVI endocarditis: (1) Enterococcus faecalis is now classified as a typical microorganism regardless of primary source or healthcare acquisition (Major Microbiologic Criterion when >=2 blood cultures are positive), and (2) abnormal focal metabolic activity around a prosthetic valve on 18F-FDG PET/CT performed >3 months after implantation constitutes a Major Imaging Criterion. Two Major Criteria establish Definite IE.",
    "clinicalReasoning": "Apply the 2023 Duke-ISCVID Major Criteria updates including Enterococcus faecalis and 18F-FDG PET/CT for prosthetic valve endocarditis. In 2023 Duke-ISCVID / ESC IE updates: E. faecalis is ALWAYS a typical pathogen, and focal 18F-FDG PET/CT uptake >3 months after prosthetic valve/TAVI implant is a Major Imaging Criterion.",
    "clinicalManagementImplications": "In 2023 Duke-ISCVID / ESC IE updates: E. faecalis is ALWAYS a typical pathogen, and focal 18F-FDG PET/CT uptake >3 months after prosthetic valve/TAVI implant is a Major Imaging Criterion. (2023 Duke-ISCVID Criteria for Infective Endocarditis; 2023 ESC Endocarditis Guidelines).",
    "examinationPearl": "In 2023 Duke-ISCVID / ESC IE updates: E. faecalis is ALWAYS a typical pathogen, and focal 18F-FDG PET/CT uptake >3 months after prosthetic valve/TAVI implant is a Major Imaging Criterion.",
    "commonExaminationTrap": "Acoustic shadowing on TAVI frames frequently limits TEE sensitivity, which is precisely why 18F-FDG PET/CT and cardiac CT are elevated to Major Criteria.",
    "guidelineIds": [
      {
        "id": "duke-iscvid-2023-ie-criteria"
      },
      {
        "id": "esc-2023-endocarditis"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0941",
    "batchId": "phase-7a-batch-19",
    "title": "Oral step-down antibiotic therapy in stabilised left-sided IE (POET trial)",
    "category": "Infective endocarditis",
    "subcategory": "Oral step-down antibiotic therapy in stabilised left-sided IE (POET trial)",
    "learningObjective": "Identify eligible stabilised left-sided endocarditis patients for partial oral dual-agent step-down therapy per POET criteria.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 58-year-old man with native aortic valve infective endocarditis caused by penicillin-susceptible Streptococcus mitis has completed 14 days of intravenous ceftriaxone.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 58-year-old man with native aortic valve infective endocarditis caused by penicillin-susceptible Streptococcus mitis has completed 14 days of intravenous ceftriaxone. He is afebrile, CRP has fallen from 180 mg/L to 12 mg/L, repeat blood cultures are negative, and repeat TEE confirms no perivalvular abscess, no severe regurgitation, and shrinking vegetation (6 mm). He has intact gastrointestinal absorption, normal BMI, and strong adherence support. According to the POET trial and the 2023 ESC Infective Endocarditis Guidelines, which step-down strategy is an evidence-based Class IIa option?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Oral step-down antibiotic therapy in stabilised left-sided IE (POET trial) (2023 ESC Guidelines for the management of endocarditis; POET Trial)",
        "abnormal": true
      }
    ],
    "options": [
      "Stop all antibiotics at day 14 because CRP is below 15 mg/L",
      "Switch to oral ciprofloxacin monotherapy for 7 days",
      "Switch to oral azithromycin monotherapy to finish a 4-week total course",
      "Transition to a guideline-specified combination oral antibiotic regimen (two active agents from different classes) under close outpatient monitoring to complete the remaining therapy course",
      "Mandatory inpatient intravenous therapy for 12 weeks in every native streptococcal IE case"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "In the landmark POET randomised trial and 2023 ESC Endocarditis Guidelines, clinically stable patients with left-sided IE caused by susceptible Streptococcus spp., E. faecalis, MSSA, or coagulase-negative staphylococci who have completed >=10 days of appropriate IV therapy, have negative repeat blood cultures, are afebrile with falling CRP/WBC, have no TEE abscess or surgical indication, and have normal GI absorption can safely transition to outpatient partial oral therapy using TWO active oral antibiotics from distinct pharmacokinetic classes to complete the standard treatment duration.",
    "incorrectOptionExplanations": {
      "0": "Stopping antibiotics after 14 days of monotherapy risks high bacteriological relapse.",
      "1": "Fluoroquinolone monotherapy is inadequate and promotes resistance; POET mandated dual-agent oral combinations.",
      "2": "Azithromycin monotherapy has poor bactericidal efficacy against endocarditis vegetations.",
      "4": "Routine 12-week inpatient IV therapy is excessive and unsupported for uncomplicated native streptococcal IE."
    },
    "pathophysiology": "In the landmark POET randomised trial and 2023 ESC Endocarditis Guidelines, clinically stable patients with left-sided IE caused by susceptible Streptococcus spp., E. faecalis, MSSA, or coagulase-negative staphylococci who have completed >=10 days of appropriate IV therapy, have negative repeat blood cultures, are afebrile with falling CRP/WBC, have no TEE abscess or surgical indication, and have normal GI absorption can safely transition to outpatient partial oral therapy using TWO active oral antibiotics from distinct pharmacokinetic classes to complete the standard treatment duration.",
    "clinicalReasoning": "Identify eligible stabilised left-sided endocarditis patients for partial oral dual-agent step-down therapy per POET criteria. POET oral step-down eligibility requires >=10 days IV therapy, susceptible organism (Strep/E. faecalis/MSSA/CoNS), stable afebrile state, clean repeat TEE (no abscess/surgical need), intact GI absorption, and TWO active oral antibiotics.",
    "clinicalManagementImplications": "POET oral step-down eligibility requires >=10 days IV therapy, susceptible organism (Strep/E. faecalis/MSSA/CoNS), stable afebrile state, clean repeat TEE (no abscess/surgical need), intact GI absorption, and TWO active oral antibiotics. (2023 ESC Guidelines for the management of endocarditis; POET Trial).",
    "examinationPearl": "POET oral step-down eligibility requires >=10 days IV therapy, susceptible organism (Strep/E. faecalis/MSSA/CoNS), stable afebrile state, clean repeat TEE (no abscess/surgical need), intact GI absorption, and TWO active oral antibiotics.",
    "commonExaminationTrap": "Stopping antibiotics after 14 days of monotherapy risks high bacteriological relapse.",
    "guidelineIds": [
      {
        "id": "esc-2023-endocarditis"
      }
    ],
    "trialIds": [
      "trial-poet"
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0942",
    "batchId": "phase-7a-batch-19",
    "title": "Urgent surgical indications for uncontrolled infection and embolism prevention in IE",
    "category": "Infective endocarditis",
    "subcategory": "Urgent surgical indications for uncontrolled infection and embolism prevention in IE",
    "learningObjective": "Recognise new AV block in aortic valve IE as perivalvular root abscess requiring urgent Class I surgical intervention.",
    "difficulty": "Foundation",
    "questionType": "Guideline indication",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 75,
    "patientDemographics": "A 62-year-old man with native aortic valve Staphylococcus aureus endocarditis develops new PR interval prolongation from 160 ms to 280 ms on day 4 of intravenous flucloxacillin.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 62-year-old man with native aortic valve Staphylococcus aureus endocarditis develops new PR interval prolongation from 160 ms to 280 ms on day 4 of intravenous flucloxacillin. Transoesophageal echocardiography demonstrates a 14-mm mobile aortic valve vegetation, moderate aortic regurgitation, and a newly formed 11-mm echolucent aortic root perivalvular abscess extending toward the membranous septum. Which management decision is urgently indicated (Class I) by both ESC and ACC/AHA endocarditis guidelines?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Urgent surgical indications for uncontrolled infection and embolism prevention in IE (2023 ESC Endocarditis Guidelines; AHA Infective Endocarditis Statement)",
        "abnormal": true
      }
    ],
    "options": [
      "Continue intravenous antibiotics alone for 6 weeks and repeat TEE at discharge",
      "Implant a permanent dual-chamber transvenous pacemaker immediately without cardiac surgery",
      "Initiate therapeutic enoxaparin to dissolve the 14-mm vegetation",
      "Add oral rifampicin monotherapy and observe PR interval weekly",
      "Perform urgent cardiac surgery (within 3–5 days, or emergent if haemodynamic deterioration occurs) for locally uncontrolled perivalvular abscess and high embolic risk"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "New AV conduction delay (PR prolongation or bundle branch/heart block) during aortic valve infective endocarditis is a classic red flag for perivalvular extension into the membranous septum and conduction system. Locally uncontrolled infection (aortic root abscess, pseudoaneurysm, fistula, or enlarging vegetation) carries a Class I indication for urgent valve surgery (debridement, root reconstruction, and valve replacement) under both the 2023 ESC and ACC/AHA guidelines; antibiotics alone cannot sterilise an aortic root abscess.",
    "incorrectOptionExplanations": {
      "0": "Aortic root abscess will progress to complete heart block, fistula formation, or fatal root rupture if managed medically.",
      "1": "Implanting permanent transvenous pacing hardware into active S. aureus bacteraemia causes device infection without treating the root abscess.",
      "2": "Anticoagulation does not dissolve septic vegetations and markedly increases risk of haemorrhagic transformation of septic cerebral emboli.",
      "3": "Rifampicin is never used as monotherapy and does not eliminate the surgical indication for a root abscess."
    },
    "pathophysiology": "New AV conduction delay (PR prolongation or bundle branch/heart block) during aortic valve infective endocarditis is a classic red flag for perivalvular extension into the membranous septum and conduction system. Locally uncontrolled infection (aortic root abscess, pseudoaneurysm, fistula, or enlarging vegetation) carries a Class I indication for urgent valve surgery (debridement, root reconstruction, and valve replacement) under both the 2023 ESC and ACC/AHA guidelines; antibiotics alone cannot sterilise an aortic root abscess.",
    "clinicalReasoning": "Recognise new AV block in aortic valve IE as perivalvular root abscess requiring urgent Class I surgical intervention. Check daily ECGs in aortic valve endocarditis — new PR prolongation or AV block signals aortic root abscess invading the membranous septum and mandates urgent surgical debridement.",
    "clinicalManagementImplications": "Check daily ECGs in aortic valve endocarditis — new PR prolongation or AV block signals aortic root abscess invading the membranous septum and mandates urgent surgical debridement. (2023 ESC Endocarditis Guidelines; AHA Infective Endocarditis Statement).",
    "examinationPearl": "Check daily ECGs in aortic valve endocarditis — new PR prolongation or AV block signals aortic root abscess invading the membranous septum and mandates urgent surgical debridement.",
    "commonExaminationTrap": "Aortic root abscess will progress to complete heart block, fistula formation, or fatal root rupture if managed medically.",
    "guidelineIds": [
      {
        "id": "esc-2023-endocarditis"
      },
      {
        "id": "aha-2015-endocarditis-statement"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0943",
    "batchId": "phase-7a-batch-19",
    "title": "Microaxial flow pump (Impella CP) in STEMI-related cardiogenic shock (DanGer Shock)",
    "category": "Cardiac emergencies and critical care",
    "subcategory": "Microaxial flow pump (Impella CP) in STEMI-related cardiogenic shock (DanGer Shock)",
    "learningObjective": "Interpret DanGer Shock versus IABP-SHOCK II and ECLS-SHOCK to select appropriate mechanical circulatory support in STEMI-cardiogenic shock.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Landmark trial interpretation",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 63-year-old man presents with an acute anterior STEMI complicated by SCAI Stage C/D cardiogenic shock (systolic BP 78 mmHg on norepinephrine, arterial lactate 4.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 63-year-old man presents with an acute anterior STEMI complicated by SCAI Stage C/D cardiogenic shock (systolic BP 78 mmHg on norepinephrine, arterial lactate 4.8 mmol/L, LVEF 25%, no out-of-hospital cardiac arrest and intact neurological status). Primary PCI of the proximal LAD is planned. Which mechanical circulatory support strategy demonstrated a statistically significant 180-day all-cause mortality reduction in this exact selected STEMI-cardiogenic shock population in the DanGer Shock trial?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Microaxial flow pump (Impella CP) in STEMI-related cardiogenic shock (DanGer Shock) (DanGer Shock Trial (2024); 2025 ACC/AHA ACS Guideline; 2022 SCAI Shock Classification)",
        "abnormal": true
      }
    ],
    "options": [
      "Routine intra-aortic balloon pump (IABP) counterpulsation",
      "Routine upfront veno-arterial ECMO before angiography",
      "Routine implantation of a microaxial transvalvular LV flow pump (Impella CP) alongside standard care, balanced against higher rates of bleeding, limb ischaemia, and renal replacement therapy",
      "High-dose intravenous epinephrine monotherapy without mechanical support",
      "Surgical biventricular assist device prior to coronary angiography"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "Unlike IABP-SHOCK II (neutral for IABP) and ECLS-SHOCK (neutral for routine VA-ECMO), the 2024 DanGer Shock randomised trial enrolled strictly selected non-comatose STEMI-related cardiogenic shock patients (lactate >=2.5 mmol/L, LVEF <45%, excluding comatose OHCA) and demonstrated a significant 12.7% absolute reduction in 180-day all-cause mortality (45.8% vs 58.5%, HR 0.74, NNT ~8) with routine microaxial flow pump (Impella CP) support, albeit with increased moderate/severe bleeding, limb ischaemia, sepsis, and renal replacement therapy.",
    "incorrectOptionExplanations": {
      "0": "IABP-SHOCK II showed zero 30-day or long-term mortality benefit for routine IABP in AMI-cardiogenic shock (ESC Class III routine use).",
      "1": "ECLS-SHOCK showed no 30-day mortality reduction with routine upfront VA-ECMO in AMI-cardiogenic shock while increasing bleeding and vascular complications.",
      "3": "Epinephrine increases myocardial oxygen demand, arrhythmias, and refractory shock compared with norepinephrine (OptimaCC).",
      "4": "Surgical BiVAD prior to revascularisation delays culprit vessel opening and is not standard initial therapy."
    },
    "pathophysiology": "Unlike IABP-SHOCK II (neutral for IABP) and ECLS-SHOCK (neutral for routine VA-ECMO), the 2024 DanGer Shock randomised trial enrolled strictly selected non-comatose STEMI-related cardiogenic shock patients (lactate >=2.5 mmol/L, LVEF <45%, excluding comatose OHCA) and demonstrated a significant 12.7% absolute reduction in 180-day all-cause mortality (45.8% vs 58.5%, HR 0.74, NNT ~8) with routine microaxial flow pump (Impella CP) support, albeit with increased moderate/severe bleeding, limb ischaemia, sepsis, and renal replacement therapy.",
    "clinicalReasoning": "Interpret DanGer Shock versus IABP-SHOCK II and ECLS-SHOCK to select appropriate mechanical circulatory support in STEMI-cardiogenic shock. In STEMI-cardiogenic shock: routine IABP = neutral (IABP-SHOCK II); routine VA-ECMO = neutral (ECLS-SHOCK); microaxial flow pump (Impella CP) in selected non-comatose STEMI-CS = 180-day mortality benefit (DanGer Shock, NNT ~8).",
    "clinicalManagementImplications": "In STEMI-cardiogenic shock: routine IABP = neutral (IABP-SHOCK II); routine VA-ECMO = neutral (ECLS-SHOCK); microaxial flow pump (Impella CP) in selected non-comatose STEMI-CS = 180-day mortality benefit (DanGer Shock, NNT ~8). (DanGer Shock Trial (2024); 2025 ACC/AHA ACS Guideline; 2022 SCAI Shock Classification).",
    "examinationPearl": "In STEMI-cardiogenic shock: routine IABP = neutral (IABP-SHOCK II); routine VA-ECMO = neutral (ECLS-SHOCK); microaxial flow pump (Impella CP) in selected non-comatose STEMI-CS = 180-day mortality benefit (DanGer Shock, NNT ~8).",
    "commonExaminationTrap": "IABP-SHOCK II showed zero 30-day or long-term mortality benefit for routine IABP in AMI-cardiogenic shock (ESC Class III routine use).",
    "guidelineIds": [
      {
        "id": "acc-aha-2025-acs"
      },
      {
        "id": "scai-2022-shock-classification"
      },
      {
        "id": "ishlt-2023-mcs-guidelines"
      }
    ],
    "trialIds": [
      "trial-danger-shock",
      "study-iabp-shock-ii-2012"
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0944",
    "batchId": "phase-7a-batch-19",
    "title": "Culprit-lesion-only versus immediate multivessel PCI in AMI cardiogenic shock (CULPRIT-SHOCK)",
    "category": "Cardiac emergencies and critical care",
    "subcategory": "Culprit-lesion-only versus immediate multivessel PCI in AMI cardiogenic shock (CULPRIT-SHOCK)",
    "learningObjective": "Perform culprit-lesion-only PCI during the index procedure in multivessel AMI-related cardiogenic shock.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate immediate management",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 70-year-old woman presents with inferior STEMI and SCAI Stage C cardiogenic shock (BP 80/48 mmHg on norepinephrine, lactate 3.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 70-year-old woman presents with inferior STEMI and SCAI Stage C cardiogenic shock (BP 80/48 mmHg on norepinephrine, lactate 3.9 mmol/L). Emergent angiography reveals acute 100% thrombotic occlusion of the proximal right coronary artery (culprit) plus severe 85% calcified chronic stenoses in the mid-LAD and proximal circumflex arteries. During the index emergent catheterisation procedure, which revascularisation strategy is recommended (Class I) based on CULPRIT-SHOCK?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Culprit-lesion-only versus immediate multivessel PCI in AMI cardiogenic shock (CULPRIT-SHOCK) (2023 ESC ACS Guidelines; 2025 ACC/AHA ACS Guidelines; CULPRIT-SHOCK Trial)",
        "abnormal": true
      }
    ],
    "options": [
      "Immediate single-session complete PCI of all three vessels including both chronic non-culprit lesions",
      "Defer PCI of the culprit RCA and administer intravenous tenecteplase in the catheterisation laboratory",
      "Immediate PCI of the mid-LAD first while leaving the occluded RCA untreated",
      "Medical therapy alone without PCI because multivessel disease in shock carries high procedural mortality",
      "Culprit-lesion-only PCI of the acutely occluded RCA during the index procedure, with option for staged revascularisation of non-culprit lesions after clinical stabilisation"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "In the CULPRIT-SHOCK trial, culprit-lesion-only PCI (with optional staged revascularisation after stabilisation) significantly reduced the primary composite endpoint of 30-day all-cause death or severe renal failure requiring renal replacement therapy compared with immediate multivessel PCI (45.9% vs 55.4%, p=0.01), including lower 30-day mortality. Accordingly, both ESC (2023) and ACC/AHA (2025) ACS guidelines recommend culprit-only PCI during the index procedure (Class I) and advise against routine immediate multivessel PCI in cardiogenic shock (Class III Harm).",
    "incorrectOptionExplanations": {
      "0": "Immediate multivessel PCI in AMI-cardiogenic shock increased 30-day mortality and renal failure in CULPRIT-SHOCK (Class III Harm).",
      "1": "Primary PCI is superior to fibrinolysis in AMI-cardiogenic shock.",
      "2": "Leaving the acute culprit occlusion unopened fails to salvage myocardium or reverse shock.",
      "3": "Revascularisation of the culprit lesion dramatically improves survival in AMI-cardiogenic shock (SHOCK trial)."
    },
    "pathophysiology": "In the CULPRIT-SHOCK trial, culprit-lesion-only PCI (with optional staged revascularisation after stabilisation) significantly reduced the primary composite endpoint of 30-day all-cause death or severe renal failure requiring renal replacement therapy compared with immediate multivessel PCI (45.9% vs 55.4%, p=0.01), including lower 30-day mortality. Accordingly, both ESC (2023) and ACC/AHA (2025) ACS guidelines recommend culprit-only PCI during the index procedure (Class I) and advise against routine immediate multivessel PCI in cardiogenic shock (Class III Harm).",
    "clinicalReasoning": "Perform culprit-lesion-only PCI during the index procedure in multivessel AMI-related cardiogenic shock. Contrast stable STEMI (complete revascularisation preferred — COMPLETE trial) with AMI-cardiogenic shock (culprit-only index PCI mandatory — CULPRIT-SHOCK trial).",
    "clinicalManagementImplications": "Contrast stable STEMI (complete revascularisation preferred — COMPLETE trial) with AMI-cardiogenic shock (culprit-only index PCI mandatory — CULPRIT-SHOCK trial). (2023 ESC ACS Guidelines; 2025 ACC/AHA ACS Guidelines; CULPRIT-SHOCK Trial).",
    "examinationPearl": "Contrast stable STEMI (complete revascularisation preferred — COMPLETE trial) with AMI-cardiogenic shock (culprit-only index PCI mandatory — CULPRIT-SHOCK trial).",
    "commonExaminationTrap": "Immediate multivessel PCI in AMI-cardiogenic shock increased 30-day mortality and renal failure in CULPRIT-SHOCK (Class III Harm).",
    "guidelineIds": [
      {
        "id": "esc-2023-acs"
      },
      {
        "id": "acc-aha-2025-acs"
      }
    ],
    "trialIds": [
      "trial-culprit-shock"
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0945",
    "batchId": "phase-7a-batch-19",
    "title": "High-risk acute pulmonary embolism reperfusion therapy",
    "category": "Cardiac emergencies and critical care",
    "subcategory": "High-risk acute pulmonary embolism reperfusion therapy",
    "learningObjective": "Initiate immediate systemic thrombolysis and cautious volume management in high-risk acute pulmonary embolism.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate immediate management",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 56-year-old man collapses 10 days after knee arthroplasty.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 56-year-old man collapses 10 days after knee arthroplasty. On arrival in the emergency department, his BP is 74/46 mmHg despite norepinephrine infusion, HR is 132/min, SpO2 is 84% on non-rebreather oxygen, and jugular veins are distended. Bedside echocardiography shows severe RV dilatation, McConnell sign, a flattened D-shaped interventricular septum, and a mobile serpentine thrombus in transit within the right atrium. He has no active intracranial haemorrhage or absolute contraindication to systemic thrombolysis. Which immediate reperfusion intervention is Class I recommended under the 2019 ESC Acute Pulmonary Embolism Guidelines?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "High-risk acute pulmonary embolism reperfusion therapy (2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism)",
        "abnormal": true
      }
    ],
    "options": [
      "Initiate oral apixaban 10 mg twice daily and observe on the general ward",
      "Administer 3 litres of rapid intravenous normal saline before considering anticoagulation",
      "Place an inferior vena cava filter alone without anticoagulation or reperfusion",
      "Administer systemic intravenous thrombolysis (e.g., alteplase 100 mg over 2 hours) alongside unfractionated heparin anticoagulation",
      "Delay anticoagulation for 24 hours until outpatient lower-limb venous duplex is completed"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Persistent hypotension (systolic BP <90 mmHg or drop >=40 mmHg for >15 min) or obstructive shock with RV dysfunction defines High-Risk (massive) acute pulmonary embolism. Under the 2019 ESC Acute PE Guidelines, immediate systemic thrombolysis (Class I, Level B) alongside unfractionated heparin anticoagulation is first-line life-saving reperfusion therapy unless contraindicated (in which case surgical embolectomy or percutaneous catheter-directed thrombectomy is performed). Aggressive fluid loading must be avoided because RV overdistension worsens septal shift and LV filling.",
    "incorrectOptionExplanations": {
      "0": "Oral DOAC monotherapy is grossly inadequate for haemodynamically unstable high-risk PE.",
      "1": "Excessive fluid boluses (>500 mL) overdistend the failing right ventricle, worsen interventricular septal shift, and precipitate cardiac arrest.",
      "2": "An IVC filter does not relieve acute central pulmonary artery obstruction or reverse shock.",
      "4": "Delaying treatment in unstable high-risk PE is fatal."
    },
    "pathophysiology": "Persistent hypotension (systolic BP <90 mmHg or drop >=40 mmHg for >15 min) or obstructive shock with RV dysfunction defines High-Risk (massive) acute pulmonary embolism. Under the 2019 ESC Acute PE Guidelines, immediate systemic thrombolysis (Class I, Level B) alongside unfractionated heparin anticoagulation is first-line life-saving reperfusion therapy unless contraindicated (in which case surgical embolectomy or percutaneous catheter-directed thrombectomy is performed). Aggressive fluid loading must be avoided because RV overdistension worsens septal shift and LV filling.",
    "clinicalReasoning": "Initiate immediate systemic thrombolysis and cautious volume management in high-risk acute pulmonary embolism. In high-risk PE with obstructive shock, avoid large fluid boluses (they overstretch the RV and crush LV preload) — initiate UFH and immediate systemic thrombolysis (or catheter/surgical embolectomy if contraindicated).",
    "clinicalManagementImplications": "In high-risk PE with obstructive shock, avoid large fluid boluses (they overstretch the RV and crush LV preload) — initiate UFH and immediate systemic thrombolysis (or catheter/surgical embolectomy if contraindicated). (2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism).",
    "examinationPearl": "In high-risk PE with obstructive shock, avoid large fluid boluses (they overstretch the RV and crush LV preload) — initiate UFH and immediate systemic thrombolysis (or catheter/surgical embolectomy if contraindicated).",
    "commonExaminationTrap": "Oral DOAC monotherapy is grossly inadequate for haemodynamically unstable high-risk PE.",
    "guidelineIds": [
      {
        "id": "esc-2019-acute-pe"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0946",
    "batchId": "phase-7a-batch-19",
    "title": "DOAC reversal with idarucizumab versus andexanet alfa and 4F-PCC",
    "category": "Cardiovascular pharmacology",
    "subcategory": "DOAC reversal with idarucizumab versus andexanet alfa and 4F-PCC",
    "learningObjective": "Select idarucizumab 5 g IV for immediate specific reversal of dabigatran in life-threatening bleeding or urgent neurosurgery.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate immediate management",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 77-year-old man with non-valvular atrial fibrillation taking dabigatran 150 mg twice daily (last dose 4 hours ago) is brought to the emergency department after a fall with an expanding acute subdural haematoma causing midline shift on CT head.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 77-year-old man with non-valvular atrial fibrillation taking dabigatran 150 mg twice daily (last dose 4 hours ago) is brought to the emergency department after a fall with an expanding acute subdural haematoma causing midline shift on CT head. His aPTT is 68 seconds and diluted thrombin time is markedly prolonged. Neurosurgical evacuation is required urgently. Which specific targeted reversal agent immediately and completely neutralises dabigatran anticoagulation?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "DOAC reversal with idarucizumab versus andexanet alfa and 4F-PCC (2021 EHRA Practical Guide on the Use of Non-Vitamin K Antagonist Oral Anticoagulants in Patients with AF)",
        "abnormal": true
      }
    ],
    "options": [
      "Intravenous vitamin K 10 mg plus fresh frozen plasma",
      "Intravenous idarucizumab 5 g (two consecutive 2.5 g boluses/infusions)",
      "Intravenous protamine sulfate 50 mg",
      "Intravenous andexanet alfa continuous infusion",
      "Oral tranexamic acid monotherapy"
    ],
    "correctIndex": 1,
    "correctAnswerExplanation": "Idarucizumab is a humanised monoclonal antibody fragment (Fab) that binds free and thrombin-bound dabigatran with ~350-fold higher affinity than thrombin itself. A total intravenous dose of 5 g (administered as two consecutive 2.5 g vials within 15 minutes) achieves immediate, complete, and sustained reversal of dabigatran in life-threatening bleeding (e.g., intracranial haemorrhage) or emergency surgery (RE-VERSE AD study; 2021 EHRA Practical Guide on NOACs).",
    "incorrectOptionExplanations": {
      "0": "Vitamin K and FFP reverse warfarin (vitamin K antagonists), not direct thrombin inhibitors.",
      "2": "Protamine reverses unfractionated heparin (and partially LMWH), not dabigatran.",
      "3": "Andexanet alfa is a recombinant factor Xa decoy protein specific for factor Xa inhibitors (apixaban, rivaroxaban), with no activity against dabigatran.",
      "4": "Tranexamic acid is an antifibrinolytic adjunct and does not neutralise circulating dabigatran."
    },
    "pathophysiology": "Idarucizumab is a humanised monoclonal antibody fragment (Fab) that binds free and thrombin-bound dabigatran with ~350-fold higher affinity than thrombin itself. A total intravenous dose of 5 g (administered as two consecutive 2.5 g vials within 15 minutes) achieves immediate, complete, and sustained reversal of dabigatran in life-threatening bleeding (e.g., intracranial haemorrhage) or emergency surgery (RE-VERSE AD study; 2021 EHRA Practical Guide on NOACs).",
    "clinicalReasoning": "Select idarucizumab 5 g IV for immediate specific reversal of dabigatran in life-threatening bleeding or urgent neurosurgery. Match the DOAC antidote: Dabigatran -> Idarucizumab 5 g IV; Apixaban/Rivaroxaban -> Andexanet alfa (or 4-factor PCC if unavailable).",
    "clinicalManagementImplications": "Match the DOAC antidote: Dabigatran -> Idarucizumab 5 g IV; Apixaban/Rivaroxaban -> Andexanet alfa (or 4-factor PCC if unavailable). (2021 EHRA Practical Guide on the Use of Non-Vitamin K Antagonist Oral Anticoagulants in Patients with AF).",
    "examinationPearl": "Match the DOAC antidote: Dabigatran -> Idarucizumab 5 g IV; Apixaban/Rivaroxaban -> Andexanet alfa (or 4-factor PCC if unavailable).",
    "commonExaminationTrap": "Vitamin K and FFP reverse warfarin (vitamin K antagonists), not direct thrombin inhibitors.",
    "guidelineIds": [
      {
        "id": "ehra-2021-noac-guide"
      },
      {
        "id": "esc-2024-af"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0947",
    "batchId": "phase-7a-batch-19",
    "title": "Differentiating pre-capillary versus combined post- and pre-capillary PH on RHC",
    "category": "Haemodynamics and cardiac catheterisation",
    "subcategory": "Differentiating pre-capillary versus combined post- and pre-capillary PH on RHC",
    "learningObjective": "Calculate PVR and distinguish IpcPH (PVR <=2 WU) from CpcPH (PVR >2 WU) under the updated 2022 ESC/ERS thresholds.",
    "difficulty": "Advanced",
    "questionType": "Clinical calculation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 68-year-old woman with HFpEF and systemic sclerosis undergoes right heart catheterisation for progressive dyspnoea.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 68-year-old woman with HFpEF and systemic sclerosis undergoes right heart catheterisation for progressive dyspnoea. Haemodynamics show: mean right atrial pressure 9 mmHg, pulmonary artery pressure 62/26 mmHg (mean PAP 38 mmHg), end-expiratory pulmonary arterial wedge pressure (PAWP) 19 mmHg, and thermodilution cardiac output 4.0 L/min. What is her calculated pulmonary vascular resistance (PVR) and exact 2022 ESC/ERS haemodynamic classification?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Differentiating pre-capillary versus combined post- and pre-capillary PH on RHC (2022 ESC/ERS Pulmonary Hypertension Guidelines; 2024 WSPH Definition & Classification)",
        "abnormal": true
      }
    ],
    "options": [
      "PVR 2.0 Wood units; isolated post-capillary pulmonary hypertension (IpcPH)",
      "PVR 4.75 Wood units; isolated pre-capillary pulmonary arterial hypertension (PAH)",
      "PVR 9.5 Wood units; exercise-induced pulmonary hypertension",
      "PVR 1.5 Wood units; normal pulmonary haemodynamics",
      "PVR 4.75 Wood units; combined post- and pre-capillary pulmonary hypertension (CpcPH)"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines and 2024 WSPH consensus: PH is defined as mPAP >20 mmHg. Post-capillary PH requires PAWP >15 mmHg (here 19 mmHg). Pulmonary vascular resistance is calculated as PVR = (mPAP - PAWP) / CO = (38 - 19) / 4.0 = 19 / 4.0 = 4.75 Wood units. Because PVR >2.0 Wood units alongside mPAP >20 mmHg and PAWP >15 mmHg, this is classified as combined post- and pre-capillary pulmonary hypertension (CpcPH).",
    "incorrectOptionExplanations": {
      "0": "(38 - 19) / 4.0 = 4.75 WU, not 2.0 WU; IpcPH requires PVR <=2.0 WU.",
      "1": "Pre-capillary PH requires PAWP <=15 mmHg; here PAWP is elevated at 19 mmHg.",
      "2": "9.5 WU erroneously uses mPAP alone (38 / 4.0) without subtracting PAWP.",
      "3": "Both mPAP (38 >20) and PAWP (19 >15) are clearly abnormal."
    },
    "pathophysiology": "Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines and 2024 WSPH consensus: PH is defined as mPAP >20 mmHg. Post-capillary PH requires PAWP >15 mmHg (here 19 mmHg). Pulmonary vascular resistance is calculated as PVR = (mPAP - PAWP) / CO = (38 - 19) / 4.0 = 19 / 4.0 = 4.75 Wood units. Because PVR >2.0 Wood units alongside mPAP >20 mmHg and PAWP >15 mmHg, this is classified as combined post- and pre-capillary pulmonary hypertension (CpcPH).",
    "clinicalReasoning": "Calculate PVR and distinguish IpcPH (PVR <=2 WU) from CpcPH (PVR >2 WU) under the updated 2022 ESC/ERS thresholds. 2022 ESC/ERS PH cut-offs: mPAP >20 mmHg, PAWP >15 mmHg (post-capillary), and PVR >2.0 Wood units (separates pre-capillary/CpcPH from IpcPH).",
    "clinicalManagementImplications": "2022 ESC/ERS PH cut-offs: mPAP >20 mmHg, PAWP >15 mmHg (post-capillary), and PVR >2.0 Wood units (separates pre-capillary/CpcPH from IpcPH). (2022 ESC/ERS Pulmonary Hypertension Guidelines; 2024 WSPH Definition & Classification).",
    "examinationPearl": "2022 ESC/ERS PH cut-offs: mPAP >20 mmHg, PAWP >15 mmHg (post-capillary), and PVR >2.0 Wood units (separates pre-capillary/CpcPH from IpcPH).",
    "commonExaminationTrap": "(38 - 19) / 4.0 = 4.75 WU, not 2.0 WU; IpcPH requires PVR <=2.0 WU.",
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
    "id": "GC-0948",
    "batchId": "phase-7a-batch-19",
    "title": "Simultaneous LV-RV pressure tracings in constrictive pericarditis (ventricular interdependence)",
    "category": "Haemodynamics and cardiac catheterisation",
    "subcategory": "Simultaneous LV-RV pressure tracings in constrictive pericarditis (ventricular interdependence)",
    "learningObjective": "Distinguish constrictive pericarditis from restrictive cardiomyopathy on catheterisation using dynamic respiratory ventricular interdependence.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Haemodynamic waveform interpretation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 61-year-old man undergoes simultaneous biventricular cardiac catheterisation for suspected constrictive pericarditis versus restrictive cardiomyopathy.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 61-year-old man undergoes simultaneous biventricular cardiac catheterisation for suspected constrictive pericarditis versus restrictive cardiomyopathy. Haemodynamic tracings demonstrate elevated and equalised diastolic pressures (RAP = RVEDP = LVEDP = 22 mmHg), a steep y descent in the right atrial tracing, a dip-and-plateau (\"square root\") sign in both ventricles, and systolic area index (ratio of RV to LV systolic pressure-time area in inspiration vs expiration) of 1.32. During inspiration, peak RV systolic pressure increases while peak LV systolic pressure simultaneously decreases. Which haemodynamic feature has the highest diagnostic accuracy for confirming constrictive pericarditis over restrictive cardiomyopathy?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Simultaneous LV-RV pressure tracings in constrictive pericarditis (ventricular interdependence) (2025 ESC Guidelines for the management of myocarditis and pericardial diseases)",
        "abnormal": true
      }
    ],
    "options": [
      "Discordant respiratory variation in simultaneous LV and RV systolic pressures (ventricular interdependence; systolic area index >1.1)",
      "Equalisation of RVEDP and LVEDP alone, because it never occurs in restrictive cardiomyopathy",
      "Presence of a dip-and-plateau waveform alone, which is 100% specific for constriction",
      "Concordant inspiratory fall in both RV and LV systolic pressures",
      "Pulmonary artery systolic pressure exceeding 70 mmHg"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Classic static criteria (dip-and-plateau sign, equalised diastolic pressures, steep y descent) frequently overlap between constrictive pericarditis and restrictive cardiomyopathy. By contrast, dynamic respiratory ventricular interdependence — specifically discordant changes in simultaneous LV and RV systolic pressures during inspiration (RV systolic pressure rises while LV systolic pressure falls) quantified by a systolic area index >1.1 — achieves ~97% sensitivity and ~100% specificity for constrictive pericarditis (whereas restrictive cardiomyopathy displays concordant respiratory changes in RV and LV systolic pressures).",
    "incorrectOptionExplanations": {
      "1": "Diastolic pressure equalisation can occur in restrictive cardiomyopathy, especially during volume loading.",
      "2": "The dip-and-plateau sign occurs in both constrictive pericarditis and restrictive cardiomyopathy.",
      "3": "Concordant inspiratory fall in both ventricles characterises restrictive cardiomyopathy, not constrictive pericarditis.",
      "4": "Marked pulmonary hypertension (PASP >55–70 mmHg) favours restrictive cardiomyopathy over pure constrictive pericarditis."
    },
    "pathophysiology": "Classic static criteria (dip-and-plateau sign, equalised diastolic pressures, steep y descent) frequently overlap between constrictive pericarditis and restrictive cardiomyopathy. By contrast, dynamic respiratory ventricular interdependence — specifically discordant changes in simultaneous LV and RV systolic pressures during inspiration (RV systolic pressure rises while LV systolic pressure falls) quantified by a systolic area index >1.1 — achieves ~97% sensitivity and ~100% specificity for constrictive pericarditis (whereas restrictive cardiomyopathy displays concordant respiratory changes in RV and LV systolic pressures).",
    "clinicalReasoning": "Distinguish constrictive pericarditis from restrictive cardiomyopathy on catheterisation using dynamic respiratory ventricular interdependence. Think \"Constriction = Discordance, Restriction = Concordance\": in constriction, inspiration drives RV systolic pressure UP and LV systolic pressure DOWN (systolic area index >1.1).",
    "clinicalManagementImplications": "Think \"Constriction = Discordance, Restriction = Concordance\": in constriction, inspiration drives RV systolic pressure UP and LV systolic pressure DOWN (systolic area index >1.1). (2025 ESC Guidelines for the management of myocarditis and pericardial diseases).",
    "examinationPearl": "Think \"Constriction = Discordance, Restriction = Concordance\": in constriction, inspiration drives RV systolic pressure UP and LV systolic pressure DOWN (systolic area index >1.1).",
    "commonExaminationTrap": "Diastolic pressure equalisation can occur in restrictive cardiomyopathy, especially during volume loading.",
    "guidelineIds": [
      {
        "id": "esc-2025-myo-peri"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0949",
    "batchId": "phase-7a-batch-19",
    "title": "Pulmonary Artery Pulsatility Index (PAPi) for right ventricular failure assessment",
    "category": "Haemodynamics and cardiac catheterisation",
    "subcategory": "Pulmonary Artery Pulsatility Index (PAPi) for right ventricular failure assessment",
    "learningObjective": "Calculate and interpret the Pulmonary Artery Pulsatility Index (PAPi) to identify severe right ventricular failure.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Clinical calculation",
    "guidelineFramework": "ACC/AHA",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 64-year-old man with acute inferior STEMI involving the right ventricle develops worsening oliguria and hypotension (BP 82/52 mmHg).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 64-year-old man with acute inferior STEMI involving the right ventricle develops worsening oliguria and hypotension (BP 82/52 mmHg). A pulmonary artery catheter yields the following pressures: mean right atrial pressure (RAP) 20 mmHg, pulmonary artery pressure 34/20 mmHg (mean PAP 25 mmHg), and pulmonary artery wedge pressure (PAWP) 14 mmHg. What is his Pulmonary Artery Pulsatility Index (PAPi), and what does this value signify?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Pulmonary Artery Pulsatility Index (PAPi) for right ventricular failure assessment (2022 SCAI Shock Classification; 2017 AHA Cardiogenic Shock Statement; 2023 ISHLT MCS Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "PAPi 1.70 — preserved right ventricular contractility",
      "PAPi 1.25 — normal haemodynamic profile",
      "PAPi 0.95 — mild left ventricular diastolic dysfunction",
      "PAPi 0.70 — severe right ventricular failure predicting high need for right ventricular inotropic or mechanical support",
      "PAPi 2.40 — hyperdynamic right ventricular compensation"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "The Pulmonary Artery Pulsatility Index is defined as PAPi = (PASP - PADP) / RAP. Substituting the measured values: (34 - 20) / 20 = 14 / 20 = 0.70. A PAPi <0.9–1.0 in acute inferior MI or cardiogenic shock (and <1.85 prior to LVAD implantation) strongly identifies severe right ventricular failure with impaired forward pulsatile RV output against elevated right atrial filling pressure, predicting high mortality and need for RV-directed inotropic or mechanical circulatory support.",
    "incorrectOptionExplanations": {
      "0": "1.70 erroneously divides PASP (34) by RAP (20) without subtracting PADP.",
      "1": "1.25 erroneously divides mPAP (25) by RAP (20).",
      "2": "0.95 does not match (34 - 20) / 20.",
      "4": "2.40 is arithmetically incorrect and misinterprets severe RV failure."
    },
    "pathophysiology": "The Pulmonary Artery Pulsatility Index is defined as PAPi = (PASP - PADP) / RAP. Substituting the measured values: (34 - 20) / 20 = 14 / 20 = 0.70. A PAPi <0.9–1.0 in acute inferior MI or cardiogenic shock (and <1.85 prior to LVAD implantation) strongly identifies severe right ventricular failure with impaired forward pulsatile RV output against elevated right atrial filling pressure, predicting high mortality and need for RV-directed inotropic or mechanical circulatory support.",
    "clinicalReasoning": "Calculate and interpret the Pulmonary Artery Pulsatility Index (PAPi) to identify severe right ventricular failure. PAPi = (PASP - PADP) / RAP: values <0.9–1.0 in acute MI/shock signal severe right ventricular failure and warn against blind LV-only unloading without RV support.",
    "clinicalManagementImplications": "PAPi = (PASP - PADP) / RAP: values <0.9–1.0 in acute MI/shock signal severe right ventricular failure and warn against blind LV-only unloading without RV support. (2022 SCAI Shock Classification; 2017 AHA Cardiogenic Shock Statement; 2023 ISHLT MCS Guidelines).",
    "examinationPearl": "PAPi = (PASP - PADP) / RAP: values <0.9–1.0 in acute MI/shock signal severe right ventricular failure and warn against blind LV-only unloading without RV support.",
    "commonExaminationTrap": "1.70 erroneously divides PASP (34) by RAP (20) without subtracting PADP.",
    "guidelineIds": [
      {
        "id": "scai-2022-shock-classification"
      },
      {
        "id": "aha-2017-cardiogenic-shock-statement"
      },
      {
        "id": "ishlt-2023-mcs-guidelines"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0950",
    "batchId": "phase-7a-batch-19",
    "title": "Left-to-right shunt oximetry step-up and Qp:Qs calculation",
    "category": "Haemodynamics and cardiac catheterisation",
    "subcategory": "Left-to-right shunt oximetry step-up and Qp:Qs calculation",
    "learningObjective": "Localise intracardiac shunts on catheterisation oximetry runs and compute Qp:Qs using the Flamm mixed venous saturation formula.",
    "difficulty": "Advanced",
    "questionType": "Clinical calculation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 36-year-old woman with unexplained right ventricular enlargement undergoes diagnostic right heart catheterisation with a full oximetry run.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 36-year-old woman with unexplained right ventricular enlargement undergoes diagnostic right heart catheterisation with a full oximetry run. Oxygen saturations are: superior vena cava (SVC) 70%, inferior vena cava (IVC) 74%, right atrium (RA) 85%, right ventricle (RV) 85%, pulmonary artery (PA) 85%, and femoral artery (systemic arterial, SaO2) 98% (assuming pulmonary venous saturation = 98%). Using the Flamm formula for mixed venous saturation [(3 x SVC + IVC) / 4], where is the shunt located and what is the calculated Qp:Qs ratio?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Left-to-right shunt oximetry step-up and Qp:Qs calculation (2020 ESC ACHD Guidelines; 2018 AHA/ACC ACHD Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Ventricular level shunt; Qp:Qs = 1.2 : 1",
      "Great vessel (patent ductus arteriosus) shunt; Qp:Qs = 1.5 : 1",
      "No intracardiac shunt; Qp:Qs = 1.0 : 1",
      "Right-to-left shunt at the pulmonary artery level; Qp:Qs = 0.6 : 1",
      "Atrial level left-to-right shunt; Qp:Qs = 2.08 : 1 (haemodynamically significant shunt >=1.5 : 1)"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "First, compute mixed venous oxygen saturation (SvO2) via the Flamm formula: SvO2 = (3 x 70% + 74%) / 4 = (210 + 74) / 4 = 71%. A >=7% oxygen saturation step-up from SVC/mixed venous (71%) to right atrium (85%, a +14% jump) with unchanged saturations in RV (85%) and PA (85%) localises a left-to-right shunt to the atrial level (e.g., ASD or PAPVR). Next, calculate Qp:Qs = (SaO2 - SvO2) / (SpvO2 - SpaO2) = (98 - 71) / (98 - 85) = 27 / 13 = 2.08 : 1, confirming a haemodynamically significant left-to-right shunt (>1.5:1) accounting for RV volume overload.",
    "incorrectOptionExplanations": {
      "0": "A ventricular-level shunt shows its step-up between RA and RV (>=5%), whereas here the jump occurs at the RA level.",
      "1": "A PDA shows its step-up between RV and PA (>=5%).",
      "2": "A +14% step-up into the RA unequivocally proves a substantial left-to-right shunt.",
      "3": "Systemic arterial saturation is 98% (normal), excluding a right-to-left shunt."
    },
    "pathophysiology": "First, compute mixed venous oxygen saturation (SvO2) via the Flamm formula: SvO2 = (3 x 70% + 74%) / 4 = (210 + 74) / 4 = 71%. A >=7% oxygen saturation step-up from SVC/mixed venous (71%) to right atrium (85%, a +14% jump) with unchanged saturations in RV (85%) and PA (85%) localises a left-to-right shunt to the atrial level (e.g., ASD or PAPVR). Next, calculate Qp:Qs = (SaO2 - SvO2) / (SpvO2 - SpaO2) = (98 - 71) / (98 - 85) = 27 / 13 = 2.08 : 1, confirming a haemodynamically significant left-to-right shunt (>1.5:1) accounting for RV volume overload.",
    "clinicalReasoning": "Localise intracardiac shunts on catheterisation oximetry runs and compute Qp:Qs using the Flamm mixed venous saturation formula. Oximetry step-up thresholds: >=7% SVC-to-RA (atrial), >=5% RA-to-RV (ventricular), >=5% RV-to-PA (great vessel); Qp:Qs = (SaO2 - MvO2) / (SpvO2 - SpaO2).",
    "clinicalManagementImplications": "Oximetry step-up thresholds: >=7% SVC-to-RA (atrial), >=5% RA-to-RV (ventricular), >=5% RV-to-PA (great vessel); Qp:Qs = (SaO2 - MvO2) / (SpvO2 - SpaO2). (2020 ESC ACHD Guidelines; 2018 AHA/ACC ACHD Guideline).",
    "examinationPearl": "Oximetry step-up thresholds: >=7% SVC-to-RA (atrial), >=5% RA-to-RV (ventricular), >=5% RV-to-PA (great vessel); Qp:Qs = (SaO2 - MvO2) / (SpvO2 - SpaO2).",
    "commonExaminationTrap": "A ventricular-level shunt shows its step-up between RA and RV (>=5%), whereas here the jump occurs at the RA level.",
    "guidelineIds": [
      {
        "id": "esc-2020-achd"
      },
      {
        "id": "aha-acc-2018-achd"
      }
    ]
  }),
];
