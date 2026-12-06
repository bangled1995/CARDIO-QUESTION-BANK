/**
 * Phase 7A General Cardiology Question Bank — Batch 14A (GC-0651 to GC-0663)
 * Categories: Acute coronary syndromes (3), Chronic coronary syndromes (2),
 * Heart failure (2), Cardiomyopathies (3), Arrhythmias (3).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_14A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0651',
    batchId: 'phase-7a-batch-14',
    title: 'Spontaneous coronary artery dissection (SCAD): conservative management vs PCI and FMD screening',
    category: 'Acute coronary syndromes',
    subcategory: 'Non-atherosclerotic ACS and SCAD',
    learningObjective: 'Recognize spontaneous coronary artery dissection (SCAD) in young/middle-aged women without traditional risk factors, favour conservative medical management (beta-blockers, BP control) over routine PCI when flow is preserved and patient is stable, and screen head-to-pelvis for fibromuscular dysplasia (FMD).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '43-year-old woman presenting with NSTEMI after severe emotional stress, with long diffuse smooth mid-to-distal LAD narrowing.',
    medicalHistory: 'Migraines, no hypertension, no diabetes, non-smoker, normal lipid panel; hs-cTnI 2,400 ng/L.',
    clinicalExamination: 'BP 118/72 mmHg, HR 76 bpm, chest pain now resolved, normal heart sounds.',
    clinicalVignette:
      'A 43-year-old woman with a history of migraines and no traditional cardiovascular risk factors presents with acute chest pain after severe emotional stress. ECG shows anterior T-wave inversions and hs-cTnI peaks at 2,400 ng/L. Urgent coronary angiography reveals a long, smooth, diffuse tubular narrowing (>30 mm) of the mid-to-distal LAD with TIMI 3 flow and completely normal remaining vessels—characteristic of Type 2 spontaneous coronary artery dissection (SCAD). She is now haemodynamically stable and pain-free. What is the most appropriate management strategy?',
    investigations: [
      { label: 'Coronary Angiogram', value: 'Long smooth diffuse mid-to-distal LAD narrowing (>30 mm) with TIMI 3 flow (Type 2 SCAD); other vessels normal', abnormal: true },
      { label: 'Biomarkers & Echo', value: 'hs-cTnI 2,400 ng/L; mild apical hypokinesia, LVEF 54%', abnormal: true },
    ],
    options: [
      'Manage conservatively with inpatient monitoring (3–5 days), beta-blocker therapy to reduce arterial shear stress and recurrent SCAD, strict BP control, and head-to-pelvis CT/MR angiography to screen for fibromuscular dysplasia (FMD), reserving PCI strictly for ongoing ischaemia, left main involvement, or haemodynamic instability',
      'Perform immediate multi-stent PCI of the entire mid-to-distal LAD to prevent haematoma propagation',
      'Administer intravenous tenecteplase to dissolve the intramural haematoma',
      'Start lifelong triple antithrombotic therapy (aspirin, ticagrelor, and rivaroxaban)',
      'Perform emergency CABG with left internal mammary artery grafting immediately despite TIMI 3 flow',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In haemodynamically stable patients with SCAD who have preserved coronary flow (TIMI 3) and no left main or ongoing refractory ischaemia, CONSERVATIVE MANAGEMENT is strongly preferred (2023 ESC ACS Guidelines) because >80–90% of SCAD vessels heal spontaneously within weeks to months, whereas PCI in SCAD carries very high technical failure rates (~30–50%), iatrogenic catheter dissection, and longitudinal propagation of the intramural haematoma. Beta-blocker therapy and strict hypertension control reduce recurrent SCAD risk, and comprehensive head-to-pelvis vascular imaging (CTA/MRA) is recommended because extra-coronary arteriopathies—especially fibromuscular dysplasia (FMD)—coexist in >50% of SCAD patients.',
    incorrectOptionExplanations: {
      '1': 'PCI in fragile dissected SCAD vessels carries high rates of wire entry into the false lumen, intramural haematoma propagation, abrupt occlusion, and late stent malapposition once the haematoma resorbs.',
      '2': 'Thrombolysis is contraindicated in SCAD because it propagates intramural bleeding and causes coronary rupture or extension.',
      '3': 'Aggressive triple antithrombotic therapy worsens intramural haematoma bleeding without benefit in non-stented SCAD.',
      '4': 'Emergency CABG is reserved for left main/proximal multivessel SCAD with refractory ischaemia or failed PCI; long-term graft patency is poor once the native vessel heals spontaneously.',
    },
    pathophysiology:
      'Intramural haematoma within the tunica media (with or without an intimal tear) compresses the true coronary lumen; spontaneous resorption restores luminal calibre over 1–3 months.',
    clinicalReasoning:
      'Young woman + migraine + stress + Type 2 SCAD (diffuse mid-distal LAD, TIMI 3, pain-free) -> Conservative management + beta-blocker + FMD head-to-pelvis screening; AVOID unnecessary PCI and fibrinolysis!',
    clinicalManagementImplications:
      'Monitor in hospital for 3–5 days because early recurrent dissection/propagation peaks in the first week; advise against future high-intensity isometric straining and oestrogen-containing contraceptives.',
    examinationPearl:
      'SCAD 4 Exam Rules: (1) Stable + TIMI 3 + non-LM = CONSERVATIVE therapy (heals spontaneously; PCI propagates haematoma!). (2) NEVER give thrombolysis! (3) Beta-blockers reduce recurrent SCAD! (4) Screen head-to-pelvis for Fibromuscular Dysplasia (FMD, >50%)!',
    commonExaminationTrap:
      'Stenting a stable mid-to-distal LAD SCAD with TIMI 3 flow or failing to screen for fibromuscular dysplasia.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['angio', 'ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0652',
    batchId: 'phase-7a-batch-14',
    title: 'Post-MI acute ventricular septal rupture vs papillary muscle rupture: bedside haemodynamic differentiation',
    category: 'Acute coronary syndromes',
    subcategory: 'Mechanical complications of myocardial infarction',
    learningObjective: 'Distinguish acute post-MI ventricular septal rupture (holosystolic parasternal murmur + palpable thrill + ≥7% O2 saturation step-up from RA to RV on PA catheter) from acute papillary muscle rupture (severe pulmonary oedema, giant PAWP v-waves, NO right heart O2 step-up).',
    difficulty: 'Advanced',
    questionType: 'Complication recognition',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '71-year-old man 4 days after a late-presenting anterior STEMI developing abrupt shock and a new harsh murmur.',
    medicalHistory: 'Presented 18 hours after anterior MI onset; PCI performed to occluded mid-LAD; suddenly deteriorated on Day 4.',
    clinicalExamination: 'BP 76/48 mmHg, HR 122 bpm, harsh grade 4/6 holosystolic murmur loudest at left lower sternal border WITH a palpable precordial thrill, elevated JVP.',
    clinicalVignette:
      'A 71-year-old man who presented late (18 hours) with an anterior STEMI develops sudden cardiogenic shock on Day 4. Examination reveals a new harsh grade 4/6 holosystolic murmur loudest at the left lower sternal border accompanied by a palpable thrill. Emergent bedside pulmonary artery catheterisation reveals: RA saturation 56%, RV saturation 78%, PA saturation 79%, PAWP 24 mmHg with modest v-waves, and cardiac index 1.6 L/min/m². What is the diagnosis and immediate haemodynamic bridge before surgical/transcatheter repair?',
    investigations: [
      { label: 'PA Catheter Oximetry', value: 'RA O2 sat 56% -> RV O2 sat 78% (+22% step-up!) -> PA O2 sat 79%', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 76/48 mmHg, PAWP 24 mmHg, CI 1.6 L/min/m²', abnormal: true },
    ],
    options: [
      'Acute posteromedial papillary muscle rupture; avoid afterload reduction and administer high-dose phenylephrine',
      'Subacute LV free wall rupture with pseudoaneurysm; start beta-blocker monotherapy',
      'Acute ischaemic ventricular septal rupture (VSR); initiate urgent afterload reduction (if BP permits) and mechanical circulatory support (IABP / VA-ECMO) as a bridge to Heart Team surgical/transcatheter closure',
      'Acute severe right ventricular infarction; treat solely with 3 L rapid normal saline boluses',
      'Dressler post-myocardial infarction pericarditis; start high-dose ibuprofen and colchicine',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A new harsh left lower sternal border holosystolic murmur with a palpable thrill 3–5 days after a late-presenting STEMI plus a massive oxygen saturation step-up from the right atrium (56%) to the right ventricle (78%, +22% step-up) is pathognomonic for ACUTE VENTRICULAR SEPTAL RUPTURE (VSR). Unlike routine STEMI shock (where IABP is Class III), mechanical complications (VSR and acute papillary muscle rupture) ARE an accepted Class IIa indication for IABP (or VA-ECMO/Impella bridge) to reduce LV afterload, decrease the left-to-right shunt fraction, and stabilise end-organ perfusion while the Heart Team plans urgent/delayed surgical or transcatheter closure.',
    incorrectOptionExplanations: {
      '0': 'Papillary muscle rupture causes giant v-waves on PAWP (>40–50 mmHg) and flash pulmonary oedema WITHOUT an RA-to-RV oxygen saturation step-up; moreover, phenylephrine increases SVR and dramatically worsens both MR and VSR shunting!',
      '1': 'Free wall rupture causes haemopericardium, electromechanical dissociation/tamponade, and no intracardiac O2 step-up.',
      '3': 'RV infarction does not produce a holosystolic murmur with thrill or an RA-to-RV O2 step-up; large fluid boluses worsen VSR overload.',
      '4': 'Dressler syndrome occurs weeks after MI with pleuritic pain and rub, not acute shock with a +22% RV oxygen step-up.',
    },
    pathophysiology:
      'Transmural septal necrosis creates an acute left-to-right ventricular shunt whose volume increases directly with systemic vascular resistance (SVR); reducing LV afterload shifts blood forward into the aorta instead of across the defect.',
    clinicalReasoning:
      'Day 4 late-STEMI shock + LLSB murmur with thrill + RA (56%) -> RV (78%) O2 step-up = Acute VSR -> Afterload reduction + IABP/MCS bridge -> Heart Team repair!',
    clinicalManagementImplications:
      'Avoid pure alpha-agonists (phenylephrine) because raising SVR forces more blood across the septal defect into the RV and worsens shock.',
    examinationPearl:
      'Post-MI Mechanical Complications Differentiator: VSR = LLSB murmur + THRILL + RA->RV O2 step-up! Papillary Muscle Rupture = Posteromedial (single PDA supply!) + flash pulmonary oedema + GIANT PAWP v-waves + NO O2 step-up! BOTH benefit from IABP (the ONE place IABP still shines in STEMI shock)!',
    commonExaminationTrap:
      'Confusing papillary muscle rupture (no O2 step-up) with VSR (large RA-to-RV O2 step-up), or giving pure vasoconstrictors like phenylephrine that worsen the shunt.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0653',
    batchId: 'phase-7a-batch-14',
    title: 'ESC 2023 ACS: routine P2Y12 pretreatment NOT recommended in NSTEMI with early (<24 h) invasive strategy',
    category: 'Acute coronary syndromes',
    subcategory: 'NSTEMI antithrombotic timing and P2Y12 pretreatment',
    learningObjective: 'Apply the 2023 ESC ACS Class III recommendation against routine upfront P2Y12 inhibitor pretreatment in NSTE-ACS patients planned for an early invasive coronary angiography strategy (<24 hours), administering prasugrel or ticagrelor in the cath lab once coronary anatomy is defined.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '65-year-old man presenting with high-risk NSTEMI scheduled for coronary angiography in 6 hours.',
    medicalHistory: 'Hypertension, diabetes mellitus, GRACE score 148, lateral ST depression 2 mm, hs-cTnT 420 ng/L; already received aspirin 300 mg and fondaparinux.',
    clinicalExamination: 'BP 134/78 mmHg, HR 82 bpm, chest pain subsided after IV nitrates, Killip class I.',
    clinicalVignette:
      'A 65-year-old diabetic man presents with a high-risk NSTEMI (2 mm lateral ST depression, hs-cTnT 420 ng/L, GRACE score 148). He has received loading-dose aspirin and anticoagulation, and coronary angiography is scheduled for 6 hours from admission. His diabetes raises the possibility of complex left main or 3-vessel disease requiring urgent CABG. Under the 2023 ESC ACS guidelines, what is the recommended timing for P2Y12 receptor inhibitor loading?',
    investigations: [
      { label: 'Risk Profile', value: 'NSTEMI, GRACE 148, lateral ST depression 2 mm, angiography scheduled in 6 hours (<24 h)', abnormal: true },
    ],
    options: [
      'Load prasugrel 60 mg immediately in the emergency department before coronary angiography',
      'Load ticagrelor 180 mg immediately in the emergency department in all NSTEMI patients regardless of cath timing',
      'Load clopidogrel 600 mg plus abciximab immediately before angiography',
      'Withhold routine upfront P2Y12 pretreatment before angiography (Class III) when early invasive angiography (<24 h) is planned; administer prasugrel (preferred over ticagrelor for PCI per ISAR-REACT 5) or ticagrelor in the catheterisation laboratory once coronary anatomy confirms PCI rather than CABG',
      'Withhold both aspirin and P2Y12 inhibitors until after stent deployment',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Based on ACCOAST (prasugrel pretreatment increased major bleeding with zero ischaemic benefit) and the SWEDEHEART/DUBIUS analyses, the 2023 ESC ACS Guidelines issue a Class III, Level A recommendation AGAINST routine P2Y12 receptor inhibitor pretreatment in NSTE-ACS patients in whom coronary anatomy is unknown and an early invasive strategy (<24 hours) is planned. Waiting until the diagnostic angiogram defines anatomy avoids delaying urgent CABG or causing excess surgical/access bleeding in patients with non-obstructive CAD, aortic dissection, or 3-vessel/left main surgical disease — and allows selecting prasugrel (Class IIa preferred over ticagrelor in NSTE-ACS proceeding to PCI per ISAR-REACT 5!).',
    incorrectOptionExplanations: {
      '0': 'Prasugrel pretreatment prior to knowing coronary anatomy in NSTE-ACS is strictly Class III (ACCOAST trial: doubled TIMI major bleeding with zero MACE reduction).',
      '1': 'Routine upfront ticagrelor pretreatment before early (<24 h) NSTEMI angiography is also NOT recommended (Class III) under 2023 ESC ACS guidelines.',
      '2': 'Routine upstream GP IIb/IIIa inhibitor (abciximab) plus clopidogrel before angiography is Class III (excess bleeding).',
      '4': 'Aspirin loading IS given immediately at ACS presentation (Class I); only the P2Y12 inhibitor is deferred until angiography when early (<24 h) cath is planned.',
    },
    pathophysiology:
      'Potent irreversible/reversible P2Y12 blockade prior to angiography increases peri-procedural and CABG haemorrhage without reducing pre-catheterisation ischaemic events during a short <24-hour window.',
    clinicalReasoning:
      'NSTEMI + early invasive cath planned (<24 h) -> Aspirin + anticoagulant NOW, NO routine upstream P2Y12 pretreatment (Class III) -> Define anatomy -> Load prasugrel (or ticagrelor) on the table if PCI!',
    clinicalManagementImplications:
      'Note the nuance: if invasive angiography will be DELAYED >24 hours in NSTE-ACS (and bleeding risk is low), P2Y12 pretreatment may be considered (Class IIb, ticagrelor or clopidogrel — NEVER prasugrel before anatomy!).',
    examinationPearl:
      '2023 ESC NSTEMI P2Y12 Rules: Early cath (<24 h) = NO routine P2Y12 pretreatment (Class III)! NEVER give Prasugrel before knowing coronary anatomy (ACCOAST)! Once PCI confirmed -> Prasugrel preferred over Ticagrelor (Class IIa, ISAR-REACT 5)!',
    commonExaminationTrap:
      'Loading prasugrel or ticagrelor in the emergency department before a 6-hour NSTEMI angiogram.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0654',
    batchId: 'phase-7a-batch-14',
    title: 'ESC 2024 CCS risk-factor-weighted clinical likelihood (RF-CL) and CACS-CL diagnostic pathway',
    category: 'Chronic coronary syndromes',
    subcategory: 'Pre-test probability and diagnostic test selection',
    learningObjective: 'Apply the 2024 ESC Chronic Coronary Syndromes Risk-Factor-Weighted Clinical Likelihood (RF-CL) model: very low (≤5%) defers testing, low-to-moderate (>5–50%) prefers CCTA (or CACS adjustment for >5–15%), moderate-to-high (>15–85%) uses functional stress imaging or CCTA, and very high (>85%) proceeds to invasive coronary angiography.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '52-year-old woman with atypical exertional chest discomfort and 1 cardiovascular risk factor (RF-CL 12%).',
    medicalHistory: 'Hypertension; non-smoker, no diabetes, no family history; resting ECG normal with interpretable ST segments; normal exercise capacity.',
    clinicalExamination: 'BP 132/78 mmHg, HR 70 bpm, BMI 25 kg/m², normal physical examination.',
    clinicalVignette:
      'A 52-year-old woman with well-controlled hypertension presents with 2 months of intermittent exertional chest discomfort relieved by rest. Her 12-lead ECG and resting echocardiogram (LVEF 62%) are normal. Using the 2024 ESC Chronic Coronary Syndromes Risk-Factor-Weighted Clinical Likelihood (RF-CL) model, her clinical likelihood of obstructive CAD is calculated at 12% (low-to-moderate likelihood, >5% to 50%). Under the 2024 ESC CCS guidelines, which diagnostic approach is most appropriate?',
    investigations: [
      { label: '2024 ESC RF-CL Model', value: 'Calculated clinical likelihood of obstructive CAD = 12% (low-to-moderate >5–50%)', abnormal: false },
      { label: 'Baseline Workup', value: 'Normal resting ECG, LVEF 62%, eGFR 86 mL/min/1.73m²', abnormal: false },
    ],
    options: [
      'Proceed directly to invasive coronary angiography with FFR because any exertional chest pain requires invasive exclusion of CAD',
      'Use coronary CT angiography (CCTA) as the preferred anatomical rule-out test (Class I), or consider coronary artery calcium scoring (CACS-CL) first to reclassify patients in the >5–15% range downward to ≤5% if CAC = 0',
      'Perform exercise treadmill ECG testing as the highest-sensitivity Class I first-line test to rule out obstructive CAD',
      'Order a single resting serum troponin and discharge permanently if negative',
      'Start empirical dual antiplatelet therapy (aspirin + ticagrelor) for 12 months without diagnostic testing',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'The 2024 ESC Chronic Coronary Syndromes Guidelines replaced the old symptom-only Diamond-Forrester table with the Risk-Factor-Weighted Clinical Likelihood (RF-CL) model (incorporating age, sex, symptom score 0–3, plus count of risk factors). For low-to-moderate likelihood (>5–50%), CORONARY CT ANGIOGRAPHY (CCTA) is Class I preferred to rule out obstructive CAD and detect non-obstructive atherosclerosis. Furthermore, in the low >5–15% zone, adding a coronary artery calcium score (CACS-CL) can reclassify ~50% of patients (if CAC = 0) down to very low likelihood (≤5%), safely deferring further testing (Class IIa).',
    incorrectOptionExplanations: {
      '0': 'Direct invasive coronary angiography is reserved for very high clinical likelihood (>85%), severe refractory angina, or high-risk non-invasive findings.',
      '2': 'Exercise ECG has poor diagnostic sensitivity (~58%), particularly in women, and is no longer a Class I primary diagnostic test to rule in/out obstructive CAD when CCTA or stress imaging is available.',
      '3': 'Chronic stable angina does not elevate resting troponin; a normal troponin rules out acute MI, not chronic obstructive CAD.',
      '4': 'DAPT with ticagrelor is not indicated for undiagnosed low-probability chest pain.',
    },
    pathophysiology:
      'High negative predictive value (>95–98%) makes CCTA ideal in low-to-moderate likelihood populations, while CACS = 0 sharply lowers the post-test probability of flow-limiting stenosis.',
    clinicalReasoning:
      '2024 ESC CCS RF-CL 12% (>5–50%, specifically >5–15% low zone) -> CCTA (Class I) to rule out obstructive CAD (or CACS-CL adjustment to reclassify to ≤5% if CAC = 0)!',
    clinicalManagementImplications:
      'If CCTA excludes obstructive CAD but reveals non-obstructive plaque, initiate preventive statin and lifestyle risk reduction; if persistent angina occurs despite non-obstructive CAD, evaluate for ANOCA/INOCA.',
    examinationPearl:
      '2024 ESC CCS Clinical Likelihood (RF-CL) Zones: ≤5% = Defer testing! >5–15% = CACS-CL can reclassify down if CAC=0, else CCTA! >5–50% = CCTA preferred (Class I)! >15–85% = Functional stress imaging (Class I)! >85% = Direct Invasive Angiography!',
    commonExaminationTrap:
      'Ordering an exercise ECG treadmill test as first-line diagnostic exclusion of CAD in a woman with 12% RF-CL instead of CCTA or CACS-CL.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2021-chest-pain', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0655',
    batchId: 'phase-7a-batch-14',
    title: 'ANOCA/INOCA endotyping: acetylcholine provocation for coronary vasospasm vs CFR/IMR for microvascular dysfunction',
    category: 'Chronic coronary syndromes',
    subcategory: 'ANOCA / INOCA and invasive coronary function testing',
    learningObjective: 'Distinguish ANOCA/INOCA endotypes on invasive coronary function testing (2024 ESC CCS / 2020 EAPCI consensus): structural CMD (CFR <2.0–2.5 + IMR ≥25) treated with beta-blockers/ACEi/statins vs epicardial/microvascular vasospasm (acetylcholine spasm + angina + ECG shift) treated with CCBs and nitrates while AVOIDING non-selective beta-blockers.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '56-year-old woman with recurrent nocturnal resting chest pain and normal epicardial coronary arteries undergoing invasive coronary function testing.',
    medicalHistory: 'Smoker, episodes of severe squeezing chest pain at 04:00 AM relieved within 3 minutes by sublingual nitroglycerin; CCTA and invasive angiography show no obstructive CAD.',
    clinicalExamination: 'BP 122/74 mmHg, HR 68 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 56-year-old woman who smokes presents with recurrent nocturnal resting chest pain relieved rapidly by sublingual nitroglycerin. Invasive coronary angiography shows smooth non-obstructive arteries. Adenosine physiological testing yields FFR 0.94, CFR 3.2 (normal), and IMR 14 (normal). Intracoronary acetylcholine (100 µg) reproduces her exact chest pain, induces 2.5 mm anterior ST-segment elevation, and causes 95% focal constriction of the mid-LAD that resolves immediately with intracoronary nitroglycerin. Which endotype is diagnosed and which medication must be AVOIDED?',
    investigations: [
      { label: 'Adenosine Physiology', value: 'FFR 0.94, CFR 3.2 (normal ≥2.5), IMR 14 (normal <25)', abnormal: false },
      { label: 'Acetylcholine Provocation', value: 'Reproducible chest pain + 2.5 mm ST elevation + 95% mid-LAD spasm reversed by IC NTG', abnormal: true },
    ],
    options: [
      'Structural coronary microvascular dysfunction (CMD); start high-dose propranolol and stop nitroglycerin',
      'Normal physiological acetylcholine response; reassure and stop all anti-anginal drugs',
      'Mixed atherosclerotic obstructive CAD; stent the mid-LAD vasospastic segment immediately',
      'Epicardial vasospastic angina (Prinzmetal/variant angina); initiate calcium channel blocker (diltiazem/amlodipine) + long-acting nitrates + smoking cessation, and AVOID non-selective beta-blockers (e.g., propranolol) and high-dose aspirin',
      'Microvascular spasm without epicardial involvement; treat with ivabradine monotherapy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'COVADIS diagnostic criteria for EPICARDIAL VASOSPASTIC ANGINA are all met: (1) reproduction of usual angina, (2) ischaemic ECG changes (2.5 mm ST elevation), and (3) ≥90% epicardial coronary vasoconstriction on intracoronary acetylcholine, reversible with nitroglycerin—while normal CFR (3.2) and IMR (14) exclude structural microvascular dysfunction. Under the 2024 ESC CCS Guidelines (Class I), first-line therapy is strict SMOKING CESSATION plus CALCIUM CHANNEL BLOCKERS (non-DHP diltiazem/verapamil or DHP amlodipine/nifedipine, often high-dose or dual CCB) and long-acting nitrates (or nicorandil). NON-SELECTIVE BETA-BLOCKERS (e.g., propranolol) MUST BE AVOIDED (Class III) because beta-2 blockade leaves alpha-1 adrenergic vasoconstriction unopposed and precipitates severe refractory coronary spasm!',
    incorrectOptionExplanations: {
      '0': 'CFR 3.2 and IMR 14 are completely normal, excluding structural microvascular dysfunction; non-selective beta-blockers worsen epicardial vasospasm.',
      '1': '95% focal constriction with 2.5 mm ST elevation and angina is a strongly positive diagnostic vasospasm test.',
      '2': 'Stenting focal vasospasm in the absence of fixed obstructive stenosis fails because spasm migrates to stent edges or other arteries.',
      '4': 'Microvascular spasm shows angina + ischaemic ECG shifts on acetylcholine with <90% epicardial constriction; here there is 95% epicardial spasm.',
    },
    pathophysiology:
      'Vascular smooth muscle hyperreactivity (Rho-kinase activation) and endothelial nitric oxide deficiency trigger intense focal epicardial spasm, classically in the early morning hours; beta-2 receptor blockade exacerbates alpha-mediated constriction.',
    clinicalReasoning:
      'Nocturnal angina + Normal CFR/IMR + Acetylcholine 95% LAD spasm + ST elevation + angina -> Epicardial Vasospastic Angina -> CCBs + Nitrates + Quit smoking; AVOID non-selective beta-blockers!',
    clinicalManagementImplications:
      'The CorMicA trial proved that stratified medical therapy guided by invasive coronary function testing (CFR/IMR + acetylcholine) significantly improves angina and quality of life in ANOCA patients.',
    examinationPearl:
      'ANOCA Endotyping (CorMicA / 2024 ESC CCS): (1) Structural CMD = CFR <2.0–2.5 + IMR ≥25 -> Beta-blockers, ACEi, Statins, Ranolazine. (2) Epicardial Spasm = ACh ≥90% spasm + ECG + angina -> CCBs + Nitrates + Stop Smoking (AVOID non-selective beta-blockers!)!',
    commonExaminationTrap:
      'Prescribing propranolol or stenting the vasospastic coronary segment in epicardial vasospastic angina.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2020-inoca-consensus', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['angio', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0656',
    batchId: 'phase-7a-batch-14',
    title: 'STRONG-HF rapid GDMT initiation and uptitration strategy prior to and immediately after acute HF discharge',
    category: 'Heart failure',
    subcategory: 'Acute heart failure discharge and rapid GDMT optimisation',
    learningObjective: 'Apply the 2023 ESC Heart Failure Focused Update Class I, Level B recommendation (based on STRONG-HF) for intensive pre-discharge initiation and rapid 2-week uptitration of oral GDMT with structured clinical/biomarker/renal follow-up visits within 6 weeks of acute heart failure hospitalisation.',
    difficulty: 'Foundation',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '66-year-old man recovering from acute decompensated HFrEF (LVEF 30%) who is now euvolaemic prior to hospital discharge.',
    medicalHistory: 'Newly diagnosed non-ischaemic HFrEF; decongested with IV furosemide; BP 118/72 mmHg, HR 78 bpm, K+ 4.3 mmol/L, eGFR 58 mL/min/1.73m².',
    clinicalExamination: 'Euvolaemic, clear lungs, JVP normal, no peripheral oedema.',
    clinicalVignette:
      'A 66-year-old man admitted with acute decompensated heart failure (LVEF 30%) is now clinically euvolaemic off intravenous diuretics, with BP 118/72 mmHg, HR 78 bpm, K+ 4.3 mmol/L, and eGFR 58 mL/min/1.73m². He is currently taking low-dose bisoprolol 2.5 mg and furosemide 40 mg daily. Under the 2023 ESC Heart Failure Focused Update (incorporating the STRONG-HF trial), what is the recommended strategy for optimising his oral heart failure medical therapy?',
    investigations: [
      { label: 'Pre-Discharge Status', value: 'Euvolaemic, BP 118/72 mmHg, HR 78 bpm, K+ 4.3 mmol/L, eGFR 58 mL/min/1.73m²', abnormal: false },
      { label: 'Echocardiogram', value: 'LVEF 30%, dilated LV', abnormal: true },
    ],
    options: [
      'Delay starting ARNI/ACEi, MRA, and SGLT2i for 3 months after discharge until he is reviewed in a routine outpatient clinic',
      'Initiate and uptitrate one drug class to 100% target dose over 6 months before adding the next drug class',
      'Initiate evidence-based oral HFrEF therapies (ARNI/ACEi, beta-blocker, MRA, and SGLT2 inhibitor) BEFORE hospital discharge and rapidly uptitrate toward target doses with close follow-up visits (checking symptoms, BP, HR, K+, creatinine, and NT-proBNP) over the first 6 weeks (Class I, Level B)',
      'Stop bisoprolol at discharge until NT-proBNP completely normalizes below 125 ng/L',
      'Prescribe high-dose oral digoxin and loop diuretics alone during the first 6 weeks post-discharge',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In the STRONG-HF trial (terminated early for overwhelming efficacy), an intensive strategy of initiating all major oral HF drug classes to at least half-target doses BEFORE discharge and rapidly uptitrating toward 100% target doses within 2 weeks—paired with mandatory safety visits at 1, 2, 3, and 6 weeks monitoring clinical congestion, BP, HR, K+, creatinine, and NT-proBNP—reduced 180-day all-cause death or HF readmission by 34% (15.2% vs 23.3%, risk difference −8.1%). Consequently, the 2023 ESC Heart Failure Focused Update gave this rapid pre-discharge initiation and 6-week close follow-up strategy a Class I, Level B recommendation!',
    incorrectOptionExplanations: {
      '0': 'The first 30–60 days after acute HF discharge represent the highest-risk "vulnerable phase"; delaying GDMT initiation leads to high early readmission and mortality.',
      '1': 'Slow historical sequential single-drug titration over 6–12 months is obsolete; simultaneous low-dose initiation of all 4 pillars with rapid uptitration is superior.',
      '3': 'Discontinuing beta-blockers at discharge in stable euvolaemic HFrEF increases mortality and readmission.',
      '4': 'Digoxin and loop diuretics relieve symptoms/congestion but do not reduce mortality; quadruple neurohormonal/metabolic GDMT is essential.',
    },
    pathophysiology:
      'Early comprehensive neurohormonal blockade (RAAS, sympathetic, aldosterone, SGLT2) during the post-hospitalisation vulnerable phase blunts maladaptive remodelling and recurrent volume retention.',
    clinicalReasoning:
      'Acute HFrEF now euvolaemic prior to discharge (BP 118/72, K+ 4.3, eGFR 58) -> Start all 4 GDMT pillars pre-discharge + rapid uptitration + structured 1–6 week safety visits (STRONG-HF, Class I Level B)!',
    clinicalManagementImplications:
      'Even a modest early drop in eGFR (up to ~15–30%) after starting SGLT2i or RAASi/ARNI is haemodynamic and expected — do NOT reflexively discontinue life-saving GDMT unless creatinine doubles or refractory hyperkalaemia/symptomatic hypotension occurs.',
    examinationPearl:
      'STRONG-HF (2023 ESC HF Update, Class I Level B): Start oral GDMT BEFORE discharge + rapid uptitration to target doses + mandatory follow-up visits during the first 6 weeks -> 34% reduction in 180-day death or HF readmission!',
    commonExaminationTrap:
      'Deferring ARNI/MRA/SGLT2i initiation to an outpatient visit 3 months after an acute HF admission.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-2024-hfref-ecdp', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0657',
    batchId: 'phase-7a-batch-14',
    title: 'Intravenous iron repletion (ferric carboxymaltose / ferric derisomaltose) in symptomatic HFrEF/HFmrEF',
    category: 'Heart failure',
    subcategory: 'Comorbidities and iron deficiency in heart failure',
    learningObjective: 'Apply the 2023 ESC Heart Failure Focused Update criteria for iron deficiency in HFrEF/HFmrEF (ferritin <100 ng/mL, OR ferritin 100–299 ng/mL with TSAT <20%) and treat with INTRAVENOUS iron (ferric carboxymaltose or ferric derisomaltose — Class I for symptoms/QoL, Class IIa for HF hospitalisations; ORAL iron is ineffective per IRONOUT-HF).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '69-year-old woman with symptomatic HFrEF (NYHA III, LVEF 34%) without anaemia, ferritin 142 ng/mL, and TSAT 14%.',
    medicalHistory: 'Ischaemic HFrEF on quadruple GDMT; persistent NYHA III fatigue and dyspnoea; haemoglobin 12.6 g/dL (non-anaemic).',
    clinicalExamination: 'BP 114/68 mmHg, HR 66 bpm, clinically euvolaemic.',
    clinicalVignette:
      'A 69-year-old woman with ischaemic HFrEF (LVEF 34%) remains in NYHA class III despite optimal quadruple therapy (sacubitril/valsartan, carvedilol, eplerenone, dapagliflozin). Routine iron studies show haemoglobin 12.6 g/dL (normal), serum ferritin 142 ng/mL, and transferrin saturation (TSAT) 14%. Under the 2023 ESC Heart Failure Focused Update, what is the most appropriate next step?',
    investigations: [
      { label: 'Iron Profile', value: 'Haemoglobin 12.6 g/dL (normal), Ferritin 142 ng/mL (100–299), TSAT 14% (<20%)', abnormal: true },
    ],
    options: [
      'No iron treatment is needed because her haemoglobin is normal (12.6 g/dL) and ferritin is above 100 ng/mL',
      'Prescribe oral ferrous sulfate 325 mg twice daily for 6 months',
      'Start darbepoetin alfa (erythropoiesis-stimulating agent) to target haemoglobin >14 g/dL',
      'Diagnose functional iron deficiency (ferritin 100–299 ng/mL with TSAT <20%) and administer INTRAVENOUS iron (ferric carboxymaltose or ferric derisomaltose) to improve symptoms/QoL (Class I) and reduce HF hospitalisations (Class IIa), while screening for occult GI blood loss if appropriate',
      'Transfuse 2 units of packed red blood cells to boost myocardial oxygen delivery',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In heart failure, chronic inflammation elevates ferritin (an acute-phase reactant) and upregulates hepcidin (blocking intestinal iron absorption!). Therefore, iron deficiency in HF is defined regardless of haemoglobin level as: (1) Ferritin <100 ng/mL (absolute), OR (2) Ferritin 100–299 ng/mL WITH TSAT <20% (functional — met here: ferritin 142, TSAT 14%). Under the 2023 ESC HF Focused Update (AFFIRM-AHF, IRONMAN, meta-analyses), INTRAVENOUS iron (ferric carboxymaltose or ferric derisomaltose) is Class I, Level A to alleviate symptoms and improve QoL, and Class IIa, Level A to reduce HF hospitalisations in symptomatic HFrEF/HFmrEF.',
    incorrectOptionExplanations: {
      '0': 'Iron deficiency impairs cardiomyocyte mitochondrial oxidative phosphorylation independent of anaemia, and ferritin 100–299 ng/mL with TSAT <20% is diagnostic of functional iron deficiency in HF.',
      '1': 'Oral iron is poorly absorbed due to high hepcidin in HF and failed completely to improve exercise capacity or iron stores in the IRONOUT-HF trial.',
      '2': 'Erythropoiesis-stimulating agents (darbepoetin alfa in RED-HF) did NOT reduce mortality/HF hospitalisations and significantly increased thromboembolic strokes (Class III contraindicated in HF!).',
      '4': 'Blood transfusion is inappropriate for a normal haemoglobin of 12.6 g/dL and risks volume overload.',
    },
    pathophysiology:
      'Pro-inflammatory cytokines elevate hepcidin, degrading enterocyte ferroportin and trapping iron in macrophages; IV iron bypasses enteral hepcidin blockade to replenish myocardial and skeletal muscle iron-sulfur respiratory enzymes.',
    clinicalReasoning:
      'Symptomatic HFrEF (NYHA III) + Normal Hb (12.6) + Ferritin 142 + TSAT 14% (<20%) = Functional Iron Deficiency -> IV ferric carboxymaltose / ferric derisomaltose (Class I symptoms, Class IIa HFH)! Never oral iron (IRONOUT-HF) or ESA (RED-HF, Class III)!',
    clinicalManagementImplications:
      'Remember to evaluate new iron deficiency for gastrointestinal malignancy/bleeding, especially in older patients on antiplatelets or anticoagulants, and avoid IV iron during active systemic bacteraemia.',
    examinationPearl:
      'HF Iron Deficiency Rules (2023 ESC): Ferritin <100 OR (Ferritin 100–299 + TSAT <20%), EVEN WITHOUT ANAEMIA! Give IV Iron (FCM or FDI) — Class I for symptoms/QoL, Class IIa for HFH! Oral iron = Fails (IRONOUT-HF)! ESAs (darbepoetin) = Class III HARM (RED-HF thromboembolism)!',
    commonExaminationTrap:
      'Dismissing iron deficiency because haemoglobin is normal (12.6 g/dL) or prescribing oral ferrous sulfate instead of IV iron.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0658',
    batchId: 'phase-7a-batch-14',
    title: 'Cardiac myosin inhibitor (mavacamten) in obstructive HCM: LVEF safety monitoring and drug interactions',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy pharmacotherapy',
    learningObjective: 'Apply the 2023 ESC Cardiomyopathy and 2024 AHA/ACC HCM guidelines for cardiac myosin inhibitors (mavacamten) in symptomatic obstructive HCM refractory to beta-blockers/verapamil, including mandatory serial echocardiographic LVEF monitoring (interrupt if LVEF <50%) and CYP2C19/CYP3A4 interaction vigilance.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '51-year-old woman with symptomatic obstructive HCM (NYHA III, Valsalva LVOT gradient 86 mmHg) refractory to metoprolol.',
    medicalHistory: 'Taking metoprolol succinate 150 mg daily; resting LVOT gradient 52 mmHg, Valsalva 86 mmHg, LVEF 72%; prefers non-surgical therapy.',
    clinicalExamination: 'BP 126/74 mmHg, HR 58 bpm, grade 3/6 crescendo-decrescendo systolic murmur intensifying markedly on standing and Valsalva.',
    clinicalVignette:
      'A 51-year-old woman with obstructive hypertrophic cardiomyopathy remains in NYHA class III with exertional dyspnoea and presyncope despite maximal tolerated metoprolol succinate (HR 58 bpm). Echocardiography shows asymmetric septal hypertrophy (21 mm), systolic anterior motion (SAM) of the mitral valve, resting LVOT gradient 52 mmHg, Valsalva gradient 86 mmHg, and LVEF 72%. She is started on mavacamten (a selective cardiac myosin ATPase inhibitor). During routine follow-up echocardiography at Week 12, her Valsalva LVOT gradient has fallen to 18 mmHg, but her LVEF has dropped to 46% (asymptomatic). What is the mandatory action?',
    investigations: [
      { label: 'Baseline Echo', value: 'Septum 21 mm, SAM+, Valsalva LVOT gradient 86 mmHg, LVEF 72%', abnormal: true },
      { label: 'Week 12 Echo on Mavacamten', value: 'Valsalva LVOT gradient 18 mmHg, LVEF 46% (<50%)', abnormal: true },
    ],
    options: [
      'Continue the same mavacamten dose because LVEF 46% is asymptomatic and the LVOT gradient has improved',
      'Add disopyramide 200 mg twice daily alongside mavacamten to further suppress the gradient',
      'Permanently discontinue mavacamten forever and list immediately for heart transplantation',
      'Start high-dose digoxin and furosemide while continuing mavacamten',
      'Temporarily INTERRUPT mavacamten immediately (mandatory whenever LVEF <50%), repeat echocardiography in 4 weeks, and resume only at a lower dose once LVEF recovers to ≥50% — while also reviewing for strong CYP2C19/CYP3A4 inhibitors',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Mavacamten (EXPLORER-HCM, VALOR-HCM; Class I in 2024 AHA/ACC HCM and Class IIa in 2023 ESC Cardiomyopathies for symptomatic oHCM refractory to first-line beta-blocker/non-DHP CCB) reduces hypercontractile actin-myosin cross-bridge formation and dramatically lowers LVOT gradients and eligibility for septal reduction therapy. However, excessive myosin inhibition causes reversible systolic dysfunction. Per REMS/guideline safety protocols, mavacamten MUST NEVER be initiated if LVEF <55%, and MUST BE TEMPORARILY INTERRUPTED whenever LVEF falls below <50% (re-checking echo in 4 weeks and restarting at a reduced dose only after LVEF recovers ≥50%). Moreover, mavacamten is metabolized primarily by CYP2C19 (and CYP3A4), so co-administration with moderate-to-strong CYP2C19 inhibitors (e.g., omeprazole, esomeprazole, fluconazole) or strong CYP3A4 inhibitors risks severe systolic dysfunction.',
    incorrectOptionExplanations: {
      '0': 'Continuing mavacamten at LVEF <50% risks progression to severe symptomatic systolic heart failure and violates mandatory safety rules.',
      '1': 'Combining mavacamten with disopyramide (or dual negative inotropes like verapamil + beta-blocker) produces additive severe LV systolic depression and is contraindicated/avoided.',
      '2': 'Mavacamten-induced LVEF reduction is typically completely reversible within 4 weeks of drug interruption; transplantation is completely inappropriate.',
      '3': 'Digoxin (positive inotrope) and aggressive diuresis (preload depletion) worsen dynamic LVOT obstruction in HCM.',
    },
    pathophysiology:
      'Allosteric inhibition of cardiac beta-myosin ATPase shifts myosin heads into the super-relaxed off-state, reducing hypercontractility and SAM-driven LVOT obstruction; overshooting shifts too many heads off-state, transiently dropping LVEF.',
    clinicalReasoning:
      'Mavacamten in oHCM + LVEF drops to 46% (<50%) -> Mandatory temporary INTERRUPTION + repeat echo in 4 weeks + check CYP2C19/3A4 drug interactions (e.g. omeprazole!) + restart lower dose once LVEF ≥50%!',
    clinicalManagementImplications:
      'In Europe, CYP2C19 phenotyping/genotyping is required prior to mavacamten dosing to identify poor metabolisers (who start at 2.5 mg max 5 mg vs normal metabolisers starting 5 mg).',
    examinationPearl:
      'Mavacamten Safety Numbers: Do NOT start if LVEF <55%! INTERRUPT immediately if LVEF <50% (recheck echo in 4 wk -> restart lower dose once LVEF ≥50%)! Beware CYP2C19 inhibitors (omeprazole/esomeprazole!) and NEVER combine with disopyramide!',
    commonExaminationTrap:
      'Continuing mavacamten when LVEF falls to 46% because the patient feels well, or forgetting CYP2C19 PPI interactions (omeprazole).',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0659',
    batchId: 'phase-7a-batch-14',
    title: 'High-risk genetic dilated/non-dilated LV cardiomyopathies (LMNA, FLNC, DSP, RBM20): early ICD thresholds',
    category: 'Cardiomyopathies',
    subcategory: 'Genotype-guided sudden cardiac death prevention in DCM/NDLVC',
    learningObjective: 'Apply the 2023 ESC Cardiomyopathy Guidelines genotype-specific ICD thresholds: pathogenic variants in high-risk arrhythmogenic genes (LMNA, FLNC, TMEM43, PLN, DSP, RBM20) warrant primary-prevention ICD consideration EVEN WHEN LVEF IS >35% (e.g., LVEF <45–50% with additional risk markers such as NSVT, LGE, or AV block in LMNA).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '39-year-old man with Lamin A/C (LMNA) cardiomyopathy, LVEF 44%, first-degree AV block, and NSVT.',
    medicalHistory: 'Brother died suddenly at age 41; confirmed truncating LMNA variant; PR interval 245 ms, Holter shows 7-beat NSVT at 165 bpm, CMR shows septal mid-wall LGE.',
    clinicalExamination: 'BP 120/74 mmHg, HR 62 bpm, NYHA class I, normal examination.',
    clinicalVignette:
      'A 39-year-old man whose brother died suddenly at age 41 carries a confirmed pathogenic truncating Lamin A/C (LMNA) variant. He is asymptomatic (NYHA I). ECG shows sinus rhythm with first-degree AV block (PR 245 ms); 48-hour Holter monitoring records a 7-beat run of non-sustained VT at 165 bpm; cardiac MRI shows LVEF 44% with linear mid-wall septal LGE. His calculated 5-year LMNA-risk VTA score is 28% (≥10%). Under the 2023 ESC Cardiomyopathy Guidelines, what is the most appropriate device recommendation?',
    investigations: [
      { label: 'Genetics & Risk Score', value: 'Truncating LMNA variant; 5-year LMNA-risk VTA score = 28% (threshold ≥10%)', abnormal: true },
      { label: 'ECG, Holter & CMR', value: 'PR 245 ms (AV conduction disease), 7-beat NSVT, LVEF 44% (<50%) with mid-wall septal LGE', abnormal: true },
    ],
    options: [
      'Withhold ICD implantation until LVEF falls strictly below 35% despite 3 months of GDMT',
      'Implant a subcutaneous ICD (S-ICD) because it avoids transvenous leads and provides optimal backup pacing',
      'Implant a transvenous primary-prevention ICD (Class IIa) now despite LVEF >35% (44%), because LMNA cardiomyopathy carries high sudden death risk at mildly reduced LVEF when 5-year LMNA-risk VTA is ≥10% with NSVT/LVEF <50%/AV block — and prefer a transvenous ICD (not S-ICD) given high progression to complete AV block',
      'Implant a dual-chamber pacemaker alone without defibrillator capability to treat the prolonged PR interval',
      'Prescribe prophylactic flecainide to suppress the non-sustained ventricular tachycardia',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In the 2023 ESC Cardiomyopathy Guidelines, the traditional LVEF ≤35% cutoff is grossly inadequate for high-risk arrhythmogenic genotypes — specifically LMNA, FLNC (truncating), TMEM43, PLN, DSP, and RBM20! In LMNA cardiomyopathy, a validated 5-year malignant ventricular arrhythmia risk ≥10% PLUS manifest cardiac phenotype (NSVT, LVEF <50%, or AV conduction delay) is a Class IIa indication for primary-prevention ICD implantation EVEN WHEN LVEF IS 44% (>35%). Crucially, because LMNA causes progressive infra-Hisian conduction block requiring pacing/CRT, a TRANSVENOUS ICD (or CRT-D if pacing need is high) is mandatory rather than a subcutaneous ICD (which cannot pace for bradycardia!).',
    incorrectOptionExplanations: {
      '0': 'Waiting for LVEF ≤35% in truncating LMNA cardiomyopathy with AV block, NSVT, and LVEF 44% exposes the patient to catastrophic sudden cardiac death.',
      '1': 'Subcutaneous ICDs cannot deliver bradycardia pacing or CRT; LMNA patients have a very high progression rate to complete AV block requiring pacing.',
      '3': 'A pacemaker without defibrillator capability leaves the patient unprotected from fatal ventricular arrhythmias (note: whenever a pacemaker IS needed in LMNA, an ICD should be implanted instead!).',
      '4': 'Class IC antiarrhythmics (flecainide) are strictly contraindicated (Class III) in structural heart disease/cardiomyopathy with scar/LGE due to proarrhythmia (CAST).',
    },
    pathophysiology:
      'Nuclear envelope lamin A/C deficiency drives early fibrofatty replacement of the interventricular septum and His-Purkinje system, creating malignant re-entrant VT and complete AV block long before severe LV systolic failure occurs.',
    clinicalReasoning:
      'Truncating LMNA + LVEF 44% (<50%) + PR 245 ms + NSVT + 5-yr risk 28% (≥10%) -> Early primary-prevention TRANSVENOUS ICD (NOT S-ICD because of AV block progression, NOT waiting for LVEF ≤35%)!',
    clinicalManagementImplications:
      'Advise avoidance of high-intensity competitive endurance sports (which accelerate LMNA/ARVC progression) and offer cascade genetic screening to all first-degree relatives.',
    examinationPearl:
      'High-Risk Arrhythmogenic DCM/NDLVC Genes (2023 ESC — ICD even if LVEF >35%!): LMNA, FLNC, DSP, PLN, TMEM43, RBM20! In LMNA: 5-yr risk ≥10% + (LVEF <50% or NSVT or AV block) -> Transvenous ICD (NEVER S-ICD — they develop complete heart block)!',
    commonExaminationTrap:
      'Deferring ICD because LVEF is 44% (>35%), or choosing a subcutaneous ICD in an LMNA patient with AV conduction disease.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0660',
    batchId: 'phase-7a-batch-14',
    title: 'Arrhythmogenic right ventricular cardiomyopathy (ARVC): exercise restriction and PKP2 cascade screening',
    category: 'Cardiomyopathies',
    subcategory: 'Arrhythmogenic right ventricular cardiomyopathy (ARVC)',
    learningObjective: 'Recognize ARVC diagnostic hallmarks (right precordial T-wave inversions V1–V3, epsilon waves, LBBB-morphology VT, RV regional akinesia/dyskinesia/microaneurysms, desmosomal PKP2/DSP variants) and enforce strict avoidance of high-intensity competitive endurance exercise (Class I) to halt disease progression and SCD.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '24-year-old competitive marathon runner with syncope during training, T-wave inversions V1–V4, and PKP2 pathogenic variant.',
    medicalHistory: 'Unexplained exertional syncope; 12-lead ECG shows deep T-wave inversions V1–V4 and epsilon wave in V1; CMR shows dilated RV (RVEDVi 124 mL/m², RVEF 38%) with regional RV free-wall dyskinesia.',
    clinicalExamination: 'BP 116/70 mmHg, HR 56 bpm, normal heart sounds.',
    clinicalVignette:
      'A 24-year-old competitive marathon runner presents after exertional syncope. His 12-lead ECG shows sinus rhythm, deep T-wave inversions in V1–V4, terminal activation duration of 65 ms, and a small epsilon wave in V1. Cardiac MRI confirms dilated RV (RVEDVi 124 mL/m², RVEF 38%) with regional basal-to-mid RV free-wall akinesia/dyskinesia and fibrofatty LGE. Genetic testing identifies a pathogenic plakophilin-2 (PKP2) variant. Alongside beta-blocker therapy and ICD evaluation, what is the MOST CRITICAL lifestyle prescription under the 2023 ESC Cardiomyopathy and 2020 ESC Sports Cardiology Guidelines?',
    investigations: [
      { label: 'ECG & Genetics', value: 'TWI V1–V4, epsilon wave in V1, terminal activation duration 65 ms; pathogenic PKP2 variant', abnormal: true },
      { label: 'Cardiac MRI', value: 'RVEDVi 124 mL/m², RVEF 38%, regional RV free-wall dyskinesia with LGE', abnormal: true },
    ],
    options: [
      'Encourage continued marathon training as long as an ICD is implanted because exercise strengthens the right ventricle',
      'Advise STRICT avoidance of high-intensity and competitive endurance exercise (Class I) in both affected ARVC patients and genotype-positive/phenotype-negative PKP2 carriers, permitting only low-to-moderate intensity recreational physical activity',
      'Restrict only weightlifting while permitting unrestricted marathon running',
      'Prescribe high-dose amiodarone so he can safely return to competitive marathon racing',
      'Withhold beta-blockers so his maximal exercise heart rate is preserved',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In arrhythmogenic right ventricular cardiomyopathy (ARVC) — particularly desmosomal PKP2 variants — high-intensity endurance exercise generates disproportionate wall stress across the thin-walled right ventricle, mechanically disrupting defective desmosomal cell-cell junctions and directly accelerating fibrofatty myocardial replacement, RV failure, and malignant ventricular arrhythmias/SCD. Therefore, both the 2023 ESC Cardiomyopathy Guidelines and 2020 ESC Sports Cardiology Guidelines give a STRONG Class I / Class III (not recommended) mandate to AVOID high-intensity and competitive endurance exercise in BOTH manifest ARVC patients (even WITH an ICD, because exercise still accelerates myocardial destruction and triggers painful ICD shocks!) AND genotype-positive/phenotype-negative carriers!',
    incorrectOptionExplanations: {
      '0': 'An ICD treats arrhythmias once they occur, but it does NOT stop exercise-accelerated RV fibrofatty destruction and leads to recurrent appropriate ICD shocks and RV failure.',
      '2': 'Prolonged high-intensity aerobic ENDURANCE exercise (marathons, cycling, triathlon) is the single strongest accelerator of RV wall stress and ARVC progression.',
      '3': 'Antiarrhythmic drugs do not prevent exercise-induced structural progression or make competitive endurance racing safe in ARVC.',
      '4': 'Beta-blockers are first-line antiarrhythmic therapy (Class I/IIa) in ARVC with arrhythmias or RV dysfunction.',
    },
    pathophysiology:
      'During vigorous endurance exercise, RV wall stress rises proportionally much more than LV wall stress, mechanically tearing weakened PKP2 desmosomes and activating Wnt/Hippo-mediated adipogenesis and myocyte apoptosis.',
    clinicalReasoning:
      'Competitive runner + syncope + TWI V1–V4 + epsilon wave + RV dyskinesia + PKP2 = Definite ARVC -> STRICT restriction from high-intensity/competitive endurance sports (Class I) + beta-blocker + ICD evaluation (syncope + RVEF 38% -> high 5-yr risk)!',
    clinicalManagementImplications:
      'Note that this is the crucial exam contrast with HCM: while selected low-risk HCM patients may engage in shared-decision competitive sports under 2024 AHA/ACC guidelines, ARVC remains a strict contraindication to high-intensity endurance sports!',
    examinationPearl:
      'ARVC Exercise Rule (2023 ESC): High-intensity / competitive ENDURANCE exercise is STRICTLY CONTRAINDICATED (Class III) in BOTH manifest ARVC (even with an ICD!) AND PKP2 genotype-positive/phenotype-negative carriers! Only low-to-moderate recreational exercise is allowed!',
    commonExaminationTrap:
      'Allowing competitive marathon running after ICD implantation in ARVC.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'esc-2020-sports-cardiology', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0661',
    batchId: 'phase-7a-batch-14',
    title: 'ESC 2024 AF Guidelines: CHA2DS2-VA score (removal of female sex modifier) and anticoagulation threshold',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation stroke risk stratification (2024 ESC update)',
    learningObjective: 'Apply the 2024 ESC Atrial Fibrillation Guidelines transition from CHA2DS2-VASc to sex-neutral CHA2DS2-VA: female sex is an age-dependent risk modifier rather than an independent risk factor, so anticoagulation is Class I at CHA2DS2-VA ≥2 and Class IIa at CHA2DS2-VA = 1 for ALL patients regardless of sex.',
    difficulty: 'Foundation',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '58-year-old woman with paroxysmal atrial fibrillation and no hypertension, diabetes, HF, stroke, or vascular disease.',
    medicalHistory: 'Healthy 58-year-old woman; two brief episodes of paroxysmal AF over 6 months; normal echo (LVEF 64%, normal LA size), no comorbidities.',
    clinicalExamination: 'BP 118/72 mmHg, HR 68 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A healthy 58-year-old woman presents with paroxysmal atrial fibrillation. She has no history of heart failure, hypertension, diabetes mellitus, stroke/TIA, or vascular disease, and her echocardiogram is structurally normal. Under the 2024 ESC Atrial Fibrillation Guidelines, how has stroke risk scoring changed compared with prior CHA2DS2-VASc, and what is her anticoagulation recommendation?',
    investigations: [
      { label: 'Risk Factors', value: 'Age 58, female sex, NO HF, NO HTN, NO DM, NO prior stroke/TIA, NO vascular disease', abnormal: false },
    ],
    options: [
      '2024 ESC AF guidelines adopted sex-neutral CHA2DS2-VA (dropping the "Sc" female sex point because female sex is a risk modifier rather than an independent risk factor); her CHA2DS2-VA score is 0 -> NO oral anticoagulation is recommended (Class III against OAC in truly low-risk AF without other indications)',
      '2024 ESC AF guidelines mandate Class I oral anticoagulation for all women with AF starting at age 55',
      'Her score is 1 solely for female sex, so aspirin 75 mg daily is recommended as stroke prophylaxis',
      '2024 ESC AF guidelines abolished clinical risk scores and prescribe DOACs based solely on left atrial volume',
      'Her score is 2 because paroxysmal AF adds 2 points automatically',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A landmark simplification in the 2024 ESC Atrial Fibrillation Guidelines is the adoption of the sex-neutral CHA2DS2-VA score (removing the female sex "Sc" criterion, which previously complicated thresholds and excluded non-binary/transgender individuals). Under CHA2DS2-VA, thresholds are now identical for all patients: Score ≥2 = Class I OAC; Score = 1 = Class IIa consider OAC; Score = 0 = truly low risk (NO OAC!). This healthy 58-year-old woman has CHA2DS2-VA = 0 (annual stroke risk <1%), so neither OAC nor antiplatelet therapy (Class III for stroke prevention in AF!) is indicated — though she should be reassessed periodically as risk factors or age ≥65 emerge. (Note: 2023 ACC/AHA still references CHA2DS2-VASc [where isolated female sex = 1 also yields NO OAC!] alongside ATRIA/GARFIELD-AF.)',
    incorrectOptionExplanations: {
      '1': 'Age ≥65–74 confers 1 point and ≥75 confers 2 points; age 58 confers 0 points and female sex alone NEVER warrants anticoagulation.',
      '2': 'Antiplatelet therapy (aspirin/clopidogrel) is strictly Class III (NOT recommended) for stroke prevention in AF — ineffective and causes bleeding.',
      '3': 'CHA2DS2-VA remains the core Class I/IIa clinical scoring framework in 2024 ESC AF guidelines.',
      '4': 'AF pattern (paroxysmal vs persistent vs permanent) does NOT add points to CHA2DS2-VA; anticoagulation is guided by risk score regardless of AF subtype.',
    },
    pathophysiology:
      'Female sex confers excess thromboembolic risk primarily when combined with age ≥65 or ≥2 other risk factors, not as an isolated lone trait in young healthy women.',
    clinicalReasoning:
      'Healthy 58-year-old woman with AF -> 2024 ESC CHA2DS2-VA = 0 (female sex removed!) -> Truly low risk -> NO OAC, NO aspirin (Class III), reassess at follow-up!',
    clinicalManagementImplications:
      'Always remember the exceptions where OAC IS indicated regardless of CHA2DS2-VA score: hypertrophic cardiomyopathy (HCM), cardiac amyloidosis, moderate-to-severe rheumatic mitral stenosis, and mechanical prosthetic valves!',
    examinationPearl:
      '2024 ESC AF Big Update: CHA2DS2-VASc -> CHA2DS2-VA (female sex dropped!) -> Score ≥2 = Class I OAC; Score 1 = Class IIa OAC; Score 0 = NO OAC! Exceptions needing OAC REGARDLESS of score = HCM, Cardiac Amyloidosis, Rheumatic MS, Mechanical Valve!',
    commonExaminationTrap:
      'Prescribing aspirin for low-risk AF (Class III!) or thinking female sex alone triggers OAC under either CHA2DS2-VA or CHA2DS2-VASc.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0662',
    batchId: 'phase-7a-batch-14',
    title: 'Pre-excited atrial fibrillation (WPW): strict contraindication to AV nodal blockers and urgent DC cardioversion / procainamide',
    category: 'Arrhythmias',
    subcategory: 'Pre-excitation syndromes and wide-complex irregular tachycardia',
    learningObjective: 'Recognize pre-excited atrial fibrillation in Wolff-Parkinson-White (irregularly irregular polymorphic wide-complex tachycardia with rates >200–250 bpm), treat with immediate synchronized DC cardioversion (if unstable) or IV procainamide/ibutilide (if stable), and strictly AVOID all AV nodal blockers (adenosine, verapamil, diltiazem, beta-blockers, digoxin, amiodarone — Class III) which precipitate VF.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '27-year-old man presenting with palpitations, dizziness, and an irregularly irregular wide-complex tachycardia at 230 bpm.',
    medicalHistory: 'Known asymptomatic delta wave noted on a sports ECG 3 years ago; sudden onset of severe palpitations 30 minutes ago.',
    clinicalExamination: 'BP 84/52 mmHg, HR 220–260 bpm (irregular), diaphoretic, presyncopal.',
    clinicalVignette:
      'A 27-year-old man with a known baseline delta wave presents with 30 minutes of severe palpitations and lightheadedness. His BP is 84/52 mmHg and he is diaphoretic. The 12-lead ECG reveals an irregularly irregular wide-complex tachycardia with beat-to-beat variation in QRS width and morphology, with shortest pre-excited RR intervals of 210 ms (instantaneous rate ~285 bpm). What is the diagnosis and mandatory immediate treatment?',
    investigations: [
      { label: '12-Lead ECG', value: 'Irregularly irregular wide-complex tachycardia, varying QRS width/morphology, shortest pre-excited RR interval 210 ms (~285 bpm)', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 84/52 mmHg, diaphoretic, presyncopal', abnormal: true },
    ],
    options: [
      'Polymorphic VT due to long QT; administer IV magnesium sulfate and isoproterenol',
      'Atrial fibrillation with aberrancy; administer IV diltiazem 20 mg bolus to slow ventricular rate',
      'Atrial fibrillation with rapid ventricular response; administer IV amiodarone 300 mg bolus and IV digoxin',
      'Antidromic AVRT; administer IV adenosine 12 mg rapid push',
      'Pre-excited atrial fibrillation (WPW) with rapid anterograde accessory pathway conduction (SPERRI 210 ms <250 ms = high VF risk) and haemodynamic instability; perform IMMEDIATE synchronized DC cardioversion (Class I) and strictly AVOID all AV nodal blocking drugs (adenosine, verapamil, diltiazem, beta-blockers, digoxin, and IV amiodarone — Class III), followed by catheter ablation of the accessory pathway',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'An IRREGULARLY IRREGULAR wide-complex tachycardia with varying beat-to-beat QRS widths/morphologies and very rapid rates (>200–250 bpm, shortest pre-excited RR interval [SPERRI] 210 ms <250 ms) is the hallmark of PRE-EXCITED ATRIAL FIBRILLATION in Wolff-Parkinson-White syndrome! Because he is haemodynamically unstable (BP 84/52 mmHg, diaphoretic), IMMEDIATE SYNCHRONIZED DC CARDIOVERSION is Class I mandatory! (If he were completely stable, IV procainamide or IV ibutilide—which slow accessory pathway conduction—would be first-line.) ALL AV nodal blocking drugs (digoxin, verapamil, diltiazem, beta-blockers, adenosine, AND IV amiodarone—which blocks the AV node faster than the pathway and is explicitly Class III in 2019 ESC SVT!) are STRICTLY CONTRAINDICATED because blocking the AV node eliminates concealed retrograde penetration into the accessory pathway and precipitates ventricular fibrillation! Following stabilisation, catheter ablation of the accessory pathway is Class I.',
    incorrectOptionExplanations: {
      '0': 'This is pre-excited AF (known delta wave, beat-to-beat varying QRS widths from variable fusion), not torsades de pointes; isoproterenol shortens pathway refractoriness and causes immediate VF!',
      '1': 'IV diltiazem/verapamil blocks the AV node and causes reflex sympathetic vasodilation, triggering catastrophic VF in pre-excited AF (Class III).',
      '2': 'Both digoxin (shortens pathway ERP!) and IV amiodarone (acute AV nodal blockade + hypotension) are Class III contraindicated in acute pre-excited AF!',
      '3': 'Antidromic AVRT is REGULAR (not irregularly irregular); giving adenosine in pre-excited AF can accelerate conduction down the accessory pathway and induce VF.',
    },
    pathophysiology:
      'An accessory pathway lacking decremental AV nodal delay conducts atrial fibrillatory impulses at ≥250–300 bpm directly to the ventricles; blocking the AV node removes competitive concealed penetration and causes vasodilatory catecholamine surge, triggering VF.',
    clinicalReasoning:
      'Known WPW + irregularly irregular WCT + varying QRS width + SPERRI 210 ms (<250 ms) + BP 84/52 = Unstable Pre-Excited AF -> IMMEDIATE Synchronized DC Cardioversion -> Subsequent Catheter Ablation! NEVER give ABCD (Adenosine, Beta-blockers, CCBs, Digoxin, or IV Amiodarone)!',
    clinicalManagementImplications:
      'SPERRI ≤250 ms during AF (or pathway ERP ≤250 ms, multiple pathways, inducible AVRT) defines a high-risk accessory pathway mandating Class I catheter ablation.',
    examinationPearl:
      'Pre-Excited AF (WPW) = "FBI" Tachycardia (Fast, Broad, Irregular)! Unstable -> Sync DC Cardioversion! Stable -> IV Procainamide or Ibutilide! NEVER give ABCDA (Adenosine, Beta-blockers, CCBs, Digoxin, IV Amiodarone = Class III -> VF)! SPERRI ≤250 ms = High-risk pathway -> Class I Ablation!',
    commonExaminationTrap:
      'Administering IV amiodarone, diltiazem, or adenosine to an irregularly irregular wide-complex tachycardia in WPW.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0663',
    batchId: 'phase-7a-batch-14',
    title: 'AF catheter ablation in HFrEF (CASTLE-AF / CASTLE-HTx): Class I indication to reduce mortality and HF hospitalisations',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation rhythm control and catheter ablation in HFrEF',
    learningObjective: 'Apply the 2024 ESC AF and 2023 ACC/AHA AF guidelines elevating catheter ablation of AF in HFrEF patients with high probability of tachycardia-induced cardiomyopathy (Class I) and symptomatic HFrEF on GDMT to reduce HF hospitalisations and all-cause mortality (CASTLE-AF, CASTLE-HTx).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '61-year-old man with symptomatic HFrEF (LVEF 32%) and persistent atrial fibrillation despite optimal GDMT.',
    medicalHistory: 'Persistent AF for 8 months, NYHA III dyspnoea, on sacubitril/valsartan, bisoprolol, eplerenone, dapagliflozin, and apixaban; LA diameter 46 mm, no severe scar on CMR.',
    clinicalExamination: 'BP 116/72 mmHg, HR 96 bpm (irregular AF), mild exertional dyspnoea, clear lungs.',
    clinicalVignette:
      'A 61-year-old man with non-ischaemic HFrEF (LVEF 32%, NYHA class III) and persistent atrial fibrillation (duration 8 months) remains symptomatic with fluctuating heart rates (90–110 bpm) despite maximally tolerated quadruple GDMT and apixaban. Cardiac MRI shows minimal atrial/ventricular fibrosis and a moderately dilated LA (46 mm). Under the 2024 ESC and 2023 ACC/AHA Atrial Fibrillation Guidelines (informed by CASTLE-AF and CASTLE-HTx), which rhythm management strategy offers the strongest evidence for improving LVEF, reducing heart failure hospitalisations, and lowering all-cause mortality?',
    investigations: [
      { label: 'Echo & CMR', value: 'LVEF 32%, LA diameter 46 mm, minimal ventricular LGE (high likelihood of arrhythmia-mediated LV dysfunction)', abnormal: true },
      { label: 'Rhythm Status', value: 'Symptomatic persistent AF (8 months) despite optimal quadruple HFrEF GDMT', abnormal: true },
    ],
    options: [
      'Catheter ablation of atrial fibrillation (pulmonary vein isolation ± substrate modification) to restore durable sinus rhythm, improve LVEF, and reduce HF hospitalisations and all-cause mortality (Class I in 2023 ACC/AHA and Class I for arrhythmia-induced cardiomyopathy / Class IIa for HFrEF survival in 2024 ESC)',
      'Start flecainide 100 mg twice daily for chemical rhythm control',
      'Start dronedarone 400 mg twice daily because dronedarone reduces mortality in NYHA III HFrEF',
      'Perform immediate AV node ablation with single-chamber RV apical VVI pacing as first-line therapy',
      'Accept permanent rate control with verapamil 240 mg daily alongside bisoprolol',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Multiple landmark trials—including CASTLE-AF (38% reduction in death or HF hospitalisation and 47% reduction in all-cause mortality vs medical therapy), CABANA-HF subgroup, and CASTLE-HTx (even in end-stage HF referred for transplant)—demonstrated that AF catheter ablation significantly improves LVEF, quality of life, HF hospitalisations, and survival in selected HFrEF patients compared with antiarrhythmic drug or rate-control therapy. Both the 2023 ACC/AHA AF Guidelines (Class I, Level A) and 2024 ESC AF Guidelines (Class I for suspected arrhythmia-induced cardiomyopathy; Class IIa to reduce HFH and mortality in selected HFrEF) strongly endorse AF catheter ablation in this exact clinical profile.',
    incorrectOptionExplanations: {
      '1': 'Class IC agents (flecainide, propafenone) are strictly CONTRAINDICATED (Class III) in structural heart disease / HFrEF (LVEF 32%) due to lethal proarrhythmia.',
      '2': 'Dronedarone is strictly CONTRAINDICATED (Class III) in symptomatic/decompensated HFrEF (ANDROMEDA trial showed doubled mortality!) and permanent AF (PALLAS).',
      '3': 'Pace-and-ablate (with BiV/CRT or conduction-system pacing — NEVER RV apical VVI in LVEF 32%!) is reserved for patients who fail or are unsuitable for AF rhythm control/ablation, not first-line over PVI.',
      '4': 'Non-dihydropyridine calcium channel blockers (verapamil, diltiazem) are negative inotropes and strictly CONTRAINDICATED (Class III) in HFrEF (LVEF <40%)!',
    },
    pathophysiology:
      'Loss of atrial kick, irregular RR intervals, and persistently elevated ventricular rates impair diastolic filling and induce reversible tachycardia-mediated myocardial remodelling that reverses once sinus rhythm is restored.',
    clinicalReasoning:
      'HFrEF (LVEF 32%) + persistent AF (8 mo) + minimal scar -> AF Catheter Ablation (CASTLE-AF / CASTLE-HTx)! Avoid flecainide, dronedarone, and verapamil/diltiazem (all Class III in HFrEF)!',
    clinicalManagementImplications:
      'Continue uninterrupted oral anticoagulation (apixaban) for at least 2 months post-ablation and indefinitely thereafter based on CHA2DS2-VA score—NEVER stop OAC solely because ablation restored sinus rhythm!',
    examinationPearl:
      'HFrEF + AF Drug Traps (ALL Class III CONTRAINDICATED!): Flecainide/Propafenone (CAST), Dronedarone (ANDROMEDA), Verapamil/Diltiazem (negative inotropy)! Preferred rhythm control = AF Catheter Ablation (CASTLE-AF/CASTLE-HTx) or Amiodarone!',
    commonExaminationTrap:
      'Prescribing dronedarone, flecainide, or verapamil in a patient with HFrEF (LVEF 32%), or stopping anticoagulation after successful AF ablation.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'ehra-hrs-2024-af-ablation', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['ecg', 'echo'],
  }),
];
