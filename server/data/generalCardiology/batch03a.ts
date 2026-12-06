/**
 * Phase 7A General Cardiology Question Bank — Batch 3A (GC-0101 to GC-0113)
 * Categories: ACS (4), CCS (3), Heart Failure (3), Cardiomyopathies (2), Arrhythmias (1).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_03A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0101',
    batchId: 'phase-7a-batch-03',
    title: 'Hypotension with clear lung fields during acute inferior ST-elevation myocardial infarction',
    category: 'Acute coronary syndromes',
    subcategory: 'Right ventricular myocardial infarction',
    learningObjective: 'Diagnose acute right ventricular myocardial infarction using right-sided precordial leads and avoid preload-depleting nitrates.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old man presenting to the emergency department with 90 minutes of crushing chest pain.',
    medicalHistory: 'Hypertension and 30 pack-year smoking history; no prior heart failure or myocardial infarction.',
    clinicalExamination: 'BP 84/52 mmHg, HR 62 bpm regular, SpO2 97% on room air, markedly elevated jugular venous pressure rising further on inspiration (Kussmaul sign), completely clear lung fields bilaterally.',
    clinicalVignette:
      'A 62-year-old man presents 90 minutes after onset of severe central chest pain and diaphoresis. Blood pressure is 84/52 mmHg, heart rate is 62 bpm, jugular venous pressure is markedly distended with Kussmaul sign, and lung auscultation is completely clear bilaterally. Standard 12-lead ECG reveals 3 mm ST-segment elevation in leads II, III, and aVF (III > II) with reciprocal ST depression in I and aVL; additional right-sided precordial recording demonstrates 2 mm ST-segment elevation in lead V4R. While preparing for immediate primary PCI, what is the most appropriate immediate haemodynamic measure?',
    investigations: [
      { label: '12-lead + right-sided ECG', value: '3 mm ST elevation II/III/aVF (III > II) + 2 mm ST elevation in V4R', abnormal: true },
      { label: 'Haemodynamics & exam', value: 'BP 84/52 mmHg, HR 62 bpm, elevated JVP with Kussmaul sign, clear lungs', abnormal: true },
    ],
    options: [
      'Administer cautious intravenous isotonic saline boluses to maintain right ventricular preload, strictly avoid nitrates and diuretics, and expedite proximal RCA primary PCI',
      'Start an intravenous glyceryl trinitrate infusion and intravenous furosemide 40 mg to reduce elevated jugular venous pressure',
      'Administer intravenous metoprolol 5 mg to lower myocardial oxygen demand before angiography',
      'Delay catheterisation for 24 hours until blood pressure normalises spontaneously',
      'Administer intravenous morphine 10 mg and sublingual nitroglycerin for analgesia',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The classic triad of hypotension, elevated JVP (with Kussmaul sign), and clear lung fields in inferior STEMI with ≥1 mm ST elevation in V4R is diagnostic of acute right ventricular myocardial infarction (typically proximal right coronary artery occlusion proximal to the RV marginal branches). The acutely ischaemic, non-compliant right ventricle is strictly preload-dependent: immediate management consists of cautious IV isotonic saline boluses (typically 250–500 mL aliquots while monitoring response), strict avoidance of venodilators/preload-reducers (nitrates, morphine, diuretics), preservation of AV synchrony, and rapid primary PCI reperfusion.',
    incorrectOptionExplanations: {
      '1': 'Nitrates and loop diuretics sharply reduce systemic venous return (RV preload), precipitating catastrophic cardiovascular collapse in RV infarction.',
      '2': 'Intravenous beta-blockers are contraindicated in acute hypotension/low-output RV infarction and risk precipitating severe bradycardia or complete AV block.',
      '3': 'Urgent primary PCI of the proximal RCA is the definitive therapy that restores RV perfusion and reverses shock.',
      '4': 'Sublingual nitroglycerin and high-dose morphine cause potent venodilation and profound hypotension in preload-dependent RV MI.',
    },
    pathophysiology:
      'Proximal RCA occlusion impairs RV free wall contractility and compliance, dropping transpulmonary forward flow into the left atrium and underfilling the left ventricle despite elevated right-sided venous pressure.',
    clinicalReasoning:
      'Always obtain right-sided lead V4R in every inferior STEMI (ST elevation in III > II strongly predicts proximal RCA occlusion). Remember that excessive fluid (>1–2 L) can eventually overdistend the RV and shift the interventricular septum leftward (ventricular interdependence), so titrate cautious boluses and add inotropes (dobutamine/noradrenaline) if hypotension persists alongside urgent PCI.',
    clinicalManagementImplications:
      'Give aspirin, anticoagulation, cautious IV crystalloid boluses, hold nitrates/diuretics/beta-blockers, prepare temporary pacing backup if high-grade AV block develops, and proceed immediately to primary PCI.',
    examinationPearl:
      'Inferior STEMI + hypotension + raised JVP + clear lungs + ST elevation in V4R = Right Ventricular MI -> cautious IV fluids, ZERO nitrates/diuretics, and urgent primary PCI.',
    commonExaminationTrap:
      'Treating raised JVP in RV myocardial infarction as left heart pulmonary congestion with furosemide and nitroglycerin.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0102',
    batchId: 'phase-7a-batch-03',
    title: 'Non-atherosclerotic acute myocardial infarction in a premenopausal woman',
    category: 'Acute coronary syndromes',
    subcategory: 'Spontaneous coronary artery dissection (SCAD)',
    learningObjective: 'Manage haemodynamically stable spontaneous coronary artery dissection conservatively and screen for associated fibromuscular dysplasia.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '44-year-old woman presenting with acute non-ST-elevation myocardial infarction.',
    medicalHistory: 'No diabetes, dyslipidaemia, hypertension, or smoking history. Experienced intense emotional stress 6 hours before symptom onset. History of migraines.',
    clinicalExamination: 'Pain now resolved (0/10), BP 118/72 mmHg, HR 72 bpm regular, normal cardiac and respiratory examination.',
    clinicalVignette:
      'A 44-year-old woman with no traditional atherosclerotic risk factors presents with acute chest pain and a rising hs-cTnI (peak 2,840 ng/L) with deep anterior T-wave inversions. Chest pain resolves completely prior to urgent coronary angiography. Angiography reveals smooth, otherwise completely normal coronary arteries except for a long, diffuse 65% narrowing of the distal-to-apical left anterior descending artery with preserved TIMI 3 flow and abrupt calibre normalisation distally (Type 2 spontaneous coronary artery dissection). Left main and proximal vessels are uninvolved, LVEF is 56%, and she is haemodynamically and electrically stable. What is the most appropriate management strategy?',
    investigations: [
      { label: 'Coronary angiography', value: 'Type 2 SCAD in distal LAD (long smooth narrowing, TIMI 3 flow); other vessels normal', abnormal: true },
      { label: 'Biomarkers & echo', value: 'Peak hs-cTnI 2,840 ng/L; LVEF 56% with mild apical hypokinesia', abnormal: true },
    ],
    options: [
      'Immediate multivessel drug-eluting stenting across the entire distal LAD to seal the intramural haematoma',
      'Conservative medical management with inpatient monitoring, beta-blocker therapy, blood pressure control, and head-to-pelvis vascular imaging to screen for fibromuscular dysplasia',
      'Urgent intravenous thrombolysis with tenecteplase to lyse the intramural thrombus',
      'Emergent single-vessel CABG with left internal mammary artery grafting to the distal LAD',
      'High-intensity dual antiplatelet therapy plus lifelong full-dose anticoagulation with rivaroxaban 20 mg daily',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In haemodynamically stable SCAD without ongoing ischaemia, left main involvement, or TIMI 0–1 occlusion, CONSERVATIVE management is strongly preferred over PCI because >80–90% of SCAD vessels heal spontaneously within weeks to months, whereas PCI in SCAD carries high technical failure rates (~30–50%) due to wiring the false lumen and iatrogenic propagation of the intramural haematoma proximally/distally. Beta-blockers and strict blood pressure control reduce recurrent SCAD risk, and brain-to-pelvis CTA/MRA screening is recommended because extra-coronary fibromuscular dysplasia (FMD) coexists in >50% of SCAD patients.',
    incorrectOptionExplanations: {
      '0': 'Routine stenting of a stable distal LAD SCAD with TIMI 3 flow risks extending the intramural haematoma into the proximal LAD/left main and late stent malapposition once the haematoma resorbs.',
      '2': 'Thrombolysis is strictly contraindicated in SCAD because it promotes intramural bleeding, dissection propagation, and fatal coronary rupture/tamponade.',
      '3': 'CABG is reserved for left main or proximal multivessel SCAD with refractory ischaemia/shock when PCI fails, and bypass grafts frequently occlude later once the native SCAD vessel heals.',
      '4': 'Full-dose systemic anticoagulation is discontinued once SCAD is diagnosed (unless another indication exists) because anticoagulation risks expanding the intramural haematoma.',
    },
    pathophysiology:
      'SCAD results from spontaneous intimal tear or vasa vasorum haemorrhage creating a false lumen intramural haematoma that compresses the true coronary lumen independently of atherosclerosis.',
    clinicalReasoning:
      'Reserve PCI in SCAD strictly for ongoing severe ischaemia, haemodynamic instability/ventricular arrhythmia, left main dissection, or proximal vessel TIMI 0–1 occlusion. Remember inpatient monitoring for 3–5 days is warranted due to early dissection progression risk, followed by cardiac rehabilitation and FMD screening.',
    clinicalManagementImplications:
      'Stop parenteral anticoagulation once SCAD is confirmed, initiate oral beta-blocker and aspirin (avoiding prolonged potent DAPT if unstented unless clinically indicated), monitor inpatient 3–5 days, arrange CTA/MRA FMD screening, and counsel against heavy isometric exercise and future unmonitored pregnancy.',
    examinationPearl:
      'Stable SCAD with TIMI 3 flow -> CONSERVATIVE therapy (heals spontaneously; PCI propagates haematoma), beta-blocker + BP control (reduces recurrence), stop anticoagulation/avoid thrombolysis, and screen for FMD.',
    commonExaminationTrap:
      'Stenting a stable distal SCAD with normal TIMI 3 flow or continuing heparin/thrombolysis after angiographic confirmation of SCAD.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' },
    ],
    relatedModuleLinks: ['angiography', 'ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0103',
    batchId: 'phase-7a-batch-03',
    title: 'Sudden cardiogenic shock and loud harsh systolic murmur four days after anterior STEMI',
    category: 'Acute coronary syndromes',
    subcategory: 'Post-infarction mechanical complications — ventricular septal rupture',
    learningObjective: 'Distinguish acute post-MI ventricular septal rupture from papillary muscle rupture via echocardiography and oximetry, and apply Heart Team haemodynamic stabilisation and surgical repair principles.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '71-year-old man admitted 4 days ago after late-presenting anterior STEMI.',
    medicalHistory: 'Presented 18 hours after anterior chest pain onset; underwent late LAD stenting. On day 4 in CCU, abruptly develops severe dyspnoea, diaphoresis, and hypotension.',
    clinicalExamination: 'BP 78/48 mmHg, HR 122 bpm, cold extremities, new harsh Grade 4/6 holosystolic murmur loudest at the LEFT LOWER STERNAL BORDER with a palpable parasternal thrill, bilateral crackles.',
    clinicalVignette:
      'A 71-year-old man develops sudden cardiogenic shock 4 days after a late-presenting anterior STEMI. Examination reveals a new loud Grade 4/6 harsh holosystolic murmur with a palpable thrill at the left lower sternal border. Emergency right heart catheterisation performed during bedside stabilisation records mixed venous saturations of: right atrium 58%, right ventricle 84%, and pulmonary artery 85%, with a pulmonary artery wedge pressure of 26 mmHg and prominent large V waves. Bedside colour Doppler echocardiography confirms an 18 mm defect in the apical muscular interventricular septum with turbulent left-to-right shunting. Which diagnosis and stabilisation principle is most accurate?',
    investigations: [
      { label: 'Oximetry run', value: 'RA SpO2 58% -> RV SpO2 84% -> PA SpO2 85% (+26% O2 step-up at RV level)', abnormal: true },
      { label: 'Bedside echocardiography', value: '18 mm apical interventricular septal defect with left-to-right shunt; intact mitral leaflets', abnormal: true },
    ],
    options: [
      'Acute posteromedial papillary muscle rupture; urgent isolated mitral valve replacement without septal intervention',
      'Acute free wall myocardial rupture with haemorrhagic tamponade; immediate diagnostic pericardiocentesis as definitive cure',
      'Post-infarction ventricular septal rupture (VSR); immediately reduce LV afterload / initiate temporary mechanical circulatory support (e.g. IABP or VA-ECMO) to decrease left-to-right shunting and convene urgent Heart Team surgical repair (or delayed surgical/transcatheter repair if stabilised)',
      'Acute severe aortic regurgitation from proximal dissection; start high-dose intravenous beta-blocker',
      'Dynamic LVOT obstruction secondary to apical hyperkinesia; administer intravenous phenylephrine to raise systemic vascular resistance',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A new harsh holosystolic murmur with a parasternal thrill at the left lower sternal border, a >20% oxygen saturation step-up from right atrium (58%) to right ventricle (84%), and a visible septal defect on echo establish post-infarction ventricular septal rupture (VSR). Immediate stabilisation aims to LOWER systemic vascular resistance (reducing the left-to-right shunt fraction Qp/Qs and augmenting forward systemic output) via cautious vasodilators (if BP permits) and temporary mechanical circulatory support (IABP reduces afterload; VA-ECMO/Impella stabilises refractory shock, noting Impella suction risk across VSR), paired with urgent Heart Team surgical repair (with brief MCS-supported delay sometimes utilised in stabilised patients to allow friable necrotic septal tissue to fibrose, whereas refractory shock demands emergent surgery).',
    incorrectOptionExplanations: {
      '0': 'Papillary muscle rupture (most often posteromedial in inferior MI) causes a soft/absent apical murmur, severe eccentric MR, giant V waves, and NO oxygen step-up between RA and RV.',
      '1': 'Free wall rupture produces rapid pulseless electrical activity and pericardial tamponade without an RV oximetry step-up or holosystolic murmur with thrill.',
      '3': 'Acute aortic regurgitation causes an early diastolic murmur and wide pulse pressure without an RV oxygen step-up.',
      '4': 'Raising systemic vascular resistance with pure vasoconstrictors (phenylephrine) dramatically WORSENS left-to-right shunting across a VSR and collapses forward cardiac output.',
    },
    pathophysiology:
      'Transmural septal necrosis (typically days 3–7 in late-reperfused anterior or inferior MI) ruptures the septum, shunting oxygenated LV blood directly into the RV (causing >7–10% RA->RV oxygen step-up, pulmonary hyperperfusion, secondary LA giant V waves, and biventricular cardiogenic shock).',
    clinicalReasoning:
      'Note the classic examination distractor: giant V waves on the PAWP tracing occur in BOTH acute severe mitral regurgitation AND acute VSR (due to massively increased pulmonary venous return into a non-compliant left atrium)! Only the RA->RV oxygen saturation step-up and echocardiography definitively separate VSR from papillary muscle rupture.',
    clinicalManagementImplications:
      'Avoid pure alpha-agonists that spike SVR; initiate afterload reduction (IABP ± VA-ECMO in refractory shock) and involve cardiac surgery immediately for definitive VSR patch closure (or transcatheter occluder in prohibitive-risk selected anatomy).',
    examinationPearl:
      'Post-MI VSR vs Papillary Muscle Rupture: BOTH can show giant V waves on PAWP! VSR has a loud parasternal holosystolic murmur + palpable thrill + RA->RV oxygen step-up (>7%); pure vasoconstrictors worsen VSR shunting.',
    commonExaminationTrap:
      'Assuming giant V waves on PAWP automatically mean papillary muscle rupture while ignoring the massive RA-to-RV oxygen step-up.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics', 'cases'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0104',
    batchId: 'phase-7a-batch-03',
    title: 'Pleuritic chest pain, fever, and pericardial rub three weeks after transmural myocardial infarction',
    category: 'Acute coronary syndromes',
    subcategory: 'Post-cardiac injury syndrome (Dressler syndrome)',
    learningObjective: 'Select guideline-directed anti-inflammatory therapy for late post-MI pericarditis (Dressler syndrome) while avoiding agents that impair infarct scar healing.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '59-year-old man presenting 24 days after an anterior STEMI.',
    medicalHistory: 'Large anterior STEMI 3.5 weeks ago treated with primary PCI (LVEF 44%). Taking aspirin 75 mg, ticagrelor 90 mg BID, atorvastatin, ramipril, and bisoprolol.',
    clinicalExamination: 'Temperature 38.0°C, BP 126/74 mmHg, HR 92 bpm regular, scratchy triphasic pericardial friction rub audible at the left sternal edge; chest pain sharply worsens when supine and improves leaning forward.',
    clinicalVignette:
      'A 59-year-old man presents 24 days after a large anterior STEMI with pleuritic central chest pain relieved by leaning forward, low-grade fever (38.0°C), and a triphasic pericardial friction rub. ECG shows diffuse concave ST-segment elevation with PR-segment depression and persistent anterior Q waves; serial high-sensitivity troponin is stable without acute rise; CRP is 114 mg/L. Transthoracic echocardiography reveals a small-to-moderate circumferential pericardial effusion (11 mm) with no tamponade physiology and stable LVEF 44%. What is the most appropriate anti-inflammatory pharmacotherapy?',
    investigations: [
      { label: 'ECG & biomarkers', value: 'Diffuse concave ST elevation + PR depression; CRP 114 mg/L; hs-cTnI flat/non-rising', abnormal: true },
      { label: 'Transthoracic echo', value: '11 mm pericardial effusion without chamber collapse; unchanged LVEF 44%', abnormal: true },
    ],
    options: [
      'Initiate oral ibuprofen 600 mg three times daily plus indomethacin for 4 weeks',
      'Start high-dose oral prednisolone 60 mg daily as first-line monotherapy',
      'Perform urgent diagnostic coronary angiography and add intravenous unfractionated heparin',
      'High-dose oral aspirin (e.g., 500–1,000 mg every 6–8 hours with PPI gastroprotection, tapered over weeks) combined with weight-adjusted oral colchicine (0.5 mg OD/BID for 3 months)',
      'Discontinue ticagrelor immediately and treat conservatively with paracetamol alone',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Late post-MI pericarditis (Dressler syndrome / post-cardiac injury syndrome) occurring 2–6 weeks after transmural infarction is immune-mediated. Under the 2025 ESC Myocarditis and Pericardial Diseases Guidelines (Class I, Level B), HIGH-DOSE ASPIRIN combined with COLCHICINE (plus PPI gastroprotection) is the specific first-line anti-inflammatory regimen in post-MI pericarditis — because non-aspirin NSAIDs (ibuprofen, indomethacin) and corticosteroids impair myocardial infarct scar healing, increase scar thinning/aneurysm/rupture risk, and increase cardiovascular events.',
    incorrectOptionExplanations: {
      '0': 'Non-aspirin NSAIDs (ibuprofen, indomethacin) are avoided/contraindicated in post-MI pericarditis because they interfere with myocardial scar healing, antagonise aspirin antiplatelet binding (ibuprofen), and increase re-infarction/rupture risk.',
      '1': 'Corticosteroids impair myocardial scar maturation, increase post-MI myocardial thinning/rupture risk, and dramatically increase pericarditis recurrence rates; they are reserved strictly as last-resort low-dose therapy if aspirin/colchicine fail or are contraindicated.',
      '2': 'Systemic heparin in acute pericarditis with a pericardial effusion risks precipitating catastrophic haemorrhagic cardiac tamponade; stable troponin and classic rub/PR depression exclude acute stent thrombosis.',
      '4': 'Abruptly stopping ticagrelor 3 weeks after anterior DES implantation carries a high risk of fatal acute stent thrombosis, and paracetamol does not suppress pericardial inflammation.',
    },
    pathophysiology:
      'Release of necrotic myocardial neoantigens triggers delayed humoral and cellular autoimmune serositis affecting the pericardium and pleura weeks after acute myocardial injury.',
    clinicalReasoning:
      'Contrast idiopathic acute pericarditis (where ibuprofen OR aspirin + colchicine are both first-line) with POST-MI pericarditis (where ONLY high-dose aspirin + colchicine is first-line, while non-aspirin NSAIDs and corticosteroids are specifically avoided to protect infarct scar integrity).',
    clinicalManagementImplications:
      'Prescribe high-dose aspirin + colchicine (0.5 mg once daily if <70 kg, twice daily if ≥70 kg) + PPI while continuing P2Y12 inhibitor for the fresh stent, monitor CRP to guide tapering, and repeat echo to confirm effusion resolution.',
    examinationPearl:
      'Post-MI pericarditis (Dressler syndrome): first-line is HIGH-DOSE ASPIRIN + COLCHICINE (+ PPI). Avoid non-aspirin NSAIDs (ibuprofen/indomethacin) and corticosteroids because they impair infarct scar healing.',
    commonExaminationTrap:
      'Prescribing ibuprofen (standard for idiopathic pericarditis) or starting therapeutic heparin in a patient 3 weeks post-STEMI with pericardial effusion.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0105',
    batchId: 'phase-7a-batch-03',
    title: 'Refractory exertional angina in a patient with low resting blood pressure and bradycardia',
    category: 'Chronic coronary syndromes',
    subcategory: 'Individualised anti-anginal pharmacotherapy',
    learningObjective: 'Select haemodynamically neutral second-line anti-anginal pharmacotherapy (ranolazine or trimetazidine) when bradycardia and low blood pressure preclude beta-blockers, CCBs, and nitrates.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '68-year-old man with chronic stable CCS Class III angina.',
    medicalHistory: 'Diffuse non-graftable distal coronary artery disease (prior CABG 10 years ago, patent LIMA to LAD, diffuse distal circumflex disease not amenable to PCI). Taking bisoprolol 5 mg, aspirin, atorvastatin, and ramipril.',
    clinicalExamination: 'BP 102/62 mmHg, HR 52 bpm regular, QTc 425 ms, eGFR 74 mL/min/1.73 m², normal LVEF 58%.',
    clinicalVignette:
      'A 68-year-old man with diffuse distal coronary artery disease unsuitable for further revascularisation experiences limiting CCS Class III exertional angina despite bisoprolol 5 mg daily and sublingual nitroglycerin. On examination his resting blood pressure is 102/62 mmHg and resting heart rate is 52 bpm (sinus rhythm, QTc 425 ms, LVEF 58%). Attempting to add amlodipine or isosorbide mononitrate previously caused symptomatic orthostatic dizziness. Under the 2024 ESC Chronic Coronary Syndromes diamond-approach anti-anginal framework, which add-on anti-anginal agent is best suited to his haemodynamic profile?',
    investigations: [
      { label: 'Resting haemodynamics', value: 'BP 102/62 mmHg, HR 52 bpm regular (sinus rhythm), QTc 425 ms', abnormal: true },
      { label: 'Coronary anatomy & LV', value: 'Diffuse non-revascularisable distal LCx disease; patent LIMA-LAD; LVEF 58%' },
    ],
    options: [
      'Add oral diltiazem 180 mg daily to bisoprolol',
      'Add oral ivabradine 7.5 mg twice daily',
      'Double bisoprolol to 10 mg daily and add high-dose isosorbide mononitrate',
      'Initiate oral sildenafil 50 mg daily alongside sublingual nitroglycerin',
      'Add oral ranolazine (or trimetazidine), which relieves myocardial ischaemia without lowering heart rate or blood pressure',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In patients with persistent angina alongside BOTH low blood pressure (102/62 mmHg) and bradycardia (52 bpm), haemodynamically neutral anti-anginal drugs — specifically RANOLAZINE (inhibits the late inward sodium current INa,L, reducing intracellular Ca2+ overload and diastolic wall tension) or TRIMETAZIDINE (shifts myocardial metabolism from fatty acid oxidation to more oxygen-efficient glucose oxidation) — are the ideal add-on therapies under the 2024 ESC CCS Guidelines because neither reduces heart rate nor blood pressure.',
    incorrectOptionExplanations: {
      '0': 'Combining non-dihydropyridine CCB (diltiazem/verapamil) with a beta-blocker at HR 52 bpm risks severe symptomatic bradycardia and high-grade AV block.',
      '1': 'Ivabradine lowers heart rate via sinoatrial If inhibition and is indicated ONLY when sinus resting heart rate is ≥70 bpm — strictly unsuitable at HR 52 bpm.',
      '2': 'Escalating beta-blocker and adding long-acting nitrates will worsen both bradycardia (HR 52) and symptomatic hypotension (BP 102/62).',
      '3': 'Combining PDE5 inhibitors (sildenafil) with nitrates (sublingual GTN) is strictly contraindicated due to life-threatening profound hypotension.',
    },
    pathophysiology:
      'Myocardial ischaemia activates persistent late sodium channels (INa,L), driving Na+/Ca2+ overload, impaired diastolic relaxation, and microvascular compression; ranolazine blocks INa,L to improve diastolic coronary perfusion without altering chronotropy or systemic vascular resistance.',
    clinicalReasoning:
      'The 2024 ESC CCS Guidelines tailor anti-anginals to baseline haemodynamics and comorbidities: Low BP + Low HR -> ranolazine or trimetazidine; High HR (>70–80) -> beta-blocker, non-DHP CCB, or ivabradine; Low HR (<55) + High BP -> dihydropyridine CCB or long-acting nitrates/nicorandil. Remember ranolazine modestly prolongs QTc and is metabolised via CYP3A4 (check QTc baseline and drug interactions).',
    clinicalManagementImplications:
      'Start ranolazine 375 mg twice daily (uptitrating to 500–750 mg BID if tolerated), check baseline and follow-up QTc (avoid if baseline QTc >500 ms or strong CYP3A4 inhibitors), and continue optimal secondary prevention.',
    examinationPearl:
      'Anti-anginal matching for Low BP + Low HR (<55 bpm): RANOLAZINE or TRIMETAZIDINE (zero effect on HR or BP). Ivabradine requires sinus HR ≥70 bpm; never combine verapamil/diltiazem with beta-blockers in bradycardia.',
    commonExaminationTrap:
      'Prescribing ivabradine or diltiazem when resting heart rate is already 52 bpm.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0106',
    batchId: 'phase-7a-batch-03',
    title: 'Recurrent nocturnal chest pain with transient ST elevation and unobstructed coronary arteries',
    category: 'Chronic coronary syndromes',
    subcategory: 'ANOCA / epicardial vasospastic angina',
    learningObjective: 'Diagnose epicardial coronary vasospastic angina and prescribe first-line calcium channel blockers while avoiding spasm-aggravating non-selective beta-blockers.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '51-year-old man presenting with recurrent early-morning rest chest pain.',
    medicalHistory: 'Current smoker (20 cigarettes/day); episodes wake him at 04:00 AM lasting 5–10 minutes and resolve rapidly within 2 minutes of sublingual nitroglycerin. Normal exercise tolerance during the day.',
    clinicalExamination: 'Pain-free between episodes; BP 124/76 mmHg, HR 68 bpm regular, normal cardiovascular examination.',
    clinicalVignette:
      'A 51-year-old current smoker experiences recurrent episodes of severe rest chest pain waking him at 04:00 AM, relieved promptly by sublingual glyceryl trinitrate. Ambulatory Holter monitoring captures transient 4 mm ST-segment elevation in leads II, III, and aVF coinciding with pain, returning completely to baseline within 6 minutes. Invasive coronary angiography demonstrates completely unobstructed epicardial coronary arteries; intracoronary acetylcholine provocation reproduces >90% focal right coronary artery luminal narrowing, typical chest pain, and inferior ST elevation, all reversed immediately by intracoronary nitroglycerin. What is the most appropriate long-term pharmacological and lifestyle management?',
    investigations: [
      { label: 'Ambulatory ECG monitor', value: 'Transient 4 mm inferior ST-segment elevation during 04:00 AM chest pain', abnormal: true },
      { label: 'Invasive coronary provocation', value: 'Unobstructed baseline coronaries; >90% focal RCA spasm + pain + STE on acetylcholine', abnormal: true },
    ],
    options: [
      'Strict smoking cessation, first-line calcium channel blocker therapy (e.g., diltiazem or amlodipine, high-dose or dual CCB if refractory), plus long-acting nitrates / nicorandil, while strictly avoiding non-selective beta-blockers',
      'High-dose oral propranolol as first-line monotherapy to suppress nocturnal ischaemia',
      'Prophylactic drug-eluting stent implantation in the mid-right coronary artery at the spasm site',
      'High-dose aspirin 300 mg twice daily as primary anti-vasospastic therapy',
      'Reassurance without pharmacotherapy because unobstructed coronary arteries carry zero arrhythmic risk',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Focal >90% epicardial vasoconstriction with ischaemic ECG changes and typical angina during acetylcholine provocation confirms EPICARDIAL VASOSPASTIC ANGINA (Prinzmetal angina) within the ANOCA/INOCA spectrum. Under the 2024 ESC CCS Guidelines and 2020 EAPCI INOCA Consensus, first-line Class I therapy consists of complete smoking cessation (smoking is the single strongest modifiable trigger) and CALCIUM CHANNEL BLOCKERS (non-dihydropyridine such as diltiazem or dihydropyridine such as amlodipine/nifedipine, often dosed in the evening to cover nocturnal circadian peak), with long-acting nitrates or nicorandil added for breakthrough episodes. Non-selective beta-blockers (propranolol) are strictly avoided because blocking β2-mediated vasodilation leaves α-adrenergic coronary vasoconstriction unopposed.',
    incorrectOptionExplanations: {
      '1': 'Non-selective beta-blockers (e.g., propranolol) block β2-adrenergic coronary vasodilation, leaving α1-mediated vasoconstriction unopposed and severely exacerbating coronary vasospasm.',
      '2': 'Stenting an unobstructed epicardial spasm site does NOT prevent vasospasm (spasm recurs immediately proximal/distal to the stent edges) and introduces unnecessary stent thrombosis/restenosis risks.',
      '3': 'High-dose aspirin inhibits endothelial prostacyclin (PGI2) vasodilator synthesis and can paradoxically worsen vasospastic angina.',
      '4': 'Severe untreated epicardial vasospasm can trigger lethal ventricular fibrillation, complete AV block, and acute myocardial infarction.',
    },
    pathophysiology:
      'Vascular smooth muscle Rho-kinase hyperreactivity and endothelial nitric oxide dysfunction trigger focal or diffuse epicardial coronary spasm, peaking during early-morning circadian high vagal/low NO tone.',
    clinicalReasoning:
      'Invasive functional coronary testing (CorMicA / 2024 ESC CCS Class I) separates ANOCA endotypes: (1) Epicardial vasospasm (acetylcholine >=90% spasm + ECG + pain -> CCB + nitrates, avoid non-selective BB) vs (2) Microvascular angina (elevated IMR ≥25 / reduced CFR <2.0 -> beta-blockers, ACEi, statin, ranolazine).',
    clinicalManagementImplications:
      'Enforce complete smoking cessation, initiate evening-dosed diltiazem or amlodipine (combining DHP + non-DHP CCB if refractory), add long-acting nitrate/nicorandil, prescribe statin/endothelial protection, and advise avoiding triptans, cocaine, pseudoephedrine, and non-selective beta-blockers.',
    examinationPearl:
      'Epicardial vasospastic angina (nocturnal transient STE, >90% acetylcholine spasm): CCBs + long-acting nitrates + smoking cessation (Class I); NEVER give non-selective beta-blockers (unopposed α-vasoconstriction) or high-dose aspirin.',
    commonExaminationTrap:
      'Prescribing propranolol or stenting the spasm segment in unobstructed vasospastic angina.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2020-inoca-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angiography', 'ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0107',
    batchId: 'phase-7a-batch-03',
    title: 'Long-term antithrombotic intensification in multivessel chronic coronary disease with peripheral arterial disease',
    category: 'Chronic coronary syndromes',
    subcategory: 'Dual-pathway antithrombotic therapy (COMPASS)',
    learningObjective: 'Apply COMPASS trial eligibility, dosing, and bleeding risk selection for vascular-dose rivaroxaban plus aspirin in high-ischaemic-risk chronic coronary syndromes.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '69-year-old man attending stable chronic coronary disease clinic.',
    medicalHistory: 'Multivessel CAD (prior 3-vessel CABG 4 years ago), symptomatic lower-extremity PAD (ABI 0.72), and type 2 diabetes mellitus. No history of atrial fibrillation, major bleeding, recent stroke/lacunar infarct, or severe CKD (eGFR 62 mL/min/1.73 m²). Currently taking aspirin 100 mg daily, rosuvastatin 40 mg, ezetimibe 10 mg, ramipril, empagliflozin, and bisoprolol.',
    clinicalExamination: 'BP 126/72 mmHg, HR 62 bpm regular, LDL-C 1.2 mmol/L, Hb 141 g/L, no bleeding history.',
    clinicalVignette:
      'A 69-year-old man with polyvascular disease (prior multivessel CABG 4 years ago, lower-extremity PAD with ABI 0.72, and type 2 diabetes) is clinically stable in sinus rhythm on aspirin 100 mg daily with LDL-C at goal (1.2 mmol/L). He has low bleeding risk (Hb 141 g/L, eGFR 62 mL/min/1.73 m², no prior GI or intracranial haemorrhage, no prior stroke). Based on the COMPASS trial and 2024 ESC CCS / 2024 ESC PAAD Guidelines, which long-term antithrombotic escalation provides proven reductions in MACE, major adverse limb events (MALE), and cardiovascular mortality?',
    investigations: [
      { label: 'Vascular risk profile', value: 'Multivessel CAD + PAD (ABI 0.72) + T2DM; sinus rhythm', abnormal: true },
      { label: 'Bleeding & renal safety', value: 'Hb 141 g/L, eGFR 62 mL/min/1.73 m², no prior major bleeding or stroke' },
    ],
    options: [
      'Switch aspirin to rivaroxaban 20 mg once daily monotherapy',
      'Add vascular-dose rivaroxaban 2.5 mg twice daily to aspirin 100 mg daily (dual-pathway inhibition)',
      'Add warfarin titrated to INR 2.5–3.5 alongside aspirin 100 mg daily',
      'Add full-dose apixaban 5 mg twice daily to aspirin 100 mg daily',
      'Stop aspirin and use dipyridamole monotherapy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the landmark COMPASS trial (n=27,395 stable CAD and/or PAD patients), adding very-low-dose ("vascular-dose") rivaroxaban 2.5 mg twice daily to aspirin 100 mg daily significantly reduced the primary MACE endpoint (CV death, stroke, or MI) by 24% (HR 0.76), lowered all-cause mortality by 18% (HR 0.82), and slashed major adverse limb events (MALE) and amputation in polyvascular/PAD patients — with increased non-fatal major bleeding (mostly GI) but no significant increase in fatal or intracranial bleeding. Under the 2024 ESC CCS and 2024 ESC PAAD Guidelines, dual-pathway inhibition (rivaroxaban 2.5 mg BID + aspirin) carries a Class IIa (Level A) recommendation for high-ischaemic-risk, low-bleeding-risk CCS/PAD patients (especially polyvascular CAD + PAD or diabetes/CKD).',
    incorrectOptionExplanations: {
      '0': 'Rivaroxaban 20 mg daily is an AF/VTE anticoagulation dose; even rivaroxaban 5 mg BID monotherapy in COMPASS failed to beat aspirin while increasing bleeding.',
      '2': 'Full-intensity warfarin plus aspirin dramatically increases intracranial and fatal haemorrhage without net benefit in chronic CAD/PAD (WAVE trial).',
      '3': 'Full-dose apixaban 5 mg BID added to antiplatelet therapy in APPRAISE-2 caused excess fatal/intracranial haemorrhage without ischaemic benefit.',
      '4': 'Dipyridamole is inferior and not recommended for secondary prevention in chronic multivessel CAD + PAD.',
    },
    pathophysiology:
      'Dual-pathway inhibition simultaneously blocks platelet COX-1 aggregation (aspirin) and Factor Xa–mediated thrombin generation (very-low-dose rivaroxaban 2.5 mg BID), disrupting synergistic arterial thrombus propagation in diffuse polyvascular atherosclerosis.',
    clinicalReasoning:
      'Absolute net clinical benefit of COMPASS dual-pathway therapy is highest in patients with ≥2 vascular beds (CAD + PAD), diabetes, mild-to-moderate CKD (eGFR 15–59), or heart failure (without severe NYHA IV), provided high bleeding risk (prior ICH, lacunar stroke, recent GI bleed, severe renal failure eGFR <15, severe anaemia) is excluded.',
    clinicalManagementImplications:
      'Initiate rivaroxaban 2.5 mg BID alongside aspirin 75–100 mg daily (plus PPI gastroprotection if GI risk factors exist), verify renal function annually, and strictly avoid confusing the 2.5 mg BID vascular dose with the 20 mg OD AF dose.',
    examinationPearl:
      'COMPASS dual-pathway regimen = Rivaroxaban 2.5 mg TWICE DAILY + Aspirin 75–100 mg daily -> reduces MACE (HR 0.76), mortality (HR 0.82), and MALE in high-ischaemic/low-bleeding-risk polyvascular CAD/PAD.',
    commonExaminationTrap:
      'Prescribing rivaroxaban 20 mg once daily or 5 mg twice daily instead of the exact COMPASS vascular dose (2.5 mg twice daily + aspirin).',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-compass'],
    relatedModuleLinks: ['trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0108',
    batchId: 'phase-7a-batch-03',
    title: 'Inadequate natriuresis and persistent congestion despite intravenous loop diuretic bolus',
    category: 'Heart failure',
    subcategory: 'Acute decompensated heart failure and diuretic resistance',
    learningObjective: 'Apply spot urine sodium monitoring and early sequential nephron blockade to overcome loop diuretic resistance in acute decompensated heart failure.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '73-year-old man admitted with acute decompensated HFrEF and marked fluid overload.',
    medicalHistory: 'Chronic ischaemic HFrEF (LVEF 28%) taking home oral furosemide 80 mg twice daily, ramipril, carvedilol, and empagliflozin. Gained 7 kg over 2 weeks with progressive ascites and leg oedema.',
    clinicalExamination: 'BP 118/72 mmHg, HR 78 bpm, JVP elevated to earlobe, hepatomegaly, bilateral pleural effusions, pitting oedema to thighs, warm well-perfused extremities.',
    clinicalVignette:
      'A 73-year-old man on chronic home furosemide 80 mg twice daily is admitted with warm-and-wet acute decompensated heart failure (+7 kg fluid overload). He receives an initial intravenous bolus of furosemide 160 mg. Two hours after administration, a spot urine sample shows a urine sodium concentration of 32 mmol/L (target >50–70 mmol/L) and hourly urine output averages only 65 mL/h (target >100–150 mL/h). Serum creatinine is stable at 136 µmol/L (eGFR 45 mL/min/1.73 m²) and serum potassium is 4.4 mmol/L. What is the most appropriate next decongestive step under ESC Heart Failure guidance?',
    investigations: [
      { label: '2-hour post-diuretic spot urine Na+', value: '32 mmol/L (inadequate natriuresis; target >50–70 mmol/L)', abnormal: true },
      { label: 'Urine output & haemodynamics', value: '65 mL/h; warm extremities, BP 118/72 mmHg, stable Cr 136 µmol/L, K+ 4.4 mmol/L', abnormal: true },
    ],
    options: [
      'Reduce furosemide dose to 40 mg daily to prevent any creatinine elevation',
      'Start intravenous dobutamine infusion despite warm extremities and normal blood pressure',
      'Double the intravenous loop diuretic dose (up to ceiling) and/or add early sequential nephron blockade (such as IV acetazolamide or a thiazide/metolazone) while re-checking spot urine sodium and electrolytes',
      'Administer 1 litre of intravenous 0.9% saline to stimulate renal perfusion',
      'Immediately initiate continuous renal replacement therapy before escalating diuretic therapy',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Spot urine sodium <50–70 mmol/L at 2 hours (or urine output <100–150 mL/h over the first 6 hours) after an IV loop diuretic bolus is the ESC-endorsed early biomarker of inadequate diuretic response / diuretic resistance. In a warm, normotensive patient (no hypoperfusion), the correct response is prompt diuretic escalation: doubling the IV loop diuretic dose and/or adding early sequential nephron blockade — such as IV acetazolamide (proximal tubule blockade shown in ADVOR to increase complete decongestion within 3 days) or a thiazide/thiazide-like diuretic (metolazone/hydrochlorothiazide blocking distal compensatory Na+ reabsorption) — with close K+/Na+/renal monitoring.',
    incorrectOptionExplanations: {
      '0': 'Reducing diuretics leaves the patient severely congested; persistent congestion at discharge is a far stronger predictor of mortality and readmission than modest transient creatinine bumps during effective decongestion.',
      '1': 'Inotropes (dobutamine) are strictly reserved for hypoperfused ("cold") low-output cardiogenic shock and increase arrhythmia and mortality in warm-and-wet ADHF.',
      '3': 'Administering isotonic saline to a severely volume-overloaded heart failure patient worsens pulmonary and venous congestion.',
      '4': 'Ultrafiltration/RRT is reserved for truly refractory diuretic failure after optimised high-dose loop + multi-nephron combination therapy, not after a single initial bolus.',
    },
    pathophysiology:
      'Chronic loop diuretic exposure triggers compensatory hypertrophy and heightened sodium avidity in the proximal tubule and distal convoluted tubule (braking phenomenon), blunting natriuresis until upstream (acetazolamide/SGLT2i) or downstream (thiazide/metolazone) tubular sodium reabsorption is blocked.',
    clinicalReasoning:
      'Remember the ESC ADHF 2-hour spot urine sodium algorithm: target spot UNa >50–70 mmol/L at 2 hours and urine output >100–150 mL/h over 6 hours. If below target -> double IV loop dose (repeat check) -> if still insufficient, add sequential nephron blockade (acetazolamide or thiazide) and continue background SGLT2i/GDMT.',
    clinicalManagementImplications:
      'Escalate IV furosemide and add sequential nephron blockade (monitoring K+ closely — thiazides rapidly induce hypokalaemia), aim for complete clinical/ultrasound euvolaemia before discharge, and continue/optimise quadruple GDMT.',
    examinationPearl:
      'ESC ADHF diuretic check: 2-hour spot urine Na+ <50–70 mmol/L or UOP <100–150 mL/h = inadequate response -> double IV loop diuretic and add sequential nephron blockade (acetazolamide per ADVOR or thiazide/metolazone).',
    commonExaminationTrap:
      'Starting dobutamine in a warm-and-wet normotensive patient or halting decongestion prematurely for mild serum creatinine fluctuations.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines', 'calculators'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0109',
    batchId: 'phase-7a-batch-03',
    title: 'Non-anaemic iron deficiency in symptomatic heart failure with reduced ejection fraction',
    category: 'Heart failure',
    subcategory: 'Iron deficiency management in HFrEF/HFmrEF',
    learningObjective: 'Diagnose heart-failure-specific iron deficiency independent of anaemia and prescribe intravenous iron supplementation per the 2023 ESC HF Focused Update.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '66-year-old woman attending chronic heart failure clinic with persistent fatigue.',
    medicalHistory: 'Ischaemic HFrEF (LVEF 34%), NYHA Class II–III despite optimised sacubitril/valsartan, bisoprolol, spironolactone, and dapagliflozin.',
    clinicalExamination: 'Euvolaemic, BP 116/70 mmHg, HR 64 bpm regular, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 66-year-old woman with symptomatic HFrEF (LVEF 34%, NYHA Class II–III) on maximally tolerated quadruple GDMT undergoes routine blood monitoring. Her haemoglobin is completely normal at 132 g/L (no anaemia), serum ferritin is 145 µg/L, and transferrin saturation (TSAT) is 15%. Renal function and thyroid studies are normal. Under the 2023 ESC Heart Failure Focused Update, what is the most appropriate intervention?',
    investigations: [
      { label: 'Haemoglobin', value: '132 g/L (normal — non-anaemic)' },
      { label: 'Iron studies', value: 'Serum ferritin 145 µg/L; transferrin saturation (TSAT) 15%', abnormal: true },
    ],
    options: [
      'No iron therapy is indicated because haemoglobin is normal (132 g/L) and ferritin is above 100 µg/L',
      'Prescribe oral ferrous sulfate 200 mg three times daily for 6 months',
      'Initiate subcutaneous darbepoetin alfa to raise haemoglobin above 145 g/L',
      'Administer intravenous iron supplementation (ferric carboxymaltose or ferric derisomaltose) to improve symptoms, quality of life, and reduce heart failure hospitalisation risk',
      'Transfuse 1 unit of packed red blood cells to augment myocardial oxygen delivery',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Heart failure defines iron deficiency specifically as serum ferritin <100 µg/L OR ferritin 100–299 µg/L with TSAT <20% — REGARDLESS of whether anaemia is present! Here ferritin is 145 µg/L with TSAT 15%, confirming iron deficiency. Under the 2023 ESC Heart Failure Focused Update (incorporating AFFIRM-AHF, IRONMAN, and meta-analyses), intravenous iron supplementation (ferric carboxymaltose or ferric derisomaltose) is a Class I (Level A) recommendation to alleviate symptoms and improve quality of life, and Class IIa (Level A) to reduce heart failure hospitalisations in symptomatic HFrEF and HFmrEF.',
    incorrectOptionExplanations: {
      '0': 'Iron is essential for cardiomyocyte and skeletal muscle mitochondrial oxidative phosphorylation independently of haemoglobin; non-anaemic iron deficiency still impairs exercise capacity and worsens HF hospitalisations.',
      '1': 'Oral iron is poorly absorbed in heart failure due to chronic inflammation-driven hepcidin elevation and gut wall oedema, and failed to improve exercise capacity or iron stores in the IRONOUT-HF trial.',
      '2': 'Erythropoiesis-stimulating agents (darbepoetin alfa) are Class III (HARM) in heart failure because RED-HF showed no benefit and significantly increased thromboembolic strokes.',
      '4': 'Blood transfusion is inappropriate at haemoglobin 132 g/L and carries volume overload and transfusion reaction risks.',
    },
    pathophysiology:
      'Pro-inflammatory cytokines in chronic heart failure upregulate hepatic hepcidin, blocking intestinal ferroportin iron absorption and sequestering iron in macrophages, depriving cardiomyocytes of iron needed for electron-transport chain enzymes and myoglobin.',
    clinicalReasoning:
      'Always screen every HFrEF/HFmrEF patient periodically with FBC, ferritin, and TSAT (Class I). Remember: (1) HF iron deficiency threshold is ferritin <100 OR ferritin 100–299 + TSAT <20%; (2) IV iron (FCM or FDI) works, oral iron does NOT (IRONOUT-HF); (3) ESAs are Class III harmful (RED-HF). Also evaluate for occult GI blood loss if new/unexplained anaemia or profound iron depletion is present.',
    clinicalManagementImplications:
      'Administer weight-and-Hb-dosed IV ferric carboxymaltose or ferric derisomaltose, recheck iron indices in 3–6 months, and screen for underlying gastrointestinal malignancy/bleeding if clinically indicated.',
    examinationPearl:
      'HF iron deficiency = Ferritin <100 µg/L OR Ferritin 100–299 µg/L + TSAT <20% (even with NORMAL haemoglobin!). Give IV ferric carboxymaltose or ferric derisomaltose (Class I symptoms / Class IIa HF hospitalisations); oral iron fails (IRONOUT-HF) and ESAs are Class III harmful (RED-HF).',
    commonExaminationTrap:
      'Withholding IV iron because haemoglobin is normal (132 g/L), or prescribing oral ferrous sulfate instead of IV iron.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0110',
    batchId: 'phase-7a-batch-03',
    title: 'Recurrent worsening heart failure decompensation despite quadruple therapy',
    category: 'Heart failure',
    subcategory: 'Worsening HFrEF — vericiguat and advanced HF referral',
    learningObjective: 'Apply VICTORIA trial evidence for vericiguat and recognise "I NEED HELP" triggers for timely advanced heart failure centre referral.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '63-year-old man recently discharged after his second heart failure hospitalisation in 5 months.',
    medicalHistory: 'Non-ischaemic dilated cardiomyopathy (LVEF 24%) with CRT-D in situ (QRS narrowed to 124 ms). Taking maximally tolerated sacubitril/valsartan, carvedilol, eplerenone, and empagliflozin, yet required escalating furosemide 160 mg/day and had an appropriate ICD shock last month.',
    clinicalExamination: 'BP 104/64 mmHg, HR 66 bpm paced/sinus, eGFR 36 mL/min/1.73 m², NT-proBNP 3,900 ng/L, persistent NYHA Class III fatigue.',
    clinicalVignette:
      'A 63-year-old man with HFrEF (LVEF 24%) and CRT-D in situ was recently hospitalised for acute decompensated heart failure despite maximally tolerated quadruple GDMT (ARNI, beta-blocker, MRA, SGLT2 inhibitor). Two weeks post-discharge his blood pressure is 104/64 mmHg, heart rate is 66 bpm, eGFR is 36 mL/min/1.73 m², and NT-proBNP is 3,900 ng/L; he requires furosemide 160 mg/day and experienced an appropriate ICD shock 4 weeks ago. Based on the VICTORIA trial and ESC/ACC-AHA heart failure guidelines, what is the most appropriate next management plan?',
    investigations: [
      { label: 'Recent HF course', value: '2 HF hospitalisations in 5 mo; escalating furosemide 160 mg/d; appropriate ICD shock', abnormal: true },
      { label: 'Clinical parameters', value: 'LVEF 24%, BP 104/64 mmHg, HR 66 bpm, eGFR 36 mL/min/1.73 m², NT-proBNP 3,900 ng/L', abnormal: true },
    ],
    options: [
      'Replace sacubitril/valsartan with vericiguat because soluble guanylate cyclase stimulators replace ARNIs',
      'Add ivabradine 7.5 mg twice daily as first-line therapy for heart rate 66 bpm',
      'Defer advanced heart failure clinic referral until he becomes inotrope-dependent with end-organ hepatic failure',
      'Combine vericiguat with sildenafil and long-acting nitrates for maximal cGMP augmentation',
      'Consider adding oral vericiguat (soluble guanylate cyclase stimulator per VICTORIA — Class IIb on top of quadruple GDMT for recent worsening HFrEF with LVEF <45% and eGFR ≥15) AND refer immediately to an advanced heart failure centre (multiple "I NEED HELP" criteria met)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'This patient exemplifies high-risk worsening HFrEF despite optimised quadruple GDMT and CRT-D. First, under the VICTORIA trial (n=5,050, LVEF <45%, recent HF hospitalisation/IV diuretic, eGFR ≥15 mL/min/1.73 m²), adding the oral soluble guanylate cyclase (sGC) stimulator VERICIGUAT on top of GDMT significantly reduced the primary composite of CV death or HF hospitalisation (HR 0.90, absolute risk reduction 4.2 events/100 patient-years; Class IIb in both ESC and AHA/ACC/HFSA guidelines). Second — and critically — he meets multiple "I NEED HELP" red-flag criteria (EF ≤35%, >1 hospitalisation, escalating diuretics, defibrillator shocks, persistent NYHA III/high NT-proBNP), mandating EARLY referral to an advanced heart failure centre for transplant/LVAD evaluation before irreversible renal/hepatic/pulmonary vascular deterioration occurs.',
    incorrectOptionExplanations: {
      '0': 'Vericiguat is ADDED ON TOP OF foundational quadruple GDMT (ARNI, BB, MRA, SGLT2i) — it never replaces sacubitril/valsartan or other core pillars.',
      '1': 'Ivabradine requires sinus resting heart rate ≥70 bpm (here HR is 66 bpm).',
      '2': 'Waiting until irreversible end-organ damage or refractory inotrope dependence occurs ("too sick for transplant/LVAD") is the single most common preventable error in advanced heart failure care.',
      '3': 'Combining an sGC stimulator (vericiguat) with PDE5 inhibitors (sildenafil) or long-acting nitrates causes severe additive hypotension and is avoided/contraindicated.',
    },
    pathophysiology:
      'Oxidative stress in worsening heart failure impairs nitric oxide–soluble guanylate cyclase–cGMP signalling; vericiguat directly stimulates sGC independently of NO and sensitises it to endogenous NO, restoring cGMP-mediated myocardial relaxation and vascular compliance.',
    clinicalReasoning:
      'Remember the "I NEED HELP" acronym for timely advanced heart failure referral: I (Inotropes), N (NYHA IIIb–IV / persistently high BNP), E (End-organ dysfunction), E (EF ≤35%), D (Defibrillator shocks), H (Hospitalisations >1), E (Edema despite escalating diuretics), L (Low BP / high HR), P (Prognostic medication intolerance). Notice VICTORIA enrolled patients down to eGFR 15 mL/min/1.73 m² and showed greatest benefit when NT-proBNP was not astronomically elevated (<8,000 ng/L).',
    clinicalManagementImplications:
      'Refer immediately to a hub advanced heart failure/transplant programme while continuing quadruple GDMT, consider adding vericiguat (2.5 mg -> 5 mg -> 10 mg daily, monitoring BP), and avoid PDE5i/long-acting nitrates.',
    examinationPearl:
      'VICTORIA (vericiguat, sGC stimulator): Class IIb ADD-ON to quadruple GDMT after recent worsening HFrEF (LVEF <45%, eGFR ≥15; avoid PDE5i/long-acting nitrates). Multiple "I NEED HELP" markers mandate EARLY transplant/LVAD centre referral.',
    commonExaminationTrap:
      'Substituting vericiguat in place of ARNI, or delaying advanced HF referral until irreversible renal/hepatic failure develops.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
      { id: 'acc-2024-hfref-ecdp', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-victoria'],
    relatedModuleLinks: ['trials', 'guidelines', 'calculators'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0111',
    batchId: 'phase-7a-batch-03',
    title: 'Concentric left ventricular hypertrophy with markedly reduced native myocardial T1 on cardiac MRI',
    category: 'Cardiomyopathies',
    subcategory: 'HCM phenocopies — Anderson-Fabry disease',
    learningObjective: 'Recognise the cardiac MRI low-native-T1 signature and systemic red flags of Anderson-Fabry disease to initiate disease-specific enzyme/chaperone therapy.',
    difficulty: 'Advanced',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '47-year-old man referred for unexplained concentric left ventricular hypertrophy.',
    medicalHistory: 'No hypertension or aortic stenosis. Childhood history of burning neuropathic pain in hands and feet during fever, reduced sweating (hypohidrosis), and mild proteinuria (ACR 68 mg/mmol).',
    clinicalExamination: 'BP 122/74 mmHg, HR 58 bpm regular, clusters of small dark-red papules (angiokeratomata) around the umbilicus and flanks.',
    clinicalVignette:
      'A 47-year-old normotensive man with mild proteinuria, a childhood history of acroparesthesias, and periumbilical angiokeratomata is evaluated for unexplained concentric LV hypertrophy (maximal wall thickness 16 mm, LVEF 64%, no LVOT obstruction). His 12-lead ECG shows high-voltage LVH with a short PR interval (112 ms) without delta waves. Cardiac MRI at 1.5 Tesla reveals concentric LV hypertrophy, markedly LOW global native septal T1 relaxation time (860 ms; local normal 960–1,040 ms), and focal mid-wall late gadolinium enhancement in the basal inferolateral wall. What is the most likely diagnosis and required diagnostic confirmation?',
    investigations: [
      { label: '12-lead ECG', value: 'LVH voltage criteria, short PR interval (112 ms) without pre-excitation delta wave', abnormal: true },
      { label: 'Cardiac MRI (1.5T)', value: 'Concentric LVH 16 mm; LOW native septal T1 (860 ms); basal inferolateral mid-wall LGE', abnormal: true },
      { label: 'Extracardiac clues', value: 'Periumbilical angiokeratomata, hypohidrosis, acroparesthesias, proteinuria', abnormal: true },
    ],
    options: [
      'Anderson-Fabry disease (X-linked GLA deficiency); confirm via leukocyte alpha-galactosidase A enzyme activity and GLA genetic sequencing to initiate enzyme replacement or chaperone therapy (migalastat)',
      'Wild-type transthyretin cardiac amyloidosis; confirm with 99mTc-DPD scintigraphy and start tafamidis',
      'Sarcomeric hypertrophic cardiomyopathy (MYBPC3); start mavacamten immediately without further metabolic workup',
      'Myocardial iron overload cardiomyopathy; start intravenous deferoxamine chelation',
      'Hypertensive heart disease; initiate amlodipine and repeat echocardiography in 2 years',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'LOW native myocardial T1 on CMR in a patient with unexplained concentric LV hypertrophy is virtually pathognomonic for ANDERSON-FABRY DISEASE (intracellular glycosphingolipid [Gb3] storage — lipid has very short T1!), especially when paired with basal inferolateral mid-wall LGE, short PR interval without delta wave, angiokeratomata, acroparesthesias, hypohidrosis, and proteinuria. Because Fabry disease is X-linked (GLA gene), males are diagnosed via markedly reduced leukocyte alpha-galactosidase A enzyme activity plus GLA genotyping (females require GLA genotyping because X-inactivation often leaves enzyme levels normal). Early diagnosis enables disease-modifying enzyme replacement therapy (agalsidase alfa/beta) or oral chaperone therapy (migalastat for amenable variants).',
    incorrectOptionExplanations: {
      '1': 'Cardiac amyloidosis produces markedly ELEVATED native T1 and ECV (>40%) with diffuse subendocardial/transmural LGE — the exact opposite of Fabry disease low native T1.',
      '2': 'Sarcomeric HCM displays normal-to-mildly elevated native T1 (fibrosis), lacks systemic angiokeratomata/proteinuria, and mavacamten is reserved for obstructive HCM (LVOT gradient ≥30–50 mmHg) after excluding phenocopies.',
      '3': 'Myocardial iron overload shortens T2* (<20 ms) alongside T1 in transfusion-dependent/haemochromatosis patients without concentric LVH or angiokeratomata.',
      '4': 'He is normotensive (122/74 mmHg) with classic systemic and CMR hallmarks of an infiltrative lysosomal storage phenocopy.',
    },
    pathophysiology:
      'Deficiency of lysosomal alpha-galactosidase A causes progressive accumulation of neutral glycosphingolipids (globotriaosylceramide, Gb3) within cardiomyocytes, conduction tissue, vascular endothelium, and renal podocytes, lowering native T1 relaxation time and triggering progressive basal inferolateral replacement fibrosis.',
    clinicalReasoning:
      'Use CMR native T1 mapping as a powerful LVH phenocopy discriminator (2023 ESC Cardiomyopathies): HIGH native T1 + very high ECV -> Cardiac Amyloidosis; LOW native T1 + basal inferolateral LGE -> Anderson-Fabry Disease; Normal/mildly elevated T1 + RV insertion point LGE -> Sarcomeric HCM.',
    clinicalManagementImplications:
      'Confirm via alpha-Gal A enzyme assay + GLA genetic sequencing, perform cascade X-linked family screening, initiate ERT or oral migalastat (for amenable GLA mutations) before extensive fibrosis develops, and manage nephropathy/arrhythmias/stroke risk.',
    examinationPearl:
      'Unexplained concentric LVH + LOW native myocardial T1 on CMR + basal inferolateral mid-wall LGE + short PR (no delta wave) + angiokeratomata/proteinuria = Anderson-Fabry Disease (confirm alpha-Gal A & GLA gene).',
    commonExaminationTrap:
      'Confusing cardiac amyloidosis (HIGH native T1 & ECV) with Anderson-Fabry disease (LOW native T1 due to intracellular sphingolipid).',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0112',
    batchId: 'phase-7a-batch-03',
    title: 'Exercise counselling and arrhythmic management in a competitive runner with PKP2 cardiomyopathy',
    category: 'Cardiomyopathies',
    subcategory: 'Arrhythmogenic right ventricular cardiomyopathy (ARVC)',
    learningObjective: 'Apply Class I high-intensity exercise restriction and ICD risk stratification in definite desmosomal ARVC under the 2023 ESC Cardiomyopathies Guidelines.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '28-year-old marathon runner presenting after an episode of exertional presyncope.',
    medicalHistory: 'Runs 80 km/week competitively. Brother died suddenly at age 26 during football. No prior cardiac diagnosis.',
    clinicalExamination: 'BP 118/70 mmHg, HR 52 bpm regular, normal heart sounds, clear lungs.',
    clinicalVignette:
      'A 28-year-old competitive marathon runner presents with exertional palpitations and presyncope. Resting 12-lead ECG reveals T-wave inversions in leads V1–V4 (in the absence of complete RBBB) and a subtle epsilon wave in V1. Holter monitoring records 1,850 premature ventricular complexes per 24 hours and a 12-beat run of non-sustained monomorphic VT with LBBB superior-axis morphology. Cardiac MRI demonstrates right ventricular dilatation (RVEDVi 124 mL/m²), regional RV free-wall dyskinesia, and RVEF 36%. Genetic testing identifies a pathogenic truncating variant in PKP2 (plakophilin-2), confirming definite arrhythmogenic right ventricular cardiomyopathy (ARVC). What is the most critical lifestyle mandate alongside specialist arrhythmic risk management?',
    investigations: [
      { label: '12-lead ECG & Holter', value: 'TWI V1–V4, epsilon wave V1; 1,850 PVCs/24 h + LBBB superior-axis NSVT', abnormal: true },
      { label: 'Cardiac MRI & genetics', value: 'RVEDVi 124 mL/m², RV regional dyskinesia, RVEF 36%; pathogenic PKP2 variant', abnormal: true },
    ],
    options: [
      'Permit continued competitive marathon running once oral bisoprolol is started because beta-blockers eliminate exercise-induced ARVC progression',
      'Advise strict cessation of high-intensity and competitive endurance exercise (Class I, permitting only low-to-moderate recreational activity), initiate beta-blocker therapy, and evaluate for primary-prevention ICD using the validated ARVC risk calculator',
      'Recommend immediate prophylactic catheter ablation of the RV free wall so he can safely resume marathon racing',
      'Reassure that T-wave inversions in V1–V4 and RV dilatation represent benign physiological athlete heart remodelling',
      'Initiate oral flecainide monotherapy without exercise restriction',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In definite ARVC (especially desmosomal PKP2 variants), repetitive high-intensity endurance exercise exerts excessive mechanical wall stress on fragile intercalated-disc desmosomes, directly accelerating cardiomyocyte detachment, fibrofatty replacement, RV failure, and sudden cardiac death — even if an ICD is implanted. Both the 2023 ESC Cardiomyopathies Guidelines and 2020 ESC Sports Cardiology Guidelines assign a Class I (Level B) recommendation to AVOID high-intensity and competitive endurance exercise in ARVC (allowing low-to-moderate recreational exercise), start beta-blocker therapy (Class I/IIa), and calculate 5-year sustained VA risk (validated ARVC risk score incorporating age, sex, recent syncope, NSVT, PVC count, TWI extent, and RVEF) for primary-prevention ICD consideration.',
    incorrectOptionExplanations: {
      '0': 'Beta-blockers reduce adrenergic arrhythmia triggers but do NOT prevent mechanical desmosomal shear-stress progression from competitive endurance training.',
      '2': 'Catheter ablation treats recurrent symptomatic VT/ICD shocks but does not cure underlying progressive desmosomal cardiomyopathy or permit return to competitive endurance sport.',
      '3': 'Anterior T-wave inversions beyond V2 in a white adult athlete combined with RV regional dyskinesia, RVEF 36%, epsilon wave, LBBB-VT, and pathogenic PKP2 mutation are definitively pathological ARVC — never benign athlete heart.',
      '4': 'Class IC monotherapy without beta-blocker/exercise restriction is unsafe in structural ARVC; flecainide is only occasionally considered as an adjunct to beta-blockers for refractory arrhythmias in selected cases.',
    },
    pathophysiology:
      'Desmosomal gene variants (PKP2, DSP, DSG2, DSC2, JUP) weaken cell-to-cell mechanical junctions; during high-intensity endurance exercise, RV wall stress increases disproportionately more than LV wall stress, triggering myocyte apoptosis, fibrofatty scarring, and re-entrant VT.',
    clinicalReasoning:
      'Contrast exercise guidance across cardiomyopathies in the 2023 ESC Cardiomyopathies Guidelines: whereas low-risk sarcomeric HCM allows individualised moderate-to-high recreational/competitive exercise after expert evaluation, ARVC (and high-risk LMNA/FLNC/TMEM43) retains a strict Class I restriction against high-intensity and competitive endurance sports because exercise directly accelerates disease progression and SCD.',
    clinicalManagementImplications:
      'Mandate cessation of competitive marathon/high-intensity endurance sport, start beta-blocker therapy, compute formal 5-year ARVC VA risk score to guide primary-prevention ICD implantation, and perform cascade PKP2 genetic/clinical screening of first-degree relatives.',
    examinationPearl:
      'Unlike low-risk HCM, definite ARVC (PKP2) carries a strict Class I contraindication to high-intensity and competitive endurance sports because mechanical RV wall stress directly accelerates fibrofatty degeneration and SCD.',
    commonExaminationTrap:
      'Assuming an ICD or beta-blocker clears an ARVC patient to continue competitive marathon running.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2020-sports-cardiology', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0113',
    batchId: 'phase-7a-batch-03',
    title: 'Rapid irregularly irregular broad-complex tachycardia with beat-to-beat QRS width variation',
    category: 'Arrhythmias',
    subcategory: 'Pre-excited atrial fibrillation (WPW syndrome)',
    learningObjective: 'Recognise pre-excited atrial fibrillation in Wolff-Parkinson-White syndrome and strictly avoid AV nodal blocking drugs that precipitate ventricular fibrillation.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '29-year-old man presenting to the emergency department with sudden rapid palpitations and dizziness.',
    medicalHistory: 'Prior asymptomatic pre-excitation (short PR and delta wave) noted incidentally on an occupational ECG 2 years ago.',
    clinicalExamination: 'Diaphoretic and light-headed, BP 96/60 mmHg, pulse ~210 bpm markedly irregular, alert.',
    clinicalVignette:
      'A 29-year-old man with known ventricular pre-excitation presents with sudden palpitations and light-headedness (BP 96/60 mmHg). His 12-lead ECG reveals a very rapid (ventricular rate 190–240 bpm, shortest pre-excited R-R interval 220 ms), irregularly irregular wide-complex tachycardia with beat-to-beat variation in QRS width and morphology ("FBI" — Fast, Broad, Irregular). Which acute intervention is appropriate, and which drug class is strictly CONTRAINDICATED?',
    investigations: [
      { label: '12-lead ECG', value: 'Irregularly irregular wide-complex tachycardia at 190–240 bpm with variable QRS morphology (shortest R-R 220 ms)', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 96/60 mmHg, symptomatic presyncope', abnormal: true },
    ],
    options: [
      'Administer rapid intravenous adenosine 12 mg bolus to terminate the accessory pathway',
      'Administer intravenous verapamil 5 mg followed by digoxin 500 µg for rate control',
      'Perform immediate synchronised DC cardioversion (or IV procainamide/ibutilide if completely haemodynamically stable), strictly AVOIDING AV nodal blockers (adenosine, verapamil, diltiazem, digoxin, beta-blockers, and IV amiodarone), followed by curative accessory pathway catheter ablation',
      'Start an intravenous amiodarone 300 mg bolus as the safest first-line rate-controlling agent',
      'Administer intravenous diltiazem infusion and discharge for outpatient Holter monitoring',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A fast, broad, irregularly irregular tachycardia with varying QRS morphology (shortest pre-excited R-R interval ≤250 ms) is classic PRE-EXCITED ATRIAL FIBRILLATION conducting rapidly anterogradely down an accessory pathway (WPW). Immediate synchronised DC cardioversion is Class I (and preferred whenever hypotensive/symptomatic); in completely stable patients, IV procainamide or IV ibutilide (or flecainide in structurally normal hearts) slows accessory pathway conduction. All AV nodal blocking agents — adenosine, verapamil, diltiazem, digoxin, beta-blockers, AND IV amiodarone (Class III: Harm in 2019 ESC SVT Guidelines!) — are strictly CONTRAINDICATED because blocking the AV node eliminates concealed retrograde invasion and funnels chaotic 300–400 bpm atrial impulses unopposed down the accessory pathway into ventricular fibrillation.',
    incorrectOptionExplanations: {
      '0': 'Adenosine blocks the AV node, shortens atrial refractoriness, and can precipitate rapid unopposed accessory pathway conduction and ventricular fibrillation in pre-excited AF.',
      '1': 'Verapamil and digoxin both block the AV node and digoxin additionally shortens the accessory pathway effective refractory period, causing lethal VF.',
      '3': 'Crucial board update: the 2019 ESC SVT Guidelines explicitly classify IV AMIODARONE as Class III (NOT recommended / potentially harmful) in pre-excited AF due to case reports of acute VF acceleration via predominant acute AV nodal blockade.',
      '4': 'Diltiazem causes AV nodal blockade and vasodilation, risking immediate degeneration into ventricular fibrillation.',
    },
    pathophysiology:
      'Unlike the AV node (decremental conduction), accessory pathways conduct rapidly without decremental slowing; when AF develops, rapid atrial impulses (>240 bpm, SPERRI ≤250 ms) reach the ventricular myocardium during its vulnerable repolarisation phase, triggering ventricular fibrillation.',
    clinicalReasoning:
      'Whenever you see an irregularly irregular wide-complex tachycardia >180 bpm with beat-to-beat QRS width/axis changes, think Pre-Excited AF immediately! Treat with synchronised cardioversion (safest, immediate) or IV procainamide/ibutilide if completely stable, then refer for Class I curative catheter ablation of the accessory pathway before discharge.',
    clinicalManagementImplications:
      'Deliver immediate synchronised DC cardioversion under brief sedation, avoid all AV nodal blockers and IV amiodarone, document shortest pre-excited R-R interval (220 ms = high-risk pathway), and perform Class I catheter ablation of the accessory pathway.',
    examinationPearl:
      'Pre-excited AF ("Fast, Broad, Irregular"): Synchronised DC cardioversion (or IV procainamide/ibutilide if stable) -> then Class I catheter ablation. STRICTLY AVOID A-B-C-D-A: Adenosine, Beta-blockers, CCBs (verapamil/diltiazem), Digoxin, and IV Amiodarone (Class III in 2019 ESC SVT!).',
    commonExaminationTrap:
      'Giving IV amiodarone or IV diltiazem/adenosine for an irregularly irregular wide-complex tachycardia without recognising WPW pre-excited AF.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),
];
