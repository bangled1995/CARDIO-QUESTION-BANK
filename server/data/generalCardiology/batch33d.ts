import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_33D_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1639',
    batchId: 'phase-7a-batch-33',
    title: 'Adult native coarctation of the aorta: diagnostic hallmarks and preferred transcatheter intervention',
    category: 'Adult congenital heart disease',
    subcategory: 'Left-sided obstructive lesions',
    learningObjective: 'Identify haemodynamically significant adult aortic coarctation and select covered stent implantation as first-line treatment in suitable native anatomy.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '29-year-old man',
    medicalHistory: 'Resistant hypertension diagnosed 2 years ago despite amlodipine and ramipril; occasional calf fatigue when running uphill.',
    clinicalExamination: 'Right arm BP 168/94 mmHg, right ankle systolic BP 126 mmHg (arm-to-leg systolic gradient 42 mmHg), marked radio-femoral pulse delay, systolic ejection click and continuous interscapular murmur.',
    clinicalVignette: 'Chest radiograph shows inferior rib notching of the posterior 4th to 7th ribs. Cardiac MRI and CT angiography confirm a discrete juxtaductal native coarctation of the descending thoracic aorta (minimal lumen diameter 6 mm, >60% narrowing compared with the diaphragmatic aorta) with extensive internal mammary and intercostal collaterals and a normally functioning bicuspid aortic valve.',
    investigations: [
      { label: 'Non-invasive arm-to-leg BP gradient', value: '42 mmHg (significant >=20 mmHg)', abnormal: true },
      { label: 'Chest radiograph', value: 'Bilateral inferior rib notching (ribs 4–7) and figure-of-3 aortic contour', abnormal: true },
      { label: 'CT / MR aortography', value: 'Discrete juxtaductal coarctation (6 mm lumen) with extensive collateral circulation; normal ascending aorta 36 mm', abnormal: true }
    ],
    options: [
      'Antihypertensive medical therapy alone with beta-blockers and ACE inhibitors because adult native coarctation carries excessive procedural risk',
      'Balloon angioplasty alone without stenting as definitive first-line adult therapy to avoid permanent metallic implants',
      'Open surgical extra-anatomic ascending-to-descending bypass grafting as first-line therapy for discrete juxtaductal anatomy',
      'Transcatheter endovascular stenting (preferably using a covered stent) of the coarctation segment alongside lifelong aortic and blood pressure surveillance',
      'Prophylactic aortic valve replacement first because a bicuspid aortic valve precludes descending aortic intervention'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In hypertensive adults with haemodynamically significant native or recurrent aortic coarctation (non-invasive arm-leg BP gradient >=20 mmHg, or >=50% aortic narrowing on imaging with hypertension), ESC 2020 and AHA/ACC 2018 ACHD guidelines recommend transcatheter stenting — preferentially with a covered stent in adults to protect against aortic wall tear, dissection, or pseudoaneurysm — as the Class I first-line intervention when anatomy is suitable.',
    incorrectOptionExplanations: {
      '0': 'Medical therapy alone fails to relieve mechanical afterload obstruction and leaves patients at high risk of premature coronary disease, stroke, aortic rupture, and heart failure.',
      '1': 'Balloon angioplasty alone in adults carries higher rates of elastic recoil, recoarctation, intimal tear, and late aneurysm formation compared with covered stent implantation.',
      '2': 'Open surgical repair or extra-anatomic bypass is reserved for complex transverse arch hypoplasia, long-segment obstruction unsuitable for stenting, or concomitant surgical lesions.',
      '4': 'A normally functioning bicuspid aortic valve requires periodic echocardiographic surveillance, not prophylactic replacement.'
    },
    pathophysiology: 'Discrete narrowing near the ligamentum arteriosum raises proximal upper-body systolic pressure, stimulates intercostal collateral hypertrophy (eroding the inferior margins of posterior ribs 3–8), and induces chronic arterial stiffness that often causes persistent hypertension even after successful anatomical repair.',
    clinicalReasoning: 'Symptomatic/hypertensive adult with arm-leg gradient 42 mmHg and discrete juxtaductal anatomy meets Class I criteria for covered stent repair plus lifelong ACHD follow-up.',
    clinicalManagementImplications: 'Lifelong surveillance remains essential after repair to monitor for persistent systemic hypertension, recoarctation, stent-site aneurysm, bicuspid valve progression, and intracranial berry aneurysms.',
    examinationPearl: 'Adult discrete coarctation with gradient >=20 mmHg + hypertension = covered stent implantation (Class I), followed by lifelong BP and CMR/CT surveillance.',
    commonExaminationTrap: 'Choosing plain balloon angioplasty without stenting in an adult (which increases aneurysm risk) or assuming successful repair cures hypertension permanently.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['imaging', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1640',
    batchId: 'phase-7a-batch-33',
    title: 'Protein-losing enteropathy in failing Fontan physiology: diagnostic confirmation and haemodynamic workup',
    category: 'Adult congenital heart disease',
    subcategory: 'Single-ventricle and Fontan complications',
    learningObjective: 'Diagnose Fontan-associated protein-losing enteropathy using faecal alpha-1 antitrypsin and prioritise invasive haemodynamic catheterisation to identify treatable pathway obstruction.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '26-year-old woman',
    medicalHistory: 'Tricuspid atresia palliated with a lateral-tunnel Fontan circulation at age 4; recent 3-month history of progressive peripheral oedema, ascites, and chronic watery diarrhoea.',
    clinicalExamination: 'BP 102/64 mmHg, HR 82 bpm, SpO2 94%, tense abdominal ascites, bilateral pitting oedema to knees, clear chest.',
    clinicalVignette: 'Laboratory testing reveals severe hypoalbuminaemia (19 g/L), hypogammaglobulinaemia, lymphopenia, and hypocalcaemia, with normal urine protein-to-creatinine ratio and preserved systemic single-ventricle ejection fraction on echocardiography. Stool testing demonstrates markedly elevated faecal alpha-1 antitrypsin clearance.',
    investigations: [
      { label: 'Serum albumin / lymphocytes', value: 'Albumin 19 g/L; absolute lymphocyte count 0.4 x 10^9/L', abnormal: true },
      { label: 'Faecal alpha-1 antitrypsin', value: 'Markedly elevated (confirms enteric protein loss)', abnormal: true },
      { label: 'Urine protein-to-creatinine ratio', value: 'Normal (excludes nephrotic syndrome)', abnormal: false },
      { label: 'Echocardiography', value: 'Preserved single LV systolic function; suboptimal acoustic views of Fontan baffle and branch pulmonary arteries', abnormal: true }
    ],
    options: [
      'Reassure the patient that normal single-ventricle ejection fraction excludes Fontan haemodynamic failure and prescribe loperamide alone',
      'Perform urgent renal biopsy to exclude occult minimal-change nephropathy',
      'Initiate high-dose beta-blocker therapy to reduce Fontan venous pressure',
      'Perform immediate surgical takedown of the Fontan to a bidirectional Glenn shunt without haemodynamic evaluation',
      'Perform comprehensive cardiac catheterisation (and cross-sectional CMR/CT) to measure Fontan venous pressure and identify reversible anatomical obstructions, collateral vessels, or elevated pulmonary vascular resistance'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Fontan-associated protein-losing enteropathy (PLE) — confirmed by severe hypoalbuminaemia, lymphopenia, hypogammaglobulinaemia, normal urinalysis, and elevated faecal alpha-1 antitrypsin — is driven by chronically elevated systemic venous pressure and impaired mesenteric lymphatic drainage. Because preserved ventricular ejection fraction does NOT exclude mechanical Fontan pathway obstruction (baffle stenosis, branch PA stenosis, aortopulmonary collaterals, arrhythmia, or elevated PVR), comprehensive invasive cardiac catheterisation is mandatory first to identify and relieve any correctable haemodynamic lesion alongside medical therapy (oral enteric budesonide, diuretics, sildenafil/pulmonary vasodilators, lymphatic intervention, or transplant evaluation).',
    incorrectOptionExplanations: {
      '0': 'Failing Fontan physiology frequently occurs with normal systolic ventricular function ("Fontan circulatory failure with preserved EF") due to passive venous hypertension or pathway stenosis; symptomatic antidiarrhoeals do not address life-threatening PLE.',
      '1': 'Normal urine protein excludes nephrotic syndrome; enteric protein loss is already proven by elevated faecal alpha-1 antitrypsin.',
      '2': 'Beta-blockers can blunt chronotropic competence and worsen low cardiac output in Fontan patients without lowering passive systemic venous pressure.',
      '3': 'Surgical Fontan takedown carries prohibitive mortality in adults and is never performed blindly before complete haemodynamic and anatomical assessment.'
    },
    pathophysiology: 'Without a subpulmonary ventricle, blood traverses the pulmonary vasculature passively down a transpulmonary gradient; chronic elevation of central venous pressure (>14–16 mmHg) obstructs thoracic duct drainage and dilates intestinal mucosal lymphatics, leaking chyle, albumin, immunoglobulins, and lymphocytes into the gut lumen.',
    clinicalReasoning: 'Classic triad (ascites/oedema + hypoalbuminaemia/lymphopenia + elevated faecal alpha-1 antitrypsin) in a Fontan adult = PLE; the immediate priority is invasive Fontan catheterisation to find and treat any obstructive or arrhythmic driver.',
    clinicalManagementImplications: 'Also screen for Fontan-associated liver disease (FALD), thromboembolism (prothrombotic loss of antithrombin III/protein C/S), and early adult congenital heart transplant referral if refractory.',
    examinationPearl: 'Fontan PLE = elevated faecal alpha-1 antitrypsin + hypoalbuminaemia + lymphopenia; ALWAYS perform invasive cardiac catheterisation to hunt for treatable Fontan/PA obstruction.',
    commonExaminationTrap: 'Being falsely reassured by preserved single-ventricle ejection fraction on transthoracic echocardiography in a failing Fontan patient.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['haemodynamics', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1641',
    batchId: 'phase-7a-batch-33',
    title: 'Interleukin-1 antagonism in colchicine-resistant, corticosteroid-dependent recurrent pericarditis',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Recurrent inflammatory pericarditis',
    learningObjective: 'Select IL-1 receptor antagonist therapy (anakinra or rilonacept) for refractory inflammatory recurrent pericarditis with elevated CRP and pericardial LGE.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '44-year-old woman',
    medicalHistory: 'Four recurrences of idiopathic acute pericarditis over 14 months despite continuous weight-adjusted colchicine and full-dose ibuprofen; every attempt to taper prednisolone below 15 mg daily triggers severe pleuritic chest pain and fever.',
    clinicalExamination: 'Cushingoid facies from prolonged corticosteroids, pericardial friction rub audible at left sternal edge, BP 122/76 mmHg, no tamponade or constriction signs.',
    clinicalVignette: 'During her latest flare at prednisolone 10 mg daily, high-sensitivity CRP rises to 74 mg/L and cardiac MRI demonstrates intense circumferential pericardial T2-STIR oedema and avid pericardial late gadolinium enhancement without myocardial involvement. Infectious (including tuberculous) and autoimmune panels are negative.',
    investigations: [
      { label: 'High-sensitivity CRP', value: '74 mg/L (marked inflammatory phenotype)', abnormal: true },
      { label: 'Cardiac MRI', value: 'Circumferential pericardial thickening with intense T2 oedema and bright LGE', abnormal: true },
      { label: 'Tuberculosis / autoimmune workup', value: 'IGRA negative, ANA/RF negative', abnormal: false }
    ],
    options: [
      'Initiate an interleukin-1 blocking agent (anakinra or rilonacept) while gradually tapering and discontinuing corticosteroids',
      'Escalate prednisolone permanently to 60 mg daily for 12 months because high-dose steroids reduce long-term recurrence rates',
      'Proceed directly to urgent total pericardiectomy as third-line therapy before trying targeted anti-inflammatory biologics',
      'Discontinue colchicine and treat with aspirin monotherapy alone',
      'Initiate empiric four-drug anti-tuberculous therapy despite negative IGRA and Western European low-endemicity background'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Recurrent idiopathic pericarditis with an inflammatory phenotype (high CRP, fever, pericardial oedema/LGE on CMR) is driven by NLRP3 inflammasome-mediated interleukin-1 release. In patients who are colchicine-resistant and corticosteroid-dependent, randomised trials (AIRTRIP with anakinra; RHAPSODY with rilonacept) demonstrated dramatic >80–95% reduction in recurrences and rapid steroid withdrawal. ESC 2025 myopericardial disease guidelines endorse anti-IL-1 agents (anakinra or rilonacept) as the preferred targeted therapy before considering surgical pericardiectomy.',
    incorrectOptionExplanations: {
      '1': 'High-dose corticosteroids actually promote chronicity and higher recurrence rates while causing severe metabolic, bone, and infectious toxicity.',
      '2': 'Pericardiectomy is reserved as a last-resort option for refractory symptoms after failure of medical and anti-IL-1 biologic therapy (or for chronic burnt-out calcific constriction).',
      '3': 'Removing colchicine increases recurrence risk and NSAID monotherapy has already failed.',
      '4': 'Empiric anti-TB therapy is reserved for TB-endemic settings or clinical/microbiological suspicion of tuberculous pericarditis, not classic idiopathic autoinflammatory recurrence.'
    },
    pathophysiology: 'Recurrent inflammatory pericarditis operates as an autoinflammatory loop centred on the pericardial NLRP3 inflammasome generating IL-1 alpha and IL-1 beta; blocking IL-1 breaks the inflammatory cycle rapidly and allows safe corticosteroid cessation.',
    clinicalReasoning: 'Colchicine-resistant + steroid-dependent + inflammatory phenotype (CRP 74 mg/L, bright pericardial T2/LGE) + infection excluded = textbook indication for IL-1 inhibition (anakinra or rilonacept).',
    clinicalManagementImplications: 'Screen for latent tuberculosis and hepatitis B before starting anti-IL-1 therapy, and taper anti-IL-1 slowly after sustained clinical and CRP/CMR remission to avoid rebound flares.',
    examinationPearl: 'Colchicine-resistant, steroid-dependent recurrent pericarditis with high CRP and bright CMR LGE -> anti-IL-1 therapy (anakinra / rilonacept) per AIRTRIP & RHAPSODY.',
    commonExaminationTrap: 'Increasing steroid doses to 60 mg/day or rushing straight to pericardiectomy when bright CMR LGE proves active treatable inflammation.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['cmr', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1642',
    batchId: 'phase-7a-batch-33',
    title: 'Sequence of anti-impulse pharmacotherapy in acute Stanford Type A aortic dissection',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Acute aortic syndromes',
    learningObjective: 'Administer intravenous beta-blockade prior to vasodilators to suppress dP/dt and heart rate (<60 bpm) before reducing blood pressure in acute aortic dissection.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Longstanding poorly controlled hypertension; sudden-onset tearing interscapular chest pain starting 45 minutes ago.',
    clinicalExamination: 'BP 194/106 mmHg in right arm, HR 108 bpm, early diastolic decrescendo murmur along left sternal border, alert and neurologically intact.',
    clinicalVignette: 'Emergency CT aortography confirms an acute Stanford Type A aortic dissection with an intimal entry tear 2 cm above the sinotubular junction extending to the aortic arch, without pericardial tamponade. Emergency cardiothoracic surgery is mobilised for immediate theatre transfer.',
    investigations: [
      { label: 'CT aortography', value: 'Acute Stanford Type A dissection involving ascending aorta and arch; no tamponade', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 194/106 mmHg, sinus tachycardia HR 108 bpm', abnormal: true },
      { label: 'Bedside echocardiography', value: 'Moderate acute aortic regurgitation; preserved LV function; no pericardial effusion', abnormal: true }
    ],
    options: [
      'Start intravenous sodium nitroprusside or nicardipine infusion FIRST to drop systolic blood pressure below 100 mmHg, then add a beta-blocker only if tachycardia worsens',
      'Administer intravenous opioid analgesia and an intravenous beta-blocker (esmolol or labetalol) FIRST to reduce heart rate <=60 bpm and aortic wall dP/dt, adding an IV vasodilator only if systolic BP remains >120 mmHg, while transferring immediately for emergent open surgical repair',
      'Administer intravenous unfractionated heparin and dual antiplatelet therapy to prevent coronary malperfusion before surgery',
      'Manage conservatively with oral antihypertensives for 72 hours to allow the aortic wall inflammation to subside prior to delayed surgery',
      'Insert an intra-aortic balloon pump immediately to lower aortic afterload before surgical induction'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In acute Stanford Type A aortic dissection, emergent open surgical repair is mandatory (untreated mortality rises ~1–2% per hour). Immediate anti-impulse medical therapy MUST begin with intravenous opioid pain relief and intravenous beta-blockade (esmolol or labetalol) FIRST to blunt ventricular ejection velocity (dP/dt) and heart rate (<=60 bpm); an IV vasodilator (nicardipine or clevidipine) is added ONLY AFTER heart rate control if SBP remains >100–120 mmHg.',
    incorrectOptionExplanations: {
      '0': 'Giving a pure arterial vasodilator before beta-blockade triggers reflex sympathetic tachycardia and increased LV contractility (dP/dt), dramatically worsening aortic shear stress and false-lumen propagation.',
      '2': 'Anticoagulation and antiplatelet agents are strictly contraindicated in acute aortic dissection because they worsen aortic rupture, tamponade, and operative haemorrhage.',
      '3': 'Stanford Type A dissection is an absolute surgical emergency; delaying repair carries catastrophic risk of fatal tamponade, coronary ostial occlusion, or aortic rupture.',
      '4': 'Intra-aortic balloon counterpulsation is strictly contraindicated in aortic dissection because catheter advancement and inflation in the descending aorta can perforate the false lumen or extend the tear.'
    },
    pathophysiology: 'Aortic wall shear stress driving dissection propagation is governed primarily by the rate of systolic pressure rise (dP/dt) and heart rate; beta-blockade reduces both simultaneously before peripheral resistance is lowered.',
    clinicalReasoning: 'Pain + BP 194/106 + HR 108 in acute Type A dissection requires: IV analgesia -> IV esmolol/labetalol first -> IV vasodilator second if needed -> immediate operating theatre.',
    clinicalManagementImplications: 'Monitor blood pressure in the arm with the higher reading (or invasive right radial/femoral arterial line avoiding dissected innominate/subclavian arteries) while maintaining cerebral and renal perfusion.',
    examinationPearl: 'Acute aortic dissection golden rule: IV beta-blocker FIRST (HR <=60 bpm, suppress dP/dt), vasodilator SECOND (SBP 100–120 mmHg) — NEVER vasodilate first!',
    commonExaminationTrap: 'Starting nicardipine or nitroprusside before beta-blockade, or recommending IABP counterpulsation in aortic dissection.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['imaging', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1643',
    batchId: 'phase-7a-batch-33',
    title: 'Evaluating chronic limb-threatening ischaemia when medial arterial calcification elevates ankle-brachial index >1.40',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Peripheral arterial disease diagnosis',
    learningObjective: 'Recognise non-compressible medial arterial calcification (ABI >1.40) in diabetes/CKD and use toe-brachial index (TBI) or Doppler waveform analysis to diagnose chronic limb-threatening ischaemia.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '69-year-old man',
    medicalHistory: 'Longstanding type 2 diabetes mellitus and Stage 4 CKD; non-healing painful black eschar on the right first toe for 4 weeks with nocturnal foot rest pain relieved by dangling his leg over the bed.',
    clinicalExamination: 'Cool right forefoot with dependent rubor and elevation pallor; absent dorsalis pedis and posterior tibial pulses; 1.5 cm necrotic ulcer on hallux tip.',
    clinicalVignette: 'A vascular nurse performs resting ankle-brachial index (ABI) measurement and records a right ABI of 1.56 because the ankle Doppler signal does not obliterate even at cuff pressures above 240 mmHg.',
    investigations: [
      { label: 'Resting right ankle-brachial index (ABI)', value: '1.56 (non-compressible tibial arteries >1.40)', abnormal: true },
      { label: 'Clinical foot signs', value: 'Dependent rubor, elevation pallor, hallux gangrene, rest pain', abnormal: true },
      { label: 'Renal function / HbA1c', value: 'eGFR 24 mL/min/1.73 m2; HbA1c 74 mmol/mol', abnormal: true }
    ],
    options: [
      'Exclude significant peripheral arterial disease because an ABI of 1.56 indicates supranormal arterial inflow and manage the ulcer purely as diabetic neuropathy',
      'Repeat the standard ankle-brachial index after a 6-minute treadmill exercise test',
      'Measure the toe-brachial index (TBI, diagnostic <0.70) / absolute toe systolic pressure (<30 mmHg confirms CLTI) and perform arterial duplex Doppler waveform analysis, followed by prompt vascular imaging for limb-salvage revascularisation',
      'Wait 8 weeks for spontaneous auto-amputation before performing vascular assessment because CKD precludes all revascularisation',
      'Initiate high-dose cilostazol monotherapy as definitive treatment for rest pain and gangrene'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'An ABI >1.40 indicates non-compressible, heavily calcified crural arteries (Monckeberg medial arterial sclerosis), which is highly prevalent in diabetes mellitus and advanced CKD and frequently masks severe chronic limb-threatening ischaemia (CLTI). Per ESC 2024 PAAD guidelines, digital arteries are relatively spared from medial calcification; therefore, toe-brachial index (TBI <0.70 abnormal), absolute toe pressure (<30 mmHg indicates severe CLTI), transcutaneous oxygen pressure (TcPO2 <30 mmHg), and monophasic arterial Doppler waveforms must be obtained immediately alongside urgent vascular imaging to expedite revascularisation.',
    incorrectOptionExplanations: {
      '0': 'An ABI >1.40 is NOT normal — it signifies arterial non-compressibility and carries high cardiovascular and amputation risk, never excluding PAD.',
      '1': 'Treadmill exercise ABI is contraindicated in patients with foot gangrene/rest pain (CLTI) and still suffers from non-compressible ankle vessels.',
      '3': 'Delaying vascular workup in CLTI with gangrene leads to ascending sepsis and major amputation; duplex ultrasound, CO2/low-contrast angiography, or MRA enable timely limb salvage even in Stage 4 CKD.',
      '4': 'Cilostazol is used solely for intermittent claudication (and is contraindicated in heart failure); it has no role as primary therapy for CLTI with tissue loss.'
    },
    pathophysiology: 'Medial smooth muscle osteogenic transformation in diabetes and CKD calcifies the tunica media of tibial arteries, preventing pneumatic cuff occlusion and falsely inflating systolic ankle pressure readings above true intraluminal pressure.',
    clinicalReasoning: 'Classic CLTI signs (rest pain relieved by dependency, hallux necrosis, dependent rubor) + ABI 1.56 = non-compressible calcified vessels masking critical ischaemia -> obtain TBI / toe pressure + duplex waveforms immediately.',
    clinicalManagementImplications: 'Apply WIfI (Wound, Ischaemia, foot Infection) staging, initiate guideline lipid/antithrombotic therapy, treat infection, and refer urgently to a multidisciplinary limb-salvage vascular team.',
    examinationPearl: 'ABI >1.40 in diabetes/CKD = non-compressible calcified arteries (NEVER normal!) -> measure Toe-Brachial Index (TBI <0.70) or toe pressure (<30 mmHg) + Doppler waveforms.',
    commonExaminationTrap: 'Interpreting an ABI of 1.56 as "no PAD" and attributing ischaemic gangrene purely to diabetic neuropathy.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1644',
    batchId: 'phase-7a-batch-33',
    title: 'Postpartum pharmacotherapy and subsequent pregnancy counselling in peripartum cardiomyopathy',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Peripartum cardiomyopathy management',
    learningObjective: 'Select lactation-safe postpartum HFrEF therapy in peripartum cardiomyopathy and advise accurately on subsequent pregnancy risk based on LV recovery.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '32-year-old woman (3 weeks postpartum)',
    medicalHistory: 'Previously healthy primigravida who delivered a healthy term infant 3 weeks ago; presents with orthopnoea, paroxysmal nocturnal dyspnoea, and ankle swelling. She wishes to continue breastfeeding if safe.',
    clinicalExamination: 'BP 108/68 mmHg, HR 104 bpm, JVP +5 cm, S3 gallop, bibasal lung crackles, mild ankle oedema.',
    clinicalVignette: 'Transthoracic echocardiography confirms newly dilated left ventricle (LVEDD 61 mm) with severely reduced LVEF of 28%, mild functional mitral regurgitation, and no apical thrombus. Coronary disease and prior structural heart disease are excluded, confirming peripartum cardiomyopathy (PPCM).',
    investigations: [
      { label: 'Transthoracic echocardiography', value: 'LVEF 28%, LVEDD 61 mm, mild functional MR, no LV thrombus', abnormal: true },
      { label: 'NT-proBNP', value: '4,850 pg/mL', abnormal: true },
      { label: 'ECG', value: 'Sinus tachycardia 104 bpm, non-specific inferolateral T-wave flattening', abnormal: true }
    ],
    options: [
      'Avoid all ACE inhibitors postpartum during breastfeeding and manage indefinitely with loop diuretic monotherapy alone',
      'Start sacubitril/valsartan, spironolactone, and dapagliflozin immediately while reassuring her all three are proven safe during breastfeeding',
      'Implant a primary-prevention ICD immediately before hospital discharge because LVEF is <35%',
      'Initiate loop diuretics, a beta-1 selective beta-blocker (e.g. metoprolol), and a lactation-compatible ACE inhibitor (enalapril or captopril) — or discuss bromocriptine with stopping lactation and anticoagulation if severe — and counsel that subsequent pregnancy is strongly discouraged if LVEF remains <50%',
      'Advise that once symptoms resolve at 6 weeks, a subsequent pregnancy carries no increased risk of relapse regardless of follow-up LVEF'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Postpartum PPCM management follows HFrEF principles tailored to lactation safety: loop diuretics, beta-blockers (metoprolol preferred), and selected ACE inhibitors with negligible breast-milk transfer (enalapril or captopril) are safe during breastfeeding (whereas ARNI, ARBs, SGLT2i, and ivabradine lack sufficient breastfeeding safety data and are avoided while nursing unless lactation is suppressed, e.g. with bromocriptine + anticoagulation in severe cases). Crucially, persistent LV dysfunction (LVEF <50%) confers a >30–50% risk of severe relapse and substantial maternal mortality in a subsequent pregnancy, making reliable contraception and preconception counselling essential.',
    incorrectOptionExplanations: {
      '0': 'Enalapril and captopril are compatible with breastfeeding of healthy term infants postpartum (unlike during pregnancy, when all RAAS inhibitors are teratogenic/contraindicated); withholding RAAS blockade deprives her of vital reverse-remodelling therapy.',
      '1': 'Sacubitril/valsartan and SGLT2 inhibitors are not recommended during breastfeeding due to lack of human neonatal safety data.',
      '2': 'Over 50–70% of PPCM patients recover LVEF >50% within 6–12 months on GDMT; therefore immediate permanent ICD implantation is deferred (a wearable cardioverter-defibrillator may be considered transiently if LVEF <=35%).',
      '4': 'Even after complete recovery (LVEF >=50%), relapse risk in a subsequent pregnancy remains ~20%; if LVEF fails to recover (<50%), subsequent pregnancy carries high maternal morbidity and mortality and is strongly advised against.'
    },
    pathophysiology: 'PPCM involves a "two-hit" cascade combining genetic predisposition (frequently truncating TTN variants) with late-gestation/postpartum oxidative stress cleaving prolactin into anti-angiogenic 16-kDa prolactin and placental sFlt-1 excess, causing endothelial apoptosis and reversible myocardial dysfunction.',
    clinicalReasoning: 'Postpartum timing lifts the pregnancy ban on ACE inhibitors (enalapril/captopril safe in breastfeeding), immediate ICD is premature given high recovery rates, and long-term prognosis hinges on LV recovery before any future pregnancy.',
    clinicalManagementImplications: 'Consider genetic counselling/testing (TTN variants found in ~15% of PPCM), assess prophylactic anticoagulation when LVEF <30–35% (especially if bromocriptine is used), and arrange structured contraception counselling.',
    examinationPearl: 'PPCM postpartum: enalapril/captopril + metoprolol ARE compatible with breastfeeding (unlike in pregnancy!), defer early permanent ICD due to high recovery rate, and counsel strongly against future pregnancy if LVEF stays <50%.',
    commonExaminationTrap: 'Withholding enalapril/captopril postpartum during breastfeeding or rushing to implant a permanent ICD at initial presentation.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1645',
    batchId: 'phase-7a-batch-33',
    title: 'Urgent high-dose corticosteroid therapy for fulminant immune checkpoint inhibitor myocarditis with myositis-myasthenia overlap',
    category: 'Cardio-oncology',
    subcategory: 'Immune checkpoint inhibitor cardiotoxicity',
    learningObjective: 'Recognise the lethal triad of ICI myocarditis-myositis-myasthenia gravis and initiate immediate ICI cessation plus intravenous pulse methylprednisolone without awaiting biopsy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '66-year-old man',
    medicalHistory: 'Metastatic melanoma started on combination nivolumab (anti-PD-1) plus ipilimumab (anti-CTLA-4) 3 weeks ago; presents with 2 days of progressive dyspnoea, bilateral eyelid droop (ptosis), proximal muscle weakness, and dizziness.',
    clinicalExamination: 'BP 96/60 mmHg, HR 42 bpm, bilateral fatigable ptosis, neck flexor weakness, clear lungs, mild bibasal crackles.',
    clinicalVignette: 'ECG shows new Mobitz Type II second-degree AV block progressing intermittently to complete heart block with a wide-complex escape rhythm. High-sensitivity troponin I is 1,420 ng/L (ULN <34) and serum creatine kinase is 4,800 U/L. Echocardiography reveals preserved LVEF of 54% with reduced global longitudinal strain (-13%). Urgent coronary angiography excludes obstructive CAD.',
    investigations: [
      { label: 'High-sensitivity troponin I / CK', value: 'hs-TnI 1,420 ng/L; CK 4,800 U/L (myositis overlap)', abnormal: true },
      { label: 'ECG / telemetry', value: 'New high-grade AV block / intermittent complete heart block', abnormal: true },
      { label: 'Echocardiography', value: 'Preserved LVEF 54%, reduced GLS -13%', abnormal: true },
      { label: 'Coronary angiography', value: 'Non-obstructive coronary arteries', abnormal: false }
    ],
    options: [
      'Continue nivolumab and ipilimumab while monitoring troponin weekly because LVEF remains preserved above 50%',
      'Withhold corticosteroids until endomyocardial biopsy and cardiac MRI histologically confirm lymphocytic infiltration',
      'Start low-dose oral prednisolone 20 mg daily and arrange outpatient cardiology review in 2 weeks',
      'Treat exclusively with temporary pacing and standard heart failure neurohormonal therapy without immunosuppression',
      'Immediately interrupt immune checkpoint inhibitor therapy, admit to CCU/ICU with temporary pacing backup, and initiate urgent intravenous pulse methylprednisolone (500–1,000 mg daily within 24 hours) with rapid escalation to second-line immunosuppression (e.g. abatacept or mycophenolate) if steroid-refractory'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Immune checkpoint inhibitor (ICI) myocarditis — especially after dual anti-PD-1/anti-CTLA-4 therapy — typically presents early (median ~30 days), frequently retains preserved LVEF (~50% of cases!), carries a 30–50% fatality rate, and often coexists with the "triple M" syndrome (myocarditis, myositis, myasthenia gravis). Per ESC 2022 Cardio-Oncology guidelines, any suspected high-grade or fulminant ICI myocarditis requires IMMEDIATE ICI interruption, continuous ICU/CCU telemetry/pacing, and urgent intravenous pulse methylprednisolone (500–1,000 mg/day within 24 hours) BEFORE awaiting CMR or biopsy confirmation, escalating early to abatacept/mycophenolate/ruxolitinib if troponin/conduction fails to improve.',
    incorrectOptionExplanations: {
      '0': 'Preserved LVEF occurs in roughly half of fatal ICI myocarditis cases and NEVER excludes fulminant conduction disease or sudden death; continuing ICI is lethal.',
      '1': 'Delaying pulse corticosteroids beyond 24 hours to await biopsy or CMR sharply increases mortality; steroids must start immediately once ACS is excluded or concurrently.',
      '2': 'Low-dose oral prednisolone is completely inadequate for fulminant ICI myocarditis with AV block and myasthenia overlap.',
      '3': 'Without high-dose T-cell immunosuppression, progressive CD8+ T-cell-mediated myocardial necrosis and myasthenic respiratory failure will continue unabated.'
    },
    pathophysiology: 'Blockade of CTLA-4 and PD-1 checkpoints unleashes autoreactive CD4+/CD8+ T lymphocytes targeting shared cardiac/skeletal muscle epitopes (such as alpha-myosin), causing patchy necrotising myocarditis, conduction system destruction, and neuromuscular junction autoimmunity.',
    clinicalReasoning: 'Dual ICI 3 weeks ago + ptosis + CK 4,800 + troponin 1,420 + complete heart block + normal coronaries = fulminant "triple M" ICI myocarditis -> stop ICI + CCU/pacing + IV methylprednisolone 500–1,000 mg STAT.',
    clinicalManagementImplications: 'Monitor closely for myasthenic respiratory failure (serial forced vital capacity / negative inspiratory force), avoid drugs that worsen myasthenia (e.g. magnesium, aminoglycosides), and permanently discontinue ICI after fulminant myocarditis.',
    examinationPearl: 'ICI myocarditis often has NORMAL LVEF! Look for dual PD-1/CTLA-4 exposure within 1–2 months + high troponin + AV block + ptosis/high CK ("triple M") -> IV methylprednisolone 500–1,000 mg STAT without waiting for biopsy.',
    commonExaminationTrap: 'Being falsely reassured by preserved LVEF (54%) or delaying IV pulse methylprednisolone until endomyocardial biopsy results return.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1646',
    batchId: 'phase-7a-batch-33',
    title: 'Mandatory gastrointestinal evaluation in Streptococcus gallolyticus infective endocarditis',
    category: 'Infective endocarditis',
    subcategory: 'Pathogen-specific diagnostic workup',
    learningObjective: 'Recognise the strong association between Streptococcus gallolyticus (formerly S. bovis biotype I) endocarditis and occult colorectal neoplasia requiring colonoscopy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '67-year-old man',
    medicalHistory: 'Three weeks of low-grade fevers, night sweats, and mild microcytic anaemia (Hb 104 g/L); no bowel symptoms or prior screening endoscopy.',
    clinicalExamination: 'Temperature 38.1 C, grade 3/6 pansystolic murmur at apex radiating to axilla, no heart failure signs.',
    clinicalVignette: 'Three sets of blood cultures grow penicillin-susceptible Streptococcus gallolyticus subsp. gallolyticus (formerly S. bovis biotype I). Transoesophageal echocardiography demonstrates an 8 mm mobile vegetation on the posterior mitral leaflet with moderate mitral regurgitation and no abscess. Targeted intravenous ceftriaxone is started with rapid defervescence.',
    investigations: [
      { label: 'Blood cultures (3/3 sets)', value: 'Streptococcus gallolyticus subsp. gallolyticus (penicillin-susceptible)', abnormal: true },
      { label: 'Transoesophageal echocardiography', value: '8 mm posterior mitral leaflet vegetation; moderate MR; no abscess; LVEF 62%', abnormal: true },
      { label: 'Full blood count', value: 'Hb 104 g/L, MCV 76 fL (iron-deficiency microcytic anaemia)', abnormal: true }
    ],
    options: [
      'Perform complete colonoscopy during or promptly after stabilisation of infective endocarditis to screen for occult colorectal carcinoma or advanced premalignant adenomas',
      'Defer gastrointestinal investigation unless overt haematochezia or weight loss develops because microcytic anaemia is explained by endocarditis of chronic disease',
      'Perform urgent dental extraction of all molar teeth as the sole portal-of-entry workup',
      'Proceed directly to urgent mitral valve surgery solely because S. gallolyticus requires mandatory surgical debridement',
      'Screen exclusively with a single faecal immunochemical test (FIT) and omit endoscopy if negative'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Streptococcus gallolyticus subsp. gallolyticus (formerly S. bovis biotype I) bacteraemia and infective endocarditis carry a well-established 25–60% association with occult colorectal neoplasia (invasive adenocarcinoma or advanced adenomatous polyps) as well as hepatobiliary pathology. ESC 2023 Endocarditis guidelines give a Class I recommendation for complete colonoscopy in all patients with S. gallolyticus (and similarly Enterococcus faecalis without clear genitourinary source) endocarditis — even in the absence of bowel symptoms — especially when compounded here by unexplained iron-deficiency anaemia.',
    incorrectOptionExplanations: {
      '1': 'Waiting for overt gastrointestinal symptoms misses early-stage, curable colorectal cancers that present silently through bacterial translocation.',
      '2': 'Dental hygiene evaluation is standard for viridans streptococcal endocarditis, but S. gallolyticus originates from the colonic mucosa, not the oral cavity.',
      '3': 'Penicillin-susceptible S. gallolyticus responds well to targeted antibiotics; an 8 mm vegetation with moderate MR and haemodynamic stability does not meet urgent surgical indications.',
      '4': 'Non-invasive stool FIT testing lacks adequate sensitivity to replace direct visual colonoscopy in high-risk S. gallolyticus endocarditis.'
    },
    pathophysiology: 'S. gallolyticus expresses collagen-binding adhesins (Pil1/Pil3) that selectively adhere to exposed collagen and mucins on disrupted malignant or adenomatous colonic epithelium, enabling portal translocation into the bloodstream and subsequent adherence to damaged cardiac valves.',
    clinicalReasoning: 'Pathogen identification is a diagnostic clue to the portal of entry: S. gallolyticus + microcytic anaemia = colonoscopy mandatory.',
    clinicalManagementImplications: 'If initial colonoscopy is negative, consider hepatobiliary evaluation and scheduled repeat colonic surveillance because neoplastic lesions may become clinically apparent within subsequent years.',
    examinationPearl: 'Streptococcus gallolyticus (formerly S. bovis biotype I) endocarditis = Class I indication for complete COLONOSCOPY to exclude occult colorectal carcinoma/adenoma.',
    commonExaminationTrap: 'Attributing microcytic anaemia purely to anaemia of chronic inflammation or relying on a negative FIT test instead of performing colonoscopy.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['trial-poet'],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1647',
    batchId: 'phase-7a-batch-33',
    title: 'High-dose insulin euglycaemia therapy in refractory lipophilic beta-blocker overdose shock',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Cardiovascular toxicology and refractory shock',
    learningObjective: 'Initiate high-dose insulin euglycaemia therapy (HIET) alongside vasopressors and sodium bicarbonate for refractory cardiogenic shock from propranolol overdose.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 105,
    patientDemographics: '38-year-old woman',
    medicalHistory: 'Intentional ingestion of ~3.2 g of immediate-release propranolol 90 minutes earlier; brought to the emergency department obtunded.',
    clinicalExamination: 'BP 66/38 mmHg, HR 38 bpm, cool mottled extremities, GCS 11, clear lung fields.',
    clinicalVignette: 'Despite 2 L isotonic crystalloid, IV atropine 1 mg, IV glucagon 5 mg bolus plus infusion, and escalating noradrenaline plus adrenaline infusions, she remains in profound shock (MAP 48 mmHg, lactate 6.4 mmol/L). ECG shows junctional bradycardia at 38 bpm with new QRS widening to 144 ms.',
    investigations: [
      { label: 'ECG', value: 'Junctional bradycardia 38 bpm with QRS widening to 144 ms (sodium-channel blockade)', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 66/38 mmHg (MAP 48 mmHg) refractory to atropine, glucagon, and catecholamines', abnormal: true },
      { label: 'Arterial blood gas / lactate', value: 'pH 7.26, lactate 6.4 mmol/L, K+ 4.3 mmol/L, glucose 7.8 mmol/L', abnormal: true }
    ],
    options: [
      'Administer intravenous verapamil to prevent rebound catecholamine-induced arrhythmias',
      'Initiate high-dose insulin euglycaemia therapy (HIET: 1 unit/kg IV bolus followed by 1–10 units/kg/h infusion with dextrose support and potassium monitoring) plus IV sodium bicarbonate for propranolol-induced QRS widening, with VA-ECMO backup if refractory',
      'Administer intravenous flumazenil and naloxone as first-line inotropic reversal agents',
      'Withhold insulin therapy unless blood glucose exceeds 20 mmol/L to avoid fatal hypoglycaemia',
      'Insert an intra-aortic balloon pump as monotherapy because mechanical afterload reduction reverses myocardial sodium-channel blockade'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Severe beta-blocker (and calcium-channel blocker) poisoning causes profound cardiogenic shock refractory to catecholamines because adrenergic receptors are competitively blocked; lipophilic agents such as propranolol also block cardiac fast sodium channels, widening the QRS (>100–120 ms). High-dose insulin euglycaemia therapy (HIET: 1 unit/kg IV bolus then 1–10 units/kg/h titrated to haemodynamic response, paired with dextrose infusion and frequent glucose/potassium checks) is the most effective inotropic rescue — acting independently of beta-receptors by restoring myocardial glucose utilisation, intracellular calcium flux, and microvascular perfusion — complemented by IV sodium bicarbonate for QRS widening and early VA-ECMO consideration if refractory.',
    incorrectOptionExplanations: {
      '0': 'Verapamil is a negative inotrope and chronotrope that would immediately precipitate fatal cardiac arrest.',
      '2': 'Flumazenil and naloxone have zero effect on beta-adrenergic or sodium-channel toxicity (and flumazenil risks seizures).',
      '3': 'Waiting for hyperglycaemia misses the mechanism of HIET: high-dose insulin is used as a direct positive inotrope (doses 10x higher than DKA protocols), with exogenous dextrose co-administered to maintain euglycaemia.',
      '4': 'IABP provides inadequate cardiac output support in profound bradycardic toxic cardiogenic shock and does not reverse sodium-channel toxicity; VA-ECMO is the mechanical rescue modality of choice.'
    },
    pathophysiology: 'Under cardiogenic shock stress, the poisoned heart shifts from free fatty acid metabolism to glucose dependency while beta-blockade suppresses pancreatic insulin release and intracellular cAMP; supraphysiological insulin restores PI3K-Akt-mediated myocardial glucose uptake, increases inotropy, and reverses microvascular constriction.',
    clinicalReasoning: 'Propranolol overdose refractory to glucagon/catecholamines + QRS 144 ms = HIET (1 U/kg bolus -> 1–10 U/kg/h + dextrose) + IV sodium bicarbonate for Na+-channel blockade + early VA-ECMO readiness (and consider IV lipid emulsion for lipophilic propranolol arrest).',
    clinicalManagementImplications: 'Allow 30–60 minutes for HIET full inotropic onset while continuing vasopressors, monitor capillary glucose every 15–30 minutes and serum K+ hourly (replete only if K+ <2.8–3.0 mmol/L because HIET causes intracellular shift rather than total-body depletion).',
    examinationPearl: 'Refractory beta-blocker or CCB shock = High-Dose Insulin Euglycaemia Therapy (1 U/kg bolus, 1–10 U/kg/h) + IV sodium bicarbonate if propranolol widens the QRS + VA-ECMO rescue.',
    commonExaminationTrap: 'Using DKA insulin doses (0.1 U/kg/h) or withholding HIET because baseline blood glucose is normal.',
    guidelineIds: [
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['haemodynamics', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1648',
    batchId: 'phase-7a-batch-33',
    title: 'Differentiating Type 1 versus Type 2 amiodarone-induced thyrotoxicosis',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Antiarrhythmic drug toxicity',
    learningObjective: 'Distinguish destructive Type 2 amiodarone-induced thyrotoxicosis from iodine-induced Type 1 AIT using colour-flow thyroid Doppler ultrasound and select oral glucocorticoid therapy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '68-year-old man',
    medicalHistory: 'Ischaemic cardiomyopathy with ICD (LVEF 32%) taking oral amiodarone 200 mg daily for 22 months for recurrent monomorphic VT; no prior thyroid disease.',
    clinicalExamination: 'Weight loss of 5 kg over 6 weeks, resting fine tremor, sinus rate 94 bpm, non-tender normal-sized thyroid gland without nodules or bruit, no Graves ophthalmopathy.',
    clinicalVignette: 'Routine surveillance reveals suppressed TSH (<0.01 mU/L) with markedly elevated free T4 (54 pmol/L) and free T3 (14.2 pmol/L). TSH-receptor antibodies (TRAb) and thyroid peroxidase antibodies are negative. Colour-flow Doppler thyroid ultrasound demonstrates a normal-sized homogeneous gland with completely absent/reduced parenchymal vascularity (Pattern 0).',
    investigations: [
      { label: 'Thyroid function tests', value: 'TSH <0.01 mU/L, free T4 54 pmol/L, free T3 14.2 pmol/L', abnormal: true },
      { label: 'TRAb and anti-TPO antibodies', value: 'Negative', abnormal: false },
      { label: 'Colour-flow Doppler thyroid ultrasound', value: 'Normal-sized gland without nodules; absent intraparenchymal vascularity (Pattern 0)', abnormal: true }
    ],
    options: [
      'Initiate carbimazole monotherapy alone because all amiodarone-induced thyrotoxicosis is caused by excess iodine-driven hormone synthesis',
      'Administer urgent radioactive iodine (I-131) ablation immediately as first-line treatment',
      'Diagnose Type 2 (destructive) amiodarone-induced thyrotoxicosis and initiate oral glucocorticoid therapy (e.g. prednisolone 30–40 mg daily) with multidisciplinary cardiology-endocrinology review of amiodarone continuation',
      'Stop amiodarone abruptly and expect euthyroidism within 72 hours without adding any anti-inflammatory or antithyroid medication',
      'Initiate levothyroxine replacement therapy because amiodarone primarily causes destructive hypothyroidism'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Amiodarone-induced thyrotoxicosis (AIT) divides into Type 1 (iodine-induced Jod-Basedow hyperproduction in an underlying nodular goitre or latent Graves disease, showing INCREASED Doppler vascularity -> treated with thionamides such as carbimazole/methimazole) and Type 2 (direct drug-induced destructive thyroiditis in a previously normal gland, showing ABSENT/LOW Doppler vascularity Pattern 0 and negative TRAb -> treated with oral glucocorticoids such as prednisolone 30–40 mg daily tapered over 2–3 months). Because amiodarone has a huge tissue distribution and 40–100 day half-life, stopping it rarely normalises thyroid hormone rapidly and may destabilise life-threatening VT, requiring shared cardiology-endocrinology decision-making.',
    incorrectOptionExplanations: {
      '0': 'Thionamides block new thyroid hormone synthesis and are ineffective alone in destructive Type 2 AIT where preformed hormone leaks from damaged follicles.',
      '1': 'Radioactive iodine uptake is profoundly blocked by amiodarone\'s massive iodine load (each 200 mg tablet contains ~75 mg iodine), rendering I-131 ineffective.',
      '3': 'Amiodarone and its metabolite desethylamiodarone persist in adipose and myocardial tissues for months; abrupt withdrawal neither rapidly resolves thyrotoxicosis nor protects a patient with unstable VT.',
      '4': 'While amiodarone also causes hypothyroidism, this patient has overt thyrotoxicosis (TSH <0.01, fT4 54); levothyroxine would worsen thyroid storm and VT.'
    },
    pathophysiology: 'Amiodarone is ~37% iodine by weight and exerts direct cytotoxic lysosomal injury on thyroid follicular epithelial cells in Type 2 AIT, releasing stored T4/T3 into the circulation while simultaneously inhibiting peripheral T4-to-T3 5\'-deiodinase.',
    clinicalReasoning: 'Normal gland + negative TRAb + ABSENT colour-flow Doppler vascularity (Pattern 0) = Type 2 destructive AIT -> oral prednisolone (whereas hypervascular goitre/TRAb+ = Type 1 -> thionamides; mixed/uncertain severe cases often receive BOTH).',
    clinicalManagementImplications: 'If thyrotoxicosis causes refractory VT storm or worsening heart failure unresponsive to medical therapy, urgent total thyroidectomy under multidisciplinary cover can be life-saving.',
    examinationPearl: 'AIT Type 1 (hypervascular goitre/Graves) -> thionamides; AIT Type 2 (normal gland, ABSENT Doppler vascularity) -> oral prednisolone; radioactive iodine does NOT work due to massive iodine saturation.',
    commonExaminationTrap: 'Treating Pattern 0 avascular destructive Type 2 AIT with carbimazole monotherapy or recommending urgent I-131 ablation.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1649',
    batchId: 'phase-7a-batch-33',
    title: 'Exercise right heart catheterisation diagnostic criteria for occult HFpEF',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Exercise haemodynamics and HFpEF',
    learningObjective: 'Interpret supine exercise right heart catheterisation thresholds (peak PAWP >=25 mmHg and delta PAWP/delta CO slope >2.0 mmHg/L/min) to diagnose early HFpEF despite normal resting filling pressures.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '65-year-old woman',
    medicalHistory: 'Obesity (BMI 33 kg/m2), hypertension, and 18 months of exertional dyspnoea (NYHA Class II–III); normal spirometry, normal haemoglobin, and non-obstructive coronaries.',
    clinicalExamination: 'BP 132/78 mmHg, HR 68 bpm, clear lungs, JVP not elevated at rest, no peripheral oedema.',
    clinicalVignette: 'Resting echocardiography shows LVEF 62%, borderline septal E/e\' 10, and normal resting TR velocity. NT-proBNP is 95 pg/mL. Because clinical suspicion for HFpEF remains high (H2FPEF score 6), supine cycle ergometry right heart catheterisation is performed.',
    investigations: [
      { label: 'Resting RHC haemodynamics', value: 'mPAP 19 mmHg, PAWP 11 mmHg, CO 5.0 L/min, PVR 1.6 WU', abnormal: false },
      { label: 'Peak supine exercise RHC (60 W)', value: 'mPAP 44 mmHg, PAWP 31 mmHg, CO 9.0 L/min, PVR 1.4 WU', abnormal: true },
      { label: 'Delta PAWP / Delta CO slope', value: '(31 - 11) / (9.0 - 5.0) = 5.0 mmHg/L/min (abnormal >2.0)', abnormal: true },
      { label: 'Delta mPAP / Delta CO slope', value: '(44 - 19) / (9.0 - 5.0) = 6.25 mmHg/L/min (abnormal >3.0)', abnormal: true }
    ],
    options: [
      'Exclude heart failure completely because resting PAWP is 11 mmHg and NT-proBNP is <125 pg/mL',
      'Diagnose early pre-capillary pulmonary arterial hypertension because peak exercise mPAP exceeded 30 mmHg',
      'Attribute the haemodynamic rise to normal physiological exercise response in obesity',
      'Diagnose occult HFpEF (post-capillary exercise pulmonary hypertension) based on peak supine exercise PAWP >=25 mmHg and an abnormally steep PAWP/CO slope (>2.0 mmHg/L/min) despite normal resting filling pressures',
      'Diagnose chronic constrictive pericarditis solely on the basis of an elevated exercise PAWP/CO slope'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Up to one-third of patients with early HFpEF — particularly obese individuals whose NT-proBNP is suppressed by increased adipocyte natriuretic peptide clearance — exhibit normal resting PAWP (<=15 mmHg) yet experience dramatic left atrial pressure surges upon exertion. Per Borlaug et al., ERS 2017, HFA-ESC 2019, and ESC/ERS 2022 PH guidelines, supine exercise right heart catheterisation is the diagnostic gold standard: a peak supine exercise PAWP >=25 mmHg and/or a delta PAWP/delta CO slope >2.0 mmHg/L/min (here PAWP 31 mmHg and slope 5.0 mmHg/L/min with normal exercise PVR 1.4 WU) definitively confirms HFpEF (post-capillary exercise PH).',
    incorrectOptionExplanations: {
      '0': 'Normal resting PAWP and low NT-proBNP (common in obesity) do NOT exclude HFpEF; exercise haemodynamics unmask severe dynamic diastolic stiffening.',
      '1': 'Although mPAP/CO slope is >3.0 mmHg/L/min (6.25), the rise is driven entirely by post-capillary LA pressure (PAWP jumped by 20 mmHg while PVR stayed low at 1.4 WU), excluding pre-capillary PAH.',
      '2': 'Healthy individuals keep supine exercise PAWP <25 mmHg and delta PAWP/delta CO <=2.0 mmHg/L/min; a rise to 31 mmHg with a slope of 5.0 mmHg/L/min is unequivocally pathological.',
      '4': 'Constrictive pericarditis is diagnosed by ventricular interdependence (discordant LV-RV systolic pressures, SAI >1.1), not by an isolated post-capillary PAWP/CO slope.'
    },
    pathophysiology: 'Impaired active LV relaxation, reduced ventricular chamber compliance, and impaired LA reservoir function prevent accommodation of exercise-induced venous return, causing steep surges in PAWP and passive pulmonary arterial pressure elevation that trigger dyspnoea.',
    clinicalReasoning: 'Resting PAWP 11 mmHg -> peak exercise PAWP 31 mmHg (>=25 mmHg) + PAWP/CO slope 5.0 (>2.0) + unchanged low PVR 1.4 WU = definitive exercise-induced post-capillary PH / HFpEF.',
    clinicalManagementImplications: 'Confirms HFpEF diagnosis, enabling evidence-based SGLT2 inhibitor (empagliflozin/dapagliflozin), GLP-1/GIP agonist weight reduction in obesity, and finerenone/diuretic therapy.',
    examinationPearl: 'Supine exercise RHC gold-standard HFpEF cutoffs: peak PAWP >=25 mmHg and/or delta PAWP/delta CO slope >2.0 mmHg/L/min (remember: obesity falsely lowers NT-proBNP!).',
    commonExaminationTrap: 'Ruling out HFpEF because resting PAWP is 11 mmHg and NT-proBNP is 95 pg/mL in an obese patient, or mistaking passive exercise mPAP elevation for pre-capillary PAH.',
    guidelineIds: [
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ers-2017-exercise-haemodynamics', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-borlaug-2010-exercise-hfpef', 'trial-deliver', 'trial-emperor-preserved'],
    relatedModuleLinks: ['haemodynamics', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1650',
    batchId: 'phase-7a-batch-33',
    title: 'Simultaneous LV-RV pressure tracing and systolic area index in constrictive pericarditis versus restrictive cardiomyopathy',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Pericardial and myocardial haemodynamics',
    learningObjective: 'Use respiratory ventricular interdependence and the systolic area index (>1.1) on simultaneous LV-RV haemodynamic tracings to differentiate constrictive pericarditis from restrictive cardiomyopathy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 110,
    patientDemographics: '58-year-old man',
    medicalHistory: 'Mantle mediastinal radiotherapy for Hodgkin lymphoma 18 years ago; progressive abdominal distension, exertional fatigue, and refractory peripheral oedema.',
    clinicalExamination: 'JVP elevated to earlobes with prominent rapid y-descent and Kussmaul sign, pericardial knock, hepatomegaly, ascites.',
    clinicalVignette: 'Simultaneous high-fidelity micromanometer left and right ventricular pressure catheterisation is performed to distinguish radiation-induced constrictive pericarditis from restrictive myocardial disease. Both ventricles display an early diastolic "dip-and-plateau" (square-root) sign with near-equalised end-diastolic pressures (LVEDP 22 mmHg, RVEDP 20 mmHg). During spontaneous respiration, peak RV systolic pressure rises from 34 to 42 mmHg on inspiration while peak LV systolic pressure simultaneously falls from 118 to 104 mmHg.',
    investigations: [
      { label: 'End-diastolic pressures', value: 'LVEDP 22 mmHg, RVEDP 20 mmHg (dip-and-plateau square-root sign)', abnormal: true },
      { label: 'Respiratory LV-RV systolic concordance/discordance', value: 'Marked DISCORDANCE: inspiration increases RV systolic pressure while decreasing LV systolic pressure', abnormal: true },
      { label: 'Systolic area index (RV/LV area ratio insp vs exp)', value: '1.34 (cutoff >1.1 favours constriction)', abnormal: true },
      { label: 'RVEDP / RVSP ratio', value: '20 / 38 = 0.53 (classical constriction >0.33)', abnormal: true }
    ],
    options: [
      'Restrictive cardiomyopathy because the diastolic dip-and-plateau square-root sign is pathognomonic for myocardial infiltration',
      'Severe pulmonary arterial hypertension with secondary right ventricular failure',
      'Indeterminate study because LVEDP exceeds RVEDP by 2 mmHg, excluding constrictive pericarditis',
      'Restrictive cardiomyopathy because ventricular systolic pressures move in opposite directions during inspiration in rigid myocardium',
      'Constrictive pericarditis confirmed by enhanced ventricular interdependence (respiratory LV-RV systolic pressure discordance and systolic area index >1.1), supporting evaluation for surgical pericardiectomy if chronic'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Traditional static criteria such as the dip-and-plateau ("square-root") sign and end-diastolic pressure equalisation (within 5 mmHg) overlap substantially between constrictive pericarditis and restrictive cardiomyopathy. The most sensitive and specific invasive discriminator (Talreja et al., sensitivity 97%, specificity 100%) is dynamic respiratory ventricular interdependence on simultaneous LV-RV pressure tracings: in constrictive pericarditis, a rigid pericardial shell creates a fixed total cardiac volume plus intrathoracic-intracardiac pressure dissociation, causing DISCORDANT systolic pressures (inspiration augments RV filling/systolic area while shifting the septum leftward and reducing LV systolic area, yielding a systolic area index >1.1). In restrictive cardiomyopathy, LV and RV systolic pressures fall CONCORDANTLY on inspiration.',
    incorrectOptionExplanations: {
      '0': 'The dip-and-plateau square-root sign occurs in BOTH constrictive pericarditis and restrictive cardiomyopathy and cannot reliably differentiate them.',
      '1': 'RV systolic pressure is only mildly elevated (34–42 mmHg, RVEDP/RVSP >0.33), which favours constriction rather than severe pulmonary arterial hypertension (where RVSP typically exceeds 50–60 mmHg).',
      '2': 'End-diastolic pressure equalisation in constriction is defined as LVEDP - RVEDP <=5 mmHg; a 2 mmHg difference is completely consistent with constriction.',
      '3': 'Discordant respiratory LV-RV systolic pressure variation is the signature of constrictive pericarditis; restrictive cardiomyopathy shows CONCORDANT variation.'
    },
    pathophysiology: 'Because the rigid pericardium shields cardiac chambers from negative inspiratory intrathoracic pressure while extrapericardial pulmonary veins remain exposed to it, the pulmonary-vein-to-LA gradient drops on inspiration, reducing LV filling and allowing the interventricular septum to bow leftward as RV filling increases within the fixed pericardial volume.',
    clinicalReasoning: 'Prior mediastinal radiation can cause either constriction or restriction (or mixed disease); marked LV-RV systolic discordance and SAI 1.34 (>1.1) establish predominant constrictive haemodynamics.',
    clinicalManagementImplications: 'Before committing to surgical pericardiectomy, assess CMR for active pericardial inflammation (which may respond to anti-inflammatory therapy if transient) and evaluate underlying radiation myocardial/coronary disease because radiation-induced constriction carries higher operative risk.',
    examinationPearl: 'Constriction = DISCORDANT LV-RV systolic pressures on inspiration (SAI >1.1); Restriction = CONCORDANT LV-RV systolic pressures. Dip-and-plateau occurs in BOTH!',
    commonExaminationTrap: 'Relying on the square-root sign alone or confusing concordant versus discordant respiratory LV-RV systolic waveforms.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-talreja-2008-constriction-sai'],
    relatedModuleLinks: ['haemodynamics', 'qbank']
  })
];
