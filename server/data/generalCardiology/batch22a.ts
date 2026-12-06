/**
 * Phase 7A General Cardiology Question Bank — Batch 22A (GC-1051 to GC-1063)
 * Categories: Acute coronary syndromes (4), Chronic coronary syndromes (3),
 * Heart failure (3), Cardiomyopathies (3).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_22A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1051',
    batchId: 'phase-7a-batch-22',
    title: 'Post-infarction ventricular septal rupture (VSR) — echocardiographic recognition and surgical timing',
    category: 'Acute coronary syndromes',
    subcategory: 'Mechanical complications of acute myocardial infarction',
    learningObjective: 'Recognise acute post-MI ventricular septal rupture (new harsh holosystolic murmur + biventricular shock 3–5 days post-late-presenting STEMI), confirm left-to-right shunt on colour Doppler TTE, unload afterload/support haemodynamics, and involve cardiac surgery early.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old man presenting 4 days after a late-presenting anterior STEMI with sudden hypotension and harsh precordial murmur.',
    medicalHistory: 'Presented 36 hours after chest pain onset; primary PCI performed to occluded proximal LAD 3 days ago.',
    clinicalExamination: 'BP 82/50 mmHg, HR 118 bpm, new loud grade 4/6 harsh holosystolic murmur at the left lower sternal border with a palpable systolic thrill, cool extremities.',
    clinicalVignette:
      'Four days after a late-presenting anterior STEMI, a 74-year-old man suddenly develops cardiogenic shock (BP 82/50 mmHg, lactate 4.6 mmol/L) and a loud new grade 4/6 harsh holosystolic murmur with a palpable thrill at the left lower sternal border. Bedside right heart sampling shows a step-up in oxygen saturation from 58% in the right atrium to 82% in the right ventricle. What is the diagnosis and immediate haemodynamic priority?',
    investigations: [
      { label: 'Oximetry Run', value: 'RA SpO2 58% -> RV SpO2 82% (24% oxygen step-up at ventricular level)', abnormal: true },
      { label: 'Bedside Echo', value: 'Apical septal defect with turbulent left-to-right systolic colour Doppler jet', abnormal: true },
    ],
    options: [
      'Acute post-infarction ventricular septal rupture (VSR); urgently institute afterload reduction/mechanical circulatory support (e.g., IABP or temporary MCS as a bridge) and immediate Heart Team surgical evaluation for repair',
      'Acute papillary muscle rupture with severe mitral regurgitation; perform immediate bedside pericardiocentesis',
      'Subacute free-wall rupture with haemopericardium; administer intravenous fibrinolysis immediately',
      'Isolated right ventricular infarction; administer 4 litres of rapid crystalloid boluses without imaging',
      'Dressler post-myocardial infarction pericarditis; treat with oral ibuprofen and discharge',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A new harsh holosystolic murmur with a palpable thrill at the left lower sternal border 3–5 days after a late-presenting transmural STEMI, paired with a large oxygen step-up between the right atrium (58%) and right ventricle (82%) and colour Doppler L->R septal flow, is diagnostic of acute post-MI ventricular septal rupture (VSR). Reducing LV afterload (cautious vasodilator if BP tolerates, and IABP/MCS bridge) decreases the left-to-right shunt fraction while Heart Team surgical evaluation determines immediate versus stabilised delayed repair.',
    incorrectOptionExplanations: {
      '1': 'Papillary muscle rupture produces severe MR with giant V waves in PAWP but NO oxygen step-up in the right ventricle; pericardiocentesis is for tamponade.',
      '2': 'Free-wall rupture causes tamponade/PEA without an RA-to-RV oxygen step-up, and fibrinolysis is lethal.',
      '3': 'RV infarction causes clear lungs and Kussmaul sign without a systolic thrill or ventricular oxygen step-up.',
      '4': 'Dressler syndrome presents weeks later with pleuritic rub, not acute shock with an RA->RV oxygen step-up.',
    },
    pathophysiology:
      'Transmural septal necrosis creates a defect allowing systolic LV-to-RV shunting, acutely overloading the RV and pulmonary circulation while starving systemic output.',
    clinicalReasoning:
      'Day 4 post-late anterior STEMI + sudden shock + harsh LLSB thrill + RA 58% -> RV 82% O2 step-up = post-MI VSR -> afterload reduction/MCS bridge + urgent Heart Team surgery.',
    clinicalManagementImplications:
      'Avoid excessive pure alpha-agonist vasoconstriction (which raises SVR and worsens L->R shunting); engage cardiac surgery and Shock Team immediately.',
    examinationPearl:
      'Post-MI VSR: new harsh LLSB holosystolic murmur + thrill + RA->RV O2 saturation step-up (>7%); papillary muscle rupture has giant PAWP V wave and NO RV O2 step-up!',
    commonExaminationTrap:
      'Confusing post-MI ventricular septal rupture with papillary muscle rupture despite the diagnostic RA-to-RV oximetry step-up.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1052',
    batchId: 'phase-7a-batch-22',
    title: 'Spontaneous coronary artery dissection (SCAD) — conservative management preference over routine PCI',
    category: 'Acute coronary syndromes',
    subcategory: 'Non-atherosclerotic ACS — SCAD and fibromuscular dysplasia',
    learningObjective: 'Recognise spontaneous coronary artery dissection (SCAD) in young/middle-aged women without traditional risk factors, favour conservative medical management in clinically stable patients with preserved TIMI flow, and screen for extra-coronary fibromuscular dysplasia (FMD).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '43-year-old woman with no traditional coronary risk factors presenting with NSTEMI after severe emotional stress.',
    medicalHistory: 'History of migraines; non-smoker, normolipidaemic, normal BMI.',
    clinicalExamination: 'BP 124/76 mmHg, HR 72 bpm, pain now completely resolved, haemodynamically stable.',
    clinicalVignette:
      'A 43-year-old woman with no atherosclerotic risk factors presents with NSTEMI (hs-cTnI 2,400 ng/L) following severe emotional stress. Coronary angiography shows a smooth, long, diffuse 60% tubular narrowing of the distal LAD with preserved TIMI 3 flow and normal proximal/other vessels (Type 2 spontaneous coronary artery dissection, SCAD). Her chest pain has resolved and she is haemodynamically stable. What is the recommended management strategy?',
    investigations: [
      { label: 'Coronary Angiogram', value: 'Long smooth diffuse narrowing in distal LAD (Type 2 SCAD) with TIMI 3 flow; zero atherosclerosis', abnormal: true },
      { label: 'Clinical Status', value: 'Pain-free, BP 124/76 mmHg, LVEF 58%', abnormal: false },
    ],
    options: [
      'Immediate systemic fibrinolysis to dissolve the intramural haematoma',
      'Conservative medical management with inpatient telemetry monitoring (3–5 days), beta-blocker therapy to reduce shear stress/recurrence, careful BP control, and subsequent screening for extra-coronary fibromuscular dysplasia (FMD) — avoiding unnecessary PCI',
      'Routine multi-stent PCI of the entire distal LAD to seal the intramural haematoma despite TIMI 3 flow',
      'Emergent CABG using bilateral internal mammary arteries for isolated distal LAD SCAD',
      'Long-term therapeutic warfarin plus high-dose prasugrel for 2 years',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Type 2 SCAD (long smooth diffuse stenosis caused by intramural haematoma) heals spontaneously in >85–95% of cases within weeks to months. PCI in SCAD carries high technical failure rates (~30–50%) due to wire entry into the false lumen and hydraulic propagation of the intramural haematoma. Therefore, in stable patients with preserved distal TIMI 3 flow and no left main/proximal ongoing ischaemia, CONSERVATIVE management is strongly preferred, with beta-blockers (associated with lower SCAD recurrence), strict BP control, and head-to-pelvis MRA/CTA screening for underlying fibromuscular dysplasia (present in ~50–60% of SCAD patients).',
    incorrectOptionExplanations: {
      '0': 'Fibrinolysis is contraindicated in SCAD because it expands the intramural haematoma and causes fatal vessel rupture/tamponade.',
      '2': 'Routine PCI in stable distal SCAD with TIMI 3 flow risks iatrogenic propagation of the dissection and stent malapposition once the haematoma resorbs.',
      '3': 'CABG is reserved only for left main/proximal refractory ischaemia where PCI fails; grafts frequently occlude later once the native SCAD vessel heals.',
      '4': 'Anticoagulation is discontinued once SCAD is diagnosed without another indication, as it risks haematoma expansion.',
    },
    pathophysiology:
      'Spontaneous intimal tear or vasa vasorum haemorrhage forms a medial intramural haematoma compressing the true coronary lumen; native healing typically restores vessel calibre without stenting.',
    clinicalReasoning:
      'Young woman without risk factors + Type 2 distal LAD SCAD + pain-free + TIMI 3 flow -> CONSERVATIVE management + beta-blocker + inpatient monitoring + FMD screening (avoid PCI/thrombolysis/anticoagulation).',
    clinicalManagementImplications:
      'Observe on telemetry for 3–5 days (peak early progression window), initiate beta-blocker + aspirin, perform renal/cerebrovascular FMD CTA/MRA screening, and refer to SCAD-tailored cardiac rehabilitation.',
    examinationPearl:
      'SCAD management: Stable + TIMI 3 flow = CONSERVATIVE (avoid PCI unless LM/ongoing ischaemia/shock; NEVER give thrombolysis!). Beta-blockers lower recurrence; screen head-to-pelvis for FMD!',
    commonExaminationTrap:
      'Stenting a stable distal SCAD lesion with preserved TIMI 3 flow or continuing heparin/thrombolysis.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1053',
    batchId: 'phase-7a-batch-22',
    title: 'Posterior STEMI (isolated circumflex occlusion) — V1–V3 ST depression and posterior leads V7–V9',
    category: 'Acute coronary syndromes',
    subcategory: 'STEMI equivalents — isolated posterior myocardial infarction',
    learningObjective: 'Recognise isolated posterior STEMI manifesting as horizontal ST depression >=0.5 mm in V1–V3 with tall R waves and upright T waves, confirm with >=0.5 mm ST elevation in posterior leads V7–V9, and activate immediate primary PCI.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old man presenting with 75 minutes of crushing central chest pain and diaphoresis.',
    medicalHistory: 'Smoker, hypertension, hypercholesterolaemia.',
    clinicalExamination: 'BP 134/82 mmHg, HR 88 bpm, diaphoretic, normal heart sounds.',
    clinicalVignette:
      'A 58-year-old man presents 75 minutes into ongoing crushing central chest pain. His standard 12-lead ECG demonstrates 2.5 mm horizontal ST-segment depression in leads V1–V3 with tall broad R waves in V1–V2 and upright T waves, without ST elevation in any standard lead. Posterior leads V7–V9 show 1.0 mm ST-segment elevation. What is the diagnosis and immediate management?',
    investigations: [
      { label: 'Standard 12-Lead ECG', value: '2.5 mm horizontal ST depression in V1–V3 with tall R waves & upright T waves', abnormal: true },
      { label: 'Posterior Leads V7–V9', value: '1.0 mm ST-segment elevation across V7–V9 (threshold >=0.5 mm)', abnormal: true },
    ],
    options: [
      'Low-risk NSTE-ACS; admit to medical ward and arrange outpatient stress echo in 2 weeks',
      'Non-specific right ventricular strain; withhold antiplatelets and perform routine D-dimer only',
      'Acute isolated posterior (inferobasal) STEMI (typically LCx occlusion); activate the catheterisation laboratory immediately for emergency primary PCI as a STEMI equivalent',
      'Wellens Type A syndrome; wait 48 hours for troponin normalisation before angiography',
      'Benign early repolarisation; reassure and discharge',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Horizontal ST-segment depression in V1–V3 with tall R waves and upright T waves is the reciprocal mirror image of transmural ST elevation in the posterior (inferobasal) left ventricular wall, typically supplied by the left circumflex artery. Under the 2023 ESC ACS guidelines, ST-segment elevation >=0.5 mm in posterior leads V7–V9 (>=1.0 mm in men <40) confirms acute isolated posterior STEMI and mandates immediate primary PCI reperfusion (STEMI pathway) without waiting for troponin results.',
    incorrectOptionExplanations: {
      '0': 'Misclassifying isolated posterior STEMI as routine NSTEMI delays urgent reperfusion of an occluded coronary artery and increases infarct size and mortality.',
      '1': 'Posterior lead ST elevation in V7–V9 confirms transmural posterior myocardial infarction, not isolated RV strain.',
      '3': 'Wellens syndrome presents with biphasic/deeply inverted T waves in V2–V3 during pain-free intervals (proximal LAD), not ongoing pain with V7–V9 ST elevation.',
      '4': 'Benign early repolarisation does not cause acute crushing chest pain with reciprocal V1–V3 ST depression and V7–V9 ST elevation.',
    },
    pathophysiology:
      'Acute transmural ischaemia of the inferobasal (posterior) LV wall projects an injury vector directed posteriorly away from anterior precordial electrodes V1–V3, producing reciprocal ST depression anteriorly and ST elevation in posterior leads V7–V9.',
    clinicalReasoning:
      'Ongoing chest pain + V1–V3 horizontal ST depression + tall R/upright T + V7–V9 ST elevation >=0.5 mm = acute posterior STEMI -> IMMEDIATE primary PCI.',
    clinicalManagementImplications:
      'Record posterior leads V7–V9 routinely whenever V1–V3 ST depression appears in suspected ACS and trigger immediate STEMI primary PCI activation.',
    examinationPearl:
      'Isolated Posterior STEMI: V1–V3 horizontal ST depression + tall R + upright T -> confirm with >=0.5 mm STE in V7–V9 -> treat as STEMI (immediate primary PCI)!',
    commonExaminationTrap:
      'Misreading V1–V3 ST depression as routine NSTEMI and failing to record posterior leads V7–V9 or activate immediate primary PCI.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'angiography'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1054',
    batchId: 'phase-7a-batch-22',
    title: 'Prasugrel contraindications and dose adjustments in ACS — TRITON-TIMI 38 and ISAR-REACT 5',
    category: 'Acute coronary syndromes',
    subcategory: 'P2Y12 inhibitor selection — prasugrel vs ticagrelor safety',
    learningObjective: 'Identify absolute contraindications to prasugrel (prior stroke or TIA — net harm in TRITON-TIMI 38) and special precautions (age >=75 or body weight <60 kg, where prasugrel is generally avoided or reduced to 5 mg), favouring ticagrelor in eligible ACS patients without stroke contraindication.',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '66-year-old woman undergoing primary PCI for inferior STEMI with a history of ischaemic stroke 3 years ago.',
    medicalHistory: 'Prior non-haemorrhagic ischaemic stroke 3 years ago (recovered fully), hypertension, weight 68 kg, not on oral anticoagulation.',
    clinicalExamination: 'BP 138/82 mmHg, HR 74 bpm, Killip class I.',
    clinicalVignette:
      'A 66-year-old woman (weight 68 kg) undergoes emergency primary PCI for acute inferior STEMI. Her medical record notes a confirmed ischaemic stroke 3 years ago (no intracranial haemorrhage) and she is not taking oral anticoagulants. Based on TRITON-TIMI 38, PLATO, and the 2023 ESC ACS guidelines, which P2Y12 inhibitor is ABSOLUTELY CONTRAINDICATED in this patient?',
    investigations: [
      { label: 'Neurological History', value: 'Prior ischaemic stroke 3 years ago (no prior ICH)', abnormal: true },
    ],
    options: [
      'Clopidogrel 600 mg loading followed by 75 mg daily',
      'Ticagrelor 180 mg loading followed by 90 mg twice daily',
      'Intravenous cangrelor infusion during PCI',
      'Prasugrel 60 mg loading followed by 10 mg daily (strictly contraindicated in ANY history of stroke or TIA due to excess intracranial and fatal bleeding in TRITON-TIMI 38)',
      'Low-dose aspirin 300 mg loading followed by 75–100 mg daily',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In TRITON-TIMI 38, patients with ANY prior history of stroke OR transient ischaemic attack (even purely ischaemic, non-haemorrhagic stroke/TIA) experienced net clinical HARM with prasugrel due to markedly increased major and intracranial haemorrhage (HR 1.54). Therefore, prior stroke or TIA is an ABSOLUTE CONTRAINDICATION (Class III Harm) to prasugrel. In contrast, ticagrelor is only contraindicated in prior INTRACRANIAL HAEMORRHAGE (not prior ischaemic stroke) and showed benefit in PLATO even in patients with prior ischaemic stroke. Note also that prasugrel is generally not recommended (or reduced to 5 mg) in age >=75 or weight <60 kg, and should NOT be pre-loaded in NSTE-ACS before coronary anatomy is defined.',
    incorrectOptionExplanations: {
      '0': 'Clopidogrel is safe in prior ischaemic stroke (used when potent P2Y12 inhibitors are contraindicated or unavailable).',
      '1': 'Ticagrelor is contraindicated in prior intracranial haemorrhage, NOT prior ischaemic stroke, and is a valid potent P2Y12 option here.',
      '2': 'Cangrelor is a short-acting IV P2Y12 inhibitor without a strict prior ischaemic stroke contraindication.',
      '4': 'Aspirin is mandatory first-line therapy in STEMI.',
    },
    pathophysiology:
      'Irreversible potent P2Y12 blockade by prasugrel\'s active metabolite confers excessive cerebrovascular bleeding vulnerability in patients with prior ischaemic or haemorrhagic cerebrovascular injury.',
    clinicalReasoning:
      'STEMI PCI + prior ischaemic stroke -> Prasugrel is ABSOLUTELY CONTRAINDICATED (TRITON-TIMI 38 net harm) -> select Ticagrelor (or clopidogrel if HBR).',
    clinicalManagementImplications:
      'Always screen explicitly for prior stroke/TIA, age >=75, and weight <60 kg before prescribing prasugrel.',
    examinationPearl:
      'Prasugrel absolute contraindication: ANY prior stroke or TIA (even ischaemic!). Ticagrelor contraindication: prior INTRACRANIAL HAEMORRHAGE. Also never pre-load prasugrel in NSTE-ACS before angiography!',
    commonExaminationTrap:
      'Prescribing prasugrel in a patient with prior ischaemic stroke or TIA (assuming only haemorrhagic stroke is a contraindication).',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-triton-timi-38', 'trial-plato', 'trial-isar-react-5'],
    relatedModuleLinks: ['angiography', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1055',
    batchId: 'phase-7a-batch-22',
    title: 'Vasospastic (Prinzmetal) angina — calcium channel blockers and avoidance of non-selective beta-blockers',
    category: 'Chronic coronary syndromes',
    subcategory: 'ANOCA/INOCA endotypes — epicardial coronary vasospasm',
    learningObjective: 'Diagnose epicardial vasospastic angina (recurrent nocturnal/early-morning rest angina with transient ST elevation resolving with nitrates, non-obstructive coronaries), initiate dihydropyridine/non-dihydropyridine calcium channel blockers + long-acting nitrates + smoking cessation, and avoid non-selective beta-blockers.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '51-year-old man who smokes 20 cigarettes/day presenting with recurrent episodes of severe rest chest pain at 4 AM.',
    medicalHistory: 'Pain lasts 10 minutes, responds rapidly to sublingual GTN; recent coronary angiogram showed unobstructed epicardial coronary arteries.',
    clinicalExamination: 'BP 126/74 mmHg, HR 66 bpm, normal cardiopulmonary exam.',
    clinicalVignette:
      'A 51-year-old heavy smoker presents with recurrent episodes of severe chest pain waking him at 4 AM, lasting 8–10 minutes and resolving promptly after sublingual nitroglycerin. Telemetry captured transient 3 mm ST elevation in leads II, III, and aVF during an episode, but coronary angiography revealed completely unobstructed epicardial arteries and acetylcholine provocation confirmed focal epicardial RCA spasm. Under the 2024 ESC CCS guidelines and EAPCI INOCA consensus, what is the Class I first-line medical therapy — and which drug class should be AVOIDED?',
    investigations: [
      { label: 'Ambulatory ECG & Angio', value: 'Transient 3 mm inferior ST elevation at 4 AM; unobstructed coronaries; positive ACh focal spasm', abnormal: true },
    ],
    options: [
      'Initiate propranolol 80 mg twice daily and high-dose aspirin 650 mg daily',
      'Perform prophylactic stenting of the mid-RCA segment where spasm occurred',
      'Start high-dose sumatriptan to stabilise coronary vascular tone',
      'Administer routine intravenous alteplase for nocturnal ST elevation',
      'Strict smoking cessation plus calcium channel blockers (e.g., diltiazem, verapamil, or amlodipine; high/combination doses if needed) and long-acting nitrates (with nicorandil as adjunct) — AVOIDING non-selective beta-blockers (e.g., propranolol) which leave alpha-adrenergic vasoconstriction unopposed and exacerbate spasm',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Epicardial vasospastic (Prinzmetal) angina classically presents with circadian nocturnal/early-morning rest angina, transient ST elevation responsive to nitrates, and strong association with smoking. First-line Class I therapy consists of strict smoking cessation and calcium channel blockers (non-dihydropyridine such as diltiazem/verapamil and/or dihydropyridine such as amlodipine/nifedipine), combined with long-acting nitrates (or nicorandil) for refractory episodes. Non-selective beta-blockers (e.g., propranolol) block beta-2-mediated vasodilation while leaving alpha-1-mediated coronary vasoconstriction unopposed, worsening vasospasm, and should be avoided (along with triptans, ergot alkaloids, and high-dose aspirin >325 mg inhibiting prostacyclin).',
    incorrectOptionExplanations: {
      '0': 'Non-selective beta-blockers (propranolol) worsen coronary spasm via unopposed alpha-adrenergic vasoconstriction, and high-dose aspirin inhibits vasodilatory prostacyclin.',
      '1': 'Stenting focal vasospasm without fixed severe stenosis fails because spasm simply migrates to stent edges.',
      '2': 'Triptans (5-HT1B/1D agonists) provoke severe coronary vasospasm and are strictly contraindicated.',
      '3': 'Thrombolysis is inappropriate for transient non-thrombotic coronary vasospasm.',
    },
    pathophysiology:
      'Vascular smooth muscle hyperreactivity (Rho-kinase activation) and endothelial nitric oxide deficiency trigger focal occlusive epicardial vasospasm; L-type calcium channel blockade directly relaxes smooth muscle.',
    clinicalReasoning:
      '4 AM rest angina + transient STE + unobstructed coronaries + positive ACh test = vasospastic angina -> smoking cessation + CCB (+ long-acting nitrates); AVOID non-selective beta-blockers & triptans.',
    clinicalManagementImplications:
      'Counsel firmly on smoking cessation, titrate diltiazem or amlodipine (evening dosing helps nocturnal episodes), add long-acting nitrate if needed, and provide sublingual GTN.',
    examinationPearl:
      'Vasospastic (Prinzmetal) angina: 1st-line = Smoking cessation + Calcium Channel Blockers (+ nitrates/nicorandil); AVOID non-selective beta-blockers (unopposed alpha-1 spasm!), triptans, and high-dose aspirin!',
    commonExaminationTrap:
      'Prescribing propranolol for chest pain with ST changes in vasospastic angina, which aggravates epicardial coronary spasm.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2020-inoca-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angiography', 'ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1056',
    batchId: 'phase-7a-batch-22',
    title: 'Coronary microvascular dysfunction (CMD) — CFR <2.0 and IMR >=25 on invasive physiology',
    category: 'Chronic coronary syndromes',
    subcategory: 'ANOCA/INOCA endotypes — coronary microvascular dysfunction diagnosis',
    learningObjective: 'Interpret invasive coronary function testing indices for structural/functional microvascular angina (normal FFR >0.80, reduced coronary flow reserve CFR <2.0, elevated index of microcirculatory resistance IMR >=25) and apply stratified medical therapy (beta-blockers, ACEi/statin, ranolazine/CCB).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '57-year-old woman with persistent effort-induced angina and positive stress CMR despite unobstructed coronary arteries.',
    medicalHistory: 'Hypertension, type 2 diabetes; invasive angiography confirms no epicardial stenosis >30%.',
    clinicalExamination: 'BP 132/78 mmHg, HR 78 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 57-year-old woman with effort-induced angina and inducible subendocardial ischaemia on stress CMR undergoes invasive coronary function testing in the LAD. Measurements reveal FFR 0.91, coronary flow reserve (CFR) 1.5 (normal >=2.0), index of microcirculatory resistance (IMR) 36 (normal <25), and negative intracoronary acetylcholine testing for epicardial spasm. Which ANOCA/INOCA endotype is confirmed, and what is the appropriate targeted management?',
    investigations: [
      { label: 'Invasive Coronary Physiology', value: 'FFR 0.91 (non-obstructive); CFR 1.5 (<2.0); IMR 36 (>=25); ACh epicardial spasm negative', abnormal: true },
    ],
    options: [
      'Structural coronary microvascular dysfunction (CMD — impaired CFR <2.0 and elevated IMR >=25 with normal FFR >0.80); treat with intensive CV risk-factor modification (statin + ACEi/ARB) plus stratified anti-anginal therapy (beta-blocker first-line, with CCB, ranolazine, or trimetazidine as needed)',
      'Haemodynamically significant epicardial LAD stenosis requiring immediate DES implantation',
      'Pure epicardial vasospastic angina requiring strict avoidance of beta-blockers',
      'Non-cardiac musculoskeletal chest pain because FFR >0.80 excludes myocardial ischaemia',
      'Myocardial bridging requiring emergent surgical unroofing',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Invasive coronary function testing (Class I in 2024 ESC CCS for persistent ANOCA/INOCA symptoms) distinguishes epicardial obstruction (FFR <=0.80), epicardial vasospasm (ACh >=90% spasm + ischaemic ECG + angina), and coronary microvascular dysfunction (CMD: FFR >0.80, reduced CFR <2.0, and elevated IMR >=25 indicating increased microvascular resistance/structural remodelling). As shown in CorMicA and endorsed by 2024 ESC CCS / EAPCI consensus, stratified therapy for structural CMD combines endothelial-protective statin + ACEi/ARB with beta-blockers (first-line to lower myocardial oxygen demand and prolong diastole) plus CCB or ranolazine/trimetazidine.',
    incorrectOptionExplanations: {
      '1': 'FFR 0.91 excludes flow-limiting epicardial stenosis; PCI is harmful/unindicated.',
      '2': 'Acetylcholine testing was negative for epicardial spasm, and beta-blockers are actually FIRST-LINE in non-spastic structural CMD.',
      '3': 'CFR 1.5 and IMR 36 objectively prove microvascular myocardial ischaemia despite normal FFR.',
      '4': 'There is no myocardial bridge described; invasive physiology specifically defines structural CMD.',
    },
    pathophysiology:
      'Arteriolar remodelling, capillary rarefaction, and endothelial dysfunction elevate minimal hyperaemic microvascular resistance (IMR >=25), blunting vasodilatory reserve (CFR <2.0) and causing subendocardial demand ischaemia.',
    clinicalReasoning:
      'ANOCA + FFR 0.91 + CFR 1.5 (<2.0) + IMR 36 (>=25) + negative ACh = structural CMD -> statin + ACEi/ARB + beta-blocker first-line (+/- ranolazine/CCB).',
    clinicalManagementImplications:
      'Validate the diagnosis for the patient, initiate statin + ACE inhibitor + beta-blocker (e.g., nebivolol/carvedilol), and titrate ranolazine or CCB if angina persists.',
    examinationPearl:
      'Invasive CMD diagnostic cut-offs (2024 ESC CCS / EAPCI): FFR >0.80 + CFR <2.0 + IMR >=25 (structural CMD -> beta-blocker + ACEi/statin + ranolazine; contrast with epicardial spasm where beta-blockers are avoided!).',
    commonExaminationTrap:
      'Dismissing chest pain as non-cardiac once FFR >0.80, or withholding beta-blockers in non-spastic structural CMD.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'eapci-2020-inoca-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angiography', 'cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1057',
    batchId: 'phase-7a-batch-22',
    title: 'Revascularisation in ischaemic cardiomyopathy (LVEF <=35%) — STICHES (CABG) versus REVIVED-BCIS2 (PCI)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Ischaemic LV dysfunction — CABG versus PCI and medical therapy',
    learningObjective: 'Contrast the 10-year survival benefit of CABG over medical therapy in STICHES with the neutral outcome of PCI on top of modern GDMT in REVIVED-BCIS2 (and lack of mortality-interaction with viability testing), informing Heart Team revascularisation decisions in LVEF <=35%.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '68-year-old man with stable multivessel CAD, LVEF 30%, no angina (NYHA II), and extensive myocardial viability on CMR.',
    medicalHistory: 'On full four-pillar HFrEF GDMT (sacubitril/valsartan, bisoprolol, eplerenone, dapagliflozin) + ICD; no left main stenosis; high surgical risk (severe frailty/COPD).',
    clinicalExamination: 'BP 114/68 mmHg, HR 62 bpm, euvolaemic, clear lungs.',
    clinicalVignette:
      'A 68-year-old man with ischaemic cardiomyopathy (LVEF 30%), multivessel CAD (excluding left main), NO angina, and extensive viability on CMR is stable on full four-pillar HFrEF GDMT. Because severe COPD and frailty make him unsuitable for CABG, he asks whether multivessel PCI will prolong his life or improve LVEF compared with continuing GDMT alone. Based on the REVIVED-BCIS2 and STICHES trials, what is the accurate evidence-based answer?',
    investigations: [
      { label: 'Anatomy & Viability', value: '3-vessel CAD (no left main); LVEF 30%; extensive viable myocardium on CMR; zero angina', abnormal: true },
    ],
    options: [
      'Multivessel PCI reduced all-cause mortality by 35% in REVIVED-BCIS2 whenever CMR showed viable myocardium',
      'Viability testing on CMR proved that PCI restores normal LVEF (>55%) in most patients with LVEF <=35%',
      'In REVIVED-BCIS2, multivessel PCI added to contemporary optimal HFrEF medical therapy did NOT reduce all-cause death or HF hospitalisation (HR 0.99) and did NOT improve LVEF — even in patients with extensive myocardial viability; whereas CABG (STICHES) demonstrated a 10-year mortality benefit in surgically eligible patients',
      'Both CABG and PCI are Class III contraindicated in every patient with LVEF <=35%',
      'Stop HFrEF GDMT before attempting PCI so myocardium can recover spontaneously',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In STICHES (10-year follow-up of STICH, NEJM 2016), CABG plus medical therapy significantly reduced all-cause and cardiovascular mortality compared with medical therapy alone in surgically eligible patients with multivessel CAD and LVEF <=35% (2024 ESC CCS Class I for CABG over OMT in surgical candidates). Conversely, in REVIVED-BCIS2 (NEJM 2022, n=700 patients with LVEF <=35%, extensive CAD, and demonstrable myocardial viability), multivessel PCI on top of modern HFrEF GDMT did NOT reduce all-cause death or HF hospitalisation (37.2% vs 38.0%, HR 0.99, p=0.96) and did NOT improve LVEF — and the 2023 REVIVED viability substudy confirmed viability extent did not modify PCI benefit. Thus, in asymptomatic surgical-ineligible patients without left main disease or ACS, routine PCI is not justified for prognostic benefit alone.',
    incorrectOptionExplanations: {
      '0': 'REVIVED-BCIS2 was completely neutral for mortality/HF hospitalisation (HR 0.99) regardless of viability extent.',
      '1': 'LVEF change at 6 and 12 months was identical between PCI and OMT alone in REVIVED-BCIS2.',
      '3': 'CABG carries a Class I recommendation for prognostic benefit in surgically eligible patients with multivessel CAD and LVEF <=35% (STICHES).',
      '4': 'Four-pillar HFrEF GDMT is the foundation of survival and LVEF recovery and must never be stopped.',
    },
    pathophysiology:
      'In chronic hibernating ischaemic cardiomyopathy without refractory angina, CABG bypasses entire diseased proximal territories (protecting against future plaque rupture/MI), whereas focal PCI does not prevent downstream non-stented plaque rupture or add survival beyond modern 4-pillar GDMT.',
    clinicalReasoning:
      'LVEF 30% + multivessel CAD (no LM, no angina) + surgically ineligible -> REVIVED-BCIS2 (neutral HR 0.99 despite viability!) -> continue optimal GDMT rather than routine prognostic PCI; reserve CABG for surgical candidates (STICHES).',
    clinicalManagementImplications:
      'Maintain and optimise four-pillar HFrEF GDMT and cardiac rehabilitation; consider PCI only if refractory angina, ACS, or left main disease develops.',
    examinationPearl:
      'Ischaemic HFrEF (LVEF <=35%): STICHES (CABG) = 10-year survival benefit (Class I in surgical candidates); REVIVED-BCIS2 (PCI + modern GDMT) = NEUTRAL (HR 0.99, no LVEF gain even with viability!).',
    commonExaminationTrap:
      'Assuming extensive myocardial viability on CMR automatically guarantees a mortality or LVEF benefit from multivessel PCI.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-revived-bcis2', 'study-revived-viability-2023', 'trial-stiches'],
    relatedModuleLinks: ['cmr', 'angiography', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1058',
    batchId: 'phase-7a-batch-22',
    title: 'Rapid post-discharge up-titration of HFrEF GDMT — STRONG-HF trial',
    category: 'Heart failure',
    subcategory: 'Acute heart failure discharge and intensive GDMT optimisation',
    learningObjective: 'Apply the STRONG-HF trial and 2023 ESC HF Focused Update Class I, Level B recommendation for intensive initiation and rapid up-titration of oral HFrEF therapies prior to discharge and within the first 6 weeks post-discharge with close clinical/biochemical monitoring.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man stabilised on day 4 of hospitalisation for acute decompensated HFrEF (LVEF 28%).',
    medicalHistory: 'Euvolaemic on oral furosemide; BP 118/72 mmHg, HR 78 bpm, K+ 4.2 mmol/L, eGFR 66 mL/min/1.73 m²; initiated on half-target doses of GDMT in hospital.',
    clinicalExamination: 'JVP normal, lungs clear, trace ankle oedema.',
    clinicalVignette:
      'A 64-year-old man hospitalised for acute decompensated HFrEF (LVEF 28%) is now euvolaemic and haemodynamically stable prior to discharge on half-target doses of sacubitril/valsartan, bisoprolol, eplerenone, and empagliflozin. Based on the STRONG-HF trial and the 2023 ESC Heart Failure Focused Update, what is the Class I, Level B recommended post-discharge strategy?',
    investigations: [
      { label: 'Pre-Discharge Labs', value: 'BP 118/72 mmHg, HR 78 bpm, K+ 4.2 mmol/L, eGFR 66 mL/min/1.73 m², NT-proBNP falling', abnormal: false },
    ],
    options: [
      'Defer all GDMT dose adjustments for 6 months until routine outpatient clinic review',
      'Stop beta-blocker at discharge and reintroduce slowly over 1 year',
      'Intensive strategy of pre-discharge initiation and rapid up-titration toward target doses within the first 6 weeks post-discharge, accompanied by frequent safety visits (clinical exam, BP, K+, eGFR, NT-proBNP at 1, 2, 3, and 6 weeks) — reducing 180-day death or HF readmission by 34% in STRONG-HF',
      'Maintain fixed low doses indefinitely once congestion clears to avoid checking electrolytes',
      'Substitute loop diuretic monotherapy for ARNI and MRA during the vulnerable 90-day post-discharge phase',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'The first 60–90 days after an acute HF hospitalisation represent the highest-risk "vulnerable phase" for readmission and death. The STRONG-HF RCT (Lancet 2022) was stopped early for efficacy because a high-intensity care strategy — initiating oral GDMT pre-discharge, rapidly up-titrating toward 100% target doses within 2–6 weeks, and conducting close follow-up visits at weeks 1, 2, 3, and 6 checking congestion, BP, HR, K+, eGFR, and NT-proBNP — reduced 180-day all-cause death or HF readmission by 34% (15.2% vs 23.3%, adjusted risk difference -8.1%, p=0.002). The 2023 ESC HF Focused Update made this intensive pre-discharge and 6-week rapid titration strategy a Class I, Level B recommendation.',
    incorrectOptionExplanations: {
      '0': 'Clinical inertia during the vulnerable first 6 weeks after discharge is a major driver of avoidable early HF readmission and death.',
      '1': 'Withdrawing beta-blockers in euvolaemic stable HFrEF worsens mortality and arrhythmia risk.',
      '3': 'Sub-therapeutic doses provide inferior remodelling and survival benefit compared with structured rapid up-titration.',
      '4': 'Loop diuretics relieve congestion only and do not reduce mortality; four-pillar GDMT must be prioritised.',
    },
    pathophysiology:
      'Early comprehensive blockade of RAAS, sympathetic drive, neprilysin, and SGLT2 during the post-decompensation neurohormonal surge accelerates reverse LV remodelling and prevents recurrent decompensation.',
    clinicalReasoning:
      'Stabilised acute HFrEF discharge -> STRONG-HF (2023 ESC HF Update Class I, Level B) -> rapid pre-discharge initiation + up-titration over first 6 weeks with close clinical/lab/NT-proBNP visits.',
    clinicalManagementImplications:
      'Book structured HF nurse/physician visits at weeks 1, 2, 3, and 6 post-discharge with pre-visit renal/potassium/NT-proBNP panels to reach target GDMT doses safely.',
    examinationPearl:
      'STRONG-HF (2023 ESC HF Update Class I, Level B): Intensive pre-discharge initiation + rapid up-titration of GDMT within 6 weeks with close safety visits cuts 180-day death/HF readmission by 34%!',
    commonExaminationTrap:
      'Delaying GDMT up-titration for 3–6 months after an acute heart failure admission.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-2024-hfref-ecdp', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-strong-hf', 'trial-pioneer-hf'],
    relatedModuleLinks: ['trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1059',
    batchId: 'phase-7a-batch-22',
    title: 'Finerenone in HFmrEF and HFpEF — FINEARTS-HF trial',
    category: 'Heart failure',
    subcategory: 'HFmrEF and HFpEF pharmacotherapy — non-steroidal MRA',
    learningObjective: 'Apply the landmark FINEARTS-HF trial proving that the non-steroidal MRA finerenone significantly reduces worsening heart failure events and cardiovascular death by 16% (RR 0.84) in HFmrEF/HFpEF (LVEF >=40%), with predictable hyperkalaemia monitoring.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '73-year-old woman with HFpEF (LVEF 56%) still experiencing recurrent HF hospitalisations despite empagliflozin and loop diuretics.',
    medicalHistory: 'Hypertension, AF, CKD stage 3a (eGFR 52 mL/min/1.73 m²), serum K+ 4.3 mmol/L, NT-proBNP 1,120 pg/mL.',
    clinicalExamination: 'BP 134/76 mmHg, HR 74 bpm, mild bilateral ankle oedema.',
    clinicalVignette:
      'A 73-year-old woman with symptomatic HFpEF (LVEF 56%, eGFR 52 mL/min/1.73 m², K+ 4.3 mmol/L) has had two HF hospitalisations in the past year despite empagliflozin 10 mg daily and furosemide. Based on the landmark FINEARTS-HF randomised trial (NEJM 2024), which agent demonstrated a statistically significant 16% reduction in total worsening HF events and cardiovascular death across LVEF >=40%?',
    investigations: [
      { label: 'Echo & Labs', value: 'LVEF 56%, LAVI 44 mL/m², eGFR 52 mL/min/1.73 m², K+ 4.3 mmol/L, NT-proBNP 1,120 pg/mL', abnormal: true },
    ],
    options: [
      'Ivabradine 7.5 mg twice daily',
      'Vericiguat 10 mg once daily',
      'Digoxin 250 mcg daily',
      'Finerenone (non-steroidal mineralocorticoid receptor antagonist, 20–40 mg daily depending on eGFR — reduced total worsening HF events and CV death by 16% in FINEARTS-HF, RR 0.84, consistent regardless of background SGLT2 inhibitor use, with monitoring for hyperkalaemia)',
      'Oral isosorbide mononitrate 120 mg daily',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In the landmark FINEARTS-HF RCT (NEJM 2024, n=6,001 patients with HFmrEF or HFpEF, LVEF >=40%), the selective non-steroidal MRA finerenone (up to 20 mg if eGFR <=60 or 40 mg if eGFR >60) significantly reduced the primary composite of total worsening HF events and cardiovascular death by 16% (rate ratio 0.84, p=0.007), driven primarily by an 18% reduction in worsening HF events — with consistent benefit whether or not patients were already taking an SGLT2 inhibitor. Clinicians monitor potassium and eGFR for hyperkalaemia (though hypokalaemia was reduced).',
    incorrectOptionExplanations: {
      '0': 'Ivabradine is indicated only in HFrEF (LVEF <=35%) in sinus rhythm with HR >=70 bpm (SHIFT); this patient has HFpEF and AF.',
      '1': 'Vericiguat (VICTORIA) is indicated in worsening HFrEF (LVEF <45%) and failed to improve outcomes in HFpEF (VITALITY-HFpEF).',
      '2': 'Digoxin does not reduce mortality or HF hospitalisations in HFpEF.',
      '4': 'In NEAT-HFpEF, isosorbide mononitrate actually REDUCED daily physical activity levels in HFpEF.',
    },
    pathophysiology:
      'Mineralocorticoid receptor overactivation drives myocardial fibrosis, endothelial inflammation, and sodium retention in HFmrEF/HFpEF; non-steroidal MRA blockade attenuates profibrotic signalling with less gynaecomastia than spironolactone.',
    clinicalReasoning:
      'HFpEF (LVEF 56%) + eGFR 52 + K+ 4.3 despite SGLT2i -> FINEARTS-HF -> finerenone (non-steroidal MRA) cuts worsening HF events/CV death by 16% (RR 0.84).',
    clinicalManagementImplications:
      'Initiate finerenone 10–20 mg daily (based on eGFR 52) alongside empagliflozin and recheck serum potassium and creatinine within 4 weeks.',
    examinationPearl:
      'FINEARTS-HF (HFmrEF/HFpEF, LVEF >=40%): Finerenone cuts total worsening HF events & CV death by 16% (RR 0.84) — additive to SGLT2 inhibitors (DELIVER / EMPEROR-Preserved)!',
    commonExaminationTrap:
      'Prescribing nitrates (harmful to activity in NEAT-HFpEF) or assuming only SGLT2 inhibitors have positive randomised outcome trials in HFpEF.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-2023-hfpef-ecdp', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-finearts-hf', 'trial-deliver', 'trial-emperor-preserved'],
    relatedModuleLinks: ['trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1060',
    batchId: 'phase-7a-batch-22',
    title: 'HF with improved ejection fraction (HFimpEF) — mandatory continuation of GDMT (TRED-HF principle)',
    category: 'Heart failure',
    subcategory: 'HFimpEF management and relapse prevention',
    learningObjective: 'Apply ACC/AHA and ESC guidance based on TRED-HF establishing that patients with HF with improved EF (HFimpEF: prior LVEF <=40% now >40%) MUST continue guideline-directed medical therapy indefinitely because withdrawal triggers ~40–44% relapse of LV dysfunction within 6 months.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '50-year-old man with prior idiopathic dilated cardiomyopathy (LVEF 26% 18 months ago) whose repeat TTE now shows LVEF 54% and normal NT-proBNP.',
    medicalHistory: 'Completely asymptomatic (NYHA I) on sacubitril/valsartan, carvedilol, spironolactone, and dapagliflozin.',
    clinicalExamination: 'BP 116/72 mmHg, HR 60 bpm, normal exam.',
    clinicalVignette:
      'A 50-year-old man diagnosed 18 months ago with non-ischaemic dilated cardiomyopathy (initial LVEF 26%) is now completely asymptomatic (NYHA I) with recovered LVEF 54%, normal LV dimensions, and normal NT-proBNP (65 pg/mL) on four-pillar GDMT. He asks to stop all his heart failure medications since his heart has "healed". Based on the TRED-HF trial and 2022 AHA/ACC/HFSA & ESC HF guidelines, what should you advise?',
    investigations: [
      { label: 'Follow-Up Echo & Biomarkers', value: 'LVEF improved from 26% to 54%; normal LVEDD; NT-proBNP 65 pg/mL', abnormal: false },
    ],
    options: [
      'Stop all four heart failure medications simultaneously because normalised LVEF equals permanent cure',
      'Discontinue beta-blocker and ARNI immediately and keep furosemide alone',
      'Switch all four medications to aspirin and amlodipine',
      'Repeat cardiac catheterisation and stop GDMT if coronaries are normal',
      'Continue guideline-directed medical therapy INDEFINITELY (Class I recommendation in HFimpEF) because LVEF normalisation represents remission rather than cure, and phased GDMT withdrawal in TRED-HF caused ~40–44% relapse of dilated cardiomyopathy within 6 months',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Heart failure with improved ejection fraction (HFimpEF: baseline LVEF <=40% improving to >40%) represents myocardial REMISSION driven by ongoing neurohormonal blockade, NOT permanent cure. In the randomised TRED-HF trial (Lancet 2019), phased withdrawal of GDMT in asymptomatic patients with recovered DCM (LVEF >=50%, normal LVEDV, normal NT-proBNP) resulted in a 44% relapse rate within just 6 months (versus 0% in those continuing GDMT!). Both the 2022 AHA/ACC/HFSA (Class I, Level B-R) and ESC HF guidelines mandate continuing GDMT indefinitely in HFimpEF.',
    incorrectOptionExplanations: {
      '0': 'Stopping GDMT precipitates rapid recurrent LV dilatation and drop in LVEF in ~44% of patients within 6 months (TRED-HF).',
      '1': 'Loop diuretics do not prevent remodelling relapse; neurohormonal GDMT pillars must be maintained (while unnecessary loop diuretics may be cautiously reduced if euvolaemic).',
      '2': 'Amlodipine and aspirin have no disease-modifying role in non-ischaemic DCM.',
      '3': 'Normal coronaries do not abolish the ~44% relapse risk on stopping GDMT in idiopathic DCM.',
    },
    pathophysiology:
      'Persistent subclinical myocardial gene-expression and ultrastructural abnormalities remain despite reverse remodelling; removing neurohormonal blockade rapidly restores maladaptive sympathetic/RAAS stress.',
    clinicalReasoning:
      'Prior LVEF 26% -> now LVEF 54% (HFimpEF) -> remission, NOT cure -> TRED-HF (44% 6-month relapse on withdrawal!) -> Class I CONTINUE GDMT indefinitely.',
    clinicalManagementImplications:
      'Counsel the patient clearly on the concept of remission vs cure, maintain all disease-modifying GDMT pillars, and continue periodic clinical/echocardiographic surveillance.',
    examinationPearl:
      'HFimpEF (TRED-HF trial): Normalised LVEF is REMISSION, not cure! Withdrawing GDMT causes ~44% relapse within 6 months -> Class I recommendation to CONTINUE GDMT indefinitely!',
    commonExaminationTrap:
      'Stopping beta-blocker, ARNI/ACEi, MRA, or SGLT2 inhibitor once LVEF normalises above 50%.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1061',
    batchId: 'phase-7a-batch-22',
    title: 'Cardiac myosin inhibitors (mavacamten / aficamten) in obstructive HCM — EXPLORER-HCM, VALOR-HCM, and SEQUOIA-HCM',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy — cardiac myosin inhibitor therapy',
    learningObjective: 'Apply 2023 ESC Cardiomyopathy and 2024 AHA/ACC HCM guidelines for selective cardiac myosin inhibitors (mavacamten, aficamten) in symptomatic obstructive HCM refractory to beta-blockers/verapamil, including mandatory LVEF monitoring and withholding if LVEF <50%.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '54-year-old woman with obstructive HCM (resting LVOT gradient 64 mmHg, Valsalva 92 mmHg) remaining NYHA III on maximally tolerated bisoprolol.',
    medicalHistory: 'LVEF 68%, septal wall thickness 22 mm, SAM with moderate MR; declined invasive septal myectomy if a medical option exists.',
    clinicalExamination: 'BP 126/74 mmHg, HR 58 bpm, loud harsh crescendo-decrescendo systolic murmur increasing markedly on standing/Valsalva.',
    clinicalVignette:
      'A 54-year-old woman with obstructive hypertrophic cardiomyopathy (Valsalva LVOT gradient 92 mmHg, LVEF 68%) remains severely symptomatic (NYHA class III) despite maximally tolerated beta-blocker therapy and asks about mavacamten. Based on EXPLORER-HCM, VALOR-HCM, SEQUOIA-HCM, and the 2024 AHA/ACC & 2023 ESC HCM guidelines, which statement regarding cardiac myosin inhibitors is most accurate?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'Asymmetric septal hypertrophy 22 mm; resting LVOT gradient 64 mmHg, Valsalva 92 mmHg; LVEF 68%', abnormal: true },
    ],
    options: [
      'Cardiac myosin inhibitors reduce excessive actin-myosin cross-bridge formation, markedly lower LVOT gradients, improve pVO2/NYHA class, and reduce need for septal reduction therapy (EXPLORER-HCM / VALOR-HCM / SEQUOIA-HCM) — requiring serial echocardiographic LVEF surveillance and temporary interruption if LVEF falls below 50%',
      'Mavacamten increases myocardial contractility and is safe to continue even when LVEF drops to 35%',
      'Cardiac myosin inhibitors are first-line therapy for non-obstructive HCM with reduced LVEF <40%',
      'Mavacamten should routinely be co-prescribed with strong CYP2C19/CYP3A4 inhibitors like omeprazole/clarithromycin without dose adjustment',
      'Cardiac myosin inhibitors completely replace ICD risk stratification in obstructive HCM',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Cardiac myosin inhibitors (mavacamten in EXPLORER-HCM and VALOR-HCM; next-generation shorter half-life aficamten in SEQUOIA-HCM) allosterically inhibit cardiac beta-myosin ATPase, reducing hypercontractile actin-myosin cross-bridging, relieving dynamic LVOT obstruction, improving exercise capacity (pVO2) and NYHA class, and eliminating eligibility for septal reduction therapy in ~82% of patients in VALOR-HCM. Because excessive myosin inhibition can cause reversible systolic dysfunction, mandatory serial TTE LVEF monitoring (REMS / CYP2C19 phenotyping for mavacamten) is required, with temporary drug interruption whenever LVEF falls <50% (and strict avoidance in pregnancy due to teratogenicity).',
    incorrectOptionExplanations: {
      '1': 'Mavacamten reduces hypercontractility and MUST be temporarily interrupted if LVEF drops below 50% (and is contraindicated to start if LVEF <55%).',
      '2': 'Cardiac myosin inhibitors are indicated for symptomatic OBSTRUCTIVE HCM with preserved LVEF (>=55%), NEVER for HFrEF/burnt-out HCM with LVEF <40%.',
      '3': 'Strong CYP2C19/CYP3A4 inhibitors markedly elevate mavacamten levels and increase systolic heart failure risk (strict interaction screening required).',
      '4': 'SCD risk stratification (ESC HCM Risk-SCD / AHA/ACC risk markers) remains completely independent of myosin inhibitor therapy.',
    },
    pathophysiology:
      'Sarcomeric mutations in HCM cause excessive actin-myosin cross-bridge cycling and hypercontractility; selective myosin ATPase inhibition shifts myosin heads into the energy-sparing super-relaxed state, blunting SAM and LVOT obstruction.',
    clinicalReasoning:
      'Symptomatic obstructive HCM (Valsalva 92 mmHg, LVEF 68%) refractory to beta-blocker -> cardiac myosin inhibitor (mavacamten/aficamten, Class I in 2024 AHA/ACC / Class IIa in 2023 ESC) + serial LVEF monitoring (hold if LVEF <50%).',
    clinicalManagementImplications:
      'Check CYP2C19 phenotype/drug interactions, exclude pregnancy, initiate mavacamten with protocolised 4-, 8-, and 12-week TTE LVEF/Valsalva gradient surveillance.',
    examinationPearl:
      'Mavacamten (EXPLORER-HCM, VALOR-HCM) & Aficamten (SEQUOIA-HCM): Class I (2024 AHA/ACC) / IIa (2023 ESC) for symptomatic oHCM refractory to BB/CCB. Start only if LVEF >=55%; HOLD immediately if LVEF <50%!',
    commonExaminationTrap:
      'Continuing mavacamten when LVEF falls below 50% or prescribing it in burnt-out HCM with LVEF <40%.',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-explorer-hcm', 'trial-valor-hcm', 'trial-sequoia-hcm'],
    relatedModuleLinks: ['echo', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1062',
    batchId: 'phase-7a-batch-22',
    title: 'Transthyretin cardiac amyloidosis (ATTR-CM) — mandatory AL exclusion before Tc-99m DPD/PYP diagnosis and vutrisiran (HELIOS-B)',
    category: 'Cardiomyopathies',
    subcategory: 'Cardiac amyloidosis — non-biopsy diagnostic algorithm and TTR silencers',
    learningObjective: 'Enforce the mandatory rule to rule out monoclonal gammopathy (serum free light chains + serum & urine immunofixation) BEFORE making a non-biopsy diagnosis of ATTR-CM via Grade 2–3 bone scintigraphy, and recognise disease-modifying stabilisers (tafamidis — ATTR-ACT) and RNAi silencers (vutrisiran — HELIOS-B).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '77-year-old man with bilateral carpal tunnel history, low-voltage ECG despite 17 mm LV wall thickness, and apical-sparing GLS.',
    medicalHistory: 'Progressive HFpEF (LVEF 52%), spinal stenosis surgery 4 years ago.',
    clinicalExamination: 'BP 112/68 mmHg, HR 76 bpm, elevated JVP, bilateral ankle oedema.',
    clinicalVignette:
      'A 77-year-old man with prior bilateral carpal tunnel release, 17 mm concentric LV wall thickening, low limb-lead QRS voltages, and classic "cherry-on-top" apical-sparing strain undergoes a Tc-99m DPD bone scintigraphy scan showing Perugini Grade 3 myocardial uptake. Before confirming a non-biopsy diagnosis of ATTR cardiac amyloidosis and considering disease-modifying therapy (tafamidis or vutrisiran), which mandatory laboratory panel MUST be negative?',
    investigations: [
      { label: 'Echo & Strain', value: 'IVS 17 mm, LVEF 52%, apical-sparing longitudinal strain ("cherry on top")', abnormal: true },
      { label: 'Tc-99m DPD Scintigraphy', value: 'Perugini Grade 3 cardiac uptake (greater than bone)', abnormal: true },
    ],
    options: [
      'Serum troponin and D-dimer alone',
      'Serum alpha-galactosidase A enzyme activity only',
      'Routine serum protein electrophoresis (SPEP) alone without immunofixation or free light chains',
      'Serum free light-chain (kappa/lambda) ratio PLUS serum AND urine protein immunofixation electrophoresis (SPIE + UPIE) — because up to 20% of AL amyloidosis cases show Grade 2–3 bone scintigraphy uptake and require urgent tissue biopsy and haematologic chemotherapy rather than assuming ATTR',
      '24-hour urinary catecholamines and metanephrines',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'A non-biopsy diagnosis of ATTR cardiac amyloidosis requires BOTH: (1) Perugini Grade 2 or 3 myocardial uptake on Tc-99m DPD/PYP/HMDP scintigraphy (with SPECT confirming myocardial rather than blood-pool uptake), AND (2) complete ABSENCE of a monoclonal protein on ALL THREE tests: serum free light chains (kappa/lambda ratio), serum immunofixation (SPIE), AND urine immunofixation (UPIE) — standard SPEP alone misses ~30% of AL cases! Up to 20% of AL amyloidosis patients have positive Grade 2–3 bone scans; missing AL amyloidosis is rapidly fatal because AL demands immediate haematologic clone-directed chemotherapy. Once AL is excluded, TTR genotyping differentiates wild-type from hereditary ATTR, and disease-modifying therapy (tafamidis in ATTR-ACT; vutrisiran RNAi silencer in HELIOS-B) reduces mortality and CV events.',
    incorrectOptionExplanations: {
      '0': 'Troponin and D-dimer cannot exclude AL monoclonal gammopathy.',
      '1': 'Alpha-galactosidase A screens for Fabry disease, not AL amyloidosis.',
      '2': 'Standard SPEP alone lacks sensitivity (~70%) for light-chain clones; SPIE + UPIE + serum free light chains are ALL mandatory.',
      '4': 'Urinary metanephrines evaluate phaeochromocytoma.',
    },
    pathophysiology:
      'Both AL (immunoglobulin light-chain) and ATTR (misfolded transthyretin) infiltrate the myocardial interstitium; bone tracers bind microcalcifications predominantly in ATTR but cross-react in ~20% of AL hearts.',
    clinicalReasoning:
      'Grade 3 DPD/PYP scan -> NEVER call ATTR without negative ALL-THREE AL screen (serum FLC + SPIE + UPIE)! If any clonal abnormality is present -> haematology + tissue biopsy! Once ATTR confirmed -> TTR genetics + tafamidis (ATTR-ACT) / vutrisiran (HELIOS-B).',
    clinicalManagementImplications:
      'Order serum FLC, SPIE, and UPIE immediately; if all three are normal, confirm ATTR-CM, perform TTR gene sequencing (even in older men!), and initiate disease-modifying therapy.',
    examinationPearl:
      'Non-biopsy ATTR-CM rule (2023 ESC Cardiomyopathies / ASNC-SCMR): Perugini Grade 2–3 bone scan + SPECT PLUS ALL THREE negative monoclonal tests (serum FLC + serum immunofixation + urine immunofixation — NEVER SPEP alone!).',
    commonExaminationTrap:
      'Diagnosing ATTR-CM from a positive PYP/DPD scan without checking SPIE + UPIE + serum free light chains, or relying on standard SPEP alone.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'asnc-scmr-2019-amyloidosis-imaging', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-attr-act', 'trial-helios-b'],
    relatedModuleLinks: ['echo', 'cmr', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1063',
    batchId: 'phase-7a-batch-22',
    title: 'High-risk arrhythmogenic genetic DCM/NDLVC (LMNA, FLNC, RBM20, DSP) — early primary-prevention ICD despite LVEF >35%',
    category: 'Cardiomyopathies',
    subcategory: 'Genetic dilated and non-dilated LV cardiomyopathies — genotype-guided ICD',
    learningObjective: 'Apply the 2023 ESC Cardiomyopathy Guidelines recognising high-risk arrhythmogenic genotypes (LMNA, FLNC truncating, RBM20, TMEM43, PLN, DSP) where primary prevention ICD implantation is indicated at LVEF >35% (e.g., LVEF <50% plus risk factors/LGE or LMNA 5-year risk >=10%).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '42-year-old man with a pathogenic LMNA (lamin A/C) missense/truncating variant, first-degree AV block, and mild LV dysfunction.',
    medicalHistory: 'Father died suddenly at age 46; recent Holter captured 2 runs of asymptomatic non-sustained VT (8 beats at 175 bpm).',
    clinicalExamination: 'BP 118/74 mmHg, HR 62 bpm, NYHA class I.',
    clinicalVignette:
      'A 42-year-old man with a pathogenic truncating LMNA variant has LVEF 44% on CMR with mid-wall septal LGE, first-degree AV block (PR 240 ms) on 12-lead ECG, and asymptomatic NSVT on Holter. His calculated 5-year life-threatening ventricular arrhythmia risk using the validated LMNA risk score is 24% (>=10% threshold). Under the 2023 ESC Cardiomyopathy and 2022 ESC VA/SCD guidelines, what is the most appropriate device decision?',
    investigations: [
      { label: 'Genetics & CMR', value: 'Pathogenic truncating LMNA variant; LVEF 44%; mid-wall septal LGE', abnormal: true },
      { label: 'ECG & Holter', value: 'PR 240 ms (1st-degree AV block); asymptomatic NSVT; LMNA 5-year risk score 24%', abnormal: true },
    ],
    options: [
      'Defer ICD implantation until LVEF falls strictly to <=35% for at least 3 months on GDMT',
      'Implant a subcutaneous ICD (S-ICD) exclusively because conduction disease never progresses in LMNA cardiomyopathy',
      'Start flecainide 100 mg twice daily to suppress NSVT and repeat Holter in 1 year',
      'Perform routine treadmill exercise testing and clear him for high-intensity competitive marathon running',
      'Implant a transvenous primary-prevention ICD (Class IIa) NOW despite LVEF 44% (>35%) — because LMNA cardiomyopathy carries high sudden death risk (5-year risk >=10% with NSVT, LVEF <50%, and AV conduction block), and a transvenous system is preferred over S-ICD due to high risk of progressive high-grade AV block requiring pacing',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'A paradigm shift in the 2023 ESC Cardiomyopathy Guidelines and 2022 ESC VA/SCD Guidelines is GENOTYPE-GUIDED primary prevention ICD stratification in DCM and non-dilated LV cardiomyopathy (NDLVC). High-risk arrhythmogenic genes (LMNA, FLNC, TMEM43, PLN, DSP, RBM20) cause malignant ventricular arrhythmias and sudden death WELL BEFORE LVEF drops to <=35%! In LMNA cardiomyopathy, primary prevention ICD implantation is Class IIa recommended when the validated 5-year risk score is >=10% AND there is NSVT, LVEF <50%, or AV conduction delay. Furthermore, because LMNA causes progressive AV conduction block (PR prolongation -> complete heart block), a transvenous ICD (or CRT-D if pacing burden/LBBB expected) is favoured over a leadless/subcutaneous S-ICD, and high-intensity competitive sports are restricted.',
    incorrectOptionExplanations: {
      '0': 'Waiting for LVEF <=35% in LMNA cardiomyopathy with AV block and NSVT exposes the patient to a high risk of preventable sudden arrhythmic death.',
      '1': 'LMNA characteristically causes progressive AV block requiring bradycardia pacing, making S-ICD unsuitable because it cannot deliver chronic anti-bradycardia pacing.',
      '2': 'Class IC sodium-channel blockers like flecainide are pro-arrhythmic and contraindicated in structural cardiomyopathy with LGE.',
      '3': 'High-intensity competitive exercise accelerates disease progression and arrhythmias in LMNA cardiomyopathy and is contraindicated (Class III).',
    },
    pathophysiology:
      'Nuclear envelope lamin A/C deficiency induces early septal myocardial fibrosis involving both the conduction system (AV block) and ventricular myocardium (re-entrant VT/VF) even while global LVEF remains 40–50%.',
    clinicalReasoning:
      'LMNA + LVEF 44% + PR 240 ms + NSVT + 5-yr risk 24% (>=10%) -> 2023 ESC Cardiomyopathy Class IIa primary-prevention TRANSVENOUS ICD NOW (not waiting for LVEF <=35%; avoid S-ICD due to progressive AV block; restrict competitive sports!).',
    clinicalManagementImplications:
      'Implant a transvenous ICD (considering CRT-D if significant RV pacing is anticipated), initiate HFrEF/HFmrEF GDMT, restrict vigorous competitive exercise, and perform cascade genetic screening of first-degree relatives.',
    examinationPearl:
      '2023 ESC Cardiomyopathies genotype-guided ICD (at LVEF >35%!): LMNA, FLNC, DSP, PLN, TMEM43, RBM20! In LMNA, 5-year risk >=10% + NSVT/LVEF <50%/AV block = Class IIa TRANSVENOUS ICD (avoid S-ICD because of progressive AV block; avoid vigorous competitive sports!).',
    commonExaminationTrap:
      'Applying the generic LVEF <=35% cut-off to a pathogenic LMNA carrier with AV block and NSVT, or implanting an S-ICD despite conduction system disease.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'ecg', 'guidelines'],
  }),
];
