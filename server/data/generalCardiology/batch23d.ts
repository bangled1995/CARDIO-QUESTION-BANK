import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';
import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';

export const GENERAL_CARDIOLOGY_BATCH_23D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1139',
    batchId: 'phase-7a-batch-23',
    title: 'Superior Sinus Venosus Atrial Septal Defect With Anomalous Pulmonary Venous Drainage',
    category: 'Adult congenital heart disease',
    subcategory: 'Atrial septal defects and anomalous pulmonary venous return',
    learningObjective: 'Recognise the anatomical association between superior sinus venosus atrial septal defect and partial anomalous pulmonary venous return and select appropriate cross-sectional imaging and repair.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '38-year-old man',
    medicalHistory: 'Progressive exertional dyspnoea and intermittent palpitations over 18 months. No cyanosis, syncope, or prior cardiac surgery.',
    clinicalExamination: 'BP 122/74 mmHg, HR 78 bpm, SpO2 98% on room air. Fixed wide splitting of S2 with a grade 2/6 systolic ejection murmur at the upper left sternal border and a mild right ventricular heave.',
    clinicalVignette: 'A 38-year-old man presents with exertional breathlessness and right heart dilatation on transthoracic echocardiography. Subcostal views were suboptimal, and a subsequent transoesophageal echocardiogram and cardiac MRI demonstrate a 19 mm superior sinus venosus atrial septal defect located near the cavoatrial junction with the right upper and middle pulmonary veins draining anomalously into the superior vena cava. Pulmonary vascular resistance is 1.4 Wood units and Qp:Qs is 2.3:1. What is the most appropriate definitive management?',
    investigations: [
      { label: 'ECG', value: 'Sinus rhythm with incomplete right bundle branch block and rightward QRS axis', abnormal: true },
      { label: 'Transthoracic Echo', value: 'Dilated right atrium and right ventricle with D-shaped septum in diastole; preserved RV systolic function', abnormal: true },
      { label: 'Cardiac MRI', value: 'Superior sinus venosus ASD (19 mm), right upper and middle pulmonary veins draining into SVC, Qp:Qs 2.3:1', abnormal: true },
      { label: 'Right Heart Catheterisation', value: 'mPAP 21 mmHg, PAWP 10 mmHg, PVR 1.4 Wood units', abnormal: false }
    ],
    options: [
      'Conservative surveillance with annual transthoracic echocardiography unless symptoms worsen',
      'Percutaneous closure with a self-centring nitinol double-disc atrial septal occluder',
      'Empirical pulmonary vasodilator therapy with sildenafil prior to reassessment',
      'Surgical repair with patch baffling of the anomalous pulmonary veins to the left atrium',
      'Anticoagulation with warfarin alone to prevent paradoxical embolism'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Surgical repair (such as a Warden or two-patch baffling procedure) is the standard definitive treatment for a superior sinus venosus ASD with right ventricular volume overload (Qp:Qs >1.5:1) and low pulmonary vascular resistance (<3 Wood units), because it simultaneously closes the defect and redirects the anomalous right pulmonary veins into the left atrium while preserving unobstructed SVC flow.',
    incorrectOptionExplanations: {
      '0': 'Observation is inappropriate in a symptomatic adult with significant left-to-right shunting (Qp:Qs 2.3:1) and right ventricular volume overload, as delay risks atrial arrhythmias, RV dysfunction, and pulmonary hypertension.',
      '1': 'Standard percutaneous double-disc ASD occluders are designed for secundum defects with adequate septal rims and are contraindicated for sinus venosus defects because of absent superior rims and associated PAPVR.',
      '2': 'Pulmonary vasodilators are not indicated when PVR is normal (1.4 Wood units) and mPAP is only 21 mmHg.',
      '4': 'Anticoagulation does not correct the haemodynamic left-to-right shunt or prevent progressive right ventricular dilatation and failure.'
    },
    pathophysiology: 'Superior sinus venosus defects arise from deficiency of the common wall between the superior vena cava and right upper pulmonary veins rather than the true fossa ovalis septum, creating an interatrial communication coupled with partial anomalous pulmonary venous return and chronic RV volume overload.',
    clinicalReasoning: 'Whenever unexplained RV enlargement is found on TTE, cross-sectional imaging (CMR or cardiac CT) or TOE must actively exclude sinus venosus ASD and PAPVR. With PVR <3 Wood units and Qp:Qs 2.3:1, surgical baffling is a Class I indication under ESC 2020 and AHA/ACC 2018 ACHD guidelines; covered stenting is only an emerging specialist option in carefully selected anatomies.',
    clinicalManagementImplications: 'Postoperative follow-up must screen for sinus node dysfunction (due to proximity to the sinoatrial node), SVC or pulmonary venous baffle stenosis, and late atrial arrhythmias.',
    examinationPearl: 'Unexplained right ventricular dilatation with an intact fossa ovalis septum mandates CMR or TOE to exclude a sinus venosus ASD and partial anomalous pulmonary venous return.',
    commonExaminationTrap: 'Recommending standard percutaneous double-disc occluder closure for a sinus venosus ASD; only secundum ASDs with sufficient rims are suitable for standard septal occluder devices.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'cmr', 'echo', 'haemodynamics']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1140',
    batchId: 'phase-7a-batch-23',
    title: 'Eisenmenger Syndrome Secondary Erythrocytosis and Systemic Management',
    category: 'Adult congenital heart disease',
    subcategory: 'Eisenmenger syndrome and cyanotic congenital heart disease',
    learningObjective: 'Manage secondary erythrocytosis, iron deficiency, and pulmonary arterial hypertension appropriately in adults with Eisenmenger syndrome.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '34-year-old woman',
    medicalHistory: 'Unrepaired large perimembranous ventricular septal defect complicated by Eisenmenger syndrome. Reports progressive WHO Functional Class III exertional dyspnoea and fatigue over 4 months, without focal neurological deficits, visual blurring, or severe headache.',
    clinicalExamination: 'BP 108/68 mmHg, HR 86 bpm, SpO2 83% on room air. Central cyanosis, digital clubbing, palpable P2, loud single S2, and a soft early diastolic decrescendo murmur at the left sternal edge. No peripheral oedema.',
    clinicalVignette: 'A 34-year-old woman with Eisenmenger syndrome secondary to an unrepaired VSD attends the adult congenital heart clinic with WHO Functional Class III dyspnoea and fatigue. She has no symptoms of hyperviscosity, and her haemoglobin is 194 g/L with microcytosis and low ferritin. Six-minute walk distance has fallen from 410 m to 325 m. She is not on targeted pulmonary vasodilator therapy. What is the most appropriate management strategy?',
    investigations: [
      { label: 'Full Blood Count', value: 'Hb 194 g/L, Hct 0.61, MCV 74 fL, platelets 142 x10^9/L', abnormal: true },
      { label: 'Iron Studies', value: 'Serum ferritin 11 ug/L (low), transferrin saturation 10%', abnormal: true },
      { label: 'Echocardiogram', value: 'Large non-restrictive VSD with bidirectional/right-to-left shunting, systemic RV pressure, mild RV systolic impairment', abnormal: true },
      { label: '6-Minute Walk Test', value: '325 m (previously 410 m), nadir SpO2 76%', abnormal: true }
    ],
    options: [
      'Perform weekly therapeutic venesections until haematocrit is below 0.50',
      'Refer for urgent surgical VSD closure after 4 weeks of oxygen therapy',
      'Commence lifelong empirical warfarin targeting an INR of 2.5 to 3.5',
      'Prescribe combined oestrogen-progestogen oral contraception to prevent pregnancy',
      'Correct iron deficiency and initiate targeted PAH therapy such as an endothelin receptor antagonist'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In Eisenmenger syndrome, secondary erythrocytosis is a physiological adaptive response to chronic hypoxaemia, and iron deficiency worsens exercise capacity and increases hyperviscosity and stroke risk by producing rigid microcytic red cells. Correcting iron deficiency and initiating targeted PAH therapy (such as bosentan, with escalation to dual therapy with a PDE-5 inhibitor if needed) improves 6-minute walk distance and functional class.',
    incorrectOptionExplanations: {
      '0': 'Routine prophylactic venesection is strictly contraindicated in Eisenmenger syndrome because it depletes iron stores, reduces oxygen-carrying capacity, impairs exercise tolerance, and increases cerebrovascular risk; phlebotomy is reserved only for moderate-to-severe hyperviscosity symptoms in iron-replete, hydrated patients (usually Hct >65%).',
      '1': 'Shunt closure is contraindicated (Class III) in established Eisenmenger syndrome with irreversible severe pulmonary vascular disease and right-to-left shunting because eliminating the relief valve causes fatal acute right ventricular failure.',
      '2': 'Routine anticoagulation is not recommended in Eisenmenger syndrome unless an independent indication exists (such as atrial fibrillation or pulmonary artery thrombosis with low bleeding risk), because patients face simultaneous high risk of fatal haemoptysis and bleeding.',
      '3': 'Although pregnancy carries prohibitive maternal mortality (mWHO Class IV), oestrogen-containing contraceptives are contraindicated due to severe thromboembolic risk; progestogen-only or long-acting reversible methods are preferred.'
    },
    pathophysiology: 'Chronic systemic-to-pulmonary shunting induces irreversible pulmonary arteriolar remodelling until pulmonary vascular resistance exceeds systemic resistance, reversing shunt flow to right-to-left and triggering chronic cyanosis, erythropoietin-driven erythrocytosis, and multisystem haemostatic abnormalities.',
    clinicalReasoning: 'Microcytosis (MCV 74 fL) with ferritin 11 ug/L reveals iron deficiency despite Hb 194 g/L, because expected haemoglobin at SpO2 83% would otherwise be higher. Oral or cautious intravenous iron replacement plus targeted PAH therapy (Class I for endothelin receptor antagonist in WHO FC III Eisenmenger syndrome per ESC 2020 ACHD and ESC/ERS 2022 PH guidelines) directly addresses both reversible contributors to her functional decline.',
    clinicalManagementImplications: 'Provide air filters on all intravenous lines to prevent paradoxical air embolism, ensure specialist ACHD/anaesthetic care for any non-cardiac surgery, vaccinate against influenza/pneumococcus, and counsel on safe non-oestrogen contraception.',
    examinationPearl: 'In cyanotic ACHD, a "normal" or modestly elevated haemoglobin with low MCV and low ferritin signifies severe relative anaemia and iron deficiency that requires iron repletion, never routine venesection.',
    commonExaminationTrap: 'Ordering therapeutic phlebotomy for a haematocrit above 0.60 in an asymptomatic or iron-deficient Eisenmenger patient, which precipitates worsening microcytosis, reduced tissue oxygen delivery, and stroke.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'haemodynamics', 'guidelines', 'echo']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1141',
    batchId: 'phase-7a-batch-23',
    title: 'Post-Cardiac Injury Syndrome Following Coronary Artery Bypass Grafting',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Post-cardiac injury syndromes',
    learningObjective: 'Diagnose post-cardiac injury syndrome and initiate evidence-based first-line anti-inflammatory therapy while avoiding premature corticosteroid use.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Elective three-vessel coronary artery bypass grafting 4 weeks ago. Taking aspirin 75 mg daily, bisoprolol, ramipril, and atorvastatin. No wound erythema or purulent discharge.',
    clinicalExamination: 'Temp 37.9 C, BP 126/78 mmHg, HR 94 bpm, RR 18/min, SpO2 97% on air. Sharp pleuritic central chest pain relieved by leaning forward. Scratchy triphasic friction rub at the left lower sternal border and dullness at the left lung base. JVP not elevated and no pulsus paradoxus.',
    clinicalVignette: 'A 64-year-old man presents 4 weeks after uncomplicated CABG with low-grade fever, pleuritic chest pain improved by sitting forward, and a pericardial friction rub. Blood cultures are sterile, sternal wound is clean, and echocardiography demonstrates a small-to-moderate circumferential pericardial effusion without tamponade physiology. What is the most appropriate first-line pharmacotherapy?',
    investigations: [
      { label: 'ECG', value: 'Widespread concave ST elevation in leads I, II, aVL, V2-V6 with PR depression in lead II', abnormal: true },
      { label: 'Inflammatory Markers', value: 'CRP 118 mg/L, ESR 66 mm/h, WBC 11.4 x10^9/L, hs-cTnI 12 ng/L (normal)', abnormal: true },
      { label: 'Chest X-ray', value: 'Small left pleural effusion, intact sternal wires, no pneumonia', abnormal: true },
      { label: 'Transthoracic Echo', value: '12 mm circumferential pericardial effusion, no RV diastolic collapse, normal LVEF 58%', abnormal: true }
    ],
    options: [
      'High-dose aspirin (or NSAID) with gastroprotection plus weight-adjusted colchicine',
      'Immediate oral prednisolone 1 mg/kg/day as monotherapy for 4 weeks',
      'Urgent pericardiocentesis and empirical intravenous vancomycin plus meropenem',
      'Discontinue aspirin and start therapeutic low-molecular-weight heparin',
      'Emergency invasive coronary angiography to exclude saphenous vein graft occlusion'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Post-cardiac injury syndrome (PCIS, including post-pericardiotomy and Dressler syndromes) is treated identically to acute pericarditis: high-dose aspirin (preferred in patients with concomitant coronary disease) or another NSAID with proton-pump inhibitor gastroprotection, combined with weight-adjusted colchicine (0.5 mg once daily if <70 kg or twice daily if >=70 kg for 3 months) to halve recurrence risk.',
    incorrectOptionExplanations: {
      '1': 'High-dose systemic corticosteroids as first-line monotherapy strongly increase the risk of chronic relapsing pericarditis and should be reserved at low-to-moderate doses (0.2-0.5 mg/kg/day) only for refractory disease or clear contraindications to NSAIDs/aspirin.',
      '2': 'There is no haemodynamic tamponade or evidence of purulent bacterial infection (clean wound, sterile blood cultures, typical immune-mediated timing at 4 weeks).',
      '3': 'Therapeutic anticoagulation in acute inflammatory pericarditis increases the risk of haemorrhagic pericardial effusion and cardiac tamponade, and discontinuing aspirin post-CABG risks graft thrombosis.',
      '4': 'Normal hs-cTnI, diffuse concave ST elevation with PR depression, pleuritic positional pain, friction rub, pleural effusion, and marked CRP rise favour PCIS over acute graft occlusion.'
    },
    pathophysiology: 'Surgical pericardial and myocardial trauma exposes cardiac self-antigens to the immune system, eliciting a delayed immune-mediated pleuropericardial inflammatory reaction typically presenting 2 to 6 weeks post-injury.',
    clinicalReasoning: 'Meeting >=2 diagnostic criteria for PCIS (fever without alternative cause, pleuritic/pericarditic pain, friction rub, pericardial effusion, and/or pleural effusion with elevated CRP) after cardiac surgery establishes the diagnosis. High-dose aspirin (e.g., 750-1,000 mg every 8 hours tapered by CRP resolution) is preferred over ibuprofen in post-CABG patients because non-aspirin NSAIDs interfere with antiplatelet efficacy and carry higher cardiovascular risk.',
    clinicalManagementImplications: 'Restrict strenuous physical activity until symptom resolution and CRP normalisation, monitor for tamponade or transient constriction, and continue colchicine for at least 3 months to prevent recurrence.',
    examinationPearl: 'In post-MI or post-CABG pericarditis (PCIS), high-dose aspirin plus colchicine is preferred over ibuprofen/indomethacin and over first-line corticosteroids.',
    commonExaminationTrap: 'Starting high-dose corticosteroids as first-line treatment for post-pericardiotomy syndrome, which promotes steroid dependence and recurrent pericarditis.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1142',
    batchId: 'phase-7a-batch-23',
    title: 'Immediate Stabilisation and Surgical Management of Acute Type A Aortic Dissection',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Acute aortic syndromes',
    learningObjective: 'Execute immediate anti-impulse therapy and emergency surgical triage in acute Stanford Type A aortic dissection complicated by pericardial effusion.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '61-year-old man',
    medicalHistory: 'Longstanding poorly controlled hypertension; no known connective tissue disorder.',
    clinicalExamination: 'BP 186/98 mmHg in right arm, 152/84 mmHg in left arm, HR 104 bpm, SpO2 96% on room air. Severe tearing interscapular and retrosternal pain of sudden onset 90 minutes ago. Early diastolic decrescendo murmur along the right sternal border. Alert and oriented with intact distal leg pulses.',
    clinicalVignette: 'A 61-year-old man presents with abrupt tearing chest pain radiating to the back, a 34 mmHg inter-arm systolic blood pressure differential, and an early diastolic murmur. Emergency ECG-gated CT aortography confirms an acute Stanford Type A aortic dissection extending from the sinotubular junction into the abdominal aorta with a small non-compressive haemopericardium. He remains haemodynamically stable and hypertensive (186/98 mmHg, HR 104 bpm). What is the most appropriate immediate management?',
    investigations: [
      { label: 'ECG', value: 'Sinus tachycardia 104 bpm, left ventricular hypertrophy, no acute ST elevation', abnormal: true },
      { label: 'CT Aortography', value: 'Intimal flap beginning above the aortic valve (DeBakey Type I / Stanford Type A), preserved coronary ostia, 10 mm hyperdense pericardial effusion', abnormal: true },
      { label: 'Bedside Echo', value: 'Moderate acute aortic regurgitation, small pericardial effusion without chamber collapse', abnormal: true },
      { label: 'Laboratory', value: 'D-dimer 6,400 ng/mL, creatinine 96 umol/L, lactate 1.6 mmol/L', abnormal: true }
    ],
    options: [
      'Administer intravenous sodium nitroprusside first to rapidly lower blood pressure before calling surgery',
      'Administer IV beta-blocker (esmolol or labetalol) plus IV analgesia to target HR <60 bpm and SBP 100-120 mmHg, and transfer immediately for emergency open surgical repair',
      'Perform urgent bedside pericardiocentesis to drain the haemopericardium prior to CT review or surgery',
      'Admit to the coronary care unit for 72 hours of medical anti-impulse therapy before considering elective TEVAR',
      'Administer loading doses of aspirin, ticagrelor, and unfractionated heparin pending invasive coronary angiography'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Acute Stanford Type A aortic dissection is a surgical emergency carrying approximately 1-2% mortality per hour if untreated. Immediate anti-impulse therapy with an intravenous beta-blocker (such as esmolol or labetalol) combined with opioid analgesia to reduce heart rate below 60 bpm and systolic blood pressure to 100-120 mmHg (reducing dP/dt) must be started simultaneously with immediate transfer to the operating theatre for open ascending aortic repair.',
    incorrectOptionExplanations: {
      '0': 'Administering a pure vasodilator such as nitroprusside or nicardipine before beta-blockade triggers reflex tachycardia and increases left ventricular ejection shear force (dP/dt), propagating the intimal tear.',
      '2': 'Pericardiocentesis in Type A aortic dissection is hazardous because abrupt reduction of intrapericardial pressure restores systemic blood pressure and can precipitate catastrophic free intrapericardial rupture; limited drainage is only considered as a bridge to immediate surgery in pulseless electrical activity or refractory shock.',
      '3': 'Conservative medical management or routine TEVAR is inappropriate for acute Type A dissection, where emergency open surgical replacement of the ascending aorta is mandatory (Class I).',
      '4': 'Antithrombotic therapy is strictly contraindicated and catastrophic in acute aortic dissection, and preoperative invasive coronary angiography delays life-saving surgery without improving outcomes.'
    },
    pathophysiology: 'An intimal tear in the ascending aorta exposes the degenerated aortic media to pulsatile systolic shear stress (dP/dt), propagating a false lumen that can cause acute aortic regurgitation, coronary ostial occlusion, malperfusion, or lethal intrapericardial rupture.',
    clinicalReasoning: 'Beta-blockade must precede any vasodilator to suppress reflex sympathetic surge and dP/dt, guided by the higher blood pressure arm (here 186/98 mmHg right arm). Because the patient is conscious and hypertensive with no tamponade physiology, pericardiocentesis must be avoided and immediate surgical repair prioritised per ESC 2024 PAAD guidelines.',
    clinicalManagementImplications: 'Cross-match blood products immediately, monitor invasive arterial pressure in the higher-reading limb, maintain IV opiate analgesia to blunt catecholamine surges, and arrange lifelong post-repair aortic surveillance imaging.',
    examinationPearl: 'In acute Type A aortic dissection, always control heart rate with IV beta-blockade BEFORE adding a vasodilator, target SBP 100-120 mmHg using the higher-pressure arm, and avoid pericardiocentesis unless in refractory arrest/tamponade as an immediate bridge to theatre.',
    commonExaminationTrap: 'Performing bedside pericardiocentesis for a non-tamponade haemopericardium in Type A dissection, which can abruptly decompress the pericardial space and trigger fatal aortic rupture.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'ct', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1143',
    batchId: 'phase-7a-batch-23',
    title: 'Revascularisation Strategy in Chronic Limb-Threatening Ischaemia',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Lower extremity peripheral arterial disease and CLTI',
    learningObjective: 'Apply WIfI staging and surgical versus endovascular revascularisation evidence in chronic limb-threatening ischaemia.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 110,
    patientDemographics: '67-year-old man',
    medicalHistory: 'Type 2 diabetes mellitus, ex-smoker, hypertension, and prior coronary stenting 4 years ago. Presents with a non-healing 2 cm lateral right forefoot ulcer and nocturnal rest pain for 5 weeks. Good functional status with low-to-moderate surgical risk.',
    clinicalExamination: 'BP 134/76 mmHg, HR 72 bpm. Absent right popliteal, dorsalis pedis, and posterior tibial pulses; dependent rubor and forefoot ulcer without deep purulence or systemic sepsis. Good-calibre ipsilateral great saphenous vein (4.2 mm diameter) on duplex ultrasound.',
    clinicalVignette: 'A 67-year-old man with good surgical fitness presents with chronic limb-threatening ischaemia of the right lower limb (WIfI Stage 3: Wound 2, Ischaemia 3, Foot Infection 0). CT angiography reveals a 22 cm heavily calcified superficial femoral and above-knee popliteal occlusion with patent distal popliteal and two-vessel tibial runoff. Vein mapping confirms an adequate single-segment ipsilateral great saphenous vein (4.2 mm). Alongside optimal medical therapy, what is the most appropriate revascularisation strategy?',
    investigations: [
      { label: 'Ankle and Toe Pressures', value: 'Right ABI 0.36, absolute ankle pressure 48 mmHg, toe pressure 22 mmHg', abnormal: true },
      { label: 'CT Angiography', value: '22 cm calcified occlusion of right SFA and proximal popliteal artery; patent below-knee popliteal and anterior/posterior tibial runoff', abnormal: true },
      { label: 'Venous Duplex Mapping', value: 'Continuous ipsilateral great saphenous vein diameter 3.8-4.5 mm throughout thigh and calf', abnormal: false },
      { label: 'Cardiopulmonary Assessment', value: 'LVEF 56%, eGFR 68 mL/min/1.73m2, independent ambulation prior to ulcer onset', abnormal: false }
    ],
    options: [
      'Supervised exercise therapy alone for 6 months before considering revascularisation',
      'Primary below-knee amputation to avoid procedural morbidity',
      'Autologous single-segment great saphenous vein surgical bypass combined with intensive cardiovascular risk reduction',
      'Prosthetic PTFE bypass in preference to autologous vein to shorten operative time',
      'Systemic intravenous prostacyclin infusion as definitive limb-salvage therapy'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In surgical-fit patients with chronic limb-threatening ischaemia (CLTI), complex long-segment femoropopliteal occlusive disease, and an adequate single-segment great saphenous vein (GSV), autologous GSV surgical bypass is favoured over endovascular-first therapy or prosthetic grafting (supported by BEST-CLI Cohort 1 and ESC 2024 PAAD guidelines) to maximise major adverse limb event-free survival, paired with intensive medical therapy and wound care.',
    incorrectOptionExplanations: {
      '0': 'Supervised exercise therapy is first-line for intermittent claudication, not CLTI (rest pain/tissue loss), where prompt revascularisation is urgent to prevent major amputation.',
      '1': 'Primary amputation is reserved for unsalvageable necrotic limbs, non-ambulatory patients with severe contractures, or failed revascularisation with uncontrollable sepsis—none of which apply here.',
      '3': 'Autologous single-segment GSV provides markedly superior long-term patency and lower infection rates than prosthetic PTFE grafts in infrainguinal bypass.',
      '4': 'Prostanoids have limited efficacy and are never a substitute for revascularisation in anatomically reconstructible CLTI.'
    },
    pathophysiology: 'Multilevel atherosclerotic arterial occlusion reduces distal perfusion pressure below the metabolic threshold required for resting tissue viability and wound healing (toe pressure <30 mmHg, ankle pressure <50 mmHg), creating high 1-year risk of major amputation and cardiovascular mortality.',
    clinicalReasoning: 'The WIfI (Wound, Ischaemia, foot Infection) classification quantifies amputation risk and confirms urgent revascularisation benefit. When evaluating surgical versus endovascular revascularisation in CLTI, the ESC 2024 PAAD guidelines emphasise multidisciplinary vascular team assessment of patient risk, limb severity, anatomical complexity, and autologous vein availability—favouring GSV bypass in fit patients with long calcified occlusions and an adequate single-segment vein.',
    clinicalManagementImplications: 'Pair revascularisation with smoking cessation, high-intensity statin (LDL-C <1.4 mmol/L), glycaemic control, podiatric offloading, and post-revascularisation antithrombotic therapy (e.g., low-dose rivaroxaban 2.5 mg twice daily plus aspirin per VOYAGER PAD in low bleeding-risk patients).',
    examinationPearl: 'In chronic limb-threatening ischaemia, WIfI staging guides urgency, and an adequate single-segment great saphenous vein in a fit patient with complex femoropopliteal occlusion favours autologous surgical bypass.',
    commonExaminationTrap: 'Treating CLTI with supervised exercise therapy as if it were stable intermittent claudication, delaying urgent revascularisation and leading to limb loss.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'ct', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1144',
    batchId: 'phase-7a-batch-23',
    title: 'Pregnancy-Associated Spontaneous Coronary Artery Dissection Management',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Pregnancy-associated acute coronary syndromes',
    learningObjective: 'Recognise pregnancy-associated spontaneous coronary artery dissection and select conservative medical management over routine percutaneous coronary intervention when haemodynamically stable.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '33-year-old woman',
    medicalHistory: 'Delivered a healthy term infant via uncomplicated vaginal delivery 9 days ago. No traditional cardiovascular risk factors, no smoking, no hypertension or hyperlipidaemia.',
    clinicalExamination: 'BP 118/72 mmHg, HR 76 bpm, SpO2 99% on room air. Chest pain has now resolved after intravenous morphine and nitrates. Clear lungs, normal heart sounds, no murmurs.',
    clinicalVignette: 'A 33-year-old woman who is 9 days postpartum presents with acute central chest pain, anterior T-wave inversion, and elevated high-sensitivity troponin I. Urgent coronary angiography shows a smooth, long diffuse narrowing (Type 2 spontaneous coronary artery dissection) of the mid-to-distal left anterior descending artery with preserved TIMI 3 flow and normal left main, circumflex, and right coronary arteries. She is now pain-free and haemodynamically stable. What is the most appropriate management?',
    investigations: [
      { label: 'ECG', value: 'Sinus rhythm 76 bpm with deep symmetrical T-wave inversions in V2-V5', abnormal: true },
      { label: 'High-Sensitivity Troponin I', value: '1,420 ng/L (URL <16 ng/L)', abnormal: true },
      { label: 'Coronary Angiogram', value: 'Long smooth diffuse tapering of mid-to-distal LAD (Type 2 SCAD) with TIMI 3 distal flow; other coronaries normal', abnormal: true },
      { label: 'Transthoracic Echo', value: 'Mild apical hypokinesis, LVEF 51%, no LV thrombus', abnormal: true }
    ],
    options: [
      'Immediate systemic intravenous thrombolysis with tenecteplase to dissolve the intramural haematoma',
      'Routine drug-eluting stent implantation across the entire dissected mid-to-distal LAD segment',
      'Emergency coronary artery bypass grafting to the left anterior descending artery',
      'Conservative medical management with beta-blocker, aspirin, inpatient monitoring, and screening for fibromuscular dysplasia',
      'High-intensity dual antiplatelet therapy plus lifelong therapeutic oral anticoagulation'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In clinically stable patients with spontaneous coronary artery dissection (SCAD) affecting a non-left-main vessel with preserved TIMI 3 flow and resolved ischaemia, conservative medical management is strongly preferred because most dissected arteries heal spontaneously within weeks to months, whereas PCI carries high rates of iatrogenic haematoma propagation and technical failure. Beta-blockers reduce arterial shear stress and recurrence risk, and patients should be screened for extra-coronary arteriopathies such as fibromuscular dysplasia.',
    incorrectOptionExplanations: {
      '0': 'Thrombolysis is contraindicated in SCAD because it expands the intramural haematoma, worsens luminal compression, and risks coronary rupture or postpartum haemorrhage.',
      '1': 'PCI in SCAD is associated with high procedural failure, wire entry into the false lumen, and proximal/distal propagation of intramural haematoma; it is reserved for ongoing ischaemia, TIMI 0-1 flow in a large proximal territory, left main involvement, or haemodynamic instability.',
      '2': 'Emergency CABG is reserved for left main dissection, proximal multivessel dissection with ongoing ischaemia/shock, or failed PCI—not stable mid-distal LAD SCAD with TIMI 3 flow.',
      '4': 'Therapeutic anticoagulation can worsen intramural haematoma expansion and should be discontinued once SCAD is confirmed unless another compelling indication exists.'
    },
    pathophysiology: 'Pregnancy-associated SCAD is driven by hormonal weakening of the arterial media (oestrogen/progesterone-induced structural remodelling) combined with late-pregnancy and peripartum haemodynamic shear stress, causing an intramural haematoma that compresses the true coronary lumen.',
    clinicalReasoning: 'Postpartum women presenting with ACS have a high pre-test probability of SCAD, which accounts for over 40% of pregnancy-associated myocardial infarctions. Because spontaneous arterial healing occurs in the vast majority of conservatively treated cases and coronary fragility makes stenting hazardous, ESC 2023 ACS and ACC/AHA 2025 ACS guidance endorse conservative management with inpatient telemetry (3-5 days for early extension risk), beta-blockade (labetalol or metoprolol if breastfeeding), and counselling regarding future pregnancy recurrence risk.',
    clinicalManagementImplications: 'Advise dedicated cardiac rehabilitation tailored to SCAD, avoid high-intensity isometric straining, arrange head-to-pelvis CT or MR angiography for fibromuscular dysplasia, and provide preconception counselling as recurrence risk in subsequent pregnancies is substantial.',
    examinationPearl: 'In haemodynamically stable SCAD with TIMI 3 flow and no left main disease, conservative therapy (beta-blocker + aspirin) beats PCI because stenting propagates intramural haematoma and most vessels heal spontaneously.',
    commonExaminationTrap: 'Stenting a stable Type 2 mid-distal LAD SCAD lesion with TIMI 3 flow or administering thrombolysis, either of which can catastrophically extend the dissection into the left main stem.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' }
    ],
    relatedModuleLinks: ['qbank', 'angiography', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1145',
    batchId: 'phase-7a-batch-23',
    title: 'Fluoropyrimidine-Induced Coronary Vasospasm in Cardio-Oncology',
    category: 'Cardio-oncology',
    subcategory: 'Fluoropyrimidine vascular and ischaemic cardiotoxicity',
    learningObjective: 'Recognise fluoropyrimidine-induced coronary vasospasm, deliver immediate acute management, and plan safe oncological reassessment.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '58-year-old woman',
    medicalHistory: 'Stage III colorectal adenocarcinoma started on first-cycle continuous infusional 5-fluorouracil (FOLFOX) 36 hours ago. Mild hyperlipidaemia; no prior angina or myocardial infarction.',
    clinicalExamination: 'BP 138/82 mmHg, HR 96 bpm, SpO2 98% on room air. Crushing central chest pain at rest with diaphoresis during the 5-FU infusion. Normal cardiorespiratory examination.',
    clinicalVignette: 'A 58-year-old woman receiving her first 46-hour continuous infusion of 5-fluorouracil for colorectal cancer develops acute resting central chest pain with transient 3 mm ST-segment elevation in leads II, III, and aVF that partially resolves with sublingual glyceryl trinitrate. She remains haemodynamically stable. What is the most appropriate immediate management?',
    investigations: [
      { label: 'ECG (during pain)', value: 'Sinus rhythm 96 bpm with 3 mm ST elevation in leads II, III, aVF and reciprocal ST depression in I, aVL', abnormal: true },
      { label: 'ECG (10 min post-GTN)', value: 'Near-complete resolution of inferior ST elevation', abnormal: false },
      { label: 'High-Sensitivity Troponin T', value: '18 ng/L (URL <14 ng/L)', abnormal: true },
      { label: 'Bedside Echo', value: 'Normal biventricular systolic function (LVEF 62%), no resting wall motion abnormality after pain resolution', abnormal: false }
    ],
    options: [
      'Continue the 5-fluorouracil infusion at 50% rate while adding oral bisoprolol',
      'Switch immediately to oral capecitabine without stopping fluoropyrimidine exposure',
      'Administer intravenous beta-blocker monotherapy and resume chemotherapy after 6 hours',
      'Proceed directly to empirical systemic thrombolysis before excluding vasospasm',
      'Immediately stop the 5-fluorouracil infusion, initiate nitrates and a calcium channel blocker, and exclude underlying obstructive coronary artery disease'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Fluoropyrimidines (5-fluorouracil and its oral prodrug capecitabine) classically cause acute coronary vasospasm—most commonly during the first cycle of continuous infusion. Immediate discontinuation of the drug, administration of nitrates and a vasodilatory calcium channel blocker (such as diltiazem or amlodipine), continuous ECG monitoring, and diagnostic workup to exclude underlying obstructive CAD (CT or invasive angiography) are mandatory.',
    incorrectOptionExplanations: {
      '0': 'Continuing 5-FU during active ischaemia risks myocardial infarction, ventricular fibrillation, and sudden death, and beta-blockers can exacerbate unopposed alpha-mediated coronary vasospasm.',
      '1': 'Capecitabine is an oral prodrug of 5-FU and carries cross-reactivity for recurrent coronary vasospasm; switching directly to capecitabine is unsafe.',
      '2': 'Beta-blocker monotherapy is inappropriate for coronary vasospasm and premature rechallenge without multidisciplinary cardio-oncology planning carries high recurrence risk.',
      '3': 'Systemic thrombolysis is contraindicated in transient nitrate-responsive vasospasm with rapid ST resolution and increases bleeding risk in an active malignancy patient.'
    },
    pathophysiology: '5-Fluorouracil and its metabolites induce endothelial nitric oxide synthase dysfunction, vascular smooth muscle protein kinase C activation, and direct endothelin-1-mediated epicardial and microvascular coronary vasospasm.',
    clinicalReasoning: 'Transient ST elevation resolving with GTN during a first-cycle continuous 5-FU infusion is the hallmark presentation of fluoropyrimidine vasospasm. Per ESC 2022 Cardio-Oncology guidelines, stopping the infusion immediately and treating with nitrates/calcium channel blockers is essential; after ruling out obstructive CAD, oncology and cardiology should jointly explore non-fluoropyrimidine regimens (e.g., raltitrexed) or, only if no effective alternative exists, carefully monitored inpatient bolus-regimen rechallenge under prophylactic diltiazem and long-acting nitrate cover.',
    clinicalManagementImplications: 'Document fluoropyrimidine cardiotoxicity prominently in the oncology record to prevent inadvertent capecitabine substitution, and assess dihydropyrimidine dehydrogenase (DPYD) status if systemic toxicity coexists.',
    examinationPearl: '5-FU and capecitabine share identical vasospastic cardiotoxicity; immediately halt the drug, treat with nitrates and calcium channel blockers (avoid beta-blockers alone), and exclude underlying CAD.',
    commonExaminationTrap: 'Substituting oral capecitabine after 5-FU-induced coronary vasospasm or giving beta-blocker monotherapy, which worsens alpha-adrenergic coronary vasoconstriction.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1146',
    batchId: 'phase-7a-batch-23',
    title: 'Multimodality Nuclear and CT Imaging in Suspected Prosthetic Valve Endocarditis',
    category: 'Infective endocarditis',
    subcategory: 'Prosthetic valve endocarditis diagnostic imaging',
    learningObjective: 'Apply ESC 2023 diagnostic imaging criteria using 18F-FDG PET/CT and cardiac CT when echocardiography is inconclusive in suspected late prosthetic valve endocarditis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '71-year-old man',
    medicalHistory: 'Mechanical St Jude aortic valve replacement 6 years ago for calcific aortic stenosis. Presents with 3 weeks of night sweats, malaise, and low-grade fevers. No recent dental or surgical procedures.',
    clinicalExamination: 'Temp 38.2 C, BP 128/68 mmHg, HR 88 bpm. Crisp mechanical prosthetic click with a soft grade 2/6 systolic flow murmur, no new diastolic murmur, and no peripheral stigmata.',
    clinicalVignette: 'A 71-year-old man with a mechanical aortic valve implanted 6 years ago presents with 3 weeks of persistent fevers and three positive blood culture sets growing Enterococcus faecalis. Both transthoracic and transoesophageal echocardiography are technically limited by dense prosthetic acoustic shadowing, showing normal leaflet mobility and no definitive vegetation or abscess. Clinical suspicion for prosthetic valve endocarditis remains high ("possible IE"). What is the most appropriate next investigation?',
    investigations: [
      { label: 'Blood Cultures', value: '3/3 sets positive for Enterococcus faecalis', abnormal: true },
      { label: 'Inflammatory Markers', value: 'CRP 94 mg/L, normocytic anaemia Hb 104 g/L', abnormal: true },
      { label: 'Transthoracic Echo', value: 'Mechanical AVR mean gradient 14 mmHg, severe posterior acoustic shadowing', abnormal: true },
      { label: 'Transoesophageal Echo', value: 'Normal mechanical disc excursion; shadowing obscures anterior and posterior aortic root annulus; no definite vegetation', abnormal: true }
    ],
    options: [
      '18F-FDG PET/CT (with myocardial suppression preparation) and/or ECG-gated cardiac CT angiography',
      'Stop antibiotics and reassure the patient because negative TOE excludes prosthetic valve endocarditis',
      'Proceed directly to invasive coronary angiography with aortography to visualise vegetations',
      'Perform cardiac MRI with late gadolinium enhancement as the primary test for prosthetic valve vegetations',
      'Obtain a single repeat transthoracic echocardiogram in 4 weeks without further imaging'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'In suspected prosthetic valve endocarditis (PVE) where TTE and TOE are negative or inconclusive ("possible IE") despite high clinical suspicion, the ESC 2023 Infective Endocarditis guidelines give a Class I recommendation for 18F-FDG PET/CT (highly specific >3 months after valve implantation when focal/heterogeneous periprosthetic uptake is demonstrated after low-carbohydrate myocardial suppression) and/or ECG-gated cardiac CT to detect paravalvular abscesses, pseudoaneurysms, and fistulae—both qualifying as major diagnostic imaging criteria.',
    incorrectOptionExplanations: {
      '1': 'Up to 20-30% of prosthetic valve endocarditis cases have inconclusive or initially negative TOE due to metallic acoustic shadowing; stopping therapy would be fatal.',
      '2': 'Invasive angiography cannot reliably detect vegetations or early periannular abscesses and risks embolising friable aortic valve vegetations.',
      '3': 'Cardiac MRI has poor spatial/temporal resolution for mobile vegetations and suffers from severe susceptibility artefacts around mechanical prostheses.',
      '4': 'Waiting 4 weeks without definitive diagnostic workup risks progressive aortic root destruction, complete heart block, systemic embolisation, and death.'
    },
    pathophysiology: 'Prosthetic valve endocarditis typically involves the suture ring and periannular tissue rather than the leaflets alone; metallic components cause ultrasound shadowing that masks early perivalvular inflammation, which is instead avidly detected by macrophage 18F-FDG uptake and high-resolution cardiac CT.',
    clinicalReasoning: 'Because his mechanical AVR was implanted 6 years ago (well beyond the 3-month postoperative inflammatory window), intense focal periprosthetic uptake on 18F-FDG PET/CT has high sensitivity and specificity for PVE and also screens whole-body silent septic emboli and portal of entry (e.g., colonic neoplasia in E. faecalis/S. gallolyticus bacteraemia). ECG-gated cardiac CT complements PET by delineating exact paravalvular abscess anatomy and coronary arteries.',
    clinicalManagementImplications: 'Initiate guideline-directed IV antimicrobial therapy (e.g., ampicillin plus ceftriaxone for E. faecalis) under Endocarditis Team oversight, monitor daily ECGs for PR prolongation, and arrange colonoscopy to exclude a gastrointestinal portal of entry once stable.',
    examinationPearl: 'When TTE/TOE are inconclusive in suspected prosthetic valve endocarditis >3 months post-surgery, 18F-FDG PET/CT and cardiac CT are Class I major imaging criteria that reclassify "possible" to "definite" PVE.',
    commonExaminationTrap: 'Excluding prosthetic valve endocarditis on the basis of a technically limited negative TOE when metallic shadowing obscures the periannular ring.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'ct', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1147',
    batchId: 'phase-7a-batch-23',
    title: 'SCAI Shock Staging and Mechanical Circulatory Support Selection in AMI Cardiogenic Shock',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Cardiogenic shock escalation and temporary MCS',
    learningObjective: 'Stage deteriorating cardiogenic shock using the SCAI classification and apply contemporary randomised trial evidence when selecting temporary mechanical circulatory support.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 110,
    patientDemographics: '68-year-old man',
    medicalHistory: 'Presented 6 hours ago with anterior STEMI and underwent primary PCI to a proximal LAD occlusion (TIMI 3 flow restored). No out-of-hospital cardiac arrest and neurologically intact.',
    clinicalExamination: 'BP 82/54 mmHg (MAP 63 mmHg) on noradrenaline 0.35 ug/kg/min and dobutamine 7.5 ug/kg/min, HR 116 bpm, cool mottled extremities, oliguria (12 mL/h over 3 hours), bilateral basal crackles.',
    clinicalVignette: 'A 68-year-old man with anterior STEMI who underwent successful culprit-only primary PCI 4 hours ago is deteriorating on escalating noradrenaline and dobutamine. Arterial lactate has climbed from 2.9 to 5.6 mmol/L with worsening oliguria and severe LV dysfunction (LVEF 22%), while right ventricular function is preserved and oxygenation is adequate on 4 L/min nasal oxygen. He had no cardiac arrest and is fully conscious. Which statement best aligns with contemporary SCAI staging and randomised trial evidence for mechanical circulatory support?',
    investigations: [
      { label: 'Arterial Blood Gas', value: 'pH 7.26, lactate 5.6 mmol/L (up from 2.9 mmol/L 3 hours earlier), PaO2 11.4 kPa on 4 L/min O2', abnormal: true },
      { label: 'Transthoracic Echo', value: 'LVEF 22% with extensive anterior akinesia, preserved RV TAPSE 19 mm, no severe MR or VSD, LVOT VTI 9 cm', abnormal: true },
      { label: 'Renal Function', value: 'Urine output 12 mL/h, creatinine rose from 98 to 164 umol/L', abnormal: true },
      { label: 'Haemodynamics', value: 'MAP 63 mmHg on noradrenaline + dobutamine, cardiac power output 0.52 W, PAWP 26 mmHg', abnormal: true }
    ],
    options: [
      'He is in SCAI Stage B ("Beginning") shock, and routine intra-aortic balloon pump insertion is Class I recommended',
      'He is in SCAI Stage D ("Deteriorating") shock; routine VA-ECMO showed no 30-day survival benefit in ECLS-SHOCK, whereas a microaxial flow pump improved 180-day survival in selected non-comatose STEMI-CS patients in DanGer Shock',
      'He is in SCAI Stage C ("Classic") shock, and immediate multivessel non-culprit PCI during the index shock episode reduces 30-day mortality',
      'He should receive immediate routine VA-ECMO because ECLS-SHOCK demonstrated a 40% relative reduction in 30-day all-cause mortality',
      'High-dose epinephrine infusion is preferred over noradrenaline as the first-line vasopressor in AMI cardiogenic shock'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Failure to stabilise with rising lactate (2.9 -> 5.6 mmol/L) and worsening end-organ hypoperfusion despite escalating dual vasoactive agents defines SCAI Stage D ("Deteriorating") cardiogenic shock. In ECLS-SHOCK, routine early VA-ECMO in AMI-CS failed to reduce 30-day mortality and increased major bleeding and limb ischaemia, whereas DanGer Shock demonstrated a significant 180-day survival benefit (NNT ~8) with microaxial LV unloading (Impella CP) in carefully selected non-comatose STEMI-CS patients with isolated LV failure (at the cost of higher bleeding, limb ischaemia, and renal replacement therapy).',
    incorrectOptionExplanations: {
      '0': 'SCAI Stage B patients have hypotension or tachycardia WITHOUT hypoperfusion (normal lactate/urine output), and IABP-SHOCK II showed no mortality benefit for routine IABP in AMI-CS (Class III).',
      '2': 'Rising lactate despite escalating inotropes/vasopressors represents Stage D (Deteriorating), not Stage C, and CULPRIT-SHOCK proved that culprit-only PCI is superior to immediate multivessel PCI in AMI-CS.',
      '3': 'ECLS-SHOCK (2023) was a neutral trial for 30-day mortality (47.8% ECLS vs 49.0% control) with significantly more severe bleeding and peripheral vascular complications.',
      '4': 'Noradrenaline is the preferred first-line vasopressor; epinephrine increases refractory shock, lactic acidosis, and arrhythmias compared with noradrenaline (OptimaCC).'
    },
    pathophysiology: 'Extensive anterior myocardial necrosis severely depresses LV stroke work and cardiac power output (<0.6 W), initiating a downward spiral of systemic hypoperfusion, coronary underperfusion, neurohormonal vasoconstriction, and progressive multiorgan failure.',
    clinicalReasoning: 'Accurate SCAI staging triggers rapid multidisciplinary shock team activation before irreversible Stage E (Extremis) ensues. Unlike VA-ECMO—which increases LV afterload and showed no benefit in unselected AMI-CS (ECLS-SHOCK)—direct transvalvular LV unloading matched this patient\'s exact DanGer Shock phenotype (STEMI, non-comatose/no prolonged arrest, isolated severe LV failure with LVEF <45%, lactate >=2.5 mmol/L).',
    clinicalManagementImplications: 'Activate the regional shock team promptly, use invasive haemodynamics (PA catheter) to guide unloading and decongestion, carefully assess iliofemoral vasculature to mitigate limb ischaemia, and avoid escalating high-dose catecholamine toxicity.',
    examinationPearl: 'Know the four landmark AMI-CS trial verdicts: IABP-SHOCK II (neutral), CULPRIT-SHOCK (culprit-only PCI wins), ECLS-SHOCK (routine VA-ECMO neutral + bleeding), DanGer Shock (Impella CP lowers 180-day mortality in selected non-comatose STEMI-CS).',
    commonExaminationTrap: 'Misclassifying worsening lactate on escalating vasopressors as SCAI Stage C or recommending routine VA-ECMO/IABP despite neutral landmark randomised trials.',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-ecls-shock-2023', 'trial-danger-shock', 'study-iabp-shock-ii-2012'],
    relatedModuleLinks: ['qbank', 'haemodynamics', 'trials', 'cases']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1148',
    batchId: 'phase-7a-batch-23',
    title: 'High-Dose Insulin Euglycaemic Therapy in Severe Beta-Blocker Overdose',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Cardiovascular toxicology and antidote management',
    learningObjective: 'Manage refractory cardiogenic shock from severe beta-blocker overdose using high-dose insulin euglycaemic therapy and glucagon alongside vasoactive support.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '44-year-old woman',
    medicalHistory: 'Intentional ingestion of 4.8 g of sustained-release propranolol 3 hours prior to emergency department arrival. History of migraine and depression.',
    clinicalExamination: 'BP 66/38 mmHg, HR 36 bpm, GCS 13/15, cool extremities, capillary refill 5 seconds. No focal neurological signs.',
    clinicalVignette: 'A 44-year-old woman presents 3 hours after an intentional overdose of 4.8 g sustained-release propranolol with refractory hypotension (66/38 mmHg), junctional bradycardia (36 bpm), QRS prolongation (134 ms), and lactic acidosis despite 2 L of intravenous crystalloid, IV atropine 3 mg, IV calcium chloride, and an initial noradrenaline infusion. Bedside echo shows severely depressed biventricular contractility (LVEF 25%). What is the most appropriate next pharmacological intervention?',
    investigations: [
      { label: 'ECG', value: 'Junctional bradycardia at 36 bpm, QRS duration 134 ms, QTc 470 ms', abnormal: true },
      { label: 'Venous Blood Gas', value: 'pH 7.24, lactate 6.1 mmol/L, glucose 5.4 mmol/L, potassium 4.3 mmol/L', abnormal: true },
      { label: 'Bedside Echo', value: 'Severe global biventricular hypokinesis (LVEF 25%), non-dilated chambers', abnormal: true },
      { label: 'Serum Toxicology', value: 'Paracetamol and salicylate undetectable', abnormal: false }
    ],
    options: [
      'Administer intravenous amiodarone to prevent ventricular fibrillation from QRS widening',
      'Initiate immediate haemodialysis because propranolol is highly dialysable',
      'Initiate high-dose insulin euglycaemic therapy (1 U/kg bolus then 1 U/kg/h titrated with dextrose/potassium monitoring), IV glucagon, and IV sodium bicarbonate for sodium-channel blockade',
      'Administer intravenous digoxin-specific Fab fragments and oral activated charcoal alone',
      'Stop noradrenaline and administer intravenous diltiazem to reduce myocardial oxygen demand'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Severe beta-blocker overdose causing refractory cardiogenic shock requires high-dose insulin euglycaemic therapy (HIET: 1 unit/kg IV bolus followed by 0.5-1 unit/kg/h infusion, titrated upward up to 10 units/kg/h with continuous dextrose infusion and frequent glucose/potassium checks) as the most potent positive inotrope, combined with IV glucagon (bypassing beta-receptors to raise cAMP) and IV sodium bicarbonate specifically for propranolol\'s membrane-stabilising sodium-channel blockade (QRS >120 ms).',
    incorrectOptionExplanations: {
      '0': 'Amiodarone worsens bradycardia, AV nodal suppression, and myocardial depression in beta-blocker toxicity.',
      '1': 'Propranolol is highly lipophilic, extensively protein-bound, and has a large volume of distribution, making it non-dialysable (unlike water-soluble atenolol or sotalol).',
      '3': 'Digoxin-specific Fab fragments have no activity against beta-blockers, and charcoal alone cannot reverse established cardiogenic shock.',
      '4': 'Calcium channel blockers such as diltiazem are strictly contraindicated as they compound refractory bradycardia and cardiogenic shock.'
    },
    pathophysiology: 'Massive beta-1 receptor blockade suppresses intracellular cAMP and calcium influx causing severe negative inotropy and chronotropy; propranolol additionally blocks fast cardiac voltage-gated sodium channels (causing QRS widening and seizures). High-dose insulin shifts stressed myocardium from free fatty acid to glucose utilisation, increases intracellular calcium handling, and exerts direct microvascular vasodilatory and potent inotropic effects.',
    clinicalReasoning: 'Because HIET takes 15-45 minutes to achieve full inotropic effect, it must be initiated early alongside catecholamines and glucagon (3-5 mg IV bolus followed by infusion), while hypertonic sodium bicarbonate treats the wide QRS (134 ms) from propranolol\'s Class IA-like sodium channel blockade. Intravenous lipid emulsion (20%) and VA-ECMO serve as rescue therapies for refractory lipophilic propranolol arrest/shock.',
    clinicalManagementImplications: 'Monitor capillary/arterial glucose every 15-30 minutes and serum potassium hourly (hypokalaemia from intracellular shift—replace only if <3.0 mmol/L to avoid rebound hyperkalaemia on weaning), and alert the VA-ECMO team early given sustained-release ingestion.',
    examinationPearl: 'In severe beta-blocker or CCB shock, start high-dose insulin euglycaemic therapy (HIET, 1 U/kg bolus + infusion) early; for propranolol specifically, add IV sodium bicarbonate for QRS >120 ms and remember it is NOT dialysable.',
    commonExaminationTrap: 'Delaying high-dose insulin therapy while relying solely on glucagon (which rapidly depletes and causes vomiting/tachyphylaxis) or attempting haemodialysis for lipophilic propranolol.',
    guidelineIds: [
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C-LD' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'haemodynamics']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1149',
    batchId: 'phase-7a-batch-23',
    title: 'Exercise Right Heart Catheterisation for Occult HFpEF Diagnosis',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Exercise haemodynamics and HFpEF physiology',
    learningObjective: 'Interpret invasive supine exercise right heart catheterisation haemodynamics to diagnose occult heart failure with preserved ejection fraction.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '69-year-old woman',
    medicalHistory: 'Hypertension, obesity (BMI 33 kg/m2), and progressive exertional dyspnoea (NYHA Class II-III) for 10 months. Normal spirometry, normal CT pulmonary angiography, and no obstructive CAD on coronary CT angiography.',
    clinicalExamination: 'BP 136/80 mmHg, HR 70 bpm, SpO2 98% on air. JVP not elevated at rest, clear lungs, no peripheral oedema.',
    clinicalVignette: 'A 69-year-old woman with unexplained exertional dyspnoea has normal resting natriuretic peptides (NT-proBNP 95 ng/L, obese phenotype) and an equivocal resting echocardiogram (LVEF 63%, average E/e\' 11, TRV 2.5 m/s, HFA-PEFF score 4). She undergoes supine bicycle exercise right heart catheterisation. Resting PAWP is 12 mmHg and cardiac output is 5.0 L/min; at 60 W peak exercise, PAWP surges to 29 mmHg (with prominent V-waves to 38 mmHg), mPAP reaches 46 mmHg, and cardiac output rises to 9.6 L/min. What is the most accurate haemodynamic interpretation?',
    investigations: [
      { label: 'Resting RHC', value: 'RAP 6 mmHg, mPAP 19 mmHg, PAWP 12 mmHg, CO 5.0 L/min, PVR 1.4 Wood units', abnormal: false },
      { label: 'Peak Exercise RHC (60 W)', value: 'RAP 14 mmHg, mPAP 46 mmHg, PAWP 29 mmHg, CO 9.6 L/min, PVR 1.8 Wood units', abnormal: true },
      { label: 'Derived Exercise Slopes', value: 'Delta-PAWP / Delta-CO slope = 3.7 mmHg/L/min; Delta-mPAP / Delta-CO slope = 5.9 mmHg/L/min', abnormal: true },
      { label: 'Resting NT-proBNP', value: '95 ng/L (low-normal in BMI 33 kg/m2)', abnormal: false }
    ],
    options: [
      'Normal physiological exercise response because resting PAWP is below 15 mmHg',
      'Pre-capillary exercise pulmonary arterial hypertension driven by severe pulmonary vasoconstriction',
      'Deconditioning alone because cardiac output nearly doubled with exercise',
      'Diagnostic of occult HFpEF based on peak supine exercise PAWP >=25 mmHg and PAWP/CO slope >2.0 mmHg/L/min',
      'Constrictive pericarditis because right atrial pressure rose to 14 mmHg during exercise'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In patients with normal resting filling pressures and an intermediate probability of HFpEF, invasive exercise right heart catheterisation is the diagnostic gold standard. A supine exercise PAWP >=25 mmHg (here 29 mmHg) and an abnormal PAWP/cardiac output slope >2.0 mmHg/L/min (here [29 - 12] / [9.6 - 5.0] = 3.7 mmHg/L/min) definitively confirm occult HFpEF, with the secondary rise in mPAP/CO slope (>3.0 mmHg/L/min) driven passively by left atrial hypertension (exercise PVR remained low at 1.8 Wood units).',
    incorrectOptionExplanations: {
      '0': 'Normal resting PAWP (<15 mmHg) does not exclude HFpEF; as shown by Borlaug et al. (2010), roughly one-third to one-half of early/obese HFpEF patients have normal resting pressures but develop dramatic pathological LA pressure elevation on exertion.',
      '1': 'Exercise PVR remained low (1.8 Wood units) while PAWP rose from 12 to 29 mmHg, proving post-capillary left heart congestion rather than pre-capillary PAH.',
      '2': 'Although cardiac output rose appropriately from 5.0 to 9.6 L/min, doing so required a severely pathological surge in left ventricular filling pressure (PAWP 29 mmHg), which does not occur in simple deconditioning.',
      '4': 'Moderate RAP elevation proportional to venous return during exercise with a wide PAWP-RAP separation (29 vs 14 mmHg) does not indicate pericardial constriction.'
    },
    pathophysiology: 'Impaired left ventricular active relaxation, increased passive myocardial chamber stiffness, and reduced left atrial compliance prevent accommodation of increased exercise venous return, causing an abrupt steep rise in PAWP, pulmonary capillary congestion, and exertional dyspnoea.',
    clinicalReasoning: 'Obesity suppresses natriuretic peptide levels (increased adipose clearance and lower wall stress), often yielding false-negative resting NT-proBNP and indeterminate HFA-PEFF scores (2-4 points). Applying the Borlaug 2010, ERS 2017 exercise haemodynamic, and HFA-ESC 2019 criteria—supine exercise PAWP >=25 mmHg and delta-PAWP/delta-CO >2.0 mmHg/L/min—establishes a definitive HFpEF diagnosis and unlocks evidence-based therapy.',
    clinicalManagementImplications: 'Initiate an SGLT2 inhibitor (Class I for HFpEF), loop diuretic as needed for congestion, blood pressure optimisation, structured aerobic exercise training, and weight-management pharmacotherapy (e.g., GLP-1 receptor agonist in obesity-related HFpEF).',
    examinationPearl: 'Gold-standard invasive supine exercise RHC criteria for occult HFpEF: peak exercise PAWP >=25 mmHg and/or PAWP/CO slope >2.0 mmHg/L/min (normal resting PAWP and NT-proBNP do not exclude obese HFpEF).',
    commonExaminationTrap: 'Ruling out HFpEF because resting NT-proBNP is <125 ng/L and resting PAWP is <15 mmHg in a patient with obesity and exertional dyspnoea.',
    guidelineIds: [
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ers-2017-exercise-haemodynamics', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['study-borlaug-2010-exercise-hfpef'],
    relatedModuleLinks: ['qbank', 'haemodynamics', 'echo', 'trials']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1150',
    batchId: 'phase-7a-batch-23',
    title: 'Evidence-Based Indications for Pulmonary Artery Catheterisation in Heart Failure and Shock',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Pulmonary artery catheterisation trials and clinical selection',
    learningObjective: 'Distinguish between scenarios where routine pulmonary artery catheterisation lacks survival benefit (ESCAPE, PAC-MAN) and selected indications where invasive haemodynamic monitoring improves decision-making.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 105,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Ischaemic cardiomyopathy (LVEF 24%) admitted with acute decompensated heart failure. Haemodynamically stable (BP 114/70 mmHg), warm extremities, clear clinical signs of volume overload (JVP +10 cm, bibasal crackles, ankle oedema), and responding well to intravenous furosemide (1.8 L net negative over 24 hours).',
    clinicalExamination: 'BP 114/70 mmHg, HR 82 bpm, SpO2 96% on room air. Warm peripheries, JVP 10 cm above sternal angle, bilateral ankle oedema improving.',
    clinicalVignette: 'A 62-year-old man with HFrEF (LVEF 24%) is admitted with uncomplicated "warm and wet" acute decompensated heart failure and is diuresing smoothly with stable blood pressure and improving renal function. During ward rounds, a trainee proposes inserting a pulmonary artery catheter (PAC) to tailor decongestion. Based on the ESCAPE and PAC-MAN trials and current ACC/AHA/HFSA guidelines, which recommendation is most accurate?',
    investigations: [
      { label: 'Renal Function', value: 'Creatinine 118 umol/L (baseline 114 umol/L), eGFR 58 mL/min/1.73m2', abnormal: false },
      { label: 'Lactate', value: '1.1 mmol/L (normal)', abnormal: false },
      { label: '24-Hour Fluid Balance', value: 'Urine output 3.1 L, net negative 1.8 L on IV furosemide 40 mg BD', abnormal: false },
      { label: 'Transthoracic Echo', value: 'LVEF 24%, moderate functional MR, dilated IVC 23 mm', abnormal: true }
    ],
    options: [
      'Insert a PAC routinely because ESCAPE proved a significant 6-month survival reduction in hospitalised HFrEF',
      'Insert a PAC immediately because PAC-MAN demonstrated reduced ICU mortality across all critically ill patients',
      'Insert a PAC to target a PAWP below 8 mmHg and maximise diuresis in every ADHF admission',
      'PAC placement is absolutely contraindicated in all heart failure and cardiogenic shock patients',
      'Avoid routine PAC insertion in uncomplicated responsive ADHF; reserve invasive haemodynamic monitoring for refractory shock, uncertain volume/perfusion status, worsening cardiorenal syndrome, or MCS/transplant candidacy assessment'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In the ESCAPE randomised trial of hospitalised severe symptomatic heart failure (excluding patients requiring immediate mechanical support or refractory shock) and the PAC-MAN ICU trial, routine PAC-guided therapy neither reduced mortality nor shortened hospitalisation, while increasing procedural adverse events. Accordingly, ACC/AHA/HFSA guidelines recommend against routine PAC use in uncomplicated responsive ADHF (Class III: No Benefit) and reserve PAC monitoring for refractory cardiogenic shock, unclear filling/perfusion phenotypes, progressive cardiorenal dysfunction despite therapy, or pre-LVAD/transplant evaluation (Class IIa/I).',
    incorrectOptionExplanations: {
      '0': 'ESCAPE (2005) showed no significant difference in days alive and out of hospital at 6 months (133 vs 135 days) or 6-month mortality between PAC-guided and clinical-assessment-guided care.',
      '1': 'PAC-MAN (2005) demonstrated no hospital mortality benefit (68% vs 66%) from routine PAC insertion in general UK ICU patients.',
      '2': 'Driving PAWP below 8 mmHg risks intravascular depletion, hypotension, and acute kidney injury without improving clinical outcomes in responsive ADHF.',
      '3': 'PAC monitoring is NOT contraindicated in complex shock; contemporary observational shock registries and AHA/ISHLT consensus endorse complete invasive haemodynamic profiling in refractory cardiogenic shock and MCS management to identify biventricular failure and guide unloading.'
    },
    pathophysiology: 'In clearly identifiable "warm and wet" congestion with preserved perfusion, bedside clinical assessment, serial biomarkers, and diuretic response reliably guide decongestion without exposing the patient to catheter-related infection, arrhythmia, or pulmonary artery injury; conversely, in mixed or refractory shock, direct measurement of RAP, PAWP, PAPi, and cardiac power output resolves diagnostic ambiguity.',
    clinicalReasoning: 'Understanding the exact populations enrolled in ESCAPE (non-shock ADHF where clinicians were in equipoise) and PAC-MAN prevents both overuse in straightforward diuresis and underuse in deteriorating cardiogenic shock or pre-transplant PVR assessment.',
    clinicalManagementImplications: 'Continue clinical decongestive diuresis, transition to oral diuretics once euvolaemic, and initiate/optimise quadruple GDMT prior to discharge; escalate to invasive haemodynamics only if hypotension, refractory congestion, or worsening hypoperfusion emerges.',
    examinationPearl: 'ESCAPE and PAC-MAN proved NO benefit from routine PAC placement in uncomplicated ADHF or unselected ICU patients; reserve PAC for refractory cardiogenic shock, unclear haemodynamic phenotypes, MCS weaning, and transplant/LVAD PVR evaluation.',
    commonExaminationTrap: 'Extrapolating ESCAPE (which excluded cardiogenic shock) to argue that PACs are useless in refractory shock or conversely inserting routine PACs in straightforward diuretic-responsive ADHF.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class III', levelOfEvidence: 'Level B-R' },
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C-EO' }
    ],
    trialIds: ['study-escape-2005', 'study-pac-man-2005'],
    relatedModuleLinks: ['qbank', 'haemodynamics', 'trials', 'guidelines']
  })
];
