/**
 * Phase 7A General Cardiology Question Bank — Batch 5A (GC-0201 to GC-0213)
 * Categories: Acute Coronary Syndromes (4), Chronic Coronary Syndromes (3),
 * Heart Failure (4), Cardiomyopathies (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_05A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0201',
    batchId: 'phase-7a-batch-05',
    title: 'Wellens Type A biphasic T-wave syndrome indicating critical proximal LAD stenosis',
    category: 'Acute coronary syndromes',
    subcategory: 'High-risk NSTE-ACS ECG patterns — Wellens syndrome',
    learningObjective: 'Identify Wellens Type A ECG changes during a pain-free interval as a marker of critical proximal LAD stenosis and avoid provocative stress testing.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old man evaluated in the emergency department after an episode of exertional substernal chest tightness that resolved completely 20 minutes ago.',
    medicalHistory: 'Hypertension and hypercholesterolaemia; no prior coronary intervention.',
    clinicalExamination: 'Completely pain-free, BP 134/82 mmHg, HR 72 bpm regular, normal heart sounds, clear chest.',
    clinicalVignette:
      'A 58-year-old man presents after 25 minutes of heavy central chest tightness that resolved spontaneously prior to arrival. He is now completely comfortable. His pain-free 12-lead ECG demonstrates sinus rhythm at 72 bpm with preserved precordial R-wave progression, isoelectric ST segments, no pathological Q waves, and sharply biphasic (initially positive, terminally deeply negative) T waves in leads V2 and V3. High-sensitivity cardiac troponin T is mildly elevated at 28 ng/L (99th percentile 14 ng/L). What is the most appropriate management strategy?',
    investigations: [
      { label: 'Pain-free 12-lead ECG', value: 'Biphasic (positive-then-negative) T waves in V2–V3 with preserved R waves and no Q waves', abnormal: true },
      { label: 'hs-cTnT', value: '28 ng/L (URL 14 ng/L)', abnormal: true },
    ],
    options: [
      'Admit for NSTE-ACS medical therapy (aspirin, parenteral anticoagulation, high-intensity statin) and arrange early invasive coronary angiography without performing provocative stress testing',
      'Perform an immediate exercise treadmill stress test since he is pain-free with an isoelectric ST segment',
      'Discharge home with outpatient ambulatory Holter monitoring because the T waves are likely benign juvenile variants',
      'Administer systemic intravenous fibrinolysis immediately for evolving anterior STEMI',
      'Treat empirically for acute pericarditis with high-dose ibuprofen and colchicine',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Wellens syndrome (Type A: biphasic positive-negative T waves in V2–V3; Type B: deeply and symmetrically inverted T waves in V2–V3, often extending to V1–V5) observed during a PAIN-FREE period after recent angina has a >90% specificity for critical proximal left anterior descending (LAD) coronary artery stenosis (transient occlusion with spontaneous reperfusion). Provocative stress testing (exercise or dobutamine) is STRICTLY CONTRAINDICATED because increased myocardial oxygen demand frequently precipitates abrupt proximal LAD re-occlusion, massive anterior STEMI, and ventricular fibrillation. Patients require admission, NSTE-ACS antithrombotic therapy, and early invasive coronary angiography (within 24 hours).',
    incorrectOptionExplanations: {
      '1': 'Stress testing in Wellens syndrome is a classic fatal trap and can trigger acute transmural anterior infarction or sudden cardiac arrest.',
      '2': 'Juvenile T-wave inversion occurs in healthy young individuals without recent ischaemic chest pain or troponin elevation.',
      '3': 'Fibrinolysis is contraindicated in NSTE-ACS without persistent ST-segment elevation and increases haemorrhagic risk without benefit.',
      '4': 'Pericarditis causes diffuse concave ST elevation and PR depression across multiple vascular territories rather than localised V2–V3 biphasic T waves after angina.',
    },
    pathophysiology:
      'Transient critical proximal LAD occlusion followed by spontaneous reperfusion produces myocardial stunning and reperfusion-related repolarisation delay manifesting as biphasic or deeply inverted precordial T waves while the patient is temporarily pain-free.',
    clinicalReasoning:
      'Recognise the paradox of Wellens syndrome: the patient feels fine and the ECG appears deceptively calm during pain relief, yet the proximal LAD is critically stenosed and poised to re-occlude. During recurrent pain, the inverted T waves paradoxically pseudonormalise into upright T waves or overt ST elevation.',
    clinicalManagementImplications:
      'Admit to a monitored bed, initiate NSTE-ACS antithrombotic therapy, cancel any planned stress test, and schedule early invasive angiography.',
    examinationPearl:
      'Pain-free biphasic (Type A) or deeply inverted (Type B) T waves in V2–V3 after angina = Wellens syndrome (critical proximal LAD) -> NEVER stress test; proceed to early invasive angiography.',
    commonExaminationTrap:
      'Ordering an exercise ECG or stress echo because the patient is pain-free and troponin is only mildly elevated.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0202',
    batchId: 'phase-7a-batch-05',
    title: 'True isolated posterior STEMI recognition and immediate reperfusion pathway',
    category: 'Acute coronary syndromes',
    subcategory: 'STEMI-equivalent ECG patterns — posterior wall myocardial infarction',
    learningObjective: 'Diagnose isolated posterior STEMI from reciprocal V1–V3 ST depression and confirm with posterior leads V7–V9 to trigger immediate primary PCI.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '62-year-old man presenting with 70 minutes of severe crushing retrosternal chest pain and nausea.',
    medicalHistory: 'Type 2 diabetes mellitus and hypertension.',
    clinicalExamination: 'BP 126/78 mmHg, HR 94 bpm, pale and diaphoretic, mild bibasal crackles.',
    clinicalVignette:
      'A 62-year-old man presents with 70 minutes of ongoing crushing chest pain. His standard 12-lead ECG reveals sinus rhythm at 94 bpm with 2.5 mm horizontal ST-segment depression in leads V1–V3, prominent broad R waves (R/S ratio >1) in V2, and upright terminal T waves in V2–V3. There is no ST-segment elevation in leads I, aVL, II, III, aVF, or V4–V6. Posterior leads V7–V9 are immediately recorded and demonstrate 1.0 mm ST-segment elevation in V7, V8, and V9. What is the most appropriate immediate action?',
    investigations: [
      { label: 'Standard 12-lead ECG', value: '2.5 mm horizontal ST depression in V1–V3, tall R wave in V2, upright T waves in V2–V3', abnormal: true },
      { label: 'Posterior leads V7–V9', value: '1.0 mm convex ST-segment elevation in V7–V9', abnormal: true },
    ],
    options: [
      'Treat as high-risk NSTEMI and schedule routine coronary angiography within 24–48 hours',
      'Activate the primary PCI pathway immediately for acute isolated posterior STEMI (typically acute left circumflex or dominant RCA occlusion)',
      'Withhold emergency angiography unless posterior ST elevation exceeds 2.0 mm in at least two contiguous leads',
      'Obtain an urgent CT pulmonary angiogram first because prominent R waves in V2 signify acute right ventricular strain',
      'Initiate intravenous beta-blocker infusion and repeat the ECG in 6 hours after serial troponins',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Isolated posterior (inferobasal) STEMI is commonly missed on a standard 12-lead ECG because no standard lead directly faces the posterior left ventricular wall. Instead, leads V1–V3 display the mirror image: horizontal ST-segment depression, tall broad R waves (reciprocal Q waves), and upright T waves. Recording posterior leads V7–V9 confirms the diagnosis using a LOWER ST-elevation diagnostic threshold of >=0.5 mm (0.05 mV) in >=2 contiguous posterior leads (because of increased distance from the posterior myocardium to the back). Under both the 2023 ESC and 2025 ACC/AHA ACS Guidelines, confirmed posterior STEMI is a Class I indication for immediate primary PCI.',
    incorrectOptionExplanations: {
      '0': 'Misclassifying isolated posterior STEMI as NSTEMI delays reperfusion and causes preventable lateral/inferobasal infarction and ischaemic mitral regurgitation.',
      '2': 'Posterior leads V7–V9 use a diagnostic cut-off of >=0.5 mm (not 2.0 mm) due to greater torso attenuation.',
      '3': 'Acute PE causes sinus tachycardia, S1Q3T3, and T-wave inversions in V1–V4 rather than horizontal V1–V3 ST depression with V7–V9 ST elevation.',
      '4': 'Waiting for serial troponins in confirmed acute coronary occlusion violates reperfusion time targets.',
    },
    pathophysiology:
      'Acute transmural occlusion of the left circumflex artery (or posterior descending/posterolateral branches of a dominant RCA) produces epicardial injury directed posteriorly, registering as reciprocal ST depression in anterior precordial leads V1–V3.',
    clinicalReasoning:
      'Whenever you see isolated horizontal ST depression maximal in V1–V3 with upright T waves and ongoing angina, flip the ECG over mentally and immediately order posterior leads V7–V9 (>=0.5 mm STE confirms posterior STEMI).',
    clinicalManagementImplications:
      'Activate the primary PCI catheterisation laboratory immediately, administer aspirin and parenteral anticoagulation, and avoid delaying reperfusion.',
    examinationPearl:
      'Posterior leads V7–V9 require only >=0.5 mm ST-segment elevation (not 1–2 mm) to confirm isolated posterior STEMI and mandate immediate primary PCI.',
    commonExaminationTrap:
      'Requiring >=1–2 mm of ST elevation in V7–V9 or dismissing V1–V3 ST depression as routine anterior subendocardial ischaemia.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0203',
    batchId: 'phase-7a-batch-05',
    title: 'Post-infarction ventricular septal defect diagnosis and haemodynamic stabilisation',
    category: 'Acute coronary syndromes',
    subcategory: 'Mechanical complications of myocardial infarction — post-MI VSD',
    learningObjective: 'Distinguish post-MI ventricular septal defect from acute papillary muscle rupture via echocardiography and oximetry, and apply mechanical afterload reduction prior to Heart Team surgical repair.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '71-year-old woman admitted 4 days after a late-presenting inferior STEMI who develops abrupt hypotension and a new loud pansystolic murmur.',
    medicalHistory: 'Hypertension, delayed presentation 28 hours after chest pain onset, treated with late RCA PCI.',
    clinicalExamination: 'BP 82/48 mmHg, HR 116 bpm, cool mottled extremities, raised JVP, palpable parasternal systolic thrill, harsh grade 4/6 pansystolic murmur loudest at the left lower sternal border, mild bibasal crackles.',
    clinicalVignette:
      'Four days after a late-presenting inferior STEMI, a 71-year-old woman deteriorates into cardiogenic shock with a newly audible grade 4/6 harsh pansystolic murmur and palpable thrill at the left lower sternal border. Bedside transthoracic echocardiography shows akinesis of the basal inferior septum with a 14 mm left-to-right colour Doppler shunt across the posterior interventricular septum into the right ventricle, mild mitral regurgitation, and hyperdynamic non-infarcted segments. Right heart catheterisation confirms a 15% oxygen saturation step-up from the right atrium (56%) to the right ventricle (71%) with Qp:Qs 2.6:1. What is the most appropriate immediate management strategy?',
    investigations: [
      { label: 'Bedside TTE', value: '14 mm basal inferior ventricular septal defect with left-to-right shunt; mild MR only', abnormal: true },
      { label: 'RHC Oximetry', value: 'RA SpO2 56% -> RV SpO2 71% (step-up +15%), Qp:Qs 2.6:1', abnormal: true },
    ],
    options: [
      'Administer high-dose intravenous phenylephrine to raise systemic vascular resistance and force forward aortic flow',
      'Perform immediate thrombolysis because the new murmur represents acute stent thrombosis',
      'Initiate Heart Team surgical consultation for VSD repair while reducing LV afterload (cautious vasodilators if BP permits and/or temporary mechanical circulatory support such as IABP or Impella/VA-ECMO to lower left-to-right shunt fraction)',
      'Defer surgical or transcatheter intervention permanently because small post-MI septal defects spontaneously close within 6 weeks',
      'Start high-dose beta-blockers to reduce right ventricular systolic pressure',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Post-MI ventricular septal defect (VSD) typically occurs 3–5 days after a late-presenting or unreperfused transmural STEMI (anterior -> apical VSD; inferior -> complex basal/posterior VSD). It is distinguished from acute papillary muscle rupture by a parasternal thrill, TTE colour-Doppler septal defect, and a right-heart oximetry step-up (>7–8%) between the RA and RV. Pure vasoconstrictors (e.g., phenylephrine) WORSEN systemic afterload and dramatically increase the left-to-right shunt, worsening shock. Management requires urgent Heart Team evaluation for surgical repair (or selected transcatheter closure) combined with afterload reduction (IABP is a cornerstone bridge to lower LV systolic pressure and shunt ratio, or advanced MCS if refractory shock). While emergency surgery is mandated in refractory shock, brief MCS-assisted stabilisation (3–7 days) to allow friable necrotic septum to fibrose may be considered by the Heart Team if haemodynamically stabilisable.',
    incorrectOptionExplanations: {
      '0': 'Pure alpha-agonists such as phenylephrine increase systemic vascular resistance (SVR), which redirects even more blood across the VSD from LV to RV and worsens systemic hypoperfusion.',
      '1': 'Fibrinolysis is strictly contraindicated in mechanical cardiac rupture and would risk catastrophic haemorrhage and free-wall rupture.',
      '3': 'Untreated post-MI VSD carries >90% mortality and does not close spontaneously.',
      '4': 'Beta-blockers precipitate cardiovascular collapse in overt cardiogenic shock.',
    },
    pathophysiology:
      'Transmural coagulation necrosis weakens the interventricular septum; systolic LV-to-RV shunting unloads LV blood into the pulmonary circulation, causing acute RV volume/pressure overload and severe systemic low-output cardiogenic shock.',
    clinicalReasoning:
      'Compare post-MI VSD vs acute papillary muscle rupture: VSD produces a parasternal thrill and an RA-to-RV oximetry step-up with relatively less fulminant pulmonary oedema initially; papillary muscle rupture produces abrupt severe flash pulmonary oedema, giant PCWP V waves, and NO RA-to-RV O2 step-up.',
    clinicalManagementImplications:
      'Avoid pure vasoconstrictors, deploy IABP (or Heart Team-selected MCS) to reduce LV afterload and Qp:Qs shunting, and coordinate surgical VSD repair.',
    examinationPearl:
      'Post-MI VSD shows an O2 saturation step-up from RA to RV; lowering LV afterload (IABP/MCS) shrinks the left-to-right shunt, whereas pure vasoconstrictors (phenylephrine) worsen shunting.',
    commonExaminationTrap:
      'Giving phenylephrine to boost MAP in post-MI VSD, inadvertently increasing SVR and driving a larger left-to-right shunt.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0204',
    batchId: 'phase-7a-batch-05',
    title: 'Avoiding routine P2Y12 inhibitor pretreatment in NSTE-ACS planned for early angiography',
    category: 'Acute coronary syndromes',
    subcategory: 'NSTE-ACS antithrombotic pharmacology — P2Y12 pretreatment rules',
    learningObjective: 'Apply the 2023 ESC ACS Class III recommendation against routine P2Y12 receptor inhibitor pretreatment in NSTE-ACS patients scheduled for an early invasive strategy (<24 hours).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '66-year-old man admitted with high-risk NSTEMI (dynamic anterior ST depression and rising hs-cTnI) scheduled for coronary angiography in 8 hours.',
    medicalHistory: 'Type 2 diabetes mellitus, hypertension, no history of stroke or bleeding.',
    clinicalExamination: 'BP 142/84 mmHg, HR 78 bpm, pain-free after sublingual nitrate, clear chest.',
    clinicalVignette:
      'A 66-year-old man with diabetes presents with high-risk NSTEMI (dynamic ST depression in V4–V6, hs-cTnI 420 ng/L) and is scheduled for early invasive coronary angiography within 8 hours. He has already received 300 mg aspirin and therapeutic subcutaneous fondaparinux (with plan for UFH bolus at PCI). The emergency team asks whether to administer a loading dose of prasugrel or ticagrelor immediately before coronary anatomy is known. According to the 2023 ESC ACS Guidelines, what is the most appropriate approach?',
    investigations: [
      { label: '12-lead ECG', value: '1.5 mm horizontal ST depression in V4–V6', abnormal: true },
      { label: 'hs-cTnI', value: '420 ng/L (URL 34 ng/L)', abnormal: true },
    ],
    options: [
      'Administer a 60 mg loading dose of prasugrel immediately in the emergency department before angiography',
      'Administer a 180 mg loading dose of ticagrelor routinely in all NSTEMI patients before angiography to prevent pre-procedural infarction',
      'Administer 600 mg clopidogrel routinely because clopidogrel never increases CABG bleeding risk',
      'Defer P2Y12 inhibitor loading until coronary anatomy is defined at angiography (routine pretreatment is Class III — not recommended when early invasive strategy <24 hours is planned), then load prasugrel (preferred over ticagrelor per ISAR-REACT 5) if proceeding to PCI',
      'Withhold both aspirin and parenteral anticoagulation until after coronary angiography is completed',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The 2023 ESC ACS Guidelines issue a Class III (Level A) recommendation AGAINST routine pretreatment with a P2Y12 receptor inhibitor in NSTE-ACS patients in whom coronary anatomy is unknown and an early invasive strategy (<24 hours) is planned. This reflects evidence from ACCOAST (prasugrel pretreatment doubled major bleeding without reducing ischaemic events) and ISAR-REACT 5 (where deferred prasugrel at PCI outperformed upstream ticagrelor on 1-year death/MI/stroke without higher bleeding). Deferring P2Y12 loading avoids major peri-procedural bleeding if urgent CABG is needed (e.g., severe left main or diabetic multivessel disease) or if angiography reveals an alternative diagnosis (e.g., aortic dissection or MINOCA).',
    incorrectOptionExplanations: {
      '0': 'Upstream prasugrel before knowing coronary anatomy in NSTE-ACS is explicitly contraindicated (ACCOAST trial showed increased major bleeding with zero ischaemic benefit).',
      '1': 'Routine upstream ticagrelor before early angiography (<24 h) is not recommended (Class III in 2023 ESC ACS) and delays urgent CABG if surgical anatomy is found.',
      '2': 'Clopidogrel irreversibly inhibits platelets for 5–7 days and substantially increases CABG surgical bleeding.',
      '4': 'Aspirin and parenteral anticoagulation MUST be initiated promptly upon NSTE-ACS diagnosis; only P2Y12 pretreatment is deferred pending early angiography.',
    },
    pathophysiology:
      'Potent P2Y12 blockade prior to defining coronary anatomy impairs haemostasis during surgical revascularisation or non-coronary emergencies while offering no measurable ischaemic reduction over a <24-hour waiting window.',
    clinicalReasoning:
      'Contrast timing windows: if early angiography (<24 h) is planned in NSTE-ACS, defer P2Y12 loading until anatomy is known (Class III against routine pretreatment); if invasive strategy is delayed (>24 h), pretreatment may be considered (Class IIb) depending on bleeding risk.',
    clinicalManagementImplications:
      'Start aspirin and parenteral anticoagulation immediately, perform early angiography, and load prasugrel (or ticagrelor) on the catheterisation table once PCI is confirmed.',
    examinationPearl:
      '2023 ESC ACS: Routine P2Y12 pretreatment in NSTE-ACS with planned early angiography (<24 h) is Class III (NOT recommended); load prasugrel at PCI once anatomy is defined (ISAR-REACT 5).',
    commonExaminationTrap:
      'Reflexively loading prasugrel or ticagrelor in the emergency department for NSTEMI patients booked for next-morning angiography.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-isar-react-5'],
    relatedModuleLinks: ['guidelines', 'trials', 'angiography'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0205',
    batchId: 'phase-7a-batch-05',
    title: 'Placebo-controlled antianginal efficacy of PCI without background antianginals (ORBITA-2)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Symptom-guided revascularisation in chronic coronary syndromes',
    learningObjective: 'Interpret ORBITA-2 trial findings showing that PCI provides genuine placebo-controlled angina relief in single- and multivessel ischaemic CCS when antianginal medications are withheld or not tolerated.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '64-year-old man with CCS class III exertional angina, single-vessel proximal RCA 85% stenosis with FFR 0.71, and intolerable dizziness/fatigue on beta-blockers and calcium channel blockers.',
    medicalHistory: 'Hypertension, hyperlipidaemia; preserved LVEF 62%; no left main disease.',
    clinicalExamination: 'BP 116/72 mmHg, HR 58 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 64-year-old man has reproducible CCS class III exertional angina caused by an isolated proximal RCA stenosis (FFR 0.71) with normal LVEF (62%). He has developed symptomatic bradycardia and orthostatic light-headedness on beta-blockers and calcium channel blockers and asks whether PCI truly relieves angina beyond a placebo effect, or whether it will prevent future myocardial infarction. Based on ORBITA-2 and ISCHEMIA, how should you counsel him?',
    investigations: [
      { label: 'Coronary angiography & FFR', value: 'Isolated 85% proximal RCA stenosis; FFR 0.71', abnormal: true },
      { label: 'TTE', value: 'LVEF 62%, no regional wall motion abnormality', abnormal: false },
    ],
    options: [
      'PCI in stable single-vessel disease reduces all-cause mortality by 40% compared with optimal medical therapy',
      'ORBITA-2 proved that PCI has zero symptomatic benefit over a sham procedure in all chronic coronary syndrome patients',
      'PCI is contraindicated in stable angina unless left ventricular ejection fraction falls below 35%',
      'ORBITA-2 only enrolled patients with unprotected left main stem disease, so its findings cannot apply to RCA stenosis',
      'PCI provides genuine placebo-controlled reduction in angina frequency and symptom score when antianginal therapy is withheld or poorly tolerated (ORBITA-2), although in stable single-vessel RCA disease it is performed for symptom relief rather than mortality reduction',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'ORBITA-2 (NEJM 2023) was a double-blind, placebo-controlled (sham PCI) trial of 301 patients with stable angina and objective ischaemia in whom antianginal medications were discontinued prior to randomisation. At 12 weeks, PCI produced a highly significant reduction in the primary angina symptom score (OR 2.21, p<0.001), reduced daily angina episodes, and improved exercise time compared with sham PCI — proving a genuine biological antianginal effect of PCI. However, consistent with ISCHEMIA and COURAGE, in stable single-vessel non-left-main CCS with preserved LVEF, PCI does NOT reduce overall mortality compared with optimal medical therapy and is indicated specifically for symptom relief when angina persists or antianginals are not tolerated.',
    incorrectOptionExplanations: {
      '0': 'ISCHEMIA and COURAGE demonstrated no all-cause mortality reduction from routine PCI over OMT in stable non-left-main CAD with preserved LVEF.',
      '1': 'ORBITA-2 actually demonstrated a clear statistically significant superiority of PCI over sham procedure for angina relief.',
      '2': 'Symptomatic angina refractory to or intolerant of medical therapy is a Class I indication for revascularisation regardless of normal LVEF.',
      '3': 'ORBITA-2 specifically excluded unprotected left main disease and enrolled single- and multivessel stable ischaemic CAD.',
    },
    pathophysiology:
      'Eliminating a flow-limiting epicardial stenosis (FFR <=0.80) restores hyperaemic coronary flow reserve during exertion, preventing demand-induced myocardial ischaemia and angina.',
    clinicalReasoning:
      'Distinguish the two distinct goals of revascularisation in CCS: (1) Prognostic benefit (left main >=50%, proximal LAD/multivessel with ischaemic LV dysfunction, or diabetic multivessel CABG) versus (2) Symptomatic relief (ORBITA-2 confirms true biological angina reduction).',
    clinicalManagementImplications:
      'Maintain foundational prognostic medical therapy (statin, aspirin, BP control) and offer physiology-guided PCI for durable angina relief.',
    examinationPearl:
      'ORBITA-2 proved PCI genuinely beats sham PCI for angina relief off antianginals, but in stable single-vessel CCS with normal LVEF the indication remains symptom relief rather than survival benefit.',
    commonExaminationTrap:
      'Confusing the earlier ORBITA-1 neutral treadmill endpoint (on intensive triple antianginals) with ORBITA-2, or claiming PCI improves survival in single-vessel RCA disease.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-orbita-2', 'trial-ischemia'],
    relatedModuleLinks: ['trials', 'guidelines', 'angiography'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0206',
    batchId: 'phase-7a-batch-05',
    title: 'Antianginal drug selection and contraindications in chronic coronary syndrome with HFrEF',
    category: 'Chronic coronary syndromes',
    subcategory: 'Pharmacological angina management in comorbid heart failure',
    learningObjective: 'Select safe antianginal agents in chronic coronary syndrome coexisting with HFrEF and recognise the Class III contraindication to non-dihydropyridine calcium channel blockers.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '69-year-old man with chronic coronary syndrome and HFrEF (LVEF 32%) who has persistent CCS class II exertional angina.',
    medicalHistory: 'Prior anterior MI, HFrEF on bisoprolol 10 mg daily, sacubitril/valsartan, eplerenone, dapagliflozin, and atorvastatin.',
    clinicalExamination: 'BP 118/70 mmHg, HR 62 bpm in sinus rhythm, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 69-year-old man with chronic coronary syndrome and HFrEF (LVEF 32%) continues to experience predictable exertional angina while walking uphill despite maximally tolerated bisoprolol 10 mg daily (resting HR 62 bpm in sinus rhythm) and full quadruple heart failure therapy. His resting BP is 118/70 mmHg. Which antianginal agent is CONTRAINDICATED in this patient?',
    investigations: [
      { label: 'Transthoracic echocardiogram', value: 'LVEF 32% with anterior wall hypokinesia', abnormal: true },
      { label: '12-lead ECG', value: 'Sinus rhythm 62 bpm, old anterior Q waves', abnormal: true },
    ],
    options: [
      'Diltiazem (non-dihydropyridine calcium channel blocker)',
      'Long-acting isosorbide mononitrate (with daily nitrate-free interval)',
      'Ranolazine',
      'Trimethazidine (or amlodipine if BP allows)',
      'Sublingual glyceryl trinitrate for acute exertional episodes',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Non-dihydropyridine calcium channel blockers (diltiazem and verapamil) possess potent negative inotropic and negative chronotropic properties and are STRICTLY CONTRAINDICATED (Class III, Level C/B) in patients with heart failure with reduced ejection fraction (HFrEF, LVEF <=40%) because they precipitate heart failure decompensation, hospitalisation, and cardiogenic shock. Safe add-on antianginal choices in HFrEF include long-acting nitrates (with a nitrate-free interval to avoid tolerance), ranolazine (neutral haemodynamic profile), trimetazidine, ivabradine (if sinus rhythm HR >=70 bpm), or dihydropyridine CCBs (amlodipine/felodipine) if blood pressure permits.',
    incorrectOptionExplanations: {
      '1': 'Long-acting nitrates reduce preload and myocardial wall tension and are safe antianginals in HFrEF.',
      '2': 'Ranolazine inhibits late sodium current without lowering heart rate, blood pressure, or contractility, making it well tolerated in HFrEF.',
      '3': 'Trimetazidine (metabolic modulator) and amlodipine (vascular-selective DHP CCB) do not worsen mortality or contractility in HFrEF.',
      '4': 'Short-acting sublingual nitrates are standard first-line acute angina relief in HFrEF unless severe hypotension or PDE5 inhibitor use is present.',
    },
    pathophysiology:
      'Diltiazem and verapamil block myocardial L-type calcium channels, depressing sarcoplasmic calcium release and systolic contractility while compounding beta-blocker-induced conduction delay.',
    clinicalReasoning:
      'In CCS + HFrEF: Beta-blocker is cornerstone #1; add long-acting nitrate, ranolazine, trimetazidine, ivabradine (if SR >=70 bpm), or amlodipine; NEVER prescribe diltiazem or verapamil.',
    clinicalManagementImplications:
      'Avoid non-DHP CCBs in all patients with LVEF <=40% and select haemodynamically neutral antianginals (e.g., ranolazine or long-acting nitrates).',
    examinationPearl:
      'Diltiazem and verapamil are Class III CONTRAINDICATED in HFrEF (LVEF <=40%) due to negative inotropy and increased HF hospitalisations.',
    commonExaminationTrap:
      'Adding diltiazem to a beta-blocker for refractory angina in a patient with impaired LV systolic function.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
      { id: 'esc-2021-hf', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0207',
    batchId: 'phase-7a-batch-05',
    title: 'Heart Team revascularisation choice in unprotected left main stem disease (EXCEL & NOBLE)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Left main coronary artery revascularisation — CABG versus PCI',
    learningObjective: 'Integrate 2024 ESC CCS guidelines and EXCEL/NOBLE 5-year outcomes to recommend CABG versus PCI in unprotected left main stem disease according to SYNTAX anatomical complexity.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '67-year-old man with stable CCS class II angina found to have unprotected distal left main stem bifurcation stenosis (75%) plus complex calcified three-vessel disease (SYNTAX score 38).',
    medicalHistory: 'Hypertension, non-diabetic, preserved LVEF 58%, low surgical risk (STS score 1.4%, EuroSCORE II 1.6%).',
    clinicalExamination: 'BP 130/78 mmHg, HR 66 bpm, good physical functional reserve.',
    clinicalVignette:
      'A 67-year-old physically active man with stable angina and LVEF 58% undergoes coronary angiography showing a 75% calcified distal left main stem bifurcation stenosis involving both proximal LAD and proximal LCx, plus chronic total occlusion of the mid-RCA. His calculated SYNTAX score is 38, and his surgical risk is low (STS 1.4%). How should the Heart Team advise him regarding CABG versus PCI under the 2024 ESC CCS and 2021 ACC/AHA/SCAI Revascularisation Guidelines?',
    investigations: [
      { label: 'Coronary angiography', value: '75% calcified distal left main bifurcation + 3-vessel CAD; SYNTAX score 38', abnormal: true },
      { label: 'Surgical risk', value: 'STS predicted mortality 1.4%; LVEF 58%', abnormal: false },
    ],
    options: [
      'PCI is superior to CABG at all SYNTAX scores because EXCEL showed lower 5-year repeat revascularisation with PCI',
      'CABG is strongly recommended (Class I) over PCI in unprotected left main disease with high anatomical complexity (SYNTAX >=33) and low surgical risk, providing superior freedom from spontaneous MI and repeat revascularisation',
      'Optimal medical therapy alone without revascularisation is Class I in unprotected >=70% left main stenosis because of the ISCHEMIA trial',
      'PCI is Class I regardless of SYNTAX score whenever the patient is non-diabetic',
      'Routine bare-metal stenting of the left main is preferred over drug-eluting stents to shorten DAPT duration',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Unprotected left main stem stenosis >=50% was EXCLUDED from ISCHEMIA and remains a Class I indication for revascularisation to improve survival. Both the 2024 ESC CCS Guidelines and 2021 ACC/AHA/SCAI Revascularisation Guidelines give CABG a Class I (Level A) recommendation across ALL SYNTAX scores in surgically eligible patients with left main disease. In low-to-intermediate anatomical complexity (SYNTAX <=22, and selectively 23–32 with low-complexity left main anatomy per EXCEL/NOBLE), PCI is an acceptable alternative (ESC 2024 Class I for low complexity SYNTAX <=22, Class IIa/IIb for intermediate depending on surgical risk). However, in HIGH anatomical complexity (SYNTAX >=33), PCI is NOT recommended (Class III) when surgical risk is low because CABG yields markedly lower spontaneous MI, lower repeat revascularisation, and better survival.',
    incorrectOptionExplanations: {
      '0': 'Both EXCEL and NOBLE demonstrated significantly HIGHER repeat revascularisation (and higher non-procedural MI in NOBLE) with PCI compared with CABG at 5 years.',
      '2': 'ISCHEMIA explicitly excluded unprotected left main stem stenosis >=50% using mandatory pre-randomisation CCTA.',
      '3': 'High anatomical complexity (SYNTAX >=33) strongly favours CABG even in non-diabetic patients.',
      '4': 'Contemporary drug-eluting stents with intravascular imaging guidance are mandatory whenever left main PCI is performed.',
    },
    pathophysiology:
      'CABG bypasses the entire proximal atherosclerotic plaque burden (providing collateralised protection against future plaque rupture across multiple complex lesions), whereas complex multivessel/left-main bifurcation stenting leaves vulnerable proximal segments exposed to restenosis and thrombosis.',
    clinicalReasoning:
      'Always evaluate three variables in unprotected left main Heart Team discussions: (1) Surgical eligibility/risk, (2) Anatomical complexity (SYNTAX <=22 vs 23–32 vs >=33), and (3) Ability to achieve complete revascularisation.',
    clinicalManagementImplications:
      'Refer to cardiac surgery for CABG (preferring LIMA-to-LAD conduit) alongside lifelong secondary prevention.',
    examinationPearl:
      'Unprotected left main + high SYNTAX (>=33) + low surgical risk = CABG is Class I (and PCI is Class III in ESC guidelines); remember ISCHEMIA excluded left main >=50%.',
    commonExaminationTrap:
      'Applying ISCHEMIA conservative management to left main disease or offering PCI as Class I despite a SYNTAX score of 38.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-excel', 'trial-noble', 'trial-syntax'],
    relatedModuleLinks: ['trials', 'angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0208',
    batchId: 'phase-7a-batch-05',
    title: 'Acute hypertensive flash pulmonary oedema management with NIV and vasodilators',
    category: 'Heart failure',
    subcategory: 'Acute heart failure — sympathetic crashing acute pulmonary oedema',
    learningObjective: 'Prioritise non-invasive positive pressure ventilation and intravenous vasodilators alongside loop diuretics in acute hypertensive pulmonary oedema.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '74-year-old woman brought by ambulance in severe respiratory distress with pink frothy sputum and severe hypertension.',
    medicalHistory: 'Long-standing poorly controlled hypertension, HFpEF, stage 3a CKD.',
    clinicalExamination: 'BP 218/116 mmHg, HR 118 bpm, RR 34/min, SpO2 84% on room air, diffuse inspiratory crackles to both apices, upright orthopnoea, no leg oedema.',
    clinicalVignette:
      'A 74-year-old woman arrives in severe acute respiratory distress with SpO2 84% on room air, BP 218/116 mmHg, HR 118 bpm, and bilateral pulmonary crackles up to the apices. She has no peripheral oedema. Chest radiograph confirms florid alveolar pulmonary oedema, and ECG shows LVH with strain without acute ST elevation. What is the most appropriate immediate first-line management?',
    investigations: [
      { label: 'Vital signs', value: 'BP 218/116 mmHg, HR 118 bpm, RR 34/min, SpO2 84% on air', abnormal: true },
      { label: 'Chest X-ray', value: 'Bilateral perihilar bat-wing alveolar pulmonary oedema', abnormal: true },
    ],
    options: [
      'Administer intravenous morphine 10 mg bolus alone and wait 2 hours to assess response',
      'Give 1,000 mL intravenous normal saline bolus before starting diuretics to protect renal perfusion',
      'Initiate immediate non-invasive positive pressure ventilation (CPAP or BiPAP), intravenous vasodilator therapy (glyceryl trinitrate infusion), and intravenous loop diuretic while avoiding routine opiates',
      'Administer intravenous dobutamine infusion to augment left ventricular contractility',
      'Perform immediate endotracheal intubation before attempting non-invasive ventilation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Hypertensive acute pulmonary oedema (vascular redistribution / sympathetic crashing acute pulmonary oedema) is primarily driven by acute severe afterload elevation and fluid shift from the splanchnic/systemic vasculature into the pulmonary interstitium rather than massive total-body fluid overload. Under the 2021 ESC HF Guidelines, immediate non-invasive positive pressure ventilation (NIV — CPAP or BiPAP, Class IIa, Level B) rapidly decreases work of breathing, improves oxygenation, reduces LV preload/afterload, and cuts intubation rates. Concurrent intravenous vasodilators (nitroglycerin/GTN, Class IIb/IIa when SBP >110 mmHg) rapidly lower LV filling pressure and SVR, accompanied by IV loop diuretics. Routine morphine is NO LONGER recommended (Class III) because observational studies link it to higher mechanical ventilation and mortality.',
    incorrectOptionExplanations: {
      '0': 'Routine opiate administration in acute HF is Class III (avoid) due to respiratory depression, higher intubation rates, and increased mortality.',
      '1': 'Intravenous fluid boluses worsen pulmonary capillary hydrostatic pressure and can trigger respiratory arrest.',
      '3': 'Inotropes (dobutamine) are harmful (Class III) in hypertensive pulmonary oedema without hypoperfusion/cardiogenic shock and provoke ischaemia and arrhythmias.',
      '4': 'NIV should be initiated promptly in awake cooperative patients before resorting to invasive intubation.',
    },
    pathophysiology:
      'Abrupt sympathetic surge elevates systemic vascular resistance, impairing LV ejection into a stiff arterial tree and causing rapid retrograde transmission of high LA pressure into pulmonary capillaries.',
    clinicalReasoning:
      'Match acute HF phenotype to therapy: "Wet and Hypertensive (SBP >110–140)" -> NIV + IV vasodilator (GTN) + IV loop diuretic; "Wet and Cold (Hypoperfused)" -> careful inotrope/vasopressor + diuresis/MCS.',
    clinicalManagementImplications:
      'Apply CPAP/BiPAP immediately, titrate IV nitroglycerin to lower SBP by ~20–25% initially, administer IV furosemide, and investigate precipitants (e.g., ACS, renal artery stenosis, medication non-adherence).',
    examinationPearl:
      'In acute hypertensive pulmonary oedema (SBP >110 mmHg): NIV (CPAP/BiPAP) + IV nitroglycerin + IV loop diuretic; AVOID routine morphine (Class III) and inotropes.',
    commonExaminationTrap:
      'Selecting routine intravenous morphine ("LMNOP" outdated mnemonic) despite ESC Class III recommendation against routine opiates in acute HF.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['guidelines', 'cases'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0209',
    batchId: 'phase-7a-batch-05',
    title: 'Vericiguat soluble guanylate cyclase stimulator in worsening HFrEF (VICTORIA)',
    category: 'Heart failure',
    subcategory: 'Second-line HFrEF pharmacotherapy after recent worsening HF event',
    learningObjective: 'Identify the exact guideline indication, mechanism, and clinical trial evidence (VICTORIA) for vericiguat in patients with recent worsening HFrEF despite quadruple GDMT.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '67-year-old man discharged 6 weeks ago after an acute HFrEF hospitalisation requiring IV furosemide, still NYHA class III despite maximally tolerated quadruple GDMT.',
    medicalHistory: 'Ischaemic cardiomyopathy (LVEF 28%), permanent atrial fibrillation (resting HR 74 bpm), eGFR 38 mL/min/1.73 m2.',
    clinicalExamination: 'BP 114/68 mmHg, HR 74 bpm irregularly irregular, euvolaemic.',
    clinicalVignette:
      'A 67-year-old man with ischaemic HFrEF (LVEF 28%) and permanent atrial fibrillation was hospitalised 6 weeks ago for worsening heart failure requiring intravenous diuretics. He is now euvolaemic on maximally tolerated sacubitril/valsartan, carvedilol, spironolactone, and empagliflozin, with BP 114/68 mmHg, eGFR 38 mL/min/1.73 m2, and NT-proBNP 2,400 pg/mL, but remains NYHA class III. Which additional oral agent carries a Class IIb recommendation in both ESC and AHA/ACC/HFSA guidelines based on the VICTORIA trial to reduce cardiovascular death or HF hospitalisation?',
    investigations: [
      { label: 'TTE & Rhythm', value: 'LVEF 28%, permanent atrial fibrillation (HR 74 bpm)', abnormal: true },
      { label: 'Labs', value: 'eGFR 38 mL/min/1.73 m2, NT-proBNP 2,400 pg/mL, K+ 4.7 mmol/L', abnormal: true },
    ],
    options: [
      'Ivabradine 5 mg twice daily',
      'Amlodipine 10 mg once daily',
      'Flecainide 100 mg twice daily',
      'Vericiguat (oral soluble guanylate cyclase stimulator) titrated from 2.5 mg to 10 mg once daily',
      'Omecamtiv mecarbil combined with sildenafil',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Vericiguat is an oral soluble guanylate cyclase (sGC) stimulator that directly stimulates sGC and sensitises it to endogenous nitric oxide, restoring cyclic GMP (cGMP) signalling to improve myocardial relaxation, vascular tone, and endothelial function. In the VICTORIA trial (5,050 patients with LVEF <45% and recent worsening HF event — hospitalisation within 6 months or IV outpatient diuretic within 3 months), vericiguat significantly reduced the primary composite of cardiovascular death or first HF hospitalisation (HR 0.90, 95% CI 0.82–0.98; absolute risk reduction 4.2 events per 100 patient-years) with tolerability down to eGFR >=15 mL/min/1.73 m2. Both ESC 2021 and AHA/ACC/HFSA 2022 HF guidelines grant vericiguat a Class IIb (Level B-R) recommendation in high-risk worsening HFrEF on GDMT.',
    incorrectOptionExplanations: {
      '0': 'Ivabradine requires sinus rhythm (If channel acts on the sinoatrial node) and is completely ineffective in permanent atrial fibrillation.',
      '1': 'Amlodipine has neutral outcomes in HFrEF and does not reduce HF hospitalisation or mortality.',
      '2': 'Class IC antiarrhythmics (flecainide) are strictly contraindicated (Class III) in ischaemic/structural HFrEF due to proarrhythmic mortality (CAST).',
      '4': 'Sildenafil (PDE5 inhibitor) is contraindicated alongside sGC stimulators and has no proven benefit in HFrEF; omecamtiv mecarbil is not approved for standard guideline therapy.',
    },
    pathophysiology:
      'Oxidative stress and endothelial dysfunction in worsening HFrEF deplete nitric oxide bioavailability and impair sGC–cGMP–PKG signalling, promoting myocardial stiffness and vasoconstriction; vericiguat bypasses NO deficiency by directly stimulating sGC.',
    clinicalReasoning:
      'Notice the patient has permanent AF (eliminating ivabradine) and recent worsening HFrEF on full quadruple therapy with SBP >=100 mmHg and eGFR >=15 — the exact VICTORIA eligibility window for vericiguat.',
    clinicalManagementImplications:
      'Start vericiguat 2.5 mg once daily and uptitrate every 2 weeks to 10 mg daily as tolerated by blood pressure; never co-administer with PDE5 inhibitors or long-acting nitrates (hypotension risk).',
    examinationPearl:
      'Vericiguat (sGC stimulator, VICTORIA trial) is indicated (Class IIb) in HFrEF with a RECENT worsening HF event despite quadruple GDMT, works even in AF and eGFR down to 15, and must NOT be combined with PDE5 inhibitors.',
    commonExaminationTrap:
      'Choosing ivabradine in a patient with permanent atrial fibrillation.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-victoria'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0210',
    batchId: 'phase-7a-batch-05',
    title: 'Lifelong continuation of GDMT in Heart Failure with Improved Ejection Fraction (HFimpEF)',
    category: 'Heart failure',
    subcategory: 'HFimpEF long-term management — relapse prevention',
    learningObjective: 'Recognise that LVEF normalisation represents myocardial remission rather than cure and maintain quadruple GDMT indefinitely in HFimpEF.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '52-year-old man with prior non-ischaemic dilated cardiomyopathy (initial LVEF 26% 18 months ago) now asymptomatic with normalised LVEF 56%.',
    medicalHistory: 'Treated with sacubitril/valsartan, carvedilol, spironolactone, and dapagliflozin for 18 months; negative genetic panel; abstinent from alcohol.',
    clinicalExamination: 'BP 118/74 mmHg, HR 62 bpm, NYHA class I, euvolaemic.',
    clinicalVignette:
      'A 52-year-old man diagnosed 18 months ago with non-ischaemic dilated cardiomyopathy (baseline LVEF 26%, LVEDD 64 mm, NT-proBNP 3,200 pg/mL) has adhered strictly to quadruple GDMT (sacubitril/valsartan, carvedilol, spironolactone, dapagliflozin). Repeat echocardiography now reveals an LVEF of 56%, normal LV dimensions (LVEDD 50 mm), and NT-proBNP 68 pg/mL. He feels completely well (NYHA class I) and asks to discontinue all heart failure medications because his heart has "recovered." What is the most appropriate guideline recommendation?',
    investigations: [
      { label: 'Repeat TTE (18 months)', value: 'LVEF improved from 26% to 56%; LVEDD normalised from 64 mm to 50 mm', abnormal: false },
      { label: 'NT-proBNP', value: '68 pg/mL (previously 3,200 pg/mL)', abnormal: false },
    ],
    options: [
      'Discontinue all four heart failure medications immediately and repeat an echocardiogram in 2 years',
      'Stop beta-blocker and ARNI first because SGLT2 inhibitor monotherapy prevents cardiomyopathy relapse',
      'Taper off GDMT over 3 months because normalisation of LVEDD and NT-proBNP proves permanent myocardial cure',
      'Switch from quadruple GDMT to low-dose loop diuretic monotherapy to prevent fluid retention',
      'Continue guideline-directed medical therapy indefinitely (Class I) to prevent relapse of heart failure and left ventricular systolic dysfunction (HFimpEF represents remission rather than cure)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Heart Failure with Improved Ejection Fraction (HFimpEF: baseline LVEF <=40% improving to >40% with >=10% absolute increase) represents therapeutic REMISSION rather than permanent biological cure. In the TRED-HF randomised trial (Lancet 2019), phased withdrawal of HF therapy in asymptomatic recovered DCM patients caused relapse of LV dysfunction/HF in 44% within just 6 months (versus 0% in those continuing GDMT). Consequently, the 2022 AHA/ACC/HFSA Heart Failure Guidelines and 2021 ESC HF Guidelines give a Class I (Level B-R) recommendation to CONTINUE GDMT indefinitely in patients with HFimpEF even when completely asymptomatic.',
    incorrectOptionExplanations: {
      '0': 'Complete GDMT withdrawal precipitates rapid ventricular redilatation and symptomatic HF relapse in nearly half of patients within 6 months.',
      '1': 'Withdrawing neurohormonal blockade (beta-blocker/ARNI/MRA) removes the core remodelling protection.',
      '2': 'Normalised LVEDD and NT-proBNP do not guarantee freedom from relapse once neurohormonal antagonism is removed (TRED-HF enrolled patients with normal LVEDV and NT-proBNP <250 pg/L).',
      '3': 'Loop diuretics do not prevent adverse ventricular remodelling and are actually the only class that can be cautiously reduced/stopped if euvolaemic.',
    },
    pathophysiology:
      'Despite macroscopic reverse remodelling, persistent ultrastructural, transcriptional, and extracellular matrix abnormalities remain present in myocardium; unopposed sympathetic and RAAS reactivation drives swift recurrent dilatation.',
    clinicalReasoning:
      'Distinguish loop diuretics (which may be tapered when strictly euvolaemic) from foundational disease-modifying GDMT (ARNI/ACEi, beta-blocker, MRA, SGLT2i — continued indefinitely in HFimpEF).',
    clinicalManagementImplications:
      'Counsel the patient on the concept of myocardial remission, maintain all four GDMT pillars, and perform periodic clinical and echocardiographic follow-up.',
    examinationPearl:
      'HFimpEF = remission, NOT cure (TRED-HF: 44% relapse within 6 months upon drug withdrawal) -> Class I recommendation to CONTINUE GDMT indefinitely.',
    commonExaminationTrap:
      'Stopping beta-blockers and RAAS inhibitors once LVEF recovers above 50% and NT-proBNP normalises.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0211',
    batchId: 'phase-7a-batch-05',
    title: 'Hydralazine plus isosorbide dinitrate in self-identified Black patients with persistent HFrEF',
    category: 'Heart failure',
    subcategory: 'Adjunctive HFrEF mortality-reducing therapy — H-ISDN',
    learningObjective: 'Apply the Class I guideline indication for fixed-dose hydralazine plus isosorbide dinitrate in self-identified African-ancestry patients with symptomatic NYHA III–IV HFrEF despite optimal GDMT.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '61-year-old self-identified Black man with non-ischaemic HFrEF (LVEF 30%) who remains NYHA class III with exertional dyspnoea despite optimal quadruple GDMT.',
    medicalHistory: 'Hypertension, HFrEF on sacubitril/valsartan 97/103 mg BD, carvedilol 25 mg BD, spironolactone 25 mg OD, dapagliflozin 10 mg OD.',
    clinicalExamination: 'BP 134/82 mmHg, HR 64 bpm in sinus rhythm, JVP normal, clear lung fields.',
    clinicalVignette:
      'A 61-year-old self-identified Black man with non-ischaemic HFrEF (LVEF 30%, narrow QRS 96 ms) remains persistently limited in NYHA class III despite maximally tolerated target doses of sacubitril/valsartan, carvedilol, spironolactone, and dapagliflozin. His resting blood pressure is 134/82 mmHg and heart rate is 64 bpm in sinus rhythm. Which additional pharmacological therapy carries a Class I (Level A) AHA/ACC/HFSA and Class IIa ESC recommendation to reduce mortality and heart failure hospitalisations?',
    investigations: [
      { label: 'TTE & ECG', value: 'LVEF 30%, sinus rhythm 64 bpm, QRS 96 ms', abnormal: true },
      { label: 'Vital signs', value: 'BP 134/82 mmHg, HR 64 bpm', abnormal: false },
    ],
    options: [
      'Combination hydralazine plus isosorbide dinitrate (H-ISDN) titrated toward target doses',
      'Replace sacubitril/valsartan with hydralazine plus isosorbide dinitrate while discontinuing the ARNI',
      'Add ivabradine 7.5 mg twice daily',
      'Add moxonidine for central sympathetic inhibition',
      'Implant a cardiac resynchronisation therapy defibrillator (CRT-D) immediately',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the A-HeFT trial, adding fixed-dose hydralazine plus isosorbide dinitrate (H-ISDN) to standard neurohormonal therapy in self-identified Black patients with NYHA class III–IV HFrEF produced a 43% relative reduction in all-cause mortality and a 33% reduction in first HF hospitalisation, leading to early trial termination for efficacy. The 2022 AHA/ACC/HFSA HF Guidelines assign a Class I (Level A) recommendation (and ESC 2021 Class IIa, Level B) to ADD H-ISDN on top of optimal GDMT (never replacing ARNI/ACEi unless RAAS inhibitors are contraindicated or not tolerated).',
    incorrectOptionExplanations: {
      '1': 'H-ISDN must be ADDED to ARNI/ACEi/ARB rather than substituting for it (substitution is only a Class IIb option when patients cannot tolerate any RAAS inhibitor due to severe hyperkalaemia or renal dysfunction).',
      '2': 'Ivabradine requires a resting sinus heart rate >=70 bpm despite maximally tolerated beta-blocker; his HR is already 64 bpm.',
      '3': 'Moxonidine increased mortality in HFrEF (MOXCON trial) and is contraindicated.',
      '4': 'CRT is contraindicated (Class III) when QRS duration is <130 ms (his QRS is narrow at 96 ms).',
    },
    pathophysiology:
      'Isosorbide dinitrate supplies exogenous nitric oxide for venodilation, while hydralazine provides arterial afterload reduction and acts as an antioxidant that inhibits nitrate tolerance and preserves NO bioavailability.',
    clinicalReasoning:
      'Verify two key H-ISDN rules: (1) Class I (ACC/AHA) / IIa (ESC) ADD-ON to GDMT in self-identified Black patients with NYHA III–IV HFrEF; (2) Class IIb alternative in ANY HFrEF patient who cannot tolerate ACEi/ARNI/ARB.',
    clinicalManagementImplications:
      'Start hydralazine 37.5 mg + isosorbide dinitrate 20 mg three times daily (or equivalent) and titrate to 75/40 mg TID as tolerated by BP, monitoring for headache and drug-induced lupus at high hydralazine doses.',
    examinationPearl:
      'H-ISDN is a Class I (AHA/ACC/HFSA) ADD-ON to GDMT (never a replacement for ARNI/ACEi unless intolerant) in self-identified Black patients with NYHA III–IV HFrEF.',
    commonExaminationTrap:
      'Stopping sacubitril/valsartan to switch to H-ISDN, or choosing CRT when the QRS is narrow (96 ms).',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2021-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0212',
    batchId: 'phase-7a-batch-05',
    title: 'Takotsubo cardiomyopathy complicated by dynamic LVOT obstruction and shock',
    category: 'Cardiomyopathies',
    subcategory: 'Takotsubo (stress) cardiomyopathy — acute haemodynamic management',
    learningObjective: 'Diagnose dynamic LVOT obstruction complicating apical ballooning Takotsubo cardiomyopathy and manage shock with fluids, beta-blockade, and pure alpha-agonists while strictly avoiding catecholamine inotropes.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '68-year-old postmenopausal woman presenting with chest pain and hypotension hours after the sudden bereavement of her spouse.',
    medicalHistory: 'Hypothyroidism on levothyroxine; no cardiovascular risk factors.',
    clinicalExamination: 'BP 84/52 mmHg, HR 114 bpm, new harsh grade 3/6 mid-systolic murmur at the left sternal border radiating to the apex, mild bibasal crackles.',
    clinicalVignette:
      'A 68-year-old woman presents with acute chest pain 4 hours after learning of her husband’s unexpected death. ECG shows anterior ST elevation in V2–V5 with deep T-wave inversions; urgent coronary angiography reveals completely normal unobstructed coronary arteries, and left ventriculography shows classic apical akinesis with hypercontractile basal segments. Two hours later her BP falls to 84/52 mmHg with a new harsh systolic murmur. Urgent bedside echocardiography demonstrates systolic anterior motion (SAM) of the anterior mitral leaflet with a peak dynamic LVOT gradient of 68 mmHg and moderate posteriorly directed mitral regurgitation. What is the most appropriate immediate management?',
    investigations: [
      { label: 'Coronary angiography', value: 'Unobstructed epicardial coronary arteries; apical ballooning with hyperdynamic base', abnormal: true },
      { label: 'Bedside TTE', value: 'Hypercontractile basal septum, SAM of anterior mitral leaflet, peak LVOT gradient 68 mmHg, moderate MR', abnormal: true },
    ],
    options: [
      'Start intravenous dobutamine infusion to augment apical contractility and cardiac output',
      'Administer cautious intravenous crystalloid volume resuscitation, initiate a short-acting cardioselective beta-blocker (e.g., esmolol) to reduce basal hypercontractility, and use a pure vasoconstrictor (phenylephrine) if vasopressor support is required — strictly avoiding catecholamine inotropes and vasodilators',
      'Insert an intra-aortic balloon pump (IABP) immediately to rapidly unload LV afterload',
      'Give high-dose intravenous furosemide and nitroglycerin infusion to reduce preload',
      'Administer intravenous adrenaline bolus to restore systolic blood pressure above 120 mmHg',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Approximately 15–25% of patients with apical-ballooning Takotsubo cardiomyopathy develop dynamic left ventricular outflow tract obstruction (LVOTO) driven by compensatory basal hypercontractility and systolic anterior motion (SAM) of the mitral valve. Exogenous catecholamine inotropes (dobutamine, adrenaline, noradrenaline), diuretics, vasodilators (nitrates), and IABP (which lowers afterload) all CATASTROPHICALLY WORSEN dynamic LVOTO and shock! The correct physiological management is: (1) gentle preload augmentation (IV fluids if no severe pulmonary oedema), (2) short-acting IV beta-blocker (esmolol) to blunt basal hypercontractility and prolong diastole, and (3) pure alpha-1 agonist (phenylephrine) if blood pressure support is needed (raises afterload without beta-1 stimulation).',
    incorrectOptionExplanations: {
      '0': 'Dobutamine stimulates beta-1 receptors, worsening basal hypercontractility, SAM, and LVOT obstruction.',
      '2': 'IABP reduces systolic afterload, which paradoxically aggravates dynamic LVOT obstruction and SAM.',
      '3': 'Preload reduction with furosemide and nitrates shrinks LV cavity size, pulling the mitral leaflet closer to the septum and intensifying obstruction.',
      '4': 'Exogenous adrenaline directly exacerbates catecholamine-mediated myocardial stunning and basal hyperdynamic obstruction.',
    },
    pathophysiology:
      'Catecholamine surge causes apical stunning (high beta-2 receptor density at apex) alongside hyperdynamic basal segments, creating Venturi/drag forces that pull the anterior mitral leaflet into the LVOT during systole.',
    clinicalReasoning:
      'In ANY hypotensive Takotsubo patient, perform bedside echocardiography BEFORE starting an inotrope! Presence of LVOTO/SAM completely reverses standard cardiogenic shock management (fluids + esmolol + phenylephrine instead of dobutamine/IABP).',
    clinicalManagementImplications:
      'Check bedside echo for LVOTO in all unstable Takotsubo patients; avoid catecholamines, nitrates, diuretics, and IABP when LVOTO is present; consider VA-ECMO if refractory shock.',
    examinationPearl:
      'Takotsubo + hypotension + new systolic murmur = check bedside echo for dynamic LVOTO/SAM! Treat with fluids + esmolol + phenylephrine; NEVER give dobutamine, nitrates, or IABP.',
    commonExaminationTrap:
      'Starting dobutamine or inserting an IABP for cardiogenic shock in Takotsubo without checking for LVOT obstruction first.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'cases', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0213',
    batchId: 'phase-7a-batch-05',
    title: 'Cardiac sarcoidosis diagnosis and primary prevention ICD indication despite LVEF >35%',
    category: 'Cardiomyopathies',
    subcategory: 'Inflammatory and infiltrative cardiomyopathies — cardiac sarcoidosis',
    learningObjective: 'Recognise the diagnostic multimodal imaging signature of cardiac sarcoidosis (CMR LGE + FDG-PET) and apply Class I/IIa ICD implantation criteria independent of the 35% LVEF threshold.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '46-year-old man with biopsy-proven pulmonary sarcoidosis presenting with symptomatic Mobitz type II AV block progressing to complete heart block.',
    medicalHistory: 'Mediastinal lymphadenopathy with non-caseating granulomas on EBUS biopsy 2 years ago.',
    clinicalExamination: 'BP 118/72 mmHg, HR 38 bpm (complete heart block with junctional escape), clear lung fields.',
    clinicalVignette:
      'A 46-year-old man with known biopsy-proven pulmonary sarcoidosis presents with light-headedness and complete atrioventricular block (escape rate 38 bpm). Echocardiography shows basal interventricular septal thinning with LVEF 46%. Cardiac MRI demonstrates patchy subepicardial and mid-wall late gadolinium enhancement involving the basal septum and lateral wall (14% LV mass), and fasting cardiac 18F-FDG PET shows corresponding intense focal myocardial FDG uptake with resting perfusion defects. He requires permanent pacing for complete AV block. Which device and therapy strategy is most appropriate?',
    investigations: [
      { label: 'Cardiac MRI', value: 'Basal septal thinning, LVEF 46%, patchy subepicardial/mid-wall LGE (14% LV mass)', abnormal: true },
      { label: '18F-FDG PET', value: 'Focal myocardial hypermetabolism with matched perfusion defects (active inflammation)', abnormal: true },
    ],
    options: [
      'Implant a standard dual-chamber pacemaker only, because LVEF >35% excludes an ICD indication',
      'Start high-dose corticosteroids alone and withhold any cardiac implantable electronic device because AV block always resolves permanently',
      'Initiate corticosteroid immunosuppression for active myocardial inflammation AND implant an ICD (rather than a pacemaker alone — Class I/IIa recommendation in cardiac sarcoidosis whenever permanent pacing is indicated or extensive LGE is present, even with LVEF >35%)',
      'Implant a leadless VVI pacemaker because sarcoidosis precludes transvenous pacing leads',
      'Perform immediate catheter ablation of the basal septum to prevent ventricular tachycardia',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Cardiac sarcoidosis carries a markedly elevated risk of sudden arrhythmic death even when LVEF exceeds 35% because patchy granulomatous inflammation and fibrosis create re-entrant ventricular tachycardia circuits. Under both the 2022 ESC Ventricular Arrhythmia/SCD Guidelines and the 2017 AHA/ACC/HRS VA/SCD Guidelines, patients with cardiac sarcoidosis who have an indication for permanent pacing (such as high-grade/complete AV block) should receive an ICD (Class IIa in ESC 2022 / Class IIa in AHA/ACC/HRS, and Class I when LVEF <=35% or sustained VT/arrest occurs) rather than a pacemaker alone, alongside immunosuppression (corticosteroids ± steroid-sparing methotrexate) guided by active FDG-PET inflammation. Extensive LGE on CMR is an additional major arrhythmic risk marker justifying ICD even with LVEF >35%.',
    incorrectOptionExplanations: {
      '0': 'Relying solely on the standard LVEF <=35% threshold misses high-risk sudden death in cardiac sarcoidosis with conduction block and extensive LGE.',
      '1': 'Although steroids can occasionally improve AV conduction, recovery is unpredictable and late relapse/sudden death risk remains high; device protection must not be withheld.',
      '3': 'A leadless VVI pacemaker provides neither AV synchrony nor defibrillation protection against ventricular arrhythmias.',
      '4': 'Catheter ablation is reserved for refractory recurrent VT after immunosuppression and antiarrhythmic therapy, not as first-line monotherapy during active FDG-avid inflammation.',
    },
    pathophysiology:
      'Non-caseating granulomatous infiltration preferentially targets the basal interventricular septum (causing AV block and septal thinning) and left ventricular epicardium/mid-myocardium, creating fibrotic islands that sustain scar-related re-entrant VT.',
    clinicalReasoning:
      'In young or middle-aged adults (<60 years) presenting with unexplained high-grade AV block or VT, always screen for cardiac sarcoidosis (CMR + fasting FDG-PET). If a pacemaker is needed in cardiac sarcoidosis -> upgrade directly to an ICD (or CRT-D if high RV pacing burden/LVEF <=50%).',
    clinicalManagementImplications:
      'Initiate immunosuppression (prednisolone ± methotrexate) for active FDG-PET inflammation, implant a dual-chamber ICD (or CRT-D/physiologic pacing ICD), and monitor response with serial FDG-PET.',
    examinationPearl:
      'Cardiac sarcoidosis + indication for permanent pacing (e.g., AV block) or significant LGE -> implant an ICD (not just a pacemaker) even if LVEF >35%, plus immunosuppression for active FDG-PET uptake.',
    commonExaminationTrap:
      'Implanting a pacemaker alone because LVEF is 46% (>35%), leaving the patient unprotected against sudden arrhythmic death.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C-LD' },
    ],
    relatedModuleLinks: ['cmr', 'ecg', 'guidelines'],
  }),
];
