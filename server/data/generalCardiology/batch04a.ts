/**
 * Phase 7A General Cardiology Question Bank — Batch 4A (GC-0151 to GC-0163)
 * Categories: Acute Coronary Syndromes (3), Chronic Coronary Syndromes (3),
 * Heart Failure (4), Cardiomyopathies (3).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_04A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0151',
    batchId: 'phase-7a-batch-04',
    title: 'De Winter T-wave ECG pattern indicating acute proximal LAD occlusion',
    category: 'Acute coronary syndromes',
    subcategory: 'STEMI-equivalent ECG patterns — immediate reperfusion triage',
    learningObjective: 'Recognise the de Winter ECG pattern as a proximal LAD occlusion STEMI-equivalent requiring immediate emergency primary PCI rather than delayed NSTEMI management.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '54-year-old man presenting to the emergency department with 50 minutes of crushing central chest pain and diaphoresis.',
    medicalHistory: 'Active smoker, untreated dyslipidaemia; no prior history of ischaemic heart disease.',
    clinicalExamination: 'Diaphoretic and anxious, BP 138/84 mmHg, HR 88 bpm regular, normal heart sounds, clear lung fields.',
    clinicalVignette:
      'A 54-year-old man arrives 50 minutes after onset of severe crushing substernal chest pain radiating to his left jaw. His initial 12-lead ECG shows sinus rhythm at 88 bpm with 2.5 mm upsloping ST-segment depression at the J-point in leads V2–V5 continuing directly into tall, prominent, symmetrical hyperacute T waves, accompanied by 1.0 mm ST-segment elevation in lead aVR and loss of precordial R-wave progression. There is no classic ST-segment elevation in the precordial leads. Point-of-care troponin is not yet resulted. What is the most appropriate immediate management under the 2023 ESC and 2025 ACC/AHA ACS Guidelines?',
    investigations: [
      { label: '12-lead ECG (arrival)', value: '2.5 mm upsloping J-point ST depression in V2–V5 transitioning into tall symmetrical peaked T waves; 1.0 mm STE in aVR', abnormal: true },
      { label: 'Clinical status', value: 'Ongoing severe ischaemic chest pain, haemodynamically stable (BP 138/84 mmHg)', abnormal: true },
    ],
    options: [
      'Recognise the de Winter pattern as an acute proximal LAD occlusion STEMI-equivalent and activate the catheterisation laboratory immediately for emergency primary PCI alongside aspirin and parenteral anticoagulation',
      'Classify as low-risk NSTEMI because precordial ST elevation is absent, admit to a telemetry ward, and schedule routine angiography within 72 hours',
      'Treat for acute hyperkalaemia with intravenous calcium gluconate and insulin-dextrose before considering coronary angiography',
      'Withhold antiplatelet therapy and perform an urgent outpatient exercise treadmill stress test once chest pain subsides',
      'Diagnose benign early repolarisation variant and discharge home if the initial high-sensitivity troponin is normal',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The de Winter ECG pattern (seen in ~2% of acute anterior infarctions) consists of 1–3 mm UPSLOPING ST-segment depression at the J-point in leads V1–V6 leading directly into tall, prominent, symmetrical peaked T waves, frequently accompanied by 0.5–1.0 mm ST elevation in lead aVR and poor precordial R-wave progression. It carries a >95% positive predictive value for acute total or subtotal occlusion of the proximal left anterior descending (LAD) coronary artery. Both the 2023 ESC ACS Guidelines and 2025 ACC/AHA ACS Guidelines explicitly designate the de Winter pattern as a high-risk STEMI-equivalent / acute coronary occlusion pattern requiring IMMEDIATE primary PCI pathway activation without waiting for troponin results.',
    incorrectOptionExplanations: {
      '1': 'Treating a de Winter pattern as routine NSTEMI with delayed 24–72 hour angiography results in catastrophic anterior myocardial necrosis and heart failure.',
      '2': 'Hyperkalaemia produces narrow-based tented T waves without ischaemic upsloping precordial J-point ST depression or severe crushing angina with aVR elevation.',
      '3': 'Exercise stress testing is strictly contraindicated in ongoing acute coronary occlusion and can provoke fatal ventricular fibrillation.',
      '4': 'Early repolarisation shows concave J-point elevation/notching in asymptomatic individuals, not upsloping precordial ST depression with ongoing crushing angina.',
    },
    pathophysiology:
      'Subendocardial ischaemia with delayed endocardial-to-epicardial activation and altered sarcolemmal ATP-sensitive potassium (K-ATP) channel kinetics prevents classic epicardial ST elevation despite transmural proximal LAD occlusion.',
    clinicalReasoning:
      'Commit key STEMI-equivalents to memory for instant cath-lab activation: (1) de Winter pattern (upsloping V1–V6 STD + tall symmetric T waves + aVR STE = proximal LAD occlusion); (2) Isolated posterior MI (horizontal V1–V3 STD + tall R -> check V7–V9); (3) Sgarbossa/Smith-modified criteria in LBBB/RV pacing; (4) Refractory ischaemia or haemodynamic/electrical instability.',
    clinicalManagementImplications:
      'Activate the primary PCI team immediately upon ECG acquisition, administer aspirin plus parenteral UFH (or enoxaparin), and avoid wasting door-to-balloon time awaiting serial biomarkers.',
    examinationPearl:
      'De Winter ECG (upsloping J-point STD in V1–V6 + tall symmetric peaked T waves + mild aVR STE) = acute proximal LAD occlusion STEMI-equivalent -> IMMEDIATE primary PCI!',
    commonExaminationTrap:
      'Misreading precordial ST depression as routine NSTEMI and delaying angiography for 24–72 hours while massive anterior infarction evolves.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0152',
    batchId: 'phase-7a-batch-04',
    title: 'Diagnosis and anticoagulation management of acute post-STEMI left ventricular apical thrombus',
    category: 'Acute coronary syndromes',
    subcategory: 'Post-MI mechanical and thromboembolic complications — LV mural thrombus',
    learningObjective: 'Diagnose post-anterior STEMI left ventricular mural thrombus with contrast echocardiography or CMR and manage anticoagulation duration with mandatory repeat imaging confirmation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '62-year-old man undergoing pre-discharge echocardiography 4 days after late-presenting anterior STEMI.',
    medicalHistory: 'Presented 11 hours after symptom onset with proximal LAD occlusion; treated with primary PCI (DES) and started on aspirin, ticagrelor, atorvastatin 80 mg, ramipril, bisoprolol, and dapagliflozin.',
    clinicalExamination: 'BP 116/72 mmHg, HR 68 bpm regular, clear lungs, no neurological deficit.',
    clinicalVignette:
      'A 62-year-old man underwent primary PCI with a drug-eluting stent for a late-presenting anterior STEMI 4 days ago. Pre-discharge transthoracic echocardiography shows LVEF 36%, apical akinesis, and an indistinct apical echogenic density; administration of intravenous ultrasound-enhancing contrast reveals a well-demarcated 16 x 11 mm mobile filling defect adhered to the akinetic LV apex (confirmed as LV mural thrombus). He has no history of atrial fibrillation and low bleeding risk (no prior GI/intracranial bleed). What is the most appropriate antithrombotic strategy and follow-up plan under the 2023 ESC and 2025 ACC/AHA ACS Guidelines?',
    investigations: [
      { label: 'Contrast-enhanced TTE (day 4)', value: 'LVEF 36%, apical akinesis, 16 x 11 mm mobile LV apical mural thrombus', abnormal: true },
      { label: 'Current baseline medications', value: 'Aspirin 75 mg + ticagrelor 90 mg BID + GDMT; normal renal function (eGFR 82)', abnormal: false },
    ],
    options: [
      'Continue aspirin plus ticagrelor dual antiplatelet therapy alone without oral anticoagulation because DAPT prevents LV mural thrombus embolisation',
      'Initiate therapeutic oral anticoagulation (VKA targeting INR 2.0–3.0 or a DOAC per contemporary consensus/2023 ESC ACS Class IIa) for 3–6 months, simplify antiplatelet therapy by switching ticagrelor to clopidogrel with only brief initial aspirin (<=1–4 weeks) to minimise bleeding, and perform repeat contrast echo or cardiac MRI at 3–6 months before deciding whether to discontinue anticoagulation',
      'Administer systemic intravenous tenecteplase to lyse the apical thrombus immediately',
      'Refer immediately for emergency surgical left ventricular thrombectomy and apical aneurysmectomy',
      'Discontinue all antiplatelet agents permanently on day 4 after LAD stenting and treat with warfarin monotherapy alone',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Anterior STEMI with apical akinesis/dyskinesis and reduced LVEF satisfies Virchow triad (stasis, endothelial injury, hypercoagulability) and carries a ~5–15% risk of LV mural thrombus, which confers substantial cardioembolic stroke risk. Under the 2023 ESC ACS Guidelines (Class IIa, Level C) and 2025 ACC/AHA ACS Guidelines (Class I/IIa), confirmed LV thrombus requires therapeutic oral anticoagulation for 3–6 months (historically VKA INR 2.0–3.0, with DOACs now widely recognised as reasonable alternatives in contemporary AHA/ESC guidance), guided by repeat contrast echocardiography or cardiac MRI at 3–6 months to verify complete thrombus resolution before stopping OAC. Crucially, because the patient has a fresh LAD drug-eluting stent, combining OAC with potent ticagrelor risks major haemorrhage: switch ticagrelor to clopidogrel, limit triple therapy (OAC + aspirin + clopidogrel) to a brief 1–4 week window, then continue OAC + clopidogrel until OAC is safely stopped after confirmed thrombus resolution.',
    incorrectOptionExplanations: {
      '0': 'Antiplatelet therapy alone (even potent DAPT) does NOT resolve fibrin-rich ventricular mural thrombus or adequately protect against devastating cardioembolic stroke.',
      '2': 'Systemic thrombolysis risks fragmenting a mobile apical thrombus into catastrophic cerebral/systemic emboli as well as major intracranial/access haemorrhage.',
      '3': 'Surgical thrombectomy carries high perioperative mortality in acute STEMI and is reserved only for rare refractory embolisation or when concurrent cardiac surgery is already required.',
      '4': 'Stopping all P2Y12 inhibition 4 days after proximal LAD DES implantation risks fatal acute stent thrombosis; clopidogrel MUST be maintained alongside OAC.',
    },
    pathophysiology:
      'Apical wall akinesis creates stagnant blood flow over necrotic subendocardium exposing tissue factor, triggering fibrin-rich mural thrombus formation that requires thrombin/Factor Xa anticoagulation rather than platelet blockade alone.',
    clinicalReasoning:
      'Combine two rules cleanly for post-STEMI LV thrombus: (1) Confirm uncertain apical TTE findings with IV ultrasound contrast or CMR (gold standard); (2) Treat with OAC (VKA or DOAC) for 3–6 months + switch potent P2Y12 to clopidogrel + keep triple therapy brief (1–4 weeks) -> repeat imaging at 3–6 months before stopping OAC!',
    clinicalManagementImplications:
      'Add a proton pump inhibitor (PPI) for gastroprotection during combined OAC + antiplatelet therapy and ensure repeat contrast TTE/CMR is booked at 3 months rather than stopping OAC empirically.',
    examinationPearl:
      'Post-anterior STEMI LV thrombus: Confirm with contrast TTE/CMR -> OAC (VKA or DOAC) x3–6 months + switch ticagrelor/prasugrel to CLOPIDOGREL (brief aspirin 1–4 wks) -> repeat imaging BEFORE stopping OAC!',
    commonExaminationTrap:
      'Continuing full-dose ticagrelor plus aspirin plus OAC (high bleeding hazard) or stopping all antiplatelet agents 4 days after LAD stenting.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['echo', 'cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0153',
    batchId: 'phase-7a-batch-04',
    title: 'Abbreviated DAPT and P2Y12 inhibitor monotherapy in high-bleeding-risk PCI patients',
    category: 'Acute coronary syndromes',
    subcategory: 'Antiplatelet de-escalation — ARC-HBR, MASTER DAPT, and TWILIGHT',
    learningObjective: 'Identify ARC-HBR criteria and apply abbreviated DAPT followed by P2Y12 inhibitor monotherapy (MASTER DAPT / TWILIGHT) to reduce major bleeding without increasing ischaemic events.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '79-year-old woman reviewed 3 months after NSTEMI treated with an uncomplicated single mid-RCA drug-eluting stent.',
    medicalHistory: 'CKD stage 3b (eGFR 38 mL/min/1.73 m^2), iron-deficiency anaemia (haemoglobin 102 g/L), and a prior upper GI bleed 18 months ago requiring endoscopic clipping. Currently on aspirin 75 mg, ticagrelor 90 mg twice daily, and omeprazole 20 mg daily without recurrent ischaemia.',
    clinicalExamination: 'BP 126/74 mmHg, HR 66 bpm, mild conjunctival pallor, otherwise unremarkable.',
    clinicalVignette:
      'A 79-year-old woman returns to clinic 3 months after uncomplicated mid-RCA DES implantation for NSTEMI. She has CKD stage 3b (eGFR 38 mL/min), haemoglobin 102 g/L, and a history of upper GI bleeding 18 months ago (multiple ARC-HBR criteria), and has remained completely free of ischaemic or bleeding events over the first 3 months on aspirin plus ticagrelor. Based on the ARC-HBR consensus, TWILIGHT, MASTER DAPT, and the 2023 ESC ACS Guidelines, what is the most appropriate antiplatelet regimen adjustment at 3 months?',
    investigations: [
      { label: 'ARC-HBR risk factors', value: 'Age >=75 (minor), eGFR 38 mL/min (minor), Hb 102 g/L (major: <110 g/L), prior GI bleed >12 mo (minor) -> High Bleeding Risk', abnormal: true },
      { label: 'Coronary anatomy', value: 'Single uncomplicated non-bifurcation mid-RCA third-generation DES; event-free at 3 months', abnormal: false },
    ],
    options: [
      'Extend aspirin plus ticagrelor 90 mg twice daily unconditionally for 36 months to prevent late stent thrombosis',
      'Discontinue both aspirin and ticagrelor completely at 3 months to eliminate bleeding risk',
      'De-escalate to single antiplatelet therapy by discontinuing aspirin at 3 months and continuing ticagrelor (or clopidogrel) monotherapy (supported by TWILIGHT, MASTER DAPT, and 2023 ESC ACS Class IIa/IIb HBR pathways), preserving ischaemic protection while substantially lowering clinically relevant bleeding',
      'Switch from ticagrelor to full-dose prasugrel 10 mg daily plus aspirin 300 mg daily to reduce GI irritation',
      'Add low-dose rivaroxaban 2.5 mg twice daily on top of aspirin and ticagrelor to lower stent thrombosis risk',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under the ARC-HBR definition, High Bleeding Risk is defined by >=1 MAJOR criterion (e.g., Hb <110 g/L, severe CKD eGFR <30, spontaneous bleed <6 mo, OAC need) OR >=2 MINOR criteria (age >=75, moderate CKD eGFR 30–59, Hb 110–129, prior bleed 6–12 mo) — this patient clearly qualifies as ARC-HBR. Multiple landmark RCTs demonstrate that early aspirin withdrawal after an event-free initial DAPT window markedly cuts bleeding WITHOUT increasing MACE or stent thrombosis: (1) TWILIGHT (high-risk PCI patients event-free at 3 months) showed stopping aspirin and continuing ticagrelor monotherapy cut BARC 2/3/5 bleeding by 44% (4.0% vs 7.1%, HR 0.56) with non-inferior death/MI/stroke; (2) MASTER DAPT (strictly ARC-HBR patients with biodegradable-polymer sirolimus DES) showed 1-month DAPT followed by SAPT (predominantly P2Y12 monotherapy) was non-inferior for net adverse clinical events and MACE while cutting major/clinically relevant non-major bleeding by 32% (6.5% vs 9.4%). Both 2023 ESC ACS and 2025 ACC/AHA ACS guidelines endorse short DAPT (1–3 months) followed by P2Y12 inhibitor monotherapy (Class IIa/I) in HBR or event-free patients.',
    incorrectOptionExplanations: {
      '0': 'Prolonged 36-month potent DAPT is reserved for high-ischaemic/LOW-bleeding-risk patients and causes severe preventable haemorrhage in an ARC-HBR patient with Hb 102 g/L.',
      '1': 'Stopping ALL antiplatelet therapy 3 months after ACS and DES placement carries unacceptable risk of catastrophic stent thrombosis and recurrent MI.',
      '3': 'Prasugrel 10 mg is contraindicated/avoided in patients aged >=75 years (excess bleeding) and high-dose aspirin 300 mg increases GI bleeding without added efficacy.',
      '4': 'Adding rivaroxaban to dual antiplatelet therapy ("triple antithrombotic therapy") markedly increases major bleeding in an ARC-HBR patient.',
    },
    pathophysiology:
      'Modern thin-strut biocompatible drug-eluting stents endothelialise rapidly within 1–3 months; thereafter, P2Y12 blockade alone provides potent platelet inhibition while removing aspirin spares gastric mucosal COX-1 prostaglandin synthesis and reduces GI haemorrhage.',
    clinicalReasoning:
      'Recognise ARC-HBR (>=1 Major like Hb <110, eGFR <30, OAC, recent bleed; or >=2 Minor like age >=75, eGFR 30–59) -> after 1–3 event-free months of DAPT, DROP ASPIRIN and continue P2Y12 monotherapy (TWILIGHT = 3 mo -> ticagrelor mono; MASTER DAPT = 1 mo -> SAPT in HBR)!',
    clinicalManagementImplications:
      'Maintain PPI gastroprotection, investigate/correct iron-deficiency anaemia, and document the ischaemic vs bleeding balance clearly for primary care.',
    examinationPearl:
      'ARC-HBR (>=1 Major [Hb <110, eGFR <30, OAC] or >=2 Minor [age >=75, eGFR 30–59]): Drop ASPIRIN after 1–3 event-free months and continue P2Y12 monotherapy (TWILIGHT & MASTER DAPT cut bleeding 32–44% without excess MACE)!',
    commonExaminationTrap:
      'Keeping an elderly anaemic ARC-HBR patient on 12–36 months of full potent DAPT, or dropping the P2Y12 inhibitor instead of aspirin after 3 months in a TWILIGHT-eligible ACS patient.',
    guidelineIds: [
      { id: 'arc-hbr-2019-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-twilight', 'trial-master-dapt'],
    relatedModuleLinks: ['angiography', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0154',
    batchId: 'phase-7a-batch-04',
    title: 'Low-dose colchicine for anti-inflammatory secondary prevention in chronic coronary syndrome',
    category: 'Chronic coronary syndromes',
    subcategory: 'Secondary prevention — residual inflammatory risk targeting',
    learningObjective: 'Select low-dose colchicine (0.5 mg once daily) as Class IIa anti-inflammatory secondary prevention in established atherosclerotic CCS per LoDoCo2 and COLCOT, while recognising severe renal and CYP3A4/P-gp contraindications.',
    difficulty: 'Foundation',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old man attending stable coronary artery disease clinic 18 months after two-vessel PCI.',
    medicalHistory: 'Multivessel CAD, hypertension, ex-smoker. Taking aspirin 75 mg, rosuvastatin 40 mg, ezetimibe 10 mg, perindopril 8 mg, and bisoprolol 5 mg. Normal renal function (eGFR 78 mL/min/1.73 m^2) and no interacting macrolide or azole drugs.',
    clinicalExamination: 'BP 122/74 mmHg, HR 62 bpm, normal cardiopulmonary examination.',
    clinicalVignette:
      'A 64-year-old man with established multivessel atherosclerotic coronary artery disease (PCI 18 months ago) attends routine secondary prevention follow-up. Despite achieving LDL-C 1.2 mmol/L, BP 122/74 mmHg, and smoking cessation, he asks whether any oral anti-inflammatory therapy is recommended in the 2024 ESC Chronic Coronary Syndromes Guidelines to further reduce myocardial infarction, stroke, and ischaemia-driven revascularisation. His eGFR is 78 mL/min/1.73 m^2 and he takes no strong CYP3A4 or P-glycoprotein inhibitors. Which therapy is supported by LoDoCo2 and COLCOT?',
    investigations: [
      { label: 'Secondary prevention control', value: 'LDL-C 1.2 mmol/L, BP 122/74 mmHg, HbA1c 39 mmol/mol, eGFR 78 mL/min/1.73 m^2', abnormal: false },
      { label: 'Inflammatory biomarker', value: 'hs-CRP 3.4 mg/L (persistent residual inflammatory risk)', abnormal: true },
    ],
    options: [
      'Low-dose oral methotrexate 15 mg weekly because CIRT proved a 30% reduction in cardiovascular death and MI',
      'Oral celecoxib 200 mg twice daily to suppress coronary plaque COX-2 inflammation',
      'Long-term oral prednisolone 10 mg daily to normalise hs-CRP below 1.0 mg/L',
      'Low-dose oral colchicine 0.5 mg once daily (Class IIa, Level A in 2024 ESC CCS Guidelines, supported by LoDoCo2 showing a 31% MACE reduction and COLCOT showing a 23% reduction post-MI)',
      'Oral hydroxychloroquine 400 mg daily because it is Class I recommended for all atherosclerotic CCS',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Two landmark double-blind RCTs established low-dose colchicine (0.5 mg once daily) for residual inflammatory cardiovascular risk: (1) LoDoCo2 (n = 5,522 chronic coronary disease) showed a 31% relative reduction in CV death, spontaneous MI, ischaemic stroke, or ischaemia-driven revascularisation (HR 0.69, p < 0.001); (2) COLCOT (n = 4,745 within 30 days of MI) showed a 23% relative reduction in MACE (HR 0.77, p = 0.02). Consequently, the 2024 ESC Chronic Coronary Syndromes Guidelines upgraded low-dose colchicine 0.5 mg daily to Class IIa, Level A in patients with atherosclerotic CAD (and Class IIb in 2023 AHA/ACC CCD). Key safety precautions: avoid in severe renal impairment (eGFR <30 mL/min) or severe hepatic disease, and avoid co-administration with strong CYP3A4/P-gp inhibitors (clarithromycin, ketoconazole, cyclosporine) due to myopathy/cytopenia toxicity.',
    incorrectOptionExplanations: {
      '0': 'CIRT (Cardiovascular Inflammation Reduction Trial) showed low-dose methotrexate did NOT lower IL-1beta, IL-6, CRP, or cardiovascular events (HR 1.01) while increasing liver toxicity and skin cancers.',
      '1': 'NSAIDs and COX-2 inhibitors increase arterial thrombosis, myocardial infarction, hypertension, and heart failure and are contraindicated for CV prevention.',
      '2': 'Chronic systemic corticosteroids worsen hypertension, dyslipidaemia, insulin resistance, and cardiovascular mortality.',
      '4': 'Hydroxychloroquine has no RCT evidence or guideline recommendation for atherosclerotic coronary artery disease prevention (and risks QT prolongation and retinopathy).',
    },
    pathophysiology:
      'Colchicine binds tubulin to inhibit microtubule polymerisation, suppressing neutrophil chemotaxis/adhesion and cholesterol-crystal-driven NLRP3 inflammasome activation (IL-1beta -> IL-6 -> CRP cascade) within unstable atherosclerotic plaques.',
    clinicalReasoning:
      'Contrast the major inflammation trials: CANTOS (canakinumab -> positive, proof of concept, costly/infection risk) and LoDoCo2/COLCOT (low-dose colchicine 0.5 mg OD -> positive, inexpensive, Class IIa in 2024 ESC CCS) vs CIRT (methotrexate -> neutral!). Always check eGFR >=30 and CYP3A4/P-gp interactions before prescribing colchicine.',
    clinicalManagementImplications:
      'Counsel on mild transient GI looseness (typically resolves) and remind patients to temporarily pause colchicine if prescribed clarithromycin or strong azole antifungals.',
    examinationPearl:
      '2024 ESC CCS Class IIa: Low-dose colchicine 0.5 mg OD (LoDoCo2 HR 0.69; COLCOT HR 0.77) cuts MACE in atherosclerotic CAD! Avoid if eGFR <30 mL/min or strong CYP3A4/P-gp inhibitors; methotrexate (CIRT) was NEUTRAL!',
    commonExaminationTrap:
      'Confusing colchicine (positive in LoDoCo2/COLCOT) with methotrexate (neutral in CIRT), or prescribing colchicine without checking renal function and CYP3A4/P-gp drug interactions.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-lodoco2', 'trial-colcot'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0155',
    batchId: 'phase-7a-batch-04',
    title: 'Invasive coronary function endotyping for microvascular angina in ANOCA/INOCA',
    category: 'Chronic coronary syndromes',
    subcategory: 'ANOCA/INOCA — coronary flow reserve, IMR, and acetylcholine provocation',
    learningObjective: 'Interpret invasive coronary physiology indices (FFR, CFR, IMR, and acetylcholine testing) to diagnose structural/functional coronary microvascular dysfunction and tailor mechanism-guided anti-anginal therapy.',
    difficulty: 'Advanced',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '58-year-old woman with 12 months of reproducible exertional angina and a positive exercise stress echocardiogram despite unobstructed epicardial coronary arteries.',
    medicalHistory: 'Hypertension, hyperlipidaemia, type 2 diabetes. Invasive angiography today showed <20% epicardial stenosis in all three major vessels.',
    clinicalExamination: 'BP 136/80 mmHg, HR 78 bpm regular, normal cardiac examination.',
    clinicalVignette:
      'A 58-year-old woman with classic exertional angina and anterior-wall ischaemia on stress imaging has completely unobstructed epicardial coronary arteries (<20% stenosis) on angiography. To clarify the diagnosis under the 2024 ESC CCS Guidelines and EAPCI INOCA Consensus, an interventional diagnostic procedure (coronary thermodilution wire + intracoronary acetylcholine testing) is performed in the LAD: Fractional Flow Reserve (FFR) is 0.93, Coronary Flow Reserve (CFR) during intravenous adenosine is 1.5 (normal >=2.0–2.5), Index of Microcirculatory Resistance (IMR) is 38 (normal <25), and graded intracoronary acetylcholine reproduces neither epicardial spasm (>=90% constriction) nor ischaemic ECG changes. What is the specific ANOCA/INOCA endotype and first-line targeted treatment strategy?',
    investigations: [
      { label: 'Adenosine thermodilution physiology (LAD)', value: 'FFR 0.93 (>0.80), CFR 1.5 (reduced <2.0), IMR 38 (elevated >=25)', abnormal: true },
      { label: 'Intracoronary acetylcholine provocation', value: 'No epicardial vasospasm (<90% constriction) and no ischaemic ECG shift', abnormal: false },
    ],
    options: [
      'Epicardial vasospastic angina; treat with high-dose non-selective beta-blockers and avoid calcium channel blockers',
      'Non-cardiac musculoskeletal chest pain; discontinue all cardiovascular preventive and anti-anginal medications',
      'Severe obstructive epicardial LAD disease requiring immediate drug-eluting stent implantation despite FFR 0.93',
      'Structural coronary microvascular dysfunction (CMD) caused by elevated microvascular resistance; initiate long-acting oral nitrates as sole monotherapy because nitrates selectively dilate arterioles <100 um',
      'Coronary microvascular dysfunction (microvascular angina: normal FFR >0.80, impaired CFR <2.0, elevated IMR >=25, negative ACh spasm); initiate aggressive risk-factor control (statin + ACEi/ARB) plus first-line beta-blocker therapy (e.g., nebivolol/bisoprolol), adding a calcium channel blocker, ranolazine, or trimetazidine if angina persists (CorMicA stratified therapy, Class I in 2024 ESC CCS)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Up to 40–60% of patients undergoing coronary angiography for angina have no obstructive coronary artery disease (ANOCA/INOCA). Under the 2024 ESC CCS Guidelines (Class I, Level B) and EAPCI INOCA Consensus, invasive coronary function testing distinguishes key endotypes: (1) Microvascular angina (CMD) = normal FFR (>0.80) + impaired CFR (<2.0–2.5) and/or elevated IMR (>=25, denoting structural microvascular remodelling/high resistance); (2) Epicardial vasospastic angina = >=90% epicardial vasoconstriction + angina + ischaemic ECG changes during acetylcholine provocation; (3) Mixed CMD + spasm; (4) Non-cardiac pain (all normal). As proved in the CorMicA trial, stratified endotype-guided therapy dramatically improves angina and quality of life: for structural microvascular angina (low CFR + high IMR, negative spasm), first-line therapy combines aggressive vascular risk control (statin + ACEi/ARB to improve endothelial/microvascular function) with BETA-BLOCKERS (especially vasodilating beta-blockers like nebivolol/carvedilol) to reduce myocardial oxygen demand and prolong diastole — adding CCBs, ranolazine, nicorandil, or trimetazidine if symptomatic (whereas nitrates alone are often poorly effective in CMD because small resistance arterioles <100 um lack the enzymatic machinery to convert nitroglycerin to NO!).',
    incorrectOptionExplanations: {
      '0': 'Acetylcholine testing was negative for epicardial spasm (and beta-blockers would actually worsen pure epicardial vasospasm via unopposed alpha-constriction!).',
      '1': 'CFR 1.5 and IMR 38 prove genuine objective coronary microvascular dysfunction (not non-cardiac chest pain), which carries an elevated long-term risk of MACE and HFpEF.',
      '2': 'Stenting a vessel with <20% stenosis and FFR 0.93 is Class III harmful and does not treat downstream microcirculatory resistance.',
      '3': 'Sublingual/long-acting nitrates dilate epicardial conductance vessels (>200 um) effectively but poorly dilate resistance arterioles (<100 um) and can even cause steal/tachycardia in pure CMD; beta-blockers + statin/ACEi are first-line.',
    },
    pathophysiology:
      'Inward arteriolar wall hypertrophy, capillary rarefaction, and endothelial dysfunction elevate minimal microcirculatory resistance (IMR >=25) and blunt hyperaemic flow augmentation (CFR <2.0), producing subendocardial demand ischaemia during exertion despite normal epicardial lumen calibre.',
    clinicalReasoning:
      'Master the 3 invasive ANOCA/INOCA numbers: FFR <=0.80 = epicardial obstruction; CFR <2.0 + IMR >=25 = microvascular angina (CMD -> Beta-blocker + ACEi + Statin +/- CCB/ranolazine); ACh >=90% spasm + ECG change + pain = vasospastic angina (CCB + long-acting nitrates; AVOID beta-blockers!).',
    clinicalManagementImplications:
      'Give the patient a definitive diagnosis of microvascular angina, optimise BP/diabetes/lipids with ACEi + statin, initiate beta-blocker therapy, and avoid dismissing persistent angina because epicardial arteries look "normal".',
    examinationPearl:
      'Invasive ANOCA endotyping (2024 ESC CCS Class I): FFR >0.80 + CFR <2.0 + IMR >=25 (negative ACh) = Microvascular angina (CMD) -> Beta-blocker + ACEi + Statin (+/- CCB/ranolazine); ACh spasm = Vasospastic -> CCB + nitrates!',
    commonExaminationTrap:
      'Dismissing angina as non-cardiac after a "normal angiogram" or treating pure microvascular angina with nitrates monotherapy instead of beta-blockers + ACEi/statin.',
    guidelineIds: [
      { id: 'eapci-2020-inoca-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angiography', 'haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0156',
    batchId: 'phase-7a-batch-04',
    title: 'PCI versus optimal medical therapy in stable ischaemic left ventricular dysfunction (REVIVED-BCIS2)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Ischaemic cardiomyopathy revascularisation — REVIVED-BCIS2 vs STICH',
    learningObjective: 'Apply REVIVED-BCIS2 trial outcomes to counsel patients with severe ischaemic LV dysfunction that PCI on top of modern GDMT does not reduce all-cause mortality, HF hospitalisation, or improve LVEF despite demonstrated myocardial viability.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '71-year-old man with severe ischaemic cardiomyopathy (LVEF 28%) and no limiting angina referred to the Heart Team.',
    medicalHistory: 'Multivessel coronary artery disease (BCIS-1 jeopardy score 8, no left main stenosis), NYHA class II dyspnoea, zero angina. Optimised on sacubitril-valsartan, bisoprolol, eplerenone, dapagliflozin, aspirin, and rosuvastatin. High surgical risk for CABG due to severe COPD and frailty.',
    clinicalExamination: 'BP 112/68 mmHg, HR 62 bpm, JVP not elevated, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 71-year-old man with severe ischaemic LV systolic dysfunction (LVEF 28%, no angina, NYHA class II) is turned down for CABG because of prohibitive surgical risk. Coronary angiography demonstrates severe proximal LAD and proximal RCA disease without left main stenosis. Cardiac MRI confirms >4 dysfunctional segments with <25% LGE transmurality (extensive viable myocardium). His family asks whether undergoing percutaneous coronary intervention (PCI) to the LAD and RCA on top of his optimal four-pillar medical therapy will improve his left ventricular ejection fraction, reduce heart failure hospitalisations, or prolong survival. What does the landmark REVIVED-BCIS2 randomised trial show?',
    investigations: [
      { label: 'Cardiac MRI viability & function', value: 'LVEF 28%; extensive viable myocardium (<25% LGE transmurality across 6 dysfunctional segments)', abnormal: true },
      { label: 'Coronary angiography & symptoms', value: 'Severe 2-vessel CAD (LAD + RCA, no left main); NYHA II, zero angina, optimal 4-pillar GDMT', abnormal: true },
    ],
    options: [
      'In REVIVED-BCIS2, PCI plus optimal medical therapy did NOT reduce all-cause death or heart failure hospitalisation (HR 0.99, p = 0.96) and did NOT produce incremental LVEF recovery compared with optimal medical therapy alone — even among patients with extensive viable myocardium; PCI should therefore be reserved for refractory angina or acute coronary syndromes rather than routine prognostic/LVEF recovery in asymptomatic stable ischaemic LV dysfunction',
      'In REVIVED-BCIS2, PCI reduced 3-year all-cause mortality by 28% and increased LVEF by an average of +15% whenever cardiac MRI confirmed myocardial viability',
      'In REVIVED-BCIS2, PCI was superior to CABG for long-term 10-year survival in multivessel ischaemic cardiomyopathy',
      'In REVIVED-BCIS2, myocardial viability testing on CMR strongly interacted with PCI to identify a subgroup with a 40% mortality reduction',
      'In REVIVED-BCIS2, optimal medical therapy without PCI resulted in a 50% rate of sudden ventricular fibrillation within 12 months',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'REVIVED-BCIS2 (n = 700; median follow-up 3.4 years) randomised patients with severe ischaemic LV dysfunction (LVEF <=35%), extensive CAD amenable to PCI (BCIS jeopardy score >=6), and demonstrated myocardial viability (mostly CMR/dobutamine echo) without recent ACS or limiting angina to PCI + OMT versus OMT alone. Crucially: (1) Primary outcome (all-cause death or HF hospitalisation) was COMPLETELY NEUTRAL (37.2% PCI vs 38.0% OMT; HR 0.99, p = 0.96); (2) LVEF recovery was IDENTICAL in both arms (~+2% at 6 and 12 months); (3) Quality of life (KCCQ) favoured PCI transiently at 6–12 months but converged by 24 months; (4) Viability testing did NOT identify any subgroup deriving prognostic benefit from PCI (scar burden predicted prognosis, not PCI response!). Contrast this with STICHES (10-year follow-up of STICH), where surgical CABG (in operable patients) significantly reduced 10-year all-cause mortality (Class I for operable multivessel CAD + LVEF <=35%). Therefore, in surgically inoperable patients without limiting angina, optimal four-pillar GDMT + ICD/CRT as indicated is preferred over routine prognostic PCI.',
    incorrectOptionExplanations: {
      '1': 'REVIVED-BCIS2 showed ZERO mortality benefit (HR 0.99) and ZERO incremental LVEF improvement from PCI over OMT even with proven myocardial viability.',
      '2': 'REVIVED-BCIS2 compared PCI + OMT vs OMT alone (NOT vs CABG); surgical CABG (STICHES) remains the only revascularisation modality with 10-year survival evidence in multivessel ischaemic HFrEF.',
      '3': 'The prespecified REVIVED-BCIS2 viability analysis (Circulation 2023) proved there was NO interaction between extent of viable myocardium and benefit from PCI.',
      '4': 'Both arms had similar arrhythmic event rates on modern four-pillar GDMT and device therapy.',
    },
    pathophysiology:
      'Modern quadruple neurohormonal blockade (ARNI, beta-blocker, MRA, SGLT2i) directly drives reverse LV remodelling and lowers arrhythmic/plaque-rupture events, whereas PCI treats focal stenoses without bypassing diffuse downstream vulnerable plaque beds (unlike arterial CABG conduits).',
    clinicalReasoning:
      'Contrast the two landmark ischaemic HFrEF revascularisation trials: (1) Operable multivessel CAD + LVEF <=35% -> CABG + OMT (STICHES 10-yr survival benefit, Class I); (2) Inoperable / stable ischaemic HFrEF without limiting angina -> PCI + OMT did NOT beat OMT alone in REVIVED-BCIS2 (HR 0.99, no extra LVEF gain even with viable myocardium -> do NOT perform routine prognostic PCI!).',
    clinicalManagementImplications:
      'Focus management on maximising four-pillar HFrEF GDMT, primary-prevention ICD/CRT evaluation, and cardiac rehabilitation — reserving PCI strictly if refractory limiting angina or ACS supervenes.',
    examinationPearl:
      'REVIVED-BCIS2 (LVEF <=35% + extensive CAD + viable myocardium): PCI + OMT did NOT reduce death/HF hospitalisation (HR 0.99) and did NOT boost LVEF over OMT alone! Only CABG (STICHES) has survival proof in operable multivessel ischaemic HFrEF.',
    commonExaminationTrap:
      'Assuming demonstrated myocardial viability on CMR guarantees LVEF recovery and survival benefit from PCI in stable ischaemic cardiomyopathy.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-revived-bcis2'],
    relatedModuleLinks: ['cmr', 'angiography', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0157',
    batchId: 'phase-7a-batch-04',
    title: 'High-intensity post-discharge GDMT up-titration after acute heart failure (STRONG-HF)',
    category: 'Heart failure',
    subcategory: 'Acute heart failure discharge transition — rapid GDMT optimisation',
    learningObjective: 'Implement the Class I STRONG-HF post-discharge rapid up-titration strategy (reaching target GDMT doses within 2–6 weeks with close clinical, NT-proBNP, renal, and potassium surveillance).',
    difficulty: 'Foundation',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '66-year-old man stabilised on day 5 of admission for acute decompensated heart failure (LVEF 32%).',
    medicalHistory: 'First hospitalisation for HFrEF (LVEF 32%). Successfully decongested with IV furosemide; now euvolaemic on oral bumetanide, sacubitril-valsartan 24/26 mg BID, bisoprolol 2.5 mg OD, eplerenone 25 mg OD, and dapagliflozin 10 mg OD.',
    clinicalExamination: 'BP 118/72 mmHg, HR 72 bpm regular, JVP normal, clear lung fields, no peripheral oedema.',
    clinicalVignette:
      'A 66-year-old man hospitalised for acute decompensated heart failure (LVEF 32%) is euvolaemic and ready for hospital discharge on starter doses of all four GDMT pillars (sacubitril-valsartan, bisoprolol, eplerenone, dapagliflozin). His pre-discharge serum potassium is 4.4 mmol/L, eGFR is 62 mL/min/1.73 m^2, and NT-proBNP has dropped from 6,400 to 1,950 pg/mL. Under the 2023 ESC Heart Failure Focused Update incorporating the STRONG-HF trial, what is the Class I recommended post-discharge medication up-titration and follow-up strategy?',
    investigations: [
      { label: 'Pre-discharge labs', value: 'K+ 4.4 mmol/L, eGFR 62 mL/min/1.73 m^2, NT-proBNP 1,950 pg/mL (down from 6,400)', abnormal: true },
      { label: 'Discharge haemodynamics', value: 'BP 118/72 mmHg, HR 72 bpm, clinically euvolaemic', abnormal: false },
    ],
    options: [
      'Keep all four medications unchanged at starter doses for 6 months and review him in routine outpatient clinic at 6 months',
      'Implement an intensive early follow-up strategy starting before discharge and over the first 6 weeks post-discharge (frequent clinical, BP/HR, congestion, renal, potassium, and NT-proBNP assessments at weeks 1, 2, 3, and 6) to rapidly up-titrate evidence-based oral HF therapies toward 100% target doses within 2–6 weeks (Class I, Level B in 2023 ESC HF Update)',
      'Stop beta-blocker and ARNI at discharge and re-introduce one agent every 3 months only if symptoms worsen',
      'Double all four drugs simultaneously on discharge day without any follow-up blood tests for 3 months',
      'Discharge exclusively on high-dose loop diuretic monotherapy until repeat echocardiography at 12 months',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'The immediate 60–90 days following an acute heart failure hospitalisation represent the highest-risk "vulnerable phase" for readmission and death. The landmark STRONG-HF trial (n = 1,078, stopped early for overwhelming efficacy!) proved that an intensive strategy — initiating GDMT before discharge, titrating to >=50% target doses pre-discharge and 100% target doses within 2 weeks after discharge with structured safety visits at weeks 1, 2, 3, and 6 checking congestion, BP, HR, K+, creatinine, and NT-proBNP — significantly reduced 180-day all-cause death or HF readmission by 34% (15.2% vs 23.3%; ARR 8.1%, NNT ~12) and improved quality of life. Accordingly, the 2023 ESC Heart Failure Focused Update granted an intensive strategy of initiation and rapid up-titration of evidence-based treatment before discharge and during frequent careful follow-up visits in the first 6 weeks a Class I, Level B recommendation.',
    incorrectOptionExplanations: {
      '0': 'Therapeutic inertia ("leave at starter doses for 6 months") was the usual-care control arm in STRONG-HF and resulted in significantly higher 180-day HF readmission and mortality.',
      '2': 'Stopping established beta-blocker or ARNI in a euvolaemic, normotensive patient increases early mortality and readmission.',
      '3': 'Rapid up-titration requires structured close clinical and laboratory safety monitoring (K+, eGFR, BP, HR, NT-proBNP) — never unmonitored blind doubling.',
      '4': 'Loop diuretics relieve congestion but do NOT reduce mortality or hospitalisation; all four disease-modifying pillars must be initiated and titrated.',
    },
    pathophysiology:
      'Early comprehensive inhibition of the sympathetic, renin-angiotensin-aldosterone, and neprilysin pathways alongside SGLT2i blunts maladaptive neurohormonal rebound during the vulnerable post-decompensation phase.',
    clinicalReasoning:
      'Remember STRONG-HF as the operational bridge between hospital and clinic: Start all 4 pillars BEFORE discharge -> see the patient closely during the first 6 weeks (weeks 1, 2, 3, 6) checking BP, HR, K+, Cr, NT-proBNP -> push rapidly toward 100% target doses -> 34% drop in 180-day death/HF readmission (Class I, 2023 ESC HF Update)!',
    clinicalManagementImplications:
      'Book an early heart failure nurse/physician clinic appointment within 7–14 days of discharge before the patient leaves the ward, and adjust diuretics dynamically if NT-proBNP rises >10%.',
    examinationPearl:
      'STRONG-HF (Class I, 2023 ESC HF Update): Rapid up-titration of GDMT before discharge & over first 6 weeks with close clinical/K+/Cr/NT-proBNP visits cuts 180-day death or HF readmission by 34% (NNT ~12)!',
    commonExaminationTrap:
      'Delaying GDMT up-titration to a 3–6 month routine outpatient clinic visit after an acute HF admission.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-2024-hfref-ecdp', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-strong-hf'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0158',
    batchId: 'phase-7a-batch-04',
    title: 'Non-steroidal mineralocorticoid receptor antagonist finerenone in HFmrEF and HFpEF (FINEARTS-HF)',
    category: 'Heart failure',
    subcategory: 'HFmrEF/HFpEF pharmacotherapy — SGLT2i and non-steroidal MRA evidence',
    learningObjective: 'Integrate FINEARTS-HF trial evidence demonstrating reduced worsening heart failure events with finerenone in symptomatic HFmrEF/HFpEF (LVEF >=40%), alongside hyperkalaemia and renal monitoring.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '73-year-old woman with symptomatic HFpEF (LVEF 56%) and recent emergency visit for pulmonary congestion.',
    medicalHistory: 'Hypertension, paroxysmal atrial fibrillation, HFpEF (LVEF 56%, LA volume index 44 mL/m^2, E/e\' 16), no diabetes. Already taking empagliflozin 10 mg daily, candesartan 16 mg daily, apixaban 5 mg BID, and bumetanide 1 mg daily.',
    clinicalExamination: 'BP 134/78 mmHg, HR 70 bpm regular, mild bilateral ankle oedema, clear lung bases.',
    clinicalVignette:
      'A 73-year-old woman with symptomatic HFpEF (LVEF 56%, NT-proBNP 920 pg/mL) remains NYHA class II–III with intermittent fluid retention despite optimised empagliflozin 10 mg daily, candesartan, and loop diuretic therapy. Her eGFR is 54 mL/min/1.73 m^2 and serum potassium is 4.2 mmol/L. Based on the landmark FINEARTS-HF randomised controlled trial, which additional pharmacotherapy has proven randomised evidence to reduce the composite of total worsening heart failure events and cardiovascular death across HFmrEF and HFpEF (LVEF >=40%)?',
    investigations: [
      { label: 'Echocardiography & natriuretic peptides', value: 'LVEF 56%, LAVI 44 mL/m^2, E/e\' 16, NT-proBNP 920 pg/mL (HFpEF)', abnormal: true },
      { label: 'Renal & electrolyte panel', value: 'eGFR 54 mL/min/1.73 m^2, serum potassium 4.2 mmol/L', abnormal: false },
    ],
    options: [
      'Oral digoxin 250 mcg daily because DIG-PEF proved a 25% reduction in mortality in HFpEF',
      'Oral isosorbide mononitrate 120 mg daily because NEAT-HFpEF demonstrated improved daily activity and reduced hospitalisations',
      'Non-steroidal mineralocorticoid receptor antagonist finerenone (FINEARTS-HF demonstrated a 16% relative reduction in total worsening HF events and CV death, RR 0.84, consistent regardless of baseline SGLT2 inhibitor use, with monitoring of serum potassium and eGFR)',
      'Oral sildenafil 60 mg three times daily because RELAX confirmed improved peak VO2 and lower HF hospitalisation in HFpEF',
      'Oral ivabradine 7.5 mg twice daily because EDIFY showed marked reduction in HFpEF hospitalisations',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Following the Class I establishment of SGLT2 inhibitors (EMPEROR-Preserved, DELIVER) in HFmrEF/HFpEF, the landmark FINEARTS-HF randomised trial (n = 6,001; LVEF >=40%, NYHA II–IV, elevated natriuretic peptides) demonstrated that the selective non-steroidal mineralocorticoid receptor antagonist FINERENONE (up to 20 mg if eGFR <=60 or 40 mg if eGFR >60) significantly reduced the primary composite of total (first and recurrent) worsening HF events and cardiovascular death by 16% (rate ratio 0.84, 95% CI 0.74–0.95; p = 0.007), driven predominantly by an 18% reduction in worsening HF events. Crucially, the benefit was consistent across the full LVEF >=40% spectrum AND independent of background SGLT2 inhibitor therapy! Finerenone increases hyperkalaemia (K+ >5.5 mmol/L: 14.3% vs 6.9%) while decreasing hypokalaemia and avoiding steroidal anti-androgenic side effects (gynaecomastia), requiring routine potassium and eGFR checks.',
    incorrectOptionExplanations: {
      '0': 'Digoxin failed to reduce mortality or all-cause hospitalisations in HFpEF (DIG ancillary trial).',
      '1': 'NEAT-HFpEF actually showed that isosorbide mononitrate REDUCED daily physical activity levels in HFpEF patients without improving quality of life or NT-proBNP.',
      '3': 'RELAX showed sildenafil produced NO improvement in peak VO2, 6-minute walk distance, or clinical status in HFpEF.',
      '4': 'EDIFY showed ivabradine did NOT improve E/e\', 6-minute walk distance, or NT-proBNP in HFpEF.',
    },
    pathophysiology:
      'Mineralocorticoid receptor overactivation in HFmrEF/HFpEF drives myocardial/vascular fibrosis, microvascular inflammation, and renal sodium retention; non-steroidal MRA blockade (finerenone) distributes balanced between heart and kidney to blunt fibrosis and congestion.',
    clinicalReasoning:
      'Build the modern HFmrEF/HFpEF (LVEF >=40%) evidence pillar stack cleanly: (1) SGLT2i (empagliflozin/dapagliflozin — Class I, EMPEROR-Preserved/DELIVER); (2) Diuretics for congestion (Class I); (3) Non-steroidal MRA finerenone (FINEARTS-HF, RR 0.84 across LVEF >=40%); (4) GLP-1/GIP agonists for obesity-related HFpEF (STEP-HFpEF/SUMMIT); (5) Comorbidity control.',
    clinicalManagementImplications:
      'Initiate finerenone 10 mg daily (since eGFR is 54 mL/min/1.73 m^2 -> target 20 mg daily; if eGFR >60 -> start 20 mg -> target 40 mg) only when K+ <=5.0 mmol/L, and recheck serum K+ and creatinine at 4 weeks.',
    examinationPearl:
      'FINEARTS-HF (LVEF >=40%): Non-steroidal MRA finerenone reduced total worsening HF events + CV death by 16% (RR 0.84) on top of SGLT2i! Remember NEAT-HFpEF (nitrates -> worse activity!) and RELAX (sildenafil -> neutral)!',
    commonExaminationTrap:
      'Prescribing routine nitrates (NEAT-HFpEF) or sildenafil (RELAX) in HFpEF, or assuming MRAs have zero randomised trial benefit above LVEF 50%.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-2023-hfpef-ecdp', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-finearts-hf', 'trial-emperor-preserved'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0159',
    batchId: 'phase-7a-batch-04',
    title: 'Incretin-based therapy (semaglutide and tirzepatide) in obesity-related HFpEF',
    category: 'Heart failure',
    subcategory: 'Obesity-phenotype HFpEF — STEP-HFpEF and SUMMIT trials',
    learningObjective: 'Identify the obesity-related HFpEF phenotype and apply STEP-HFpEF and SUMMIT trial evidence supporting semaglutide and tirzepatide for symptom relief, exercise capacity, and worsening HF reduction.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 90,
    patientDemographics: '61-year-old woman with severe exertional dyspnoea, obesity (BMI 37.8 kg/m^2), and confirmed HFpEF without diabetes.',
    medicalHistory: 'Hypertension, obstructive sleep apnoea on CPAP, HFpEF confirmed on invasive exercise haemodynamics (resting PAWP 15 mmHg rising to 29 mmHg at low workload; LVEF 62%). Taking dapagliflozin 10 mg, losartan 50 mg, and furosemide 40 mg daily. HbA1c 39 mmol/mol.',
    clinicalExamination: 'BP 130/78 mmHg, HR 76 bpm, BMI 37.8 kg/m^2, KCCQ clinical summary score 52, 6-minute walk distance 290 m.',
    clinicalVignette:
      'A 61-year-old woman without diabetes has severely symptomatic obesity-related HFpEF (BMI 37.8 kg/m^2, LVEF 62%, invasive exercise PAWP 29 mmHg, KCCQ-CSS 52, 6-minute walk distance 290 m) despite dapagliflozin 10 mg daily and loop diuretics. She asks which targeted cardiometabolic therapy has randomised trial proof of markedly improving heart failure symptoms, physical function, inflammation (CRP), and (in SUMMIT) reducing worsening heart failure events in obesity-related HFpEF. Which statement is most accurate?',
    investigations: [
      { label: 'Exercise right heart cath & TTE', value: 'LVEF 62%, resting PAWP 15 mmHg rising to 29 mmHg on light exertion (confirmed HFpEF)', abnormal: true },
      { label: 'Metabolic & functional metrics', value: 'BMI 37.8 kg/m^2, HbA1c 39 mmol/mol (non-diabetic), KCCQ-CSS 52, 6MWD 290 m', abnormal: true },
    ],
    options: [
      'Incretin therapies (semaglutide, tirzepatide) are contraindicated in HFpEF because GLP-1 agonism worsens diastolic relaxation and raises heart failure hospitalisations',
      'Wait until she develops overt type 2 diabetes mellitus before considering incretin therapy because STEP-HFpEF and SUMMIT enrolled exclusively diabetic patients',
      'Substitute her SGLT2 inhibitor with a sulfonylurea to promote weight loss and improve KCCQ symptom scores',
      'Weekly subcutaneous semaglutide 2.4 mg (STEP-HFpEF: +7.8-point KCCQ-CSS gain, +20 m 6MWD, -10.7% body weight, and marked hs-CRP/NT-proBNP reduction) or dual GIP/GLP-1 agonist tirzepatide (SUMMIT: 38% relative reduction in CV death or worsening HF events, HR 0.62, plus KCCQ/6MWD improvement) are strongly evidence-backed targeted therapies for obesity-related HFpEF (BMI >=30 kg/m^2) irrespective of diabetes status',
      'Prescribe high-dose oral beta-blocker monotherapy (bisoprolol 10 mg) as the primary therapy to improve chronotropic reserve and weight loss in obesity-related HFpEF',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Obesity-related HFpEF is a distinct high-burden phenotype driven by epicardial adipose expansion, pericardial restraint, plasma volume expansion, and systemic low-grade inflammation. Two pivotal RCT programmes transformed its treatment regardless of diabetes status: (1) STEP-HFpEF (non-diabetic HFpEF, LVEF >=45%, BMI >=30) & STEP-HFpEF DM showed weekly semaglutide 2.4 mg produced the largest symptom and physical function gains ever seen in an HFpEF pharmacotherapy trial (+7.8-point KCCQ-CSS improvement, +20.3 m 6-minute walk gain, -10.7% net weight loss, -39% hs-CRP reduction, and lower NT-proBNP despite weight loss); (2) SUMMIT (HFpEF LVEF >=50%, BMI >=30, with or without diabetes) demonstrated that dual GIP/GLP-1 agonist tirzepatide (up to 15 mg weekly) significantly reduced the primary hard endpoint of CV death or worsening HF events by 38% (9.9% vs 15.3%; HR 0.62, p = 0.026) alongside marked KCCQ-CSS (+6.9 points) and 6MWD improvements.',
    incorrectOptionExplanations: {
      '0': 'Incretin therapies (semaglutide, tirzepatide) dramatically IMPROVE HFpEF symptoms, reverse adverse remodelling, and reduce worsening HF events (SUMMIT HR 0.62) — note the caution applies specifically to advanced HFrEF where liraglutide (FIGHT/LIVE) was neutral/concerning, NOT obesity-related HFpEF!',
      '1': 'STEP-HFpEF specifically enrolled NON-DIABETIC patients, and SUMMIT enrolled both diabetic and non-diabetic obesity-HFpEF patients.',
      '2': 'Never replace an SGLT2 inhibitor (Class I in HFpEF), and sulfonylureas cause weight gain and hypoglycaemia.',
      '4': 'Routine beta-blockers in HFpEF without an alternative indication (AF rate control, angina, post-MI) frequently worsen chronotropic incompetence and exercise capacity.',
    },
    pathophysiology:
      'Visceral and epicardial adiposity drives systemic IL-6/CRP inflammation, aldosterone/neprilysin-mediated plasma volume expansion, and heightened pericardial ventricular interdependence during exertion — all directly reversed by GLP-1 and GIP/GLP-1 receptor agonism.',
    clinicalReasoning:
      'Distinguish obesity-HFpEF (LVEF >=45–50%, BMI >=30 -> SGLT2i + semaglutide [STEP-HFpEF] or tirzepatide [SUMMIT HR 0.62], even WITHOUT diabetes!) from advanced HFrEF (where GLP-1 agonists lack outcome trials and liraglutide raised safety signals in FIGHT/LIVE). Also note: natriuretic peptides are artificially LOWER in obesity, so normal BNP/NT-proBNP NEVER rules out obesity-HFpEF!',
    clinicalManagementImplications:
      'Continue dapagliflozin, initiate slow dose-titrated semaglutide or tirzepatide alongside structured resistance exercise to preserve lean skeletal muscle mass, and reassess diuretic requirements as weight falls.',
    examinationPearl:
      'Obesity-HFpEF (BMI >=30, with OR without diabetes): Semaglutide (STEP-HFpEF: huge KCCQ/6MWD/CRP gain) & Tirzepatide (SUMMIT: 38% drop in CV death/worsening HF, HR 0.62)! Remember BNP is falsely low in obesity!',
    commonExaminationTrap:
      'Withholding incretin therapy in obesity-HFpEF because HbA1c is normal, or stopping SGLT2 inhibitors when starting semaglutide/tirzepatide.',
    guidelineIds: [
      { id: 'acc-2023-hfpef-ecdp', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-step-hfpef', 'trial-summit'],
    relatedModuleLinks: ['haemodynamics', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0160',
    batchId: 'phase-7a-batch-04',
    title: 'Ivabradine eligibility, mechanism, and contraindication in atrial fibrillation in HFrEF (SHIFT)',
    category: 'Heart failure',
    subcategory: 'HFrEF second-line pharmacotherapy — If channel inhibition',
    learningObjective: 'Apply exact SHIFT trial criteria for ivabradine in symptomatic HFrEF (sinus rhythm >=70 bpm despite maximally tolerated beta-blocker, LVEF <=35%) and recognise its lack of efficacy and arrhythmia risk in atrial fibrillation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '63-year-old man with chronic symptomatic HFrEF (LVEF 29%, NYHA class II–III) attending heart failure clinic.',
    medicalHistory: 'Non-ischaemic DCM, on maximally tolerated sacubitril-valsartan 97/103 mg BID, carvedilol 25 mg BID (further increase causes symptomatic hypotension), spironolactone 25 mg OD, and empagliflozin 10 mg OD. Resting ECG confirms persistent SINUS RHYTHM at 78 bpm with QRS 104 ms.',
    clinicalExamination: 'BP 102/64 mmHg, HR 78 bpm regular, clinically euvolaemic, clear lungs.',
    clinicalVignette:
      'A 63-year-old man with chronic HFrEF (LVEF 29%, NYHA class II–III, narrow QRS 104 ms) has been titrated to maximally tolerated target doses of sacubitril-valsartan, carvedilol 25 mg twice daily, spironolactone, and empagliflozin. His blood pressure is 102/64 mmHg, preventing further beta-blocker escalation, yet his resting 12-lead ECG consistently shows SINUS RHYTHM at 78 bpm. Which statement accurately describes the indication, haemodynamic profile, and key safety restrictions of adding ivabradine under the SHIFT trial and ESC/AHA-ACC Heart Failure Guidelines?',
    investigations: [
      { label: '12-lead ECG', value: 'Sinus rhythm at 78 bpm; narrow QRS 104 ms; no atrial fibrillation', abnormal: true },
      { label: 'TTE & current therapy', value: 'LVEF 29%; maximally tolerated 4-pillar GDMT (carvedilol 25 mg BID), BP 102/64 mmHg', abnormal: true },
    ],
    options: [
      'Ivabradine is preferred as first-line rate control for persistent atrial fibrillation with HFrEF because it blocks AV nodal calcium channels without lowering blood pressure',
      'Ivabradine should replace carvedilol completely so that target heart rate <60 bpm can be achieved without any beta-blocker',
      'Ivabradine is contraindicated when BP is 102/64 mmHg because it causes profound systemic arterial vasodilation and orthostatic hypotension',
      'Ivabradine is indicated whenever resting heart rate is >=60 bpm regardless of LVEF or underlying rhythm',
      'Ivabradine selectively inhibits the sinoatrial node funny current (If) without lowering blood pressure or contractility; it is Class IIa recommended in symptomatic HFrEF (LVEF <=35%) in SINUS RHYTHM with resting HR >=70 bpm despite maximally tolerated beta-blocker (SHIFT: 18% reduction in CV death/HF hospitalisation, HR 0.82), must be stopped if persistent AF develops, and commonly causes benign transient visual luminous phenomena (phosphenes)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Ivabradine selectively inhibits the hyperpolarisation-activated cyclic nucleotide-gated (HCN / If) "funny" channel exclusively in the sinoatrial (SA) node — slowing diastolic depolarisation and heart rate WITHOUT negative inotropy, AV nodal blockade, or systemic blood pressure reduction (ideal when low BP limits further beta-blocker titration!). In the landmark SHIFT trial (n = 6,558; symptomatic HFrEF, LVEF <=35%, SINUS RHYTHM >=70 bpm on optimal GDMT), ivabradine reduced the primary composite of CV death or HF hospitalisation by 18% (HR 0.82, p < 0.0001), driven predominantly by a 26% drop in HF hospitalisations. Both 2021 ESC HF and 2022 AHA/ACC/HFSA HF Guidelines recommend ivabradine (Class IIa) ONLY when: (1) LVEF <=35%, (2) SINUS RHYTHM, (3) resting HR >=70 bpm despite maximally tolerated (or contraindicated) beta-blocker. Because it acts ONLY on the SA node, it has ZERO rate-control efficacy in atrial fibrillation (and slightly increases incident AF and symptomatic bradycardia), and inhibits retinal Ih channels causing characteristic reversible luminous visual phenomena (phosphenes).',
    incorrectOptionExplanations: {
      '0': 'Ivabradine acts exclusively on the SA node If channel (not the AV node), has zero efficacy in atrial fibrillation, and increases the risk of AF — it MUST NOT be used for AF rate control.',
      '1': 'Beta-blockers have Class I mortality reduction and must ALWAYS be maximised first; ivabradine is an adjunct (or substitute ONLY if beta-blockers are truly contraindicated/intolerated), never a routine replacement.',
      '2': 'A major clinical advantage of ivabradine is its blood-pressure neutrality (no vasodilation or negative inotropy), making it well tolerated at BP 102/64 mmHg.',
      '3': 'The evidence-based threshold is strictly SINUS RHYTHM >=70 bpm (with greatest benefit >=75 bpm) AND LVEF <=35% — NOT >=60 bpm or AF or HFpEF.',
    },
    pathophysiology:
      'Selective blockade of SA nodal If (HCN4) channels slows phase 4 spontaneous diastolic depolarisation, prolonging diastolic filling and coronary perfusion time while lowering myocardial oxygen consumption without altering systemic vascular resistance or myocardial contractility.',
    clinicalReasoning:
      'Verify the 4 SHIFT eligibility gates before prescribing ivabradine: (1) Symptomatic HFrEF with LVEF <=35%, (2) SINUS RHYTHM (never AF!), (3) Resting HR >=70 bpm (ESC >=70; EMA label >=75), (4) ALREADY on maximally tolerated target beta-blocker (or intolerant/contraindicated). Bonus board buzzword: retinal Ih inhibition -> luminous phosphenes!',
    clinicalManagementImplications:
      'Start ivabradine 5 mg twice daily with meals (2.5 mg BID if age >=75), titrate to target resting sinus HR 50–60 bpm, and discontinue immediately if persistent atrial fibrillation develops.',
    examinationPearl:
      'Ivabradine (SHIFT, Class IIa): SA node If blocker (BP-neutral!) -> ONLY for LVEF <=35% + SINUS RHYTHM >=70 bpm AFTER max tolerated beta-blocker! Useless/stop in AF; classic side effect = visual PHOSPHENES (retinal Ih)!',
    commonExaminationTrap:
      'Prescribing ivabradine for atrial fibrillation rate control or substituting it for a beta-blocker before reaching maximally tolerated beta-blocker doses.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-shift'],
    relatedModuleLinks: ['ecg', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0161',
    batchId: 'phase-7a-batch-04',
    title: 'Cardiac myosin inhibitor therapy and LVEF safety monitoring in obstructive HCM',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy — mavacamten and aficamten pharmacotherapy',
    learningObjective: 'Apply EXPLORER-HCM, VALOR-HCM, and SEQUOIA-HCM evidence for cardiac myosin inhibitors in symptomatic obstructive HCM, including mandatory serial LVEF surveillance and interruption threshold (<50%).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '52-year-old woman with symptomatic obstructive hypertrophic cardiomyopathy remaining NYHA class III despite maximally tolerated beta-blocker.',
    medicalHistory: 'Asymmetric septal hypertrophy (21 mm) with systolic anterior motion (SAM) of the mitral valve. Taking metoprolol succinate 200 mg daily (resting HR 54 bpm). Prefers to avoid open surgical septal myectomy or alcohol septal ablation if an effective medical option exists.',
    clinicalExamination: 'BP 124/76 mmHg, HR 54 bpm, harsh grade 4/6 crescendo-decrescendo systolic murmur intensifying markedly on standing and Valsalva.',
    clinicalVignette:
      'A 52-year-old woman with obstructive hypertrophic cardiomyopathy remains limited by NYHA class III exertional dyspnoea despite maximally tolerated metoprolol succinate (HR 54 bpm). Echocardiography shows asymmetric septal hypertrophy (21 mm), systolic anterior motion (SAM) of the mitral valve, moderate eccentric MR, a resting LVOT gradient of 64 mmHg rising to 96 mmHg on Valsalva, and a normal LVEF of 68%. She wishes to trial targeted oral medical therapy before considering invasive septal reduction therapy. Under the 2023 ESC Cardiomyopathies and 2024 AHA/ACC HCM Guidelines, what is the evidence-based role and mandatory safety monitoring rule for a cardiac myosin inhibitor (mavacamten)?',
    investigations: [
      { label: 'Transthoracic echocardiography', value: 'IVS 21 mm, SAM of mitral valve, LVOT gradient 64 mmHg at rest / 96 mmHg Valsalva, LVEF 68%', abnormal: true },
      { label: 'Current therapy & symptoms', value: 'Metoprolol succinate 200 mg daily (HR 54 bpm); persistent NYHA class III dyspnoea', abnormal: true },
    ],
    options: [
      'Initiate mavacamten (Class IIa ESC / Class I AHA-ACC second-line in symptomatic obstructive HCM, supported by EXPLORER-HCM and VALOR-HCM reducing LVOT gradients, improving peak VO2/NYHA class, and deferring septal reduction therapy), with mandatory serial echocardiographic LVEF monitoring (REMS/CYP2C19-guided dosing) and immediate temporary drug interruption whenever LVEF falls below 50%',
      'Initiate high-dose amlodipine and oral isosorbide mononitrate to vasodilate the LVOT and reduce outflow obstruction',
      'Initiate oral digoxin 250 mcg daily plus intravenous dobutamine to overcome dynamic outflow tract obstruction',
      'Start mavacamten without any follow-up echocardiography because cardiac myosin inhibitors never reduce LVEF below 60%',
      'Immediately switch metoprolol to high-dose furosemide 80 mg twice daily to decrease LV end-diastolic volume and widen the LVOT',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Obstructive HCM (LVOT gradient >=30 mmHg, clinically significant >=50 mmHg) is driven by hypercontractile excessive actin-myosin cross-bridge formation and mitral SAM. First-line pharmacotherapy is a non-vasodilating beta-blocker (or verapamil/diltiazem). When symptoms persist (NYHA II–III) despite maximally tolerated beta-blocker/CCB, cardiac myosin inhibitors — mavacamten (EXPLORER-HCM: dramatic Valsalva LVOT gradient drop -47 mmHg, improved peak VO2 and NYHA class; VALOR-HCM: eliminated guideline eligibility for septal reduction therapy in >80% of surgical candidates!) and next-generation aficamten (SEQUOIA-HCM: +1.74 mL/kg/min peak VO2 gain) — are recommended as Class I (2024 AHA/ACC HCM) / Class IIa (2023 ESC Cardiomyopathies) second-line agents alongside disopyramide or invasive septal reduction therapy (surgical myectomy / alcohol septal ablation). Because myosin ATPase inhibition reduces contractility in a dose-dependent manner (and mavacamten has a long half-life metabolised via CYP2C19), MANDATORY serial echocardiograms monitoring Valsalva LVOT gradient and LVEF are required — with IMMEDIATE TEMPORARY INTERRUPTION if LVEF drops <50% (reversible upon washout).',
    incorrectOptionExplanations: {
      '1': 'Arterial/venous vasodilators (dihydropyridine CCBs like amlodipine, nitrates, ACEi/ARB) reduce afterload and preload, WORSENING dynamic LVOT obstruction and provoking syncope.',
      '2': 'Positive inotropes (digoxin, dobutamine) increase hypercontractility and markedly aggravate dynamic LVOT obstruction (Class III harmful in obstructive HCM).',
      '3': 'Reversible systolic dysfunction (LVEF <50%) occurred in ~5–7% of mavacamten-treated patients in clinical trials, making serial echocardiographic LVEF surveillance mandatory.',
      '4': 'Aggressive loop diuretic volume depletion shrinks LV cavity size, pulling the mitral leaflet closer to the septum and severely worsening dynamic LVOT obstruction.',
    },
    pathophysiology:
      'Sarcomeric mutations (MYH7, MYBPC3) shift cardiac myosin heads out of the energy-conserving super-relaxed (SRX) state into excessive disordered-relaxed actin-myosin cross-bridging; selective allosteric cardiac myosin ATPase inhibitors (mavacamten, aficamten) restore the SRX state, directly attenuating hypercontractility and dynamic SAM.',
    clinicalReasoning:
      'Stepwise obstructive HCM therapy: (1) AVOID vasodilators (amlodipine/nitrates), positive inotropes (digoxin), and over-diuresis! (2) First-line = non-vasodilating beta-blocker (or verapamil/diltiazem); (3) Persistent symptoms + LVOT >=50 mmHg -> Add cardiac myosin inhibitor (mavacamten [EXPLORER/VALOR] or aficamten [SEQUOIA]; HOLD if LVEF <50%!), disopyramide (check QTc), OR Heart Team septal reduction therapy (surgical myectomy / alcohol septal ablation).',
    clinicalManagementImplications:
      'Check baseline CYP2C19 metaboliser genotype (where required by EMA/local protocol), screen for strong CYP2C19/CYP3A4 drug interactions, and schedule mandatory surveillance echocardiograms at weeks 4, 8, 12, and every 12 weeks thereafter.',
    examinationPearl:
      'Obstructive HCM second-line: Cardiac myosin inhibitors (mavacamten: EXPLORER-HCM & VALOR-HCM; aficamten: SEQUOIA-HCM) slash LVOT gradients & avoid SRT — MANDATORY serial TTE & HOLD if LVEF <50%! Always AVOID vasodilators, digoxin, and over-diuresis!',
    commonExaminationTrap:
      'Prescribing amlodipine, nitrates, digoxin, or aggressive diuretics in obstructive HCM, or forgetting the mandatory LVEF <50% interruption rule for mavacamten.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-explorer-hcm', 'trial-valor-hcm', 'trial-sequoia-hcm'],
    relatedModuleLinks: ['echo', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0162',
    batchId: 'phase-7a-batch-04',
    title: 'Non-biopsy diagnostic algorithm and targeted pharmacotherapy for ATTR cardiac amyloidosis',
    category: 'Cardiomyopathies',
    subcategory: 'Cardiac amyloidosis — AL exclusion, bone scintigraphy, and ATTR silencers/stabilisers',
    learningObjective: 'Execute the mandatory AL monoclonal protein exclusion step before non-biopsy Tc-99m bone scintigraphy diagnosis of ATTR-CM, and select validated stabiliser or RNA silencer therapies (tafamidis, vutrisiran).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '76-year-old man with HFpEF, bilateral carpal tunnel syndrome surgery 5 years ago, lumbar spinal stenosis, and low-voltage ECG despite severe LV wall thickening.',
    medicalHistory: 'Progressive exertional dyspnoea and ankle swelling, intolerant to ramipril and bisoprolol due to dizziness. Prior bilateral carpal tunnel release and biceps tendon rupture.',
    clinicalExamination: 'BP 106/66 mmHg, HR 78 bpm, JVP +6 cm, mild peripheral oedema, soft S4.',
    clinicalVignette:
      'A 76-year-old man with prior bilateral carpal tunnel release and spontaneous biceps tendon rupture presents with HFpEF. His 12-lead ECG shows low limb-lead QRS voltage with pseudoinfarct Q waves in V1–V3, while echocardiography reveals concentric LV wall thickness of 17 mm, biatrial enlargement, and apical-sparing longitudinal strain ("cherry-on-top" bullseye pattern). Cardiac amyloidosis is strongly suspected. Before accepting a positive Grade 2–3 Tc-99m DPD/PYP/HMDP nuclear bone scintigraphy scan as a non-biopsy diagnosis of transthyretin cardiac amyloidosis (ATTR-CM), which laboratory evaluation is ABSOLUTELY MANDATORY to exclude light-chain (AL) amyloidosis, and what disease-modifying therapies improve survival once ATTR-CM is confirmed?',
    investigations: [
      { label: '12-lead ECG & TTE', value: 'Low QRS voltage + V1–V3 pseudoinfarct pattern; concentric LVH 17 mm with apical-sparing GLS bullseye', abnormal: true },
      { label: 'Red-flag extracardiac history', value: 'Bilateral carpal tunnel syndrome, lumbar spinal stenosis, spontaneous biceps tendon rupture', abnormal: true },
    ],
    options: [
      'Serum protein electrophoresis (SPEP) alone without immunofixation or free light chains is sufficient to rule out AL amyloidosis before starting tafamidis',
      'Mandatory complete monoclonal protein screen — Serum Free Light Chains (kappa/lambda ratio) PLUS Serum Immunofixation Electrophoresis (SIFE) PLUS Urine Immunofixation Electrophoresis (UIFE) — because up to 20% of AL amyloidosis patients show Grade 2–3 cardiac bone tracer uptake; only when ALL THREE monoclonal tests are negative does Grade 2–3 Tc-99m DPD/PYP/HMDP uptake confirm ATTR-CM (~99% specificity), followed by TTR genetic sequencing and targeted therapy with tafamidis (ATTR-ACT) or vutrisiran (HELIOS-B)',
      'Order Tc-99m bone scintigraphy alone without any blood/urine light-chain studies because Grade 3 myocardial uptake has 100% specificity for ATTR-CM regardless of AL status',
      'Perform immediate high-dose beta-blocker and digoxin loading because digoxin is uniquely safe and preferred in cardiac amyloidosis',
      'Initiate empirical bortezomib-daratumumab chemotherapy immediately after echocardiography without nuclear or haematological testing',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'The Gillmore non-biopsy diagnostic algorithm (ASNC/SCMR Consensus & 2023 ESC Cardiomyopathies Guidelines) has ONE ironclad rule: NEVER diagnose ATTR-CM by Tc-99m DPD/PYP/HMDP bone scintigraphy without FIRST ruling out light-chain (AL) amyloidosis using ALL THREE required assays: (1) Serum Free Light Chain (sFLC) assay (kappa/lambda ratio), (2) Serum Immunofixation Electrophoresis (SIFE), AND (3) Urine Immunofixation Electrophoresis (UIFE) — plain SPEP/UPEP misses >30% of AL clones! Why? Because >20% of AL amyloidosis cases produce false-positive Grade 2–3 cardiac uptake on bone scintigraphy, and missing AL amyloidosis (a haematological emergency with median survival <6 months if untreated) is fatal. ONLY when all three monoclonal assays are completely negative does Perugini Grade 2–3 myocardial uptake on SPECT-confirmed bone scintigraphy diagnose ATTR-CM with >99% specificity! Next, ALWAYS perform TTR genetic sequencing (to distinguish wild-type ATTRwt from hereditary ATTRv for family screening) and initiate disease-modifying therapy: TTR stabiliser TAFAMIDIS (ATTR-ACT: 30% reduction in all-cause mortality, HR 0.70; Class I) or RNA interference TTR silencer VUTRISIRAN (HELIOS-B: 28% reduction in all-cause death and recurrent CV events, HR 0.72).',
    incorrectOptionExplanations: {
      '0': 'Plain SPEP alone misses roughly a third of clonal light-chain disorders; ALL THREE tests (sFLC + SIFE + UIFE) are mandatory to exclude AL amyloidosis.',
      '2': 'Perugini Grade 2–3 bone scintigraphy uptake occurs in >20% of AL amyloidosis patients — specificity approaches 100% ONLY when monoclonal protein is excluded by negative sFLC + SIFE + UIFE.',
      '3': 'Digoxin binds avidly to amyloid fibrils causing severe local toxicity even at therapeutic serum levels (avoid/use extreme caution), and beta-blockers/ACEi are poorly tolerated due to fixed stroke volume and autonomic hypotension.',
      '4': 'Empirical chemotherapy without biopsy-proven AL amyloidosis exposes an ATTR-CM patient to severe unnecessary toxicity.',
    },
    pathophysiology:
      'Dissociation of tetrameric transthyretin (TTR) into misfolded amyloidogenic monomers leads to relentless extracellular myocardial fibril deposition, causing stiff pseudohypertrophy, fixed low stroke volume, conduction block, and atrial thromboembolism (mandating anticoagulation in AF regardless of CHA2DS2-VA score!).',
    clinicalReasoning:
      'Follow the 3-step ATTR-CM diagnostic chain flawlessly: (1) Red flags (carpal tunnel, spinal stenosis, biceps rupture, low ECG voltage vs thick echo walls, apical-sparing strain) -> (2) MUST do ALL THREE monoclonal screens (sFLC + SIFE + UIFE) + SPECT Tc-99m DPD/PYP/HMDP (if any monoclonal protein positive -> haematology + tissue/endomyocardial biopsy!) -> (3) Confirmed ATTR -> TTR gene test (ATTRwt vs ATTRv) + Tafamidis (ATTR-ACT) or Vutrisiran (HELIOS-B).',
    clinicalManagementImplications:
      'If atrial fibrillation develops in cardiac amyloidosis, initiate oral anticoagulation IMMEDIATELY regardless of CHA2DS2-VA score (Class I) due to severe atrial mechanical standstill and high LAA thrombus risk.',
    examinationPearl:
      'ATTR-CM non-biopsy rule: MUST rule out AL FIRST with ALL 3 tests (sFLC + SIFE + UIFE; NEVER SPEP alone!) + Grade 2–3 Tc-99m DPD/PYP/HMDP SPECT -> TTR gene test -> Tafamidis (ATTR-ACT) or Vutrisiran (HELIOS-B)!',
    commonExaminationTrap:
      'Relying on plain SPEP alone or diagnosing ATTR-CM from a positive PYP/DPD scan without excluding AL amyloidosis first.',
    guidelineIds: [
      { id: 'asnc-scmr-2019-amyloidosis-imaging', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-attr-act', 'trial-helios-b'],
    relatedModuleLinks: ['echo', 'cmr', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0163',
    batchId: 'phase-7a-batch-04',
    title: 'Cardiac MRI T2* iron quantification and urgent chelation in transfusion-dependent thalassaemia',
    category: 'Cardiomyopathies',
    subcategory: 'Secondary infiltrative cardiomyopathy — myocardial iron overload',
    learningObjective: 'Interpret myocardial CMR T2* thresholds (<20 ms overload, <10 ms severe high-risk overload) per Kirk et al. and initiate urgent intensified iron chelation before irreversible heart failure ensues.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '26-year-old man with transfusion-dependent beta-thalassaemia major undergoing routine annual cardiac surveillance.',
    medicalHistory: 'Receives packed red cell transfusions every 3 weeks since childhood; admits poor adherence to oral deferasirox over the past 18 months. Currently asymptomatic (NYHA class I) with normal exercise tolerance.',
    clinicalExamination: 'BP 114/68 mmHg, HR 74 bpm regular, normal heart sounds, clear lung fields, mild hepatomegaly.',
    clinicalVignette:
      'A 26-year-old asymptomatic man with transfusion-dependent beta-thalassaemia major and poor chelation adherence undergoes routine cardiac MRI for myocardial iron surveillance. His biventricular function is still normal (LVEF 61%, RVEF 58%), and serum ferritin is 1,850 ug/L. However, multi-echo gradient-echo CMR T2* mapping of the mid-interventricular septum measures a myocardial T2* value of 7.4 ms (normal >20 ms). Based on the landmark Kirk et al. CMR T2* prognostic cohort and SCMR/EACVI Parametric Mapping Consensus, what does a myocardial T2* of 7.4 ms signify, and what is the most appropriate immediate action?',
    investigations: [
      { label: 'Cardiac MRI cine & T2* mapping', value: 'LVEF 61% (preserved); mid-septal myocardial T2* = 7.4 ms (normal >20 ms, severe <10 ms)', abnormal: true },
      { label: 'Haematology & iron indices', value: 'Serum ferritin 1,850 ug/L; poor adherence to oral chelator', abnormal: true },
    ],
    options: [
      'Reassure the patient and repeat echocardiography in 2 years because preserved LVEF 61% excludes clinically significant myocardial siderosis',
      'Discontinue iron chelation because myocardial T2* <10 ms indicates iron deficiency rather than iron overload',
      'Severe myocardial iron overload (T2* <10 ms carries a ~160-fold relative risk of developing overt heart failure and ~50% 1-year HF risk if left unaddressed, even while LVEF remains normal); immediately initiate intensified combination iron chelation therapy (e.g., oral deferiprone plus continuous subcutaneous/IV deferoxamine) with close haematology-cardiology monitoring and repeat CMR T2* in 6 months',
      'Perform urgent endomyocardial biopsy before altering chelation because CMR T2* cannot reliably detect myocardial iron',
      'Use serum ferritin and liver iron concentration alone to guide cardiac chelation because cardiac iron always correlates linearly with serum ferritin',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Paramagnetic haemosiderin iron deposited inside cardiomyocytes creates local magnetic field inhomogeneities that accelerate T2* transverse signal decay — so LOWER T2* values mean HIGHER myocardial iron! Per the landmark Kirk et al. study (Circulation 2009, n = 652 thalassaemia major patients) and the SCMR/EACVI Parametric Mapping Consensus: (1) T2* >20 ms = normal (no cardiac iron); (2) T2* 10–20 ms = mild-to-moderate myocardial iron overload; (3) T2* <10 ms = SEVERE myocardial iron overload, conferring a staggering 160-fold relative risk (47% 1-year incidence!) of developing overt heart failure and a ~5-fold risk of life-threatening arrhythmias — even while resting LVEF is STILL COMPLETELY NORMAL (LVEF drops only very late, shortly before fulminant decompensation!). Importantly, serum ferritin and liver iron correlate POORLY with cardiac iron loading. A T2* of 7.4 ms demands URGENT intensified chelation (typically combination oral deferiprone — which has superior myocardial cell penetration — plus continuous deferoxamine) and repeat CMR T2* at 6 months, which dramatically improves survival.',
    incorrectOptionExplanations: {
      '0': 'LVEF remains preserved until myocardial iron toxicity is advanced and decompensation is imminent; waiting for LVEF to fall defeats the entire life-saving purpose of CMR T2* screening.',
      '1': 'T2* is INVERSELY related to iron concentration: higher iron speeds dephasing and LOWERS T2* (<10 ms = severe iron overload, NOT iron deficiency).',
      '3': 'CMR T2* is the non-invasive gold standard for myocardial iron quantification; endomyocardial biopsy is invasive, prone to sampling error, and unnecessary.',
      '4': 'Cardiac iron loading occurs via distinct L-type calcium channel uptake and correlates poorly with serum ferritin or hepatic iron concentration.',
    },
    pathophysiology:
      'When transferrin saturation exceeds 100%, toxic non-transferrin-bound iron (NTBI) enters cardiomyocytes via L-type calcium channels, generating Fenton-reaction reactive oxygen species that impair mitochondrial respiration and excitation-contraction coupling while shortening CMR T2* relaxation.',
    clinicalReasoning:
      'Remember the CMR T2* inverse iron scale cleanly: >20 ms = Normal; 10–20 ms = Mild-Moderate cardiac iron; <10 ms = SEVERE cardiac iron (Kirk et al.: RR 160 for heart failure within 1 year even with normal LVEF!) -> URGENT intensified chelation (deferiprone + deferoxamine) immediately!',
    clinicalManagementImplications:
      'Coordinate same-week haematology–cardiology review to intensify chelation, screen for arrhythmias with Holter monitoring, and repeat CMR T2* at 6 months to confirm rising T2* (>10 ms and ultimately >20 ms).',
    examinationPearl:
      'CMR T2* iron scale (INVERSE!): >20 ms normal; 10–20 ms moderate; <10 ms = SEVERE myocardial siderosis (Kirk et al.: ~47% 1-year HF risk even if LVEF is still 61%!) -> URGENT intensified chelation (deferiprone + deferoxamine)!',
    commonExaminationTrap:
      'Being falsely reassured by a normal LVEF of 61% or thinking higher T2* means more iron (lower T2* = MORE iron!).',
    guidelineIds: [
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-kirk-2009-t2star'],
    relatedModuleLinks: ['cmr', 'guidelines', 'trials'],
  }),
];
