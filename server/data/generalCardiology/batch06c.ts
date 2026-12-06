/**
 * Phase 7A General Cardiology Question Bank — Batch 6C (GC-0276 to GC-0288)
 * Categories: Echocardiography Principles (2), Advanced Cardiac Imaging (2),
 * Interventional Cardiology (3), Preventive Cardiology & Dyslipidaemia (2),
 * Hypertension (2), Pulmonary Hypertension (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_06C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0276',
    batchId: 'phase-7a-batch-06',
    title: 'Agitated saline contrast echo timing of intracardiac PFO versus intrapulmonary shunt',
    category: 'Echocardiography principles',
    subcategory: 'Contrast echocardiography — agitated saline bubble study interpretation',
    learningObjective: 'Differentiate an intracardiac right-to-left shunt (microbubbles crossing into the LA within 1–3 cardiac cycles after RA opacification) from an intrapulmonary arteriovenous shunt (delayed appearance >=4–6 cycles emerging from pulmonary veins).',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 75,
    patientDemographics: '38-year-old woman with recurrent epistaxis, mucocutaneous telangiectasias, mild exertional hypoxaemia (SpO2 91%), and a prior cryptogenic cerebral abscess undergoing an agitated saline contrast echocardiogram.',
    medicalHistory: 'Family history of hereditary haemorrhagic telangiectasia (HHT / Osler-Weber-Rendu syndrome).',
    clinicalExamination: 'BP 116/72 mmHg, HR 78 bpm, SpO2 91% sitting (drops to 88% standing — orthodeoxia), subtle telangiectasias on lips and tongue.',
    clinicalVignette:
      'A 38-year-old woman with mucocutaneous telangiectasias and platypnoea-orthodeoxia undergoes a transthoracic agitated saline contrast ("bubble") echocardiogram. Following complete opacification of the right atrium and right ventricle, NO microbubbles appear in the left atrium during the first 3 cardiac cycles (at rest or on Valsalva release). However, starting at the SIXTH cardiac cycle, a continuous stream of microbubbles enters the left atrium directly from the right inferior pulmonary vein, completely opacifying the left heart. What is the correct interpretation and next investigation?',
    investigations: [
      { label: 'Agitated saline bubble TTE', value: 'Zero bubbles in LA in cycles 1–3 (rest/Valsalva); dense bubbles entering LA from pulmonary vein starting at cycle 6', abnormal: true },
      { label: 'Pulse oximetry', value: 'SpO2 91% supine falling to 88% upright (orthodeoxia)', abnormal: true },
    ],
    options: [
      'Intrapulmonary right-to-left shunt — specifically pulmonary arteriovenous malformation (PAVM, classic in HHT); confirm with contrast-enhanced chest CT angiography and refer for percutaneous transcatheter coil/plug embolisation rather than PFO closure',
      'Large patent foramen ovale (PFO) with atrial septal aneurysm; proceed directly to percutaneous PFO device closure',
      'Completely normal negative bubble study because microbubbles normally cross healthy pulmonary capillaries after 5 beats',
      'Persistent left superior vena cava draining into the coronary sinus; no further imaging required',
      'Unroofed coronary sinus ASD because left-sided bubbles appearing after 5 cycles always indicate an atrial septal defect',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Agitated saline microbubbles (>10–20 µm diameter) are completely filtered and destroyed by normal pulmonary capillaries (<8 µm diameter) and NEVER reach the left heart in a healthy individual! When left-heart microbubbles DO appear, TIMING after right atrial opacification differentiates the anatomical level of right-to-left shunting: (1) EARLY appearance WITHIN 1–3 CARDIAC CYCLES (especially crossing the interatrial septum immediately upon Valsalva release) = INTRACARDIAC SHUNT (PFO or ASD); (2) DELAYED appearance AFTER >=4–6 CARDIAC CYCLES, visibly streaming out of the PULMONARY VEINS rather than across the interatrial septum = INTRAPULMONARY RIGHT-TO-LEFT SHUNT (classically pulmonary arteriovenous malformation [PAVM] in hereditary haemorrhagic telangiectasia [HHT], OR hepatopulmonary syndrome in cirrhosis!). Recognising PAVM prevents futile PFO closure and prompts chest CT angiography + transcatheter embolisation (indicated when feeding artery >=2–3 mm to prevent paradoxical stroke and brain abscess!).',
    incorrectOptionExplanations: {
      '1': 'An intracardiac PFO shunt appears early (within 1–3 beats) directly across the fossa ovalis upon Valsalva release, NOT at beat 6 streaming from a pulmonary vein.',
      '2': 'Normal pulmonary capillaries completely filter agitated saline microbubbles; ANY dense late left-heart microbubble opacification is abnormal.',
      '3': 'A persistent left SVC (injected via left arm vein) opacifies the dilated coronary sinus FIRST before the right atrium (and does not cause delayed pulmonary venous bubbles).',
      '4': 'Unroofed coronary sinus is an intracardiac shunt producing early (<3 cycle) left atrial opacification.',
    },
    pathophysiology:
      'Direct precapillary arteriovenous communications (PAVMs) bypass the 8 µm pulmonary capillary sieve, allowing deoxygenated blood, microbubbles, septic emboli (brain abscess), and venous thrombi to enter pulmonary veins with a 4–6 beat pulmonary transit delay.',
    clinicalReasoning:
      'Bubble study timing rule: 1–3 cycles across septum (Valsalva-augmented) = Intracardiac PFO/ASD; >=4–6 cycles from pulmonary veins = Intrapulmonary shunt (PAVM in HHT or Hepatopulmonary Syndrome in cirrhosis)!',
    clinicalManagementImplications:
      'Perform chest CT angiography to map PAVM feeding vessel diameters and refer to interventional radiology for transcatheter embolisation plus HHT genetic/neurovascular screening.',
    examinationPearl:
      'Agitated saline bubble TTE: bubbles in LA within 1–3 beats = Intracardiac shunt (PFO/ASD); delayed bubbles at >=4–6 beats emerging from pulmonary veins = Intrapulmonary shunt (PAVM in HHT or hepatopulmonary syndrome).',
    commonExaminationTrap:
      'Referring a patient with delayed (>=6 cycle) pulmonary venous bubbles for percutaneous PFO closure.',
    guidelineIds: [
      { id: 'ase-eacvi-2015-chamber-quantification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0277',
    batchId: 'phase-7a-batch-06',
    title: 'Differentiating pericardial from left pleural effusion in parasternal long-axis echo',
    category: 'Echocardiography principles',
    subcategory: 'Bedside cardiac ultrasound — anatomical landmark differentiation of effusions',
    learningObjective: 'Use the descending thoracic aorta in the parasternal long-axis echocardiographic view to reliably separate pericardial effusion (anterior to descending aorta) from left pleural effusion (posterior to descending aorta).',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '66-year-old man with heart failure and cirrhosis undergoing point-of-care TTE showing a large echo-free fluid space behind the left ventricle.',
    medicalHistory: 'HFrEF, compensated cirrhosis, mild dyspnoea; haemodynamically stable (BP 122/74 mmHg, HR 78 bpm).',
    clinicalExamination: 'Dullness to percussion at the left lung base, normal heart sounds, no pulsus paradoxus.',
    clinicalVignette:
      'During a bedside transthoracic echocardiogram of a 66-year-old man with dyspnoea, a large 3.5 cm anechoic fluid collection is seen behind the left ventricle in the parasternal long-axis (PLAX) view. Before considering urgent pericardiocentesis, the cardiologist identifies the circular cross-section of the descending thoracic aorta behind the atrioventricular groove. The fluid space lies ENTIRELY POSTERIOR and LATERAL to the descending thoracic aorta, extends behind the left atrium, and does not track anteriorly into the atrioventricular groove. What does this anatomical landmark prove?',
    investigations: [
      { label: 'Parasternal long-axis TTE', value: 'Large 3.5 cm anechoic space situated strictly POSTERIOR to the descending thoracic aorta', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 122/74 mmHg, HR 78 bpm, no RA/RV diastolic collapse', abnormal: false },
    ],
    options: [
      'Large circumferential malignant pericardial effusion requiring immediate subxiphoid pericardiocentesis',
      'Left pleural effusion (posterior to the descending thoracic aorta) rather than a pericardial effusion (which tracks ANTERIOR to the descending thoracic aorta, between the aorta and the left atrium/AV groove) — avoiding a dangerous unnecessary pericardiocentesis',
      'Epicardial fat pad, because epicardial fat is always completely anechoic and located strictly behind the descending aorta',
      'Acute descending thoracic aortic dissection false lumen',
      'Huge dilated coronary sinus from persistent left superior vena cava',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the parasternal long-axis (PLAX) view, the DESCENDING THORACIC AORTA is the definitive anatomical landmark separating pericardial from left pleural fluid: (1) A PERICARDIAL EFFUSION tracks ANTERIOR to the descending thoracic aorta (sliding directly between the posterior left atrial/AV groove wall and the anterior margin of the descending aorta, because the pericardial reflection ends at the oblique sinus anterior to the descending aorta); (2) A LEFT PLEURAL EFFUSION sits strictly POSTERIOR (and lateral) to the descending thoracic aorta and never insinuates between the aorta and the left atrium! Distinguishing the two prevents catastrophic iatrogenic cardiac puncture from attempting pericardiocentesis on a left pleural effusion. (Epicardial fat pads sit ANTERIOR to the RV free wall, move synchronously with the myocardium, and have stippled low-level echoes rather than pure anechoic fluid).',
    incorrectOptionExplanations: {
      '0': 'A fluid space strictly posterior to the descending thoracic aorta is a left pleural effusion; attempting pericardiocentesis would puncture a normal dry pericardium and risk ventricular laceration.',
      '2': 'Epicardial fat lies anteriorly over the RV free wall (rarely isolated posteriorly) and displays echogenic stippled texture moving with the heart.',
      '3': 'Aortic dissection shows an intimal flap inside the circular lumen of the descending aorta itself, not a 3.5 cm extravascular pleural collection.',
      '4': 'A dilated coronary sinus sits strictly INSIDE the posterior AV groove ANTERIOR to the descending aorta.',
    },
    pathophysiology:
      'The visceral and parietal pericardial layers reflect around the pulmonary veins anterior to the descending thoracic aorta, confining pericardial fluid anterior to the aorta while pleural fluid pools posteriorly in the costophrenic gutter behind the aorta.',
    clinicalReasoning:
      'PLAX fluid landmark rule: ANTERIOR to descending aorta = Pericardial effusion (or dilated coronary sinus inside AV groove); POSTERIOR to descending aorta = Left Pleural effusion!',
    clinicalManagementImplications:
      'Cancel pericardiocentesis, confirm the left pleural effusion on chest ultrasound/X-ray, and manage the underlying heart failure/cirrhosis (performing diagnostic/therapeutic thoracentesis if clinically indicated).',
    examinationPearl:
      'Parasternal long-axis landmark: Fluid ANTERIOR to the descending thoracic aorta = Pericardial effusion; Fluid POSTERIOR to the descending thoracic aorta = Left Pleural effusion!',
    commonExaminationTrap:
      'Mistaking a large left pleural effusion behind the LV for a large posterior pericardial effusion and performing unnecessary pericardiocentesis.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'ase-eacvi-2015-chamber-quantification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0278',
    batchId: 'phase-7a-batch-06',
    title: 'High-risk coronary CT anatomy in anomalous aortic origin of a coronary artery (AAOCA)',
    category: 'Advanced cardiac imaging',
    subcategory: 'Congenital coronary anomalies — CCTA anatomical SCD risk stratification',
    learningObjective: 'Identify high-risk malignant anatomical features of anomalous left coronary artery from the right sinus of Valsalva (interarterial course, slit-like ostium, acute take-off angle, intramural aortic wall segment) requiring surgical repair.',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '21-year-old collegiate basketball player evaluated after an episode of exertional syncope during a competitive game.',
    medicalHistory: 'No structural heart disease or channelopathy on resting ECG/echo; coronary CT angiography performed for exertional syncope.',
    clinicalExamination: 'BP 118/72 mmHg, HR 56 bpm, normal physical exam.',
    clinicalVignette:
      'A 21-year-old collegiate basketball player suffers sudden syncope while sprinting during a match. Resting 12-lead ECG and echocardiogram are normal. Coronary CT angiography (CCTA) reveals an anomalous origin of the LEFT MAIN CORONARY ARTERY arising from the RIGHT sinus of Valsalva (ALCA-R) taking an INTERARTERIAL course between the ascending aorta and pulmonary artery trunk, with a slit-like ostium, acute take-off angle (<30°), and a 12 mm proximal INTRAMURAL segment coursing inside the aortic tunica media. Under the 2020 ESC ACHD and 2018 AHA/ACC ACHD Guidelines, what is the recommended management?',
    investigations: [
      { label: 'Coronary CT Angiography', value: 'Anomalous LMCA from right sinus of Valsalva (ALCA-R) with interarterial course, slit-like ostium, acute angle, and 12 mm intramural aortic segment', abnormal: true },
      { label: 'Presentation', value: 'Exertional syncope during peak athletic competition', abnormal: true },
    ],
    options: [
      'Reassure and clear immediately for unrestricted competitive basketball because anomalous coronaries are benign anatomical variants',
      'Perform percutaneous drug-eluting stent implantation inside the intramural aortic segment as Class I first-line therapy',
      'Restrict competitive sports immediately and refer for SURGICAL REPAIR (Class I — e.g., surgical unroofing of the intramural segment or coronary reimplantation), because ALCA-R with interarterial/intramural high-risk features (and exertional syncope) carries a high risk of exercise-induced sudden cardiac death',
      'Prescribe low-dose aspirin and repeat CCTA in 5 years',
      'Implant a subcutaneous ICD and allow continued competitive basketball without repairing the coronary artery',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Anomalous aortic origin of a coronary artery (AAOCA) — specifically anomalous LEFT coronary artery arising from the right sinus (ALCA-R) — is the second leading cause of sudden cardiac death in young competitive athletes! CCTA is the gold-standard modality to define HIGH-RISK MALIGNANT ANATOMICAL FEATURES: (1) Slit-like / fish-mouth ostium; (2) Acute take-off angle (<30–45°); (3) Proximal INTRAMURAL course travelling within the aortic wall (where systolic aortic expansion during intense exercise compresses and kinks the lumen — NOT simply external "scissoring" between aorta and PA!); and (4) Interarterial course between the aorta and pulmonary artery. Under both the 2020 ESC ACHD and 2018 AHA/ACC ACHD Guidelines, surgical repair (typically surgical unroofing of the intramural segment, ostioplasty, or reimplantation — NOT PCI stenting!) is a CLASS I recommendation for symptomatic AAOCA (exertional syncope, angina, ischaemia, aborted SCD) AND for ASYMPTOMATIC ALCA-R with high-risk interarterial/intramural anatomy (while asymptomatic ARCA-R without ischaemia or high-risk anatomy may be managed more selectively after stress imaging).',
    incorrectOptionExplanations: {
      '0': 'Interarterial/intramural ALCA-R with exertional syncope carries an extremely high risk of fatal exercise-induced ventricular fibrillation and MUST be restricted and repaired.',
      '1': 'PCI stenting inside an intramural aortic wall segment is avoided in young patients due to high stent fracture, restenosis, and inability to abolish dynamic aortic wall compression.',
      '3': 'Aspirin does not prevent mechanical dynamic intramural compression during exercise.',
      '4': 'An ICD does not eliminate exercise-induced myocardial ischaemia and does not replace definitive anatomical surgical correction.',
    },
    pathophysiology:
      'During strenuous exercise, elevated aortic root systolic pressure and stroke volume distend the aortic wall, flattening the intramural coronary segment and slit-like ostium -> abrupt left main ischaemia -> ventricular fibrillation.',
    clinicalReasoning:
      'Compare the 4 AAOCA courses: Interarterial + Intramural/slit-like ostium (especially ALCA-R!) = MALIGNANT (Class I surgery); Retroaortic, Prepulmonic, or Transseptal courses = generally BENIGN (rarely cause SCD).',
    clinicalManagementImplications:
      'Immediately restrict vigorous/competitive exercise, refer for congenital cardiac surgical unroofing (or reimplantation), and perform postoperative stress imaging prior to return-to-play clearance.',
    examinationPearl:
      'ALCA from right sinus (ALCA-R) with interarterial course + slit-like ostium + intramural segment on CCTA = high SCD risk -> immediate sport restriction + Class I SURGICAL UNROOFING/REIMPLANTATION (never PCI stenting).',
    commonExaminationTrap:
      'Treating high-risk ALCA-R with PCI stenting or clearing the athlete because the resting ECG and echo are normal.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ct', 'guidelines', 'cases'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0279',
    batchId: 'phase-7a-batch-06',
    title: 'Cardiac MRI late gadolinium enhancement transmurality for myocardial viability',
    category: 'Advanced cardiac imaging',
    subcategory: 'Ischaemic viability imaging — LGE transmurality probability gradient',
    learningObjective: 'Interpret cardiac MRI late gadolinium enhancement (LGE) transmurality thresholds (<25% high recovery probability vs >50–75% non-viable scar unlikely to recover) alongside STICH/REVIVED-BCIS2 clinical context.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '65-year-old man with ischaemic cardiomyopathy (LVEF 30%) and akinetic anterior and inferior walls undergoing viability cardiac MRI prior to Heart Team discussion.',
    medicalHistory: 'Chronic multivessel CAD (CTO of LAD and RCA), NYHA class II dyspnoea, mild CCS class II angina on GDMT.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm, euvolaemic.',
    clinicalVignette:
      'A 65-year-old man with ischaemic cardiomyopathy (LVEF 30%) undergoes cardiac MRI with late gadolinium enhancement (LGE) to evaluate regional myocardial viability across two akinetic territories: (1) The ANTERIOR wall (LAD territory) shows end-diastolic wall thickness 8.5 mm with thin subendocardial LGE involving only 15% of wall thickness; (2) The INFERIOR wall (RCA territory) shows severe wall thinning (4.0 mm) with bright transmural LGE spanning 90% of wall thickness. Based on Kim et al. CMR viability criteria, what is the predicted likelihood of segmental contractile recovery after successful revascularisation for each territory?',
    investigations: [
      { label: 'Anterior wall (LAD)', value: 'Akinetic, end-diastolic thickness 8.5 mm, subendocardial LGE 15% transmurality', abnormal: true },
      { label: 'Inferior wall (RCA)', value: 'Akinetic, thinned 4.0 mm, transmural LGE 90% transmurality', abnormal: true },
    ],
    options: [
      'Both territories have >80% likelihood of functional recovery because any akinetic segment represents hibernating myocardium',
      'The inferior wall (90% LGE) has the highest likelihood of recovery because bright LGE indicates hyperaemic live cardiomyocytes',
      'Neither territory is viable because any presence of subendocardial LGE (>0%) permanently prevents functional recovery',
      'The anterior wall (<25% LGE transmurality, preserved wall thickness >5.5 mm) is VIABLE with a high (~75–80%) probability of segmental functional recovery, whereas the inferior wall (>75% transmural LGE + thinned 4.0 mm wall) is NON-VIABLE scar (<2% chance of recovery); revascularisation decisions must still integrate symptoms, anatomy, and STICH/REVIVED-BCIS2 evidence',
      'LGE transmurality cannot assess viability without first administering intravenous adenosine stress',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Late gadolinium enhancement (LGE) cardiac MRI is the highest spatial-resolution gold standard for differentiating hibernating viable myocardium from irreversible replacement scar. Gadolinium distributes solely in extracellular space and washes out slowly from collagenous infarct scar (appearing bright). Landmark CMR validation (Kim et al., NEJM 2000) established an inverse stepwise relationship between LGE transmurality and functional contractile recovery after revascularisation: (1) 0% LGE -> ~78% recovery; (2) 1–25% LGE -> ~60–75% recovery (HIGH viability); (3) 26–50% LGE -> ~40% recovery (intermediate "grey zone" — add low-dose dobutamine CMR contractile reserve if needed); (4) 51–75% LGE -> <10% recovery (poor viability); (5) >75% transmural LGE (especially with thinned end-diastolic wall <5.5 mm) -> <2% recovery (NON-VIABLE transmural scar). Importantly, remember modern trial nuance: both STICH (CABG) and REVIVED-BCIS2 (PCI) showed that viability testing alone did NOT identify a mortality benefit for PCI over OMT, so viability guides surgical/revascularisation targeting and LV remodelling expectations within a holistic Heart Team decision!',
    incorrectOptionExplanations: {
      '0': 'Akinesis can represent either reversible hibernating myocardium (<25% LGE) OR irreversible transmural scar (>75% LGE).',
      '1': 'Bright LGE signifies collagenous dead scar tissue (expanded extracellular volume), NOT viable live myocytes!',
      '2': 'Subendocardial LGE of 1–25% leaves >75% intact epicardial viable myocardium with high potential for functional recovery.',
      '4': 'LGE viability imaging is performed at rest (10–15 min post-gadolinium) and does not require adenosine stress.',
    },
    pathophysiology:
      'Ischaemic necrosis progresses as a transmural "wavefront" from subendocardium toward epicardium; when necrosis stops below 25% of wall thickness, the remaining outer 75% stunned/hibernating myocytes retain full contractile reserve upon restored flow.',
    clinicalReasoning:
      'CMR LGE viability thresholds: <25% = Viable (high recovery); 25–50% = Intermediate (consider low-dose dobutamine CMR); >50% (especially >75% + wall <5.5 mm) = Non-viable scar (do not target for complex CTO PCI!).',
    clinicalManagementImplications:
      'Avoid high-risk futile PCI of the chronically occluded RCA supplying a non-viable 90%-scarred inferior wall; evaluate Heart Team surgical CABG (STICH) vs optimal quadruple HFrEF GDMT for the viable LAD territory.',
    examinationPearl:
      'CMR LGE transmurality viability rule: <25% LGE = Viable (high contractile recovery); 25–50% = Grey zone; >50–75% LGE (especially wall <5.5 mm) = Non-viable scar (<2–10% recovery).',
    commonExaminationTrap:
      'Confusing bright LGE enhancement with viable myocardium (bright = DEAD scar!) or targeting a 90%-transmural scarred CTO for revascularisation.',
    guidelineIds: [
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-revived-bcis2'],
    relatedModuleLinks: ['cmr', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0280',
    batchId: 'phase-7a-batch-06',
    title: 'Percutaneous PFO closure eligibility after cryptogenic embolic stroke (PASCAL/RoPE)',
    category: 'Interventional cardiology',
    subcategory: 'Structural heart intervention — PFO closure for secondary stroke prevention',
    learningObjective: 'Select patients <=60 years with non-lacunar embolic cryptogenic stroke, high-risk PFO features (atrial septal aneurysm or large shunt), and thorough exclusion of AF/carotid/aortic causes for percutaneous PFO closure.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '42-year-old previously healthy woman presenting 3 weeks after a cortical left middle cerebral artery embolic stroke with full neurological recovery.',
    medicalHistory: 'No hypertension, diabetes, smoking, or hyperlipidaemia; no history of AF or thrombophilia.',
    clinicalExamination: 'BP 118/72 mmHg, HR 68 bpm regular, normal neurological recovery.',
    clinicalVignette:
      'A 42-year-old previously healthy woman (non-smoker, normotensive, non-diabetic) recovers fully from a cortical left MCA embolic ischaemic stroke. Comprehensive stroke workup shows normal brain/neck MR angiography (zero carotid/intracranial atherosclerosis), normal 30-day ambulatory ECG monitoring (zero AF), negative thrombophilia/antiphospholipid screen, and normal LV function. Transoesophageal echocardiography with agitated saline bubble study demonstrates a LARGE patent foramen ovale (>30 microbubbles crossing within 2 cardiac cycles at rest) accompanied by a hypermobile ATRIAL SEPTAL ANEURYSM (16 mm excursion). Her RoPE score is 9/10. What is the most appropriate secondary stroke prevention strategy?',
    investigations: [
      { label: 'Comprehensive stroke workup', value: 'Cortical embolic MCA infarct; normal MRA, negative 30-day AF monitor, negative thrombophilia; RoPE score 9/10', abnormal: true },
      { label: 'Bubble TOE', value: 'Large PFO (>30 bubbles within 2 cycles) + prominent atrial septal aneurysm (16 mm)', abnormal: true },
    ],
    options: [
      'Start lifelong full-dose warfarin monotherapy and avoid percutaneous PFO closure',
      'Perform immediate percutaneous left atrial appendage occlusion (LAAO)',
      'Treat with low-dose aspirin monotherapy alone because PFO closure has never outperformed antiplatelet therapy in randomised trials',
      'Defer intervention until she suffers a second recurrent ischaemic stroke',
      'Recommend percutaneous transcatheter PFO closure (Class I / strong recommendation) PLUS post-procedural antiplatelet therapy after joint neurologist–cardiologist Heart-Brain Team evaluation, because age <=60 years + non-lacunar embolic cryptogenic stroke + high-risk PFO (large shunt + atrial septal aneurysm; PASCAL "Probable") confers substantial reduction in recurrent stroke',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Four landmark randomised trials (RESPECT extended follow-up, CLOSE, REDUCE, DEFENSE-PFO) and the PASCAL pooled meta-analysis established that percutaneous PFO closure significantly reduces recurrent ischaemic stroke (by ~60–75% relative risk reduction, NNT ~20–25 over 5 years!) compared with antiplatelet therapy alone in CAREFULLY SELECTED patients meeting ALL criteria: (1) Age 18–60 years (strictly <=60 years in core guidelines; selectively up to 65 only after exhaustive AF/vascular exclusion); (2) Confirmed non-lacunar, embolic-appearing cryptogenic ischaemic stroke (not small-vessel lacunar infarct or TIA alone); (3) Thorough exclusion of alternative stroke aetiologies (especially occult AF via prolonged ECG monitoring, carotid/aortic arch atherosclerosis, dissection, and antiphospholipid syndrome); and (4) High-risk PFO anatomy — LARGE right-to-left shunt (>=20–30 bubbles) and/or ATRIAL SEPTAL ANEURYSM (>10 mm excursion) combined with high RoPE score (>=7 -> PASCAL "Probable" causal relationship).',
    incorrectOptionExplanations: {
      '0': 'In young patients (<=60) with high-risk PFO + atrial septal aneurysm and cryptogenic stroke, percutaneous PFO closure + antiplatelet therapy is superior to medical therapy alone without lifelong bleeding risk of warfarin (except when concurrent DVT/PE mandates OAC).',
      '1': 'LAAO is indicated for atrial fibrillation with contraindication to OAC, NOT cryptogenic PFO stroke in sinus rhythm.',
      '2': 'CLOSE, REDUCE, RESPECT, and DEFENSE-PFO conclusively demonstrated superiority of PFO closure over antiplatelet monotherapy in high-risk PFO cryptogenic stroke.',
      '3': 'Waiting for a disabling second stroke violates secondary prevention guidelines.',
    },
    pathophysiology:
      'An atrial septal aneurysm channels inferior vena cava venous flow directly across a large PFO tunnel into the left atrium during transient RA pressure spikes, enabling paradoxical venous thromboembolism to the cerebral cortex.',
    clinicalReasoning:
      'PFO closure 4-box checklist (Heart-Brain Team): (1) Age 18–60; (2) Embolic non-lacunar cryptogenic stroke; (3) AF & vascular/thrombophilia causes ruled out; (4) High-risk PFO (ASA and/or large shunt, high RoPE/PASCAL Probable) -> Percutaneous PFO closure + antiplatelet therapy (note small ~4–5% risk of transient post-procedure AF)!',
    clinicalManagementImplications:
      'Perform joint stroke-neurology and structural-cardiology review, proceed with percutaneous PFO occluder implantation, prescribe DAPT (aspirin + clopidogrel) for 1–6 months followed by single antiplatelet therapy for >=5 years, and counsel on brief post-procedure AF monitoring.',
    examinationPearl:
      'Cryptogenic non-lacunar embolic stroke in age <=60 + AF/carotid excluded + High-risk PFO (large shunt and/or atrial septal aneurysm; high RoPE/PASCAL) -> Percutaneous PFO closure + antiplatelet therapy.',
    commonExaminationTrap:
      'Recommending PFO closure for an isolated small-vessel lacunar stroke in a 72-year-old diabetic with uncontrolled hypertension, OR denying PFO closure to a 42-year-old with ASA + large shunt + RoPE 9.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['echo', 'angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0281',
    batchId: 'phase-7a-batch-06',
    title: 'Left atrial appendage occlusion (LAAO) indications in AF with OAC contraindication',
    category: 'Interventional cardiology',
    subcategory: 'Structural stroke prevention — percutaneous LAAO eligibility',
    learningObjective: 'Restrict percutaneous left atrial appendage occlusion strictly to AF patients with elevated thromboembolic risk and a true long-term contraindication to oral anticoagulation (e.g., cerebral amyloid angiopathy ICH), rather than as a convenience substitute for DOACs.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '76-year-old man with persistent atrial fibrillation (CHA2DS2-VA = 4) who recently survived a spontaneous lobar intracerebral haemorrhage caused by cerebral amyloid angiopathy.',
    medicalHistory: 'Persistent AF, hypertension, prior TIA, age 76; brain MRI shows multiple cortical microbleeds and cortical superficial siderosis diagnostic of probable cerebral amyloid angiopathy (neurology deems lifelong OAC permanently contraindicated).',
    clinicalExamination: 'BP 126/74 mmHg, HR 72 bpm irregularly irregular, good neurological recovery.',
    clinicalVignette:
      'A 76-year-old man with persistent atrial fibrillation (CHA2DS2-VA = 4) recovers well after a spontaneous lobar intracerebral haemorrhage. Brain MRI confirms extensive lobar cortical microbleeds and superficial siderosis diagnostic of probable cerebral amyloid angiopathy (CAA), and neurology confirms an absolute long-term contraindication to oral anticoagulation due to extreme recurrent ICH risk. Under the 2024 ESC AF and 2023 ACC/AHA AF Guidelines, what is the most appropriate stroke-prevention alternative?',
    investigations: [
      { label: 'Brain MRI (SWI/GRE)', value: 'Lobar ICH + extensive cortical microbleeds & superficial siderosis (probable cerebral amyloid angiopathy)', abnormal: true },
      { label: 'Stroke risk', value: 'Persistent AF, CHA2DS2-VA = 4; absolute long-term contraindication to OAC', abnormal: true },
    ],
    options: [
      'Consider percutaneous left atrial appendage occlusion (LAAO — Class IIb ESC 2024 / Class IIa ACC/AHA 2023) to mechanically seal the primary source (>90%) of AF thromboemboli in a patient with elevated stroke risk and a true long-term contraindication to oral anticoagulation',
      'Prescribe low-dose aspirin 75 mg daily as equivalent stroke protection to apixaban',
      'Restart full-dose rivaroxaban 20 mg daily immediately because CHA2DS2-VA 4 always overrides cerebral amyloid angiopathy',
      'Perform pulmonary vein isolation ablation so he will have zero future stroke risk without OAC or LAAO',
      'Insert an inferior vena cava filter to trap left atrial emboli',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Over 90% of cardiogenic thrombi in non-valvular atrial fibrillation originate in the left atrial appendage (LAA). While DOACs remain the unequivocal Class I gold standard for stroke prevention in eligible AF patients, patients with a TRUE LONG-TERM CONTRAINDICATION to oral anticoagulation — classically spontaneous lobar intracerebral haemorrhage due to CEREBRAL AMYLOID ANGIOPATHY (CAA, where restarting OAC carries a devastating recurrent ICH risk) or untreatable recurrent major GI bleeding (e.g., diffuse angiodysplasia/Heyde syndrome) — are the exact guideline-indicated population for percutaneous LEFT ATRIAL APPENDAGE OCCLUSION (LAAO: Watchman FLX / Amulet; Class IIa in 2023 ACC/AHA AF Guidelines, Class IIb in 2024 ESC AF Guidelines). Remember: aspirin is Class III (NOT recommended — ineffective and still bleeds!), and post-LAAO still requires short-term antithrombotic cover (often DAPT or abbreviated OAC depending on bleeding risk) during device endothelialisation (45–90 days) followed by imaging confirmation of absence of device-related thrombus/peri-device leak.',
    incorrectOptionExplanations: {
      '1': 'Aspirin monotherapy is Class III (NOT recommended) for stroke prevention in AF — minimal stroke reduction with non-trivial intracranial bleeding risk.',
      '2': 'Lobar ICH with cortical microbleeds and superficial siderosis (CAA) carries an extremely high fatal recurrent ICH rate on full-dose OAC.',
      '3': 'AF ablation does NOT eliminate stroke risk and is NOT a substitute for OAC or LAAO in a CHA2DS2-VA 4 patient.',
      '4': 'IVC filters trap lower-limb venous clots heading to the lungs, NOT left atrial clots heading to the brain.',
    },
    pathophysiology:
      'Endocardial occlusion devices mechanically exclude the trabeculated, low-flow left atrial appendage from systemic circulation, preventing stasis-induced fibrin thrombus formation and cerebral embolisation.',
    clinicalReasoning:
      'Know the LAAO rule: NEVER offer percutaneous LAAO merely because an OAC-eligible patient prefers not to take a daily DOAC pill! Reserve LAAO specifically for elevated CHA2DS2-VA + TRUE long-term contraindication to OAC (such as CAA lobar ICH or untreatable major recurrent bleeding).',
    clinicalManagementImplications:
      'Perform pre-procedural cardiac CT or TOE to exclude existing LAA thrombus and size the appendage ostium, implant an LAAO device (using bleeding-adapted DAPT/SAPT endothelialisation regimen given CAA), and verify seal at 45–90 days.',
    examinationPearl:
      'AF + high CHA2DS2-VA + true long-term contraindication to OAC (e.g., cerebral amyloid angiopathy lobar ICH) -> Percutaneous LAAO (Class IIa ACC/AHA / IIb ESC); aspirin is Class III!',
    commonExaminationTrap:
      'Prescribing aspirin monotherapy as a "safe compromise" in AF, or restarting full-dose DOAC in probable cerebral amyloid angiopathy with superficial siderosis.',
    guidelineIds: [
      { id: 'acc-aha-2023-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
      { id: 'esc-2024-af', recommendationClass: 'Class IIb', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['angiography', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0282',
    batchId: 'phase-7a-batch-06',
    title: 'Primary clinical indication for chronic total occlusion (CTO) PCI (DECISION-CTO / EURO-CTO)',
    category: 'Interventional cardiology',
    subcategory: 'Complex coronary intervention — CTO PCI evidence and indications',
    learningObjective: 'Identify refractory limiting angina despite maximally tolerated optimal medical therapy as the sole primary Class IIa/IIb evidence-based indication for CTO PCI, rather than routine prognostic PCI in asymptomatic patients.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old man with an incidental chronic total occlusion (CTO) of the mid-RCA bridged by well-developed Rentrop Grade 3 collaterals from the LAD, completely pain-free on medical therapy.',
    medicalHistory: 'Hypertension, hyperlipidaemia; normal LVEF 60%, zero exertional angina (CCS class 0) on atorvastatin, aspirin, and amlodipine; exercises 5 km daily without symptoms.',
    clinicalExamination: 'BP 124/74 mmHg, HR 64 bpm, normal examination.',
    clinicalVignette:
      'A 64-year-old man who runs 5 km daily completely free of angina or dyspnoea (CCS class 0, normal LVEF 60%) has an incidentally discovered mid-RCA chronic total occlusion (CTO) with well-developed Rentrop Grade 3 epicardial collaterals from the LAD and a small 6% inferior reversible perfusion defect on stress imaging. No left main or proximal LAD stenosis is present. Based on the EURO-CTO, DECISION-CTO, and ISCHEMIA trials and 2024 ESC CCS / 2021 ACC/AHA/SCAI Revascularisation Guidelines, what is the most appropriate management?',
    investigations: [
      { label: 'Coronary angiography', value: 'Isolated mid-RCA CTO (J-CTO score 3) with Rentrop 3 collaterals; normal LM/LAD/LCx; LVEF 60%', abnormal: true },
      { label: 'Clinical status', value: 'Completely asymptomatic (runs 5 km daily, CCS class 0), small 6% ischaemic territory', abnormal: false },
    ],
    options: [
      'Proceed urgently to retrograde CTO PCI to reduce his 5-year all-cause mortality by 35%',
      'Manage conservatively with optimal guideline-directed preventive medical therapy WITHOUT CTO PCI — randomised trials (DECISION-CTO, EURO-CTO) show NO survival or MI benefit from routine CTO PCI, so CTO PCI is indicated primarily for relief of REFRACTORY ANGINA despite optimal medical therapy (Class IIa/IIb)',
      'Refer immediately for single-vessel CABG to bypass the asymptomatic mid-RCA CTO',
      'Administer 48 hours of intravenous urokinase to recanalise the chronic total occlusion',
      'Discontinue aspirin and statin therapy because Rentrop 3 collaterals protect against all future coronary events',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Chronic total occlusion (CTO) PCI carries higher procedural complexity, radiation/contrast exposure, and complication rates (coronary perforation, donor-vessel dissection/thrombosis, tamponade ~2–3%) than routine PCI. Landmark randomised trials — EURO-CTO (which proved significant improvement in Seattle Angina Questionnaire symptom frequency and quality of life!) and DECISION-CTO (which showed NO reduction in death, MI, or stroke over 4 years) — together with ISCHEMIA established a crystal-clear evidence-based rule: CTO PCI does NOT reduce all-cause mortality or myocardial infarction in stable asymptomatic patients! Therefore, both the 2024 ESC CCS Guidelines and 2021 ACC/AHA/SCAI Revascularisation Guidelines reserve CTO PCI (Class IIa/IIb) primarily for patients with REFRACTORY LIMITING ANGINA despite maximally tolerated optimal medical therapy (when performed by experienced CTO operators using the hybrid antegrade/retrograde algorithm and dual-catheter angiography). An asymptomatic patient with normal LVEF 60% and only 6% ischaemia should be managed with optimal medical therapy alone!',
    incorrectOptionExplanations: {
      '0': 'No randomised trial has ever shown a mortality benefit from routine CTO PCI in asymptomatic stable CAD with preserved LVEF.',
      '2': 'Isolated asymptomatic mid-RCA CTO with normal LVEF and 6% ischaemia is NOT an indication for CABG.',
      '3': 'Chronic total occlusions (>3 months) are composed of dense organised fibrocalcific collagen caps and NEVER respond to systemic thrombolysis.',
      '4': 'Aggressive lifelong secondary prevention (high-intensity statin, aspirin, BP/lifestyle control) remains Class I essential to protect the donor LAD and entire coronary tree.',
    },
    pathophysiology:
      'Well-developed Rentrop Grade 3 collateral vessels from the unobstructed LAD maintain resting viability and often adequate submaximal perfusion; opening an asymptomatic occluded RCA exposes the donor LAD to procedural risk without prognostic gain.',
    clinicalReasoning:
      'CTO PCI indication test: Refractory angina on optimal medical therapy -> YES, refer to expert CTO operator (EURO-CTO QoL benefit); Completely asymptomatic + normal LVEF + small ischaemic burden -> NO, OMT alone!',
    clinicalManagementImplications:
      'Reassure the patient, maintain high-intensity statin (LDL-C <1.4 mmol/L), aspirin, and risk-factor control, and reserve CTO PCI strictly if refractory limiting angina develops.',
    examinationPearl:
      'CTO PCI improves refractory angina/QoL (EURO-CTO) but does NOT improve survival (DECISION-CTO) -> NEVER perform routine CTO PCI in an asymptomatic patient with normal LVEF!',
    commonExaminationTrap:
      'Recommending high-risk retrograde CTO PCI for an asymptomatic patient solely to "open the occluded artery" (oculostenotic reflex).',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-ischemia'],
    relatedModuleLinks: ['angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0283',
    batchId: 'phase-7a-batch-06',
    title: 'Severe hypertriglyceridaemia (>10 mmol/L) management for acute pancreatitis prevention',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Hypertriglyceridaemia — chylomicronaemia and pancreatitis prevention',
    learningObjective: 'Distinguish severe hypertriglyceridaemia (>10 mmol/L / >885 mg/dL, immediate pancreatitis hazard requiring strict fat restriction + fibrate/omega-3 + secondary-cause correction) from mild-moderate hypertriglyceridaemia (ASCVD risk lowering).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '46-year-old man with poorly controlled type 2 diabetes mellitus and heavy alcohol intake presenting for routine clinic follow-up with milky lipaemic plasma and fasting triglycerides of 16.4 mmol/L (1,450 mg/dL).',
    medicalHistory: 'Type 2 diabetes (HbA1c 10.6%), consumes 35 units of alcohol/week, BMI 33 kg/m2; asymptomatic without abdominal pain today.',
    clinicalExamination: 'BP 134/82 mmHg, HR 76 bpm, eruptive yellowish-red xanthomas over the extensor buttocks and elbows, abdomen soft and non-tender.',
    clinicalVignette:
      'A 46-year-old man with poorly controlled type 2 diabetes (HbA1c 10.6%) and heavy alcohol consumption presents with painless eruptive xanthomas on his elbows and buttocks and visibly lipaemic serum. Fasting lipid panel shows triglycerides 16.4 mmol/L (1,450 mg/dL), total cholesterol 9.8 mmol/L, HDL-C 0.6 mmol/L, and uncalculable LDL-C. Serum lipase is normal and his abdomen is soft and non-tender. What is the most urgent clinical hazard and first-line management priority?',
    investigations: [
      { label: 'Fasting Lipids', value: 'Triglycerides 16.4 mmol/L (1,450 mg/dL — extreme >10 mmol/L chylomicronaemia range), HDL-C 0.6 mmol/L', abnormal: true },
      { label: 'Glycaemia & Pancreas', value: 'HbA1c 10.6%, serum lipase normal, abdomen non-tender', abnormal: true },
    ],
    options: [
      'Start bile acid sequestrant (colestyramine) monotherapy immediately',
      'Prescribe low-dose ezetimibe monotherapy because LDL-C lowering is the sole urgent priority',
      'Recognise high immediate risk of ACUTE PANCREATITIS (triglycerides >10 mmol/L / >885 mg/dL); immediately enforce complete alcohol abstinence, strict very-low-fat (<10–15% calories) and low-refined-carbohydrate diet, aggressive glycaemic optimisation (insulin/diabetes control), AND initiate triglyceride-lowering pharmacotherapy (fenofibrate and/or high-dose omega-3 fatty acids — avoiding gemfibrozil if combined with a statin)',
      'Perform immediate emergency coronary angiography because triglycerides >15 mmol/L cause acute plaque rupture within 24 hours',
      'Initiate a high-fat ketogenic diet to reduce hepatic VLDL production',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'When fasting triglycerides exceed 10 mmol/L (~885–1,000 mg/dL), lipoprotein lipase (LPL) clearance saturates and massive chylomicrons accumulate (producing lipaemic plasma, eruptive xanthomas, and lipaemia retinalis), creating an urgent, life-threatening risk of ACUTE HYPERTRIGLYCERIDAEMIC PANCREATITIS! First-line immediate management targets rapid triglyceride reduction below 5.6 mmol/L (500 mg/dL) via: (1) Complete cessation of alcohol and offending drugs (oral oestrogens, steroids, thiazides, non-selective beta-blockers); (2) Strict very-low-fat diet (<10–15% dietary fat) + elimination of simple sugars; (3) Aggressive glycaemic control (insulin directly activates lipoprotein lipase!); and (4) Fenofibrate (preferred over gemfibrozil because gemfibrozil inhibits statin glucuronidation and causes severe rhabdomyolysis!) plus prescription high-dose omega-3 fatty acids (2–4 g/day). (Note: If acute pancreatitis IS already present, keep NPO + IV insulin infusion ± plasmapheresis).',
    incorrectOptionExplanations: {
      '0': 'Bile acid sequestrants (cholestyramine/colesevelam) PARADOXICALLY RAISE triglycerides and are strictly CONTRAINDICATED when TG >5.6 mmol/L!',
      '1': 'Ezetimibe lowers LDL-C by ~18% and has negligible effect on severe chylomicronaemia (>10 mmol/L).',
      '3': 'The immediate hazard of TG >10–15 mmol/L is acute necrotising pancreatitis, NOT emergency STEMI.',
      '4': 'A high-fat ketogenic diet floods the circulation with dietary chylomicrons and rapidly precipitates severe acute pancreatitis!',
    },
    pathophysiology:
      'Saturated lipoprotein lipase allows massive chylomicrons to plug pancreatic capillaries; pancreatic lipase hydrolyses trapped triglycerides into toxic free fatty acids, triggering acute pancreatic acinar necrosis and inflammation.',
    clinicalReasoning:
      'Divide hypertriglyceridaemia into two distinct clinical worlds: (1) Mild-to-moderate (1.7–5.6 mmol/L) = ASCVD risk -> Statin first + icosapent ethyl (REDUCE-IT) if high risk; (2) Severe (>5.6, especially >10 mmol/L) = ACUTE PANCREATITIS risk -> Stop alcohol + VERY-low-fat diet + control diabetes (insulin activates LPL) + fenofibrate/omega-3; NEVER give bile acid sequestrants or high-fat diets!',
    clinicalManagementImplications:
      'Counsel immediate alcohol cessation and very-low-fat diet, intensify diabetes therapy promptly, start fenofibrate (checking eGFR) + omega-3 fatty acids, and add a statin for ASCVD protection once triglycerides fall and renal/hepatic profile is stable.',
    examinationPearl:
      'Triglycerides >10 mmol/L (>885 mg/dL) + eruptive xanthomas = urgent ACUTE PANCREATITIS risk -> strict very-low-fat diet + zero alcohol + tight diabetes control + fenofibrate/omega-3; NEVER prescribe bile acid sequestrants (they RAISE triglycerides!).',
    commonExaminationTrap:
      'Prescribing a bile acid sequestrant or ketogenic diet in severe hypertriglyceridaemia, or combining gemfibrozil with a statin (rhabdomyolysis risk).',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0284',
    batchId: 'phase-7a-batch-06',
    title: 'Class I SGLT2i and GLP-1 RA prescription in T2DM with ASCVD independent of HbA1c',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Cardiometabolic prevention — 2023 ESC Diabetes and CVD Guidelines',
    learningObjective: 'Initiate both an SGLT2 inhibitor and a GLP-1 receptor agonist with proven CV benefit as Class I therapy in patients with Type 2 Diabetes and established ASCVD completely independent of baseline HbA1c or metformin use.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '62-year-old man with type 2 diabetes mellitus and prior NSTEMI (DES to LAD 1 year ago) whose HbA1c is already well controlled at 6.3% (45 mmol/mol) on metformin monotherapy.',
    medicalHistory: 'T2DM for 6 years, prior NSTEMI, preserved LVEF 58%, BMI 29 kg/m2, eGFR 74 mL/min/1.73 m2.',
    clinicalExamination: 'BP 126/74 mmHg, HR 64 bpm, euvolaemic.',
    clinicalVignette:
      'A 62-year-old man with type 2 diabetes mellitus and established coronary artery disease (prior NSTEMI 1 year ago, LVEF 58%, eGFR 74 mL/min/1.73 m2) attends cardiology clinic. His glycaemic control is already at target with HbA1c 6.3% (45 mmol/mol) on metformin 1,000 mg twice daily alone (plus aspirin, atorvastatin, and ramipril). According to the 2023 ESC Guidelines for the Management of Cardiovascular Disease in Patients with Diabetes, what is the Class I recommendation regarding glucose-lowering cardioprotective agents?',
    investigations: [
      { label: 'Glycaemic control', value: 'HbA1c 6.3% (45 mmol/mol) on metformin monotherapy', abnormal: false },
      { label: 'Cardiovascular profile', value: 'Established ASCVD (prior NSTEMI), LVEF 58%, eGFR 74 mL/min/1.73 m2', abnormal: true },
    ],
    options: [
      'Make no changes to his diabetes medications because HbA1c is already <6.5% on metformin',
      'Add a sulfonylurea (gliclazide) to drive HbA1c below 5.5% and prevent recurrent myocardial infarction',
      'Add saxagliptin (DPP-4 inhibitor) because DPP-4 inhibitors reduce cardiovascular mortality and heart failure hospitalisations',
      'Initiate a GLP-1 receptor agonist with proven CV benefit (e.g., semaglutide/liraglutide/dulaglutide) AND/OR an SGLT2 inhibitor with proven CV benefit (e.g., empagliflozin/dapagliflozin/canagliflozin) — BOTH carry Class I (Level A) recommendations in T2DM + ASCVD completely INDEPENDENT of baseline HbA1c or background metformin to reduce major adverse cardiovascular events',
      'Switch metformin to basal insulin glargine monotherapy to achieve superior plaque stabilisation',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'A cornerstone paradigm shift in the 2023 ESC Guidelines on Cardiovascular Disease in Diabetes is decoupling cardioprotective drug initiation from glycaemic control! In patients with Type 2 Diabetes Mellitus AND established ASCVD, BOTH (1) GLP-1 receptor agonists with proven CV benefit (liraglutide, semaglutide, dulaglutide — Class I, Level A) AND (2) SGLT2 inhibitors with proven CV benefit (empagliflozin, canagliflozin, dapagliflozin — Class I, Level A) are recommended INDEPENDENT OF BASELINE OR TARGET HbA1c and INDEPENDENT OF BACKGROUND METFORMIN to directly reduce MACE, CV death, heart failure, and CKD progression! Because neither SGLT2i nor GLP-1 RA causes intrinsic hypoglycaemia when combined with metformin, adding them at HbA1c 6.3% is completely safe and powerfully cardioprotective.',
    incorrectOptionExplanations: {
      '0': 'Waiting for HbA1c to rise above 7.0% before starting SGLT2i/GLP-1 RA directly violates the 2023 ESC Class I (HbA1c-independent) cardioprotection mandate.',
      '1': 'Sulfonylureas cause hypoglycaemia and weight gain and lack proven CV mortality reduction; targeting ultra-low HbA1c <6% with insulin/sulfonylureas increased mortality in ACCORD.',
      '2': 'DPP-4 inhibitors are CV-neutral at best, and SAXAGLIPTIN specifically INCREASED heart failure hospitalisations by 27% (SAVOR-TIMI 53 — Class III in HF!).',
      '4': 'Insulin does not provide superior MACE reduction compared with GLP-1 RA/SGLT2i and carries hypoglycaemia and weight-gain risks.',
    },
    pathophysiology:
      'SGLT2 inhibitors reduce MACE/HF/CKD via natriuresis, tubuloglomerular renoprotection, improved myocardial ketone energetics, and reduced cardiac preload/afterload; GLP-1 RAs attenuate vascular atherosclerosis, endothelial inflammation, plaque instability, BP, and adiposity — largely independent of glucose lowering.',
    clinicalReasoning:
      '2023 ESC T2DM + CVD cardiorenal rule: T2DM + ASCVD -> GLP-1 RA (Class I) AND SGLT2i (Class I) REGARDLESS of HbA1c! T2DM + HF -> SGLT2i (Class I, avoid saxagliptin & pioglitazone Class III!). T2DM + CKD -> SGLT2i + Finerenone (Class I)!',
    clinicalManagementImplications:
      'Add an SGLT2 inhibitor (empagliflozin/dapagliflozin) and/or a GLP-1 receptor agonist (semaglutide/liraglutide) immediately alongside metformin, without waiting for HbA1c deterioration.',
    examinationPearl:
      '2023 ESC Diabetes & CVD Guidelines: In T2DM + established ASCVD, start BOTH an SGLT2i and a GLP-1 RA with proven CV benefit (Class I, Level A) COMPLETELY INDEPENDENT of baseline HbA1c (even if HbA1c is 6.3%!). Avoid saxagliptin and pioglitazone in HF (Class III).',
    commonExaminationTrap:
      'Withholding SGLT2i and GLP-1 RA because the patient’s HbA1c is already well controlled at 6.3%.',
    guidelineIds: [
      { id: 'esc-2023-diabetes-cvd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-select'],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0285',
    batchId: 'phase-7a-batch-06',
    title: 'Mandatory preoperative alpha-blockade before beta-blockade in phaeochromocytoma',
    category: 'Hypertension',
    subcategory: 'Secondary endocrine hypertension — phaeochromocytoma pharmacological sequence',
    learningObjective: 'Sequence preoperative phaeochromocytoma therapy strictly with alpha-adrenergic blockade first (for 7–14 days) plus salt/fluid expansion BEFORE initiating beta-blockade to prevent catastrophic unopposed alpha-mediated hypertensive crisis.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '44-year-old woman with paroxysmal headaches, profuse sweating, palpitations, labile severe hypertension (up to 220/125 mmHg), and a 4.2 cm right adrenal mass.',
    medicalHistory: 'Plasma free normetanephrine 9x upper limit of normal; adrenal MRI confirms a 4.2 cm T2-bright right adrenal phaeochromocytoma scheduled for laparoscopic adrenalectomy in 3 weeks.',
    clinicalExamination: 'BP 178/104 mmHg, HR 112 bpm, pale and tremulous.',
    clinicalVignette:
      'A 44-year-old woman with biochemically confirmed phaeochromocytoma (plasma free normetanephrine 9x ULN, 4.2 cm right adrenal mass) is scheduled for laparoscopic adrenalectomy in 3 weeks. Today her resting blood pressure is 178/104 mmHg and heart rate is 112 bpm. What is the MANDATORY pharmacological sequence for preoperative preparation?',
    investigations: [
      { label: 'Biochemistry', value: 'Plasma free normetanephrine 9x ULN, metanephrine 4x ULN', abnormal: true },
      { label: 'Adrenal MRI', value: '4.2 cm hypervascular T2-bright right adrenal phaeochromocytoma', abnormal: true },
    ],
    options: [
      'Start high-dose oral propranolol 80 mg three times daily FIRST to control her tachycardia of 112 bpm before adding any other medication',
      'Proceed directly to emergency adrenalectomy tomorrow without preoperative pharmacological blockade',
      'Start intravenous labetalol monotherapy immediately because its alpha-to-beta ratio is 10:1',
      'Start oral furosemide and strict fluid restriction to shrink intravascular volume before surgery',
      'Initiate ALPHA-adrenergic receptor blockade FIRST (phenoxybenzamine or selective alpha-1 blocker doxazosin/prazosin) for 7–14 days alongside liberal sodium/fluid intake to restore contracted plasma volume, and ONLY AFTER adequate alpha-blockade is established add a beta-blocker if reflex tachycardia persists',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In phaeochromocytoma, massive circulating catecholamines stimulate BOTH alpha-1 vascular receptors (vasoconstriction) and beta-2 vascular receptors (counter-regulatory vasodilation) while driving chronic pressure natriuresis and severe intravascular volume depletion. Giving a BETA-BLOCKER FIRST (before alpha-blockade) blocks beta-2-mediated vasodilation and leaves massive UNOPPOSED ALPHA-1 VASOCONSTRICTION — precipitating catastrophic paradoxical hypertensive crisis, flash pulmonary oedema, and cardiogenic shock! Therefore, preoperative preparation MUST follow the strict 3-step sequence for 7–14 days pre-op: (1) ALPHA-BLOCKADE FIRST (non-selective irreversible phenoxybenzamine OR selective alpha-1 doxazosin/terazosin); (2) HIGH-SODIUM DIET + LIBERAL FLUIDS (started after alpha-blockade to re-expand chronically contracted intravascular volume and prevent catastrophic postoperative hypotension when the tumour is resected!); and (3) BETA-BLOCKER ONLY AFTER established alpha-blockade to control persistent tachycardia (>80–90 bpm). (Even labetalol has a ~1:7 alpha:beta potency ratio — predominantly beta-blocking — and can paradoxically worsen hypertension if used alone upfront!).',
    incorrectOptionExplanations: {
      '0': 'Starting propranolol BEFORE alpha-blockade blocks beta-2 vasodilation and causes lethal unopposed alpha-1 hypertensive crisis and pulmonary oedema.',
      '1': 'Unblocked surgical tumour manipulation releases massive catecholamine surges carrying extreme intraoperative mortality from hypertensive stroke/VF.',
      '2': 'Labetalol is predominantly a beta-blocker (beta:alpha ratio ~7:1 IV, ~3:1 oral) and is NOT an adequate upfront pure alpha-blocker for phaeochromocytoma.',
      '3': 'Phaeochromocytoma patients are already severely volume-contracted; diuretics worsen catastrophic post-resection vasoplegic shock.',
    },
    pathophysiology:
      'Beta-2 adrenoceptor blockade removes peripheral vasodilatory buffering against extreme tumoural epinephrine/norepinephrine release, resulting in unopposed alpha-1 arteriolar constriction and abrupt afterload surge.',
    clinicalReasoning:
      'Phaeochromocytoma pre-op 1-2-3 rule: (1) ALPHA-blocker FIRST (phenoxybenzamine or doxazosin x 7–14 days); (2) SALT & FLUIDS to re-expand volume; (3) BETA-blocker LAST (only after alpha-blockade is established!).',
    clinicalManagementImplications:
      'Start doxazosin or phenoxybenzamine titrated to seated BP <130/80 without severe orthostatic syncope, encourage high-salt/fluid intake, add metoprolol/atenolol only after 4–7 days of alpha-blockade if HR >80–90, and use IV phentolamine/nicardipine intraoperatively.',
    examinationPearl:
      'Phaeochromocytoma pre-op rule: ALWAYS start ALPHA-blockade FIRST (phenoxybenzamine/doxazosin) + salt/fluids -> add BETA-blocker ONLY AFTER established alpha-blockade (beta-first causes unopposed alpha-1 crisis!).',
    commonExaminationTrap:
      'Giving propranolol or labetalol first to control tachycardia (112 bpm) before establishing alpha-blockade.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0286',
    batchId: 'phase-7a-batch-06',
    title: 'Atherosclerotic renal artery stenosis versus fibromuscular dysplasia revascularisation (CORAL)',
    category: 'Hypertension',
    subcategory: 'Renovascular hypertension — atherosclerotic RAS vs FMD intervention',
    learningObjective: 'Differentiate stable unilateral atherosclerotic renal artery stenosis (optimal medical therapy first-line per CORAL/ASTRAL) from high-risk exceptions (recurrent flash pulmonary oedema — Pickering syndrome, rapid renal decline) and fibromuscular dysplasia (curative balloon angioplasty).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '71-year-old man with established peripheral artery disease and stable unilateral 75% ostial atherosclerotic left renal artery stenosis whose BP is controlled at 128/76 mmHg on three oral drugs.',
    medicalHistory: 'Atherosclerotic PAD, dyslipidaemia, well-controlled BP (128/76 mmHg on ramipril, amlodipine, indapamide), stable eGFR 62 mL/min/1.73 m2 over the past 2 years, zero episodes of flash pulmonary oedema.',
    clinicalExamination: 'BP 128/76 mmHg, HR 68 bpm, soft left flank bruit, euvolaemic.',
    clinicalVignette:
      'A 71-year-old man with peripheral artery disease undergoes renal CT angiography showing a unilateral 75% ostial atherosclerotic left renal artery stenosis and a completely normal right renal artery. His blood pressure is well controlled at 128/76 mmHg on ramipril, amlodipine, and indapamide; his eGFR has remained completely stable at 62 mL/min/1.73 m2 over 2 years; and he has NEVER had flash pulmonary oedema or acute heart failure. Based on the CORAL and ASTRAL randomised trials and 2024 ESC PAAD/Hypertension Guidelines, what is the most appropriate management?',
    investigations: [
      { label: 'Renal CT angiography', value: 'Unilateral 75% ostial atherosclerotic left renal artery stenosis; normal right renal artery', abnormal: true },
      { label: 'BP & Renal trend', value: 'Controlled BP 128/76 mmHg on 3 drugs; completely stable eGFR 62 over 2 years', abnormal: false },
    ],
    options: [
      'Continue optimal medical therapy (RAS blocker, CCB, thiazide-like diuretic, high-intensity statin, antiplatelet, smoking cessation) WITHOUT routine renal artery stenting (Class III against routine stenting in stable atherosclerotic RAS — CORAL & ASTRAL trials showed zero CV/renal/BP benefit over medical therapy)',
      'Perform urgent percutaneous balloon angioplasty and stenting of the left renal artery to prevent stroke and dialysis',
      'Discontinue ramipril immediately because ACE inhibitors are strictly contraindicated in unilateral renal artery stenosis',
      'Refer immediately for open surgical aortorenal bypass grafting',
      'Treat with balloon angioplasty without stenting, just like young-onset fibromuscular dysplasia',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Two landmark randomised trials — CORAL (NEJM 2014) and ASTRAL (NEJM 2009) — decisively proved that ROUTINE percutaneous renal artery stenting in stable atherosclerotic renal artery stenosis (ARAS) confers ZERO reduction in cardiovascular death, MI, stroke, or end-stage kidney disease compared with intensive optimal medical therapy, while exposing patients to contrast nephropathy, cholesterol embolisation, and arterial injury! Consequently, the 2024 ESC PAAD & Hypertension Guidelines give routine renal revascularisation in stable ARAS a CLASS III (NOT recommended) rating. Reserve ARAS stenting strictly for HIGH-RISK CLINICAL EXCEPTIONS (Class IIa/IIb): (1) Recurrent unexplained FLASH PULMONARY OEDEMA ("Pickering syndrome") or refractory heart failure with bilateral/solitary-kidney severe RAS; (2) Rapidly progressive unexplained decline in kidney function; or (3) True drug-refractory malignant hypertension. Crucially, ACE inhibitors/ARBs ARE SAFE and Class I beneficial in UNILATERAL RAS (monitor creatinine; only contraindicated in severe BILATERAL RAS or solitary functioning kidney if eGFR drops >30%)! Contrast this with FIBROMUSCULAR DYSPLASIA (FMD — "string-of-beads" in young/middle-aged women), where percutaneous BALLOON ANGIOPLASTY WITHOUT STENTING is first-line and frequently CURATIVE!',
    incorrectOptionExplanations: {
      '1': 'CORAL and ASTRAL showed no clinical benefit from routine stenting in stable unilateral ARAS with controlled BP and stable eGFR.',
      '2': 'ACE inhibitors/ARBs are safe, effective, and recommended in UNILATERAL renal artery stenosis (the healthy contralateral kidney maintains filtration).',
      '3': 'Open surgical bypass is rarely used and never indicated for stable well-controlled unilateral ARAS.',
      '4': 'Balloon angioplasty without stenting is first-line for fibromuscular dysplasia (FMD), NOT stable ostial atherosclerotic RAS.',
    },
    pathophysiology:
      'In unilateral ARAS, systemic atherosclerosis rather than focal haemodynamic ischaemia drives cardiovascular risk; medical RAAS blockade, statins, and BP control lower systemic events without risking atheroembolic renal injury from catheter instrumentation.',
    clinicalReasoning:
      'Contrast the two RAS phenotypes: (1) Young/middle-aged woman + "string-of-beads" FMD -> Percutaneous BALLOON ANGIOPLASTY (no stent, often curative); (2) Older vasculopath + ostial Atherosclerotic RAS -> OPTIMAL MEDICAL THERAPY (CORAL/ASTRAL — Class III routine stenting!), reserving stenting ONLY for recurrent flash pulmonary oedema (Pickering), rapid renal decline, or refractory severe HTN.',
    clinicalManagementImplications:
      'Continue ramipril, amlodipine, indapamide, high-intensity statin, and antiplatelet therapy; monitor eGFR and BP periodically without invasive renal stenting.',
    examinationPearl:
      'Stable unilateral atherosclerotic RAS -> Medical therapy ONLY (CORAL/ASTRAL: routine stenting is Class III; ACEi/ARB is SAFE in unilateral RAS!). Stent ARAS ONLY for recurrent flash pulmonary oedema (Pickering), rapid CKD decline, or refractory HTN. (Contrast FMD -> balloon angioplasty without stent!).',
    commonExaminationTrap:
      'Stenting a stable well-controlled unilateral atherosclerotic RAS or stopping ramipril in unilateral RAS.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-htn', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines', 'angiography'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0287',
    batchId: 'phase-7a-batch-06',
    title: 'Portopulmonary hypertension screening and liver transplantation haemodynamic cut-offs',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1 PAH special populations — portopulmonary hypertension (PoPH)',
    learningObjective: 'Screen all liver transplant candidates with echocardiography for portopulmonary hypertension, confirm pre-capillary PAH via RHC, and apply the mPAP >=45–50 mmHg contraindication threshold requiring targeted PAH therapy prior to liver transplantation.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '56-year-old man with Child-Pugh B cirrhosis and portal hypertension undergoing mandatory preoperative assessment for orthotopic liver transplantation.',
    medicalHistory: 'Alcohol-related cirrhosis (abstinent 2 years), oesophageal varices, MELD score 22, mild exertional dyspnoea.',
    clinicalExamination: 'BP 112/68 mmHg, HR 82 bpm, spider naevi, loud P2, mild ascites.',
    clinicalVignette:
      'A 56-year-old man with cirrhosis and portal hypertension being evaluated for orthotopic liver transplantation has an elevated screening TR peak velocity of 3.7 m/s on transthoracic echocardiography. Subsequent right heart catheterisation confirms pre-capillary portopulmonary hypertension (PoPH): mPAP 48 mmHg, PAWP 11 mmHg, cardiac output 6.2 L/min, and PVR 6.0 Wood units. Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines and ILTS liver transplant criteria, what is the most appropriate management prior to liver transplantation?',
    investigations: [
      { label: 'Screening TTE', value: 'TRVmax 3.7 m/s, mild RV dilation, normal LV function', abnormal: true },
      { label: 'Right heart catheterisation', value: 'mPAP 48 mmHg, PAWP 11 mmHg, CO 6.2 L/min, PVR 6.0 WU (severe PoPH)', abnormal: true },
    ],
    options: [
      'Proceed directly to emergency liver transplantation tomorrow because replacing the cirrhotic liver immediately cures pulmonary hypertension intraoperatively',
      'DEFER liver transplantation until targeted PAH therapy (e.g., PDE5 inhibitor, macitentan/ambrisentan [avoiding hepatotoxic bosentan], and/or prostacyclin) lowers mPAP below 35 mmHg (or <45 mmHg with PVR <3 WU) — because transplanting with uncontrolled mPAP >=45–50 mmHg carries >70–100% perioperative mortality from acute right heart failure at graft reperfusion',
      'Start high-dose non-selective beta-blockers (propranolol/carvedilol) to simultaneously treat varices and reverse portopulmonary hypertension',
      'Perform transjugular intrahepatic portosystemic shunt (TIPS) creation immediately to unload pulmonary arterial pressure',
      'Start oral bosentan 125 mg twice daily as first-line therapy because bosentan has zero hepatotoxicity in cirrhosis',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Portopulmonary hypertension (PoPH) is a form of Group 1 PAH complicating 2–6% of patients with portal hypertension (distinct from hepatopulmonary syndrome, which causes hypoxaemia from intrapulmonary vasodilations). Mandatory TTE screening is Class I in ALL liver transplant candidates, followed by RHC if TRVmax is elevated (note: cirrhosis creates high cardiac output, so RHC is essential to confirm true pre-capillary elevated PVR >2–3 WU rather than simple hyperdynamic flow!). Uncontrolled moderate-to-severe PoPH with mPAP >=45–50 mmHg (or >=35 mmHg with PVR >=3 WU) is a STRICT CONTRAINDICATION to direct liver transplantation because massive venous return and vasoactive mediator surge at liver graft reperfusion trigger fatal acute right ventricular failure (>70–100% perioperative mortality!). Under the 2022 ESC/ERS PH Guidelines, patients with PoPH should receive targeted PAH vasodilators (e.g., PDE5i, macitentan [PORTICO trial], or IV/SC prostacyclin — AVOIDING bosentan due to hepatotoxicity and AVOIDING beta-blockers which blunt RV reserve and worsen survival in PoPH!) to reduce mPAP <35 mmHg (or <45 mmHg with PVR <3 WU), enabling safe successful liver transplantation!',
    incorrectOptionExplanations: {
      '0': 'Direct liver transplantation with mPAP 48 mmHg and PVR 6.0 WU causes catastrophic intraoperative acute RV failure and nearly universal perioperative mortality.',
      '2': 'Non-selective beta-blockers (used for varices) are HARMFUL and contraindicated in PoPH because they depress RV contractility and chronotropic compensation (use endoscopic variceal ligation instead!).',
      '3': 'TIPS abruptly dumps splanchnic blood volume into the right atrium, acutely worsening RV failure and pulmonary hypertension — severe PoPH is a contraindication to TIPS!',
      '4': 'Bosentan carries high dose-dependent hepatotoxicity and is avoided in cirrhosis (macitentan in PORTICO proved safer and effective in PoPH).',
    },
    pathophysiology:
      'Portosystemic shunting bypasses hepatic clearance of vasoactive gut mediators (serotonin, endothelin-1, IL-6), driving plexogenic pulmonary arteriopathy; at liver reperfusion, sudden surge in venous return and potassium/acidosis overwhelms an afterload-strained RV.',
    clinicalReasoning:
      'PoPH Liver Transplant RHC targets: mPAP <35 mmHg -> Safe to transplant; mPAP 35–44 mmHg with PVR >=3 WU -> Treat with PAH therapy FIRST; mPAP >=45–50 mmHg -> ABSOLUTE CONTRAINDICATION until PAH therapy reduces mPAP <35 (or <45 with PVR <3 WU). Also: NO beta-blockers, NO TIPS, NO bosentan!',
    clinicalManagementImplications:
      'Hold liver transplant listing on temporary hold, switch variceal prophylaxis from beta-blockers to endoscopic banding, initiate targeted PAH therapy (e.g., macitentan + tadalafil or parenteral prostacyclin), and repeat RHC in 3–6 months to confirm haemodynamic eligibility.',
    examinationPearl:
      'Portopulmonary HTN (Group 1 PAH): Screen ALL liver transplant candidates by TTE -> confirm by RHC. Uncontrolled mPAP >=45–50 mmHg = CONTRAINDICATION to liver transplant -> treat FIRST with PAH therapy (macitentan/PDE5i/prostacyclin) to get mPAP <35 mmHg! Avoid beta-blockers, TIPS, and bosentan.',
    commonExaminationTrap:
      'Allowing liver transplantation to proceed with mPAP 48 mmHg, or prescribing propranolol/TIPS in severe portopulmonary hypertension.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0288',
    batchId: 'phase-7a-batch-06',
    title: 'Pulmonary veno-occlusive disease (PVOD) HRCT triad and fatal PAH vasodilator oedema',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1.6 PAH with overt venous/capillary involvement — PVOD/PCH',
    learningObjective: 'Diagnose pulmonary veno-occlusive disease from severely reduced DLCO, classic HRCT triad (centrilobular ground-glass opacities, interlobular septal thickening, mediastinal lymphadenopathy), and acute pulmonary oedema after PAH vasodilators -> urgent lung transplant referral.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '49-year-old man with severe pre-capillary pulmonary hypertension (prior alkylating chemotherapy exposure) who develops fulminant life-threatening pulmonary oedema 48 hours after starting oral ambrisentan and tadalafil.',
    medicalHistory: 'Prior cyclophosphamide chemotherapy for Hodgkin lymphoma 6 years ago; severe resting hypoxaemia (SpO2 84% on room air) and profoundly reduced DLCO (28% predicted) with normal spirometry.',
    clinicalExamination: 'BP 108/68 mmHg, HR 114 bpm, SpO2 82% on 10 L O2, diffuse bilateral pulmonary crackles.',
    clinicalVignette:
      'A 49-year-old man with prior cyclophosphamide exposure undergoes right heart catheterisation showing severe pre-capillary pulmonary hypertension (mPAP 52 mmHg, NORMAL PAWP 9 mmHg, PVR 10.5 WU). Pulmonary function tests reveal normal spirometry (FEV1/FVC normal) but a PROFOUNDLY LOW diffusing capacity (DLCO 28% predicted) and severe resting hypoxaemia. High-resolution chest CT demonstrates a classic triad of: (1) diffuse smooth interlobular septal thickening (Kerley B lines), (2) centrilobular ground-glass nodules, and (3) enlarged mediastinal lymph nodes. Within 48 hours of initiating standard oral PAH vasodilators (ambrisentan + tadalafil), he develops acute severe hypoxaemic pulmonary oedema despite normal LV function. What is the diagnosis and ONLY definitive curative therapy?',
    investigations: [
      { label: 'RHC & PFTs', value: 'mPAP 52 mmHg, normal PAWP 9 mmHg, PVR 10.5 WU; normal spirometry but profoundly reduced DLCO 28%', abnormal: true },
      { label: 'HRCT Chest', value: 'Smooth interlobular septal thickening + centrilobular ground-glass opacities + mediastinal lymphadenopathy', abnormal: true },
    ],
    options: [
      'Idiopathic Group 1 PAH; escalate urgently to high-dose intravenous epoprostenol to clear the pulmonary oedema',
      'Chronic thromboembolic pulmonary hypertension (CTEPH); refer for pulmonary endarterectomy',
      'Pulmonary veno-occlusive disease / pulmonary capillary haemangiomatosis (PVOD/PCH — Group 1.6); immediately discontinue/avoid aggressive PAH vasodilators (which dilate precapillary arterioles against fixed fibrotic post-capillary venules, flooding alveoli with lethal hydrostatic pulmonary oedema), support with oxygen/diuretics, and refer IMMEDIATELY for LUNG TRANSPLANTATION (Class I — the only definitive therapy)',
      'Left ventricular HFpEF (Group 2 PH); add sacubitril/valsartan',
      'Idiopathic pulmonary fibrosis (Group 3 PH); start pirfenidone',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Pulmonary veno-occlusive disease (PVOD) and pulmonary capillary haemangiomatosis (PCH) represent a rare, devastating subgroup of Group 1 PAH (Group 1.6 — PAH with overt features of venous/capillary involvement, classically linked to biallelic EIF2AK4 mutations, alkylating chemotherapy such as cyclophosphamide/mitomycin, or systemic sclerosis). Because fibrotic obliteration occurs in SMALL PULMONARY VENULES downstream of the capillaries yet UPSTREAM of the larger veins measured by a wedged Swan-Ganz catheter, PAWP appears DECEPTIVELY NORMAL (<15 mmHg), mimicking idiopathic PAH! Crucially, starting standard PAH arterial vasodilators (ERA/PDE5i/prostacyclin) dilates precapillary arterioles against a FIXED POST-CAPILLARY VENULAR OBSTRUCTION, massively spiking pulmonary capillary hydrostatic pressure and precipitating CATASTROPHIC, OFTEN FATAL PULMONARY OEDEMA! Never perform surgical lung biopsy (prohibitive mortality!) — diagnose non-invasively via the classic triad: (1) Profoundly low DLCO (<50%, often <30%) + severe hypoxaemia; (2) HRCT triad (centrilobular ground-glass opacities + smooth interlobular septal lines + mediastinal lymphadenopathy); and (3) EIF2AK4 genetic testing. Under the 2022 ESC/ERS PH Guidelines, IMMEDIATE LUNG TRANSPLANTATION REFERRAL AT DIAGNOSIS is Class I!',
    incorrectOptionExplanations: {
      '0': 'Escalating to high-dose IV epoprostenol in PVOD dramatically worsens fatal hydrostatic pulmonary oedema by driving massive arterial inflow into blocked pulmonary venules.',
      '1': 'CTEPH shows mismatched perfusion defects on V/Q scan and organised proximal thrombi, not the PVOD HRCT triad with vasodilator-induced pulmonary oedema.',
      '3': 'PAWP is completely normal (9 mmHg) and LV function is normal, ruling out Group 2 left heart failure.',
      '4': 'Normal spirometry with smooth septal lines, centrilobular GGOs, lymphadenopathy, and vasodilator-triggered acute pulmonary oedema is classic PVOD, not IPF.',
    },
    pathophysiology:
      'Intimal fibrous occlusion of post-capillary pulmonary venules causes extreme upstream capillary congestion (alveolar haemorrhage/haemosiderin macrophages, septal oedema, very low DLCO) while transmitting normal wedge pressure through patent large pulmonary veins.',
    clinicalReasoning:
      'PVOD exam signature: Normal PAWP + Very low DLCO (<35–50%) + HRCT triad (GGO + septal lines + lymph nodes) + Prior alkylating chemo/EIF2AK4 + Acute pulmonary oedema on PAH vasodilators -> STOP vasodilators + IMMEDIATE Lung Transplant Referral (Class I) — NEVER do lung biopsy!',
    clinicalManagementImplications:
      'Stop/withhold PAH vasodilators immediately, treat pulmonary oedema with oxygen and gentle diuretics, send EIF2AK4 genetic testing, and expedite urgent listing for bilateral lung transplantation.',
    examinationPearl:
      'PVOD: Pre-capillary RHC (normal PAWP!) + very low DLCO (<35%) + HRCT triad (centrilobular GGO, septal thickening, lymphadenopathy) + acute pulmonary oedema after PAH vasodilators -> IMMEDIATE Lung Transplant Referral (Class I); NEVER biopsy!',
    commonExaminationTrap:
      'Escalating IV prostacyclin for worsening dyspnoea after starting oral PAH drugs in unrecognised PVOD, or ordering an open lung biopsy.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'haemodynamics', 'guidelines'],
  }),
];
