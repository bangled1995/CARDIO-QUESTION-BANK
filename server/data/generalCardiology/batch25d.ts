import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';
import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';

export const GENERAL_CARDIOLOGY_BATCH_25D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1239',
    batchId: 'phase-7a-batch-25',
    title: 'Secundum Atrial Septal Defect Device Closure and Left Ventricular Compliance Test Occlusion',
    category: 'Adult congenital heart disease',
    subcategory: 'Secundum atrial septal defect closure in older adults',
    learningObjective: 'Assess haemodynamic suitability for percutaneous secundum ASD closure in older adults with left ventricular diastolic stiffness using balloon test occlusion.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '68-year-old woman',
    medicalHistory: 'Longstanding hypertension, diabetes, and newly diagnosed 20 mm ostium secundum atrial septal defect with adequate (>=7 mm) surrounding septal rims, right ventricular volume overload (Qp:Qs 2.1:1), normal PVR (1.6 WU), and concentric LV hypertrophy (LVEF 62%, grade II diastolic dysfunction).',
    clinicalExamination: 'BP 138/80 mmHg, HR 72 bpm. Wide fixed splitting of S2, mild RV heave, clear lung fields.',
    clinicalVignette: 'A 68-year-old woman with concentric LVH and diastolic dysfunction is referred for percutaneous transcatheter closure of a 20 mm secundum ASD (adequate rims, RV dilatation, Qp:Qs 2.1:1, PVR 1.6 Wood units). Because the ASD has been acting as a "pop-off valve" decompressing her stiff left atrium, what critical intraprocedural haemodynamic precaution is recommended before permanently releasing the ASD occluder device?',
    investigations: [
      { label: 'Transoesophageal Echo', value: '20 mm central ostium secundum ASD with >=7 mm circumferential rims; dilated RV; concentric LVH (13 mm), LVEF 62%', abnormal: true },
      { label: 'Baseline RHC', value: 'Qp:Qs 2.1:1, mPAP 25 mmHg, baseline LA/PAWP 13 mmHg, PVR 1.6 Wood units', abnormal: true }
    ],
    options: [
      'Proceed directly to permanent non-fenestrated occluder release without assessing left atrial pressure response',
      'Refuse closure in all patients over age 60 because secundum ASDs never benefit from closure in older adults',
      'Refer directly to open surgical repair because device closure cannot be performed for 20 mm secundum ASDs',
      'Perform intraprocedural temporary balloon test occlusion of the ASD for 10-15 minutes while directly measuring left atrial pressure (or LVEDP/PAWP)—if LA pressure surges sharply (>20-25 mmHg or rises >10 mmHg), precondition medically with diuretics/antihypertensives (or use a fenestrated occluder/defer closure) to prevent acute postoperative pulmonary oedema',
      'Initiate intravenous epoprostenol immediately prior to device implantation'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Percutaneous device closure is the Class I treatment of choice for haemodynamically significant secundum ASDs with adequate rims and low PVR (<3 WU) at ANY age—including older adults! However, in older patients with hypertension, LVH, or HFpEF/diastolic dysfunction, the ASD acts as a chronic left-to-right decompression "pop-off" valve masking severe LV stiffness. Abrupt permanent closure forces the full pulmonary venous return into the stiff LV, risking fulminant acute pulmonary oedema! Performing temporary intraprocedural BALLOON TEST OCCLUSION (10-15 min) with direct LA pressure/LVEDP monitoring (ESC 2020 ACHD Class IIa/I precaution) safely unmasks restrictive LV physiology: if LA pressure stays low, release a standard occluder; if LA pressure surges (>20-25 mmHg or +10 mmHg), treat aggressively with pre-conditioning diuretics/BP optimisation (and consider a fenestrated ASD device or deferring complete closure).',
    incorrectOptionExplanations: {
      '0': 'Blindly releasing a solid occluder in a 68-year-old with concentric LVH/diastolic dysfunction without balloon test occlusion can trigger sudden life-threatening flash pulmonary oedema right on the cath-lab table.',
      '1': 'Older adults with significant secundum ASD and normal PVR derive major improvements in exercise capacity, RV size, and functional class after safe closure—age alone is NOT a contraindication!',
      '2': 'A 20 mm central secundum ASD with >=7 mm rims is ideal for percutaneous transcatheter closure (far preferred over surgery up to ~36-38 mm if rims are adequate).',
      '4': 'Her PVR is completely normal (1.6 WU); epoprostenol would actually increase pulmonary venous inflow into a stiff LV and precipitate pulmonary oedema!'
    },
    pathophysiology: 'Chronic left-to-right interatrial shunting offloads a stiff, non-compliant left ventricle; sudden occlusion abruptly increases LV preload along the steep end-diastolic pressure-volume curve, surging LA pressure into hydrostatic alveolar oedema.',
    clinicalReasoning: 'Remember all three ASD closure rules cleanly: (1) Secundum ASD with adequate rims + RV enlargement + PVR <3 WU -> Class I percutaneous device closure (even in older adults -> DO BALLOON TEST OCCLUSION if LVH/diastolic dysfunction/age >60!); (2) Borderline PVR 3-5 WU with Qp:Qs >1.5 -> careful specialist assessment (Class IIb); (3) PVR >=5 WU (Eisenmenger / irreversible severe PAH) -> Closure is Class III CONTRAINDICATED!',
    clinicalManagementImplications: 'Administer 6 months of antiplatelet therapy (aspirin) and IE prophylaxis post-device deployment while endothelialisation occurs, and monitor for post-closure atrial arrhythmias and subtle LA pressure elevation.',
    examinationPearl: 'Older adult (>=60 yr / LVH / diastolic dysfunction) undergoing secundum ASD device closure -> ALWAYS perform temporary BALLOON TEST OCCLUSION with LA pressure/LVEDP monitoring first to prevent abrupt postoperative pulmonary oedema!',
    commonExaminationTrap: 'Releasing an ASD occluder without balloon test occlusion in a hypertensive elderly patient with LVH, or denying closure solely on the basis of age >60.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'haemodynamics', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1240',
    batchId: 'phase-7a-batch-25',
    title: 'Modified WHO Class IV Prohibitive Pregnancy Risk in Adult Congenital and Structural Heart Disease',
    category: 'Adult congenital heart disease',
    subcategory: 'Modified WHO pregnancy risk classification (mWHO Class IV)',
    learningObjective: 'Identify cardiovascular conditions classified as modified WHO (mWHO) Class IV where pregnancy carries prohibitive maternal mortality and is strictly contraindicated.',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '27-year-old woman',
    medicalHistory: 'Attends preconception clinic for cardiovascular risk assessment. Several congenital and structural heart disease patients are reviewed during the multidisciplinary Pregnancy Heart Team meeting.',
    clinicalExamination: 'Various clinic profiles evaluated against modified WHO (mWHO) pregnancy risk categories.',
    clinicalVignette: 'During a multidisciplinary Pregnancy Heart Team preconception clinic, five women with cardiovascular disease seek advice on whether pregnancy is safe or contraindicated. Which patient falls into modified WHO (mWHO) Class IV—signifying prohibitive maternal mortality/morbidity risk (40-100% cardiac event rate) where pregnancy is strictly CONTRAINDICATED and termination should be discussed if pregnancy occurs?',
    investigations: [
      { label: 'Risk Classification Framework', value: 'Modified World Health Organization (mWHO) maternal cardiovascular risk classification (Classes I, II, II-III, III, IV)', abnormal: false }
    ],
    options: [
      'A 26-year-old woman with a small uncomplicated restrictive ventricular septal defect (normal PA pressure, normal LV size)',
      'A 28-year-old woman with repaired tetralogy of Fallot with only mild pulmonary regurgitation and normal RV/LV function',
      'A 29-year-old woman with an uncomplicated well-functioning bioprosthetic aortic valve and normal LVEF (62%)',
      'A 25-year-old woman with mild asymptomatic pulmonary valve stenosis (peak gradient 24 mmHg)',
      'A 27-year-old woman with pulmonary arterial hypertension (any cause, including Eisenmenger syndrome), OR severe systemic LV dysfunction (LVEF <30% / NYHA III-IV), OR severe symptomatic aortic stenosis, OR Marfan syndrome with aortic root >45 mm'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Modified WHO (mWHO) Class IV defines conditions with extremely high, prohibitive risk of maternal death or severe morbidity where pregnancy is CONTRAINDICATED (Class I counselling for safe non-oestrogen contraception; if pregnant, discuss termination and manage in an expert tertiary Pregnancy Heart Centre). The canonical mWHO Class IV list comprises: (1) Pulmonary arterial hypertension of ANY cause (including Eisenmenger syndrome: 15-50% maternal mortality!); (2) Severe systemic ventricular dysfunction (LVEF <30% or NYHA III-IV); (3) Previous peripartum cardiomyopathy with ANY residual LV impairment; (4) Severe symptomatic aortic stenosis or severe mitral stenosis; (5) Severe native/re-coarctation of the aorta; (6) Marfan syndrome with aorta >45 mm, BAV with aorta >50 mm, vascular Ehlers-Danlos, or Turner syndrome with ASI >25 mm/m2; (7) Systemic RV with moderate-to-severe dysfunction or Fontan with complications.',
    incorrectOptionExplanations: {
      '0': 'An uncomplicated small restrictive VSD is mWHO Class I (risk no higher than general population; minimal cardiology follow-up required).',
      '1': 'Repaired tetralogy of Fallot with mild residual lesions and preserved ventricular function is mWHO Class II (small increased risk; pregnancy generally well tolerated).',
      '2': 'A well-functioning bioprosthetic valve with normal ventricular function is mWHO Class II (unlike a MECHANICAL valve, which is mWHO Class III due to high valve thrombosis and anticoagulation haemorrhage risks!).',
      '3': 'Mild uncomplicated pulmonary stenosis is mWHO Class I (very low risk).'
    },
    pathophysiology: 'Pregnancy expands plasma volume by 40-50%, lowers systemic vascular resistance by 30%, raises cardiac output by 40-50%, induces a pro-thrombotic state, and weakens aortic medial elastin via hormonal shifts—precipitating lethal RV failure in PAH, aortic rupture in aortopathies, or pulmonary oedema/shock in fixed severe stenotic lesions.',
    clinicalReasoning: 'Memorise the classic mWHO Class III vs Class IV exam boundary: Mechanical heart valves, moderate LV dysfunction (LVEF 30-45%), uncomplicated Fontan, systemic RV with good function, and Marfan aorta 40-45 mm = mWHO Class III (high risk, expert counselling & monthly tertiary care); PAH/Eisenmenger, LVEF <30%, prior PPCM with residual dysfunction, severe MS / severe symptomatic AS, and Marfan aorta >45 mm (BAV >50 mm) = mWHO Class IV (CONTRAINDICATED)!',
    clinicalManagementImplications: 'Provide proactive preconception counselling from adolescence in all ACHD clinics, prescribe safe effective non-oestrogen contraception (progestogen-only pill/implant or levonorgestrel IUD; avoid combined oestrogen pills in PAH/cyanosis/Fontan/mechanical valves), and repair severe operable lesions BEFORE conception.',
    examinationPearl: 'mWHO Class IV (Pregnancy CONTRAINDICATED): PAH of ANY cause (incl. Eisenmenger), LVEF <30% / NYHA III-IV, prior PPCM with residual LV dysfunction, Severe MS, Severe symptomatic AS, Severe coarctation, Marfan aorta >45 mm, BAV aorta >50 mm, vascular EDS!',
    commonExaminationTrap: 'Confusing a mechanical heart valve (mWHO Class III—very high risk, requires expert anticoagulation protocol, NOT automatically Class IV) with PAH or Marfan >45 mm (mWHO Class IV—contraindicated).',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class III', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1241',
    batchId: 'phase-7a-batch-25',
    title: 'Bedside Diagnosis and Urgent Pericardiocentesis in Acute Cardiac Tamponade',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Cardiac tamponade physiology and emergency drainage',
    learningObjective: 'Recognise the clinical, ECG, and echocardiographic hallmarks of acute cardiac tamponade and prioritise immediate pericardiocentesis while avoiding preload-depleting interventions.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '63-year-old woman',
    medicalHistory: 'Stage IV non-small-cell lung adenocarcinoma presenting with 5 days of rapidly worsening dyspnoea, dizziness, and chest heaviness.',
    clinicalExamination: 'BP 82/56 mmHg with a 22 mmHg inspiratory fall in systolic blood pressure (pulsus paradoxus), HR 124 bpm, RR 28/min, SpO2 94% on 4 L/min oxygen. Markedly distended neck veins to the angle of the jaw with a prominent X descent and ABSENT Y descent; clear lung fields; distant heart sounds.',
    clinicalVignette: 'A 63-year-old woman with lung adenocarcinoma presents in shock (BP 82/56 mmHg, HR 124 bpm) with markedly elevated JVP (absent Y descent), clear lung fields, distant heart sounds, and a 22 mmHg pulsus paradoxus. ECG shows low QRS voltages with beat-to-beat electrical alternans. Bedside echocardiography demonstrates a large 28 mm circumferential pericardial effusion with right atrial systolic inversion, right ventricular early diastolic collapse, >35% inspiratory drop in mitral inflow E velocity, and a 25 mm plethoric non-collapsing IVC. What is the single most important immediate intervention?',
    investigations: [
      { label: 'ECG', value: 'Sinus tachycardia 124 bpm, diffuse low QRS voltage, beat-to-beat QRS electrical alternans', abnormal: true },
      { label: 'Bedside Echo', value: '28 mm circumferential pericardial effusion ("swinging heart"), RA systolic collapse, RV diastolic collapse, >35% respiratory mitral E inflow variation, dilated non-collapsing IVC (25 mm)', abnormal: true }
    ],
    options: [
      'Immediate echocardiography- (or fluoroscopy-) guided pericardiocentesis with pigtail catheter drainage (sending fluid for cytology/microbiology), using cautious gentle IV fluid support only as a brief bridge while AVOIDING diuretics, vasodilators, and unnecessary positive-pressure intubation prior to drainage',
      'Immediate endotracheal intubation with high PEEP (15 cmH2O) and intravenous furosemide 80 mg before draining the effusion',
      'Administer intravenous beta-blocker (metoprolol) to slow sinus tachycardia from 124 to 70 bpm',
      'Prescribe oral ibuprofen and colchicine and repeat echocardiography in 7 days',
      'Initiate therapeutic intravenous unfractionated heparin for suspected pulmonary embolism'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'This patient exhibits textbook acute cardiac tamponade (Beck\'s triad: hypotension, distended JVP, muffled heart sounds; pulsus paradoxus >10 mmHg; electrical alternans; RA systolic and RV diastolic chamber collapse; plethoric IVC; and exaggerated mitral/tricuspid respiratory inflow variation). Immediate echo- or fluoroscopy-guided PERICARDIOCENTESIS is the ONLY life-saving Class I intervention under ESC 2025 Myo-Peri guidelines—removing even the first 50-100 mL of pericardial fluid drops intrapericardial pressure steeply down the exponential pressure-volume curve and instantaneously restores cardiac output! Preload-reducing agents (diuretics, nitrates/vasodilators), negative chronotropes (beta-blockers), and positive-pressure ventilation (which raises intrathoracic pressure and crushes systemic venous return!) must be avoided before drainage.',
    incorrectOptionExplanations: {
      '1': 'Positive-pressure ventilation with high PEEP and intravenous furosemide abruptly slash RV preload and frequently trigger immediate pulseless electrical activity (PEA) arrest in severe tamponade! Always drain the pericardium under local anaesthesia BEFORE intubating whenever possible.',
      '2': 'Sinus tachycardia is the sole vital compensatory mechanism maintaining cardiac output when stroke volume is fixed and tiny; beta-blockade causes immediate cardiovascular collapse.',
      '3': 'NSAIDs/colchicine cannot acutely relieve mechanical intrapericardial compression in haemodynamic shock.',
      '4': 'Anticoagulation in a large malignant pericardial effusion worsens haemorrhagic tamponade and complicates emergency pericardiocentesis.'
    },
    pathophysiology: 'Accumulating pericardial fluid raises intrapericardial pressure until it equals and compresses diastolic cardiac filling pressures across all chambers (absent Y descent because ventricular emptying/filling is obstructed throughout diastole), causing exaggerated ventricular interdependence during inspiration (septal shift leftward -> drop in LV stroke volume -> pulsus paradoxus >10 mmHg).',
    clinicalReasoning: 'Remember three classic tamponade physiology exam facts: (1) JVP waveform = prominent X descent + BLUNTED/ABSENT Y descent (contrast with constrictive pericarditis = prominent deep Y descent!); (2) Most sensitive echo sign = IVC plethora without inspiratory collapse (near 100% negative predictive value); most specific echo sign = RV diastolic collapse (and RA systolic collapse lasting >1/3 of cardiac cycle); (3) NEVER intubate with high PEEP or give diuretics/beta-blockers before pericardiocentesis! (And remember the ONE exception where percutaneous drainage is avoided: acute Type A aortic dissection haemopericardium -> straight to theatre!).',
    clinicalManagementImplications: 'Leave a soft pigtail drain until output falls <30 mL/24 h (avoiding abrupt removal of >1 L in a few minutes to prevent rare pericardial decompression syndrome), send fluid for cytology, cell count, protein/LDH, Gram/AFB/cultures, and plan surgical pericardial window or intrapericardial therapy for recurrent malignant effusions.',
    examinationPearl: 'Cardiac Tamponade: Hypotension + elevated JVP (ABSENT Y descent!) + pulsus paradoxus >10 mmHg + RA systolic / RV diastolic collapse -> IMMEDIATE echo-guided pericardiocentesis; AVOID diuretics, beta-blockers, and positive-pressure intubation prior to drainage!',
    commonExaminationTrap: 'Intubating a conscious tamponade patient with high PEEP before pericardiocentesis (causing immediate PEA cardiac arrest) or confusing tamponade (absent Y descent) with constriction (steep Y descent).',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'haemodynamics', 'ecg']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1242',
    batchId: 'phase-7a-batch-25',
    title: 'Emergency TEVAR Versus Medical Management in Complicated Acute Type B Aortic Dissection',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Acute Stanford Type B aortic dissection',
    learningObjective: 'Distinguish complicated from uncomplicated acute Stanford Type B aortic dissection and select emergency TEVAR for visceral or limb malperfusion.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Longstanding poorly controlled hypertension. Presented 4 hours ago with abrupt severe tearing interscapular pain radiating into the abdomen and right leg.',
    clinicalExamination: 'BP 178/96 mmHg, HR 102 bpm. Severe persistent abdominal pain out of proportion to examination, cold pulseless right foot with sensory loss, oliguria (urine output 10 mL/h over 3 hours).',
    clinicalVignette: 'A 64-year-old man presents with acute tearing back pain, refractory abdominal pain, rising serum lactate (4.6 mmol/L), oliguria, and a cold pulseless right lower limb. Emergency ECG-gated CT aortography reveals an acute Stanford Type B aortic dissection beginning just distal to the left subclavian artery (completely sparing the ascending aorta and arch) with dynamic true-lumen collapse causing severe malperfusion of the superior mesenteric artery, right renal artery, and right common iliac artery. Intravenous esmolol and analgesia have been initiated. What is the most appropriate definitive management?',
    investigations: [
      { label: 'ECG-Gated CT Aortography', value: 'Acute Stanford Type B aortic dissection distal to left subclavian artery; severe true-lumen collapse obstructing SMA, right renal artery, and right iliac artery (visceral/renal/limb malperfusion); ascending aorta normal (35 mm)', abnormal: true },
      { label: 'Laboratory', value: 'Arterial lactate 4.6 mmol/L (rising), creatinine 184 umol/L, CK 1,420 U/L', abnormal: true }
    ],
    options: [
      'Conservative medical blood-pressure control alone for 6 weeks because all Type B aortic dissections are treated strictly medically',
      'Emergency thoracic endovascular aortic repair (TEVAR) to cover the proximal primary entry tear, re-expand the collapsed true lumen, and restore visceral, renal, and limb perfusion (plus adjunct branch stenting/fenestration if static malperfusion persists)',
      'Emergency open median sternotomy and ascending aortic root replacement',
      'Administer systemic intravenous heparin and alteplase to recanalise the right iliac and mesenteric arteries',
      'Schedule elective outpatient surveillance CT in 3 months once blood pressure normalises'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Acute Stanford Type B aortic dissection (sparing the ascending aorta) is stratified into UNCOMPLICATED versus COMPLICATED. Complicated acute Type B dissection—defined by organ/limb MALPERFUSION (mesenteric, renal, spinal, or lower limb—present here with rising lactate, oliguria, and pulseless right leg!), rupture/impending rupture (haemothorax/periaortic haematoma), refractory pain/hypertension despite optimal IV medical therapy, or rapid early expansion—is a Class I, Level B indication for EMERGENCY THORACIC ENDOVASCULAR AORTIC REPAIR (TEVAR) under ESC 2024 PAAD guidelines! Covering the proximal primary entry tear depressurises the false lumen, re-expands the collapsed true lumen, restores end-organ perfusion, and markedly outperforms high-mortality open thoracic surgery.',
    incorrectOptionExplanations: {
      '0': 'Medical anti-impulse therapy alone is first-line ONLY for UNCOMPLICATED acute Type B dissection (no malperfusion, no rupture, pain/BP controlled); leaving visceral and limb malperfusion untreated causes fatal bowel necrosis, renal failure, and limb loss.',
      '2': 'The ascending aorta is completely normal (35 mm); median sternotomy ascending repair is for Type A dissection, NOT Type B dissection.',
      '3': 'Anticoagulation and thrombolysis are strictly contraindicated in acute aortic dissection and cause catastrophic fatal aortic rupture.',
      '4': 'Acute mesenteric and limb malperfusion with lactate 4.6 mmol/L is an immediate life- and limb-threatening emergency.'
    },
    pathophysiology: 'High-pressure systolic inflow through the proximal descending entry tear expands the false lumen, compressing the true lumen dynamically (obstructing branch ostia) or dissecting statically into branch arteries, causing acute visceral, renal, and extremity ischaemia.',
    clinicalReasoning: 'Keep the entire Type B aortic dissection spectrum clear: (1) COMPLICATED acute Type B (malperfusion, rupture, refractory pain/HTN) -> EMERGENCY TEVAR (Class I!); (2) UNCOMPLICATED acute Type B -> IV beta-blocker anti-impulse therapy (HR <60, SBP 100-120) + analgesia; (3) UNCOMPLICATED Type B WITH HIGH-RISK ANATOMIC FEATURES (aortic diameter >40 mm, false lumen >22 mm, entry tear >10 mm, partial false lumen thrombosis) -> consider SUBACUTE TEVAR (14-90 days, Class IIa, supported by INSTEAD-XL for 5-year aortic remodelling and reduced aorta-specific mortality)!',
    clinicalManagementImplications: 'Continue IV beta-blockade (esmolol/labetalol) and analgesia en route to the hybrid operating theatre, monitor spinal cord perfusion (maintain adequate MAP/consider CSF drainage if extensive thoracic coverage needed), and reassess mesenteric/limb perfusion immediately after proximal TEVAR deployment.',
    examinationPearl: 'Acute Type B Aortic Dissection WITH malperfusion (bowel/renal/limb), rupture, or refractory pain/HTN = COMPLICATED -> EMERGENCY TEVAR (Class I ESC 2024 PAAD)! Uncomplicated -> IV anti-impulse medical therapy (+/- subacute TEVAR at 14-90 days if high-risk anatomy).',
    commonExaminationTrap: 'Treating complicated Type B aortic dissection medically under the outdated rule "Type A = surgery, Type B = medical only".',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'ct', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1243',
    batchId: 'phase-7a-batch-25',
    title: 'Contemporary Management of Asymptomatic Severe Internal Carotid Artery Stenosis',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Asymptomatic carotid artery disease (ESC 2024 PAAD)',
    learningObjective: 'Apply ESC 2024 PAAD criteria balancing modern intensive medical therapy against selective carotid revascularisation in asymptomatic 70-99% internal carotid artery stenosis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '77-year-old man',
    medicalHistory: 'Incidental 75% right internal carotid artery stenosis discovered on duplex ultrasound performed for an asymptomatic cervical bruit. No history of TIA, amaurosis fugax, or stroke. Comorbidities include severe COPD (FEV1 34%, expected survival ~3 years), hypertension, and dyslipidaemia. Brain MRI shows zero silent ipsilateral infarcts, plaque is smooth and densely calcified without intraplaque haemorrhage, and stenosis has remained unchanged over 18 months.',
    clinicalExamination: 'BP 134/78 mmHg, HR 72 bpm. Soft right carotid bruit, completely normal neurological examination.',
    clinicalVignette: 'A 77-year-old completely asymptomatic man with severe COPD (life expectancy ~3 years) has a stable, smooth, calcified 75% right internal carotid artery stenosis with NO silent ipsilateral brain infarcts on MRI and NO high-risk plaque vulnerability features. According to the 2024 ESC Peripheral Arterial and Aortic Diseases (PAAD) guidelines, what is the most appropriate management?',
    investigations: [
      { label: 'Carotid Duplex & CTA', value: 'Stable 75% right ICA stenosis, heavily calcified homogeneous smooth plaque, unchanged over 18 months', abnormal: true },
      { label: 'Brain & Carotid Plaque MRI', value: 'No silent ipsilateral cerebral infarction, no intraplaque haemorrhage or lipid-rich necrotic core', abnormal: false },
      { label: 'Life Expectancy', value: 'Estimated ~3 years due to severe GOLD IV COPD', abnormal: true }
    ],
    options: [
      'Immediate emergency carotid endarterectomy within 14 days because all >=70% carotid stenoses require urgent surgery',
      'Routine transfemoral carotid artery stenting without statin therapy',
      'Optimal intensive medical therapy (high-intensity statin targeting LDL-C <1.4 mmol/L, single antiplatelet therapy, BP control <130/80 mmHg, and smoking cessation) WITHOUT routine carotid revascularisation, because carotid revascularisation in asymptomatic stenosis is NOT recommended when life expectancy is <5 years and high-risk stroke-vulnerability features are absent',
      'Lifelong therapeutic warfarin plus clopidogrel to dissolve calcified carotid plaque',
      'Bilateral prophylactic carotid endarterectomy to prevent contralateral stroke'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Modern optimal medical therapy (high-intensity statin + BP control + antiplatelet + smoking cessation) has slashed the annual ipsilateral stroke rate of asymptomatic 60-99% carotid stenosis to <0.5-1.0%/year—far lower than in the 1990s ACAS/ACST-1 trials! Consequently, the 2024 ESC PAAD guidelines recommend AGAINST routine revascularisation in asymptomatic carotid stenosis (Class III if life expectancy <5 years or high-risk features absent!) and reserve elective carotid endarterectomy (Class IIa/IIb) strictly for carefully selected asymptomatic 60-99% patients who meet ALL THREE conditions: (1) Life expectancy >5 years; (2) Audited institutional perioperative stroke/death rate <3%; AND (3) >=1 imaging/clinical feature predicting HIGHER stroke risk on OMT (silent ipsilateral cerebral infarct on CT/MRI, stenosis progression >20%, large/echolucent plaque or intraplaque haemorrhage on MRI, spontaneous microemboli on transcranial Doppler, or impaired cerebrovascular reserve)!',
    incorrectOptionExplanations: {
      '0': 'Urgent CEA within 14 days applies to SYMPTOMATIC 70-99% (or 50-69%) carotid stenosis after TIA/non-disabling stroke—NOT asymptomatic stable stenosis!',
      '1': 'Stenting without intensive medical therapy exposes an elderly COPD patient to immediate periprocedural stroke risk (~2-4%) without net 3-year benefit, while leaving systemic MI/stroke risk untreated.',
      '3': 'Warfarin + clopidogrel increases intracranial haemorrhage without benefit over single antiplatelet + high-intensity statin in atherosclerotic carotid disease.',
      '4': 'Prophylactic surgery on a normal contralateral artery is completely contraindicated.'
    },
    pathophysiology: 'Smooth, densely calcified asymptomatic carotid plaques have thick fibrous caps and low embolic rupture risk under modern statin-mediated plaque stabilisation, whereas echolucent plaques with intraplaque haemorrhage or rapid progression carry elevated thromboembolic stroke risk.',
    clinicalReasoning: 'Always distinguish SYMPTOMATIC vs ASYMPTOMATIC carotid stenosis cleanly on boards: (1) SYMPTOMATIC (ipsilateral TIA/amaurosis fugax/minor stroke within 6 mo) + 70-99% stenosis -> Class I early CEA within 14 days (if procedural risk <6%); (2) ASYMPTOMATIC 60-99% -> Intensive OMT for ALL; consider CEA (Class IIa/IIb) ONLY if life expectancy >5 years + procedural risk <3% + high-risk plaque/silent-infarct/progression features! Remember also: 100% CHRONIC TOTAL CAROTID OCCLUSION = NEVER revascularise (Class III)!',
    clinicalManagementImplications: 'Prescribe high-intensity statin (targeting LDL-C <1.4 mmol/L and >=50% drop), single antiplatelet therapy (aspirin 75-100 mg or clopidogrel 75 mg), BP control, smoking cessation, and educate on TIA/stroke warning symptoms.',
    examinationPearl: 'Asymptomatic 60-99% carotid stenosis (ESC 2024 PAAD): Intensive OMT is mandatory for all; routine CEA/CAS is NOT recommended if life expectancy <5 years or NO high-risk plaque/silent-infarct/progression features (and NEVER intervene on 100% chronic occlusion!).',
    commonExaminationTrap: 'Sending an asymptomatic elderly patient with <5-year life expectancy and a smooth calcified 75% carotid plaque for urgent CEA as if it were symptomatic.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class III', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['qbank', 'ct', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1244',
    batchId: 'phase-7a-batch-25',
    title: 'Safe Antihypertensive Selection and Pre-Eclampsia Prophylaxis in Pregnancy',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Hypertensive disorders of pregnancy and pharmacotherapy',
    learningObjective: 'Select safe first-line oral antihypertensive drugs and pre-eclampsia prophylaxis during pregnancy while avoiding teratogenic and foetotoxic antihypertensive agents.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '34-year-old woman (10 weeks gestation)',
    medicalHistory: 'Chronic essential hypertension previously treated with ramipril 10 mg daily and hydrochlorothiazide 25 mg daily. Just discovered she is 10 weeks pregnant (first pregnancy). Normal renal function, no proteinuria.',
    clinicalExamination: 'BP 148/94 mmHg (confirmed on repeat measurement), HR 76 bpm. Normal cardiac and fundoscopic examination.',
    clinicalVignette: 'A 34-year-old woman with chronic hypertension presents at 10 weeks gestation with BP 148/94 mmHg while still taking ramipril 10 mg and hydrochlorothiazide 25 mg daily. Urinalysis shows no proteinuria and renal function is normal. Based on the CHAP trial and 2024 ESC / 2025 AHA-ACC Hypertension guidelines, what is the most appropriate medication plan?',
    investigations: [
      { label: 'Blood Pressure', value: '148/94 mmHg (confirmed on two occasions)', abnormal: true },
      { label: 'Urine & Labs', value: 'Urine protein-to-creatinine ratio normal, creatinine 58 umol/L, normal platelets and LFTs', abnormal: false }
    ],
    options: [
      'Continue ramipril throughout pregnancy because switching antihypertensives causes maternal stroke',
      'Replace ramipril with losartan 50 mg daily and atenolol 50 mg daily',
      'Stop all antihypertensive medications and withhold treatment unless BP exceeds 170/110 mmHg',
      'Immediately discontinue ramipril (and thiazide), switch to a pregnancy-safe first-line oral agent (labetalol, extended-release nifedipine, or methyldopa) targeting BP <140/90 mmHg (supported by the CHAP trial), and initiate low-dose aspirin (100-150 mg nightly) from 12 to 36 weeks gestation to prevent pre-eclampsia',
      'Initiate spironolactone 50 mg daily as safest first-line gestational antihypertensive'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'ACE inhibitors (ramipril), ARBs (losartan), ARNIs, direct renin inhibitors, and MRAs (spironolactone) are strictly CONTRAINDICATED (Class III) throughout pregnancy due to severe foetotoxicity (foetal renal dysgenesis, oligohydramnios/anhydramnios, skull hypoplasia, pulmonary hypoplasia, and intrauterine foetal death; spironolactone also causes anti-androgenic feminisation of male foetuses). Immediately switch to a safe Class I first-line oral agent—LABETALOL, EXTENDED-RELEASE NIFEDIPINE, or METHYLDOPA—targeting BP <140/90 mmHg (proven in the landmark CHAP trial to reduce severe maternal pre-eclampsia/complications and preterm birth without increasing small-for-gestational-age infants!). Additionally, because chronic hypertension is a high-risk factor for pre-eclampsia, low-dose aspirin (100-150 mg nightly from week 12 through week 36) is Class I recommended!',
    incorrectOptionExplanations: {
      '0': 'Continuing an ACE inhibitor into the second and third trimesters causes devastating foetal renal agenesis, anhydramnios, and foetal death.',
      '1': 'Losartan (ARB) carries the EXACT same Class III foetotoxicity as ACE inhibitors, and atenolol causes foetal intrauterine growth restriction and should be avoided in pregnancy.',
      '2': 'The landmark CHAP randomised trial (2022) proved that treating mild chronic hypertension in pregnancy to <140/90 mmHg significantly outperforms waiting until >=160/105 mmHg, lowering severe pre-eclampsia and preterm delivery.',
      '4': 'Spironolactone crosses the placenta and causes anti-androgenic developmental abnormalities in male foetuses (contraindicated in pregnancy).'
    },
    pathophysiology: 'Foetal glomerular filtration depends critically on angiotensin II-mediated efferent arteriolar tone; RAAS blockade collapses foetal renal perfusion, causing anuria and fatal oligohydramnios (Potter sequence), whereas controlled maternal BP <140/90 preserves uteroplacental perfusion while preventing maternal endothelial injury.',
    clinicalReasoning: 'Remember all three Pregnancy Hypertension medication pillars cleanly: (1) SAFE oral first-line = Labetalol, Nifedipine ER, Methyldopa (treat to <140/90 per CHAP; avoid dropping diastolic <80-85 overly aggressively); (2) ACUTE SEVERE HTN (>=160/110 mmHg emergency!) = IV Labetalol, IV Hydralazine, or oral immediate-release Nifedipine (+ IV MgSO4 if pre-eclampsia with severe features!); (3) STRICTLY AVOID = ACEi, ARBs, ARNIs, Spironolactone, Atenolol, and Sodium Nitroprusside (cyanide toxicity)! (4) Pre-eclampsia prophylaxis = Low-dose aspirin 100-150 mg at night from 12 to 36 weeks!',
    clinicalManagementImplications: 'Arrange early foetal anatomy ultrasound given first-trimester ramipril exposure, establish home BP monitoring, screen urine protein/symptoms at every antenatal visit, and counsel on safe breastfeeding antihypertensives postpartum (labetalol, nifedipine, enalapril/captopril are compatible with breastfeeding!).',
    examinationPearl: 'Pregnancy HTN: STOP ACEi/ARB/ARNI/spironolactone/atenolol immediately -> Switch to LABETALOL, NIFEDIPINE ER, or METHYLDOPA targeting <140/90 mmHg (CHAP trial!) + low-dose aspirin 100-150 mg from 12-36 weeks for pre-eclampsia prevention!',
    commonExaminationTrap: 'Switching an ACE inhibitor to an ARB (losartan) or atenolol in pregnancy, or withholding BP treatment until >=160/110 mmHg despite the CHAP trial.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1245',
    batchId: 'phase-7a-batch-25',
    title: 'Long-Term Cardiovascular Surveillance and Valve Strategy in Radiation-Induced Heart Disease',
    category: 'Cardio-oncology',
    subcategory: 'Mediastinal radiation-induced heart disease (RIHD)',
    learningObjective: 'Recognise the multisystem cardiovascular sequelae of prior mediastinal radiotherapy, implement ESC 2022 long-term surveillance, and select TAVI in porcelain aorta and hostile irradiated chest.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '58-year-old woman',
    medicalHistory: 'Cured of Hodgkin lymphoma 22 years ago with mantle mediastinal radiotherapy (40 Gy) and doxorubicin. Now presents with progressive exertional dyspnoea and lightheadedness over 6 months. No smoking or diabetes.',
    clinicalExamination: 'BP 118/74 mmHg, HR 72 bpm. Slow-rising carotid pulse, absent A2, grade 4/6 aortic systolic ejection murmur radiating to carotids; sternal skin telangiectasias and fibrotic chest wall.',
    clinicalVignette: 'A 58-year-old woman who received high-dose mantle mediastinal radiotherapy 22 years ago for Hodgkin lymphoma develops symptomatic severe calcific aortic stenosis (Vmax 4.4 m/s, mean gradient 47 mmHg, AVA 0.74 cm2, LVEF 58%). Pre-procedural cardiac CT reveals classic radiation-induced continuous dense calcification spanning the aortic annulus, aorto-mitral curtain, and anterior mitral leaflet, PLUS circumferential heavy calcification of the ascending aorta ("porcelain aorta") and bilateral internal mammary artery fibrosis, with unobstructed distal coronaries and good transfemoral access. What is the most appropriate valve intervention strategy?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'Severe AS (Vmax 4.4 m/s, MG 47 mmHg, AVA 0.74 cm2), dense calcification of aorto-mitral curtain, LVEF 58%', abnormal: true },
      { label: 'Cardiac CT Angiography', value: 'Circumferential "porcelain" ascending aorta preventing safe aortic cross-clamping, fibrotic chest wall/mediastinum, adequate transfemoral access (>=7.5 mm)', abnormal: true }
    ],
    options: [
      'Standard median sternotomy surgical aortic valve replacement with routine ascending aortic cross-clamping',
      'Watchful waiting because radiation-induced aortic stenosis does not cause sudden death or heart failure',
      'Balloon aortic valvuloplasty alone as definitive lifelong cure',
      'Oral bisphosphonate therapy to decalcify the porcelain aorta before surgery',
      'Heart Team preference for transfemoral transcatheter aortic valve implantation (TAVI) despite young age (58 years), because porcelain ascending aorta and severe mediastinal radiation fibrosis make open sternotomy and aortic cross-clamping prohibitively high-risk for stroke, haemorrhage, and poor wound healing'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Although age 58 would ordinarily strongly favour surgical AVR (SAVR), severe mediastinal radiation-induced heart disease (RIHD) with a circumferential "PORCELAIN AORTA" (which prevents safe surgical cross-clamping due to catastrophic atheroembolic stroke or aortic tear!) and hostile fibrotic mediastinum/impaired sternal healing is a classic Class I/IIa Heart Team indication for TRANSFEMORAL TAVI regardless of younger age under ESC/EACTS 2025 VHD, ACC/AHA 2020 VHD, and ESC 2022 Cardio-Oncology guidelines!',
    incorrectOptionExplanations: {
      '0': 'Cross-clamping a circumferential porcelain ascending aorta causes catastrophic cerebral embolisation or uncontrollable aortic rupture, and irradiated chest walls carry extreme rates of sternal non-union, mediastinitis, and perioperative respiratory failure.',
      '1': 'Symptomatic severe radiation-induced AS carries the same lethal natural history as degenerative severe AS and demands prompt valve replacement.',
      '2': 'Balloon aortic valvuloplasty has immediate recoil/restenosis and is never definitive therapy.',
      '3': 'No pharmacological agent decalcifies a porcelain aorta.'
    },
    pathophysiology: 'Ionising mediastinal radiation causes microvascular endothelial injury, accelerated fibrosis, and dystrophic osteogenic calcification across ALL cardiac structures—classically manifesting 10-30 years later as ostial coronary stenosis (LM/proximal LAD/ostial RCA), calcific aorto-mitral curtain stenosis, porcelain aorta, constrictive pericarditis, and His-Purkinje conduction block.',
    clinicalReasoning: 'Remember all five classic late manifestations of mediastinal RIHD (10-30 years post-Hodgkin/left-breast RT): (1) OSTIAL coronary disease (LM/LAD/RCA); (2) Aorto-mitral curtain calcification (AS + MS/MR); (3) Porcelain aorta -> favours TAVI even in patients <65-70 yr!; (4) Constrictive pericarditis (worst surgical prognosis of any constriction aetiology!); (5) Complete heart block / sinus node dysfunction (and watch for high-grade AV block post-TAVI!). ESC 2022 Cardio-Oncology recommends starting TTE and functional ischaemia/CCTA screening 5-10 years post-RT and repeating every 5 years!',
    clinicalManagementImplications: 'Screen carefully for coexisting ostial coronary lesions and subclinical constrictive pericarditis prior to TAVI, anticipate elevated post-TAVI permanent pacemaker risk due to irradiated conduction tissue, and aggressively control LDL-C and BP.',
    examinationPearl: 'Prior mediastinal radiotherapy (10-30 yr ago) -> 5 classic sequelae: Ostial CAD, Aorto-mitral curtain calcific AS/MS, Porcelain aorta, Constrictive pericarditis, Conduction block! Porcelain aorta + hostile irradiated chest = Strong indication for TAVI even at age <65-70!',
    commonExaminationTrap: 'Insisting on open SAVR solely because the patient is 58 years old while ignoring the circumferential porcelain ascending aorta and hostile irradiated mediastinum.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'ct', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1246',
    batchId: 'phase-7a-batch-25',
    title: 'Urgent Surgical Indications for Embolism Prevention in Native-Valve Infective Endocarditis',
    category: 'Infective endocarditis',
    subcategory: 'Surgical timing and embolism prevention (ESC 2023)',
    learningObjective: 'Apply ESC 2023 Infective Endocarditis Class I urgent surgical indications for large vegetations and recurrent systemic embolisation.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '53-year-old man',
    medicalHistory: 'Admitted 6 days ago with Staphylococcus aureus native mitral valve infective endocarditis on appropriate intravenous flucloxacillin. Remains afebrile today with negative repeat blood cultures, haemodynamically stable without pulmonary oedema, and normal neurological examination after a small asymptomatic splenic infarct on admission CT. Today he develops an acute painful cold left hand due to a new brachial artery septic embolus.',
    clinicalExamination: 'Temp 37.1 C, BP 124/76 mmHg, HR 78 bpm. Grade 3/6 apical holosystolic murmur, clear lung fields, acute pulseless cool left forearm.',
    clinicalVignette: 'A 53-year-old man on appropriate intravenous flucloxacillin for S. aureus native mitral valve endocarditis suffers a NEW left brachial artery embolic event on day 6 of antibiotics. Urgent transoesophageal echocardiography demonstrates a persistent, hypermobile 16 mm anterior mitral leaflet vegetation with moderate-to-severe mitral regurgitation and no abscess. Brain MRI shows no intracranial haemorrhage and only tiny old asymptomatic microinfarcts. According to the 2023 ESC Infective Endocarditis guidelines, what is the surgical indication and timing?',
    investigations: [
      { label: 'Transoesophageal Echo', value: 'Persistent hypermobile 16 mm anterior mitral leaflet vegetation (>10 mm), moderate-to-severe MR, LVEF 62%, no paravalvular abscess', abnormal: true },
      { label: 'Embolic History', value: 'New acute brachial artery septic embolus on day 6 despite appropriate targeted IV antibiotics', abnormal: true },
      { label: 'Brain MRI', value: 'No intracranial haemorrhage, no large territorial ischaemic stroke', abnormal: false }
    ],
    options: [
      'Urgent cardiac surgery (within 3-5 days, Class I, Level B) for embolism prevention because he has a persistent large (>10 mm) left-sided vegetation after >=1 embolic episode despite appropriate antibiotic therapy',
      'Defer all cardiac surgery until the full 6-week intravenous antibiotic course finishes because blood cultures are now negative',
      'Initiate therapeutic intravenous unfractionated heparin plus aspirin to dissolve the 16 mm mitral vegetation',
      'Immediate surgical mitral valve intervention is strictly contraindicated because of his prior asymptomatic splenic infarct',
      'Switch from IV flucloxacillin to oral amoxicillin immediately and discharge home'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Under the 2023 ESC Infective Endocarditis guidelines, cardiac surgery is indicated on three cardinal Class I pillars—Heart Failure, Uncontrolled Infection, and Prevention of Embolism. Specifically for EMBOLISM PREVENTION, URGENT surgery (within 3-5 days!) is a Class I, Level B recommendation in left-sided native or prosthetic IE with a PERSISTENT VEGETATION >=10 mm AFTER >=1 EMBOLIC EPISODE despite appropriate antibiotic therapy (or Class I for isolated vegetation >=10 mm with severe valve stenosis/regurgitation and low surgical risk, or urgent surgery for vegetation >=10 mm even without embolism when high risk / very large >=15-30 mm per Kang trial!). Because brain MRI excluded intracranial haemorrhage (which would mandate delaying surgery >=4 weeks!), urgent surgery should proceed promptly without waiting 6 weeks.',
    incorrectOptionExplanations: {
      '1': 'Waiting 6 weeks to finish antibiotics when a hypermobile 16 mm S. aureus vegetation has ALREADY embolised on therapy exposes the patient to catastrophic disabling cerebral embolism and death (highest embolic risk is in the first 2 weeks!).',
      '2': 'Anticoagulation and antiplatelet therapy do NOT dissolve infective vegetations and significantly INCREASE fatal mycotic aneurysm / intracranial haemorrhage risk in IE (Class III against starting anticoagulation/antiplatelets solely for IE!).',
      '3': 'Asymptomatic splenic infarct or silent cerebral microinfarct is NOT a contraindication to urgent valve surgery—only INTRACRANIAL HAEMORRHAGE (delay >=4 weeks) or devastating large ischaemic stroke with coma/haemorrhagic transformation delays surgery!',
      '4': 'S. aureus native valve IE with a 16 mm embolising vegetation is completely unsuitable for early oral step-down (POET enrolled strictly STABLE uncomplicated patients without large vegetations/abscess/embolism after >=10 days IV therapy!).'
    },
    pathophysiology: 'Friable fibrin-platelet-bacterial vegetations >10 mm attached to the mobile anterior mitral leaflet shear off under high left-sided systolic pressure gradients; embolic risk peaks during the first 1-2 weeks of antimicrobial therapy and drops sharply only after surgical debridement/repair or late antibiotic sterilisation.',
    clinicalReasoning: 'Memorise the ESC 2023 Endocarditis Surgical Timing definitions AND Neuro-delay rules cleanly: (1) EMERGENCY (<24 h) = refractory pulmonary oedema/cardiogenic shock from acute AR/MR/fistula; (2) URGENT (3-5 days) = HF not in shock, uncontrolled infection (abscess/pseudoaneurysm/fistula/fungal/persistent bacteraemia), OR persistent vegetation >=10 mm after >=1 embolus (or >=10 mm + severe regurgitation/high risk); (3) Neuro rules: Silent embolism/TIA -> DO NOT delay surgery! Non-haemorrhagic ischaemic stroke -> DO NOT delay if urgent cardiac indication exists (provided no coma/severe bleed)! Intracranial haemorrhage -> DELAY >=4 weeks!',
    clinicalManagementImplications: 'Coordinate urgent brachial embolectomy (if limb-threatening) and Endocarditis Team mitral valve repair/replacement within 3-5 days, complete 4-6 weeks of targeted IV anti-staphylococcal therapy, and avoid empirical therapeutic anticoagulation.',
    examinationPearl: 'ESC 2023 IE Embolism Prevention: Left-sided vegetation >=10 mm AFTER >=1 embolic event despite antibiotics -> Class I URGENT surgery (3-5 days)! Never add heparin/aspirin to shrink vegetations; only intracranial HAEMORRHAGE delays surgery (>=4 weeks)!',
    commonExaminationTrap: 'Waiting 6 weeks to complete antibiotics before operating on an embolising 16 mm S. aureus mitral vegetation, or delaying surgery for a silent splenic/cerebral microinfarct.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1247',
    batchId: 'phase-7a-batch-25',
    title: 'Timing of Coronary Angiography After Out-of-Hospital Cardiac Arrest Without ST Elevation (COACT and TOMAHAWK)',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Post-resuscitation cardiac arrest coronary triage',
    learningObjective: 'Apply COACT, TOMAHAWK, and ESC 2023 ACS guidelines to avoid routine immediate coronary angiography in haemodynamically stable comatose cardiac arrest survivors without ST elevation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '66-year-old man',
    medicalHistory: 'Witnessed out-of-hospital cardiac arrest due to ventricular fibrillation; received bystander CPR and achieved return of spontaneous circulation (ROSC) after 18 minutes and 2 defibrillation shocks. Arrives intubated and comatose (GCS 3T).',
    clinicalExamination: 'BP 118/72 mmHg (off vasopressors), HR 84 bpm regular, SpO2 98% on ventilator, warm extremities, normal lactate clearance (falling from 5.2 to 2.1 mmol/L). No recurrent arrhythmias.',
    clinicalVignette: 'A 66-year-old man achieves ROSC after a witnessed VF out-of-hospital cardiac arrest and arrives intubated and comatose. He is haemodynamically stable (BP 118/72 mmHg off pressors) with no electrical instability. His post-ROSC 12-lead ECG (recorded 15 minutes after ROSC) shows sinus rhythm at 84 bpm with non-specific T-wave flattening and NO ST-segment elevation, no new LBBB/Sgarbossa changes, and no reciprocal posterior STEMI. Based on the COACT and TOMAHAWK trials and 2023 ESC / 2025 ACC-AHA ACS guidelines, what is the recommended timing of coronary angiography?',
    investigations: [
      { label: 'Post-ROSC 12-Lead ECG', value: 'Sinus rhythm 84 bpm, non-specific T-wave flattening, NO ST-segment elevation or STEMI equivalent', abnormal: false },
      { label: 'Haemodynamics & Rhythm', value: 'BP 118/72 mmHg off vasopressors, lactate clearing (2.1 mmol/L), no recurrent VT/VF', abnormal: false }
    ],
    options: [
      'Mandatory immediate emergent transfer (<2 hours) to the catheterisation laboratory in all post-ROSC patients regardless of ECG findings',
      'Routine immediate coronary angiography is NOT recommended (Class III ESC 2023 ACS); stabilise in ICU with targeted temperature/fever control and neurological/aetiological assessment (including CT head/PE exclusion if indicated), and perform DELAYED/selective coronary angiography after neurological recovery unless haemodynamic instability, cardiogenic shock, recurrent VT/VF, or evolving ST elevation develops',
      'Administer immediate systemic intravenous tenecteplase because all VF arrests are caused by acute thrombotic coronary occlusion',
      'Coronary angiography is permanently contraindicated in every patient who survives cardiac arrest',
      'COACT and TOMAHAWK proved a 30% reduction in 90-day mortality with immediate (<2 h) angiography in non-STEMI cardiac arrest'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In BOTH the COACT trial (552 shockable-rhythm OHCA survivors without STEMI) and the TOMAHAWK trial (554 shockable AND non-shockable OHCA survivors without STEMI), routine IMMEDIATE emergent coronary angiography (<2 hours) failed to improve 30-day or 90-day survival or neurological recovery compared with a DELAYED/selective strategy (in TOMAHAWK, death or severe neurological deficit was actually slightly higher in the immediate arm, 64.3% vs 55.6%!) because <5-15% of non-STEMI OHCA patients have an acute unstable culprit occlusion, whereas immediate cath-lab transfer delays ICU neuro-resuscitation and non-cardiac diagnosis (intracranial bleed, PE). Accordingly, ESC 2023 ACS assigns Class III (NOT recommended) to routine immediate ICA in haemodynamically stable OHCA without ST elevation—while maintaining Class I IMMEDIATE ICA whenever post-ROSC ECG shows persistent ST-segment elevation (STEMI), cardiogenic shock, or refractory electrical storm!',
    incorrectOptionExplanations: {
      '0': 'Routine immediate ICA in stable non-STEMI OHCA was downgraded to Class III (Not Recommended) in ESC 2023 ACS after COACT, TOMAHAWK, PEARL, and EMERGE all showed zero survival benefit.',
      '2': 'Thrombolysis in comatose non-STEMI OHCA with prolonged CPR carries extreme risk of fatal intracranial or thoracic haemorrhage (e.g., if arrest was due to subarachnoid haemorrhage or aortic dissection!).',
      '3': 'Delayed/selective coronary angiography after ICU stabilisation and favourable neurological prognostication (or immediate ICA if STEMI/shock/storm!) remains essential to detect and revascularise obstructive CAD.',
      '4': 'COACT (90-day survival 64.5% immediate vs 67.2% delayed) and TOMAHAWK (30-day mortality 54.0% immediate vs 46.0% delayed) were completely neutral/unfavourable for routine immediate ICA.'
    },
    pathophysiology: 'Most deaths after out-of-hospital cardiac arrest result from hypoxic-ischaemic brain injury; without ECG ST elevation, shock, or recurrent VT/VF, acute total thrombotic coronary occlusion is uncommon (~5-15%), so rushing to the cath lab exposes the patient to contrast/heparin/transport delays without salvaging myocardium.',
    clinicalReasoning: 'Memorise the clean post-ROSC OHCA cath-lab triage rule: (1) Post-ROSC ECG = STEMI (persistent ST elevation) -> IMMEDIATE Primary PCI (Class I!); (2) Post-ROSC ECG = NO STEMI, haemodynamically STABLE, no electrical storm -> NO routine immediate ICA (Class III ESC 2023; COACT/TOMAHAWK) -> ICU stabilisation, fever prevention (<37.7 C per TTM2!), exclude non-cardiac causes, delayed ICA once awake/indicated; (3) NO STEMI BUT cardiogenic shock or refractory VT/VF -> Urgent selective ICA!',
    clinicalManagementImplications: 'Admit directly to ICU, prevent fever actively (<=37.7 C for >=72 h per TTM2—routine 33 C hypothermia showed no benefit over strict normothermia!), perform bedside echo and CT head/CTPA if non-cardiac cause suspected, repeat serial ECGs, and schedule delayed angiography if neurological recovery is favourable.',
    examinationPearl: 'Post-ROSC OHCA without ST elevation (haemodynamically stable, no storm): Routine immediate angiography is Class III NOT RECOMMENDED (COACT & TOMAHAWK neutral/worse) — stabilise in ICU first and perform delayed/selective ICA; IMMEDIATE ICA only for STEMI, shock, or VT/VF storm!',
    commonExaminationTrap: 'Rushing a haemodynamically stable comatose non-STEMI OHCA survivor straight to emergent coronary angiography despite COACT, TOMAHAWK, and ESC 2023 Class III guidance.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'angiography', 'trials']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1248',
    batchId: 'phase-7a-batch-25',
    title: 'Pharmacokinetic Statin Drug Interactions and Rhabdomyolysis Prevention',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Statin CYP3A4 and OATP1B1 drug-drug interactions',
    learningObjective: 'Identify high-risk pharmacokinetic drug-drug interactions involving CYP3A4-metabolised statins and gemfibrozil and select safer non-CYP3A4 statin alternatives.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 90,
    patientDemographics: '67-year-old man',
    medicalHistory: 'Chronic coronary syndrome taking simvastatin 80 mg daily and amlodipine 10 mg daily. Five days ago his primary care physician prescribed oral clarithromycin 500 mg twice daily for community-acquired pneumonia. Presents today with severe generalised proximal muscle pain, profound weakness, and dark brown urine.',
    clinicalExamination: 'BP 128/76 mmHg, HR 82 bpm. Marked proximal thigh and shoulder tenderness and weakness (3/5 power).',
    clinicalVignette: 'A 67-year-old man taking simvastatin 80 mg daily and amlodipine 10 mg daily develops severe rhabdomyolysis (serum creatine kinase 48,600 U/L, acute kidney injury creatinine 248 umol/L, potassium 5.6 mmol/L, myoglobinuria) 5 days after starting oral clarithromycin. After immediate cessation of simvastatin and clarithromycin and aggressive intravenous crystalloid resuscitation for rhabdomyolysis, which long-term lipid-lowering change best prevents recurrent CYP3A4-mediated myotoxicity?',
    investigations: [
      { label: 'Muscle Enzymes & Renal', value: 'CK 48,600 U/L, creatinine 248 umol/L (baseline 88), K+ 5.6 mmol/L, urine dipstick 3+ blood with 0 RBCs (myoglobinuria)', abnormal: true },
      { label: 'Medication Exposure', value: 'Simvastatin 80 mg + amlodipine 10 mg + clarithromycin 500 mg BD (potent CYP3A4 inhibitor)', abnormal: true }
    ],
    options: [
      'Restart simvastatin 80 mg daily once CK normalises and add gemfibrozil 600 mg twice daily',
      'Switch to lovastatin 80 mg daily because lovastatin is completely independent of CYP3A4',
      'Permanently avoid simvastatin 80 mg (FDA boxed warning for myopathy, plus simvastatin max 20 mg with amlodipine/amiodarone/diltiazem!) and, once renal function and CK fully recover, re-initiate a non-CYP3A4-dependent high-intensity statin such as rosuvastatin (or pravastatin/pitavastatin) with strict avoidance of strong CYP3A4 inhibitors and gemfibrozil',
      'Permanently ban all statins for life and switch exclusively to niacin monotherapy',
      'Continue simvastatin 40 mg daily alongside erythromycin instead of clarithromycin'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Simvastatin (and lovastatin) undergoes almost exclusive hepatic CYP3A4 metabolism—so potent CYP3A4 inhibitors (clarithromycin, erythromycin, itraconazole, ketoconazole, ritonavir, cyclosporine, grapefruit juice) skyrocket simvastatin plasma levels >10-fold, precipitating catastrophic rhabdomyolysis and AKI! Additionally, simvastatin 80 mg carries an FDA warning against initiation due to high myopathy risk, AND simvastatin is capped at <=20 mg daily with amlodipine, amiodarone, or ranolazine (and <=10 mg with diltiazem/verapamil)! Once rhabdomyolysis and AKI fully resolve, switching to a statin with minimal CYP3A4 dependence—such as ROSUVASTATIN (mainly biliary/CYP2C9) or pravastatin/pitavastatin (with ezetimibe if needed)—and strictly avoiding gemfibrozil (which inhibits OATP1B1 and glucuronidation across statins) safely restores high-intensity ASCVD protection.',
    incorrectOptionExplanations: {
      '0': 'Both simvastatin 80 mg AND gemfibrozil + statin are notorious Class III rhabdomyolysis combinations (gemfibrozil inhibits OATP1B1 and UGT glucuronidation; use fenofibrate if a fibrate is ever needed!).',
      '1': 'Lovastatin (like simvastatin) is heavily metabolised by CYP3A4 and carries identical severe interaction risk with macrolides/azoles/CCBs.',
      '3': 'Drug-interaction-induced rhabdomyolysis from simvastatin 80 + clarithromycin does NOT represent intrinsic statin intolerance to non-CYP3A4 statins like rosuvastatin/pravastatin; abandoning statins in CAD dramatically increases MI/death!',
      '4': 'Erythromycin is ALSO a potent CYP3A4 inhibitor (azithromycin is the macrolide that does NOT strongly inhibit CYP3A4!).'
    },
    pathophysiology: 'CYP3A4 inhibition blocks first-pass hepatic clearance of lipophilic lactone statins (simvastatin/lovastatin), flooding skeletal myocytes with high intracellular drug concentrations that deplete coenzyme Q10/isoprenoids, trigger mitochondrial apoptosis, and release nephrotoxic myoglobin into renal tubules.',
    clinicalReasoning: 'Memorise the high-yield Statin Interaction Cheat Sheet: (1) Heavy CYP3A4 statins (WORST interactions) = Simvastatin, Lovastatin (and moderate: Atorvastatin); (2) Minimal/NO CYP3A4 = Rosuvastatin, Pravastatin, Pitavastatin, Fluvastatin; (3) Simvastatin dose caps: <=20 mg with amlodipine/amiodarone/ranolazine, <=10 mg with verapamil/diltiazem, CONTRAINDICATED with clarithromycin/erythromycin/cyclosporine/gemfibrozil; (4) Fibrate rule: NEVER combine GEMFIBROZIL with any statin -> use FENOFIBRATE if needed; (5) Macrolide rule: Azithromycin does NOT inhibit CYP3A4 (unlike clarithromycin/erythromycin)!',
    clinicalManagementImplications: 'Treat acute rhabdomyolysis urgently with aggressive isotonic IV saline (targeting urine output 200-300 mL/h), monitor serum K+/Ca2+/CK/creatinine closely, and re-introduce rosuvastatin (starting 10-20 mg) + ezetimibe once completely recovered.',
    examinationPearl: 'Simvastatin/lovastatin = heavy CYP3A4 (catastrophic rhabdomyolysis with clarithromycin/erythromycin/cyclosporine/azoles; cap simvastatin <=20 mg with amlodipine/amiodarone, <=10 mg with diltiazem/verapamil!); switch to ROSUVASTATIN or pravastatin/pitavastatin, and NEVER combine GEMFIBROZIL with any statin!',
    commonExaminationTrap: 'Prescribing clarithromycin or erythromycin on top of simvastatin without holding the statin, or permanently banning all statins after an avoidable drug-interaction rhabdomyolysis.',
    guidelineIds: [
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1249',
    batchId: 'phase-7a-batch-25',
    title: 'Gorlin Formula Aortic Valve Area Calculation and the Carabello Sign',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive valvular stenosis haemodynamics (Gorlin and Hakki)',
    learningObjective: 'Calculate invasive aortic valve area using the Gorlin/Hakki equations and recognise the Carabello sign during retrograde aortic valve catheterisation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 105,
    patientDemographics: '76-year-old man',
    medicalHistory: 'Discrepant non-invasive echocardiographic grading of calcific aortic stenosis with poor acoustic windows and exertional syncope. Referred for invasive left and right heart haemodynamic catheterisation.',
    clinicalExamination: 'BP 118/72 mmHg, HR 75 bpm. Slow-rising pulse, grade 3/6 aortic systolic murmur.',
    clinicalVignette: 'A 76-year-old man undergoes diagnostic left and right heart catheterisation for suspected severe aortic stenosis with poor echocardiographic windows. Simultaneous left ventricular and ascending aortic pressure tracings demonstrate a mean systolic transvalvular gradient of 49 mmHg, heart rate 75 bpm, systolic ejection period (SEP) 0.32 seconds/beat, and Fick cardiac output 4.8 L/min (4,800 mL/min). Notably, the moment a 6 Fr pigtail catheter is advanced retrogradely across the aortic valve into the LV, the femoral arterial systolic pressure drops abruptly by 15 mmHg and immediately rebounds when the catheter is withdrawn back into the aorta. What is his calculated Gorlin aortic valve area (AVA), and what is this arterial pressure drop phenomenon called?',
    investigations: [
      { label: 'Invasive Haemodynamics', value: 'Mean systolic AV gradient = 49 mmHg, CO = 4.8 L/min (4,800 mL/min), HR = 75 bpm, SEP = 0.32 s/beat', abnormal: true },
      { label: 'Retrograde Crossing Sign', value: 'Abrupt 15 mmHg drop in peripheral arterial systolic pressure upon crossing AV with 6 Fr catheter, immediately resolving on pullback', abnormal: true }
    ],
    options: [
      'Gorlin AVA = 1.42 cm2 (moderate AS); Brockenbrough-Braunwald-Morrow sign',
      'Gorlin AVA = 0.98 cm2 (borderline AS); Kussmaul sign',
      'Gorlin AVA = 0.45 cm2 (critical AS); Coanda effect',
      'Gorlin AVA = 0.65 cm2 (severe aortic stenosis; Hakki quick estimate 4.8 / sqrt(49) = 0.69 cm2); Carabello sign (catheter itself physically obstructs a critically narrowed <=0.7 cm2 aortic orifice)',
      'Gorlin AVA = 2.10 cm2 (mild AS); Gallavardin phenomenon'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Using the Gorlin hydraulic equation for the aortic valve: Transvalvular systolic flow = CO / (HR * SEP) = 4,800 / (75 * 0.32) = 4,800 / 24 = 200 mL/s; then AVA = Flow / (44.3 * sqrt[Mean Gradient]) = 200 / (44.3 * sqrt[49]) = 200 / (44.3 * 7) = 200 / 310.1 = 0.645 cm2 (~0.65 cm2 — unambiguously severe AS!). The rapid bedside Hakki approximation (AVA ~ CO / sqrt[Mean Gradient] = 4.8 / 7 = 0.69 cm2) closely confirms the exact Gorlin result! Furthermore, an abrupt >=5-10 mmHg drop in peripheral arterial pressure occurring the instant a diagnostic catheter crosses the aortic valve (and reversing immediately on pullback) is the classic CARABELLO SIGN—caused by the catheter physically occupying a significant fraction of a critically small (<0.6-0.7 cm2) aortic orifice, confirming severe AS!',
    incorrectOptionExplanations: {
      '0': 'Brockenbrough-Braunwald-Morrow sign is the post-PVC drop in arterial pulse pressure with rising LV systolic pressure seen in dynamic obstructive HCM—NOT fixed valvular AS.',
      '1': 'Kussmaul sign is a paradoxical inspiratory rise in JVP/RAP seen in constrictive pericarditis, RV MI, or restrictive cardiomyopathy.',
      '2': '0.45 cm2 is a mathematical calculation error (200 / 310.1 = 0.645 cm2), and the Coanda effect describes an eccentric mitral regurgitant jet hugging the left atrial wall.',
      '4': 'Gallavardin phenomenon is radiation of the high-frequency musical component of an aortic stenosis murmur to the cardiac apex mimicking mitral regurgitation.'
    },
    pathophysiology: 'Torricelli\'s hydraulic orifice law relates volumetric systolic flow across a narrowed rigid valve to the square root of the mean transvalvular pressure gradient; when true orifice area falls below ~0.7 cm2, a 6-8 Fr catheter (~0.03-0.06 cm2 cross-section) further compromises effective orifice area and drops distal systemic arterial pressure (Carabello sign).',
    clinicalReasoning: 'Remember BOTH invasive valve-area equations for exams: (1) Exact Gorlin AVA = [CO (mL/min) / (HR * SEP)] / [44.3 * sqrt(MG)] (note: for MITRAL valve, use diastolic filling period DFP and empirical constant 37.7 instead of 44.3!); (2) Fast Hakki formula (works cleanly when HR is 60-90 bpm!) = CO (L/min) / sqrt(MG)! Also note: always use simultaneous LV and ASCENDING AORTA pressures (dual-lumen catheter) rather than femoral sheath pressure to avoid peripheral pulse amplification artefacts—AND remember routine retrograde AV crossing is avoided when non-invasive echo/CT already confirms severe AS because of small embolic stroke risk!',
    clinicalManagementImplications: 'Withdraw the LV catheter promptly after obtaining diagnostic tracings to avoid prolonged orifice obstruction/ischaemia, and refer to the Heart Team for timely TAVI or SAVR.',
    examinationPearl: 'Gorlin AVA = [CO / (HR x SEP)] / [44.3 x sqrt(MG)]; quick Hakki AVA = CO / sqrt(MG)! Abrupt drop in systemic arterial pressure when a catheter crosses the aortic valve (resolving on pullback) = CARABELLO SIGN (confirms critical AS <=0.7 cm2)!',
    commonExaminationTrap: 'Forgetting to convert CO from L/min to mL/min in the Gorlin equation (4.8 L/min = 4,800 mL/min), or confusing the Carabello sign (valvular AS) with the Brockenbrough-Braunwald-Morrow sign (dynamic obstructive HCM).',
    guidelineIds: [
      { id: 'eae-ase-2009-valve-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['qbank', 'haemodynamics', 'calculators', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1250',
    batchId: 'phase-7a-batch-25',
    title: 'Pulmonary Artery Wedge Pressure Giant V-Waves and Right Atrial Waveform Differentiation',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive pressure waveform interpretation (V-waves and atrial descents)',
    learningObjective: 'Interpret giant V-waves on the pulmonary artery wedge pressure tracing and distinguish haemodynamic waveform signatures of acute severe mitral regurgitation, constrictive pericarditis, and cardiac tamponade.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '68-year-old man',
    medicalHistory: 'Admitted 3 days ago with inferior STEMI treated with late PCI to a dominant circumflex/RCA. Abruptly develops severe hypoxic pulmonary oedema and cardiogenic shock.',
    clinicalExamination: 'BP 84/54 mmHg, HR 118 bpm, SpO2 88% on non-rebreather mask. Soft apical systolic murmur, diffuse bilateral pulmonary crackles.',
    clinicalVignette: 'A 68-year-old man develops acute pulmonary oedema and cardiogenic shock 3 days after an inferior STEMI. A pulmonary artery catheter is floated into the wedge position. The mean PAWP measures 28 mmHg, punctuated by massive tall systolic pressure waves peaking at 64 mmHg (more than twice mean PAWP) immediately following the T wave on the simultaneous ECG, with NO oxygen saturation step-up between right atrium (56%) and pulmonary artery (57%). Which haemodynamic statement is most accurate?',
    investigations: [
      { label: 'PAWP Tracing', value: 'Mean PAWP 28 mmHg with giant V-waves peaking at 64 mmHg (>2x mean PAWP) timing just after the ECG T wave', abnormal: true },
      { label: 'Oximetry Run', value: 'RA SpO2 56%, PA SpO2 57% (no left-to-right shunt step-up)', abnormal: false }
    ],
    options: [
      'Giant V-waves on the PAWP tracing are 100% pathognomonic of mitral regurgitation and NEVER occur in ventricular septal rupture or a non-compliant left atrium',
      'Giant PAWP V-waves occur during atrial systole (immediately after the P wave on ECG)',
      'Because mean PAWP is 28 mmHg with giant V-waves of 64 mmHg, the most likely diagnosis is acute cardiac tamponade',
      'The absence of a right-sided oxygen saturation step-up confirms acute post-MI ventricular septal rupture',
      'Giant PAWP V-waves (>2x mean PAWP) peaking immediately after the ECG T wave with NO RA-to-PA oxygen step-up strongly indicate acute severe mitral regurgitation (e.g., posteromedial papillary muscle rupture) flooding a small non-compliant left atrium—though remember giant V-waves are NOT 100% specific for MR and can also occur in acute VSD or severely non-compliant LA/HFpEF'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'A giant V-wave on the pulmonary artery wedge pressure (PAWP) tracing (typically defined as V-wave peak >=2x mean PAWP, or >=10 mmHg above mean PAWP, timing in late ventricular systole just AFTER the ECG T wave during isovolumic relaxation!) reflects massive systolic volume injection into a small, non-compliant left atrium—classically seen in ACUTE SEVERE MITRAL REGURGITATION (here posteromedial papillary muscle rupture 3 days after inferior STEMI, confirmed over VSR by the ABSENCE of an RA-to-PA oxygen step-up!). Crucially for specialist boards: giant PAWP V-waves are NOT 100% specific for MR (they also occur in acute VSD due to massive pulmonary venous return, or in a markedly stiff non-compliant LA in HFpEF/mitral stenosis/post-cardiac surgery!), AND conversely, CHRONIC severe MR with a huge dilated compliant left atrium can have a completely NORMAL V-wave!',
    incorrectOptionExplanations: {
      '0': 'Giant V-waves reflect the relationship between systolic LA filling volume and LA compliance (Delta-P = Delta-V / Compliance): they can occur WITHOUT any MR in acute VSD (high pulmonary venous return) or a very stiff fibrotic/HFpEF left atrium, and can be ABSENT in chronic severe MR with a giant compliant LA!',
      '1': 'The A-wave occurs right after the P wave (atrial contraction); the V-wave represents passive/regurgitant atrial filling during ventricular systole and peaks right AFTER the T wave!',
      '2': 'Cardiac tamponade equalises diastolic pressures across all chambers (RAP = RVEDP = PADP = PAWP ~18-22 mmHg) with a blunted/absent Y descent—NOT isolated giant 64 mmHg PAWP V-waves with florid pulmonary oedema.',
      '3': 'Ventricular septal rupture produces a LARGE (>=7-10%) RA-to-RV/PA oxygen saturation step-up; absence of a step-up excludes VSR and points to acute severe mitral regurgitation.'
    },
    pathophysiology: 'During ventricular systole, rupture of the single-blood-supply (PDA) posteromedial papillary muscle causes torrential holosystolic regurgitation into a normal-sized, non-compliant left atrium; the steep LA pressure-volume curve converts regurgitant volume into towering 60+ mmHg systolic V-waves transmitted retrogradely into pulmonary capillaries (flash pulmonary oedema).',
    clinicalReasoning: 'Master the complete invasive atrial/wedge waveform board table: (1) Cannon A-waves = AV dissociation (complete heart block, VT, junctional rhythm); (2) Prominent A-wave = stiff ventricle/tricuspid or mitral stenosis; (3) Absent A-wave = atrial fibrillation; (4) Giant C-V wave on RAP = severe TR; (5) Giant V-wave on PAWP (post-T wave) = acute severe MR (no O2 step-up!), acute VSD (large O2 step-up!), or stiff LA; (6) Blunted/absent Y descent = Cardiac Tamponade; (7) Steep deep X & Y descents ("M/W" RAP + RV/LV dip-and-plateau "square root" + discordant inspiration) = Constrictive Pericarditis!',
    clinicalManagementImplications: 'Confirm papillary muscle rupture immediately by bedside TTE/TOE, initiate afterload reduction (IV nitroprusside if BP permits) and IABP/Impella LV unloading as an urgent bridge, and expedite EMERGENCY surgical mitral valve replacement!',
    examinationPearl: 'Giant PAWP V-wave (peaks right after ECG T wave) + NO RA-PA O2 step-up post-inferior STEMI = Acute Severe MR (papillary muscle rupture)! Remember: giant V-waves are NOT 100% specific for MR (also acute VSD or stiff LA), and chronic severe MR with a huge compliant LA can have NO giant V-wave!',
    commonExaminationTrap: 'Claiming giant PAWP V-waves are 100% specific for mitral regurgitation, or mis-timing the V-wave to the P wave (that is the A-wave!).',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' }
    ],
    relatedModuleLinks: ['qbank', 'haemodynamics', 'echo', 'cases']
  })
];
