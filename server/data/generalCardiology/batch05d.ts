/**
 * Phase 7A General Cardiology Question Bank — Batch 5D (GC-0239 to GC-0250)
 * Categories: Adult Congenital Heart Disease (2), Pericardial Diseases & Myocarditis (1),
 * Aortic & Peripheral Vascular Diseases (2), Cardiovascular Disease in Pregnancy (1),
 * Cardio-oncology (1), Infective Endocarditis (1), Cardiac Emergencies & Critical Care (1),
 * Cardiovascular Pharmacology (1), Haemodynamics & Cardiac Catheterisation (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_05D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0239',
    batchId: 'phase-7a-batch-05',
    title: 'Ebstein anomaly anatomical criteria, accessory pathways, and surgical cone repair',
    category: 'Adult congenital heart disease',
    subcategory: 'Congenital tricuspid valve malformations — Ebstein anomaly',
    learningObjective: 'Diagnose Ebstein anomaly by apical displacement of the septal tricuspid leaflet (>=8 mm/m2), recognise its strong association with right-sided accessory pathways (WPW), and apply Class I surgical repair indications.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '29-year-old woman with progressive exertional dyspnoea, episodic rapid palpitations, and mild cyanosis on exercise.',
    medicalHistory: 'No prior cardiac surgery; maternal history of lithium exposure during early pregnancy.',
    clinicalExamination: 'BP 114/70 mmHg, HR 78 bpm, SpO2 94% at rest dropping to 86% on walking, widely split S1/S2 ("sail sound"), holosystolic murmur increasing with inspiration.',
    clinicalVignette:
      'A 29-year-old woman presents with progressive exertional dyspnoea (NYHA class III), exercise desaturation (SpO2 drops from 94% to 86%), and recurrent supraventricular tachycardia. Her 12-lead ECG reveals tall peaked "Himalayan" P waves, right bundle branch block, and a short PR interval with delta waves (Wolff-Parkinson-White pattern). Transthoracic echocardiography demonstrates apical displacement of the septal tricuspid leaflet by 16 mm/m2 from the mitral annular hinge point, an elongated sail-like anterior leaflet, a large "atrialised" right ventricular chamber, severe tricuspid regurgitation, and a patent foramen ovale with right-to-left shunting. What is the diagnosis and preferred definitive management?',
    investigations: [
      { label: '12-lead ECG', value: 'Tall Himalayan P waves, RBBB, and right-sided WPW pre-excitation pattern', abnormal: true },
      { label: 'Transthoracic echo', value: 'Septal tricuspid leaflet apically displaced 16 mm/m2 (>=8 mm/m2), atrialised RV, severe TR, PFO R->L shunt', abnormal: true },
    ],
    options: [
      'Arrhythmogenic right ventricular cardiomyopathy (ARVC); implant an S-ICD and restrict exercise',
      'Carcinoid heart disease; perform immediate tricuspid bioprosthetic valve replacement',
      'Isolated secundum ASD; perform percutaneous Amplatzer ASD closure alone',
      'Ebstein anomaly of the tricuspid valve with associated right-sided accessory pathway; perform preoperative electrophysiology study/ablation of the accessory pathway followed by surgical tricuspid valve repair (Cone procedure) and PFO closure (Class I for symptomatic severe TR / progressive cyanosis)',
      'Tricuspid atresia; refer for urgent adult Fontan completion',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Ebstein anomaly is defined echocardiographically by apical displacement of the septal (and posterior) tricuspid leaflet >=8 mm/m2 BSA relative to the anterior mitral leaflet insertion, resulting from failed embryonic delamination. This creates a thin-walled "atrialised" RV, severe TR, a redundant "sail-like" anterior leaflet, and right-to-left shunting across an ASD/PFO (causing exercise cyanosis and paradoxical embolism). Up to 20–30% of patients harbour single or multiple RIGHT-SIDED accessory pathways (WPW, often masked by RBBB). Under the 2020 ESC ACHD Guidelines, symptomatic severe TR (NYHA >II, declining exercise capacity, or cyanosis) is a Class I indication for surgical repair — ideally the Cone reconstruction (da Silva technique) performed by an experienced congenital surgeon, with preoperative EP mapping/ablation of accessory pathways!',
    incorrectOptionExplanations: {
      '0': 'ARVC shows fibrofatty RV dilation/dysfunction and epsilon waves/TWI in V1–V3, NOT apical displacement of the septal tricuspid leaflet >=8 mm/m2.',
      '1': 'Carcinoid thickens and fixes tricuspid leaflets in an open position without embryonic apical displacement of the septal leaflet hinge point.',
      '2': 'Closing the PFO alone without repairing severe TR and Ebstein anatomy can acutely overload the small functional RV and precipitate severe right heart failure.',
      '4': 'Tricuspid atresia has complete agenesis of the tricuspid orifice presenting in infancy, not a displaced functional valve in adulthood.',
    },
    pathophysiology:
      'Failure of embryonic delamination of the septal and posterior tricuspid leaflets shifts the functional tricuspid orifice apically, reducing effective functional RV volume and promoting severe regurgitation and atrial stretch.',
    clinicalReasoning:
      'Ebstein anomaly diagnostic triad: (1) Septal tricuspid leaflet apical displacement >=8 mm/m2; (2) Right-sided WPW accessory pathways (15–30%); (3) Sail sound + Himalayan P waves + ASD/PFO exercise desaturation -> Cone surgical repair (Class I when symptomatic) + EP ablation.',
    clinicalManagementImplications:
      'Refer to an ACHD surgical centre for cardiac MRI functional RV volume quantification, preoperative EP ablation of the accessory pathway, and Cone tricuspid valve repair with PFO closure.',
    examinationPearl:
      'Ebstein anomaly = septal tricuspid leaflet apical displacement >=8 mm/m2 + strong association with right-sided WPW accessory pathways -> treat symptomatic severe TR with Cone repair + EP ablation.',
    commonExaminationTrap:
      'Attempting isolated percutaneous PFO closure in Ebstein anomaly without addressing severe TR and atrialised RV.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['echo', 'ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0240',
    batchId: 'phase-7a-batch-05',
    title: 'Systemic right ventricle complications in congenitally corrected TGA (ccTGA)',
    category: 'Adult congenital heart disease',
    subcategory: 'Systemic right ventricle — ccTGA natural history and surgical/EP triggers',
    learningObjective: 'Recognise the classic adult complications of congenitally corrected transposition of the great arteries (progressive systemic RV failure, systemic tricuspid regurgitation, and ~2%/year complete AV block) and apply surgical tricuspid replacement timing before irreversible sRV dysfunction.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '44-year-old man with previously unoperated isolated congenitally corrected transposition of the great arteries (ccTGA / L-TGA) presenting with exertional fatigue and severe systemic tricuspid regurgitation.',
    medicalHistory: 'Congenitally corrected TGA (atrioventricular AND ventriculoarterial discordance) diagnosed incidentally at age 30; no VSD or pulmonary stenosis.',
    clinicalExamination: 'BP 116/72 mmHg, HR 64 bpm, loud single A2, grade 3/6 apical pansystolic murmur, mild ankle oedema.',
    clinicalVignette:
      'A 44-year-old man with isolated congenitally corrected transposition of the great arteries (ccTGA: morphologic RV supports the systemic aorta via a systemic tricuspid valve) presents with NYHA class II–III exertional fatigue. Cardiac MRI confirms severe systemic tricuspid regurgitation (regurgitant fraction 52%) with a mildly reduced systemic right ventricular ejection fraction (sRVEF) of 44% (just above 40%). His ECG shows first-degree AV block (PR 240 ms) and Q waves in V1–V2 without Q waves in V5–V6 (septal inversion). Under the 2020 ESC ACHD Guidelines, what is the most critical timing principle for surgical systemic tricuspid valve replacement (TVR)?',
    investigations: [
      { label: 'Cardiac MRI', value: 'ccTGA with severe systemic TR (RF 52%), systemic RVEF 44% (>40%), dilated sRV', abnormal: true },
      { label: '12-lead ECG', value: 'First-degree AV block (PR 240 ms), Q waves in V1–V2 and absent Q in V5–V6', abnormal: true },
    ],
    options: [
      'Delay tricuspid valve surgery indefinitely until systemic RVEF falls below 25% to prolong native valve longevity',
      'Perform isolated tricuspid annuloplasty repair rather than replacement because native Ebsteinoid systemic tricuspid valves never fail after repair',
      'Reassure the patient that ccTGA carries normal life expectancy without risk of AV block or ventricular failure',
      'Implant a prophylactic single-chamber RV pacemaker immediately because first-degree AV block mandates pacing',
      'Refer promptly for surgical systemic tricuspid valve REPLACEMENT (Class IIa) BEFORE systemic RVEF deteriorates below 40%, because delaying surgery until sRVEF <40% causes irreversible systemic RV failure and poor postoperative survival — while monitoring vigilantly for spontaneous complete AV block (~2%/year)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In congenitally corrected TGA (ccTGA, "double discordance": RA -> morphologic LV -> PA; LA -> morphologic RV -> Aorta), circulation is physiologically corrected at birth, so isolated cases often present in adulthood with three hallmark complications: (1) Progressive systemic TR (often dysplastic/Ebstein-like systemic tricuspid valve); (2) Progressive systemic RV (sRV) systolic failure; and (3) Spontaneous complete AV block at ~2% per year due to an elongated, anteriorly displaced AV node/His bundle! Under the 2020 ESC ACHD Guidelines, surgical systemic tricuspid valve REPLACEMENT (typically preferred over repair because repair has high recurrence in dysplastic systemic TVs) is recommended (Class IIa) in symptomatic severe TR BEFORE sRVEF falls below 40% (since postoperative sRV function rarely recovers once preoperative sRVEF is <40%).',
    incorrectOptionExplanations: {
      '0': 'Waiting until sRVEF drops below 40% (let alone 25%) leads to irreversible systemic RV dysfunction and high surgical mortality.',
      '1': 'Systemic tricuspid valve replacement is generally preferred over repair in adult ccTGA due to frequent intrinsic leaflet dysplasia and high recurrent TR rates after repair.',
      '2': 'The vast majority of adults with unoperated ccTGA develop systemic TR, sRV failure, or complete AV block by ages 40–60.',
      '3': 'Asymptomatic first-degree AV block (PR 240 ms) alone is not a pacing indication (though annual Holter surveillance is essential due to ~2%/year progression to complete heart block; when pacing IS needed, biventricular/CRT pacing is preferred over univentricular pacing to avoid sRV dyssynchrony).',
    },
    pathophysiology:
      'The tripartite, single-coronary (RCA)-perfused morphologic right ventricle is structurally ill-suited for lifelong systemic afterload; progressive annular dilation begets severe systemic TR, creating a vicious cycle of volume overload and ischaemic sRV failure.',
    clinicalReasoning:
      'Know the 3 adult ccTGA exam pearls: (1) ECG shows inverted septal depolarisation (Q waves in V1/aVR, absent Q in V5–V6); (2) Spontaneous complete AV block occurs at ~2%/year; (3) Replace severe systemic TR BEFORE sRVEF drops below 40%!',
    clinicalManagementImplications:
      'Refer to an experienced ACHD surgical team for timely systemic tricuspid valve replacement while sRVEF is still >40%, and perform annual Holter monitoring for conduction progression.',
    examinationPearl:
      'Adult ccTGA triad: inverted septal Q waves (Q in V1, none in V5–V6) + ~2%/year risk of complete AV block + operate on severe systemic TR (valve replacement) BEFORE sRVEF falls <40%.',
    commonExaminationTrap:
      'Deferring systemic TV surgery until sRVEF drops below 35–40%, missing the narrow surgical window.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['cmr', 'ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0241',
    batchId: 'phase-7a-batch-05',
    title: 'ECG differentiation of Stage 1 acute pericarditis from acute STEMI',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Acute pericarditis — classic ECG criteria and diagnostic differentiation',
    learningObjective: 'Distinguish Stage 1 acute pericarditis ECG findings (widespread concave ST elevation across vascular territories, PR depression, aVR ST depression/PR elevation, Spodick sign) from acute STEMI.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '32-year-old previously healthy man presenting with sharp pleuritic retrosternal chest pain 5 days after a viral upper respiratory illness.',
    medicalHistory: 'No cardiovascular risk factors; pain worsens when lying flat and improves markedly on sitting upright and leaning forward.',
    clinicalExamination: 'Temp 37.9°C, BP 124/76 mmHg, HR 96 bpm, scratchy triphasic precordial friction rub best heard at left lower sternal border leaning forward.',
    clinicalVignette:
      'A 32-year-old man presents 5 days after a viral illness with sharp retrosternal chest pain that worsens on deep inspiration and supine positioning and improves on leaning forward. Auscultation reveals a triphasic friction rub. Which 12-lead ECG signature most specifically supports Stage 1 acute idiopathic pericarditis rather than acute STEMI?',
    investigations: [
      { label: 'Clinical exam', value: 'Sharp positional pleuritic pain, low-grade fever 37.9°C, triphasic pericardial friction rub', abnormal: true },
      { label: 'hs-cTnI & CRP', value: 'hs-cTnI normal (<10 ng/L), CRP 64 mg/L (elevated)', abnormal: true },
    ],
    options: [
      'Widespread concave-upward ("saddle-shaped") ST-segment elevation across multiple coronary territories (I, II, aVL, aVF, V2–V6) WITHOUT reciprocal ST depression (except ST depression and PR elevation in aVR/V1), accompanied by diffuse PR-segment depression and downsloping TP segments (Spodick sign)',
      'Convex tombstone ST-segment elevation strictly confined to leads II, III, and aVF with deep reciprocal ST-segment depression in I and aVL',
      'Pathological Q waves appearing simultaneously with hyperacute peaked T waves in leads V1–V4',
      'ST-segment elevation greater in lead III than in lead II with PR prolongation',
      'Isolated horizontal ST-segment depression in leads V1–V3 with tall R waves in V2',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Stage 1 acute pericarditis produces diffuse subepicardial inflammation across the entire heart, generating: (1) Widespread CONCAVE-UPWARD ST-segment elevation spanning MULTIPLE non-contiguous vascular territories (inferior + lateral + anterior); (2) ABSENCE of reciprocal ST depression in standard limb/precordial leads (except lead aVR and often V1, which show ST depression + PR elevation); (3) Widespread PR-segment depression (subepicardial atrial injury, the earliest ECG sign); (4) Downsloping TP segment (Spodick sign); and (5) ST-segment height-to-T-wave amplitude ratio >0.25 in lead V6 (helps distinguish pericarditis from benign early repolarisation, where V6 ST/T ratio is <0.25).',
    incorrectOptionExplanations: {
      '1': 'Territorial convex ST elevation in II/III/aVF with reciprocal ST depression in I/aVL is classic acute inferior STEMI — reciprocal ST depression in I/aVL essentially excludes pure pericarditis!',
      '2': 'Pathological Q waves and localised anterior hyperacute T waves signify transmural anterior STEMI.',
      '3': 'STE III > STE II strongly points to acute RCA occlusion (inferior STEMI), whereas pericarditis typically has STE II >= STE III.',
      '4': 'Horizontal V1–V3 ST depression with tall R waves represents isolated posterior STEMI.',
    },
    pathophysiology:
      'Superficial inflammation of the avascular pericardium irritates the immediately adjacent outer epicardial layer globally (including atrial epicardium), generating diffuse current-of-injury vectors pointing toward the cardiac apex (+II, +V5/V6) and away from aVR.',
    clinicalReasoning:
      'Use four rapid bedside ECG discriminators for pericarditis vs STEMI: (1) Reciprocal ST depression (other than aVR/V1) = STEMI; (2) STE III > II = inferior STEMI (pericarditis has II >= III); (3) Diffuse PR depression + aVR PR elevation = Pericarditis; (4) V6 ST/T ratio >0.25 = Pericarditis vs <0.25 = Early Repolarisation.',
    clinicalManagementImplications:
      'Confirm normal troponin and echo (to rule out myopericarditis/tamponade), initiate high-dose NSAID (ibuprofen/aspirin) + 3 months weight-adjusted colchicine (Class I), and restrict strenuous exercise until CRP/symptoms normalise.',
    examinationPearl:
      'Acute pericarditis ECG: diffuse concave STE across territories + PR depression + aVR STE-depression/PR-elevation + NO reciprocal ST depression (any reciprocal STD in I/aVL = STEMI!).',
    commonExaminationTrap:
      'Diagnosing acute pericarditis when reciprocal ST depression is present in leads I and aVL (which indicates inferior STEMI).',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0242',
    batchId: 'phase-7a-batch-05',
    title: 'Rutherford Class IIb acute limb ischaemia triage and emergency revascularisation',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Acute limb ischaemia — Rutherford classification and urgent rescue',
    learningObjective: 'Classify acute limb ischaemia using Rutherford viability stages (I viable, IIa marginally threatened, IIb immediately threatened, III irreversible) and initiate immediate UFH plus emergency revascularisation for Class IIb.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '72-year-old woman with paroxysmal atrial fibrillation (stopped apixaban 2 weeks ago for dental work) presenting with 4 hours of sudden severe left leg pain and weakness.',
    medicalHistory: 'Paroxysmal AF off anticoagulation, hypertension.',
    clinicalExamination: 'Left leg pale and cold below the knee, absent popliteal and pedal pulses, sensory loss extending above the toes onto the dorsum of the foot, new weakness of ankle dorsiflexion (MRC 3/5), inaudible arterial pedal Doppler signals but audible venous Doppler signal.',
    clinicalVignette:
      'A 72-year-old woman who stopped apixaban 2 weeks ago presents 4 hours after sudden severe left leg pain. Her left foot and calf are pale and cool with absent popliteal and pedal pulses, sensory loss extending onto the dorsum of the foot, mild-to-moderate motor weakness of ankle dorsiflexion (MRC 3/5), INAUDIBLE pedal arterial Doppler signals, and AUDIBLE pedal venous Doppler signals. How is her acute limb ischaemia classified (Rutherford system) and what is the most appropriate immediate management?',
    investigations: [
      { label: 'Bedside handheld Doppler', value: 'Inaudible left dorsalis pedis/posterior tibial arterial signals; audible venous Doppler signal', abnormal: true },
      { label: 'Neurological limb exam', value: 'Sensory loss beyond toes + moderate motor weakness (ankle dorsiflexion 3/5), supple calf muscles', abnormal: true },
    ],
    options: [
      'Rutherford Class I (viable); start oral aspirin and schedule elective outpatient duplex ultrasound next week',
      'Rutherford Class IIb (immediately threatened limb — motor deficit present with audible venous signal); administer immediate intravenous unfractionated heparin (UFH) bolus/infusion and proceed to EMERGENCY revascularisation (surgical thromboembolectomy or rapid endovascular mechanical thrombectomy) without delay',
      'Rutherford Class III (irreversible); perform immediate primary above-knee amputation without revascularisation attempt',
      'Rutherford Class IIa; initiate 72 hours of slow systemic oral anticoagulation alone to dissolve the embolus',
      'Acute deep vein thrombosis; elevate the leg and withhold heparin until venous compression ultrasound is completed',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Acute limb ischaemia (ALI) is a vascular emergency stratified by the RUTHERFORD CLASSIFICATION to dictate urgency of revascularisation: (1) Class I (Viable): No sensory/motor loss, audible arterial & venous Doppler -> urgent imaging/revasc; (2) Class IIa (Marginally threatened): Minimal sensory loss (toes only), NO motor weakness, inaudible arterial / audible venous Doppler -> urgent revasc (catheter-directed thrombolysis or endovascular/surgical); (3) Class IIb (IMMEDIATELY threatened): Sensory loss beyond toes + MILD-TO-MODERATE MOTOR WEAKNESS, inaudible arterial / audible venous Doppler -> IMMEDIATE IV unfractionated heparin (Class I) + EMERGENCY revascularisation within hours (surgical Fogarty thromboembolectomy or rapid percutaneous mechanical thrombectomy; slow catheter thrombolysis alone is too slow when motor deficit is already evolving!); (4) Class III (Irreversible): Profound anaesthesia, complete paralysis/rigor, INAUDIBLE arterial AND venous Doppler -> primary amputation (revascularising dead muscle causes lethal hyperkalaemic/myoglobinuric reperfusion syndrome).',
    incorrectOptionExplanations: {
      '0': 'Motor weakness (MRC 3/5) and inaudible arterial Doppler indicate an immediately threatened (Class IIb) limb that will progress to irreversible necrosis within hours without emergency revascularisation.',
      '2': 'Audible venous Doppler, incomplete motor deficit (3/5), and supple muscles confirm the limb is STILL SALVAGEABLE (Class IIb, NOT Class III).',
      '3': 'Oral anticoagulation alone cannot restore acute arterial perfusion in an embolic Class IIb threatened limb.',
      '4': 'A pale, cold, pulseless limb with motor weakness is arterial embolism, NOT DVT; withholding UFH allows distal thrombus propagation.',
    },
    pathophysiology:
      'Cardioembolic occlusion of the common femoral or popliteal bifurcation abruptly halts collateral perfusion; peripheral nerves and skeletal myocytes tolerate <6 hours of complete ischaemia before irreversible necrosis ensues.',
    clinicalReasoning:
      'Key Rutherford bedside separator: Motor weakness + audible venous Doppler = Class IIb (Emergency salvage revascularisation + immediate IV UFH NOW); Profound paralysis + rigor + INAUDIBLE venous Doppler = Class III (Primary amputation).',
    clinicalManagementImplications:
      'Give immediate IV UFH bolus/infusion, keep limb neutral/dependent (never elevate!), mobilise vascular surgery/interventional radiology for emergency embolectomy, monitor for compartment syndrome/reperfusion hyperkalaemia, and restart anticoagulation for AF.',
    examinationPearl:
      'Rutherford Class IIb ALI (sensory loss beyond toes + motor weakness + audible venous Doppler) = immediate IV UFH + EMERGENCY revascularisation (Fogarty embolectomy / mechanical thrombectomy); Class III (paralysis + no venous Doppler) = primary amputation.',
    commonExaminationTrap:
      'Confusing Class IIb (salvageable with motor weakness) with Class III (irreversible paralysis + inaudible venous Doppler), or delaying IV heparin pending CT angiography.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2024-pad', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['guidelines', 'cases'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0243',
    batchId: 'phase-7a-batch-05',
    title: 'Elective repair thresholds for asymptomatic infrarenal abdominal aortic aneurysm (AAA)',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Abdominal aortic aneurysm — sex-specific surgical/EVAR thresholds',
    learningObjective: 'Apply guideline sex-specific elective repair diameter thresholds (>=55 mm in men, >=50 mm in women) and rapid expansion criteria (>=10 mm/year) for asymptomatic infrarenal AAA.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '68-year-old woman with an asymptomatic infrarenal fusiform abdominal aortic aneurysm discovered on screening abdominal ultrasound and confirmed by CT angiography.',
    medicalHistory: 'Ex-smoker (35 pack-years), hypertension, hyperlipidaemia; good functional status (low operative risk).',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, non-tender pulsatile mid-abdominal mass, intact femoral pulses.',
    clinicalVignette:
      'A 68-year-old physically active woman (ex-smoker) has an asymptomatic fusiform infrarenal abdominal aortic aneurysm (AAA). Serial CT angiography shows that the maximal outer-to-outer orthogonal aneurysm diameter has progressed from 47 mm one year ago to 52 mm today, with favourable infrarenal neck anatomy for endovascular aneurysm repair (EVAR) and low open surgical risk. Under the 2024 ESC PAAD and 2022 ACC/AHA Aortic Disease Guidelines, what is the most appropriate recommendation?',
    investigations: [
      { label: 'CT Angiography Aorta', value: 'Asymptomatic infrarenal fusiform AAA measuring 52 mm (up from 47 mm 12 months ago)', abnormal: true },
      { label: 'Operative fitness', value: 'Good cardiopulmonary reserve; suitable for both EVAR and open repair', abnormal: false },
    ],
    options: [
      'Defer elective repair until the diameter reaches >=60 mm because women have lower AAA rupture risk than men',
      'Defer elective repair until >=55 mm because diameter thresholds are identical in men and women',
      'Recommend elective AAA repair (EVAR or open surgical repair based on anatomy, life expectancy, and shared decision-making), because the elective repair threshold for asymptomatic infrarenal AAA is >=50 mm in women (>=55 mm in men) — alongside smoking cessation, statin, and BP control',
      'Start oral doxycycline and beta-blockers to shrink the aneurysm diameter below 40 mm',
      'Avoid all imaging surveillance and operate only if acute abdominal pain and hypotension develop',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Women have a 3- to 4-fold HIGHER risk of abdominal aortic aneurysm (AAA) rupture than men at any given aortic diameter (reflecting smaller baseline native aortic size and faster relative wall stress). Consequently, both the 2024 ESC Peripheral Arterial & Aortic Diseases (PAAD) Guidelines and 2022 ACC/AHA Aortic Disease Guidelines recommend elective repair (Class I/IIa) for asymptomatic fusiform infrarenal AAA at a LOWER sex-specific diameter threshold in WOMEN: >=50 mm (5.0 cm) in women versus >=55 mm (5.5 cm) in men (Class I)! Additional intervention triggers at smaller diameters include symptomatic AAA (any size — urgent repair), saccular morphology, or rapid growth (>=10 mm/year or >=5 mm in 6 months).',
    incorrectOptionExplanations: {
      '0': 'Women actually have a MUCH HIGHER rupture rate than men at equivalent aneurysm diameters, justifying the lower 50 mm threshold.',
      '1': 'The >=55 mm threshold applies to MEN; women qualify for elective repair at >=50 mm.',
      '3': 'Neither doxycycline nor beta-blockers reliably shrink AAAs or replace mechanical repair once the size threshold is reached (smoking cessation is the single strongest medical measure slowing AAA growth).',
      '4': 'Ruptured AAA carries >70–80% overall mortality; the entire purpose of surveillance is elective repair prior to rupture.',
    },
    pathophysiology:
      'By Laplace’s law (wall tension proportional to pressure x radius / wall thickness), progressive elastin degradation and medial smooth muscle apoptosis accelerate exponential aneurysm expansion and rupture hazard above 50 mm in women and 55 mm in men.',
    clinicalReasoning:
      'Memorise AAA elective repair triggers: (1) Men >=55 mm (Class I); (2) Women >=50 mm (Class I/IIa); (3) Rapid expansion >=10 mm/year (or >=5 mm/6 months); (4) Any symptomatic AAA -> urgent repair.',
    clinicalManagementImplications:
      'Discuss open surgical repair (greater long-term durability in younger/fit patients with long life expectancy) versus EVAR (lower 30-day mortality, requires lifelong surveillance), enforce smoking cessation, and maintain statin and BP control.',
    examinationPearl:
      'Elective asymptomatic infrarenal AAA repair thresholds: >=55 mm in MEN, >=50 mm in WOMEN (higher rupture risk at smaller diameter), or rapid growth >=10 mm/year.',
    commonExaminationTrap:
      'Applying the 55 mm male threshold to a female patient with a 52 mm AAA.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0244',
    batchId: 'phase-7a-batch-05',
    title: 'Safe acute and chronic antihypertensive pharmacotherapy in severe preeclampsia',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Hypertensive disorders of pregnancy — safe drug selection and teratogens',
    learningObjective: 'Select safe pregnancy-approved antihypertensive agents (labetalol, extended-release nifedipine, methyldopa, IV hydralazine) for severe preeclampsia and identify strictly contraindicated teratogenic drugs.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '31-year-old primigravid woman at 32 weeks’ gestation presenting with severe headache, visual scotomata, and severe hypertension.',
    medicalHistory: 'Previously normotensive; no asthma or chronic kidney disease.',
    clinicalExamination: 'BP 172/112 mmHg (confirmed on repeat after 15 minutes), HR 86 bpm, 3+ brisk patellar reflexes, fetal heart rate 144 bpm reassuring.',
    clinicalVignette:
      'A 31-year-old woman at 32 weeks’ gestation presents with severe frontal headache, flashing lights, BP 172/112 mmHg on repeat measurement, urine protein-to-creatinine ratio 95 mg/mmol, and platelet count 118 x 10^9/L, consistent with preeclampsia with severe features. Which pharmacological regimen is MOST APPROPRIATE for immediate blood pressure lowering and eclampsia seizure prophylaxis under the 2025 ESC Pregnancy CVD Guidelines?',
    investigations: [
      { label: 'Blood pressure & Urine', value: 'BP 172/112 mmHg sustained; urine PCR 95 mg/mmol (significant proteinuria)', abnormal: true },
      { label: 'Haematology', value: 'Platelets 118 x 10^9/L, ALT 78 U/L', abnormal: true },
    ],
    options: [
      'Intravenous enalaprilat plus oral losartan for rapid smooth blood pressure reduction',
      'Oral atenolol 100 mg daily plus oral spironolactone',
      'Intravenous sodium nitroprusside infusion as first-line therapy for 48 hours',
      'Intravenous labetalol (or oral immediate/extended-release nifedipine, or IV hydralazine) to safely reduce BP below 160/110 mmHg (targeting ~135/85 mmHg without precipitous hypotension) PLUS intravenous magnesium sulfate for eclampsia seizure prophylaxis',
      'Oral hydrochlorothiazide plus lisinopril while observing expectantly until 40 weeks',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Sustained severe hypertension in pregnancy (BP >=160/110 mmHg) is an obstetric hypertensive emergency carrying immediate maternal haemorrhagic stroke risk. Under the 2025 ESC Guidelines on CVD in Pregnancy, first-line acute BP-lowering agents are IV labetalol, oral nifedipine, or IV hydralazine (with IV urapidil in Europe), accompanied by IV magnesium sulfate (Class I) for seizure prophylaxis in preeclampsia with severe features (neurological symptoms, thrombocytopenia, or severe BP). For maintenance oral therapy during pregnancy, labetalol, extended-release nifedipine, and methyldopa are first-line. STRICTLY CONTRAINDICATED drugs in pregnancy include ACE inhibitors, ARBs, ARNIs, direct renin inhibitors (cause fetal renal dysgenesis, oligohydramnios, skull hypoplasia — Class III), mineralocorticoid receptor antagonists (spironolactone anti-androgenic feminisation), atenolol (fetal growth restriction), and prolonged sodium nitroprusside (fetal cyanide toxicity).',
    incorrectOptionExplanations: {
      '0': 'ACE inhibitors (enalaprilat) and ARBs (losartan) are strictly teratogenic/fetotoxic (Class III) throughout pregnancy, causing fetal anuria and Potter sequence.',
      '1': 'Atenolol is specifically avoided in pregnancy due to severe intrauterine growth restriction, and spironolactone is contraindicated due to anti-androgenic fetal effects.',
      '2': 'Sodium nitroprusside carries high risk of fetal cyanide toxicity and is reserved only as a last-resort brief bridge when delivery is imminent.',
      '4': 'Lisinopril is strictly contraindicated in pregnancy, and diuretics reduce uteroplacental plasma volume in preeclampsia.',
    },
    pathophysiology:
      'Defective spiral artery trophoblast invasion causes placental ischaemia and release of anti-angiogenic factors (sFlt-1, soluble endoglin), triggering widespread maternal endothelial dysfunction, vasospasm, and cerebral hyperperfusion.',
    clinicalReasoning:
      'Memorise the pregnancy BP mnemonic: SAFE = "Hypertensive Moms Love Nifedipine" (Hydralazine IV, Methyldopa, Labetalol, Nifedipine) + IV MgSO4 for severe preeclampsia; BANNED = ACEi, ARB, ARNI, MRA, Atenolol, Nitroprusside.',
    clinicalManagementImplications:
      'Lower BP promptly with IV labetalol (or oral nifedipine), start IV magnesium sulfate (4 g load then 1 g/h), administer antenatal corticosteroids for fetal lung maturity at 32 weeks, and coordinate timely obstetric delivery.',
    examinationPearl:
      'Severe preeclampsia (BP >=160/110 + severe features): IV labetalol / oral nifedipine / IV hydralazine + IV MgSO4; NEVER give ACEi, ARB, ARNI, spironolactone, or atenolol in pregnancy.',
    commonExaminationTrap:
      'Prescribing atenolol instead of labetalol, or giving IV enalaprilat/nitroprusside in a pregnant woman.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0245',
    batchId: 'phase-7a-batch-05',
    title: 'Anthracycline cumulative dose-dependent cardiotoxicity risk and cardioprotection',
    category: 'Cardio-oncology',
    subcategory: 'Cancer therapy-related cardiac dysfunction — anthracycline prevention',
    learningObjective: 'Identify high-risk cumulative doxorubicin equivalent threshold (>=250 mg/m2) and apply 2022 ESC Cardio-Oncology primary prevention strategies (dexrazoxane, liposomal doxorubicin, neurohormonal prophylaxis, and echo/biomarker surveillance).',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '64-year-old woman with diffuse large B-cell lymphoma scheduled to receive 6 cycles of R-CHOP (planned cumulative doxorubicin dose 300 mg/m2).',
    medicalHistory: 'Hypertension, type 2 diabetes mellitus, prior left-sided chest wall radiotherapy for breast cancer 8 years ago; baseline LVEF 53% and GLS -18.5%.',
    clinicalExamination: 'BP 138/82 mmHg, HR 74 bpm, euvolaemic.',
    clinicalVignette:
      'A 64-year-old woman with hypertension, diabetes, and prior left-sided thoracic radiotherapy 8 years ago is scheduled to start R-CHOP chemotherapy for diffuse large B-cell lymphoma with a planned cumulative doxorubicin dose of 300 mg/m2. Baseline echocardiography shows borderline-low normal LVEF of 53%, GLS -18.5%, and normal troponin/NT-proBNP. According to the 2022 ESC Cardio-Oncology Guidelines (HFA-ICOS risk proforma), what is her baseline cardiotoxicity risk category and recommended primary cardioprotection strategy?',
    investigations: [
      { label: 'Planned chemotherapy', value: 'Cumulative doxorubicin 300 mg/m2 (>=250 mg/m2 high-dose threshold)', abnormal: true },
      { label: 'Baseline cardiac profile', value: 'Prior left chest radiotherapy, HTN, T2DM, borderline baseline LVEF 53%', abnormal: true },
    ],
    options: [
      'Low risk; perform no further echocardiograms unless overt NYHA class IV heart failure develops',
      'Absolute contraindication to all lymphoma therapy; abandon curative chemotherapy permanently',
      'Start high-dose oral corticosteroids and prophylactic amiodarone prior to each cycle',
      'Replace anthracycline monitoring with annual chest radiographs only',
      'HIGH baseline cardiotoxicity risk (cumulative doxorubicin >=250 mg/m2 + prior chest radiotherapy + borderline LVEF 53% + CV risk factors); consider primary cardioprotection with dexrazoxane or liposomal doxorubicin (Class IIa), neurohormonal prophylaxis (ACEi/ARB + beta-blocker + statin, Class IIa), and intensive serial TTE/GLS and troponin/NP surveillance',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Anthracyclines (doxorubicin, epirubicin, daunorubicin) cause dose-dependent, largely irreversible Type I myocardial injury via topoisomerase-2-beta inhibition and iron-catalysed reactive oxygen species generation. Under the 2022 ESC Cardio-Oncology Guidelines (HFA-ICOS baseline risk assessment), a cumulative doxorubicin equivalent dose >=250 mg/m2 combined with prior left-sided chest radiotherapy, borderline LVEF (50–54%), and hypertension/diabetes places this patient in the HIGH/VERY-HIGH cardiotoxicity risk tier. Key Class IIa primary prevention measures include: (1) Dexrazoxane (iron chelator/topoisomerase-2-beta modulator) or pegylated liposomal doxorubicin formulations when high cumulative anthracycline exposure is unavoidable; (2) Primary pharmacological cardioprotection with ACEi/ARB, beta-blocker, and statin; and (3) Structured surveillance with TTE + GLS (every 2 cycles + 3 & 12 months post-therapy) plus cardiac troponin and natriuretic peptides before each cycle.',
    incorrectOptionExplanations: {
      '0': 'Waiting for overt symptomatic heart failure misses the critical subclinical window where early ACEi/beta-blocker intervention preserves LV function.',
      '1': 'Curative lymphoma therapy should NOT be automatically withheld; instead, cardio-oncology collaboration optimises cardioprotection (liposomal doxorubicin/dexrazoxane + GDMT) to deliver life-saving cancer care safely.',
      '2': 'Amiodarone and steroids do not prevent anthracycline-induced cardiomyocyte necrosis.',
      '3': 'Chest X-ray has negligible sensitivity for early cancer therapy-related cardiac dysfunction (CTRCD).',
    },
    pathophysiology:
      'Doxorubicin binds cardiomyocyte topoisomerase-2-beta (Top2β), inducing double-stranded DNA breaks, mitochondrial dysfunction, and iron-dependent free-radical peroxidation; dexrazoxane prevents doxorubicin-Top2β complex formation and chelates free iron.',
    clinicalReasoning:
      'Anthracycline high-risk triggers: Cumulative doxorubicin >=250 mg/m2 (or epirubicin >=600 mg/m2), prior chest radiation, borderline LVEF 50–54%, age >=80, or multiple CV risk factors -> consider dexrazoxane/liposomal doxorubicin + ACEi/ARB/BB/statin + serial GLS/troponin monitoring.',
    clinicalManagementImplications:
      'Discuss liposomal doxorubicin or dexrazoxane with haematology, optimise BP/statin/ACEi+BB prophylaxis, and schedule serial TTE+GLS and troponin/NT-proBNP every 2 cycles and at 3 and 12 months post-completion.',
    examinationPearl:
      'High-risk anthracycline exposure (cumulative doxorubicin >=250 mg/m2 + prior chest RT / borderline LVEF 50–54%) -> Class IIa cardioprotection with dexrazoxane or liposomal doxorubicin + ACEi/ARB + beta-blocker + statin + serial GLS/troponin surveillance.',
    commonExaminationTrap:
      'Withholding curative lymphoma therapy unnecessarily or failing to offer dexrazoxane/liposomal doxorubicin in a high-risk patient with prior chest radiotherapy.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0246',
    batchId: 'phase-7a-batch-05',
    title: 'Infective endocarditis antibiotic prophylaxis indications for high-risk dental procedures',
    category: 'Infective endocarditis',
    subcategory: 'Endocarditis prevention — high-risk cardiac conditions requiring prophylaxis',
    learningObjective: 'Restrict infective endocarditis antibiotic prophylaxis strictly to highest-risk cardiac conditions (prosthetic valves/TAVI, prior IE, unrepaired cyanotic CHD, VADs) undergoing invasive gingival/periapical dental procedures.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: 'Five cardiology clinic patients are scheduled for invasive dental tooth extraction involving gingival manipulation and ask whether they require single-dose oral amoxicillin (2 g) IE prophylaxis.',
    medicalHistory: 'Various structural heart conditions.',
    clinicalExamination: 'All patients are currently afebrile with stable cardiac status.',
    clinicalVignette:
      'Under the 2023 ESC Infective Endocarditis Guidelines and AHA Endocarditis Prevention Statement, which of the following patients scheduled for a molar extraction with gingival manipulation has a Class I recommendation for single-dose antibiotic prophylaxis (amoxicillin 2 g orally 30–60 minutes prior, or azithromycin/clarithromycin/doxycycline if penicillin-allergic)?',
    investigations: [
      { label: 'Planned procedure', value: 'Invasive dental extraction involving gingival tissue manipulation', abnormal: false },
    ],
    options: [
      'A 72-year-old man who underwent transfemoral TAVI (transcatheter prosthetic aortic valve implantation) 2 years ago',
      'A 36-year-old woman with asymptomatic native mitral valve prolapse and moderate mitral regurgitation',
      'A 48-year-old man with a native bicuspid aortic valve and moderate aortic stenosis',
      'A 55-year-old man with hypertrophic obstructive cardiomyopathy and a permanent dual-chamber pacemaker',
      'A 24-year-old woman who underwent uncomplicated surgical closure of an isolated secundum ASD 10 years ago with no residual shunt',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both the 2023 ESC Infective Endocarditis Guidelines and AHA guidelines restrict antibiotic prophylaxis strictly to the HIGHEST-RISK cardiac conditions undergoing high-risk dental procedures (gingival/periapical manipulation or oral mucosal perforation): (1) ANY prosthetic valve — INCLUDING transcatheter prosthetic valves (TAVI) and prosthetic material used for valve repair (annuloplasty rings, clips) [Class I]; (2) Previous episode of infective endocarditis [Class I]; (3) Unrepaired cyanotic congenital heart disease, or CHD repaired with prosthetic material for the first 6 months (or lifelong if residual shunt/valvular regurgitation persists) [Class I]; (4) Ventricular assist devices (ESC 2023 Class I) and cardiac transplant recipients with valvulopathy (AHA). Routine native valve disease (bicuspid AV, mitral valve prolapse, rheumatic native valve), HOCM, CIEDs (pacemakers/ICDs), and completely repaired ASD/VSD >6 months without residual shunt do NOT receive antibiotic prophylaxis (Class III)!',
    incorrectOptionExplanations: {
      '1': 'Native mitral valve prolapse with MR is an intermediate-risk condition — antibiotic prophylaxis is NOT recommended (Class III).',
      '2': 'Native bicuspid aortic valve without prior IE or prosthetic replacement is intermediate risk — antibiotic prophylaxis is NOT recommended.',
      '3': 'HOCM and permanent pacemakers/ICDs are NOT indications for dental IE antibiotic prophylaxis.',
      '4': 'Completely repaired ASD >6 months post-procedure with no residual shunt has full endothelialisation and does NOT require prophylaxis.',
    },
    pathophysiology:
      'Oral viridans-group streptococci enter the bloodstream transiently during gingival manipulation and adhere avidly to non-endothelialised prosthetic valve surfaces, transcatheter stents, or scarred previously infected endocardium.',
    clinicalReasoning:
      'Note the key 2023 ESC IE update: Prophylaxis was upgraded to Class I (from IIa) for high-risk patients undergoing invasive dental procedures, explicitly encompassing TAVI valves, valve repair rings/clips, prior IE, unrepaired/palliated cyanotic CHD, and VADs — while strictly excluding native BAV, MVP, CIEDs, and >6-month completely repaired shunts.',
    clinicalManagementImplications:
      'Administer amoxicillin 2 g PO 30–60 min pre-procedure for the TAVI patient (note: ESC 2023 removed clindamycin as a penicillin-allergic alternative due to C. difficile risk — use cephalexin/cefazolin if non-anaphylactic, or azithromycin/clarithromycin/doxycycline if anaphylactic).',
    examinationPearl:
      'IE dental prophylaxis (Class I): Prosthetic valves (including TAVI & annuloplasty rings), Prior IE, Unrepaired/recent (<6 mo) prosthetic CHD, VADs. NOT native BAV, MVP, HOCM, or pacemakers! (ESC 2023 also dropped clindamycin!).',
    commonExaminationTrap:
      'Giving IE prophylaxis for native bicuspid aortic valve, mitral valve prolapse, or permanent pacemakers — or forgetting that TAVI is a prosthetic valve.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-2015-endocarditis-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0247',
    batchId: 'phase-7a-batch-05',
    title: 'High-risk (massive) acute pulmonary embolism with obstructive shock management',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Acute pulmonary embolism — high-risk haemodynamic rescue',
    learningObjective: 'Manage high-risk acute pulmonary embolism with immediate unfractionated heparin, systemic thrombolysis (or surgical/catheter embolectomy if contraindicated), norepinephrine support, and avoidance of excessive fluid boluses.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '62-year-old man who collapses 12 days after total knee arthroplasty with severe dyspnoea, hypoxia, and persistent hypotension.',
    medicalHistory: 'Total knee replacement 12 days ago; no intracranial pathology, no active gastrointestinal bleeding, no recent stroke.',
    clinicalExamination: 'BP 74/46 mmHg, HR 128 bpm, SpO2 84% on 15 L non-rebreather, distended jugular veins, cool extremities.',
    clinicalVignette:
      'Twelve days after total knee arthroplasty, a 62-year-old man develops acute obstructive shock (BP 74/46 mmHg, HR 128 bpm, SpO2 84%). Urgent bedside TTE reveals severe right ventricular dilatation (RV/LV ratio 1.5), McConnell sign (akinetic RV free wall with preserved apical contractility), D-shaped septum compressing an underfilled LV, and a mobile thrombus-in-transit in the right atrium. CT pulmonary angiography confirms a massive saddle pulmonary embolus. He has NO absolute contraindications to thrombolysis (orthopaedic surgery 12 days ago without active bleeding is a relative consideration, or PERT may evaluate rapid mechanical thrombectomy). Which immediate therapeutic plan aligns with the 2019 ESC Acute PE Guidelines?',
    investigations: [
      { label: 'Bedside TTE', value: 'Severe RV dilatation (RV/LV 1.5), McConnell sign, D-shaped septum, RA thrombus-in-transit', abnormal: true },
      { label: 'Haemodynamics', value: 'Persistent shock BP 74/46 mmHg, HR 128 bpm, SpO2 84%', abnormal: true },
    ],
    options: [
      'Administer 3 litres of rapid intravenous normal saline boluses to force blood past the pulmonary embolus into the left ventricle',
      'Initiate immediate weight-adjusted intravenous unfractionated heparin (UFH) AND emergency systemic thrombolysis (Class I, Level B — or urgent surgical/catheter mechanical embolectomy if thrombolysis fails or bleeding risk is prohibitive via PERT), while supporting RV coronary perfusion pressure with norepinephrine and strictly avoiding aggressive fluid boluses',
      'Start oral apixaban 10 mg twice daily and observe closely on a telemetry ward without reperfusion',
      'Insert an inferior vena cava (IVC) filter immediately as standalone primary reperfusion therapy',
      'Perform immediate endotracheal intubation with high PEEP (16 cmH2O) before starting vasopressors or anticoagulation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'High-risk (massive) acute PE is defined by persistent hypotension (SBP <90 mmHg or drop >=40 mmHg for >15 min), obstructive shock, or cardiac arrest and carries a 25–50% early mortality. Under the 2019 ESC Acute PE Guidelines: (1) Immediate IV unfractionated heparin (Class I) + emergency systemic thrombolysis (e.g., alteplase 100 mg over 2 h, Class I, Level B) is first-line reperfusion (with surgical embolectomy [Class I] or percutaneous catheter-directed mechanical thrombectomy [Class IIa] if thrombolysis is contraindicated or fails); (2) Haemodynamic support relies on NOREPINEPHRINE (restores systemic MAP and right coronary artery perfusion pressure to the ischaemic RV) and cautious fluid administration (<=500 mL ONLY if low CVP — aggressive fluid boluses OVERDISTEND the failing RV, shift the septum further leftward, worsen LV filling, and precipitate cardiac arrest!); (3) Avoid premature intubation/high PEEP whenever possible because positive intrathoracic pressure drops venous return and triggers peri-intubation arrest.',
    incorrectOptionExplanations: {
      '0': 'Aggressive fluid boluses (3 L) in acute RV obstructive shock catastrophically overstretch the dilated RV, worsen ventricular interdependence, and cause cardiac arrest.',
      '2': 'DOAC monotherapy without immediate reperfusion is inappropriate and lethal in haemodynamically unstable high-risk PE.',
      '3': 'IVC filters do NOT dissolve existing pulmonary thrombus and are only indicated if anticoagulation is strictly contraindicated or PE recurs despite therapeutic anticoagulation.',
      '4': 'High-PEEP mechanical ventilation increases RV afterload and drops preload, frequently precipitating immediate peri-intubation cardiac arrest in high-risk PE.',
    },
    pathophysiology:
      'Abrupt pulmonary arterial obstruction spikes RV wall tension, driving RV subendocardial ischaemia (as systemic BP falls and RCA diastolic perfusion gradient collapses) and leftward septal bowing that chokes LV diastolic filling.',
    clinicalReasoning:
      'High-risk PE survival checklist: (1) IV UFH + emergency systemic thrombolysis (or PERT mechanical/surgical embolectomy); (2) Norepinephrine to protect RCA perfusion; (3) AVOID large fluid boluses and high PEEP!',
    clinicalManagementImplications:
      'Activate the Pulmonary Embolism Response Team (PERT), start IV UFH + norepinephrine, deliver immediate systemic thrombolysis (or emergent mechanical/surgical embolectomy if bleeding risk from day-12 arthroplasty is judged excessive by PERT), and keep fluids minimal.',
    examinationPearl:
      'High-risk PE with shock: IV UFH + immediate systemic thrombolysis (Class I, or PERT embolectomy if contraindicated) + norepinephrine; NEVER give large fluid boluses or high PEEP (worsens RV overdistension and triggers arrest).',
    commonExaminationTrap:
      'Giving 2–3 litres of IV saline for hypotension in massive PE, worsening RV dilatation and leftward septal collapse.',
    guidelineIds: [
      { id: 'esc-2019-acute-pe', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'cases', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0248',
    batchId: 'phase-7a-batch-05',
    title: 'Digoxin toxicity ECG recognition, hypokalaemia trigger, and digoxin-specific Fab therapy',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Cardiac glycosides — digoxin effect vs life-threatening digoxin toxicity',
    learningObjective: 'Distinguish benign therapeutic digoxin effect from life-threatening digoxin toxicity (paroxysmal atrial tachycardia with AV block, hyperkalaemia, bidirectional VT) and administer digoxin-specific Fab fragments as first-line antidote.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '81-year-old woman taking digoxin for permanent atrial fibrillation presenting with nausea, yellow-green visual halos, and worsening renal function after starting clarithromycin and increasing furosemide.',
    medicalHistory: 'Permanent AF on digoxin 250 mcg daily, HFrEF, recent acute kidney injury (eGFR fell from 52 to 21 mL/min/1.73 m2).',
    clinicalExamination: 'Confused, BP 88/54 mmHg, HR 42 bpm regularised junctional escape rhythm alternating with runs of bidirectional ventricular tachycardia.',
    clinicalVignette:
      'An 81-year-old woman on digoxin 250 micrograms daily presents with vomiting, yellow-green visual halos (xanthopsia), acute kidney injury (eGFR 21), and confusion after taking clarithromycin (P-glycoprotein inhibitor). Her ECG demonstrates regularised slow junctional bradycardia (42 bpm) interrupted by runs of bidirectional ventricular tachycardia. Serum potassium is 6.2 mmol/L and serum digoxin level is 4.8 ng/mL (therapeutic 0.5–0.9 ng/mL). What is the most appropriate immediate specific life-saving treatment?',
    investigations: [
      { label: 'ECG & Rhythm', value: 'Slow regularised junctional escape (42 bpm) with runs of bidirectional VT', abnormal: true },
      { label: 'Labs', value: 'Serum digoxin 4.8 ng/mL, K+ 6.2 mmol/L, eGFR 21 mL/min/1.73 m2', abnormal: true },
    ],
    options: [
      'Emergency haemodialysis to rapidly clear digoxin from the bloodstream',
      'Immediate synchronised 200 J electrical cardioversion for bidirectional ventricular tachycardia',
      'Immediate administration of intravenous digoxin-specific antibody (Fab) fragments, while avoiding routine electrical cardioversion and exercising extreme caution with intravenous calcium',
      'Intravenous calcium chloride 2 g rapid push as standalone definitive antidote',
      'Oral potassium chloride supplementation to displace digoxin from Na+/K+-ATPase pumps',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Digoxin inhibits the sarcolemmal Na+/K+-ATPase pump, raising intracellular Na+ and Ca2+ (enhancing inotropy and causing delayed afterdepolarisation-mediated automaticity) while increasing vagal tone (causing AV nodal block). Classic ECG toxicity combines INCREASED AUTOMATICITY + AV BLOCK — most specifically paroxysmal atrial tachycardia with 2:1 AV block, regularised slow junctional rhythm in a patient with AF, or BIDIRECTIONAL VT! (By contrast, downsloping scooped ST segments — "Salvador Dali moustache" — reflect benign therapeutic digoxin EFFECT, NOT toxicity!). Life-threatening digoxin toxicity (ventricular arrhythmias, haemodynamically unstable bradycardia, or acute hyperkalaemia K+ >5.0–5.5 mmol/L indicating massive Na+/K+-ATPase poisoning) is an IMMEDIATE indication for intravenous DIGOXIN-SPECIFIC ANTIBODY (Fab) FRAGMENTS, which rapidly bind free digoxin and reverse both arrhythmias and hyperkalaemia within 30–60 minutes.',
    incorrectOptionExplanations: {
      '0': 'Digoxin has an enormous volume of distribution (highly tissue-bound) and is NOT effectively cleared by haemodialysis.',
      '1': 'Electrical cardioversion in severe digoxin toxicity frequently precipitates refractory ventricular fibrillation or asystole and should be avoided unless cardiac arrest occurs.',
      '3': 'Digoxin-specific Fab is the definitive antidote; rapid IV calcium in digoxin-induced hyperkalaemia is classically cautioned against (theoretical "stone heart" systolic contracture risk, though Fab rapidly reverses hyperkalaemia directly).',
      '4': 'Serum potassium is already dangerously HIGH (6.2 mmol/L — a marker of severe Na+/K+-ATPase inhibition); giving KCl would be fatal! (Note: hypokalaemia PRECIPITATES chronic toxicity, whereas hyperkalaemia is a CONSEQUENCE and poor prognostic sign of severe acute toxicity).',
    },
    pathophysiology:
      'Clarithromycin inhibits P-glycoprotein renal/intestinal efflux and AKI halts renal excretion, causing massive Na+/K+-ATPase blockade -> extracellular K+ accumulation (hyperkalaemia) + intracellular Ca2+ overload -> delayed afterdepolarisations (bidirectional VT) + vagal AV block.',
    clinicalReasoning:
      'Remember two paired digoxin distinctions: (1) Scooped ST ("Salvador Dali") = therapeutic digoxin EFFECT, NOT toxicity; (2) Hypokalaemia CAUSES toxicity (enhances digoxin binding to Na+/K+-ATPase), while HYPERKALAEMIA (>5.5 mmol/L) is a lethal MARKER of massive Na+/K+-ATPase poisoning -> give Digoxin-specific Fab immediately!',
    clinicalManagementImplications:
      'Administer IV digoxin-specific Fab fragments immediately, stop digoxin and clarithromycin, monitor telemetry/potassium closely (watch for rebound hypokalaemia after Fab restores Na+/K+-ATPase activity!), and avoid routine DC cardioversion.',
    examinationPearl:
      'Digoxin toxicity = increased automaticity + AV block (atrial tach with block, regularised AF, bidirectional VT) + hyperkalaemia (>5.5 mmol/L) -> give IV digoxin-specific Fab immediately; NOT dialysable; avoid routine cardioversion.',
    commonExaminationTrap:
      'Ordering emergency haemodialysis (digoxin is non-dialysable) or giving potassium when hyperkalaemia (6.2 mmol/L) is already present.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'cases'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0249',
    batchId: 'phase-7a-batch-05',
    title: 'Pulmonary capillary wedge pressure giant V waves in acute severe mitral regurgitation',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Pressure waveform analysis — PCWP V-wave physiology and differential diagnosis',
    learningObjective: 'Interpret giant systolic V waves on a pulmonary capillary wedge pressure tracing as reflecting high-volume regurgitant flow into a non-compliant left atrium (classically acute severe MR) while recognising non-MR causes.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '66-year-old man in cardiogenic shock 3 days after an inferior STEMI undergoing right heart catheterisation for abrupt pulmonary oedema.',
    medicalHistory: 'Inferior STEMI treated late; new soft systolic murmur at apex.',
    clinicalExamination: 'BP 84/52 mmHg, HR 118 bpm, diffuse bilateral crackles.',
    clinicalVignette:
      'A 66-year-old man develops acute flash pulmonary oedema 3 days after an inferior STEMI. Pulmonary artery catheterisation shows a mean pulmonary capillary wedge pressure (PCWP) of 30 mmHg with dramatic "giant V waves" peaking at 58 mmHg (nearly twice the mean PCWP) occurring late in systole after the ECG T wave, with a steep Y descent. Right heart oximetry shows NO oxygen saturation step-up between the right atrium (55%) and pulmonary artery (56%). What is the primary haemodynamic diagnosis and why are the V waves so prominent?',
    investigations: [
      { label: 'PCWP tracing', value: 'Mean PCWP 30 mmHg with giant V waves peaking at 58 mmHg (V wave nearly 2x mean PCWP)', abnormal: true },
      { label: 'RHC Oximetry', value: 'RA SpO2 55%, RV SpO2 55%, PA SpO2 56% (no step-up)', abnormal: false },
    ],
    options: [
      'Isolated severe rheumatic mitral stenosis with normal left atrial compliance',
      'Cardiac tamponade with blunted Y descent',
      'Post-infarction ventricular septal defect with large left-to-right shunt',
      'Acute severe mitral regurgitation (e.g., posteromedial papillary muscle rupture) ejecting high-pressure LV systolic volume directly into a small, non-compliant left atrium',
      'Severe isolated tricuspid regurgitation reflected directly onto the PCWP tracing',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The V wave of the left atrial / PCWP waveform represents atrial filling during ventricular systole while the mitral valve is closed. In ACUTE severe mitral regurgitation (classically posteromedial papillary muscle rupture after inferior STEMI, because the posteromedial papillary muscle has a single blood supply from the PDA), systolic ejection blasts a large regurgitant volume directly into a NORMAL-SIZED, NON-COMPLIANT left atrium, generating massive "giant V waves" (often >2x mean PCWP, peaking at 50–70 mmHg). The absence of an RA-to-RV/PA oximetry step-up rules out post-MI VSD (note: VSD CAN also occasionally create large PCWP V waves due to massive pulmonary venous return, which is why oximetry + TTE are essential!). Conversely, chronic severe MR with a massively dilated, highly compliant LA can actually have small or absent V waves!',
    incorrectOptionExplanations: {
      '0': 'Mitral stenosis classically produces a prominent A wave (in sinus rhythm) and a SLOW, blunted Y descent due to obstructed LA emptying — not giant systolic V waves with rapid Y descent.',
      '1': 'Cardiac tamponade causes equalised diastolic pressures with a prominent X descent and a BLUNTED/ABSENT Y descent.',
      '2': 'Post-MI VSD causes a significant (>7–8%) oxygen saturation step-up from RA to RV/PA; oximetry here shows ZERO step-up.',
      '4': 'Tricuspid regurgitation creates giant C-V waves on the RIGHT ATRIAL (CVP) tracing, NOT the PCWP tracing.',
    },
    pathophysiology:
      'Pressure change equals volume change divided by chamber compliance (ΔP = ΔV / C); in acute MR, massive systolic ΔV enters a low-compliance (unremodeled) left atrium, producing towering systolic V waves.',
    clinicalReasoning:
      'Know the classic V-wave nuances for cardiology boards: (1) Giant PCWP V waves are NOT 100% specific for MR — they reflect elevated ΔV/C (seen in acute MR, large VSD with high pulmonary venous return, or severe LV systolic/diastolic failure with stiff LA); (2) Chronic severe MR with a huge compliant LA may have NO giant V waves; (3) Confirm acute MR vs VSD with bedside echo + oximetry step-up.',
    clinicalManagementImplications:
      'Confirm posteromedial papillary muscle rupture on urgent bedside TTE/TOE, immediately unload LV afterload (IV nitroprusside if BP permits + IABP — note IABP IS beneficial in acute MR, unlike acute AR!), and proceed to emergency mitral valve surgery.',
    examinationPearl:
      'Giant PCWP V waves (>2x mean PCWP) + NO RA-to-RV O2 step-up after inferior STEMI = acute severe MR (posteromedial papillary muscle rupture). Remember: V waves depend on LA compliance, so chronic MR with huge LA may lack giant V waves!',
    commonExaminationTrap:
      'Assuming giant V waves are 100% specific for MR (ignoring VSD/stiff LA) or assuming absence of giant V waves rules out chronic severe MR.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'cases'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0250',
    batchId: 'phase-7a-batch-05',
    title: 'Right atrial pressure waveform differentiation of cardiac tamponade versus constriction',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Pericardial haemodynamics — X and Y descent physiology',
    learningObjective: 'Differentiate cardiac tamponade (preserved/prominent X descent, absent/blunted Y descent, absent Kussmaul sign) from constrictive pericarditis (rapid steep X and Y descents "W/M sign", dip-and-plateau, positive Kussmaul sign).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '58-year-old man with lung adenocarcinoma presenting with hypotension, tachycardia, pulsus paradoxus of 22 mmHg, and elevated jugular venous pressure undergoing emergency bedside haemodynamic assessment.',
    medicalHistory: 'Stage IV non-small-cell lung cancer; progressive dyspnoea over 10 days.',
    clinicalExamination: 'BP 88/62 mmHg, HR 118 bpm, pulsus paradoxus 22 mmHg, JVP elevated at 16 cm H2O without inspiratory rise.',
    clinicalVignette:
      'A 58-year-old man with metastatic lung cancer presents with obstructive shock, pulsus paradoxus of 22 mmHg, and elevated JVP. Simultaneous pericardial and right heart pressure tracings show elevated and equalised diastolic pressures (mean RAP 18 mmHg, intrapericardial pressure 18 mmHg, RV end-diastolic pressure 18 mmHg, PCWP 19 mmHg). Which right atrial pressure waveform morphology and physiological finding are CLASSICALLY characteristic of cardiac tamponade rather than chronic constrictive pericarditis?',
    investigations: [
      { label: 'Intracardiac pressures', value: 'RAP 18 mmHg = intrapericardial pressure 18 mmHg = RVEDP 18 mmHg = PCWP 19 mmHg', abnormal: true },
      { label: 'Arterial line', value: 'Pulsus paradoxus 22 mmHg (>10 mmHg inspiratory SBP drop)', abnormal: true },
    ],
    options: [
      'Deep, steep, rapid Y descent ("M" or "W" configuration) with prominent dip-and-plateau ("square-root sign") in the RV tracing and positive Kussmaul sign',
      'Giant systolic C-V fusion wave replacing the X descent completely',
      'Markedly elevated PA systolic pressure >75 mmHg with PVR 9 Wood units',
      'Normal mean right atrial pressure (<5 mmHg) with isolated elevation of left ventricular end-diastolic pressure (>25 mmHg)',
      'Preserved/prominent systolic X descent with BLUNTED OR ABSENT early diastolic Y descent (because elevated intrapericardial fluid compresses the chambers throughout ALL of diastole, preventing rapid early passive ventricular filling), typically accompanied by pulsus paradoxus >10 mmHg and ABSENT Kussmaul sign',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Both cardiac tamponade and constrictive pericarditis produce elevation and equalisation of diastolic filling pressures (RAP = RVEDP = PADP = PCWP), yet their RA waveforms and early diastolic filling mechanics are diametrically OPPOSITE! In CARDIAC TAMPONADE, fluid under high pressure surrounds the heart continuously throughout the entire cardiac cycle: cardiac emptying can ONLY occur during ventricular SYSTOLE (creating a preserved/prominent X descent as ventricular ejection briefly reduces intrapericardial volume), whereas when the tricuspid valve opens in early DIASTOLE, high external fluid pressure prevents rapid passive RV filling — yielding a BLUNTED OR ABSENT Y DESCENT (no dip-and-plateau, prominent pulsus paradoxus >10 mmHg, and usually ABSENT Kussmaul sign). In CONSTRICTIVE PERICARDITIS, the rigid shell only stops filling in mid-to-late diastole, so early diastolic filling is unimpeded and explosive — producing a DEEP, STEEP Y DESCENT ("W/M" waveform), RV "dip-and-plateau" (square-root sign), and POSITIVE Kussmaul sign (pulsus paradoxus is usually absent or mild).',
    incorrectOptionExplanations: {
      '0': 'Deep steep Y descent ("W/M sign"), RV dip-and-plateau, and positive Kussmaul sign are the classic hallmarks of CONSTRICTIVE PERICARDITIS (NOT tamponade).',
      '1': 'Giant C-V fusion waves obliterating the X descent represent severe tricuspid regurgitation.',
      '2': 'Severe pulmonary hypertension (PASP >75 mmHg) is not a feature of tamponade (nor constriction, where PASP is typically <50 mmHg).',
      '3': 'Isolated high LVEDP with normal RAP represents pure left ventricular failure/HFpEF, not pericardial compression.',
    },
    pathophysiology:
      'Because fluid exerts continuous compression throughout diastole, cardiac volume can only transiently drop during systolic ejection (X descent), blocking rapid passive early diastolic atrial emptying (loss of Y descent).',
    clinicalReasoning:
      'Master the classic board comparison table: Tamponade = prominent X, ABSENT Y, NO dip-and-plateau, STRONG pulsus paradoxus, NO Kussmaul; Constriction = prominent X + STEEP Y ("W" sign), YES dip-and-plateau, YES Kussmaul, rare pulsus paradoxus.',
    clinicalManagementImplications:
      'Perform urgent echocardiography-guided pericardiocentesis (avoiding positive-pressure intubation prior to drainage if possible because positive intrathoracic pressure abruptly collapses RV filling).',
    examinationPearl:
      'Tamponade RA waveform = prominent X descent + BLUNTED/ABSENT Y descent + pulsus paradoxus >10 mmHg (NO dip-and-plateau, NO Kussmaul). Constriction = STEEP Y descent + dip-and-plateau + Kussmaul sign!',
    commonExaminationTrap:
      'Attributing a steep Y descent and dip-and-plateau (constriction hallmarks) to cardiac tamponade.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'cases'],
  }),
];
