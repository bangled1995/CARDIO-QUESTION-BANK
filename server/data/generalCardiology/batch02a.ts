/**
 * Protected Server-Side General Cardiology Question Bank — Batch 2A (GC-0051 to GC-0063)
 * Categories: ACS (4), CCS (3), Heart Failure (4), Cardiomyopathies (2).
 * Strictly server-only unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_02A: CardiologyQuestion[] = [
  // GC-0051 | ACS | Foundation | correctIndex 0
  buildGeneralCardiologyQuestion({
    id: 'GC-0051',
    batchId: 'phase-7a-batch-02',
    title: 'STEMI Reperfusion Strategy When Primary PCI Delay Exceeds 120 Minutes',
    category: 'Acute coronary syndromes',
    subcategory: 'STEMI reperfusion and pharmacoinvasive triage',
    learningObjective:
      'Apply the 120-minute STEMI diagnosis-to-wire-crossing threshold to initiate immediate fibrinolysis (<10 min) and pharmacoinvasive transfer when timely primary PCI cannot be achieved.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '56-year-old man presenting to a rural hospital without PCI capability',
    medicalHistory: 'Hypertension, active smoker; no prior stroke, no recent surgery, no bleeding disorder or anticoagulation.',
    clinicalExamination:
      'Ongoing severe crushing chest pain for 90 minutes. BP 142/86 mmHg, HR 88 bpm, clear lungs, no neurological deficit.',
    clinicalVignette:
      'A 56-year-old man arrives at a remote rural hospital 90 minutes after onset of crushing central chest pain. A 12-lead ECG performed at arrival confirms 4 mm ST-segment elevation in leads V1–V4. Due to severe winter weather preventing helicopter transport, ground ambulance transfer to the nearest primary PCI centre will require an estimated 165 minutes from STEMI diagnosis to wire crossing. He has no contraindications to fibrinolysis. What is the most appropriate reperfusion strategy?',
    investigations: [
      { parameter: '12-lead ECG', siValue: '4 mm ST elevation V1–V4 (acute anterior STEMI)', flag: 'Critical' },
      { parameter: 'Estimated diagnosis-to-wire time', siValue: '165 minutes', referenceRange: '≤120 minutes for primary PCI', flag: 'Critical' },
      { parameter: 'Blood pressure', siValue: '142/86 mmHg', flag: 'Normal' },
    ],
    options: [
      'Administer immediate fibrin-specific intravenous fibrinolysis (tenecteplase, within 10 minutes of STEMI diagnosis) alongside aspirin, clopidogrel, and enoxaparin, followed by immediate transfer to a PCI centre for rescue PCI (if failed) or routine angiography within 2–24 hours',
      'Withhold fibrinolysis and transfer solely for delayed primary PCI at 165 minutes because primary PCI is always superior regardless of delay',
      'Administer streptokinase plus prasugrel 60 mg and ticagrelor 180 mg immediately',
      'Treat conservatively with IV unfractionated heparin and nitroglycerin and perform elective angiography at day 7',
      'Wait for serial 3-hour high-sensitivity troponin results before deciding on reperfusion',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'When anticipated STEMI diagnosis-to-wire-crossing time exceeds 120 minutes and symptoms began within 12 hours (especially early presentation at 90 minutes with large anterior STEMI) without contraindications, BOTH 2023 ESC ACS (Class I, Level A) and 2025 ACC/AHA ACS guidelines mandate immediate fibrin-specific fibrinolysis (tenecteplase/alteplase/reteplase within 10 minutes) plus aspirin, clopidogrel (NOT prasugrel/ticagrelor acutely with lysis), and enoxaparin/UFH, followed by immediate transfer for rescue PCI (if <50% ST resolution at 60–90 min) or routine angiography within 2–24 hours (pharmacoinvasive strategy).',
    incorrectOptionExplanations: {
      '1': 'When PCI-related delay exceeds 120 minutes from STEMI diagnosis, the survival advantage of primary PCI is lost — immediate fibrinolysis saves substantial myocardium.',
      '2': 'Potent P2Y12 inhibitors (prasugrel/ticagrelor) are NOT given acutely with fibrinolysis due to excess intracranial haemorrhage; clopidogrel (300 mg load if ≤75 yrs; 75 mg if >75 yrs) is required, and fibrin-specific agents (tenecteplase) are preferred over streptokinase.',
      '3': 'Withholding acute reperfusion in anterior STEMI at 90 minutes causes massive transmural infarction and shock.',
      '4': 'Never delay STEMI reperfusion awaiting troponin elevation.',
    },
    pathophysiology:
      'Myocardial salvage follows a steep exponential decay ("time is muscle"); early fibrin-rich coronary thrombus (<2–3 hours) is highly susceptible to fibrin-specific plasminogen activators.',
    clinicalReasoning:
      'STEMI diagnosis -> anticipated wire crossing 165 min (>120 min cut-off) -> check lysis contraindications (none) -> immediate tenecteplase (<10 min) + aspirin + clopidogrel + enoxaparin -> immediate transfer to PCI centre (rescue if failed at 60–90 min, else routine PCI 2–24 h).',
    clinicalManagementImplications:
      'Give weight-adjusted tenecteplase bolus (half-dose if age ≥75 years per STREAM), evaluate 60–90 minute ECG for ≥50% ST-segment resolution, and arrange immediate transfer to PCI centre.',
    examinationPearl:
      'STEMI 120-minute rule: Diagnosis-to-wire ≤120 min -> Primary PCI; >120 min -> Immediate fibrinolysis (<10 min) + clopidogrel + anticoagulation + transfer (angiography 2–24 h or rescue PCI if <50% ST resolution).',
    commonExaminationTrap:
      'Loading ticagrelor or prasugrel simultaneously with tenecteplase — clopidogrel is the only acute P2Y12 agent recommended alongside fibrinolysis.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class 1', levelOfEvidence: 'LOE A' },
    ],
    relatedModuleLinks: ['ecg', 'angiography'],
  }),

  // GC-0052 | ACS | Advanced | correctIndex 1
  buildGeneralCardiologyQuestion({
    id: 'GC-0052',
    batchId: 'phase-7a-batch-02',
    title: 'Conservative Management of Stable Spontaneous Coronary Artery Dissection (SCAD)',
    category: 'Acute coronary syndromes',
    subcategory: 'MINOCA and SCAD',
    learningObjective:
      'Prefer conservative medical management over PCI in haemodynamically stable SCAD with preserved TIMI 3 flow and screen for fibromuscular dysplasia.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '43-year-old woman presenting with NSTEMI after severe emotional stress',
    medicalHistory: 'No traditional atherosclerotic risk factors, history of migraines; non-smoker.',
    clinicalExamination:
      'Now pain-free and stable in cath lab. BP 122/74 mmHg, HR 68 bpm, normal examination.',
    clinicalVignette:
      'A 43-year-old woman without cardiovascular risk factors presents with NSTEMI (hs-cTnI 1,450 ng/L) following intense emotional stress. Coronary angiography shows otherwise completely smooth arteries with a long, diffuse smooth tubular narrowing of the mid-to-distal left anterior descending artery (Type 2 spontaneous coronary artery dissection) with preserved TIMI 3 distal flow. She is now completely pain-free, haemodynamically stable, and free of ventricular arrhythmias. What is the most appropriate management strategy?',
    investigations: [
      { parameter: 'hs-cTnI', siValue: '1,450 ng/L', conventionalValue: '1.45 ng/mL', referenceRange: '<16 ng/L', flag: 'Critical' },
      { parameter: 'Angiography', siValue: 'Type 2 SCAD mid-to-distal LAD, TIMI 3 flow, no left main involvement', flag: 'High' },
    ],
    options: [
      'Immediate balloon angioplasty and overlapping long drug-eluting stents covering the entire distal LAD',
      'Conservative medical management with beta-blocker and blood pressure control, inpatient telemetry monitoring, and head-to-pelvis screening for fibromuscular dysplasia (FMD)',
      'Urgent intravenous fibrinolysis to dissolve intramural haematoma',
      'Emergent CABG with LIMA-to-LAD grafting immediately',
      'High-intensity statin plus prasugrel and rivaroxaban triple therapy for 12 months',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In haemodynamically stable SCAD without ongoing ischaemia, left main involvement, or severe proximal occlusion (TIMI 0–1), conservative management is strongly preferred over PCI because >80–90% of SCAD lesions heal spontaneously over weeks, whereas PCI carries high rates of technical failure, iatrogenic guidewire entry into the false lumen, and retrograde/antegrade propagation of intramural haematoma. Beta-blockers and BP control reduce recurrence, and screening for extra-coronary arteriopathy (especially fibromuscular dysplasia, present in >50% of SCAD patients) is recommended.',
    incorrectOptionExplanations: {
      '0': 'PCI in stable TIMI 3 SCAD carries high procedural complication rates (haematoma propagation, emergency CABG, late stent malapposition once haematoma resorbs) and is reserved only for ongoing ischaemia, left main dissection, or shock.',
      '2': 'Fibrinolysis is strictly contraindicated in SCAD because it expands the intramural haematoma and risks coronary rupture.',
      '3': 'CABG is reserved for left main or failed PCI with ongoing ischaemia; grafts frequently occlude late due to competitive flow once the native SCAD heals.',
      '4': 'SCAD is non-atherosclerotic (statins are given only for concurrent dyslipidaemia) and aggressive anticoagulation/potent antithrombotics risk intramural haematoma expansion.',
    },
    pathophysiology:
      'Spontaneous intimal tear or vasa vasorum haemorrhage creates a false-lumen intramural haematoma compressing the true lumen; fragile arterial walls (often associated with FMD) heal spontaneously when spared instrumentation.',
    clinicalReasoning:
      'Young woman without risk factors + diffuse smooth mid/distal LAD narrowing (Type 2 SCAD) + pain-free & TIMI 3 flow -> conservative management + beta-blocker + BP control + inpatient observation (3–5 days for early propagation) + FMD CT/MRA screening.',
    clinicalManagementImplications:
      'Observe inpatient 3–5 days for early dissection extension, prescribe beta-blocker and aspirin, avoid strenuous isometric lifting/Valsalva, and perform head-to-pelvis CTA/MRA for fibromuscular dysplasia.',
    examinationPearl:
      'In stable SCAD with TIMI 3 flow, "less is more": conservative medical therapy beats PCI (high propagation/failure rate), and screen for fibromuscular dysplasia.',
    commonExaminationTrap:
      'Reflexively stenting a diffuse mid-to-distal Type 2 SCAD lesion despite normal TIMI 3 flow and resolved pain.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs' },
    ],
    relatedModuleLinks: ['angiography'],
  }),

  // GC-0053 | ACS | Specialist | correctIndex 2
  buildGeneralCardiologyQuestion({
    id: 'GC-0053',
    batchId: 'phase-7a-batch-02',
    title: 'P2Y12 Inhibitor Selection in ACS After Prior Ischaemic Stroke (Prasugrel Contraindication)',
    category: 'Acute coronary syndromes',
    subcategory: 'P2Y12 pharmacology and contraindications',
    learningObjective:
      'Identify absolute contraindications to prasugrel (prior stroke or TIA) and select ticagrelor over prasugrel in PCI-treated ACS patients with cerebrovascular history.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '64-year-old man undergoing PCI for NSTEMI with prior TIA',
    medicalHistory: 'Transient ischaemic attack 3 years ago (complete recovery, sinus rhythm), hypertension, body weight 82 kg, no prior major bleeding or intracranial haemorrhage.',
    clinicalExamination:
      'Post-PCI to proximal LCx with drug-eluting stent; BP 128/74 mmHg, HR 68 bpm.',
    clinicalVignette:
      'A 64-year-old man (weight 82 kg) undergoes PCI with a drug-eluting stent to a critical proximal circumflex stenosis for NSTEMI. His past medical history includes a transient ischaemic attack 3 years ago (no history of intracranial haemorrhage or atrial fibrillation). He has no high bleeding risk criteria. Having received aspirin, which P2Y12 inhibitor is most appropriate to initiate now?',
    investigations: [
      { parameter: 'Body weight / Age', siValue: '82 kg / 64 years', flag: 'Normal' },
      { parameter: 'Haemoglobin / Platelets', siValue: '146 g/L / 260 × 10⁹/L', flag: 'Normal' },
      { parameter: 'Prior cerebrovascular history', siValue: 'Transient ischaemic attack 3 years ago (non-haemorrhagic)', flag: 'High' },
    ],
    options: [
      'Prasugrel 60 mg load followed by 10 mg daily because ISAR-REACT 5 favoured prasugrel over ticagrelor',
      'Prasugrel 60 mg load followed by reduced-dose 5 mg daily to mitigate stroke risk',
      'Ticagrelor 180 mg load followed by 90 mg twice daily',
      'Aspirin monotherapy without any P2Y12 inhibitor',
      'Dipyridamole 200 mg twice daily',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Although ISAR-REACT 5 favoured prasugrel over ticagrelor in general PCI-treated ACS, TRITON-TIMI 38 revealed net clinical HARM (excess fatal and intracranial haemorrhage) with prasugrel in patients with ANY history of prior stroke or TIA — making prior stroke/TIA an ABSOLUTE contraindication to prasugrel at ANY dose (both 10 mg and 5 mg). Ticagrelor (180 mg load, 90 mg BD; PLATO) is safe after prior ischaemic stroke/TIA (only prior INTRACRANIAL haemorrhage contraindicates ticagrelor) and is superior to clopidogrel.',
    incorrectOptionExplanations: {
      '0': 'Prasugrel is strictly contraindicated (Class III, harm) in any patient with prior stroke or TIA — such patients were excluded from ISAR-REACT 5.',
      '1': 'Reduced-dose prasugrel 5 mg daily is for age ≥75 years or weight <60 kg WITHOUT stroke/TIA; prior stroke/TIA remains an absolute contraindication even at 5 mg.',
      '3': 'Omitting a P2Y12 inhibitor after fresh coronary stenting causes high acute/subacute stent thrombosis.',
      '4': 'Dipyridamole is not a P2Y12 inhibitor and does not prevent coronary stent thrombosis.',
    },
    pathophysiology:
      'Prasugrel’s irreversible potent active metabolite produces marked platelet inhibition associated with excess intracerebral bleeding in compromised cerebral vasculature; ticagrelor is a reversible direct-acting P2Y12 antagonist proven safe after non-haemorrhagic TIA/stroke in PLATO.',
    clinicalReasoning:
      'Check contraindications before applying ISAR-REACT 5: prior TIA -> prasugrel ABSOLUTELY contraindicated -> no prior ICH -> ticagrelor 180 mg load / 90 mg BD is Class I choice over clopidogrel.',
    clinicalManagementImplications:
      'Administer ticagrelor 180 mg load then 90 mg BD with aspirin 75–100 mg daily for 12 months (warn patient about benign transient dyspnoea and avoid aspirin >100 mg/day which blunts ticagrelor efficacy).',
    examinationPearl:
      'Prasugrel absolute contraindication = ANY prior stroke or TIA. Ticagrelor absolute contraindication = prior INTRACRANIAL haemorrhage (ischaemic stroke/TIA is allowed!).',
    commonExaminationTrap:
      'Choosing prasugrel based on ISAR-REACT 5 while overlooking the history of TIA 3 years earlier.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class 1', levelOfEvidence: 'LOE B-R' },
    ],
    trialIds: ['trial-triton-timi-38', 'trial-plato', 'trial-isar-react-5'],
    relatedModuleLinks: ['angiography'],
  }),

  // GC-0054 | ACS | Advanced | correctIndex 3
  buildGeneralCardiologyQuestion({
    id: 'GC-0054',
    batchId: 'phase-7a-batch-02',
    title: 'Haemodynamic Management of Acute Right Ventricular Myocardial Infarction',
    category: 'Acute coronary syndromes',
    subcategory: 'Inferior STEMI with right ventricular infarction',
    learningObjective:
      'Recognise acute RV infarction on right-sided ECG leads (V4R) and manage preload-dependent hypotension with cautious isotonic fluid boluses and urgent RCA reperfusion while avoiding nitrates and diuretics.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '63-year-old man presenting with acute inferior STEMI and hypotension',
    medicalHistory: 'Hypertension, smoker; received aspirin 300 mg in ambulance.',
    clinicalExamination:
      'BP 76/48 mmHg, HR 62 bpm sinus rhythm, markedly distended jugular veins rising on inspiration (Kussmaul sign), completely CLEAR lung fields bilaterally, warm-to-cool peripheries.',
    clinicalVignette:
      'A 63-year-old man arrives with 1 hour of severe chest pain. His 12-lead ECG shows 3 mm ST-segment elevation in leads II, III (III > II), and aVF, with 2 mm ST elevation in right-sided precordial lead V4R. His blood pressure is 76/48 mmHg, heart rate 62 bpm in sinus rhythm, JVP is elevated to the jaw with Kussmaul sign, and lung auscultation is completely clear. While activating immediate primary PCI, which acute haemodynamic intervention is most appropriate?',
    investigations: [
      { parameter: '12-lead + right-sided ECG', siValue: 'ST elevation II, III (III>II), aVF + 2 mm ST elevation V4R', flag: 'Critical' },
      { parameter: 'BP / HR', siValue: '76/48 mmHg / 62 bpm sinus rhythm', flag: 'Critical' },
      { parameter: 'Lung auscultation', siValue: 'Completely clear bilaterally', flag: 'Normal' },
    ],
    options: [
      'Intravenous glyceryl trinitrate infusion plus sublingual nitroglycerin spray',
      'Intravenous furosemide 80 mg bolus to reduce elevated jugular venous pressure',
      'Intravenous metoprolol 15 mg divided boluses to reduce myocardial oxygen demand',
      'Cautious intravenous isotonic crystalloid bolus (250–500 mL) while strictly avoiding nitrates, diuretics, and morphine, and expediting immediate primary PCI of the proximal RCA',
      'Immediate pericardiocentesis prior to coronary angiography',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The classic clinical triad of hypotension + raised JVP (Kussmaul sign) + CLEAR lung fields with ST elevation in III > II and V4R ≥1 mm diagnoses acute right ventricular myocardial infarction (proximal RCA occlusion before RV marginal branches). The ischaemic, stiff RV depends critically on preload to drive passive flow across the pulmonary bed into the LV; cautious isotonic crystalloid boluses (avoiding excessive RV overdistension), preserving AV synchrony, strict avoidance of venodilators/diuretics/opioids, and immediate primary PCI are the cornerstones of therapy.',
    incorrectOptionExplanations: {
      '0': 'Nitrates venodilate and collapse RV preload, triggering catastrophic shock in RV infarction.',
      '1': 'Furosemide treats elevated JVP mistakenly as LV pulmonary oedema, drastically lowering RV preload and worsening shock.',
      '2': 'IV beta-blockers depress RV contractility and provoke high-grade AV block in inferior/RV STEMI.',
      '4': 'No pericardial effusion/tamponade is present; ST elevation in II/III/aVF/V4R confirms proximal RCA occlusion.',
    },
    pathophysiology:
      'Proximal RCA occlusion impairs RV systolic ejection into the pulmonary circulation, starving the normal LV of preload and producing severe low-output hypotension despite normal LV contractility and clear lungs.',
    clinicalReasoning:
      'Inferior STEMI (ST↑ III > II) + V4R ST↑ + hypotension + elevated JVP + CLEAR lungs = Acute RV MI -> cautious fluid bolus (stop if RAP rises >15–18 mmHg without BP gain; add inotrope/noradrenaline if needed) + NO nitrates/furosemide + urgent RCA primary PCI.',
    clinicalManagementImplications:
      'Obtain V3R–V4R in ALL inferior STEMIs, avoid nitrates/diuretics, maintain sinus rhythm/AV synchrony (transvenous pacing if complete AV block compromises CO), and restore proximal RCA flow promptly.',
    examinationPearl:
      'Hypotension + elevated JVP + CLEAR lungs in inferior STEMI = Acute RV infarction (confirm with V4R ≥1 mm ST↑). Never give nitrates or furosemide.',
    commonExaminationTrap:
      'Giving sublingual/IV nitrates for chest pain or furosemide for raised JVP in acute RV infarction.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs' },
    ],
    relatedModuleLinks: ['ecg', 'haemodynamics'],
  }),

  // GC-0055 | CCS | Foundation | correctIndex 4
  buildGeneralCardiologyQuestion({
    id: 'GC-0055',
    batchId: 'phase-7a-batch-02',
    title: 'Invasive Endotyping and Therapy of Coronary Microvascular Angina (ANOCA)',
    category: 'Chronic coronary syndromes',
    subcategory: 'ANOCA / INOCA and coronary microvascular dysfunction',
    learningObjective:
      'Interpret invasive coronary physiology (FFR >0.80, CFR <2.0, IMR ≥25) to diagnose structural coronary microvascular dysfunction and initiate stratified medical therapy.',
    difficulty: 'Foundation',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '59-year-old woman with persistent exertional angina and unobstructed epicardial coronaries',
    medicalHistory: 'Hypertension, type 2 diabetes, typical exertional angina relieved by rest; prior stress perfusion CMR showed diffuse circumferential subendocardial ischaemia.',
    clinicalExamination:
      'BP 134/78 mmHg, HR 76 bpm, normal heart sounds.',
    clinicalVignette:
      'A 59-year-old woman with typical exertional angina and diffuse subendocardial ischaemia on stress CMR undergoes invasive coronary angiography and functional coronary testing (CorMicA protocol). Epicardial coronary arteries have <20% stenosis with LAD FFR 0.91. Bolus thermodilution assessment reveals coronary flow reserve (CFR) 1.5 and index of microcirculatory resistance (IMR) 36. Intracoronary acetylcholine provocation produces neither epicardial spasm nor microvascular spasm. What is the diagnosis and appropriate first-line anti-anginal drug class?',
    investigations: [
      { parameter: 'LAD FFR', siValue: '0.91', referenceRange: '>0.80', flag: 'Normal' },
      { parameter: 'Coronary Flow Reserve (CFR)', siValue: '1.5', referenceRange: '≥2.0 (normal ≥2.5)', flag: 'Low' },
      { parameter: 'Index of Microcirculatory Resistance (IMR)', siValue: '36 units', referenceRange: '<25 units', flag: 'Critical' },
      { parameter: 'ACh provocation', siValue: 'Negative for epicardial and microvascular spasm', flag: 'Normal' },
    ],
    options: [
      'Non-cardiac musculoskeletal chest pain; discontinue all cardiovascular medications',
      'Epicardial vasospastic angina; avoid all beta-blockers',
      'Haemodynamically significant proximal LAD stenosis requiring drug-eluting stenting',
      'Myocardial bridging requiring surgical unroofing',
      'Structural coronary microvascular angina (impaired vasodilatory microvascular dysfunction); initiate beta-blocker alongside ACEi/ARB, statin, and lifestyle modification',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'FFR >0.80 excludes obstructive epicardial CAD, negative ACh excludes epicardial/microvascular spasm, while reduced CFR (<2.0) WITH elevated IMR (≥25) is diagnostic of structural/arteriolar coronary microvascular dysfunction (CMD). Under the 2024 ESC CCS Guidelines (Class I, Level B for invasive endotyping in persistent ANOCA; guided by CorMicA), beta-blockers (reducing myocardial O2 demand and prolonging diastole) are first-line anti-anginal therapy alongside ACEi/ARB (improving microvascular endothelial function), statins, and second-line ranolazine/calcium channel blockers.',
    incorrectOptionExplanations: {
      '0': 'Objective subendocardial ischaemia on CMR plus CFR 1.5 and IMR 36 proves genuine cardiac microvascular ischaemia.',
      '1': 'ACh testing was negative; beta-blockers are contraindicated in epicardial vasospasm, whereas they are FIRST-LINE for arteriolar microvascular angina (CFR <2.0, IMR ≥25).',
      '2': 'FFR 0.91 excludes flow-limiting epicardial stenosis.',
      '3': 'No myocardial bridge or dynamic systolic compression is present.',
    },
    pathophysiology:
      'Arteriolar remodelling, capillary rarefaction, and endothelial dysfunction raise resting/hyperaemic microcirculatory resistance (IMR ≥25) and blunt hyperaemic flow augmentation (CFR <2.0), producing demand-driven subendocardial ischaemia.',
    clinicalReasoning:
      'ANOCA endotype matrix: Normal FFR (>0.80) + CFR <2.0 + IMR ≥25 + negative ACh = Microvascular angina -> Beta-blocker + ACEi/ARB + statin (add ranolazine/trimetazidine/CCB if needed).',
    clinicalManagementImplications:
      'Confirm the diagnosis explicitly to the patient (improving symptom scores and quality of life per CorMicA), start bisoprolol/nebivolol, optimise ACEi and statin therapy, and add ranolazine if exertional angina persists.',
    examinationPearl:
      'Invasive ANOCA cut-offs: Microvascular dysfunction = FFR >0.80 + CFR <2.0 + IMR ≥25 (treat with beta-blocker + ACEi + statin); Vasospastic angina = positive ACh >90% constriction (treat with CCB + avoid non-selective beta-blockers).',
    commonExaminationTrap:
      'Reassuring a patient with ANOCA that their chest pain is "non-cardiac" after normal epicardial angiography without testing CFR/IMR/ACh.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'eapci-2020-inoca-consensus' },
    ],
    relatedModuleLinks: ['angiography', 'cmr'],
  }),

  // GC-0056 | CCS | Advanced | correctIndex 0
  buildGeneralCardiologyQuestion({
    id: 'GC-0056',
    batchId: 'phase-7a-batch-02',
    title: 'Low-Dose Colchicine Anti-Inflammatory Therapy in Chronic Coronary Syndrome (LoDoCo2)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Residual inflammatory risk and colchicine',
    learningObjective:
      'Apply LoDoCo2 and COLCOT trial evidence and the 2024 ESC CCS Class IIa A recommendation for low-dose colchicine 0.5 mg daily while checking renal/drug-interaction contraindications.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '65-year-old man with stable chronic coronary syndrome despite optimal LDL-C control',
    medicalHistory: 'Prior PCI 2 years ago, non-smoker, on aspirin 75 mg, rosuvastatin 40 mg + ezetimibe (LDL-C 1.1 mmol/L), ramipril 10 mg; normal renal function (eGFR 78 mL/min/1.73m²), no strong CYP3A4/P-gp inhibitors.',
    clinicalExamination:
      'BP 120/72 mmHg, HR 64 bpm, normal examination.',
    clinicalVignette:
      'A 65-year-old man with stable atherosclerotic chronic coronary syndrome (prior PCI 2 years ago) has achieved optimal lipid and BP targets (LDL-C 1.1 mmol/L, BP 120/72 mmHg) with eGFR 78 mL/min/1.73m², yet his high-sensitivity CRP remains persistently elevated at 4.2 mg/L. Based on the LoDoCo2 trial and the 2024 ESC Chronic Coronary Syndromes Guidelines, which anti-inflammatory agent carries a Class IIa, Level A recommendation to reduce recurrent MI, stroke, and ischaemia-driven revascularisation?',
    investigations: [
      { parameter: 'LDL-C', siValue: '1.1 mmol/L', conventionalValue: '42.5 mg/dL', referenceRange: '<1.4 mmol/L', flag: 'Normal' },
      { parameter: 'hs-CRP', siValue: '4.2 mg/L', referenceRange: '<2.0 mg/L', flag: 'High' },
      { parameter: 'eGFR', siValue: '78 mL/min/1.73m²', referenceRange: '>60 mL/min/1.73m²', flag: 'Normal' },
    ],
    options: [
      'Low-dose colchicine 0.5 mg once daily',
      'Low-dose oral methotrexate 15 mg weekly',
      'Oral prednisolone 10 mg daily long-term',
      'Celecoxib 200 mg twice daily',
      'High-dose hydroxychloroquine 400 mg daily',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In LoDoCo2 (n=5,522; chronic coronary disease), low-dose colchicine 0.5 mg once daily reduced the primary composite of CV death, spontaneous MI, ischaemic stroke, or ischaemia-driven coronary revascularisation by 31% (6.8% vs 9.6%; HR 0.69, 95% CI 0.57–0.83, p<0.001), complementing COLCOT post-MI. The 2024 ESC CCS Guidelines upgraded low-dose colchicine 0.5 mg daily to Class IIa, Level A in atherosclerotic CCS patients without severe CKD (eGFR <30 mL/min/1.73m²) or strong CYP3A4/P-gp interactions (clarithromycin, ciclosporin).',
    incorrectOptionExplanations: {
      '1': 'In CIRT, low-dose methotrexate failed to lower IL-1β/IL-6/CRP or reduce cardiovascular events.',
      '2': 'Chronic systemic glucocorticoids increase hypertension, diabetes, dyslipidaemia, and cardiovascular events.',
      '3': 'NSAIDs/COX-2 inhibitors increase atherothrombotic risk and blood pressure in CAD (Class III).',
      '4': 'Hydroxychloroquine has no proven MACE reduction in CCS and carries QT/cardiomyopathy toxicity.',
    },
    pathophysiology:
      'Cholesterol crystals inside atherosclerotic plaques activate macrophage NLRP3 inflammasomes generating IL-1β and IL-6; low-dose colchicine inhibits microtubule assembly and neutrophil/inflammasome recruitment.',
    clinicalReasoning:
      'Optimal LDL-C + persistent inflammatory risk + eGFR 78 (safe, >30) -> low-dose colchicine 0.5 mg daily (LoDoCo2 / 2024 ESC CCS Class IIa A).',
    clinicalManagementImplications:
      'Initiate colchicine 0.5 mg daily, monitor for mild transient GI intolerance and rare myopathy (especially with statins), and avoid co-prescription with clarithromycin, ketoconazole, or ciclosporin.',
    examinationPearl:
      'Low-dose colchicine 0.5 mg OD reduced MACE in both COLCOT (post-MI, HR 0.77) and LoDoCo2 (CCS, HR 0.69), earning Class IIa A in 2024 ESC CCS Guidelines.',
    commonExaminationTrap:
      'Prescribing colchicine in severe CKD (eGFR <30 mL/min/1.73m²) or alongside clarithromycin/ciclosporin (risk of fatal bone marrow suppression and neuromyopathy).',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class 2b', levelOfEvidence: 'LOE B-R' },
    ],
    trialIds: ['trial-lodoco2', 'trial-colcot'],
    relatedModuleLinks: ['evidence-masterclass'],
  }),

  // GC-0057 | CCS | Specialist | correctIndex 1
  buildGeneralCardiologyQuestion({
    id: 'GC-0057',
    batchId: 'phase-7a-batch-02',
    title: 'CABG vs PCI Revascularisation Selection in Diabetic Multivessel CAD (FREEDOM)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Revascularisation in diabetes and multivessel disease',
    learningObjective:
      'Apply FREEDOM trial and 2024 ESC CCS / 2021 ACC/AHA Revascularization Guidelines recommending CABG over PCI in diabetic patients with complex multivessel CAD including proximal LAD.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '63-year-old man with type 2 diabetes and refractory angina from diffuse 3-vessel CAD',
    medicalHistory: 'Type 2 diabetes mellitus (insulin + metformin + empagliflozin), CCS class III angina refractory to 3 anti-anginals; low surgical risk (EuroSCORE II 1.8%).',
    clinicalExamination:
      'BP 126/74 mmHg, HR 58 bpm, normal lungs, normal functional independence.',
    clinicalVignette:
      'A 63-year-old man with type 2 diabetes mellitus has CCS class III angina refractory to bisoprolol, amlodipine, and isosorbide mononitrate. Coronary angiography shows diffuse three-vessel disease involving the proximal LAD (85%), proximal LCx (80%), and mid-RCA (90%) with a SYNTAX score of 29 and LVEF 48%. Surgical risk is low (EuroSCORE II 1.8%) with suitable LIMA and radial artery conduits. Based on the FREEDOM trial and current ESC/ACC-AHA guidelines, what is the preferred revascularisation strategy?',
    investigations: [
      { parameter: 'Angiography & SYNTAX score', siValue: 'Diffuse 3-vessel CAD including proximal LAD; SYNTAX 29', flag: 'Critical' },
      { parameter: 'LVEF / EuroSCORE II', siValue: '48% / 1.8% (low surgical risk)', flag: 'Low' },
    ],
    options: [
      'Multivessel drug-eluting stent PCI because modern DES matched CABG mortality in FREEDOM',
      'Coronary artery bypass grafting (CABG) with LIMA-to-LAD conduit (Class I, Level A), recognising lower all-cause mortality and myocardial infarction despite a slightly higher early periprocedural stroke risk',
      'Medical therapy continuation alone without revascularisation despite refractory CCS III angina',
      'Isolated PCI of the RCA alone leaving the proximal LAD untreated',
      'Routine transmyocardial laser revascularisation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the FREEDOM trial (n=1,900; diabetes + multivessel CAD), CABG significantly reduced the 5-year composite of all-cause death, non-fatal MI, or non-fatal stroke (18.7% vs 26.6%, p=0.005), including lower all-cause mortality (10.9% vs 16.3%, confirmed at 8-year FREEDOM Follow-On) and markedly lower MI (6.0% vs 13.9%), despite a higher early stroke rate (5.2% vs 2.4%). Both 2024 ESC CCS and 2021 ACC/AHA/SCAI guidelines assign Class I, Level A to CABG over PCI for diabetic multivessel CAD involving the LAD.',
    incorrectOptionExplanations: {
      '0': 'FREEDOM used drug-eluting stents and proved CABG achieved significantly lower mortality and MI than DES PCI across all SYNTAX tertiles in diabetes.',
      '2': 'Refractory CCS III angina on three anti-anginals plus diabetic 3VD involving the proximal LAD warrants surgical revascularisation.',
      '3': 'Incomplete revascularisation leaving an 85% proximal LAD lesion untreated leaves the largest myocardial territory unprotected.',
      '4': 'Transmyocardial laser revascularisation is obsolete and ineffective.',
    },
    pathophysiology:
      'Diabetic coronary atherosclerosis is diffuse, lipid-rich, and accelerated; LIMA bypass grafting protects the entire distal vessel downstream from future proximal plaque ruptures, whereas focal stents only seal discrete segments.',
    clinicalReasoning:
      'Diabetes + 3-vessel CAD involving proximal LAD + SYNTAX 29 + low surgical risk -> Heart Team Class I A CABG (LIMA-to-LAD + arterial/venous grafts).',
    clinicalManagementImplications:
      'Refer for Heart Team-endorsed CABG (using LIMA-to-LAD and multi-arterial grafting where suitable), maintain aspirin and high-intensity statin + SGLT2i/GLP-1 RA, and counsel transparently on higher early stroke vs substantial long-term survival advantage.',
    examinationPearl:
      'FREEDOM trade-off in diabetic multivessel CAD: CABG significantly reduces ALL-CAUSE DEATH and MI across all SYNTAX scores, at the cost of a modestly higher early stroke risk (5.2% vs 2.4%).',
    commonExaminationTrap:
      'Recommending multivessel PCI in a low-surgical-risk diabetic patient with diffuse 3VD and SYNTAX 29.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class 1', levelOfEvidence: 'LOE A' },
    ],
    trialIds: ['trial-freedom', 'trial-syntax'],
    relatedModuleLinks: ['angiography', 'evidence-masterclass'],
  }),

  // GC-0058 | Heart Failure | Foundation | correctIndex 2
  buildGeneralCardiologyQuestion({
    id: 'GC-0058',
    batchId: 'phase-7a-batch-02',
    title: 'Mandatory 36-Hour ACE Inhibitor Washout Before Sacubitril/Valsartan Initiation',
    category: 'Heart failure',
    subcategory: 'ARNI initiation safety and angioedema prevention',
    learningObjective:
      'Enforce the mandatory 36-hour washout window when switching from an ACE inhibitor to sacubitril/valsartan (whereas no washout is required from an ARB).',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '62-year-old man with stable HFrEF transitioning from ramipril to sacubitril/valsartan',
    medicalHistory: 'HFrEF (LVEF 32%, NYHA II) taking ramipril 5 mg twice daily, bisoprolol 10 mg, spironolactone 25 mg, dapagliflozin 10 mg; no history of angioedema.',
    clinicalExamination:
      'BP 126/76 mmHg, HR 60 bpm, euvolaemic.',
    clinicalVignette:
      'A 62-year-old man with HFrEF (LVEF 32%, NYHA II) currently taking ramipril 5 mg twice daily is being transitioned to sacubitril/valsartan (ARNI) to further reduce cardiovascular mortality and heart failure hospitalisation. His BP is 126/76 mmHg, serum potassium 4.4 mmol/L, and eGFR 66 mL/min/1.73m². What specific medication transition safeguard is mandatory to prevent life-threatening angioedema?',
    investigations: [
      { parameter: 'LVEF / BP', siValue: '32% / 126/76 mmHg', flag: 'Low' },
      { parameter: 'Serum K+ / eGFR', siValue: '4.4 mmol/L / 66 mL/min/1.73m²', flag: 'Normal' },
    ],
    options: [
      'Overlap ramipril and sacubitril/valsartan for 48 hours to prevent rebound hypertension',
      'Switch directly from ramipril to sacubitril/valsartan at the very next scheduled dose (12 hours later)',
      'Stop ramipril for at least 36 hours before administering the first dose of sacubitril/valsartan (49/51 mg twice daily)',
      'Require a 14-day washout from ramipril before initiating sacubitril/valsartan',
      'Co-administer oral antihistamines so ramipril and sacubitril/valsartan can be taken together safely',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Both ACE and neprilysin degrade bradykinin. Concurrent administration of an ACE inhibitor (ramipril) and a neprilysin inhibitor (sacubitril) causes profound dual blockade of bradykinin breakdown, creating a high risk of life-threatening airway angioedema (Class III, harm). Therefore, a strict minimum 36-hour washout after the last ACEi dose is mandatory before starting sacubitril/valsartan (note: NO washout is required when switching from an ARB such as candesartan/valsartan, or when starting de novo per PIONEER-HF).',
    incorrectOptionExplanations: {
      '0': 'Overlapping ACEi and ARNI is strictly contraindicated (Class III) due to severe angioedema risk.',
      '1': '12 hours is insufficient to clear ACE inhibition; ≥36 hours is mandatory.',
      '3': '14 days is needlessly prolonged and leaves the patient unprotected from neurohormonal rebound.',
      '4': 'Antihistamines do NOT prevent or treat bradykinin-mediated angioedema.',
    },
    pathophysiology:
      'Bradykinin accumulation increases vascular endothelial permeability via B2 receptors, producing non-histaminergic tongue, laryngeal, and pharyngeal angioedema unresponsive to antihistamines.',
    clinicalReasoning:
      'Switching ACEi -> ARNI = Mandatory ≥36-hour washout. Switching ARB -> ARNI = Direct switch (0-hour washout). Prior angioedema on ACEi/ARB = ARNI strictly contraindicated.',
    clinicalManagementImplications:
      'Give written dosing instructions specifying the exact date/time of the final ramipril dose and the first sacubitril/valsartan dose ≥36 hours later, and verify renal panel/BP at 2 weeks.',
    examinationPearl:
      'ACEi -> ARNI requires a mandatory ≥36-hour washout; ARB -> ARNI requires NO washout; history of ACEi/ARB angioedema is an absolute contraindication to ARNI.',
    commonExaminationTrap:
      'Applying the 36-hour washout unnecessarily to ARBs OR forgetting it when switching from ramipril/lisinopril/enalapril.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class 3: Harm', levelOfEvidence: 'LOE B-NR' },
    ],
    trialIds: ['trial-pioneer-hf'],
    relatedModuleLinks: ['evidence-masterclass'],
  }),

  // GC-0059 | Heart Failure | Advanced | correctIndex 3
  buildGeneralCardiologyQuestion({
    id: 'GC-0059',
    batchId: 'phase-7a-batch-02',
    title: 'High-Intensity Rapid GDMT Uptitration After Acute Heart Failure Admission (STRONG-HF)',
    category: 'Heart failure',
    subcategory: 'Acute decompensated HF discharge and uptitration',
    learningObjective:
      'Apply STRONG-HF evidence and the 2023 ESC HF Focused Update Class I B recommendation for intensive predischarge initiation and rapid 6-week follow-up uptitration.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '64-year-old woman stabilised after admission for acute decompensated heart failure',
    medicalHistory: 'Admitted 5 days ago with acute decompensated HF (LVEF 36%, NT-proBNP 4,100 ng/L on admission, now 1,800 ng/L); currently euvolaemic on half-target doses of ARNI, beta-blocker, MRA, and SGLT2i.',
    clinicalExamination:
      'BP 118/72 mmHg, HR 72 bpm, clear lungs, no peripheral oedema, eGFR 62 mL/min/1.73m², K+ 4.3 mmol/L.',
    clinicalVignette:
      'A 64-year-old woman admitted with acute decompensated heart failure (LVEF 36%) is clinically decongested and ready for discharge on half-target doses of sacubitril/valsartan, bisoprolol, spironolactone, and dapagliflozin. Based on the STRONG-HF trial and the 2023 ESC Heart Failure Focused Update, what is the optimal post-discharge outpatient follow-up and medication uptitration strategy?',
    investigations: [
      { parameter: 'Discharge NT-proBNP', siValue: '1,800 ng/L (down >50% from 4,100)', flag: 'High' },
      { parameter: 'Discharge BP / HR', siValue: '118/72 mmHg / 72 bpm', flag: 'Normal' },
      { parameter: 'Discharge K+ / eGFR', siValue: '4.3 mmol/L / 62 mL/min/1.73m²', flag: 'Normal' },
    ],
    options: [
      'Maintain discharge half-doses unchanged until a routine 6-month cardiology clinic review',
      'Uptitrate only one medication every 3 months over the next 18 months to avoid transient creatinine changes',
      'Stop beta-blocker and MRA for 4 weeks post-discharge before slowly restarting',
      'Implement an intensive strategy of rapid uptitration toward 100% target GDMT doses within 2 weeks of discharge with structured close clinical, laboratory (K+, eGFR, NT-proBNP), and congestion visits across the first 6 weeks',
      'Replace all oral GDMT with monthly outpatient intravenous milrinone infusions',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The STRONG-HF trial (n=1,078) was stopped early for overwhelming efficacy: starting half-target GDMT prior to discharge and rapidly uptitrating to 100% target doses within 2 weeks — backed by 4 structured safety visits (weeks 1, 2, 3, and 6 checking symptoms, BP, HR, K+, creatinine, and NT-proBNP) — reduced 180-day all-cause death or HF readmission by 34% (15.2% vs 23.3%; risk ratio 0.66, p=0.0021) and improved quality of life. The 2023 ESC HF Focused Update incorporated this as a Class I, Level B recommendation.',
    incorrectOptionExplanations: {
      '0': 'Usual-care passive 6-month follow-up was the control arm in STRONG-HF and suffered an 8.1% absolute higher rate of death or HF readmission at 180 days (NNT ≈ 12).',
      '1': 'Slow sequential single-drug titration over 18 months leaves patients exposed during the highest-risk vulnerable 90-day post-discharge window.',
      '2': 'Stopping beta-blockers or MRAs post-decongestion increases early readmission and mortality.',
      '4': 'Intermittent outpatient IV inotropes increase arrhythmic mortality and are contraindicated except as palliative/bridge therapy in Stage D shock.',
    },
    pathophysiology:
      'The first 60–90 days after acute HF hospitalisation represent a vulnerable phase of persistent neurohormonal activation and subclinical congestion; rapid full neurohormonal blockade paired with biomarker-guided safety surveillance dramatically reduces early relapse.',
    clinicalReasoning:
      'Decongested acute HF patient ready for discharge -> STRONG-HF protocol (Class I B in 2023 ESC HF Update): start half-target doses predischarge, uptitrate rapidly within 2 weeks, review closely at weeks 1–6 with BP/HR/K+/creatinine/NT-proBNP safety checks.',
    clinicalManagementImplications:
      'Book rapid heart failure nurse/physician follow-up at weeks 1, 2, 3, and 6; pause uptitration temporarily only if safety triggers occur (e.g., SBP <95 mmHg, K+ >5.0 mmol/L, eGFR <30, or >10% rise in NT-proBNP prompting diuretic adjustment).',
    examinationPearl:
      'STRONG-HF earned a Class I, Level B recommendation in the 2023 ESC HF Focused Update: intensive predischarge initiation + rapid 2-week uptitration + structured 6-week follow-up (NNT ≈ 12 at 180 days).',
    commonExaminationTrap:
      'Deferring GDMT uptitration to a routine 3–6 month clinic visit after acute HF discharge.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-2024-hfref-ecdp' },
    ],
    trialIds: ['trial-strong-hf'],
    relatedModuleLinks: ['evidence-masterclass'],
  }),

  // GC-0060 | Heart Failure | Specialist | correctIndex 4
  buildGeneralCardiologyQuestion({
    id: 'GC-0060',
    batchId: 'phase-7a-batch-02',
    title: 'Incretin-Based Therapy in Obesity-Related HFpEF (STEP-HFpEF and SUMMIT)',
    category: 'Heart failure',
    subcategory: 'Obesity-related HFpEF pharmacotherapy',
    learningObjective:
      'Interpret STEP-HFpEF (semaglutide) and SUMMIT (tirzepatide) trial evidence in obesity-related HFpEF.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'International / General',
    patientDemographics: '61-year-old woman with obesity-phenotype HFpEF (BMI 37 kg/m², LVEF 60%)',
    medicalHistory: 'HFpEF (NYHA class III, KCCQ-CSS 48, 6-minute walk distance 290 m), BMI 37.2 kg/m², hypertension, no diabetes; takes dapagliflozin 10 mg, bumetanide 1 mg, losartan 50 mg.',
    clinicalExamination:
      'BP 126/74 mmHg, HR 74 bpm, BMI 37.2 kg/m², mild ankle oedema.',
    clinicalVignette:
      'A 61-year-old woman with obesity-related HFpEF (LVEF 60%, BMI 37.2 kg/m², no diabetes) remains severely limited in NYHA class III despite dapagliflozin 10 mg, loop diuretic, and BP control. Based on the STEP-HFpEF (semaglutide) and SUMMIT (tirzepatide) randomised trials in obesity-related HFpEF, which clinical outcome benefit has been proven with incretin-based therapy (GLP-1 or dual GIP/GLP-1 receptor agonism) in this phenotype?',
    investigations: [
      { parameter: 'BMI / LVEF', siValue: '37.2 kg/m² / 60%', flag: 'High' },
      { parameter: '6-minute walk distance / KCCQ-CSS', siValue: '290 m / 48 points', flag: 'Low' },
    ],
    options: [
      'No benefit on symptoms or heart failure events because weight loss does not alter HFpEF haemodynamics',
      'Contraindicated in HFpEF because GLP-1 receptor agonists universally worsen heart failure hospitalisations',
      'Only effective in patients with HbA1c >8.0% and LVEF <40%',
      'Replaces the need for SGLT2 inhibitors and diuretics completely on day 1',
      'Large, clinically meaningful improvements in HF symptoms/physical limitations (KCCQ-CSS), 6-minute walk distance, systemic inflammation (CRP), and — in SUMMIT with tirzepatide — a significant 38% reduction in CV death or worsening HF events',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In STEP-HFpEF (semaglutide 2.4 mg weekly in non-diabetic HFpEF with BMI ≥30), semaglutide produced major improvements in KCCQ-CSS (+7.8 points placebo-adjusted), body weight (-10.7%), 6-minute walk distance (+20.3 m), and hsCRP. Subsequently, the SUMMIT outcomes trial (n=731; HFpEF with LVEF ≥50% and BMI ≥30) demonstrated that dual GIP/GLP-1 receptor agonist tirzepatide significantly reduced the primary composite of cardiovascular death or worsening heart failure events by 38% (9.9% vs 15.3%; HR 0.62, p=0.026) alongside marked KCCQ improvement.',
    incorrectOptionExplanations: {
      '0': 'Visceral/epicardial adipose reduction directly decreases pericardial restraint, systemic inflammation, plasma volume expansion, and LV filling pressure in obesity-HFpEF.',
      '1': 'While caution exists in advanced decompensated HFrEF (FIGHT/LIVE), incretin therapies are decisively BENEFICIAL in obesity-related HFpEF.',
      '2': 'STEP-HFpEF enrolled EXCLUSIVELY non-diabetic HFpEF patients (and SUMMIT enrolled both diabetic and non-diabetic obesity-HFpEF patients with LVEF ≥50%).',
      '3': 'Incretin therapies complement (rather than immediately replace) SGLT2 inhibitors and tailored diuretic therapy.',
    },
    pathophysiology:
      'Obesity-phenotype HFpEF is driven by plasma volume expansion, systemic adipokine inflammation, and epicardial adipose tissue increasing external pericardial constraint; GLP-1 / GIP-GLP-1 agonism reverses these haemodynamic and inflammatory drivers.',
    clinicalReasoning:
      'Recognise obesity-HFpEF phenotype (BMI ≥30, LVEF ≥50%) -> apply complementary evidence from STEP-HFpEF (symptoms/walk/weight) and SUMMIT (hard outcome reduction HR 0.62 for CV death / worsening HF).',
    clinicalManagementImplications:
      'Continue SGLT2 inhibitor and adjust loop diuretics carefully as congestion improves; initiate semaglutide or tirzepatide with structured nutrition/resistance training where approved and accessible.',
    examinationPearl:
      'STEP-HFpEF (semaglutide) proved major symptom/6MWD gains in obesity-HFpEF; SUMMIT (tirzepatide) proved a 38% reduction in CV death or worsening HF events (HR 0.62).',
    commonExaminationTrap:
      'Confusing neutral/cautionary HFrEF GLP-1 data (FIGHT/LIVE) with the robustly positive obesity-HFpEF trials (STEP-HFpEF, SUMMIT).',
    guidelineIds: [
      { id: 'acc-2023-hfpef-ecdp' },
      { id: 'esc-2023-hf-update' },
    ],
    trialIds: ['trial-step-hfpef', 'trial-summit'],
    relatedModuleLinks: ['evidence-masterclass'],
  }),

  // GC-0061 | Heart Failure | Advanced | correctIndex 0
  buildGeneralCardiologyQuestion({
    id: 'GC-0061',
    batchId: 'phase-7a-batch-02',
    title: 'Overcoming Loop Diuretic Resistance Using Spot Urine Sodium in Acute HF',
    category: 'Heart failure',
    subcategory: 'Acute decompensated HF decongestion and diuretic resistance',
    learningObjective:
      'Use early 2-hour spot urine sodium (<50–70 mmol/L) to identify loop diuretic resistance and escalate via dose doubling and sequential nephron blockade.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    patientDemographics: '72-year-old man admitted with volume-overloaded acute decompensated HFrEF',
    medicalHistory: 'Chronic HFrEF (LVEF 28%), CKD stage 3b (eGFR 38 mL/min/1.73m²), baseline oral furosemide 80 mg twice daily; admitted with 9 kg weight gain, orthopnoea, and sacral oedema.',
    clinicalExamination:
      'Warm and wet: BP 124/74 mmHg, HR 78 bpm, JVP +10 cm, bibasal crackles, pitting oedema to knees.',
    clinicalVignette:
      'A 72-year-old man on chronic oral furosemide 80 mg twice daily is admitted "warm and wet" with severe fluid overload. He receives an intravenous furosemide 160 mg bolus. Two hours later, his spot urine sodium is 34 mmol/L and hourly urine output has averaged only 55 mL/h. His serum creatinine is stable at 158 µmol/L (eGFR 38 mL/min/1.73m²), serum potassium 4.1 mmol/L, and blood pressure 124/74 mmHg. Under 2021 ESC HF Guidelines, what is the most appropriate next step?',
    investigations: [
      { parameter: '2-hour post-diuretic spot urine Na+', siValue: '34 mmol/L', referenceRange: 'Target >50–70 mmol/L', flag: 'Low' },
      { parameter: 'Urine output (first 2 hours)', siValue: '55 mL/h', referenceRange: 'Target >100–150 mL/h', flag: 'Low' },
      { parameter: 'Serum creatinine / K+', siValue: '158 µmol/L (1.79 mg/dL) / 4.1 mmol/L', flag: 'High' },
    ],
    options: [
      'Promptly escalate loop diuretic dose (doubling IV bolus up to ceiling) and/or add sequential nephron blockade (thiazide/metolazone or IV acetazolamide) with close electrolyte monitoring',
      'Reduce or halt IV furosemide because baseline eGFR is 38 mL/min/1.73m²',
      'Start an intravenous dobutamine infusion despite warm peripheries and BP 124/74 mmHg',
      'Administer 1 L of 0.9% sodium chloride to improve renal perfusion',
      'Discharge home on oral furosemide 40 mg daily and re-evaluate in 2 weeks',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Under the 2021 ESC HF acute decongestive algorithm, an adequate response to IV loop diuretic is defined as spot urine Na+ >50–70 mmol/L at 2 hours AND/OR urine output >100–150 mL/h over the first 6 hours. A 2-hour spot urine Na+ of 34 mmol/L with 55 mL/h output proves acute loop diuretic resistance (driven by distal tubular hypertrophy and CKD-impaired proximal tubular secretion). Promptly double the IV loop dose (up to maximum ceiling) and add sequential nephron blockade (metolazone/hydrochlorothiazide at the distal tubule, or IV acetazolamide at the proximal tubule per ADVOR) while monitoring K+/Na+/Mg2+.',
    incorrectOptionExplanations: {
      '1': 'Congestive renal venous hypertension drives worsening renal function; under-diuresis leaves the patient congested and worsens outcomes.',
      '2': 'Inotropes (dobutamine) are harmful in "warm and wet" patients without hypoperfusion/shock (Class III).',
      '3': 'Administering saline to a severely fluid-overloaded patient with JVP +10 cm precipitates flash pulmonary oedema.',
      '4': 'Residual congestion at discharge is the single strongest predictor of early HF readmission and death.',
    },
    pathophysiology:
      'Chronic loop diuretic exposure induces compensatory distal convoluted tubule hypertrophy and avid sodium reabsorption downstream of the loop of Henle; blocking a second nephron segment (proximal with acetazolamide or distal with thiazide) restores potent natriuresis.',
    clinicalReasoning:
      'Check early objective response (2 h urine Na+ <50–70 mmol/L + output <100 mL/h = inadequate) -> warm/wet (BP 124/74, no shock -> no inotropes) -> intensify IV loop + add sequential nephron blockade.',
    clinicalManagementImplications:
      'Re-check spot urine Na+ and hourly output after escalation, replace potassium/magnesium aggressively when using thiazide/metolazone, and continue baseline SGLT2i/GDMT unless hypoperfusion develops.',
    examinationPearl:
      '2021 ESC acute HF diuretic response cut-offs: 2-hour spot urine Na+ >50–70 mmol/L OR 6-hour urine output >100–150 mL/h. Below this -> escalate early!',
    commonExaminationTrap:
      'Stopping or cutting diuretics in a congested patient because of mild CKD or modest creatinine bump ("pseudo-WRF" during active decongestion).',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf' },
    ],
    relatedModuleLinks: ['evidence-masterclass'],
  }),

  // GC-0062 | Cardiomyopathies | Specialist | correctIndex 1
  buildGeneralCardiologyQuestion({
    id: 'GC-0062',
    batchId: 'phase-7a-batch-02',
    title: 'Early Primary Prevention ICD in Lamin A/C (LMNA) Cardiomyopathy with LVEF >35%',
    category: 'Cardiomyopathies',
    subcategory: 'Genotype-guided SCD risk in DCM / NDLVC (LMNA, FLNC, DSP)',
    learningObjective:
      'Recognise high-risk arrhythmogenic genotypes (LMNA) that warrant primary prevention ICD implantation BEFORE LVEF drops to ≤35% under 2023 ESC Cardiomyopathies Guidelines.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    patientDemographics: '41-year-old man with familial Lamin A/C (LMNA) cardiomyopathy',
    medicalHistory: 'Pathogenic nonsense LMNA variant identified via cascade family screening after his brother died suddenly at age 43; takes ramipril 5 mg and bisoprolol 5 mg.',
    clinicalExamination:
      'BP 118/72 mmHg, HR 58 bpm, normal structural examination, mild calf tightness.',
    clinicalVignette:
      'A 41-year-old man with a confirmed pathogenic non-missense LMNA (Lamin A/C) variant attends cardiomyopathy clinic. His LVEF on cardiac MRI is 44% (above the standard 35% threshold) with mid-wall septal LGE. His 12-lead ECG reveals first-degree AV block (PR 248 ms) and intermittent Mobitz type I block, and 48-hour Holter monitoring records two 8-beat runs of non-sustained ventricular tachycardia at 170 bpm. His calculated 5-year malignant ventricular arrhythmia risk (LMNA-risk VTA calculator) is 24%. Under 2023 ESC Cardiomyopathies Guidelines, what is the most appropriate device decision?',
    investigations: [
      { parameter: 'Genetic variant', siValue: 'Pathogenic non-missense LMNA variant', flag: 'Critical' },
      { parameter: 'CMR LVEF / LGE', siValue: '44% / mid-wall basal septal LGE', flag: 'High' },
      { parameter: 'ECG & Holter', siValue: 'PR 248 ms (AV block) + 8-beat NSVT (170 bpm)', flag: 'Critical' },
      { parameter: '5-year LMNA-risk VTA score', siValue: '24% (threshold ≥10%)', flag: 'Critical' },
    ],
    options: [
      'Defer ICD implantation until LVEF falls to ≤35% despite GDMT',
      'Recommend primary prevention ICD implantation now (Class IIa, Level B) — and consider transvenous/biventricular pacing capability given progressive AV conduction disease — because LMNA carries high malignant VA risk even with LVEF >35%',
      'Implant a leadless RV pacemaker alone without defibrillator capability',
      'Prescribe flecainide 100 mg twice daily to suppress NSVT',
      'Reassure and repeat Holter monitoring in 3 years',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Standard LVEF ≤35% primary prevention ICD thresholds FAIL in high-risk arrhythmogenic DCM/NDLVC genotypes (LMNA, FLNC, DSP, RBM20, PLN, TMEM43). Specifically for LMNA, the 2023 ESC Cardiomyopathies and 2022 ESC VA/SCD Guidelines recommend primary prevention ICD (Class IIa, Level B) when the estimated 5-year risk of life-threatening VA is ≥10% (here 24%) TOGETHER WITH manifest cardiac phenotype (NSVT, LVEF <50%, or AV conduction delay — all three are present here!). Because LMNA also causes rapid progression to complete heart block, a transvenous ICD (or CRT-D if high RV pacing burden expected) is chosen over an S-ICD.',
    incorrectOptionExplanations: {
      '0': 'Waiting for LVEF ≤35% in LMNA cardiomyopathy leads to preventable sudden cardiac death — malignant VT/VF frequently occurs when LVEF is 40–50%.',
      '2': 'A pacemaker alone provides zero defibrillation protection against fatal VT/VF.',
      '3': 'Class IC antiarrhythmics (flecainide) are contraindicated (Class III) in structural cardiomyopathy/fibrosis (proarrhythmic mortality risk).',
      '4': 'Reassurance with 3-year delay ignores a 24% 5-year malignant arrhythmia risk.',
    },
    pathophysiology:
      'LMNA encodes nuclear envelope proteins lamin A/C; loss-of-function mutations induce nuclear fragility, early basal septal fibrosis destroying the AV conduction system, and re-entrant ventricular arrhythmias well before severe LV dilation occurs.',
    clinicalReasoning:
      'Recognise high-risk genotype (LMNA non-missense + male + AV block + NSVT + LVEF 44%) -> 5-year risk ≥10% + manifest phenotype -> Class IIa B primary ICD BEFORE LVEF hits 35% (and prefer transvenous/CRT-D over S-ICD due to AV block).',
    clinicalManagementImplications:
      'Proceed with transvenous ICD (considering CRT-D if ventricular pacing anticipated), avoid high-intensity competitive sports (which accelerate LMNA progression), and perform cascade genetic screening.',
    examinationPearl:
      'LMNA cardiomyopathy red-flag triad: Early AV block + NSVT/AF + mild LV dysfunction (LVEF 40–50%) -> use LMNA-risk VTA calculator (≥10% 5-yr risk + manifest disease = Class IIa ICD, do NOT wait for LVEF ≤35%).',
    commonExaminationTrap:
      'Applying the generic LVEF ≤35% cut-off to LMNA, FLNC, or DSP cardiomyopathy, or implanting an S-ICD in a patient with progressive LMNA AV block.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  // GC-0063 | Cardiomyopathies | Advanced | correctIndex 2
  buildGeneralCardiologyQuestion({
    id: 'GC-0063',
    batchId: 'phase-7a-batch-02',
    title: 'Exercise Prescription and Competitive Sport Restriction in ARVC',
    category: 'Cardiomyopathies',
    subcategory: 'Arrhythmogenic right ventricular cardiomyopathy and sports cardiology',
    learningObjective:
      'Apply 2023 ESC Cardiomyopathies and 2020 ESC Sports Cardiology Class III prohibitions against high-intensity/competitive endurance exercise in PKP2-positive ARVC.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    patientDemographics: '26-year-old male marathon runner with definite PKP2-positive ARVC',
    medicalHistory: 'Presented with symptomatic sustained monomorphic VT (LBBB superior-axis morphology); CMR confirms RV dilation, dyskinesia, and RVEF 36%; genetic test shows pathogenic PKP2 desmosomal variant. Secondary prevention ICD implanted.',
    clinicalExamination:
      'Athletic build, BP 116/68 mmHg, HR 54 bpm, normal auscultation.',
    clinicalVignette:
      'A 26-year-old marathon runner receives a secondary prevention ICD after sustained monomorphic VT (LBBB, superior axis) and a definite diagnosis of PKP2-positive arrhythmogenic right ventricular cardiomyopathy (RVEF 36%, epsilon waves and T-wave inversions V1–V4). He feels well on metoprolol and asks whether his ICD now makes it safe for him to resume competitive marathon training and triathlons. What is the correct guideline advice?',
    investigations: [
      { parameter: '12-lead ECG', siValue: 'T-wave inversions V1–V4, terminal activation duration 62 ms', flag: 'High' },
      { parameter: 'CMR RVEF / wall motion', siValue: 'RVEF 36%, regional RV free wall dyskinesia', flag: 'Critical' },
      { parameter: 'Genetics', siValue: 'Pathogenic PKP2 (plakophilin-2) variant', flag: 'Critical' },
    ],
    options: [
      'Resume full marathon and triathlon training freely because the ICD completely prevents disease progression',
      'Resume competitive endurance sports once an electrophysiology ablation is completed',
      'Advise strictly AGAINST high-intensity and competitive endurance exercise (Class III), permitting only low-to-moderate recreational physical activity, because endurance exercise directly accelerates RV fibrofatty disease progression and arrhythmic storm even with an ICD',
      'Stop all physical activity completely including walking',
      'Replace beta-blocker with digoxin so he can achieve higher training heart rates',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Unlike several other cardiomyopathies where modern guidance has become more nuanced, ARVC exhibits a unique, dose-dependent mechanistic vulnerability to endurance exercise: intense volume/wall-stress loading on the thin-walled RV shears defective desmosomal cell-cell junctions (PKP2), accelerating fibrofatty replacement, RV failure, ventricular arrhythmias, and appropriate/inappropriate ICD shocks. Both 2023 ESC Cardiomyopathies and 2020 ESC Sports Cardiology Guidelines assign Class III (NOT recommended) to high-intensity/competitive exercise in definite ARVC — an ICD NEVER makes competitive sport safe in ARVC.',
    incorrectOptionExplanations: {
      '0': 'An ICD terminates arrhythmias after they occur; it does NOT stop exercise-accelerated structural RV deterioration or prevent electrical storm.',
      '1': 'Ablation reduces VT recurrences but does not alter desmosomal mechanical fragility during endurance loading.',
      '3': 'Low-to-moderate intensity recreational physical activity (e.g. brisk walking, gentle leisure exercise) is safe and encouraged for general health.',
      '4': 'Beta-blockers are protective in ARVC; digoxin has no role.',
    },
    pathophysiology:
      'During vigorous endurance exercise, RV wall stress rises disproportionately relative to the LV (~125% vs ~20%); defective desmosomal plakophilin-2 junctions detach under repetitive shear stress, triggering myocyte apoptosis, inflammation, and fibrofatty scarring.',
    clinicalReasoning:
      'Definite PKP2 ARVC + marathon athlete -> strict Class III restriction from high-intensity/competitive endurance sport (even WITH an ICD and even in genotype-positive phenotype-negative carriers!).',
    clinicalManagementImplications:
      'Counsel firmly on switching from marathons/triathlons to low-to-moderate recreational exercise, maintain beta-blockade, monitor RV function serially, and screen first-degree relatives.',
    examinationPearl:
      'ARVC is the flagship cardiomyopathy where endurance exercise directly drives structural disease progression — competitive/high-intensity sport is Class III (prohibited) regardless of ICD implantation.',
    commonExaminationTrap:
      'Assuming an ICD clears an ARVC athlete to return to competitive marathon or triathlon sports.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'esc-2020-sports-cardiology', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),
];
