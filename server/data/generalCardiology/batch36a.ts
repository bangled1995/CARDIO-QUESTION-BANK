import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_36A_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1751',
    batchId: 'phase-7a-batch-36',
    title: 'Right ventricular myocardial infarction complicating inferior STEMI: V4R diagnosis and strict avoidance of nitrates',
    category: 'Acute coronary syndromes',
    subcategory: 'Right ventricular STEMI haemodynamics',
    learningObjective: 'Diagnose right ventricular infarction via right-sided lead V4R ST elevation and manage preload-dependent hypotension with cautious isotonic fluid boluses and urgent RCA reperfusion while strictly avoiding nitrates.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Hypertension and smoking; 70 minutes of crushing substernal chest pain and lightheadedness.',
    clinicalExamination: 'BP 82/50 mmHg, HR 62 bpm, markedly elevated JVP (+10 cm) rising further on inspiration (Kussmaul sign), completely CLEAR lung fields without crackles.',
    clinicalVignette: 'The standard 12-lead ECG reveals 3 mm ST-segment elevation in leads II, III, and aVF (with ST elevation in lead III exceeding lead II) and 1 mm ST elevation in lead V1. Right-sided precordial leads confirm 2 mm ST-segment elevation in lead V4R. Primary PCI cath lab transfer is activated immediately.',
    investigations: [
      { label: '12-lead + right-sided ECG', value: 'Inferior STE (III > II) + STE in V1 + 2 mm ST elevation in right-sided lead V4R', abnormal: true },
      { label: 'Bedside clinical triad', value: 'Hypotension (82/50), distended JVP with Kussmaul sign, CLEAR lung fields', abnormal: true }
    ],
    options: [
      'Strictly AVOID nitroglycerin, opioids, and loop diuretics (which slash RV preload and cause catastrophic shock), administer cautious boluses of isotonic saline (250–500 mL guided by clinical/echo response), maintain AV synchrony, and expedite immediate primary PCI of the proximal right coronary artery',
      'Administer sublingual nitroglycerin 800 ug and intravenous furosemide 80 mg immediately because JVP is +10 cm',
      'Start high-dose intravenous metoprolol bolus to reduce inferior infarct size before primary PCI',
      'Insert a single-chamber VVI temporary ventricular pacemaker set at 110 bpm regardless of sinus rhythm',
      'Delay primary PCI for 12 hours until central venous pressure normalises below 5 mmHg'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Proximal right coronary artery occlusion proximal to the RV marginal branches causes acute right ventricular infarction in ~30–50% of inferior STEMIs, classically revealed by ST elevation in lead III > II, ST elevation in V1, and >=0.5–1 mm ST elevation in right-sided lead V4R (highest sensitivity and specificity!), coupled with the bedside triad of hypotension, elevated JVP (Kussmaul sign), and CLEAR lung fields. Because the ischaemic, stiff, hypocontractile RV becomes critically PRELOAD-DEPENDENT to drive blood passively across the pulmonary vascular bed into the LV, venodilators (nitrates, morphine) and diuretics collapse RV filling pressure and precipitate profound cardiogenic shock! Management centres on strict avoidance of nitrates/diuretics, cautious volume loading with isotonic crystalloid (avoiding excessive fluid overload >1–2 L that bows the septum leftward!), preserving atrial kick/AV synchrony, inotropes (dobutamine/noradrenaline) if needed, and emergent primary PCI.',
    incorrectOptionExplanations: {
      '1': 'Elevated JVP here reflects right ventricular ischaemic failure, NOT left-sided pulmonary oedema (lungs are clear!); nitrates and furosemide obliterate RV preload and cause immediate cardiovascular collapse.',
      '2': 'IV beta-blockers are contraindicated in acute STEMI with hypotension/low-output RV shock (COMMIT trial harm) and worsen conduction block in proximal RCA occlusion.',
      '3': 'VVI pacing destroys atrial kick ("atrial transport"), which is vital to fill the stiff ischaemic RV; if high-grade AV block occurs, dual-chamber (AV sequential) pacing is required.',
      '4': 'Immediate reperfusion of the proximal RCA is the single most effective therapy to reverse acute RV stunning and shock.'
    },
    pathophysiology: 'Acute ischaemia of the RV free wall impairs RV systolic ejection, dropping LV preload and systemic cardiac output while venous return backs up into the systemic veins (elevated JVP, Kussmaul sign) leaving the pulmonary vasculature relatively underfilled (clear lungs).',
    clinicalReasoning: 'Inferior STEMI (III > II) + V4R STE + hypotension + raised JVP + clear lungs = acute RV infarction -> NO nitrates/diuretics/morphine -> cautious isotonic saline + maintain AV synchrony + immediate primary PCI.',
    clinicalManagementImplications: 'Monitor closely for high-grade AV block (AV nodal artery arises from the RCA in ~90% of people) and beware of excessive fluid resuscitation (>1–2 L), which over-distends the RV within the fixed pericardium and compresses the LV via septal shift!',
    examinationPearl: 'Inferior STEMI + hypotension + raised JVP + CLEAR LUNGS + V4R STE = RV infarction -> STRICTLY AVOID nitrates/diuretics/opioids; give cautious saline + preserve AV synchrony + immediate RCA primary PCI!',
    commonExaminationTrap: 'Giving sublingual nitroglycerin for chest pain or IV furosemide for raised JVP in an inferior/RV STEMI patient.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1752',
    batchId: 'phase-7a-batch-36',
    title: 'Isolated posterior (inferobasal) STEMI recognition via V1–V3 reciprocal changes and posterior leads V7–V9',
    category: 'Acute coronary syndromes',
    subcategory: 'Posterior STEMI ECG diagnosis',
    learningObjective: 'Recognise isolated posterior (inferobasal) STEMI from horizontal ST depression, tall R waves, and upright T waves in V1–V3, confirm with posterior leads V7–V9 (>=0.5 mm STE), and activate emergent primary PCI.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '59-year-old man',
    medicalHistory: 'Hyperlipidaemia and smoking; 65 minutes of ongoing severe central chest tightness and nausea.',
    clinicalExamination: 'Diaphoretic, BP 116/72 mmHg, HR 86 bpm, normal heart sounds, clear chest.',
    clinicalVignette: 'The standard 12-lead ECG reveals NO ST elevation in any standard lead. However, leads V1, V2, and V3 display prominent 2.5 mm horizontal ST-segment depression, tall broad R waves (R/S ratio >1 in V2), and upright terminal T waves. Posterior leads V7, V8, and V9 are recorded immediately and demonstrate 1.0 mm convex ST-segment elevation across V7–V9.',
    investigations: [
      { label: 'Standard 12-lead ECG (V1–V3)', value: '2.5 mm horizontal ST depression + tall broad R waves (R/S >1) + upright T waves in V1–V3', abnormal: true },
      { label: 'Posterior leads (V7–V9)', value: '1.0 mm ST-segment elevation across V7–V9 (diagnostic cutoff >=0.5 mm)', abnormal: true }
    ],
    options: [
      'Treat as routine non-emergent NSTEMI with medical stabilisation and schedule elective angiography within 48 hours',
      'Activate the primary PCI catheterisation laboratory IMMEDIATELY for acute isolated posterior (inferobasal) STEMI (typically acute left circumflex or dominant obtuse marginal occlusion), recognising that the V7–V9 ST-elevation diagnostic cutoff is >=0.5 mm due to greater distance from the posterior myocardium',
      'Require >=2.0 mm ST elevation in leads V7–V9 before activating primary PCI',
      'Diagnose right ventricular hypertrophy with strain and discharge home if initial troponin is normal',
      'Perform an urgent exercise ECG stress test to unmask anterior ST elevation'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Isolated posterior (inferobasal) STEMI — most commonly caused by acute occlusion of the left circumflex artery (LCx) or a large obtuse marginal branch — is frequently missed on a standard 12-lead ECG because no standard electrode directly overlies the posterior LV wall! Instead, anterior leads V1–V3 act as a mirror image, displaying reciprocal HORIZONTAL ST depression, TALL broad R waves (mirror of posterior Q waves!), and UPRIGHT T waves (mirror of posterior T inversion). Recording posterior leads V7–V9 immediately confirms acute transmural occlusion using a LOWER diagnostic threshold of >=0.5 mm ST elevation (>=1.0 mm in men <40) per ESC 2023 and ACC/AHA 2025 ACS guidelines because posterior chest-wall adipose/lung tissue attenuates ECG voltage. Immediate emergent primary PCI is Class I mandatory!',
    incorrectOptionExplanations: {
      '0': 'Treating an acute occluded LCx posterior STEMI as routine 48-hour NSTEMI causes large transmural inferobasal infarction, papillary muscle dysfunction/ischemic MR, and higher mortality.',
      '2': 'Because posterior leads sit further from the LV wall through lungs and scapular musculature, the guideline STEMI diagnostic threshold in V7–V9 is >=0.5 mm (NOT >=2.0 mm)!',
      '3': 'Acute crushing chest pain with 2.5 mm horizontal V1–V3 ST depression and 1.0 mm V7–V9 ST elevation is an acute transmural coronary occlusion, never benign RVH.',
      '4': 'Exercise stress testing in ongoing acute posterior STEMI is strictly contraindicated and potentially lethal.'
    },
    pathophysiology: 'Acute occlusion of the LCx/OM artery produces transmural epicardial injury currents directed posteriorly away from anterior leads V1–V3 (creating mirror-image ST depression and tall R waves anteriorly, and direct ST elevation in posterior V7–V9).',
    clinicalReasoning: 'Ongoing chest pain + isolated horizontal ST depression V1–V3 with tall R waves + V7–V9 STE 1.0 mm (>=0.5 mm threshold) = acute isolated posterior STEMI -> immediate primary PCI activation!',
    clinicalManagementImplications: 'Watch carefully for acute ischaemic mitral regurgitation (posteromedial papillary muscle receives single-vessel blood supply from the PDA/LCx) during inferior/posterior STEMI.',
    examinationPearl: 'Isolated ST depression in V1–V3 with tall R waves + upright T waves = ALWAYS record posterior leads V7–V9! Diagnostic posterior STEMI cutoff in V7–V9 is ONLY >=0.5 mm -> IMMEDIATE primary PCI!',
    commonExaminationTrap: 'Waiting 24–48 hours under an NSTEMI label for an acute occluded LCx posterior STEMI, or demanding >=2 mm ST elevation in V7–V9.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1753',
    batchId: 'phase-7a-batch-36',
    title: 'Avoiding routine P2Y12 inhibitor pretreatment before early invasive angiography in NSTE-ACS (ACCOAST / ESC 2023)',
    category: 'Acute coronary syndromes',
    subcategory: 'NSTE-ACS antithrombotic timing',
    learningObjective: 'Apply ACCOAST, ISAR-REACT 5, and ESC 2023 Class III recommendations against routine upstream P2Y12 inhibitor loading prior to defining coronary anatomy in NSTE-ACS planned for early (<24 h) angiography.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '66-year-old man',
    medicalHistory: 'Diabetes mellitus and hypertension presenting with NSTEMI (hs-TnI 680 ng/L, diffuse ST depression V3–V6, GRACE score 148); currently pain-free on aspirin 300 mg loading dose, IV unfractionated heparin, and atorvastatin 80 mg.',
    clinicalExamination: 'Haemodynamically stable, BP 132/76 mmHg, HR 68 bpm, clear lungs.',
    clinicalVignette: 'The patient is scheduled for early invasive coronary angiography in 8 hours (<24-hour early invasive window). Because diffuse ST depression plus diabetes raises a substantial likelihood of left main or surgical three-vessel CAD requiring urgent CABG, the registrar asks whether he should routinely load oral prasugrel 60 mg or ticagrelor 180 mg immediately in the emergency department before angiography.',
    investigations: [
      { label: 'Presentation & timing', value: 'High-risk NSTEMI (GRACE 148, diffuse STD, diabetes); angiography scheduled in 8 hours (<24 h)', abnormal: true },
      { label: 'Current antithrombotics', value: 'Aspirin 300 mg + anticoagulation already given; anatomy not yet defined', abnormal: false }
    ],
    options: [
      'Administer prasugrel 60 mg loading dose immediately in the emergency department before coronary angiography',
      'Administer ticagrelor 180 mg plus intravenous abciximab routinely 8 hours before angiography in every NSTEMI patient',
      'DO NOT routinely administer upstream P2Y12 inhibitor pretreatment (prasugrel or ticagrelor) before coronary anatomy is known when an early invasive strategy (<24 hours) is planned (ESC 2023 Class III Not Recommended, backed by ACCOAST and ISAR-REACT 5); administer the potent P2Y12 loading dose in the cath lab IMMEDIATELY after defining PCI anatomy (avoiding major bleeding and surgical CABG washout delays)',
      'Withhold aspirin as well until after coronary stenting is finished',
      'Delay angiography by 5 days so every NSTEMI patient can receive upstream clopidogrel pretreatment'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In the landmark ACCOAST trial (n=4,033 NSTEMI patients), routine upstream pretreatment with prasugrel prior to coronary angiography did NOT reduce ischaemic events (CV death, MI, stroke, urgent revascularisation, or GP IIb/IIIa bailout) at 7 or 30 days while nearly DOUBLING TIMI major bleeding (HR 1.90, p=0.006) and life-threatening bleeding (HR 2.95) — plus forcing 5–7 day surgical CABG delays when left main/3-vessel CAD is discovered (or severe haemorrhage if an ACS mimic like aortic dissection is found!). Similarly, ISAR-REACT 5 demonstrated superior ischaemic outcomes with post-angiography prasugrel over upstream pretreatment ticagrelor! Consequently, ESC 2023 ACS guidelines give a firm Class III (Not Recommended) recommendation AGAINST routine P2Y12 pretreatment in NSTE-ACS patients planned for early (<24 h) invasive angiography (consider upstream pretreatment only if angiography is substantially delayed >24 h and bleeding risk is low, still NEVER with prasugrel before knowing anatomy!).',
    incorrectOptionExplanations: {
      '0': 'Prasugrel pretreatment prior to knowing coronary anatomy in NSTE-ACS is explicitly Class III Harm (ACCOAST doubled major bleeding with zero ischaemic benefit).',
      '1': 'Routine upstream GP IIb/IIIa inhibitors are also Class III Harm in NSTE-ACS, and routine upstream ticagrelor pretreatment is Class III Not Recommended when early (<24 h) angiography is planned.',
      '3': 'Aspirin (150–300 mg loading dose) MUST be administered immediately upon NSTE-ACS diagnosis (Class I); only the P2Y12 loading dose is deferred until cath-lab anatomy is known.',
      '4': 'Delaying early angiography in high-risk NSTEMI (GRACE >140) is harmful and unjustified.'
    },
    pathophysiology: 'Oral prasugrel and ticagrelor achieve rapid potent platelet P2Y12 inhibition within 30–60 minutes in the catheterisation laboratory (or intravenous cangrelor works instantaneously); withholding pretreatment until anatomy is visualised avoids major bleeding in CABG/non-CAD/dissection patients without sacrificing PCI stent protection.',
    clinicalReasoning: 'High-risk NSTEMI + diabetes + diffuse STD (high CABG probability!) + angiography in 8 hours (<24 h) -> give aspirin + anticoagulation NOW, DEFER P2Y12 loading until coronary anatomy is defined in cath lab (ESC 2023 Class III against routine pretreatment!).',
    clinicalManagementImplications: 'If PCI is confirmed in the cath lab, immediately load prasugrel 60 mg (preferred over ticagrelor in NSTE-ACS PCI per ISAR-REACT 5 / ESC 2023 Class IIa, provided no prior stroke/TIA and age <75 / weight >=60 kg) or ticagrelor 180 mg.',
    examinationPearl: 'NSTE-ACS planned for early angiography (<24 h): ESC 2023 Class III AGAINST routine P2Y12 pretreatment (ACCOAST & ISAR-REACT 5)! Give aspirin + anticoagulant immediately, wait for cath-lab anatomy, THEN load prasugrel/ticagrelor if PCI!',
    commonExaminationTrap: 'Routinely loading prasugrel or ticagrelor in the ED for an NSTEMI going to the cath lab within 8 hours.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['angiography', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1754',
    batchId: 'phase-7a-batch-36',
    title: 'Conservative medical management and fibromuscular dysplasia screening in spontaneous coronary artery dissection (SCAD)',
    category: 'Acute coronary syndromes',
    subcategory: 'Non-atherosclerotic ACS and SCAD',
    learningObjective: 'Manage haemodynamically stable non-left-main spontaneous coronary artery dissection conservatively (avoiding hazardous routine PCI) and screen for underlying systemic fibromuscular dysplasia.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '42-year-old woman',
    medicalHistory: 'Healthy non-smoker with migraine headaches and no atherosclerotic risk factors; presented 4 hours ago with acute NSTEMI (hs-TnI 2,400 ng/L) following severe emotional stress; chest pain has now completely settled.',
    clinicalExamination: 'Pain-free, BP 122/74 mmHg, HR 68 bpm, normal cardiopulmonary exam.',
    clinicalVignette: 'Urgent coronary angiography reveals completely smooth, atherosclerosis-free proximal vessels, with a classic Type 2 spontaneous coronary artery dissection (SCAD): long, smooth, diffuse luminal narrowing spanning the mid-to-distal left anterior descending artery caused by intramural haematoma, with preserved TIMI 3 distal flow and completely normal left main stem. She is pain-free and haemodynamically stable.',
    investigations: [
      { label: 'Coronary angiography', value: 'Type 2 SCAD (long smooth intramural haematoma) of mid-to-distal LAD; TIMI 3 flow; normal left main', abnormal: true },
      { label: 'Clinical status', value: 'Completely pain-free, haemodynamically stable, no ongoing ST elevation or arrhythmia', abnormal: false }
    ],
    options: [
      'Perform immediate multistent PCI spanning the entire mid-to-distal LAD intramural haematoma to prevent late restenosis',
      'Administer systemic intravenous tenecteplase to lyse the intramural coronary haematoma',
      'Perform urgent emergency surgical CABG despite TIMI 3 flow and pain-free stability',
      'Manage CONSERVATIVELY without PCI (avoiding routine wiring/stenting, which carries high failure rates, false-lumen entry, and iatrogenic proximal haematoma propagation, while >80–90% of SCAD vessels heal spontaneously!), monitor inpatient for 3–5 days for early extension, initiate beta-blocker therapy (associated with lower SCAD recurrence) plus cautious antiplatelet therapy, and perform head-to-pelvis CTA/MRA screening for fibromuscular dysplasia (present in ~50–60% of SCAD patients)',
      'Treat exclusively with aggressive high-intensity statin plus PCSK9 inhibitor because SCAD is driven by LDL-rich plaque rupture'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Spontaneous coronary artery dissection (SCAD) — non-atherosclerotic, non-traumatic separation of the coronary arterial wall by an intramural haematoma (most often Type 2 long smooth diffuse narrowing in young/middle-aged women, strongly linked to fibromuscular dysplasia ~50–60%, pregnancy/postpartum, and extreme physical/emotional stress) — requires a fundamentally DIFFERENT strategy from atherosclerotic ACS! Because SCAD vessels are extraordinarily fragile, PCI carries ~30–50% technical complication rates (guidewire entry into the false lumen, squeezing intramural haematoma proximally into the left main, late stent malapposition once haematoma resorbs!), whereas >80–90% of conservatively managed SCAD vessels heal completely within weeks to months! Therefore, ESC 2023 and AHA/ACC consensus mandate CONSERVATIVE management whenever the patient is stable with TIMI 2–3 flow and NO left main/proximal two-vessel critical occlusion (reserving PCI/CABG strictly for ongoing refractory ischaemia, haemodynamic instability, VT/VF, or left main occlusion), inpatient telemetry for 3–5 days, beta-blocker therapy (shown to lower recurrent SCAD), blood pressure control, and one-time brain-to-pelvis CTA/MRA for FMD and cerebral aneurysms!',
    incorrectOptionExplanations: {
      '0': 'Routine PCI in stable TIMI 3 mid-to-distal SCAD causes iatrogenic dissection propagation, abrupt vessel closure, and worse outcomes than conservative healing.',
      '1': 'Thrombolysis is strictly CONTRAINDICATED in SCAD because fibrinolysis worsens intramural haemorrhage, dissection extension, and coronary rupture/tamponade!',
      '2': 'Emergency CABG in stable TIMI 3 mid-LAD SCAD has high late graft occlusion rates once the native SCAD heals spontaneously and restores competitive native flow.',
      '4': 'SCAD is non-atherosclerotic; routine statins are NOT indicated unless a separate dyslipidaemia/ASCVD indication exists.'
    },
    pathophysiology: 'Spontaneous vasa vasorum haemorrhage or intimal tear creates a pressurised medial intramural haematoma compressing the true lumen; ballooning compresses the soft clot longitudinally up and down the vessel wall like toothpaste in a tube.',
    clinicalReasoning: '42-yr woman + migraines + emotional stress + Type 2 mid-distal LAD SCAD + TIMI 3 flow + pain-free/stable -> CONSERVATIVE therapy (NO routine PCI, NO thrombolysis!) + 3–5 d inpatient monitoring + beta-blocker + brain-to-pelvis FMD screening!',
    clinicalManagementImplications: 'In conservatively managed SCAD without stents, aggressive potent DAPT/anticoagulation is generally avoided/de-escalated (stop heparin once SCAD is confirmed without thrombus; many experts favour single aspirin or short-term clopidogrel to avoid worsening intramural haemorrhage).',
    examinationPearl: 'SCAD golden rules: CONSERVATIVE therapy first-line (>80–90% spontaneous healing; PCI only if LM/unstable/ongoing ischaemia!), NEVER give thrombolytics, prescribe BETA-BLOCKER (cuts recurrence), and screen brain-to-pelvis for FMD (~50–60%)!',
    commonExaminationTrap: 'Stenting a stable TIMI 3 mid-to-distal LAD SCAD (causing retrograde haematoma propagation into the left main!) or administering thrombolytics.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['angiography', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1755',
    batchId: 'phase-7a-batch-36',
    title: 'Ranolazine mechanism of action, haemodynamic neutrality, and QTc / CYP3A4 safety considerations in refractory angina',
    category: 'Chronic coronary syndromes',
    subcategory: 'Second-line antianginal pharmacology',
    learningObjective: 'Select ranolazine for persistent angina in patients with low resting heart rate and low blood pressure (late INa inhibition without haemodynamic depression) while observing QTc and CYP3A4 precautions.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '70-year-old man',
    medicalHistory: 'Diffuse non-revascularisable distal multivessel CAD with persistent CCS Class III exertional angina despite bisoprolol 5 mg daily, aspirin, and simvastatin 40 mg daily; baseline QTc is 422 ms and renal/hepatic function are normal.',
    clinicalExamination: 'BP 98/60 mmHg (mild postural lightheadedness when amlodipine or isosorbide mononitrate were tried), resting sinus rate 52 bpm.',
    clinicalVignette: 'Because both low resting heart rate (52 bpm) and borderline hypotension (98/60 mmHg) preclude escalating beta-blockers, calcium-channel blockers, ivabradine, or long-acting nitrates, you select an antianginal agent that relieves ischaemia independently of heart rate and blood pressure.',
    investigations: [
      { label: 'Haemodynamics', value: 'BP 98/60 mmHg, resting sinus rate 52 bpm (limits HR- and BP-lowering drugs)', abnormal: true },
      { label: 'ECG & concurrent statin', value: 'QTc 422 ms (normal); currently taking simvastatin 40 mg daily (CYP3A4 substrate!)', abnormal: true }
    ],
    options: [
      'Start ivabradine 7.5 mg twice daily because ivabradine does not lower resting heart rate',
      'Start diltiazem 240 mg daily plus high-dose isosorbide mononitrate because neither lowers heart rate or blood pressure',
      'Double bisoprolol to 10 mg daily and add verapamil to suppress myocardial contractility further',
      'Add ranolazine while increasing simvastatin to 80 mg daily because ranolazine has zero CYP3A4 interactions',
      'Add ranolazine (selective late inward sodium current INaL inhibitor that reduces intracellular calcium overload and diastolic wall tension WITHOUT lowering heart rate or blood pressure), while monitoring QTc and switching simvastatin 40 mg to rosuvastatin (or capping simvastatin at <=20 mg daily) because ranolazine inhibits CYP3A4'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Ranolazine is a uniquely haemodynamically neutral second-line antianginal (ESC 2024 CCS Class IIa): by inhibiting the ischaemia-induced late inward sodium current (INaL), it prevents intracellular Na+ accumulation and reverse-mode Na+/Ca2+ exchange, lowering diastolic intracellular calcium overload, improving diastolic myocardial relaxation, and restoring subendocardial microvascular perfusion WITHOUT reducing heart rate or blood pressure! This makes it ideal when bradycardia (52 bpm) and hypotension (98/60 mmHg) block beta-blocker escalation, CCBs, ivabradine, and nitrates. Two critical pharmacological safety rules apply: (1) ranolazine modestly prolongs QTc (avoid in baseline long QT or severe cirrhosis/strong CYP3A4 inhibitors like ketoconazole/clarithromycin), and (2) ranolazine moderately inhibits CYP3A4/P-gp — so simvastatin MUST be capped at <=20 mg daily (or switched to non-CYP3A4 rosuvastatin!) to prevent rhabdomyolysis!',
    incorrectOptionExplanations: {
      '0': 'Ivabradine is a pure sinus-node If channel blocker that specifically LOWERS heart rate and is contraindicated when resting HR is already 52 bpm (<70 bpm)!',
      '1': 'Diltiazem lowers both heart rate (worsening bradycardia/AV block with bisoprolol) and blood pressure, and nitrates worsen symptomatic hypotension (98/60 mmHg).',
      '2': 'Combining high-dose bisoprolol with verapamil at HR 52 bpm and BP 98/60 mmHg risks complete heart block and cardiogenic shock.',
      '3': 'Ranolazine inhibits CYP3A4 and doubles plasma simvastatin exposure — simvastatin 80 mg + ranolazine risks severe rhabdomyolysis (max simvastatin dose with ranolazine is 20 mg, or switch to rosuvastatin/pravastatin)!'
    },
    pathophysiology: 'Myocardial ischaemia impairs fast sodium-channel inactivation, generating a pathological late INa current that loads cardiomyocytes with Na+ -> Ca2+ overload -> impaired diastolic relaxation -> raised LV diastolic wall tension compressing subendocardial vessels; blocking late INa breaks this ischaemic cycle cleanly.',
    clinicalReasoning: 'Refractory angina + HR 52 bpm + BP 98/60 mmHg + normal QTc 422 ms + simvastatin 40 mg -> add ranolazine (haemodynamically neutral late INa blocker) + reduce/switch simvastatin (CYP3A4 interaction!) + monitor QTc.',
    clinicalManagementImplications: 'Bonus metabolic benefit: ranolazine also modestly lowers HbA1c by ~0.5% in diabetic CCS patients, and trimetazidine is an alternative haemodynamically neutral metabolic agent (avoiding trimetazidine in Parkinsonism/tremor).',
    examinationPearl: 'Ranolazine = late INa blocker, ZERO effect on HR or BP (ideal for bradycardic + hypotensive refractory angina!); watch QTc prolongation and CYP3A4 interaction (cap simvastatin <=20 mg or switch to rosuvastatin)!',
    commonExaminationTrap: 'Starting ivabradine at HR 52 bpm, or co-prescribing ranolazine with simvastatin 40–80 mg without adjusting the statin.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1756',
    batchId: 'phase-7a-batch-36',
    title: 'Low-dose colchicine (0.5 mg daily) for secondary anti-inflammatory prevention in chronic coronary syndromes (LoDoCo2 / ESC 2024)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Residual inflammatory risk and colchicine',
    learningObjective: 'Apply LoDoCo2 and ESC 2024 CCS Class IIa guidelines for low-dose colchicine (0.5 mg daily) in chronic atherosclerotic CAD while screening for severe CKD and strong CYP3A4/P-gp drug contraindications.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '63-year-old man',
    medicalHistory: 'Chronic atherosclerotic coronary artery disease (prior NSTEMI 14 months ago) on aspirin, atorvastatin 80 mg, ezetimibe 10 mg, ramipril, and bisoprolol; LDL-C is well controlled at 1.2 mmol/L, BP 122/74 mmHg, HbA1c normal, non-smoker.',
    clinicalExamination: 'Asymptomatic, BP 122/74 mmHg, HR 62 bpm, normal exam.',
    clinicalVignette: 'Despite achieving target LDL-C (<1.4 mmol/L) and optimal BP, his high-sensitivity CRP remains persistently elevated at 3.8 mg/L (residual inflammatory risk). Renal function (eGFR 78 mL/min/1.73 m2), liver function, and full blood count are normal, and he takes no CYP3A4/P-gp inhibitors. You discuss adding low-dose anti-inflammatory secondary prevention based on LoDoCo2 and ESC 2024 CCS guidelines.',
    investigations: [
      { label: 'Lipids & inflammatory marker', value: 'LDL-C 1.2 mmol/L (at target); hs-CRP 3.8 mg/L (elevated residual inflammatory risk)', abnormal: true },
      { label: 'Renal & hepatic safety screen', value: 'eGFR 78 mL/min/1.73 m2, normal LFTs, normal FBC, no CYP3A4/P-gp inhibitors', abnormal: false }
    ],
    options: [
      'Consider adding low-dose oral colchicine 0.5 mg once daily (ESC 2024 CCS Class IIa, Level A recommendation based on LoDoCo2 and COLCOT) to further reduce myocardial infarction, stroke, and ischaemia-driven revascularisation, while avoiding strong CYP3A4/P-gp inhibitors (e.g. clarithromycin, cyclosporine) and avoiding colchicine if eGFR drops <30 mL/min/1.73 m2',
      'Prescribe high-dose oral methotrexate 20 mg weekly because the CIRT trial proved methotrexate reduces cardiovascular death and MI by 35%',
      'Prescribe chronic oral prednisolone 10 mg daily to lower hs-CRP and stabilise coronary plaques',
      'Prescribe colchicine 0.5 mg three times daily (1.5 mg/day) alongside clarithromycin for maximal anti-inflammatory effect',
      'Avoid low-dose colchicine completely because statins eliminate all cardiovascular benefit of NLRP3 inflammasome inhibition'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'In the landmark LoDoCo2 trial (n=5,522 chronic coronary disease patients already on statins/antiplatelets), low-dose oral colchicine 0.5 mg once daily significantly reduced the primary composite of CV death, spontaneous MI, ischaemic stroke, or ischaemia-driven coronary revascularisation by 31% (HR 0.69, p<0.001) — complementing COLCOT (post-MI, -23% MACE). Consequently, ESC 2024 CCS guidelines upgraded low-dose colchicine (0.5 mg daily) to Class IIa (Level A) in patients with atherosclerotic CAD to reduce MI, stroke, and revascularisation! Essential safety exclusions: avoid in severe CKD (eGFR <30 mL/min/1.73 m2 / CrCl <30) or severe hepatic failure, and STRICTLY avoid co-administration with strong CYP3A4/P-gp inhibitors (clarithromycin, ketoconazole, ritonavir, cyclosporine — which cause fatal bone-marrow suppression/myopathy!).',
    incorrectOptionExplanations: {
      '1': 'In the CIRT trial, low-dose methotrexate did NOT lower IL-1beta/IL-6/hs-CRP and had ZERO effect on cardiovascular events while causing higher skin cancers and transaminitis.',
      '2': 'Chronic systemic corticosteroids worsen hypertension, diabetes, dyslipidaemia, fluid retention, and atherosclerosis — never used for CAD secondary prevention.',
      '3': 'The evidence-based cardiovascular dose is LOW-dose 0.5 mg ONCE daily (NOT 1.5 mg/day), and combining colchicine with clarithromycin (strong CYP3A4/P-gp inhibitor) causes life-threatening neutropenia, rhabdomyolysis, and multiorgan toxicity!',
      '4': 'Over 93% of LoDoCo2 participants were already on statins yet still derived a 31% relative MACE reduction from targeting residual NLRP3/IL-1beta/IL-6 inflammation.'
    },
    pathophysiology: 'Cholesterol crystals inside atherosclerotic plaques activate the macrophage NLRP3 inflammasome -> IL-1beta -> IL-6 -> CRP cascade; low-dose colchicine binds tubulin to block neutrophil chemotaxis and NLRP3 inflammasome assembly, stabilising fibrous caps independently of LDL-C.',
    clinicalReasoning: 'Chronic CAD + optimal LDL-C 1.2 + residual hs-CRP 3.8 + eGFR 78 + no CYP3A4/P-gp drugs = ideal LoDoCo2 / ESC 2024 Class IIa candidate for low-dose colchicine 0.5 mg once daily.',
    clinicalManagementImplications: 'Also note the neutral CLEAR SYNERGY (OASIS-9) acute-STEMI colchicine trial reminding clinicians that the strongest consistent guideline indication is chronic stable atherosclerotic CAD (LoDoCo2, ESC 2024 Class IIa) alongside strict renal/drug-interaction screening.',
    examinationPearl: 'Low-dose colchicine 0.5 mg ONCE daily = ESC 2024 CCS Class IIa (LoDoCo2: -31% MACE via NLRP3 inflammasome inhibition); CONTRAINDICATED in eGFR <30 and with strong CYP3A4/P-gp inhibitors (clarithromycin/cyclosporine)!',
    commonExaminationTrap: 'Prescribing methotrexate (neutral in CIRT), using gout-flare high doses, or combining colchicine with clarithromycin.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1757',
    batchId: 'phase-7a-batch-36',
    title: 'Haemodynamically significant mid-LAD myocardial bridging: beta-blocker therapy, dobutamine diastolic iFR, and nitrate contraindication',
    category: 'Chronic coronary syndromes',
    subcategory: 'Congenital coronary anomalies and myocardial bridging',
    learningObjective: 'Manage symptomatic deep myocardial bridging with negative chronotropic/inotropic beta-blockers (or non-DHP CCB) while avoiding nitroglycerin (which paradoxically worsens systolic milking and angina) and avoiding routine stenting.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '47-year-old man',
    medicalHistory: 'Healthy non-smoker with reproducible exertional chest pain during vigorous running; remarkably, sublingual nitroglycerin given in the emergency department WORSENED his chest pain and provoked lightheadedness.',
    clinicalExamination: 'BP 120/74 mmHg, HR 72 bpm, normal cardiac exam.',
    clinicalVignette: 'Coronary angiography reveals completely smooth atherosclerosis-free coronary arteries EXCEPT for a deep 25 mm intramyocardial tunnelled segment ("myocardial bridge") in the mid-LAD exhibiting 85% systolic compression ("milking effect") with full diastolic re-expansion. Because standard resting adenosine FFR can underestimate dynamic bridging compression, a dobutamine diastolic iFR study is performed, demonstrating a drop in diastolic iFR from 0.94 at rest to 0.72 during dobutamine stress with reproduction of angina.',
    investigations: [
      { label: 'Coronary angiography', value: 'Deep 25 mm mid-LAD myocardial bridge with 85% systolic milking compression and zero atherosclerosis', abnormal: true },
      { label: 'Dobutamine diastolic iFR', value: 'Drops from 0.94 at rest to 0.72 during dobutamine stress (haemodynamically significant dynamic compression <=0.76)', abnormal: true },
      { label: 'Clinical clue', value: 'Sublingual nitroglycerin paradoxically WORSENED angina', abnormal: true }
    ],
    options: [
      'Prescribe high-dose long-acting isosorbide mononitrate plus sublingual nitroglycerin as first-line medical therapy',
      'Initiate a beta-blocker (or non-dihydropyridine calcium-channel blocker / ivabradine) as FIRST-LINE therapy to slow heart rate, prolong diastolic coronary filling time, and blunt systolic bridge compression — STRICTLY AVOIDING nitrates (which reduce preload, induce reflex tachycardia, increase wall compliance, and paradoxically WORSEN systolic milking!) and avoiding routine coronary stenting (high stent fracture, perforation, and ~20–30% restenosis risk), reserving surgical supra-arterial myotomy ("unroofing") ONLY for truly drug-refractory severe cases',
      'Deploy a long 30 mm drug-eluting stent directly across the mid-LAD myocardial bridge as first-line curative therapy',
      'Start intravenous dobutamine infusion to dilate the intramyocardial tunnel',
      'Conclude myocardial bridging can never cause ischaemia because coronary perfusion occurs exclusively in systole'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Although myocardial bridging is often an incidental benign finding, deep/long intramyocardial LAD bridges delay early diastolic luminal decompression — impairing peak diastolic coronary perfusion (especially during exercise tachycardia when diastole shortens!). Dobutamine diastolic iFR (diastolic-specific ratio <=0.76) accurately detects true dynamic ischaemia (unlike whole-cycle hyperaemic FFR, which can be artificially raised by systolic overshooting inside the compressed tunnel!). First-line treatment is negative chronotropic and negative inotropic therapy — BETA-BLOCKERS (or diltiazem/verapamil or ivabradine) to lengthen diastole and weaken systolic myocardial squeezing! Crucially, NITRATES ARE CONTRAINDICATED in symptomatic myocardial bridging: by lowering systemic preload/arterial pressure, dilating the proximal reference segment, and triggering reflex sympathetic tachycardia/contractility, nitrates dramatically WORSEN systolic bridge compression and angina! Finally, intracoronary STENTING of myocardial bridges should be avoided due to extreme cyclic radial crush causing stent fracture, coronary perforation, and high in-stent restenosis (reserving surgical myotomy/"unroofing" for truly refractory severe bridging).',
    incorrectOptionExplanations: {
      '0': 'Nitrates paradoxically WORSEN myocardial bridging compression via reflex tachycardia, increased contractility, and augmented compliance/pressure drop across the tunnel — matching this patient\'s classic clinical history!',
      '2': 'Cyclic high-force systolic myocardial squeezing crushes metallic stents, causing high rates of stent fracture, acute perforation, and restenosis; routine stenting is strongly discouraged.',
      '3': 'Dobutamine augments inotropy and tachycardia, directly PROVOKING ischaemic bridge compression (which is why it is used as the diagnostic stress agent!).',
      '4': 'Left coronary perfusion occurs predominantly in DIASTOLE (~80%); deep bridging delays early diastolic relaxation/refilling, causing genuine objective ischaemia during tachycardia.'
    },
    pathophysiology: 'Tachycardia shortens diastole while forceful ventricular systole squeezes the tunnelled mid-LAD segment and delays early diastolic decompression; nitrates further heighten systolic-diastolic compliance mismatch and reflex sympathetic drive.',
    clinicalReasoning: 'Exertional angina + paradoxical WORSENING with nitroglycerin + 85% mid-LAD systolic milking + positive dobutamine diastolic iFR (0.72) = haemodynamically significant myocardial bridge -> beta-blocker first-line (NO nitrates, NO routine stenting; surgical unroofing only if refractory!).',
    clinicalManagementImplications: 'Also inspect the segment just PROXIMAL to a myocardial bridge — high retrograde systolic wall shear stress frequently induces focal atherosclerotic plaque immediately proximal to the bridge entrance (whereas the tunnelled segment itself is spared from atherosclerosis!).',
    examinationPearl: 'Symptomatic myocardial bridging: First-line = BETA-BLOCKER (lengthens diastole & blunts squeeze); CONTRAINDICATED = NITRATES (paradoxically worsen milking/angina!); AVOID routine stenting (stent fracture/perforation/restenosis)!',
    commonExaminationTrap: 'Prescribing nitrates for bridging angina or stenting a deep mid-LAD myocardial bridge first-line.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'eapci-2020-inoca-consensus', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['angiography', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1758',
    batchId: 'phase-7a-batch-36',
    title: 'Class I SGLT2 inhibitor indication across HFmrEF and HFpEF regardless of diabetes (EMPEROR-Preserved / DELIVER / ESC 2023)',
    category: 'Heart failure',
    subcategory: 'HFmrEF and HFpEF foundational therapy',
    learningObjective: 'Prescribe an SGLT2 inhibitor (empagliflozin or dapagliflozin) as Class I Level A foundational therapy in symptomatic HFmrEF and HFpEF regardless of diabetic status per ESC 2023 HF Update.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '75-year-old woman',
    medicalHistory: 'Hypertension and atrial fibrillation; recently hospitalised for acute pulmonary congestion with preserved LVEF (58%), elevated NT-proBNP (1,450 pg/mL), and normal HbA1c (36 mmol/mol, non-diabetic); eGFR 54 mL/min/1.73 m2.',
    clinicalExamination: 'Euvolaemic on oral furosemide 40 mg daily, BP 126/74 mmHg, HR 70 bpm, clear chest.',
    clinicalVignette: 'At post-discharge heart failure clinic, she asks which single pharmacological drug class carries the strongest Class I (Level A) evidence in the ESC 2023 Focused Heart Failure Update specifically to reduce cardiovascular death or heart failure hospitalisation in non-diabetic HFpEF.',
    investigations: [
      { label: 'LVEF & NT-proBNP', value: 'LVEF 58% (HFpEF), NT-proBNP 1,450 pg/mL, recent HF hospitalisation', abnormal: true },
      { label: 'Metabolic & renal profile', value: 'Non-diabetic (HbA1c 36 mmol/mol); eGFR 54 mL/min/1.73 m2', abnormal: false }
    ],
    options: [
      'Ivabradine 7.5 mg twice daily',
      'High-dose oral digoxin 250 ug daily',
      'An SGLT2 inhibitor (empagliflozin 10 mg or dapagliflozin 10 mg once daily) — Class I (Level A) recommendation in the ESC 2023 Focused HF Update across both HFmrEF and HFpEF (LVEF >40%) irrespective of diabetes status, supported by EMPEROR-Preserved and DELIVER showing ~18–21% reduction in CV death or worsening HF',
      'Long-acting isosorbide mononitrate 120 mg daily (NEAT-HFpEF)',
      'Sildenafil 60 mg three times daily (RELAX trial)'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Prior to 2021, no pharmacologic class held a Class I disease-modifying indication in HFpEF. Two landmark Phase 3 trials transformed care: EMPEROR-Preserved (empagliflozin 10 mg: 21% reduction in CV death or HF hospitalisation, HR 0.79, p<0.001) and DELIVER (dapagliflozin 10 mg: 18% reduction in CV death or worsening HF, HR 0.82, p<0.001 — including patients with LVEF >=60% and HFimpEF!), with virtually IDENTICAL efficacy in non-diabetic and diabetic patients and rapid clinical benefit appearing within 2–4 weeks of initiation! Consequently, the ESC 2023 Focused Update of the Heart Failure Guidelines upgraded SGLT2 inhibitors (dapagliflozin or empagliflozin) to Class I (Level A) across BOTH HFmrEF (LVEF 41–49%) and HFpEF (LVEF >=50%)!',
    incorrectOptionExplanations: {
      '0': 'Ivabradine has NO clinical benefit in HFpEF (EDIFY trial neutral) and is contraindicated in atrial fibrillation.',
      '1': 'Digoxin did not reduce mortality or HF hospitalisations in the DIG preserved-EF ancillary trial.',
      '3': 'In NEAT-HFpEF, isosorbide mononitrate actually REDUCED daily physical activity levels and did NOT improve quality of life or 6-minute walk distance in HFpEF.',
      '4': 'In the RELAX trial, sildenafil failed to improve exercise capacity (peak VO2) or clinical status in HFpEF.'
    },
    pathophysiology: 'SGLT2 inhibitors unload HFpEF physiology via osmotic diuresis/natriuresis reducing interstitial congestion without neurohormonal activation, attenuating epicardial adipose and systemic microvascular inflammation, improving myocardial ketone/energetic efficiency, and preserving renal eGFR.',
    clinicalReasoning: 'Non-diabetic HFpEF (LVEF 58%) + recent HF admission + eGFR 54 -> Class I (Level A) empagliflozin 10 mg or dapagliflozin 10 mg (ESC 2023 Update, backed by EMPEROR-Preserved & DELIVER).',
    clinicalManagementImplications: 'Pair SGLT2i with loop diuretics for congestion relief, comorbidity control (BP, AF, obesity), and now consideration of non-steroidal MRA finerenone (FINEARTS-HF) or incretin therapy if obese (BMI >=30).',
    examinationPearl: 'ESC 2023 Focused HF Update made SGLT2 inhibitors (empagliflozin / dapagliflozin) Class I, Level A across the ENTIRE LVEF spectrum (HFrEF, HFmrEF, AND HFpEF) regardless of diabetes! (Remember: NEAT-HFpEF nitrates and RELAX sildenafil both failed!)',
    commonExaminationTrap: 'Withholding empagliflozin/dapagliflozin in HFpEF because HbA1c is normal (non-diabetic) or selecting nitrates/sildenafil.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['trial-emperor-preserved', 'trial-deliver'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1759',
    batchId: 'phase-7a-batch-36',
    title: 'Hydralazine plus isosorbide dinitrate indications in HFrEF (A-HeFT and RAAS-intolerant patients)',
    category: 'Heart failure',
    subcategory: 'Targeted vasodilator therapy in HFrEF',
    learningObjective: 'Apply guideline indications for fixed-dose hydralazine plus isosorbide dinitrate in self-identified Black patients with persistent NYHA III–IV HFrEF (A-HeFT) and in RAAS-inhibitor-intolerant HFrEF patients.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '58-year-old Black man',
    medicalHistory: 'Non-ischaemic HFrEF (LVEF 28%, narrow QRS 102 ms) remaining in NYHA Class III with exertional dyspnoea despite maximally tolerated sacubitril/valsartan 97/103 mg BD, carvedilol 25 mg BD, spironolactone 25 mg, dapagliflozin 10 mg, and furosemide.',
    clinicalExamination: 'BP 134/82 mmHg (adequate headroom), HR 62 bpm, euvolaemic, clear lungs.',
    clinicalVignette: 'Laboratory tests show normal renal function (eGFR 74 mL/min/1.73 m2), K+ 4.5 mmol/L, and normal iron indices. Because he remains NYHA Class III despite optimal quadruple GDMT and has blood pressure headroom (134/82 mmHg), you review additive therapies with mortality benefit.',
    investigations: [
      { label: 'HFrEF status & GDMT', value: 'LVEF 28%, NYHA Class III despite maximal quadruple GDMT; narrow QRS 102 ms; HR 62 bpm', abnormal: true },
      { label: 'Blood pressure & ancestry', value: 'BP 134/82 mmHg; self-identified Black patient', abnormal: false }
    ],
    options: [
      'Add amlodipine 10 mg daily because dihydropyridine CCBs reduce mortality in HFrEF',
      'Switch sacubitril/valsartan to hydralazine plus isosorbide dinitrate because A-HeFT proved ARNI should be stopped before starting hydralazine-ISDN',
      'Add ivabradine 7.5 mg twice daily despite resting sinus heart rate of 62 bpm',
      'Add fixed-dose hydralazine plus isosorbide dinitrate (titrated toward target 75/40 mg three times daily) ON TOP of quadruple GDMT (AHA/ACC Class I, Level A; ESC Class IIa, Level B based on A-HeFT showing a 43% reduction in all-cause mortality and 33% reduction in first HF hospitalisation), monitoring for headache and drug-induced lupus at high doses',
      'Add diltiazem 180 mg daily to lower systolic blood pressure below 110 mmHg'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In the landmark African-American Heart Failure Trial (A-HeFT, n=1,050 self-identified Black patients with NYHA Class III–IV HFrEF already on ACEi/ARB, beta-blocker, and diuretics), adding fixed-dose hydralazine plus isosorbide dinitrate (H-ISDN) ON TOP of background neurohormonal therapy was stopped early for overwhelming efficacy: a 43% reduction in all-cause mortality (6.2% vs 10.2%, p=0.01), 33% reduction in first HF hospitalisation, and marked improvement in quality of life! Accordingly, AHA/ACC/HFSA 2022 assigns a Class I (Level A) recommendation (and ESC Class IIa, Level B) for adding H-ISDN to GDMT in self-identified Black patients with persistent NYHA III–IV HFrEF (and BP headroom). Separately, H-ISDN is also a valuable Class IIa/IIb alternative in ANY HFrEF patient who genuinely cannot tolerate an ACEi/ARB/ARNI (e.g. severe refractory hyperkalaemia, angioedema, or bilateral renal artery stenosis — V-HeFT I).',
    incorrectOptionExplanations: {
      '0': 'Amlodipine is neutral for survival in HFrEF (PRAISE trial) — safe for comorbid hypertension/angina, NOT a mortality-reducing HFrEF add-on.',
      '1': 'NEVER replace ACEi/ARB/ARNI with H-ISDN when RAAS inhibition is tolerated (V-HeFT II showed enalapril beat H-ISDN head-to-head!); H-ISDN is ADDED ON TOP of quadruple GDMT in A-HeFT!',
      '2': 'Ivabradine requires resting sinus heart rate >=70 bpm despite maximally tolerated beta-blocker; at HR 62 bpm it is not indicated.',
      '4': 'Non-dihydropyridine CCBs (diltiazem/verapamil) are Class III Harm in HFrEF.'
    },
    pathophysiology: 'Isosorbide dinitrate donates exogenous nitric oxide (venodilation lowering preload) while hydralazine provides arterial afterload reduction AND scavenges vascular superoxide free radicals, preventing nitrate tolerance and restoring endothelial NO bioavailability.',
    clinicalReasoning: 'Self-identified Black man + persistent NYHA Class III HFrEF (LVEF 28%) on maximal quadruple GDMT + BP headroom 134/82 + HR 62 + narrow QRS -> ADD hydralazine + isosorbide dinitrate ON TOP of GDMT (A-HeFT Class I ACC/AHA, Class IIa ESC).',
    clinicalManagementImplications: 'Counsel on three-times-daily dosing adherence, initial nitrate headache (usually fades over 1–2 weeks), and rare hydralazine-induced lupus-like syndrome (typically at doses >200–300 mg/day).',
    examinationPearl: 'H-ISDN has TWO board indications in HFrEF: (1) ADDED ON TOP of GDMT in self-identified Black patients with NYHA III–IV HFrEF (A-HeFT: -43% mortality, ACC/AHA Class I, ESC Class IIa); (2) Substitute in ANY HFrEF patient genuinely intolerant to ACEi/ARB/ARNI!',
    commonExaminationTrap: 'Stopping sacubitril/valsartan when adding H-ISDN, or starting ivabradine at HR 62 bpm.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1760',
    batchId: 'phase-7a-batch-36',
    title: 'Incretin therapy (semaglutide and tirzepatide) in obesity-related HFpEF (STEP-HFpEF and SUMMIT)',
    category: 'Heart failure',
    subcategory: 'Obesity-related HFpEF phenotype',
    learningObjective: 'Recognise the unique obesity-HFpEF haemodynamic/inflammatory phenotype and apply STEP-HFpEF and SUMMIT evidence supporting semaglutide and tirzepatide for major symptom, exercise, and worsening-HF reductions.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old woman',
    medicalHistory: 'Obesity-related HFpEF (LVEF 60%, BMI 37.5 kg/m2, NYHA Class III dyspnoea, non-diabetic) with one heart failure hospitalisation last year; currently taking empagliflozin 10 mg, furosemide 40 mg, and candesartan 16 mg.',
    clinicalExamination: 'BMI 37.5 kg/m2, BP 130/76 mmHg, HR 76 bpm, euvolaemic on diuretics, severe exertional limitation (6-minute walk distance 290 m).',
    clinicalVignette: 'Laboratory testing shows mildly elevated NT-proBNP (260 pg/mL — attenuated by high BMI) and markedly elevated hs-CRP (6.4 mg/L). She asks whether incretin-based obesity pharmacotherapy (semaglutide 2.4 mg or tirzepatide) is safe and effective in obesity-related HFpEF or whether the "obesity paradox" means she should avoid losing weight.',
    investigations: [
      { label: 'Phenotype & functional status', value: 'HFpEF (LVEF 60%), BMI 37.5 kg/m2, NYHA III, 6MWD 290 m, hs-CRP 6.4 mg/L', abnormal: true },
      { label: 'Baseline NT-proBNP', value: '260 pg/mL (characteristically blunted in obese HFpEF despite high filling pressures)', abnormal: true }
    ],
    options: [
      'Advise her to avoid intentional weight loss completely because observational "obesity paradox" data prove weight reduction increases mortality in obese HFpEF',
      'Withhold GLP-1/GIP receptor agonists because they are strictly contraindicated in all forms of heart failure including HFpEF',
      'Stop empagliflozin before starting semaglutide or tirzepatide because combining SGLT2i and incretin therapy is contraindicated',
      'Prescribe high-dose oral phentermine monotherapy as the safest evidence-based HFpEF treatment',
      'Recommend structured lifestyle intervention plus once-weekly semaglutide 2.4 mg or tirzepatide (alongside continued empagliflozin), as STEP-HFpEF and SUMMIT proved profound improvements in KCCQ clinical summary score, 6-minute walk distance, hs-CRP, and worsening heart failure events (38% reduction in CV death or worsening HF with tirzepatide in SUMMIT) in obese HFpEF'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Obesity-related HFpEF is a distinct pathophysiological phenotype driven by expanded visceral and epicardial adipose tissue causing pericardial mechanical restraint, systemic adipokine inflammation (high hs-CRP), plasma volume expansion, and disproportionately high exercise PAWP (with artificially blunted NT-proBNP!). Two landmark trials definitively overturned passive "obesity paradox" inertia in HFpEF: (1) STEP-HFpEF & STEP-HFpEF DM (semaglutide 2.4 mg weekly) achieved large improvements in KCCQ-CSS (+7.8 to +16.6 points), 6MWD (+20 m), ~40% hs-CRP reduction, and lower worsening HF events; (2) SUMMIT (dual GIP/GLP-1 agonist tirzepatide in obese HFpEF BMI >=30) achieved a statistically significant 38% reduction in the primary hard endpoint of cardiovascular death or worsening heart failure events (HR 0.62, p=0.026) alongside huge KCCQ and 6MWD gains — directly additive to SGLT2i therapy! (Important board distinction: while incretin therapy excels in obese HFpEF, small trials of liraglutide in ADVANCED HFrEF [FIGHT/LIVE] raised mild safety/HR concerns, so incretins are NOT routine HFrEF drugs!)',
    incorrectOptionExplanations: {
      '0': 'The "obesity paradox" in observational studies reflects reverse causality (unintentional cachexia/frailty in advanced disease); INTENTIONAL pharmacological weight loss in obese HFpEF dramatically improves symptoms, exercise capacity, inflammation, and worsening HF events (STEP-HFpEF, SUMMIT).',
      '1': 'Incretin therapies (semaglutide, tirzepatide) have robust Phase 3 randomised evidence specifically in obesity-related HFpEF (distinct from cautious signals seen in small advanced HFrEF trials).',
      '2': 'SGLT2 inhibitors and GLP-1/GIP agonists act synergistically and are completely safe together in HFpEF.',
      '3': 'Sympathomimetic phentermine raises heart rate and BP and is avoided in heart failure.'
    },
    pathophysiology: 'Epicardial fat accumulation exacerbates pericardial restraint and ventricular interdependence while secreting pro-inflammatory cytokines (IL-6, TNF-alpha) causing microvascular coronary endothelial stiffness; semaglutide/tirzepatide deplete epicardial/visceral adiposity and reduce cardiac inflammation and plasma volume.',
    clinicalReasoning: 'Obese HFpEF (BMI 37.5, LVEF 60%, high hs-CRP 6.4, blunted NT-proBNP 260, poor 6MWD 290 m) on SGLT2i -> add semaglutide 2.4 mg or tirzepatide (STEP-HFpEF / SUMMIT) alongside continued empagliflozin.',
    clinicalManagementImplications: 'Always remember the diagnostic pitfall in obese HFpEF: NT-proBNP is inversely correlated with BMI (often <125–300 pg/mL despite severe exertional PAWP surges!), so never exclude HFpEF in an obese patient on a low-normal NT-proBNP alone.',
    examinationPearl: 'Obesity-related HFpEF (BMI >=30, high hs-CRP, blunted NT-proBNP): STEP-HFpEF (semaglutide 2.4 mg) & SUMMIT (tirzepatide: -38% CV death/worsening HF!) prove major symptom and outcome benefits on top of SGLT2i!',
    commonExaminationTrap: 'Discouraging intentional weight loss in obese HFpEF due to the "obesity paradox," or stopping empagliflozin when starting semaglutide/tirzepatide.',
    guidelineIds: [
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-emperor-preserved', 'trial-deliver'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1761',
    batchId: 'phase-7a-batch-36',
    title: 'Differentiating LVAD suction events (hypovolaemia/RV failure) from pump thrombosis using controller waveforms and LDH',
    category: 'Heart failure',
    subcategory: 'Durable mechanical circulatory support emergencies',
    learningObjective: 'Distinguish LVAD suction alarms (low flow, low power, collapsed LV bowing leftward on echo -> fluids/lower RPM/treat RV failure) from pump thrombosis (power spikes, massive LDH elevation, haemoglobinuria).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Complication recognition',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 105,
    patientDemographics: '60-year-old man',
    medicalHistory: 'HeartMate 3 continuous-flow LVAD implanted 10 months ago as destination therapy for ischaemic cardiomyopathy; started on intensified furosemide plus metolazone 4 days ago for mild ankle swelling and also had 2 days of viral diarrhoea.',
    clinicalExamination: 'Lightheaded and hypotensive (Doppler MAP 62 mmHg), dry mucous membranes, flat neck veins (JVP not visible), normal smooth continuous LVAD hum on auscultation, clear yellow urine.',
    clinicalVignette: 'He presents with repeated intermittent "Low Flow" alarms on his LVAD controller. Interrogation reveals: pump speed 5,400 rpm, estimated flow dropped from 4.8 to 2.4 L/min, pump POWER DROPPED from 4.4 to 3.1 Watts, and pulsatility index (PI) dropped from 4.2 to 1.4 with periodic brief suction episodes triggering short runs of non-sustained VT. Serum LDH is completely normal (210 U/L), plasma-free haemoglobin is undetectable, and INR is therapeutic at 2.4. Bedside echocardiography shows a tiny, completely collapsed slit-like LV cavity with the interventricular septum bowed sharply leftward onto the inflow cannula.',
    investigations: [
      { label: 'LVAD controller parameters', value: 'Low flow (2.4 L/min), LOW power (3.1 W), LOW pulsatility index (1.4), suction alarms + NSVT', abnormal: true },
      { label: 'Haemolysis panel', value: 'Normal LDH (210 U/L), undetectable plasma-free Hb, clear yellow urine (excludes pump thrombosis!)', abnormal: false },
      { label: 'Bedside echocardiography', value: 'Collapsed underfilled slit-like LV cavity with inflow cannula abutting interventricular septum; flat IVC', abnormal: true }
    ],
    options: [
      'Acute hypovolaemia-induced LVAD SUCTION EVENT (low flow + LOW power + collapsed LV cavity + flat IVC/JVP + normal LDH) — hold diuretics immediately, administer cautious isotonic intravenous crystalloid boluses under echo guidance (and temporarily reduce LVAD RPM slightly if suction persists) to re-expand LV preload and stop cannula-triggered VT',
      'Acute LVAD pump thrombosis — administer immediate systemic intravenous alteplase 100 mg and increase pump speed to 6,400 rpm',
      'Aortic valve fusion with severe uncontrolled hypertension — start intravenous nicardipine and increase pump speed to 6,200 rpm',
      'Isolated outflow-graft kinking requiring emergent sternotomy pump exchange before giving fluids',
      'Right ventricular volume overload requiring 160 mg IV furosemide bolus immediately'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Decoding LVAD controller alarms is a classic advanced heart failure board test! Contrast the two opposite mechanisms of low flow: (1) SUCTION EVENT (hypovolaemia, tamponade, or acute RV failure — THIS CASE!): insufficient venous return leaves an empty, slit-like LV cavity sucked directly onto the apical inflow cannula (triggering mechanical septal irritation and VT!), producing LOW flow + LOW power (spinning in empty/low-volume preload) + LOW pulsatility index + flat IVC + COMPLETELY NORMAL LDH (210 U/L)! Treatment: STOP diuretics, give cautious IV fluid boluses (or treat RV failure/tamponade if JVP/RV were distended!), and temporarily turn RPM slightly DOWN if suction persists! (2) PUMP THROMBOSIS (very rare with magnetically levitated HeartMate 3, classic in older HeartMate II/HVAD): fibrin clot inside the rotor creates frictional drag -> HIGH POWER SPIKES + falsely high "estimated flow" (or low true flow) + MASSIVE HAEMOLYSIS (LDH >2.5x ULN, dark tea-coloured haemoglobinuria, high plasma-free Hb) + aortic valve opening on every beat (unloaded failure).',
    incorrectOptionExplanations: {
      '1': 'Normal LDH (210 U/L), clear urine, and LOW (not spiking!) pump power definitively exclude pump thrombosis — giving alteplase would risk fatal intracranial haemorrhage, and increasing RPM to 6,400 would catastrophically worsen ventricular suction and VT!',
      '2': 'Doppler MAP is LOW (62 mmHg), not hypertensive, and raising RPM worsens suction.',
      '3': 'Outflow-graft twist/obstruction presents with a DILATED congested LV (aortic valve opening, raised JVP/PAWP) and low power/flow — NOT a collapsed flat-IVC underfilled LV!',
      '4': 'Neck veins are flat and IVC is collapsed (severe dehydration from metolazone + diarrhoea); giving IV furosemide would cause complete circulatory collapse.'
    },
    pathophysiology: 'Continuous-flow rotary pumps generate negative suction pressure at the apical inflow cannula; when LV preload falls sharply (diuretics + diarrhoea), ventricular walls collapse against the cannula inlet, causing abrupt flow cessation, low motor power draw, and mechanical ventricular ectopy/VT.',
    clinicalReasoning: 'Metolazone + diarrhoea + flat JVP/IVC + collapsed slit-like LV + low flow + LOW power + normal LDH = hypovolaemic LVAD suction event -> stop diuretics + IV fluids (+ temporary gentle RPM reduction if needed; NEVER turn RPM up!).',
    clinicalManagementImplications: 'Always check JVP/IVC/RV size on bedside echo during a suction event: collapsed LV + flat IVC/small RV = hypovolaemia (give fluids!); collapsed LV + massively dilated failing RV + distended IVC = acute RV failure (give inotropes/iNO + cautious diuresis, NOT blind fluids!).',
    examinationPearl: 'LVAD alarm matrix: Low flow + LOW power + collapsed LV + normal LDH = SUCTION (hypovolaemia if flat IVC -> fluids & lower RPM; RV failure if huge RV -> inotropes/iNO); HIGH power spikes + LDH >2.5x ULN + dark urine = PUMP THROMBOSIS!',
    commonExaminationTrap: 'Turning LVAD RPM UP during a suction alarm (which worsens LV collapse and triggers VT storm!) or giving thrombolysis when LDH is normal.',
    guidelineIds: [
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['echo', 'haemodynamics', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1762',
    batchId: 'phase-7a-batch-36',
    title: 'Extensive CMR late gadolinium enhancement (>=15%) and LV apical aneurysm as major SCD risk modifiers in hypertrophic cardiomyopathy',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy SCD risk stratification',
    learningObjective: 'Integrate ESC 2023 and AHA/ACC 2024 HCM sudden cardiac death risk factors — specifically recognising extensive CMR LGE (>=15% LV mass) and LV apical aneurysm as major indications for primary-prevention ICD even when the 5-year ESC HCM Risk-SCD score is low-intermediate.',
    difficulty: 'Advanced',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '44-year-old man',
    medicalHistory: 'Non-obstructive mid-ventricular hypertrophic cardiomyopathy (maximum septal thickness 21 mm, no family history of SCD, no syncope, no NSVT on 48-hour Holter, LVEF 58%); calculated 5-year ESC HCM Risk-SCD score is 3.2% (low <4%).',
    clinicalExamination: 'BP 124/74 mmHg, HR 64 bpm, normal cardiopulmonary exam.',
    clinicalVignette: 'Contrast-enhanced cardiac MRI is performed for tissue characterisation and reveals a discrete 2.4 cm thin-walled dyskinetic LEFT VENTRICULAR APICAL ANEURYSM (containing a small mural rim) PLUS extensive myocardial late gadolinium enhancement quantifying 21% of total left ventricular myocardial mass.',
    investigations: [
      { label: 'ESC HCM Risk-SCD 5-year score', value: '3.2% (traditional clinical score alone appears low <4%)', abnormal: false },
      { label: 'Cardiac MRI findings', value: '2.4 cm thin-walled LV apical aneurysm + extensive myocardial LGE quantifying 21% of LV mass (>=15% high-risk threshold)', abnormal: true }
    ],
    options: [
      'Reassure completely and withhold primary-prevention ICD based solely on the 3.2% ESC clinical calculator score because CMR findings never influence HCM SCD risk',
      'Recommend primary-prevention ICD implantation (AHA/ACC 2024 Class IIa for LV apical aneurysm and Class IIb/IIa for extensive LGE >=15%; ESC 2023 Class IIb/individualised consideration incorporating apical aneurysm and extensive LGE >=15% even when ESC HCM Risk-SCD is <4%!) AND evaluate for oral anticoagulation given the thrombogenic LV apical aneurysm',
      'Perform urgent prophylactic surgical septal myectomy solely to eliminate the apical aneurysm',
      'Initiate flecainide monotherapy to prevent ventricular fibrillation arising from the apical aneurysm border zone',
      'Defer ICD consideration until LVEF falls below 35% and sustained VT causes cardiac arrest'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'The original 2014 ESC HCM Risk-SCD 5-year clinical calculator (age, max wall thickness, LA diameter, max LVOT gradient, FHx SCD, NSVT, unexplained syncope) did NOT include CMR late gadolinium enhancement or LV apical aneurysm — two powerful modern SCD predictors! Chan et al. demonstrated that extensive LGE >=15% of LV mass increases SCD risk >2-fold even in otherwise low-risk HCM patients, and an HCM LV apical aneurysm carries an annual ~3–5% rate of malignant monomorphic VT/SCD PLUS ~5–10% thromboembolic stroke risk! Consequently, AHA/ACC 2024 HCM guidelines classify LV apical aneurysm (Class IIa) and extensive CMR LGE >=15% (Class IIb) as major standalone SCD markers supporting primary-prevention ICD (alongside end-stage LVEF <50%), AND ESC 2023 Cardiomyopathy guidelines explicitly added extensive LGE (>=15%), LV apical aneurysm, and LVEF <50% as key risk modifiers supporting ICD consideration even when the ESC Risk-SCD score is <4% — alongside anticoagulation assessment for the LV apical aneurysm!',
    incorrectOptionExplanations: {
      '0': 'Relying blindly on a 3.2% clinical calculator score while ignoring a 2.4 cm LV apical aneurysm and 21% extensive CMR LGE misses two of the strongest modern predictors of lethal HCM ventricular arrhythmias.',
      '2': 'Surgical myectomy relieves dynamic LVOT obstruction (absent here!) and does not eliminate arrhythmic risk from 21% extensive scar or an apical aneurysm.',
      '3': 'Class IC flecainide is strictly contraindicated in scarred structural cardiomyopathy/apical aneurysm (CAST pro-arrhythmia harm).',
      '4': 'Waiting for LVEF <35% or cardiac arrest in HCM ignores HCM-specific SCD thresholds (end-stage HCM cutoff itself is LVEF <50%, NOT <35%!).'
    },
    pathophysiology: 'Mid-ventricular hypertrophy creates an apical high-pressure chamber causing chronic apical ischaemia, thinning, and fibrotic aneurysm formation; the dense scar border zone (21% LGE) hosts reentrant monomorphic VT circuits while apical stasis promotes mural thrombus and stroke.',
    clinicalReasoning: 'HCM + low clinical score (3.2%) BUT CMR reveals TWO high-risk modifiers: 2.4 cm LV apical aneurysm + 21% extensive LGE (>=15% per Chan et al.) -> discuss primary-prevention ICD AND screen/anticoagulate for apical thrombus.',
    clinicalManagementImplications: 'Also remember the other three AHA/ACC major SCD triggers in HCM: massive wall thickness >=30 mm, prior unexplained syncope (<6 mo), FHx SCD in first-degree relative <=50 yr, and end-stage HCM LVEF <50%.',
    examinationPearl: 'HCM CMR game-changers (override a low <4% ESC clinical score!): LV apical aneurysm (also check for thrombus/anticoagulation!), extensive LGE >=15% LV mass (Chan et al.), and end-stage HCM LVEF <50% (NOT <35%!) -> ICD consideration!',
    commonExaminationTrap: 'Dismissing SCD risk based solely on a 3.2% ESC calculator score despite an LV apical aneurysm and 21% LGE on CMR.',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-chan-2014-hcm-lge'],
    relatedModuleLinks: ['cmr', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1763',
    batchId: 'phase-7a-batch-36',
    title: 'Cardiac sarcoidosis: high-grade AV block in middle age, CMR/18F-FDG PET synergy, immunosuppression, and early ICD protection',
    category: 'Cardiomyopathies',
    subcategory: 'Inflammatory and granulomatous cardiomyopathies',
    learningObjective: 'Diagnose cardiac sarcoidosis in a middle-aged adult with unexplained high-grade AV block using CMR and dietary-prepped 18F-FDG PET/CT, and combine systemic immunosuppression with early ICD/CRT-D protection.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '46-year-old man',
    medicalHistory: 'Previously healthy non-smoker presenting with recurrent syncope due to newly developed complete (third-degree) AV block; coronary angiography is completely normal.',
    clinicalExamination: 'BP 118/72 mmHg, escape rate 40 bpm, clear lungs, no rash or peripheral lymphadenopathy.',
    clinicalVignette: 'Echocardiography reveals striking focal thinning and hypokinesis of the BASAL INTERVENTRICULAR SEPTUM with LVEF of 43%. Cardiac MRI demonstrates patchy multifocal subepicardial and mid-wall late gadolinium enhancement across the basal septum, RV insertion points, and lateral wall. Following a strict 24-hour high-fat/low-carbohydrate myocardial-suppression diet, cardiac 18F-FDG PET/CT demonstrates intense focal-on-diffuse basal septal and lateral myocardial FDG uptake paired with bilateral hilar/mediastinal hypermetabolic lymphadenopathy. Endobronchial ultrasound (EBUS) biopsy of a mediastinal lymph node confirms non-caseating epithelioid granulomas (negative for mycobacteria/fungi).',
    investigations: [
      { label: 'Echocardiography & CMR', value: 'Classic basal interventricular septal thinning, LVEF 43%, patchy multifocal non-ischaemic septal/lateral LGE', abnormal: true },
      { label: '18F-FDG PET/CT (high-fat/low-carb prep)', value: 'Intense active focal myocardial FDG uptake + bilateral hilar/mediastinal lymphadenopathy', abnormal: true },
      { label: 'EBUS mediastinal node biopsy', value: 'Non-caseating epithelioid granulomas (confirms cardiac sarcoidosis)', abnormal: true }
    ],
    options: [
      'Implant a standard dual-chamber permanent pacemaker alone without defibrillator capability or immunosuppression because LVEF is 43% (>35%)',
      'Withhold immunosuppression unless LVEF drops below 25% because active myocardial FDG inflammation resolves without scarring',
      'Initiate systemic corticosteroid therapy (e.g. prednisolone 30–40 mg daily tapered gradually with a steroid-sparing agent like methotrexate guided by serial 18F-FDG PET response) to suppress active granulomatous inflammation AND implant an ICD (or CRT-D given 100% pacing requirement for complete AV block + LVEF 43%!) — ESC 2022 Class I/IIa recommendation whenever a patient with cardiac sarcoidosis has an indication for permanent pacing or significant LGE/LVEF <50%',
      'Perform immediate high-risk endomyocardial biopsy as the ONLY acceptable way to confirm cardiac sarcoidosis before treating',
      'Start four-drug anti-tuberculous chemotherapy despite confirmed non-caseating sarcoid granulomas and negative mycobacterial stains/PCR'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Unexplained high-grade/complete AV block or sustained VT in an adult aged <60 years with normal coronaries is a classic red flag for cardiac sarcoidosis! Note three crucial diagnostic and management pillars: (1) Basal interventricular septal thinning on echo + patchy multifocal non-ischaemic LGE on CMR + intense focal myocardial inflammation on high-fat/low-carb-prepped 18F-FDG PET/CT + extracardiac EBUS lymph node biopsy confirming non-caseating granulomas cleanly establishes clinical cardiac sarcoidosis WITHOUT needing low-sensitivity (~25%) blind RV endomyocardial biopsy! (2) Active myocardial FDG uptake mandates prompt systemic immunosuppression (oral prednisolone ~30–40 mg/day +/- methotrexate/azathioprine, monitoring response via repeat 18F-FDG PET at 3–6 months) to halt inflammatory necrosis and potentially improve AV conduction/LVEF. (3) Crucially, ESC 2022 VA/SCD and AHA/ACC/HRS guidelines give a Class I/IIa recommendation to implant an ICD (here CRT-D given complete AV block + LVEF 43%!) rather than a pacemaker alone in ANY cardiac sarcoidosis patient with a permanent pacing indication (or significant LGE + LVEF <50%/inducible VA), because sudden fatal VT/VF frequently occurs even at LVEF 40–50%!',
    incorrectOptionExplanations: {
      '0': 'Implanting a plain pacemaker without ICD capability in cardiac sarcoidosis with complete AV block, LVEF 43%, and extensive septal LGE is a classic fatal error — malignant VT/VF risk is high even when LVEF >35%!',
      '1': 'Untreated active myocardial FDG inflammation progresses rapidly to dense irreversible replacement fibrosis, severe heart failure, and refractory VT storm.',
      '3': 'Blind RV endomyocardial biopsy has only ~20–30% sensitivity due to patchy granulomatous involvement; HRS/WASOG criteria specifically accept extracardiac histological proof (high-yield ~85% EBUS lymph node biopsy!) paired with characteristic CMR/FDG-PET findings.',
      '4': 'Non-caseating epithelioid granulomas with negative AFB/PCR confirm sarcoidosis, not tuberculosis.'
    },
    pathophysiology: 'T-cell-mediated non-caseating granulomatous inflammation selectively infiltrates the basal interventricular septum (destroying the His-Purkinje system -> complete AV block and basal septal thinning) and heals into heterogeneous scar islands generating incessant monomorphic VT.',
    clinicalReasoning: 'Age 46 + unexplained complete AV block + basal septal thinning + LVEF 43% + patchy CMR LGE + active myocardial FDG-PET uptake + EBUS non-caseating granulomas = confirmed active cardiac sarcoidosis -> steroids (+/- methotrexate) + CRT-D (ICD + resynchronisation for complete AV block + LVEF 43%)!',
    clinicalManagementImplications: 'If 18F-FDG PET shows ONLY chronic LGE scar with ZERO active myocardial FDG uptake, immunosuppression is generally unhelpful and carries steroid toxicity without benefit — illustrating why CMR (scar) + FDG-PET (active inflammation) are complementary!',
    examinationPearl: 'Cardiac sarcoidosis red flag: unexplained complete AV block in age <60 + basal septal thinning! Diagnosis = CMR (scar) + high-fat/low-carb FDG-PET (active inflammation) + EBUS node biopsy. Treatment = steroids (+ methotrexate) + ALWAYS ICD/CRT-D (NEVER plain pacemaker alone!) when pacing is needed!',
    commonExaminationTrap: 'Implanting a plain dual-chamber pacemaker without ICD backup in cardiac sarcoidosis with complete AV block because LVEF is 43% (>35%).',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['cmr', 'imaging', 'qbank']
  })
];
