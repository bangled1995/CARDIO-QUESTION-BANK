/**
 * Phase 7A General Cardiology Question Bank — Batch 9D (GC-0439 to GC-0450)
 * Categories: Hypertension (2), Pulmonary hypertension (1), Adult congenital heart disease (2),
 * Pericardial diseases and myocarditis (2), Aortic and peripheral vascular diseases (1),
 * Cardiovascular disease in pregnancy (1), Cardio-oncology (1), Infective endocarditis (1),
 * Cardiac emergencies and critical care (1).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_09D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0439',
    batchId: 'phase-7a-batch-09',
    title: 'Primary aldosteronism screening — aldosterone-to-renin ratio (ARR) interpretation and drug washout',
    category: 'Hypertension',
    subcategory: 'Secondary hypertension — primary aldosteronism diagnostic pathway',
    learningObjective: 'Screen patients with resistant hypertension, hypokalaemia, or adrenal incidentaloma using plasma aldosterone-to-renin ratio (ARR), recognise which antihypertensives cause false negatives/positives, and select non-interfering bridge agents (verapamil SR, hydralazine, doxazosin).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '48-year-old man with resistant hypertension (162/98 mmHg) and spontaneous mild hypokalaemia (3.2 mmol/L).',
    medicalHistory: 'Taking ramipril 10 mg, amlodipine 10 mg, indapamide 2.5 mg, and spironolactone 50 mg daily.',
    clinicalExamination: 'BP 162/98 mmHg, HR 72 bpm, no Cushingoid features, no abdominal bruits.',
    clinicalVignette:
      'A 48-year-old man with resistant hypertension and spontaneous hypokalaemia (K+ 3.2 mmol/L) is referred for primary aldosteronism screening. He currently takes ramipril, amlodipine, indapamide, and spironolactone 50 mg daily. Under the 2024 ESC Hypertension guidelines, what is the critical preparation required before measuring a reliable plasma aldosterone-to-renin ratio (ARR)?',
    investigations: [
      { label: 'Electrolytes & BP', value: 'BP 162/98 mmHg; serum K+ 3.2 mmol/L; eGFR 84 mL/min/1.73 m²', abnormal: true },
    ],
    options: [
      'Measure ARR immediately without correcting hypokalaemia or stopping spironolactone, as MRAs do not affect renin',
      'Correct hypokalaemia first and withdraw mineralocorticoid receptor antagonists (spironolactone) for at least 4 weeks (bridging BP with minimally interfering agents such as verapamil SR, doxazosin, or hydralazine if needed) before drawing morning seated ARR',
      'Proceed straight to adrenal venous sampling without biochemical confirmation',
      'Perform a 24-hour urine 5-HIAA assay as first-line screening for Conn syndrome',
      'Start high-dose beta-blocker monotherapy to suppress renin and eliminate false-positive ARR results',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Primary aldosteronism accounts for ~10–20% of resistant hypertension and is screened with morning seated plasma aldosterone-to-renin ratio (ARR). Two major confounders cause false-negative ARR results: (1) uncorrected hypokalaemia (which suppresses aldosterone secretion), and (2) mineralocorticoid receptor antagonists (spironolactone/eplerenone) or amiloride, which markedly disinhibit/elevate plasma renin for weeks. Therefore, potassium must be replete and MRAs stopped for >=4 weeks before testing, using minimally interfering antihypertensives (verapamil SR, doxazosin, prazosin, hydralazine) to keep BP controlled safely.',
    incorrectOptionExplanations: {
      '0': 'Spironolactone raises renin markedly (causing false-negative ARR), and hypokalaemia suppresses aldosterone secretion.',
      '2': 'Adrenal venous sampling (AVS) is strictly reserved for subtype lateralisation AFTER biochemical diagnosis is confirmed and only if the patient is a surgical candidate.',
      '3': 'Urine 5-HIAA screens for carcinoid syndrome, not primary aldosteronism.',
      '4': 'Beta-blockers suppress renin far more than aldosterone, causing FALSE-POSITIVE (not fewer) ARR elevations.',
    },
    pathophysiology:
      'Autonomous adrenal aldosterone excess expands intravascular volume, suppresses juxtaglomerular renin release, and drives distal nephron Na+ reabsorption/K+ wasting; MRAs block this feedback and falsely elevate renin.',
    clinicalReasoning:
      'Resistant HTN + hypokalaemia -> screen with ARR -> FIRST correct K+ and stop spironolactone >=4 weeks (bridge with verapamil SR / doxazosin / hydralazine).',
    clinicalManagementImplications:
      'Confirm elevated ARR with saline infusion or oral sodium loading test, then CT adrenals and AVS if surgery is desired.',
    examinationPearl:
      'ARR preparation: Correct K+ and stop spironolactone/eplerenone >=4 weeks! Minimal-interference bridge drugs: Verapamil SR, Doxazosin, Hydralazine. Beta-blockers -> false POSITIVE; MRAs/ACEi/diuretics -> false NEGATIVE.',
    commonExaminationTrap:
      'Drawing an ARR while the patient is still taking spironolactone or remains hypokalaemic, producing a false-negative screen.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0440',
    batchId: 'phase-7a-batch-09',
    title: '2024 ESC Hypertension Guidelines — elevated BP category and systolic BP target 120–129 mmHg',
    category: 'Hypertension',
    subcategory: 'Blood pressure classification and contemporary treatment targets',
    learningObjective: 'Apply the 2024 ESC Hypertension Guidelines introducing the "Elevated BP" category (120–139 / 70–89 mmHg) and targeting treated systolic BP of 120–129 mmHg in most treated adults if well tolerated (ALARA principle if not tolerated).',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old man with established chronic coronary syndrome and office BP 136/82 mmHg.',
    medicalHistory: 'Prior PCI 2 years ago; currently taking aspirin, atorvastatin 80 mg, and bisoprolol 5 mg; home BP averages 134/80 mmHg.',
    clinicalExamination: 'BP 136/82 mmHg seated, HR 62 bpm, no orthostatic hypotension.',
    clinicalVignette:
      'A 62-year-old man with established coronary artery disease (high cardiovascular risk) has reproducible office BP 136/82 mmHg and home BP 134/80 mmHg despite lifestyle optimisation over 3 months. Under the 2024 ESC Guidelines for the Management of Elevated Blood Pressure and Hypertension, how is his BP classified and what is the recommended systolic BP treatment target?',
    investigations: [
      { label: 'Home BP Monitoring', value: '7-day average 134/80 mmHg (office 136/82 mmHg)', abnormal: true },
    ],
    options: [
      'Classified as "Normal BP"; no antihypertensive pharmacotherapy is ever indicated below 140/90 mmHg',
      'Classified as "Elevated BP" (120–139 / 70–89 mmHg); because he has established CVD with BP >=130/80 mmHg after 3 months of lifestyle measures, initiate BP-lowering drug therapy targeting systolic BP 120–129 mmHg (if tolerated)',
      'Classified as "Stage 3 Hypertension"; target systolic BP strictly below 100 mmHg',
      'Initiate pharmacotherapy but keep systolic BP strictly between 135 and 145 mmHg to prevent coronary hypoperfusion',
      'Defer all BP treatment until systolic BP exceeds 160 mmHg because he is over 60 years old',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'The 2024 ESC Hypertension Guidelines simplified BP classification into three categories: Non-elevated BP (<120/70 mmHg), Elevated BP (120–139 / 70–89 mmHg), and Hypertension (>=140/90 mmHg). In patients with Elevated BP AND sufficiently high cardiovascular risk (including established CVD, moderate-to-severe CKD, diabetes, familial hypercholesterolaemia, or SCORE2 >=10%) whose BP remains >=130/80 mmHg after 3 months of lifestyle measures, drug therapy is Class I recommended. For most treated adults, the 2024 ESC guidelines recommend a unified systolic BP target of 120–129 mmHg (provided treatment is well tolerated; otherwise "as low as reasonably achievable" — ALARA).',
    incorrectOptionExplanations: {
      '0': 'Under 2024 ESC guidelines, 136/82 mmHg is Elevated BP, and drug therapy is Class I indicated at >=130/80 mmHg in established CVD.',
      '2': '136/82 mmHg is not Stage 3 hypertension, and targeting <100 mmHg increases syncope and AKI risk.',
      '3': 'Targeting 135–145 mmHg leaves substantial preventable stroke and CV risk compared with 120–129 mmHg (SPRINT, STEP, BPLTTC).',
      '4': 'Chronological age >60 alone is never a reason to withhold treatment until 160 mmHg in fit adults with CVD.',
    },
    pathophysiology:
      'The log-linear relationship between systolic BP and cardiovascular events extends continuously down to ~120 mmHg, especially in high-risk patients with established atherosclerosis.',
    clinicalReasoning:
      '2024 ESC HTN: 136/82 mmHg = Elevated BP + established CVD (>=130/80 after lifestyle) -> start antihypertensive (e.g., ACEi/ARB) -> target SBP 120–129 mmHg if tolerated.',
    clinicalManagementImplications:
      'Initiate an ACE inhibitor or ARB (offering dual CAD and BP protection) and review home BP and renal function in 4 weeks.',
    examinationPearl:
      '2024 ESC HTN categories: Non-elevated (<120/70), Elevated (120–139/70–89), Hypertension (>=140/90). Treated SBP target for most adults: 120–129 mmHg (if tolerated; otherwise ALARA)!',
    commonExaminationTrap:
      'Applying outdated 2018 ESC thresholds (<140/90 first) instead of the 2024 ESC Elevated BP drug threshold (>=130/80 in high-risk CVD) and 120–129 mmHg target.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-sprint', 'trial-step'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0441',
    batchId: 'phase-7a-batch-09',
    title: 'Chronic thromboembolic pulmonary hypertension (CTEPH) — V/Q screening and pulmonary endarterectomy (PEA)',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 4 pulmonary hypertension — diagnosis and curative surgery',
    learningObjective: 'Identify ventilation/perfusion (V/Q) scintigraphy as the Class I first-line screening test to exclude CTEPH in unexplained pre-capillary PH, and recognise surgical pulmonary endarterectomy (PEA) at an expert centre as the Class I potentially curative treatment of choice for operable disease.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '57-year-old man with progressive exertional dyspnoea 14 months after an unprovoked pulmonary embolism.',
    medicalHistory: 'Completed 6 months of apixaban after PE; dyspnoea worsened over the last 6 months (WHO FC III).',
    clinicalExamination: 'BP 118/74 mmHg, HR 84 bpm, loud P2, mild pedal oedema, SpO2 93% on room air.',
    clinicalVignette:
      'A 57-year-old man with persistent dyspnoea 14 months after acute PE has right heart catheterisation showing mPAP 44 mmHg, PAWP 9 mmHg, and PVR 7.8 WU (pre-capillary PH). A planar ventilation/perfusion (V/Q) scan demonstrates multiple large bilateral mismatched segmental perfusion defects, and pulmonary angiography confirms proximal organised thromboembolic webs in both main/lobar pulmonary arteries. What is the Class I treatment of choice?',
    investigations: [
      { label: 'Right Heart Catheterisation', value: 'mPAP 44 mmHg, PAWP 9 mmHg, PVR 7.8 WU (pre-capillary PH)', abnormal: true },
      { label: 'V/Q Scan & Pulmonary Angio', value: 'Multiple mismatched perfusion defects; proximal main/lobar chronic thromboembolic webs', abnormal: true },
    ],
    options: [
      'Lifelong anticoagulation plus upfront surgical pulmonary endarterectomy (PEA) after multidisciplinary CTEPH team operability assessment',
      'Riociguat monotherapy without surgical evaluation because medical therapy cures proximal CTEPH',
      'Systemic thrombolysis with tenecteplase to dissolve the 14-month-old fibrotic webs',
      'Dual endothelin receptor antagonist plus prostacyclin therapy and stop anticoagulation',
      'Balloon pulmonary angioplasty alone as first-line over PEA for proximal main pulmonary artery disease',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In CTEPH (Group 4 PH), V/Q scanning is the Class I screening test of choice (far higher sensitivity than standard CTPA for chronic distal/segmental webs). Once confirmed after >=3 months of effective anticoagulation, ALL patients require lifelong therapeutic anticoagulation AND evaluation by a dedicated multidisciplinary CTEPH team. For operable proximal/lobar disease, surgical pulmonary endarterectomy (PEA) under deep hypothermic circulatory arrest at an expert centre is the Class I, Level B treatment of choice and the only potentially curative intervention. Riociguat (CHEST-1) and balloon pulmonary angioplasty (BPA) are reserved for inoperable CTEPH or persistent/recurrent PH after PEA.',
    incorrectOptionExplanations: {
      '1': 'Riociguat improves haemodynamics/6MWD in inoperable or persistent post-PEA CTEPH (CHEST-1), but NEVER replaces potentially curative PEA in operable disease.',
      '2': 'Organised chronic thromboembolic webs are fibrotic endothelialised tissue and do not lyse with thrombolytics.',
      '3': 'Lifelong anticoagulation is mandatory in CTEPH, and PAH drugs never replace surgical evaluation in operable CTEPH.',
      '4': 'BPA targets distal subsegmental/inoperable lesions or residual post-PEA disease; PEA is first-line for proximal operable disease.',
    },
    pathophysiology:
      'Incomplete resolution of pulmonary emboli leads to fibrotic intraluminal webs and bands causing fixed proximal pulmonary vascular obstruction and secondary distal microvasculopathy.',
    clinicalReasoning:
      'Post-PE pre-capillary PH + mismatched V/Q defects + proximal organised webs = operable CTEPH -> lifelong OAC + Class I surgical pulmonary endarterectomy (PEA).',
    clinicalManagementImplications:
      'Restart lifelong therapeutic anticoagulation (VKA is traditionally preferred in antiphospholipid syndrome) and refer urgently to an accredited national CTEPH PEA surgical team.',
    examinationPearl:
      'CTEPH rules (2022 ESC/ERS PH): Screen with V/Q scan (Class I, higher sensitivity than CTPA); lifelong OAC; Class I first-line treatment for operable disease = Pulmonary Endarterectomy (PEA); inoperable/persistent -> Riociguat (CHEST-1) + BPA.',
    commonExaminationTrap:
      'Starting medical vasodilators or BPA without referring operable proximal CTEPH for curative pulmonary endarterectomy.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-chest-1'],
    relatedModuleLinks: ['haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0442',
    batchId: 'phase-7a-batch-09',
    title: 'Repaired tetralogy of Fallot — indications for pulmonary valve replacement (PVR) in asymptomatic severe PR',
    category: 'Adult congenital heart disease',
    subcategory: 'Tetralogy of Fallot — CMR volumetric thresholds for pulmonary valve replacement',
    learningObjective: 'Apply 2020 ESC ACHD guidelines for pulmonary valve replacement in repaired tetralogy of Fallot with severe free pulmonary regurgitation, recognising CMR RVEDVi >=160 mL/m² or RVESVi >=80 mL/m² as Class IIa triggers in asymptomatic patients.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '29-year-old asymptomatic man who underwent transannular patch repair of tetralogy of Fallot at age 10 months.',
    medicalHistory: 'Normal exercise tolerance (NYHA I), QRS duration 154 ms (RBBB), no sustained arrhythmias on Holter.',
    clinicalExamination: 'BP 118/72 mmHg, HR 68 bpm, soft early diastolic pulmonary regurgitation murmur, clear lungs.',
    clinicalVignette:
      'A 29-year-old asymptomatic man with childhood transannular patch repair of tetralogy of Fallot undergoes surveillance cardiac MRI. CMR reveals severe free pulmonary regurgitation (regurgitant fraction 48%), progressive RV dilatation with indexed RV end-diastolic volume (RVEDVi) 168 mL/m², indexed RV end-systolic volume (RVESVi) 86 mL/m², RVEF 49%, and preserved LVEF 58%. Under the 2020 ESC Adult Congenital Heart Disease guidelines, what is the most appropriate management?',
    investigations: [
      { label: 'Surveillance CMR', value: 'PR fraction 48%; RVEDVi 168 mL/m²; RVESVi 86 mL/m²; RVEF 49%; LVEF 58%', abnormal: true },
      { label: '12-Lead ECG', value: 'Sinus rhythm, RBBB, QRS 154 ms', abnormal: true },
    ],
    options: [
      'Defer intervention until he develops overt NYHA class IV right heart failure',
      'Consider elective pulmonary valve replacement (surgical or transcatheter depending on RVOT anatomy; Class IIa) now because CMR RV volumes exceed ESC thresholds (RVEDVi >=160 mL/m² and RVESVi >=80 mL/m²) for irreversible RV remodelling',
      'Implant a prophylactic dual-chamber ICD immediately without addressing pulmonary regurgitation',
      'Start high-dose sildenafil to reverse chronic pulmonary regurgitation',
      'Perform percutaneous closure of a residual VSD even though no shunt exists',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Chronic free pulmonary regurgitation after transannular patch repair of tetralogy of Fallot causes progressive RV volume overload, RV fibrosis, exercise intolerance, and ventricular arrhythmias. While symptomatic severe PR is a Class I indication for PVR, waiting for symptoms risks irreversible RV dysfunction. The 2020 ESC ACHD guidelines recommend considering PVR (Class IIa, Level C) in asymptomatic patients with severe PR when progressive RV dilatation reaches RVEDVi >=160 mL/m² OR RVESVi >=80 mL/m², progressive RV systolic dysfunction, progressive >=moderate TR, RVOT obstruction (RVSP >80 mmHg), or declining objective exercise capacity.',
    incorrectOptionExplanations: {
      '0': 'Waiting until severe RV failure occurs prevents post-PVR normalisation of RV volumes and carries worse long-term survival.',
      '2': 'He lacks Class I primary prevention ICD indications (QRS <180 ms, preserved LVEF, no NSVT/inducible VT); addressing the underlying haemodynamic lesion with PVR is the priority.',
      '3': 'Pulmonary vasodilators do not correct mechanical valvular regurgitation.',
      '4': 'There is no residual VSD in this scenario.',
    },
    pathophysiology:
      'Chronic severe diastolic regurgitant volume stretches the RV beyond its compensatory threshold (RVEDVi >=160 / RVESVi >=80 mL/m²), after which surgical/transcatheter PVR can no longer normalise RV size.',
    clinicalReasoning:
      'Asymptomatic repaired TOF + severe PR (48%) + CMR RVEDVi 168 (>=160) & RVESVi 86 (>=80) -> Class IIa indication for timely PVR before irreversible RV remodelling.',
    clinicalManagementImplications:
      'Discuss at an ACHD Heart Team meeting to select surgical versus transcatheter PVR based on RVOT geometry and coronary artery proximity.',
    examinationPearl:
      '2020 ESC ACHD asymptomatic repaired TOF PVR CMR triggers (Class IIa): RVEDVi >=160 mL/m² OR RVESVi >=80 mL/m² (normalisation becomes unlikely if delayed much beyond this!).',
    commonExaminationTrap:
      'Delaying PVR in asymptomatic repaired TOF simply because the patient feels well despite RVEDVi >=160 mL/m² and RVESVi >=80 mL/m².',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0443',
    batchId: 'phase-7a-batch-09',
    title: 'Secundum atrial septal defect (ASD) — contraindication to closure in Eisenmenger physiology / severe PVR',
    category: 'Adult congenital heart disease',
    subcategory: 'Atrial septal defect — pulmonary vascular resistance thresholds for closure',
    learningObjective: 'Apply 2020 ESC ACHD haemodynamic thresholds for ASD closure: Class I if RV volume overload with PVR <3 WU, consider fenestrated/treat-and-repair only in carefully selected PVR 3–5 WU with net L->R shunt, and Class III (HARM / CONTRAINDICATED) in Eisenmenger physiology or PVR >=5 WU despite PAH therapy.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '41-year-old woman with an unrepaired large secundum ASD presenting with exertional cyanosis and clubbing.',
    medicalHistory: 'Known congenital heart murmur since adolescence; progressive dyspnoea and blue lips on exertion.',
    clinicalExamination: 'SpO2 85% at rest (drops to 76% walking), digital clubbing, loud palpable P2, right ventricular heave.',
    clinicalVignette:
      'A 41-year-old woman with a large 28 mm secundum ASD presents with resting cyanosis (SpO2 85%) and clubbing. Right heart catheterisation reveals mPAP 62 mmHg, PAWP 10 mmHg, PVR 11.4 Wood units, and bidirectional predominantly right-to-left shunting (Qp:Qs 0.8) despite targeted PAH therapy. Under the 2020 ESC ACHD guidelines, what is the rule regarding ASD device or surgical closure?',
    investigations: [
      { label: 'Right Heart Catheterisation', value: 'mPAP 62 mmHg, PVR 11.4 WU, Qp:Qs 0.8 (net R->L shunt); SpO2 85%', abnormal: true },
    ],
    options: [
      'Urgent percutaneous Amplatzer device closure to eliminate cyanosis immediately',
      'ASD closure is STRICTLY CONTRAINDICATED (Class III, Harm) in Eisenmenger physiology / PVR >=5 WU with net right-to-left shunting because closing the pop-off shunt precipitates acute fatal right ventricular failure; manage medically with targeted PAH therapy',
      'Surgical patch closure is preferred over device closure whenever PVR exceeds 10 WU',
      'Perform routine therapeutic phlebotomy weekly to reduce haematocrit below 45%',
      'Start high-dose beta-blockers and perform immediate exercise stress testing',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In Eisenmenger physiology (severe irreversible pulmonary vascular disease with PVR >=5 WU and right-to-left shunting), the septal defect functions as a crucial haemodynamic "pop-off" valve preserving left ventricular preload and cardiac output at the expense of desaturation. Closing an ASD when PVR >=5 WU despite PAH therapy or in Eisenmenger syndrome is Class III (Harm) in the 2020 ESC ACHD guidelines because it acutely removes RV decompression, causing catastrophic low-output right ventricular failure and death. Management focuses on specialist ACHD-PH care and targeted PAH vasodilators (e.g., bosentan/macitentan, sildenafil).',
    incorrectOptionExplanations: {
      '0': 'Closing an Eisenmenger ASD triggers acute right ventricular collapse and sudden death (Class III Harm).',
      '2': 'Both surgical and percutaneous closure are strictly contraindicated when PVR >=5 WU persists despite PAH therapy.',
      '3': 'Routine phlebotomy in cyanotic ACHD causes iron deficiency, microcytosis, and increased hyperviscosity/stroke risk; phlebotomy is reserved only for severe symptomatic hyperviscosity with Hct >65% after ruling out dehydration and iron deficiency.',
      '4': 'High-dose beta-blockers can blunt compensatory chronotropy and worsen low-output RV failure.',
    },
    pathophysiology:
      'Fixed suprasystemic pulmonary vascular resistance prevents adequate forward transpulmonary flow; the right-to-left atrial shunt sustains systemic cardiac output, so sealing it traps volume in the failing RV.',
    clinicalReasoning:
      'Secundum ASD + SpO2 85% + PVR 11.4 WU + Qp:Qs 0.8 = Eisenmenger syndrome -> ASD closure is CLASS III HARM -> treat with specialist PAH vasodilator therapy.',
    clinicalManagementImplications:
      'Refer to an ACHD–Pulmonary Hypertension centre for targeted PAH therapy, avoid dehydration/air emboli (use IV air filters), and counsel against pregnancy (mWHO Class IV).',
    examinationPearl:
      '2020 ESC ACHD ASD closure PVR rules: PVR <3 WU = Class I closure; PVR 3–5 WU with Qp:Qs >1.5 = Class IIb; PVR >=5 WU despite PAH therapy or Eisenmenger = CLASS III CONTRAINDICATED!',
    commonExaminationTrap:
      'Attempting to close a large ASD to "fix cyanosis" in Eisenmenger syndrome, or ordering routine phlebotomy for secondary erythrocytosis.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0444',
    batchId: 'phase-7a-batch-09',
    title: 'Colchicine-resistant corticosteroid-dependent recurrent pericarditis — IL-1 blockers (anakinra / rilonacept)',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Recurrent pericarditis — interleukin-1 inhibition for autoinflammatory phenotype',
    learningObjective: 'Recognise the autoinflammatory recurrent pericarditis phenotype (high CRP, fever, serositis) that is refractory to NSAIDs + colchicine and dependent on corticosteroids, and select anti-IL-1 agents (anakinra or rilonacept) as targeted therapy per 2025 ESC Myo-Pericardial guidelines.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '44-year-old woman with her fourth episode of idiopathic recurrent pericarditis over 14 months.',
    medicalHistory: 'Each recurrence features sharp pleuritic chest pain, fever 38.4°C, hs-CRP 118 mg/L, and small pericardial effusion whenever prednisolone is tapered below 15 mg/day despite full-dose ibuprofen and colchicine.',
    clinicalExamination: 'BP 122/74 mmHg, HR 96 bpm, audible pericardial friction rub, no pulsus paradoxus.',
    clinicalVignette:
      'A 44-year-old woman experiences her fourth flare of idiopathic recurrent pericarditis with fever (38.4°C), hs-CRP 118 mg/L, and pericardial thickening/LGE on CMR whenever prednisolone is tapered below 15 mg/day despite uninterrupted colchicine 0.5 mg twice daily and high-dose ibuprofen. Tuberculosis and malignancy have been excluded. Under the 2025 ESC Myocarditis and Pericarditis guidelines, which third-line therapy provides rapid, steroid-sparing remission?',
    investigations: [
      { label: 'Inflammatory Profile', value: 'hs-CRP 118 mg/L; fever 38.4°C; QuantiFERON negative', abnormal: true },
      { label: 'Cardiac MRI', value: 'Intense circumferential pericardial LGE and oedema (active inflammation), no constriction', abnormal: true },
    ],
    options: [
      'Double prednisolone permanently to 60 mg daily for 2 years',
      'Interleukin-1 blockade (anakinra or rilonacept) targeting NLRP3/IL-1 autoinflammation to achieve rapid remission and enable safe corticosteroid withdrawal',
      'Immediate total pericardiectomy while the pericardium is acutely inflamed without prior medical escalation',
      'Discontinue colchicine and initiate oral warfarin',
      'Start cyclophosphamide plus high-dose amiodarone',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Recurrent pericarditis with marked CRP elevation, fever, and serositis represents an IL-1-driven autoinflammatory syndrome mediated by NLRP3 inflammasome activation. In patients with colchicine-resistant, corticosteroid-dependent recurrent pericarditis (especially with elevated CRP and intense pericardial LGE on CMR), the 2025 ESC Myocarditis and Pericarditis guidelines recommend targeted anti-IL-1 therapy (anakinra in AIRTRIP or rilonacept in RHAPSODY) to rapidly resolve pain/inflammation, prevent recurrences (>80–90% relative risk reduction), and allow complete steroid tapering. Screen for latent TB prior to initiation.',
    incorrectOptionExplanations: {
      '0': 'High-dose corticosteroids actually INCREASE the risk of further pericarditis recurrences and cause severe Cushingoid toxicity.',
      '2': 'Pericardiectomy is a last-resort option for refractory chronic constrictive or truly refractory recurrent pericarditis after failure of targeted anti-IL-1 therapy.',
      '3': 'Anticoagulation increases haemorrhagic pericardial effusion/tamponade risk and treats neither pain nor inflammation.',
      '4': 'Cyclophosphamide and amiodarone have no role in idiopathic recurrent pericarditis.',
    },
    pathophysiology:
      'Pericardial injury activates the NLRP3 inflammasome, releasing IL-1alpha and IL-1beta that perpetuate self-sustaining serosal inflammation; IL-1 receptor/trap blockade breaks the inflammatory cycle directly.',
    clinicalReasoning:
      'Colchicine-resistant, steroid-dependent recurrent pericarditis + high CRP (118 mg/L) + pericardial LGE -> autoinflammatory phenotype -> IL-1 blockade (anakinra / rilonacept) per 2025 ESC.',
    clinicalManagementImplications:
      'Verify negative latent TB/viral hepatitis screening, initiate anakinra or rilonacept, and taper prednisolone smoothly to zero.',
    examinationPearl:
      'Colchicine-resistant, steroid-dependent recurrent pericarditis with high CRP/fever (autoinflammatory phenotype) -> IL-1 blockers (anakinra / rilonacept) achieve rapid steroid-free remission!',
    commonExaminationTrap:
      'Escalating prednisolone to high doses (which worsens recurrence rates) or rushing to pericardiectomy before trying anti-IL-1 therapy.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0445',
    batchId: 'phase-7a-batch-09',
    title: 'Giant-cell myocarditis — urgent endomyocardial biopsy and aggressive combination immunosuppression',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Fulminant myocarditis — high-risk histology requiring endomyocardial biopsy',
    learningObjective: 'Recognise the red-flag presentation of giant-cell myocarditis (rapidly progressive fulminant heart failure with refractory ventricular arrhythmias and/or high-grade AV block failing to respond to initial support) demanding urgent endomyocardial biopsy (EMB) and prompt multi-agent immunosuppression.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '47-year-old previously healthy man with autoimmune thyroiditis presenting with rapidly worsening biventricular failure and electrical storm.',
    medicalHistory: '5 days of dyspnoea escalating to cardiogenic shock; coronary angiography completely normal.',
    clinicalExamination: 'BP 86/54 mmHg on noradrenaline, HR 110 bpm with intermittent complete heart block and recurrent polymorphic VT.',
    clinicalVignette:
      'A 47-year-old man with Hashimoto thyroiditis develops rapidly deteriorating biventricular cardiogenic shock (LVEF plummeted from 45% to 18% in 48 hours), intermittent complete AV block, and recurrent sustained ventricular tachycardia despite normal coronary arteries. Under the 2025 ESC Myocarditis and Pericarditis guidelines, what is the critical next diagnostic step to guide life-saving therapy?',
    investigations: [
      { label: 'Coronary Angiogram & TTE', value: 'Normal coronary arteries; LVEF 18% with biventricular dilatation and thick oedematous walls', abnormal: true },
      { label: 'Telemetry', value: 'Intermittent complete heart block + recurrent sustained monomorphic/polymorphic VT', abnormal: true },
    ],
    options: [
      'Routine outpatient CMR in 6 weeks after empirical NSAID therapy',
      'Urgent endomyocardial biopsy (EMB) alongside mechanical circulatory support readiness to rapidly diagnose giant-cell or eosinophilic myocarditis and initiate prompt aggressive multi-agent immunosuppression (high-dose IV corticosteroids + calcineurin inhibitor/antimetabolite)',
      'Withhold all immunosuppression indefinitely because every myocarditis is purely viral',
      'Prescribe oral colchicine and ibuprofen monotherapy and observe on a general ward',
      'Perform immediate permanent single-chamber pacemaker implantation and discharge',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Fulminant myocarditis accompanied by haemodynamic compromise/cardiogenic shock, new high-grade AV block, or refractory ventricular arrhythmias is a Class I indication for URGENT endomyocardial biopsy (EMB) under the 2025 ESC Myocarditis and Pericarditis guidelines. This triad (especially with autoimmune comorbidity) strongly suggests GIANT-CELL MYOCARDITIS (or necrotising eosinophilic myocarditis / cardiac sarcoidosis). Without early histological diagnosis and aggressive combination immunosuppression (high-dose IV methylprednisolone plus ciclosporin/tacrolimus and often azathioprine/mycophenolate or ATG) alongside MCS/transplant bridging, untreated giant-cell myocarditis has >80% 1-year death or transplant mortality.',
    incorrectOptionExplanations: {
      '0': 'Unstable cardiogenic shock with electrical storm cannot wait for elective outpatient CMR; histological diagnosis via EMB is urgently required.',
      '2': 'Giant-cell and eosinophilic myocarditis are fatal without prompt aggressive immunosuppression.',
      '3': 'NSAIDs are contraindicated in acute myocarditis (worsen myocardial inflammation/mortality in animal models) and wholly inadequate in shock.',
      '4': 'Discharging an unstable patient with fulminant myocarditis and VT storm is catastrophic.',
    },
    pathophysiology:
      'T-lymphocyte-mediated necrotising myocardial inflammation with multinucleated giant cells destroys both working myocardium and the His-Purkinje conduction system rapidly.',
    clinicalReasoning:
      'Fulminant shock + normal coronaries + high-grade AV block + refractory VT -> classic giant-cell myocarditis red flag -> URGENT EMB (Class I) + early multi-agent immunosuppression + MCS/transplant centre.',
    clinicalManagementImplications:
      'Transfer to a tertiary transplant/MCS hub, perform urgent EMB, initiate guideline immunosuppression immediately upon histological confirmation, and evaluate early for VA-ECMO/Impella or urgent heart transplant listing.',
    examinationPearl:
      'Class I urgent EMB red flags in myocarditis: fulminant cardiogenic shock + new high-grade AV block + refractory ventricular arrhythmias -> think GIANT-CELL MYOCARDITIS (treat with steroids + ciclosporin/tacrolimus; avoid NSAIDs!).',
    commonExaminationTrap:
      'Deferring endomyocardial biopsy in unstable fulminant myocarditis with AV block/VT storm, or giving NSAIDs.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0446',
    batchId: 'phase-7a-batch-09',
    title: 'Dual pathway inhibition (low-dose rivaroxaban 2.5 mg BD + aspirin) in symptomatic peripheral artery disease — COMPASS',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Chronic limb-threatening and symptomatic PAD antithrombotic therapy',
    learningObjective: 'Apply the COMPASS trial and 2024 ESC PAAD / 2024 ACC/AHA PAD guidelines endorsing low-dose rivaroxaban 2.5 mg twice daily plus aspirin 100 mg daily in high-ischaemic-risk, low-bleeding-risk symptomatic PAD to reduce both MACE and major adverse limb events (MALE) including amputation.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '67-year-old man with symptomatic femoropopliteal claudication (ABI 0.68) and concomitant stable coronary artery disease.',
    medicalHistory: 'Prior NSTEMI 4 years ago; eGFR 68 mL/min/1.73 m², no history of major bleeding, no atrial fibrillation; taking aspirin 100 mg, atorvastatin 80 mg, ramipril 10 mg.',
    clinicalExamination: 'BP 126/74 mmHg, diminished bilateral dorsalis pedis pulses, ABI 0.68 left / 0.74 right.',
    clinicalVignette:
      'A 67-year-old man with symptomatic peripheral artery disease (ABI 0.68, lifestyle-limiting claudication) and concomitant chronic coronary artery disease has low bleeding risk (eGFR 68 mL/min/1.73 m², no prior haemorrhage) and takes aspirin 100 mg plus high-intensity statin. Based on the COMPASS trial and 2024 ESC PAAD / 2024 ACC/AHA PAD guidelines, which antithrombotic upgrade significantly reduces BOTH major adverse cardiovascular events (MACE) and major adverse limb events (MALE, including major amputation)?',
    investigations: [
      { label: 'Ankle-Brachial Index', value: 'Left ABI 0.68, Right ABI 0.74 (symptomatic PAD + polyvascular CAD)', abnormal: true },
    ],
    options: [
      'Add full-dose warfarin targeting INR 2.5–3.5 to aspirin',
      'Add low-dose vascular-dose rivaroxaban 2.5 mg twice daily to aspirin 100 mg daily (dual pathway inhibition — COMPASS regimen)',
      'Switch aspirin to rivaroxaban 20 mg once daily monotherapy',
      'Add prasugrel 10 mg daily plus apixaban 5 mg twice daily',
      'Stop all antiplatelet therapy and prescribe cilostazol alone',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the landmark COMPASS trial (NEJM 2017; PAD subgroup Lancet 2018), dual pathway inhibition with vascular-dose rivaroxaban 2.5 mg twice daily plus aspirin 100 mg once daily significantly reduced MACE by 24% overall (28% in PAD) and cut major adverse limb events (MALE) by 46% — including a ~70% reduction in major amputation — compared with aspirin alone, with an acceptable increase in non-fatal major bleeding and no increase in fatal or intracranial haemorrhage. Both the 2024 ESC PAAD guidelines (Class IIa, Level A) and 2024 ACC/AHA PAD guidelines (Class I, Level A) endorse rivaroxaban 2.5 mg BD + low-dose aspirin in symptomatic PAD without high bleeding risk.',
    incorrectOptionExplanations: {
      '0': 'Full-dose warfarin plus aspirin caused excessive life-threatening bleeding without net benefit in the WAVE trial (Class III Harm).',
      '2': 'Full-dose rivaroxaban 20 mg is for AF/VTE, not vascular dual pathway inhibition; rivaroxaban 5 mg BD alone in COMPASS was inferior to 2.5 mg BD + aspirin.',
      '3': 'Full-dose DOAC plus potent P2Y12 inhibitor without indication causes severe bleeding.',
      '4': 'Cilostazol improves walking distance symptomatically (contraindicated in HF) but does NOT replace antithrombotic protection against MACE/MALE.',
    },
    pathophysiology:
      'Concurrent inhibition of platelet COX-1 (aspirin) and thrombin-mediated fibrin/PAR-1 platelet activation (low-dose Factor Xa inhibitor) synergistically reduces both coronary and peripheral arterial thrombosis.',
    clinicalReasoning:
      'Symptomatic PAD + polyvascular CAD + low bleeding risk -> COMPASS dual pathway inhibition (rivaroxaban 2.5 mg BD + aspirin 100 mg OD) -> cuts MACE and MALE/amputation.',
    clinicalManagementImplications:
      'Initiate rivaroxaban 2.5 mg BD with aspirin 100 mg OD alongside supervised exercise therapy, smoking cessation, and LDL-C <1.4 mmol/L.',
    examinationPearl:
      'COMPASS regimen for symptomatic PAD / polyvascular ASCVD (low bleeding risk): Rivaroxaban 2.5 mg BD + Aspirin 100 mg OD -> reduces MACE (-24% to -28%), MALE (-46%), and major amputation (-70%)!',
    commonExaminationTrap:
      'Confusing vascular-dose rivaroxaban (2.5 mg BD + aspirin) with AF-dose rivaroxaban (20 mg OD) or prescribing warfarin + aspirin (harmful in WAVE).',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2024-pad', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-compass'],
    relatedModuleLinks: ['trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0447',
    batchId: 'phase-7a-batch-09',
    title: 'Peripartum cardiomyopathy (PPCM) — safe lactation/HF therapy and subsequent pregnancy risk counselling',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Peripartum cardiomyopathy management and future pregnancy risk',
    learningObjective: 'Distinguish safe postpartum/lactation heart failure pharmacotherapy (enalapril/captopril, metoprolol, hydralazine) from teratogenic/unsafe drugs, and counsel accurately that persistent LV dysfunction (LVEF <50–55%) carries a very high risk of relapse and mortality in subsequent pregnancies (mWHO Class IV if LVEF <30% or persistent dysfunction).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '31-year-old woman 3 weeks postpartum presenting with orthopnoea, bilateral crackles, and newly reduced LVEF 28%.',
    medicalHistory: 'Uncomplicated twin vaginal delivery 3 weeks ago; no prior cardiac history; currently breastfeeding.',
    clinicalExamination: 'BP 108/68 mmHg, HR 104 bpm, JVP +7 cm, S3 gallop, bibasal crackles, ankle oedema.',
    clinicalVignette:
      'A 31-year-old woman 3 weeks postpartum presents with acute decompensated heart failure and LVEF 28% (peripartum cardiomyopathy, PPCM). She is stabilised with IV furosemide and asks about postpartum guideline-directed HF therapy, anticoagulation at LVEF 28%, and whether future pregnancies would be safe if her LVEF fails to recover above 45%. Under the 2025 ESC Pregnancy guidelines, which management and counselling plan is most accurate?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'Dilated LV (LVEDD 61 mm), diffuse hypokinesia, LVEF 28%, no visible LV thrombus', abnormal: true },
      { label: 'Biomarkers', value: 'NT-proBNP 4,800 pg/mL; troponin mildly elevated', abnormal: true },
    ],
    options: [
      'Initiate beta-blocker (e.g., metoprolol) and ACE inhibitor compatible with breastfeeding (e.g., enalapril or captopril, if continuing lactation) plus diuretics; consider prophylactic/therapeutic anticoagulation given severe LVEF <=30–35% in the hypercoagulable postpartum state; and strongly advise AGAINST subsequent pregnancy if LVEF remains impaired (<50%), with reliable contraception',
      'Withhold all ACE inhibitors and beta-blockers for 12 months postpartum because PPCM always resolves spontaneously',
      'Reassure her that a second pregnancy is completely safe even if LVEF remains 35%',
      'Initiate high-dose oral oestrogen-containing combined oral contraceptive pill immediately at LVEF 28%',
      'Avoid diuretics during acute pulmonary oedema because they reduce prolactin',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Peripartum cardiomyopathy (PPCM) presents toward the end of pregnancy or within months postpartum with LVEF <45% and no other identifiable cause. Postpartum management centres on standard HFrEF GDMT: loop diuretics for congestion, beta-blockers (metoprolol preferred if breastfeeding), and breastfeeding-compatible ACE inhibitors (enalapril or captopril; note ARNI/SGLT2i/MRAs lack robust lactation safety data, so if full 4-pillar GDMT or bromocriptine is used, cessation of breastfeeding is discussed via shared decision-making). Because PPCM combines severe LV dysfunction (LVEF <=30–35%) with postpartum hypercoagulability, thromboembolic risk is high and anticoagulation is recommended (especially if bromocriptine is used). Crucially, if LVEF fails to recover (>50–55%), subsequent pregnancy carries ~30–50% risk of severe HF relapse and high maternal mortality — reliable non-oestrogen contraception (progestin-only IUD/implant) is essential.',
    incorrectOptionExplanations: {
      '1': 'Early GDMT is essential to drive LV recovery and prevent sudden cardiac death and worsening shock.',
      '2': 'Persistent LV dysfunction (LVEF <50%) after PPCM carries high relapse and mortality rates in subsequent pregnancies and is a strong contraindication to another pregnancy.',
      '3': 'Oestrogen-containing combined oral contraceptives are contraindicated in severe LV dysfunction/PPCM due to heightened venous and arterial thromboembolic risk.',
      '4': 'Loop diuretics are mandatory first-line therapy for acute pulmonary oedema.',
    },
    pathophysiology:
      'Oxidative stress cleaves 23 kDa prolactin into an anti-angiogenic, pro-apoptotic 16 kDa fragment causing microvascular endothelial injury and cardiomyocyte apoptosis in genetically susceptible women (e.g., TTN truncating variants).',
    clinicalReasoning:
      'Postpartum PPCM (LVEF 28%) -> postpartum GDMT (enalapril/captopril + metoprolol safe in lactation; discuss bromocriptine/full GDMT + stopping lactation) + anticoagulation (LVEF <=30–35%) + non-oestrogen contraception + advise against future pregnancy if LVEF does not normalise.',
    clinicalManagementImplications:
      'Arrange close Pregnancy Heart Team follow-up, consider genetic testing (TTN), provide progestin-only LARC contraception, and consider wearable defibrillator bridge if LVEF stays <=35%.',
    examinationPearl:
      'PPCM postpartum: (1) Enalapril/captopril + metoprolol compatible with breastfeeding; (2) Anticoagulate if LVEF <=30–35% (or on bromocriptine); (3) Avoid oestrogen OCP; (4) Subsequent pregnancy strongly discouraged if LVEF remains <50%!',
    commonExaminationTrap:
      'Prescribing oestrogen-containing contraception in PPCM or reassuring the patient that future pregnancy is safe without complete LVEF recovery.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0448',
    batchId: 'phase-7a-batch-09',
    title: 'Immune checkpoint inhibitor (ICI) myocarditis — immediate discontinuation and high-dose IV methylprednisolone',
    category: 'Cardio-oncology',
    subcategory: 'Immune checkpoint inhibitor fulminant cardiotoxicity',
    learningObjective: 'Recognise ICI-associated myocarditis (often occurring within the first 12 weeks of PD-1/PD-L1/CTLA-4 blockade, frequently coexisting with myositis/myasthenia gravis and normal LVEF early on), immediately withhold ICI therapy, and administer urgent high-dose IV methylprednisolone (500–1,000 mg/day for 3 days) per 2022 ESC Cardio-Oncology guidelines.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '68-year-old man receiving combination nivolumab plus ipilimumab for metastatic melanoma (cycle 2, week 5).',
    medicalHistory: 'New diplopia, ptosis, proximal muscle weakness, dyspnoea, and mild chest discomfort.',
    clinicalExamination: 'BP 114/70 mmHg, HR 98 bpm, bilateral ptosis, mild neck flexor weakness, clear lungs.',
    clinicalVignette:
      'A 68-year-old man on cycle 2 (week 5) of nivolumab plus ipilimumab presents with new ptosis, proximal myalgia, and dyspnoea. High-sensitivity troponin T is 860 ng/L, CK is 4,200 U/L, ECG shows new RBBB with PR prolongation (240 ms), TTE shows preserved LVEF 56%, and urgent coronary angiography excludes obstructive CAD. Under the 2022 ESC Cardio-Oncology guidelines, what is the most appropriate immediate action?',
    investigations: [
      { label: 'Biomarkers', value: 'hs-cTnT 860 ng/L; CK 4,200 U/L; NT-proBNP 1,950 pg/mL', abnormal: true },
      { label: 'ECG & Echo', value: 'New RBBB + PR 240 ms; LVEF 56% (preserved); normal coronaries', abnormal: true },
    ],
    options: [
      'Continue nivolumab and ipilimumab because preserved LVEF 56% excludes serious ICI myocarditis',
      'Immediately interrupt/withhold ICI therapy, admit to continuous telemetry/CCU, and administer urgent high-dose IV methylprednisolone (500–1,000 mg once daily for 3 days) without waiting for CMR or biopsy confirmation, escalating to second-line immunosuppression (e.g., abatacept/MMF/IVIG) if steroid-refractory',
      'Start oral prednisolone 10 mg daily as an outpatient and recheck troponin in 3 weeks',
      'Administer IV thrombolysis for presumed NSTEMI despite normal coronary arteries',
      'Discharge home with pyridostigmine alone because ptosis points solely to ocular myasthenia',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Immune checkpoint inhibitor (ICI) myocarditis — especially with dual PD-1 + CTLA-4 blockade (nivolumab + ipilimumab) — typically presents early (median ~30 days / first 12 weeks) and carries ~25–50% fatality, often accompanied by the classic overlap triad of MYOCARDITIS + MYOSITIS (high CK) + MYASTHENIA GRAVIS (ptosis/diplopia). Crucially, ~50% of cases present with PRESERVED LVEF! Under the 2022 ESC Cardio-Oncology guidelines, the moment ICI myocarditis is suspected (troponin rise + new conduction disease/symptoms with ACS excluded), you must IMMEDIATELY interrupt ICI therapy, place the patient on continuous ECG telemetry (high risk of sudden complete heart block/VT), and give urgent high-dose IV methylprednisolone 500–1,000 mg daily for 3 days WITHOUT waiting for CMR or EMB results.',
    incorrectOptionExplanations: {
      '0': 'Preserved LVEF occurs in ~50% of lethal ICI myocarditis cases and NEVER excludes the diagnosis.',
      '2': 'Low-dose oral steroids are completely inadequate; delays in high-dose IV methylprednisolone dramatically increase MACE and mortality.',
      '3': 'Coronary angiography is normal; this is T-cell-mediated myocarditis, not coronary thrombosis.',
      '4': 'The myasthenia/myositis/myocarditis overlap syndrome requires urgent inpatient telemetry and high-dose IV steroids because conduction block and respiratory failure can progress within hours.',
    },
    pathophysiology:
      'Blockade of PD-1/CTLA-4 checkpoints unleashes autoreactive CD8+ T lymphocytes targeting shared antigens in cardiac and skeletal muscle, precipitating fulminant necrotising myocarditis and conduction block.',
    clinicalReasoning:
      'Nivolumab + ipilimumab (week 5) + troponin 860 + CK 4,200 + ptosis + new RBBB/1st-degree AV block (despite LVEF 56%) = ICI myocarditis/myositis/MG overlap -> STOP ICI + telemetry + URGENT IV methylprednisolone 500–1,000 mg/day!',
    clinicalManagementImplications:
      'Monitor troponin and ECG daily; if troponin fails to fall by >50% or arrhythmia/haemodynamic instability worsens within 24–72 h, escalate to second-line therapy (abatacept, mycophenolate, IVIG, or ruxolitinib).',
    examinationPearl:
      'ICI myocarditis triad: MYOCARDITIS + MYOSITIS (high CK) + MYASTHENIA (ptosis)! ~50% have NORMAL LVEF! Action (2022 ESC): STOP ICI + telemetry + IMMEDIATE IV methylprednisolone 500–1,000 mg/day (do NOT wait for CMR/EMB)!',
    commonExaminationTrap:
      'Being falsely reassured by a preserved LVEF (56%) or delaying high-dose IV methylprednisolone while awaiting cardiac MRI or biopsy.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0449',
    batchId: 'phase-7a-batch-09',
    title: 'Step-down oral antibiotic therapy in stabilised left-sided infective endocarditis — POET trial',
    category: 'Infective endocarditis',
    subcategory: 'Antimicrobial management — partial oral step-down criteria (POET)',
    learningObjective: 'Apply the POET trial and 2023 ESC Infective Endocarditis guidelines defining eligibility for partial oral antibiotic step-down in stable left-sided IE caused by Streptococcus, E. faecalis, MSSA, or coagulase-negative staphylococci after >=10 days of IV therapy and negative TOE abscess screen.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '61-year-old man with native aortic valve Enterococcus faecalis endocarditis completing 14 days of IV ampicillin plus ceftriaxone.',
    medicalHistory: 'Afebrile for 10 days, blood cultures sterile since day 2, CRP fallen from 140 to 16 mg/L, normal GI absorption.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, comfortable, no heart failure signs.',
    clinicalVignette:
      'A 61-year-old clinically stable man with native aortic valve Enterococcus faecalis infective endocarditis has completed 14 days of IV ampicillin plus ceftriaxone. He is afebrile, blood cultures have been negative for 12 days, CRP has fallen >80% to 16 mg/L, and repeat TOE shows a shrinking 6 mm vegetation with mild AR and NO perivalvular abscess or surgical indication. Based on the POET trial and 2023 ESC Endocarditis guidelines, what is an evidence-based alternative to prolonged inpatient IV therapy?',
    investigations: [
      { label: 'Response to IV Therapy (Day 14)', value: 'Afebrile, negative blood cultures, CRP 16 mg/L, WBC normal', abnormal: false },
      { label: 'Repeat TOE', value: '6 mm aortic vegetation, mild AR, NO abscess/pseudoaneurysm/fistula', abnormal: true },
    ],
    options: [
      'Stop all antibiotics immediately at day 14 because blood cultures are sterile',
      'Transition to an outpatient dual-agent oral antibiotic regimen (per POET protocol, e.g., high-dose amoxicillin plus linezolid or moxifloxacin based on susceptibilities) with close outpatient monitoring to complete the 6-week course',
      'Oral step-down is strictly prohibited in all left-sided infective endocarditis regardless of pathogen or stability',
      'Switch to oral ciprofloxacin monotherapy for 7 days',
      'Proceed to prophylactic aortic valve replacement solely to avoid further antibiotics',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the landmark POET randomised trial (NEJM 2019; 5-year follow-up confirmed durable non-inferiority/benefit), stabilised patients with left-sided IE (native or prosthetic) caused by Streptococcus, Enterococcus faecalis, Staphylococcus aureus (MSSA), or coagulase-negative staphylococci who had completed >=10 days of appropriate IV therapy (and >=7 days post-valve surgery if operated), were afebrile with falling CRP/WBC, had normal GI absorption, and had repeat TOE excluding abscess or new surgical indication were safely switched to a dual-drug oral antibiotic regimen (combining two drugs with distinct mechanisms and high oral bioavailability). The 2023 ESC Infective Endocarditis guidelines endorse partial oral step-down (Class IIa, Level A) in POET-eligible stabilised patients.',
    incorrectOptionExplanations: {
      '0': 'Enterococcal IE requires 4–6 weeks of total bactericidal therapy; stopping at 14 days leads to near-certain relapse.',
      '2': 'POET proved partial oral step-down is non-inferior (with favourable long-term survival) in rigorously selected stabilised patients.',
      '3': 'Monotherapy with ciprofloxacin is ineffective against Enterococcus faecalis and violates the POET dual-agent principle.',
      '4': 'Surgery is not indicated in uncomplicated stabilised IE with mild AR and a small 6 mm vegetation.',
    },
    pathophysiology:
      'Once initial IV bactericidal therapy eradicates bacteraemia and sterilises/shrinks the surface biofilm in the absence of undrained paravalvular abscess, high-bioavailability dual oral therapy sustains therapeutic tissue levels to clear deep dormant bacteria.',
    clinicalReasoning:
      'Stabilised left-sided E. faecalis IE + >=10 days IV + repeat TOE negative for abscess -> POET-eligible -> dual-agent oral step-down (2023 ESC Class IIa, Level A).',
    clinicalManagementImplications:
      'Verify pathogen susceptibilities with the Endocarditis Team, confirm patient adherence/GI absorption, prescribe two complementary oral agents, and schedule 1–3x weekly outpatient reviews.',
    examinationPearl:
      'POET criteria (2023 ESC IE Class IIa): Left-sided IE (Strep, E. faecalis, MSSA, CoNS) + >=10 days IV + afebrile/falling CRP + repeat TOE ruling out abscess -> safe DUAL-AGENT oral step-down!',
    commonExaminationTrap:
      'Assuming all left-sided endocarditis strictly requires 4–6 weeks of inpatient IV antibiotics, or using single-agent oral therapy instead of a dual-agent POET regimen.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-poet'],
    relatedModuleLinks: ['trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0450',
    batchId: 'phase-7a-batch-09',
    title: 'SCAI Cardiogenic Shock staging (Stages A–E) and early Impella CP microaxial flow pump in STEMI shock — DanGer Shock',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'AMI-cardiogenic shock — SCAI classification and DanGer Shock trial',
    learningObjective: 'Apply SCAI shock staging (Stage C classic hypoperfusion) and interpret the landmark DanGer Shock trial proving 180-day mortality reduction with routine microaxial flow pump (Impella CP) in strictly selected STEMI-related cardiogenic shock without out-of-hospital comatose cardiac arrest (contrasted with neutral IABP-SHOCK II and ECLS-SHOCK).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old man presenting with anterior STEMI and classic cardiogenic shock (SCAI Stage C), awake without cardiac arrest.',
    medicalHistory: 'Hypertension; chest pain 3 hours; no out-of-hospital cardiac arrest (GCS 15).',
    clinicalExamination: 'BP 82/52 mmHg on noradrenaline, HR 114 bpm, cold clammy extremities, oliguria, bibasal crackles.',
    clinicalVignette:
      'A 64-year-old awake man (GCS 15, NO prior cardiac arrest) presents with acute anterior STEMI, LVEF 25%, BP 82/52 mmHg on noradrenaline, and arterial lactate 4.8 mmol/L (SCAI Stage C shock) heading for emergency primary PCI of the proximal LAD. Comparing IABP-SHOCK II, ECLS-SHOCK, and the 2024 DanGer Shock trial, which mechanical circulatory support strategy demonstrated a statistically significant 180-day all-cause mortality reduction in this exact patient phenotype?',
    investigations: [
      { label: 'Shock Staging & Haemodynamics', value: 'SCAI Stage C: BP 82/52 mmHg, lactate 4.8 mmol/L, LVEF 25%, GCS 15 (no OHCA)', abnormal: true },
    ],
    options: [
      'Routine intra-aortic balloon pump (IABP) — proven to cut 180-day mortality by 30% in IABP-SHOCK II',
      'Routine immediate veno-arterial ECMO (VA-ECMO) — proven to reduce 30-day mortality in ECLS-SHOCK',
      'Routine microaxial transvalvular flow pump (Impella CP) combined with standard care — reduced 180-day all-cause mortality from 58.5% to 45.8% (HR 0.74, p=0.04) in DanGer Shock in STEMI-CS patients WITHOUT comatose cardiac arrest, albeit with higher bleeding, limb ischaemia, and renal replacement rates',
      'Deferred PCI after 72 hours of medical stabilisation with dobutamine monotherapy',
      'Routine pulmonary artery catheterisation alone replaces coronary revascularisation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In AMI-related cardiogenic shock, both routine IABP (IABP-SHOCK II: neutral 30-day and long-term mortality) and routine early VA-ECMO (ECLS-SHOCK: neutral 30-day mortality, 47.8% vs 49.0%, with higher bleeding/vascular complications) failed to reduce mortality. In contrast, the landmark DanGer Shock RCT (NEJM 2024, n=355 strictly selected STEMI-CS patients with lactate >=2.5 mmol/L, LVEF <45%, and EXCLUDING comatose out-of-hospital cardiac arrest and RV failure) proved that routine microaxial LV unloading with Impella CP significantly lowered 180-day all-cause mortality (45.8% vs 58.5%, HR 0.74, NNT = 8!) — at the cost of increased moderate/severe bleeding, limb ischaemia, and RRT (requiring expert vascular access and ICU protocols).',
    incorrectOptionExplanations: {
      '0': 'IABP-SHOCK II was completely neutral for 30-day, 1-year, and 6-year mortality; routine IABP in AMI-CS is Class III (not recommended).',
      '1': 'ECLS-SHOCK (NEJM 2023) showed NO 30-day mortality benefit from routine upfront VA-ECMO in AMI-CS, with significantly more bleeding and peripheral vascular complications.',
      '3': 'Immediate culprit-vessel revascularisation (SHOCK trial, CULPRIT-SHOCK) is the cornerstone Class I life-saving intervention in AMI-CS.',
      '4': 'Haemodynamic monitoring assists titration but never replaces immediate culprit revascularisation.',
    },
    pathophysiology:
      'Unlike VA-ECMO (which increases retrograde aortic afterload and LV wall stress), a transvalvular microaxial pump directly unloads the LV into the ascending aorta, reducing LV end-diastolic pressure and myocardial oxygen demand while boosting systemic perfusion.',
    clinicalReasoning:
      'STEMI + SCAI Stage C shock + LVEF <45% + NO comatose OHCA -> DanGer Shock phenotype -> Impella CP cut 180-day mortality (45.8% vs 58.5%, HR 0.74), contrasting with neutral IABP-SHOCK II and ECLS-SHOCK.',
    clinicalManagementImplications:
      'Combine immediate culprit-only primary PCI (CULPRIT-SHOCK) with structured Shock Team evaluation for Impella CP in DanGer Shock-eligible patients using meticulous ultrasound-guided vascular access.',
    examinationPearl:
      'AMI-CS MCS trial triad: IABP-SHOCK II = NEUTRAL (Class III routine); ECLS-SHOCK (VA-ECMO) = NEUTRAL; DanGer Shock (Impella CP in STEMI-CS WITHOUT comatose OHCA) = POSITIVE (180-day mortality 45.8% vs 58.5%, NNT 8, watch bleeding/limb ischaemia/RRT)!',
    commonExaminationTrap:
      'Conflating DanGer Shock (Impella CP, positive in non-comatose STEMI-CS) with ECLS-SHOCK (VA-ECMO, neutral) or IABP-SHOCK II (neutral).',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-danger-shock', 'study-ecls-shock-2023', 'study-iabp-shock-ii-2012', 'trial-culprit-shock'],
    relatedModuleLinks: ['haemodynamics', 'trials', 'guidelines'],
  }),
];
