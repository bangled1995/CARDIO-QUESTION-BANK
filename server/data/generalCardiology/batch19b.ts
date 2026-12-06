import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_19B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    "id": "GC-0913",
    "batchId": "phase-7a-batch-19",
    "title": "Pacemaker-mediated endless-loop tachycardia",
    "category": "Electrophysiology and cardiac devices",
    "subcategory": "Pacemaker-mediated endless-loop tachycardia",
    "learningObjective": "Diagnose pacemaker-mediated tachycardia and prevent recurrence by prolonging PVARP.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "ECG interpretation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 74-year-old man with a dual-chamber (DDD) pacemaker implanted for complete heart block presents with sudden regular palpitations at exactly 130 bpm (matching his programmed upper tracking rate).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 74-year-old man with a dual-chamber (DDD) pacemaker implanted for complete heart block presents with sudden regular palpitations at exactly 130 bpm (matching his programmed upper tracking rate). His 12-lead ECG shows a regular, wide-complex, ventricularly paced rhythm at 130 bpm with every ventricular beat preceded by a ventricular pacing spike and retrograde negative P waves visible in leads II, III, and aVF. Placing a clinical magnet over the pulse generator immediately slows the rate to 85 bpm (asynchronous DOO pacing), and upon magnet removal the patient remains in normal sinus tracking at 72 bpm. What is the mechanism of this tachycardia and the definitive device programming adjustment?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Pacemaker-mediated endless-loop tachycardia (2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy)",
        "abnormal": true
      }
    ],
    "options": [
      "Pacemaker-mediated endless-loop tachycardia triggered by retrograde VA conduction; prolong the post-ventricular atrial refractory period (PVARP)",
      "Atrial flutter with 2:1 tracking; disable automatic mode switching and shorten PVARP",
      "Lead insulation fracture causing pectoral myopotential oversensing; reduce atrial sensitivity to maximum",
      "Ventricular lead dislodgement into the right atrium; lower the upper tracking rate to 60 bpm",
      "True ventricular tachycardia misclassified by the device; permanently reprogram the pacemaker to VOO mode"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Pacemaker-mediated tachycardia (PMT, endless-loop tachycardia) occurs in DDD/VDD pacemakers when a PVC or loss of AV synchrony conducts retrogradely through the VA pathway to depolarise the atrium outside the post-ventricular atrial refractory period (PVARP). The pacemaker senses the retrograde P wave and triggers a ventricular paced beat at the upper tracking rate, perpetuating the loop. Magnet application converts the device to asynchronous pacing (DOO), breaking the circuit; definitive programming prevention is extending PVARP beyond the measured VA conduction time (and enabling PMT intervention algorithms).",
    "incorrectOptionExplanations": {
      "1": "Disabling mode switching and shortening PVARP would worsen both atrial flutter tracking and PMT.",
      "2": "Myopotential oversensing typically causes irregular tracking or inhibition, not a fixed upper-tracking-rate loop terminated cleanly into sinus tracking after magnet removal.",
      "3": "Lead dislodgement would cause loss of ventricular capture rather than clean ventricular pacing at the upper tracking rate.",
      "4": "True ventricular tachycardia is independent of atrial sensing and would not terminate into sinus rhythm simply upon magnet-induced DOO pacing."
    },
    "pathophysiology": "Pacemaker-mediated tachycardia (PMT, endless-loop tachycardia) occurs in DDD/VDD pacemakers when a PVC or loss of AV synchrony conducts retrogradely through the VA pathway to depolarise the atrium outside the post-ventricular atrial refractory period (PVARP). The pacemaker senses the retrograde P wave and triggers a ventricular paced beat at the upper tracking rate, perpetuating the loop. Magnet application converts the device to asynchronous pacing (DOO), breaking the circuit; definitive programming prevention is extending PVARP beyond the measured VA conduction time (and enabling PMT intervention algorithms).",
    "clinicalReasoning": "Diagnose pacemaker-mediated tachycardia and prevent recurrence by prolonging PVARP. A regular ventricularly paced tachycardia at the upper tracking rate that breaks cleanly with magnet application is classic PMT — lengthen PVARP beyond the retrograde VA conduction time.",
    "clinicalManagementImplications": "A regular ventricularly paced tachycardia at the upper tracking rate that breaks cleanly with magnet application is classic PMT — lengthen PVARP beyond the retrograde VA conduction time. (2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy).",
    "examinationPearl": "A regular ventricularly paced tachycardia at the upper tracking rate that breaks cleanly with magnet application is classic PMT — lengthen PVARP beyond the retrograde VA conduction time.",
    "commonExaminationTrap": "Disabling mode switching and shortening PVARP would worsen both atrial flutter tracking and PMT.",
    "guidelineIds": [
      {
        "id": "esc-2021-pacing-crt"
      },
      {
        "id": "acc-aha-hrs-2018-bradycardia"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0914",
    "batchId": "phase-7a-batch-19",
    "title": "Conduction system pacing versus CRT in AV block with reduced LVEF",
    "category": "Electrophysiology and cardiac devices",
    "subcategory": "Conduction system pacing versus CRT in AV block with reduced LVEF",
    "learningObjective": "Select biventricular CRT or conduction system pacing for patients with reduced LVEF and high expected ventricular pacing burden.",
    "difficulty": "Advanced",
    "questionType": "Guideline indication",
    "guidelineFramework": "ACC/AHA",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 69-year-old man with ischaemic cardiomyopathy (LVEF 39%, NYHA class II) develops symptomatic persistent second-degree Mobitz type II AV block with a narrow native QRS (104 ms).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 69-year-old man with ischaemic cardiomyopathy (LVEF 39%, NYHA class II) develops symptomatic persistent second-degree Mobitz type II AV block with a narrow native QRS (104 ms). He is expected to require >80% ventricular pacing. Which pacing strategy is preferred over standard right ventricular apical pacing to prevent pacing-induced worsening heart failure?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Conduction system pacing versus CRT in AV block with reduced LVEF (2023 HRS/APHRS/LAHRS Guideline on Cardiac Physiologic Pacing; 2021 ESC Pacing Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Single-chamber VVI pacemaker with right ventricular apical lead",
      "Leadless single-chamber ventricular pacemaker programmed to VVIR",
      "Implantable loop recorder with oral theophylline therapy",
      "Dual-chamber pacemaker with right ventricular outflow tract lead programmed with minimal AV delay",
      "Cardiac resynchronisation therapy (biventricular pacing) or physiologic conduction system pacing (left bundle branch area / His bundle pacing)"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "In patients with LVEF 36–50% (or <=40% per ESC) who have AV block and are anticipated to require substantial ventricular pacing (>40%), conventional right ventricular pacing induces electrical and mechanical dyssynchrony and worsens heart failure (BLOCK-HF trial). The 2023 HRS/APHRS/LAHRS Physiologic Pacing Guideline and 2021 ESC Pacing Guidelines recommend biventricular pacing (CRT) or physiologic conduction system pacing (His bundle or left bundle branch area pacing) to preserve ventricular synchrony.",
    "incorrectOptionExplanations": {
      "0": "Single-chamber RV apical pacing sacrifices both AV synchrony and interventricular synchrony, increasing HF hospitalisation.",
      "1": "A leadless VVIR pacemaker still causes RV pacing-induced dyssynchrony and is not preferred in reduced LVEF with high pacing burden.",
      "2": "Mobitz type II AV block carries high progression to complete heart block and requires permanent pacing, not surveillance.",
      "3": "Right ventricular outflow tract pacing has not consistently outperformed RV apical pacing in preventing pacing-induced cardiomyopathy."
    },
    "pathophysiology": "In patients with LVEF 36–50% (or <=40% per ESC) who have AV block and are anticipated to require substantial ventricular pacing (>40%), conventional right ventricular pacing induces electrical and mechanical dyssynchrony and worsens heart failure (BLOCK-HF trial). The 2023 HRS/APHRS/LAHRS Physiologic Pacing Guideline and 2021 ESC Pacing Guidelines recommend biventricular pacing (CRT) or physiologic conduction system pacing (His bundle or left bundle branch area pacing) to preserve ventricular synchrony.",
    "clinicalReasoning": "Select biventricular CRT or conduction system pacing for patients with reduced LVEF and high expected ventricular pacing burden. Whenever a patient with LVEF <=40–50% requires frequent ventricular pacing for AV block, avoid standard RV pacing — choose CRT or conduction system pacing (LBBAP/HBP).",
    "clinicalManagementImplications": "Whenever a patient with LVEF <=40–50% requires frequent ventricular pacing for AV block, avoid standard RV pacing — choose CRT or conduction system pacing (LBBAP/HBP). (2023 HRS/APHRS/LAHRS Guideline on Cardiac Physiologic Pacing; 2021 ESC Pacing Guidelines).",
    "examinationPearl": "Whenever a patient with LVEF <=40–50% requires frequent ventricular pacing for AV block, avoid standard RV pacing — choose CRT or conduction system pacing (LBBAP/HBP).",
    "commonExaminationTrap": "Single-chamber RV apical pacing sacrifices both AV synchrony and interventricular synchrony, increasing HF hospitalisation.",
    "guidelineIds": [
      {
        "id": "hrs-2023-physiologic-pacing"
      },
      {
        "id": "esc-2021-pacing-crt"
      },
      {
        "id": "acc-aha-hrs-2018-bradycardia"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0915",
    "batchId": "phase-7a-batch-19",
    "title": "Asymptomatic severe primary mitral regurgitation surgical thresholds",
    "category": "Valvular heart disease",
    "subcategory": "Asymptomatic severe primary mitral regurgitation surgical thresholds",
    "learningObjective": "Apply Class I surgical thresholds (LVEF <=60% or LVESD >=40 mm) in asymptomatic severe primary mitral regurgitation.",
    "difficulty": "Advanced",
    "questionType": "Guideline indication",
    "guidelineFramework": "Comparative (ESC vs ACC/AHA)",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 62-year-old asymptomatic man with degenerative posterior mitral leaflet (P2) prolapse undergoes serial transthoracic echocardiography.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 62-year-old asymptomatic man with degenerative posterior mitral leaflet (P2) prolapse undergoes serial transthoracic echocardiography. Severe mitral regurgitation is confirmed (EROA 0.48 cm2, regurgitant volume 72 mL). His LVEF has decreased from 65% to 58%, and his left ventricular end-systolic diameter (LVESD) has increased to 42 mm. He is in sinus rhythm with estimated pulmonary artery systolic pressure 36 mmHg. A high-volume Heart Valve Centre estimates >95% likelihood of durable mitral valve repair. What is the most appropriate next management step?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Asymptomatic severe primary mitral regurgitation surgical thresholds (2025 ESC/EACTS Guidelines for the management of valvular heart disease; 2020 ACC/AHA VHD Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Continue annual echocardiographic surveillance until NYHA class III dyspnoea develops",
      "Start sacubitril/valsartan and defer surgery until LVEF falls below 45%",
      "Refer for percutaneous transcatheter edge-to-edge repair (TEER) as first-line therapy",
      "Refer for surgical mitral valve repair now (Class I indication)",
      "Initiate lifelong warfarin and repeat stress echocardiography in 2 years"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "In asymptomatic severe primary mitral regurgitation, Class I triggers for surgical mitral valve repair under both the 2025 ESC/EACTS and 2020 ACC/AHA VHD guidelines are LV systolic dysfunction defined as LVEF <=60% and/or LVESD >=40 mm. Because this patient meets BOTH thresholds (LVEF 58% and LVESD 42 mm) with high repairability (isolated P2 prolapse), prompt surgical mitral valve repair is strongly indicated before irreversible LV myocardial injury occurs.",
    "incorrectOptionExplanations": {
      "0": "Waiting for symptoms once LVESD >=40 mm or LVEF <=60% results in worse postoperative LV recovery and higher late mortality.",
      "1": "There is no medical therapy proven to alter the natural history of primary organic mitral regurgitation; waiting for LVEF <45% is dangerously late.",
      "2": "TEER is reserved for symptomatic primary MR patients at high or prohibitive surgical risk, whereas low-risk P2 prolapse warrants surgical repair.",
      "4": "Warfarin is unnecessary in sinus rhythm without atrial fibrillation or mechanical prosthesis, and delaying surgery for 2 years risks irreversible cardiomyopathy."
    },
    "pathophysiology": "In asymptomatic severe primary mitral regurgitation, Class I triggers for surgical mitral valve repair under both the 2025 ESC/EACTS and 2020 ACC/AHA VHD guidelines are LV systolic dysfunction defined as LVEF <=60% and/or LVESD >=40 mm. Because this patient meets BOTH thresholds (LVEF 58% and LVESD 42 mm) with high repairability (isolated P2 prolapse), prompt surgical mitral valve repair is strongly indicated before irreversible LV myocardial injury occurs.",
    "clinicalReasoning": "Apply Class I surgical thresholds (LVEF <=60% or LVESD >=40 mm) in asymptomatic severe primary mitral regurgitation. Because the left ventricle unloads into the low-pressure left atrium in severe MR, an LVEF <=60% already signifies latent LV systolic dysfunction and triggers Class I surgical referral.",
    "clinicalManagementImplications": "Because the left ventricle unloads into the low-pressure left atrium in severe MR, an LVEF <=60% already signifies latent LV systolic dysfunction and triggers Class I surgical referral. (2025 ESC/EACTS Guidelines for the management of valvular heart disease; 2020 ACC/AHA VHD Guideline).",
    "examinationPearl": "Because the left ventricle unloads into the low-pressure left atrium in severe MR, an LVEF <=60% already signifies latent LV systolic dysfunction and triggers Class I surgical referral.",
    "commonExaminationTrap": "Waiting for symptoms once LVESD >=40 mm or LVEF <=60% results in worse postoperative LV recovery and higher late mortality.",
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
    "id": "GC-0916",
    "batchId": "phase-7a-batch-19",
    "title": "Low-flow low-gradient aortic stenosis with reduced LVEF (dobutamine stress echo)",
    "category": "Valvular heart disease",
    "subcategory": "Low-flow low-gradient aortic stenosis with reduced LVEF (dobutamine stress echo)",
    "learningObjective": "Distinguish true-severe from pseudo-severe classical low-flow, low-gradient aortic stenosis using low-dose dobutamine stress echocardiography.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Echocardiography interpretation",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 75-year-old man with NYHA class III dyspnoea and ischaemic cardiomyopathy undergoes echocardiography revealing LVEF 32%, calcified trileaflet aortic valve, peak aortic velocity 3.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 75-year-old man with NYHA class III dyspnoea and ischaemic cardiomyopathy undergoes echocardiography revealing LVEF 32%, calcified trileaflet aortic valve, peak aortic velocity 3.1 m/s, mean transvalvular gradient 26 mmHg, aortic valve area (AVA) 0.78 cm2, and stroke volume index 28 mL/m2. Low-dose dobutamine stress echocardiography (up to 20 mcg/kg/min) demonstrates stroke volume increase by 28%, mean gradient rising to 44 mmHg, peak velocity 4.2 m/s, and AVA remaining 0.82 cm2. How should these findings be classified and managed?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Low-flow low-gradient aortic stenosis with reduced LVEF (dobutamine stress echo) (2025 ESC/EACTS VHD Guidelines; 2017 EACVI/ASE Aortic Stenosis Recommendations)",
        "abnormal": true
      }
    ],
    "options": [
      "Pseudo-severe aortic stenosis; manage medically with GDMT without valve intervention",
      "Moderate aortic stenosis with absence of flow reserve; defer intervention until LVEF recovers",
      "Normal-flow low-gradient aortic stenosis; repeat resting echo in 12 months",
      "Indeterminate study due to inadequate dobutamine dose; escalate to 40 mcg/kg/min",
      "True-severe classical low-flow, low-gradient aortic stenosis with contractile reserve; recommend aortic valve intervention (TAVI or SAVR per Heart Team)"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "In classical low-flow, low-gradient aortic stenosis (LVEF <50%, SVI <=35 mL/m2, AVA <=1.0 cm2, mean gradient <40 mmHg), low-dose dobutamine stress echocardiography differentiates true-severe from pseudo-severe AS and assesses flow/contractile reserve (stroke volume increase >=20%). Here, stroke volume rose by 28% (flow reserve present), mean gradient rose >=40 mmHg (44 mmHg), and AVA remained <=1.0 cm2 (0.82 cm2), confirming true-severe AS — a Class I indication for aortic valve intervention (TAVI or SAVR via Heart Team).",
    "incorrectOptionExplanations": {
      "0": "In pseudo-severe AS, increased flow opens the valve further so AVA increases to >1.0 cm2 while mean gradient stays <40 mmHg.",
      "1": "Flow reserve IS present (stroke volume increased 28%, exceeding the 20% threshold), and severe AS is confirmed.",
      "2": "Stroke volume index is 28 mL/m2 (<=35 mL/m2), defining low-flow rather than normal-flow AS.",
      "3": "Low-dose dobutamine for AS stops at 20 mcg/kg/min; escalating to 40 mcg/kg/min is reserved for ischaemia testing and is unsafe in severe AS."
    },
    "pathophysiology": "In classical low-flow, low-gradient aortic stenosis (LVEF <50%, SVI <=35 mL/m2, AVA <=1.0 cm2, mean gradient <40 mmHg), low-dose dobutamine stress echocardiography differentiates true-severe from pseudo-severe AS and assesses flow/contractile reserve (stroke volume increase >=20%). Here, stroke volume rose by 28% (flow reserve present), mean gradient rose >=40 mmHg (44 mmHg), and AVA remained <=1.0 cm2 (0.82 cm2), confirming true-severe AS — a Class I indication for aortic valve intervention (TAVI or SAVR via Heart Team).",
    "clinicalReasoning": "Distinguish true-severe from pseudo-severe classical low-flow, low-gradient aortic stenosis using low-dose dobutamine stress echocardiography. On low-dose dobutamine echo in LFLG AS: AVA <=1.0 cm2 + mean gradient >=40 mmHg = true-severe AS (intervene); AVA >1.0 cm2 + mean gradient <40 mmHg = pseudo-severe AS (GDMT).",
    "clinicalManagementImplications": "On low-dose dobutamine echo in LFLG AS: AVA <=1.0 cm2 + mean gradient >=40 mmHg = true-severe AS (intervene); AVA >1.0 cm2 + mean gradient <40 mmHg = pseudo-severe AS (GDMT). (2025 ESC/EACTS VHD Guidelines; 2017 EACVI/ASE Aortic Stenosis Recommendations).",
    "examinationPearl": "On low-dose dobutamine echo in LFLG AS: AVA <=1.0 cm2 + mean gradient >=40 mmHg = true-severe AS (intervene); AVA >1.0 cm2 + mean gradient <40 mmHg = pseudo-severe AS (GDMT).",
    "commonExaminationTrap": "In pseudo-severe AS, increased flow opens the valve further so AVA increases to >1.0 cm2 while mean gradient stays <40 mmHg.",
    "guidelineIds": [
      {
        "id": "esc-eacts-2025-vhd"
      },
      {
        "id": "acc-aha-2020-vhd"
      },
      {
        "id": "ase-eacvi-2017-aortic-stenosis"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0917",
    "batchId": "phase-7a-batch-19",
    "title": "Continuity equation error from LVOT diameter measurement",
    "category": "Echocardiography principles",
    "subcategory": "Continuity equation error from LVOT diameter measurement",
    "learningObjective": "Calculate aortic valve area via the continuity equation and recognise squared error propagation from LVOT diameter.",
    "difficulty": "Foundation",
    "questionType": "Clinical calculation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 75,
    "patientDemographics": "During a transthoracic echocardiogram in a 72-year-old man with aortic stenosis, the measured LVOT velocity-time integral (VTI) is 20 cm and the aortic valve continuous-wave Doppler VTI is 95 cm.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "During a transthoracic echocardiogram in a 72-year-old man with aortic stenosis, the measured LVOT velocity-time integral (VTI) is 20 cm and the aortic valve continuous-wave Doppler VTI is 95 cm. The sonographer initially measures the LVOT diameter as 2.0 cm, yielding an AVA of 0.66 cm2. On zoomed parasternal long-axis review, the true inner-edge-to-inner-edge mid-systolic LVOT diameter at the aortic annulus is 2.2 cm. What is the recalculated aortic valve area, and why is LVOT diameter the greatest source of error in the continuity equation?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Continuity equation error from LVOT diameter measurement (2017 EACVI/ASE Recommendations on Echocardiographic Assessment of Aortic Valve Stenosis)",
        "abnormal": true
      }
    ],
    "options": [
      "0.73 cm2, because LVOT diameter enters the continuity equation linearly",
      "0.55 cm2, because a larger LVOT diameter divides the aortic VTI further",
      "0.80 cm2, because LVOT diameter is squared when computing cross-sectional area, amplifying small linear measurement errors",
      "1.18 cm2, because cross-sectional area scales with the cube of the LVOT diameter",
      "0.66 cm2, because LVOT diameter cancels out when both VTIs are obtained from the apical five-chamber view"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "Using the continuity equation, AVA = [0.785 x (LVOT diameter)^2 x VTI_LVOT] / VTI_AV. With LVOT diameter = 2.2 cm: CSA_LVOT = 0.785 x (2.2)^2 = 3.80 cm2; AVA = (3.80 x 20) / 95 = 0.80 cm2. Because the diameter is squared, a 10% underestimation of LVOT diameter (2.0 vs 2.2 cm) produces a ~20% underestimation of AVA (0.66 vs 0.80 cm2), making LVOT diameter the single largest potential source of error in AVA calculation.",
    "incorrectOptionExplanations": {
      "0": "0.73 cm2 reflects a linear 10% scaling error rather than squaring the diameter.",
      "1": "Increasing LVOT diameter increases the numerator (stroke volume), which increases rather than decreases calculated AVA.",
      "3": "Cross-sectional area is proportional to diameter squared (pi/4 x d^2), not cubed.",
      "4": "LVOT diameter does not cancel out; the dimensionless velocity index (VTI_LVOT / VTI_AV) is the diameter-independent parameter."
    },
    "pathophysiology": "Using the continuity equation, AVA = [0.785 x (LVOT diameter)^2 x VTI_LVOT] / VTI_AV. With LVOT diameter = 2.2 cm: CSA_LVOT = 0.785 x (2.2)^2 = 3.80 cm2; AVA = (3.80 x 20) / 95 = 0.80 cm2. Because the diameter is squared, a 10% underestimation of LVOT diameter (2.0 vs 2.2 cm) produces a ~20% underestimation of AVA (0.66 vs 0.80 cm2), making LVOT diameter the single largest potential source of error in AVA calculation.",
    "clinicalReasoning": "Calculate aortic valve area via the continuity equation and recognise squared error propagation from LVOT diameter. Always cross-check continuity-equation AVA against the dimensionless index (LVOT VTI / AV VTI <0.25 indicates severe AS), which eliminates LVOT diameter squaring errors.",
    "clinicalManagementImplications": "Always cross-check continuity-equation AVA against the dimensionless index (LVOT VTI / AV VTI <0.25 indicates severe AS), which eliminates LVOT diameter squaring errors. (2017 EACVI/ASE Recommendations on Echocardiographic Assessment of Aortic Valve Stenosis).",
    "examinationPearl": "Always cross-check continuity-equation AVA against the dimensionless index (LVOT VTI / AV VTI <0.25 indicates severe AS), which eliminates LVOT diameter squaring errors.",
    "commonExaminationTrap": "0.73 cm2 reflects a linear 10% scaling error rather than squaring the diameter.",
    "guidelineIds": [
      {
        "id": "ase-eacvi-2017-aortic-stenosis"
      },
      {
        "id": "ase-eacvi-2015-chamber-quantification"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0918",
    "batchId": "phase-7a-batch-19",
    "title": "Constrictive pericarditis versus restrictive cardiomyopathy tissue Doppler",
    "category": "Echocardiography principles",
    "subcategory": "Constrictive pericarditis versus restrictive cardiomyopathy tissue Doppler",
    "learningObjective": "Differentiate constrictive pericarditis from restrictive cardiomyopathy using annulus reversus and hepatic vein Doppler.",
    "difficulty": "Advanced",
    "questionType": "Echocardiography interpretation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 58-year-old man with prior mediastinal radiotherapy presents with ascites, elevated JVP, and peripheral oedema.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 58-year-old man with prior mediastinal radiotherapy presents with ascites, elevated JVP, and peripheral oedema. Transthoracic echocardiography demonstrates preserved LVEF (62%), a brisk septal shudder, >30% inspiratory decrease in mitral inflow E velocity, medial (septal) mitral annular tissue Doppler e' velocity of 14 cm/s, lateral mitral annular e' velocity of 9 cm/s, and prominent expiratory diastolic flow reversal in the hepatic veins. Which echocardiographic phenomenon is demonstrated by the septal and lateral e' velocities, and what is the primary diagnosis?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Constrictive pericarditis versus restrictive cardiomyopathy tissue Doppler (2025 ASE Diastolic Function Recommendations; 2025 ESC Myocarditis and Pericardial Diseases Guidelines)",
        "abnormal": true
      }
    ],
    "options": [
      "Annulus reversus (medial e' > lateral e'), strongly supporting constrictive pericarditis",
      "Pseudo-normalisation of diastolic filling, diagnostic of cardiac amyloidosis",
      "Mechanical alternans, confirming severe acute myocarditis",
      "Ventricular interdependence reversal, diagnostic of dilated cardiomyopathy",
      "Systolic anterior motion, confirming hypertrophic obstructive cardiomyopathy"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Normally, lateral mitral annular e' velocity exceeds medial (septal) e' velocity. In constrictive pericarditis, pericardial tethering restricts lateral free-wall expansion while longitudinal septal motion is preserved or exaggerated, resulting in medial e' > lateral e' (\"annulus reversus\") and preserved/elevated medial e' (>=8–9 cm/s). Combined with septal bounce, >=25% respiratory mitral E-wave variation, and expiratory hepatic vein diastolic flow reversal, this establishes constrictive pericarditis rather than restrictive cardiomyopathy (where both medial and lateral e' are severely reduced, typically <6 cm/s).",
    "incorrectOptionExplanations": {
      "1": "Cardiac amyloidosis causes intrinsic myocardial stiffness with severely depressed septal and lateral e' velocities (typically <5–6 cm/s).",
      "2": "Mechanical alternans describes beat-to-beat alternating stroke volume in severe systolic failure, not medial > lateral e'.",
      "3": "Dilated cardiomyopathy does not produce annulus reversus or expiratory hepatic vein diastolic flow reversal.",
      "4": "Systolic anterior motion relates to mitral leaflet displacement into the LVOT, unrelated to annular e' ratios."
    },
    "pathophysiology": "Normally, lateral mitral annular e' velocity exceeds medial (septal) e' velocity. In constrictive pericarditis, pericardial tethering restricts lateral free-wall expansion while longitudinal septal motion is preserved or exaggerated, resulting in medial e' > lateral e' (\"annulus reversus\") and preserved/elevated medial e' (>=8–9 cm/s). Combined with septal bounce, >=25% respiratory mitral E-wave variation, and expiratory hepatic vein diastolic flow reversal, this establishes constrictive pericarditis rather than restrictive cardiomyopathy (where both medial and lateral e' are severely reduced, typically <6 cm/s).",
    "clinicalReasoning": "Differentiate constrictive pericarditis from restrictive cardiomyopathy using annulus reversus and hepatic vein Doppler. In constrictive pericarditis, the septum moves freely while the lateral wall is stuck to the pericardium — causing medial e' > lateral e' (annulus reversus) and paradoxical \"annulus paradoxus\" (inversely correlated E/e' and PCWP).",
    "clinicalManagementImplications": "In constrictive pericarditis, the septum moves freely while the lateral wall is stuck to the pericardium — causing medial e' > lateral e' (annulus reversus) and paradoxical \"annulus paradoxus\" (inversely correlated E/e' and PCWP). (2025 ASE Diastolic Function Recommendations; 2025 ESC Myocarditis and Pericardial Diseases Guidelines).",
    "examinationPearl": "In constrictive pericarditis, the septum moves freely while the lateral wall is stuck to the pericardium — causing medial e' > lateral e' (annulus reversus) and paradoxical \"annulus paradoxus\" (inversely correlated E/e' and PCWP).",
    "commonExaminationTrap": "Cardiac amyloidosis causes intrinsic myocardial stiffness with severely depressed septal and lateral e' velocities (typically <5–6 cm/s).",
    "guidelineIds": [
      {
        "id": "ase-2025-diastolic-function"
      },
      {
        "id": "esc-2025-myo-peri"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0919",
    "batchId": "phase-7a-batch-19",
    "title": "Prosthetic valve patient-prosthesis mismatch versus structural obstruction",
    "category": "Echocardiography principles",
    "subcategory": "Prosthetic valve patient-prosthesis mismatch versus structural obstruction",
    "learningObjective": "Distinguish patient-prosthesis mismatch from acquired prosthetic aortic valve obstruction using baseline comparison, DVI, acceleration time, and indexed EOA.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Echocardiography interpretation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 68-year-old woman (body surface area 1.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 68-year-old woman (body surface area 1.95 m2) who received a 19-mm stented bioprosthetic aortic valve 4 years ago undergoes echocardiography for mild exertional dyspnoea. Peak aortic velocity is 3.4 m/s, mean gradient is 28 mmHg (unchanged from her post-implantation baseline echo 4 years ago), acceleration time is 72 ms, Doppler velocity index (DVI) is 0.34, effective orifice area (EOA) is 1.15 cm2 (matching the manufacturer reference value for a 19-mm prosthesis), and leaflet motion appears normal with rounded contour. Which interpretation best accounts for these prosthetic aortic valve Doppler findings?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Prosthetic valve patient-prosthesis mismatch versus structural obstruction (2024 ASE Guidelines for the Evaluation of Prosthetic Valve Function With Cardiovascular Imaging)",
        "abnormal": true
      }
    ],
    "options": [
      "Severe acute prosthetic valve thrombosis requiring emergent fibrinolysis",
      "Severe structural bioprosthetic valve degeneration requiring urgent redo surgery",
      "Moderate paravalvular regurgitation creating a high-output flow state",
      "Technical aliasing artefact requiring switch to pulsed-wave Doppler across the valve",
      "Severe patient-prosthesis mismatch (indexed EOA 0.59 cm2/m2) without acquired intrinsic prosthetic stenosis"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "Indexed EOA = 1.15 / 1.95 = 0.59 cm2/m2 (<=0.65 cm2/m2 in non-obese patients defines severe patient-prosthesis mismatch [PPM]). Crucially, intrinsic prosthetic stenosis or thrombosis is excluded by normal leaflet mobility, rounded jet contour with short acceleration time (<80–100 ms), preserved DVI (>0.25–0.30), EOA matching the expected normal reference value for a 19-mm prosthesis, and stability compared with the post-implantation baseline study.",
    "incorrectOptionExplanations": {
      "0": "Prosthetic valve thrombosis causes new gradient elevation from baseline, restricted thickened leaflets, prolonged acceleration time (>100 ms), and reduced DVI (<0.25).",
      "1": "Acquired structural degeneration would show declining EOA relative to baseline and abnormal calcified/restricted cusps.",
      "2": "High-flow states from paravalvular leak do not explain a low indexed EOA matching a small 19-mm valve orifice with normal DVI.",
      "3": "Continuous-wave Doppler (not pulsed-wave) is required to measure high transprosthetic velocities without aliasing."
    },
    "pathophysiology": "Indexed EOA = 1.15 / 1.95 = 0.59 cm2/m2 (<=0.65 cm2/m2 in non-obese patients defines severe patient-prosthesis mismatch [PPM]). Crucially, intrinsic prosthetic stenosis or thrombosis is excluded by normal leaflet mobility, rounded jet contour with short acceleration time (<80–100 ms), preserved DVI (>0.25–0.30), EOA matching the expected normal reference value for a 19-mm prosthesis, and stability compared with the post-implantation baseline study.",
    "clinicalReasoning": "Distinguish patient-prosthesis mismatch from acquired prosthetic aortic valve obstruction using baseline comparison, DVI, acceleration time, and indexed EOA. PPM is present from day 1 (baseline gradient already high, EOA matches manufacturer reference, AT <80–100 ms, DVI normal); acquired obstruction shows rising gradients, falling EOA, AT >100 ms, and DVI <0.25.",
    "clinicalManagementImplications": "PPM is present from day 1 (baseline gradient already high, EOA matches manufacturer reference, AT <80–100 ms, DVI normal); acquired obstruction shows rising gradients, falling EOA, AT >100 ms, and DVI <0.25. (2024 ASE Guidelines for the Evaluation of Prosthetic Valve Function With Cardiovascular Imaging).",
    "examinationPearl": "PPM is present from day 1 (baseline gradient already high, EOA matches manufacturer reference, AT <80–100 ms, DVI normal); acquired obstruction shows rising gradients, falling EOA, AT >100 ms, and DVI <0.25.",
    "commonExaminationTrap": "Prosthetic valve thrombosis causes new gradient elevation from baseline, restricted thickened leaflets, prolonged acceleration time (>100 ms), and reduced DVI (<0.25).",
    "guidelineIds": [
      {
        "id": "ase-2024-prosthetic-valves"
      },
      {
        "id": "esc-eacts-2025-vhd"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0920",
    "batchId": "phase-7a-batch-19",
    "title": "Updated Lake Louise Criteria for acute myocarditis on CMR",
    "category": "Advanced cardiac imaging",
    "subcategory": "Updated Lake Louise Criteria for acute myocarditis on CMR",
    "learningObjective": "Apply the 2018 Updated Lake Louise Criteria combining T1-based and T2-based CMR markers for acute myocarditis.",
    "difficulty": "Advanced",
    "questionType": "Cardiac MRI interpretation",
    "guidelineFramework": "International / General",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 27-year-old man presents with pleuritic chest pain 5 days after a viral gastroenteritis, elevated high-sensitivity troponin I (4,200 ng/L), and normal coronary arteries on CT coronary angiography.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 27-year-old man presents with pleuritic chest pain 5 days after a viral gastroenteritis, elevated high-sensitivity troponin I (4,200 ng/L), and normal coronary arteries on CT coronary angiography. Cardiac MRI performed on day 3 demonstrates globally elevated native T1 (1,120 ms at 1.5T), elevated T2 mapping values (64 ms) in the lateral wall, and subepicardial late gadolinium enhancement (LGE) in the basal-to-mid inferolateral wall with preserved LVEF (58%). Which diagnostic requirement of the 2018 Updated Lake Louise Criteria is satisfied by this CMR examination?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Updated Lake Louise Criteria for acute myocarditis on CMR (2018 Updated Lake Louise Criteria for CMR in Nonischemic Myocardial Inflammation)",
        "abnormal": true
      }
    ],
    "options": [
      "Only supportive criteria are met because pericardial effusion is absent",
      "Both main diagnostic criteria are satisfied: at least one T2-based marker of myocardial oedema and at least one T1-based marker of non-ischaemic myocardial injury",
      "Myocarditis is excluded because LVEF is normal (>55%)",
      "Subendocardial ischaemic infarction is confirmed because LGE involves the inferolateral wall",
      "Endomyocardial biopsy is mandatory before diagnosing uncomplicated viral myocarditis"
    ],
    "correctIndex": 1,
    "correctAnswerExplanation": "The 2018 Updated Lake Louise Criteria require BOTH main criteria for high diagnostic specificity in suspected acute myocarditis: (1) myocardial oedema demonstrated by a T2-based marker (elevated regional/global T2 mapping time or high T2-weighted signal intensity), AND (2) non-ischaemic myocardial injury demonstrated by a T1-based marker (elevated native T1, elevated ECV, or non-ischaemic subepicardial/mid-wall LGE). Pericardial effusion and LV systolic dysfunction are supportive criteria only.",
    "incorrectOptionExplanations": {
      "0": "Pericardial effusion is a supportive criterion, not a mandatory requirement.",
      "2": "Preserved LVEF is common in acute uncomplicated myocarditis and never excludes the diagnosis.",
      "3": "Ischaemic infarction starts subendocardially and follows a coronary territory, whereas myocarditis characteristically spares the subendocardium (subepicardial or mid-wall LGE).",
      "4": "Endomyocardial biopsy is reserved for fulminant, refractory, giant-cell, eosinophilic, or haemodynamically unstable presentations, not stable uncomplicated viral myocarditis."
    },
    "pathophysiology": "The 2018 Updated Lake Louise Criteria require BOTH main criteria for high diagnostic specificity in suspected acute myocarditis: (1) myocardial oedema demonstrated by a T2-based marker (elevated regional/global T2 mapping time or high T2-weighted signal intensity), AND (2) non-ischaemic myocardial injury demonstrated by a T1-based marker (elevated native T1, elevated ECV, or non-ischaemic subepicardial/mid-wall LGE). Pericardial effusion and LV systolic dysfunction are supportive criteria only.",
    "clinicalReasoning": "Apply the 2018 Updated Lake Louise Criteria combining T1-based and T2-based CMR markers for acute myocarditis. 2018 Lake Louise = 1 T2 marker (oedema) + 1 T1 marker (native T1, ECV, or non-ischaemic LGE); subepicardial inferolateral LGE is the classic myocarditis distribution.",
    "clinicalManagementImplications": "2018 Lake Louise = 1 T2 marker (oedema) + 1 T1 marker (native T1, ECV, or non-ischaemic LGE); subepicardial inferolateral LGE is the classic myocarditis distribution. (2018 Updated Lake Louise Criteria for CMR in Nonischemic Myocardial Inflammation).",
    "examinationPearl": "2018 Lake Louise = 1 T2 marker (oedema) + 1 T1 marker (native T1, ECV, or non-ischaemic LGE); subepicardial inferolateral LGE is the classic myocarditis distribution.",
    "commonExaminationTrap": "Pericardial effusion is a supportive criterion, not a mandatory requirement.",
    "guidelineIds": [
      {
        "id": "lake-louise-2018-myocarditis-cmr"
      },
      {
        "id": "scmr-eacvi-2017-mapping-consensus"
      },
      {
        "id": "esc-2025-myo-peri"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0921",
    "batchId": "phase-7a-batch-19",
    "title": "CAD-RADS 2.0 modifier P and HRP on coronary CT angiography",
    "category": "Advanced cardiac imaging",
    "subcategory": "CAD-RADS 2.0 modifier P and HRP on coronary CT angiography",
    "learningObjective": "Assign CAD-RADS 2.0 stenosis score, plaque burden category (P), and high-risk plaque (HRP) modifier on CCTA.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Investigation interpretation",
    "guidelineFramework": "ACC/AHA",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 57-year-old man with atypical exertional chest discomfort undergoes coronary CT angiography (CCTA).",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 57-year-old man with atypical exertional chest discomfort undergoes coronary CT angiography (CCTA). Imaging reveals a 60% luminal stenosis in the proximal LAD featuring positive outward vessel remodelling, low-attenuation plaque (<30 HU), and spotty calcification, with a total coronary artery calcium score of 420 Agatston units. All other coronary segments show mild (<30%) plaque. Which CAD-RADS 2.0 classification and clinical interpretation are accurate?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "CAD-RADS 2.0 modifier P and HRP on coronary CT angiography (2022 CAD-RADS 2.0 Expert Consensus Document (SCCT/ACC/AHA))",
        "abnormal": true
      }
    ],
    "options": [
      "CAD-RADS 1/P1 — minimal plaque requiring no preventive pharmacotherapy",
      "CAD-RADS 4B/P4 — left main equivalent requiring emergent bypass surgery",
      "CAD-RADS 2/P2 — mild non-obstructive stenosis with no high-risk plaque features",
      "CAD-RADS 3/P3/HRP — moderate stenosis (50–69%) with extensive plaque burden and high-risk plaque features, warranting intensive preventive therapy and consideration of functional assessment (e.g., CT-FFR or stress imaging)",
      "CAD-RADS 5/S — total coronary occlusion requiring immediate thrombolysis"
    ],
    "correctIndex": 3,
    "correctAnswerExplanation": "Under CAD-RADS 2.0 (2022 SCCT/ACC/AHA), a 50–69% maximal coronary stenosis is scored CAD-RADS 3 (moderate stenosis). A CAC score >300 (420 Agatston units) corresponds to severe/extensive plaque burden (P3: 301–999 Agatston units). The presence of >=2 vulnerable plaque characteristics (positive remodelling, low-attenuation plaque <30 HU, spotty calcification, or napkin-ring sign) adds the HRP (high-risk plaque) modifier. Management entails aggressive preventive therapy (high-intensity statin, antiplatelet therapy as appropriate) and functional evaluation (CT-FFR or stress testing) to guide revascularisation.",
    "incorrectOptionExplanations": {
      "0": "CAD-RADS 1 applies to 1–24% minimal stenosis, not a 60% proximal LAD lesion.",
      "1": "CAD-RADS 4B requires >=50% left main stenosis or >=70% three-vessel obstructive disease.",
      "2": "CAD-RADS 2 corresponds to 25–49% stenosis, and this lesion clearly exhibits three high-risk plaque features.",
      "4": "CAD-RADS 5 denotes 100% total occlusion, and the S modifier denotes prior stents."
    },
    "pathophysiology": "Under CAD-RADS 2.0 (2022 SCCT/ACC/AHA), a 50–69% maximal coronary stenosis is scored CAD-RADS 3 (moderate stenosis). A CAC score >300 (420 Agatston units) corresponds to severe/extensive plaque burden (P3: 301–999 Agatston units). The presence of >=2 vulnerable plaque characteristics (positive remodelling, low-attenuation plaque <30 HU, spotty calcification, or napkin-ring sign) adds the HRP (high-risk plaque) modifier. Management entails aggressive preventive therapy (high-intensity statin, antiplatelet therapy as appropriate) and functional evaluation (CT-FFR or stress testing) to guide revascularisation.",
    "clinicalReasoning": "Assign CAD-RADS 2.0 stenosis score, plaque burden category (P), and high-risk plaque (HRP) modifier on CCTA. CAD-RADS 2.0 HRP requires >=2 of 4 features: positive remodelling, low-attenuation plaque (<30 HU), spotty calcification, or napkin-ring sign — predicting elevated future ACS risk even in moderate stenoses.",
    "clinicalManagementImplications": "CAD-RADS 2.0 HRP requires >=2 of 4 features: positive remodelling, low-attenuation plaque (<30 HU), spotty calcification, or napkin-ring sign — predicting elevated future ACS risk even in moderate stenoses. (2022 CAD-RADS 2.0 Expert Consensus Document (SCCT/ACC/AHA)).",
    "examinationPearl": "CAD-RADS 2.0 HRP requires >=2 of 4 features: positive remodelling, low-attenuation plaque (<30 HU), spotty calcification, or napkin-ring sign — predicting elevated future ACS risk even in moderate stenoses.",
    "commonExaminationTrap": "CAD-RADS 1 applies to 1–24% minimal stenosis, not a 60% proximal LAD lesion.",
    "guidelineIds": [
      {
        "id": "scct-acc-aha-2022-cadrads2"
      },
      {
        "id": "scct-2021-plaque-cac-consensus"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0922",
    "batchId": "phase-7a-batch-19",
    "title": "Intracoronary imaging guidance for left main PCI",
    "category": "Interventional cardiology",
    "subcategory": "Intracoronary imaging guidance for left main PCI",
    "learningObjective": "Apply Class I intracoronary imaging guidance and provisional POT strategy in distal left main bifurcation PCI.",
    "difficulty": "Specialist / Board Examination",
    "questionType": "Most appropriate definitive treatment",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 105,
    "patientDemographics": "A 67-year-old man with stable angina and an isolated distal left main coronary artery bifurcation stenosis (Medina 1,1,0; SYNTAX score 20) is selected by the Heart Team for percutaneous coronary intervention.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 67-year-old man with stable angina and an isolated distal left main coronary artery bifurcation stenosis (Medina 1,1,0; SYNTAX score 20) is selected by the Heart Team for percutaneous coronary intervention. Pre-intervention intravascular ultrasound (IVUS) confirms distal left main reference vessel diameter of 4.6 mm and proximal LAD reference diameter of 3.6 mm with heavy concentric superficial calcium. Which procedural strategy best reflects the 2024 ESC CCS guidelines and 18th European Bifurcation Club (EBC) consensus for optimising left main PCI outcomes?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Intracoronary imaging guidance for left main PCI (2024 ESC CCS Guidelines; 18th European Bifurcation Club Consensus (2024))",
        "abnormal": true
      }
    ],
    "options": [
      "Perform angiography-guided direct stenting without pre-dilatation to minimise contrast volume",
      "Use a mandatory two-stent culotte strategy for all Medina 1,1,0 lesions regardless of side-branch disease",
      "Under-expand the left main stent intentionally to 3.5 mm to avoid proximal edge dissection",
      "Avoid proximal optimisation technique (POT) because it distorts the carina",
      "Use intracoronary imaging (IVUS/OCT) guidance (Class I), perform adequate calcium modification, deploy a provisional single-stent strategy across the LAD with proximal optimisation technique (POT), and verify minimal stent area targets"
    ],
    "correctIndex": 4,
    "correctAnswerExplanation": "The 2024 ESC CCS guidelines upgraded intracoronary imaging (IVUS or OCT) guidance to Class I, Level A for anatomically complex PCI, specifically including left main stem, true bifurcations, and long lesions. For Medina 1,1,0 left main bifurcation disease (minimal/no ostial circumflex disease), the 18th EBC consensus strongly endorses a stepwise provisional single-stent strategy with lesion preparation (calcium modification), proximal optimisation technique (POT) matched to the 4.6 mm left main reference, and IVUS verification of adequate minimal stent area (e.g., >8–8.5 mm2 in distal LM) to prevent stent thrombosis and restenosis.",
    "incorrectOptionExplanations": {
      "0": "Angiography-only guidance without lesion preparation in heavily calcified left main disease risks severe stent under-expansion and catastrophic thrombosis.",
      "1": "A Medina 1,1,0 bifurcation has no significant side-branch ostial disease; routine two-stent techniques increase complexity and target lesion failure without benefit.",
      "2": "Chronic stent under-expansion in the left main stem is the strongest predictor of stent thrombosis and restenosis.",
      "3": "POT is essential in left main bifurcation PCI to appose struts to the larger mother vessel and facilitate side-branch recrossing if needed."
    },
    "pathophysiology": "The 2024 ESC CCS guidelines upgraded intracoronary imaging (IVUS or OCT) guidance to Class I, Level A for anatomically complex PCI, specifically including left main stem, true bifurcations, and long lesions. For Medina 1,1,0 left main bifurcation disease (minimal/no ostial circumflex disease), the 18th EBC consensus strongly endorses a stepwise provisional single-stent strategy with lesion preparation (calcium modification), proximal optimisation technique (POT) matched to the 4.6 mm left main reference, and IVUS verification of adequate minimal stent area (e.g., >8–8.5 mm2 in distal LM) to prevent stent thrombosis and restenosis.",
    "clinicalReasoning": "Apply Class I intracoronary imaging guidance and provisional POT strategy in distal left main bifurcation PCI. In complex PCI (left main, true bifurcations, long lesions), IVUS/OCT guidance is now Class I — and in Medina 1,1,0 left main disease, provisional stenting with POT is the default strategy.",
    "clinicalManagementImplications": "In complex PCI (left main, true bifurcations, long lesions), IVUS/OCT guidance is now Class I — and in Medina 1,1,0 left main disease, provisional stenting with POT is the default strategy. (2024 ESC CCS Guidelines; 18th European Bifurcation Club Consensus (2024)).",
    "examinationPearl": "In complex PCI (left main, true bifurcations, long lesions), IVUS/OCT guidance is now Class I — and in Medina 1,1,0 left main disease, provisional stenting with POT is the default strategy.",
    "commonExaminationTrap": "Angiography-only guidance without lesion preparation in heavily calcified left main disease risks severe stent under-expansion and catastrophic thrombosis.",
    "guidelineIds": [
      {
        "id": "esc-2024-ccs"
      },
      {
        "id": "ebc-2024-bifurcation-18th"
      },
      {
        "id": "eapci-2018-intracoronary-imaging-p1"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0923",
    "batchId": "phase-7a-batch-19",
    "title": "No-reflow phenomenon during primary PCI",
    "category": "Interventional cardiology",
    "subcategory": "No-reflow phenomenon during primary PCI",
    "learningObjective": "Recognise and treat microvascular no-reflow during primary PCI using distal intracoronary vasodilators.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate immediate management",
    "guidelineFramework": "ESC",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 64-year-old man with a late-presenting anterior STEMI (6 hours from symptom onset) undergoes primary PCI of a thrombus-laden proximal LAD occlusion.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 64-year-old man with a late-presenting anterior STEMI (6 hours from symptom onset) undergoes primary PCI of a thrombus-laden proximal LAD occlusion. Immediately after balloon dilatation and stent deployment, epicardial stenosis is completely resolved without dissection, yet coronary flow abruptly drops to TIMI 1 with impaired myocardial blush, worsening chest pain, and persistent ST elevation. Which pharmacological and procedural approach is most appropriate to treat coronary no-reflow?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "No-reflow phenomenon during primary PCI (2023 ESC ACS Guidelines; 2021 ACC/AHA/SCAI Coronary Artery Revascularization Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Administer distal intracoronary vasodilators (e.g., adenosine, nitroprusside, or verapamil/nicardipine) via a microcatheter and consider bailout GP IIb/IIIa inhibition for heavy thrombus",
      "Perform repeated high-pressure post-dilatation at 24 atm across the stent to force blood distally",
      "Administer intravenous phenylephrine bolus into the coronary artery to raise perfusion pressure",
      "Immediately deploy a second overlapping stent across the same segment",
      "Stop heparin and administer protamine sulfate to stabilise distal microthrombi"
    ],
    "correctIndex": 0,
    "correctAnswerExplanation": "Coronary no-reflow during primary PCI reflects microvascular obstruction driven by distal atherothrombotic embolisation, microvascular spasm, endothelial swelling, and reperfusion injury despite a patent epicardial artery. After excluding epicardial dissection or thrombus, first-line treatment consists of selective distal intracoronary administration (via a microcatheter or aspiration catheter) of microvascular vasodilators (adenosine, sodium nitroprusside, verapamil, nicardipine, or intracoronary epinephrine in refractory hypotensive cases) plus bailout GP IIb/IIIa inhibitor if substantial thrombus burden persists.",
    "incorrectOptionExplanations": {
      "1": "Repeated high-pressure balloon inflation worsens distal atherothrombotic embolisation and exacerbates no-reflow.",
      "2": "Phenylephrine is a potent alpha-adrenergic vasoconstrictor and would severely worsen microvascular spasm.",
      "3": "Deploying an extra stent when no epicardial dissection exists adds thrombogenic metal without treating microvascular obstruction.",
      "4": "Reversing anticoagulation with protamine risks catastrophic acute stent thrombosis."
    },
    "pathophysiology": "Coronary no-reflow during primary PCI reflects microvascular obstruction driven by distal atherothrombotic embolisation, microvascular spasm, endothelial swelling, and reperfusion injury despite a patent epicardial artery. After excluding epicardial dissection or thrombus, first-line treatment consists of selective distal intracoronary administration (via a microcatheter or aspiration catheter) of microvascular vasodilators (adenosine, sodium nitroprusside, verapamil, nicardipine, or intracoronary epinephrine in refractory hypotensive cases) plus bailout GP IIb/IIIa inhibitor if substantial thrombus burden persists.",
    "clinicalReasoning": "Recognise and treat microvascular no-reflow during primary PCI using distal intracoronary vasodilators. In no-reflow, injecting vasodilators through the guide catheter often refluxes into the aorta — deliver adenosine, nitroprusside, or nicardipine distally through a microcatheter.",
    "clinicalManagementImplications": "In no-reflow, injecting vasodilators through the guide catheter often refluxes into the aorta — deliver adenosine, nitroprusside, or nicardipine distally through a microcatheter. (2023 ESC ACS Guidelines; 2021 ACC/AHA/SCAI Coronary Artery Revascularization Guideline).",
    "examinationPearl": "In no-reflow, injecting vasodilators through the guide catheter often refluxes into the aorta — deliver adenosine, nitroprusside, or nicardipine distally through a microcatheter.",
    "commonExaminationTrap": "Repeated high-pressure balloon inflation worsens distal atherothrombotic embolisation and exacerbates no-reflow.",
    "guidelineIds": [
      {
        "id": "esc-2023-acs"
      },
      {
        "id": "acc-aha-scai-2021-revasc"
      }
    ]
  }),
  buildGeneralCardiologyQuestion({
    "id": "GC-0924",
    "batchId": "phase-7a-batch-19",
    "title": "Radial artery occlusion prevention after transradial catheterisation",
    "category": "Interventional cardiology",
    "subcategory": "Radial artery occlusion prevention after transradial catheterisation",
    "learningObjective": "Apply patent haemostasis and anticoagulation principles to prevent radial artery occlusion after transradial catheterisation.",
    "difficulty": "Advanced",
    "questionType": "Most appropriate immediate management",
    "guidelineFramework": "ACC/AHA",
    "estimatedTimeSec": 90,
    "patientDemographics": "A 60-year-old man completes an uncomplicated diagnostic coronary angiogram via a 6-French right radial artery sheath.",
    "medicalHistory": "Structured postgraduate clinical cardiology scenario; see vignette for full presentation.",
    "clinicalExamination": "Key bedside and haemodynamic examination parameters detailed in clinical vignette.",
    "clinicalVignette": "A 60-year-old man completes an uncomplicated diagnostic coronary angiogram via a 6-French right radial artery sheath. He received 5,000 units of intravenous unfractionated heparin and intra-arterial nitroglycerin during the procedure. The operator prepares to remove the sheath and achieve radial haemostasis. Which post-procedural haemostasis technique most effectively minimises the risk of radial artery occlusion (RAO)?",
    "investigations": [
      {
        "label": "Primary Clinical Modality",
        "value": "Radial artery occlusion prevention after transradial catheterisation (2021 ACC/AHA/SCAI Coronary Artery Revascularization Guideline)",
        "abnormal": true
      }
    ],
    "options": [
      "Apply maximal occlusive compression with a rigid pressure bandage for 8 hours without checking pulse oximetry",
      "Neutralise all heparin with protamine sulfate before removing the sheath",
      "Achieve patent haemostasis by titrating compression band pressure to the lowest level that stops bleeding while confirming preserved antegrade radial flow using the reverse Barbeau test",
      "Routinely suture the radial arteriotomy closed with a surgical vascular closure plug",
      "Administer systemic streptokinase during sheath removal"
    ],
    "correctIndex": 2,
    "correctAnswerExplanation": "Radial artery occlusion (RAO) is the most common complication of transradial access and precludes future radial access or radial conduit use for CABG. The cornerstone of RAO prevention is adequate anticoagulation (typically >=5,000 U UFH), slender/minimal sheath sizing, short compression duration, and strictly applied \"patent haemostasis\": inflating the radial compression band just enough to prevent bleeding while confirming maintained radial perfusion during transient ulnar artery compression (reverse Barbeau test).",
    "incorrectOptionExplanations": {
      "0": "Prolonged occlusive compression induces thrombus formation and dramatically increases RAO rates.",
      "1": "Reversing heparin prior to radial sheath removal promotes radial artery thrombosis.",
      "3": "Vascular closure plugs are designed for femoral arteriotomies and are not used in the radial artery.",
      "4": "Systemic fibrinolysis carries severe bleeding risk and has no role in radial access management."
    },
    "pathophysiology": "Radial artery occlusion (RAO) is the most common complication of transradial access and precludes future radial access or radial conduit use for CABG. The cornerstone of RAO prevention is adequate anticoagulation (typically >=5,000 U UFH), slender/minimal sheath sizing, short compression duration, and strictly applied \"patent haemostasis\": inflating the radial compression band just enough to prevent bleeding while confirming maintained radial perfusion during transient ulnar artery compression (reverse Barbeau test).",
    "clinicalReasoning": "Apply patent haemostasis and anticoagulation principles to prevent radial artery occlusion after transradial catheterisation. The three pillars of RAO prevention are adequate heparin (>=5,000 U), patent haemostasis confirmed by the reverse Barbeau test, and early compression release.",
    "clinicalManagementImplications": "The three pillars of RAO prevention are adequate heparin (>=5,000 U), patent haemostasis confirmed by the reverse Barbeau test, and early compression release. (2021 ACC/AHA/SCAI Coronary Artery Revascularization Guideline).",
    "examinationPearl": "The three pillars of RAO prevention are adequate heparin (>=5,000 U), patent haemostasis confirmed by the reverse Barbeau test, and early compression release.",
    "commonExaminationTrap": "Prolonged occlusive compression induces thrombus formation and dramatically increases RAO rates.",
    "guidelineIds": [
      {
        "id": "acc-aha-scai-2021-revasc"
      },
      {
        "id": "esc-2023-acs"
      }
    ]
  }),
];
