/**
 * Phase 7A General Cardiology Question Bank — Batch 9A (GC-0401 to GC-0413)
 * Categories: Acute coronary syndromes (4), Chronic coronary syndromes (3),
 * Heart failure (4), Cardiomyopathies (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_09A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0401',
    batchId: 'phase-7a-batch-09',
    title: 'Acute inferior STEMI complicated by right ventricular infarction — V4R diagnosis, preload dependence, and strict nitrate avoidance',
    category: 'Acute coronary syndromes',
    subcategory: 'STEMI complications — acute right ventricular myocardial infarction',
    learningObjective: 'Diagnose acute right ventricular infarction complicating inferior STEMI (classic triad of hypotension, elevated JVP with Kussmaul sign, and clear lung fields plus >=1 mm ST elevation in right-sided lead V4R) and manage with gentle isotonic fluid loading, strict avoidance of nitrates/morphine/diuretics, AV synchrony maintenance, and immediate primary PCI of the proximal RCA.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old man presenting 90 minutes after severe central chest pain with profound light-headedness.',
    medicalHistory: 'Hypertension, hyperlipidaemia, smoker; no prior MI or heart failure.',
    clinicalExamination: 'BP 84/52 mmHg, HR 62 bpm, JVP markedly elevated to 14 cm H2O rising further on inspiration (Kussmaul sign), lungs COMPLETELY CLEAR to auscultation, warm-cool extremities.',
    clinicalVignette:
      'A 62-year-old man presents 90 minutes after onset of acute chest pain with BP 84/52 mmHg, HR 62 bpm, markedly elevated JVP (14 cm H2O with Kussmaul sign), and completely clear lung fields. His standard 12-lead ECG shows 3 mm ST-segment elevation in leads II, III, and aVF (with ST elevation in lead III > lead II), and a right-sided precordial ECG confirms 2 mm ST elevation in lead V4R. While preparing for immediate primary PCI of the proximal right coronary artery, which immediate bedside haemodynamic intervention is indicated — and which routine ACS drug MUST be strictly withheld?',
    investigations: [
      { label: '12-Lead + Right-Sided ECG', value: 'Inferior STEMI (ST elevation III > II, aVF) + 2 mm ST elevation in right-sided lead V4R (diagnostic of RV infarction!)', abnormal: true },
      { label: 'Bedside Triad', value: 'Hypotension (84/52) + elevated JVP / Kussmaul sign + CLEAR lung fields', abnormal: true },
    ],
    options: [
      'Administer a cautious 250–500 mL intravenous isotonic crystalloid fluid bolus (to maintain RV filling preload -> LV output!) and proceed IMMEDIATELY to primary PCI of the proximal RCA (adding dobutamine/noradrenaline ONLY if shock persists after judicious volume loading), while STRICTLY WITHHOLDING NITRATES (sublingual/IV GTN), MORPHINE, AND DIURETICS (which slash venous preload and precipitate catastrophic cardiovascular collapse in preload-dependent RV infarction!)',
      'Administer sublingual glyceryl trinitrate spray (800 mcg) and intravenous furosemide 80 mg to lower the markedly elevated JVP of 14 cm H2O',
      'Administer 4 litres of rapid intravenous saline unconditionally even if JVP rises above 20 cm H2O and LV septum shifts leftward',
      'Give intravenous metoprolol 15 mg immediately to reduce RV myocardial oxygen demand before angiography',
      'Defer primary PCI for 48 hours until RV systolic function recovers spontaneously',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Acute RIGHT VENTRICULAR MYOCARDIAL INFARCTION complicates ~30–50% of inferior STEMIs (caused by proximal RCA occlusion proximal to the RV marginal branches -> classic ECG clue: ST elevation in lead III > lead II + ST depression in lead I/aVL -> MANDATES recording right-sided precordial lead V4R, where >=1 mm ST elevation has >88% sensitivity/specificity for RVMI!). Classic clinical triad: HYPOTENSION + ELEVATED JVP (with Kussmaul sign) + CLEAR LUNG FIELDS! Because the stunned, non-compliant right ventricle loses contractile pumping power, blood flows across the right heart into the LV almost purely passively — making systemic cardiac output EXQUISITELY PRELOAD-DEPENDENT! Therefore: (1) STRICTLY AVOID PRELOAD-REDUCING DRUGS — NITRATES (GTN), MORPHINE, AND DIURETICS are CLASS III CONTRAINDICATED in RVMI (a single sublingual GTN puff can drop systolic BP to 50 mmHg and cause cardiac arrest!); (2) Give JUDICIOUS IV ISOTONIC FLUID BOLUSES (e.g. 250–500 mL aliquots while monitoring haemodynamics — avoid massive blind over-resuscitation >1–2 L, which overdistends the RV and bows the interventricular septum into the LV, worsening shock!); (3) Preserve AV SYNCHRONY (treat bradycardia/complete heart block promptly with atropine or dual-chamber pacing, and cardiovert AF early); (4) Add DOBUTAMINE/NORADRENALINE if hypotension persists despite optimised preload; (5) IMMEDIATE PRIMARY PCI of the proximal RCA (Class I — RV recovers remarkably well after timely reperfusion!).',
    incorrectOptionExplanations: {
      '1': 'Nitrates and furosemide slash RV venous preload and trigger catastrophic circulatory collapse in RVMI — elevated JVP reflects RV pump failure, NOT left-sided pulmonary oedema (lungs are completely clear!).',
      '2': 'Excessive blind fluid loading (4 L) overdistends the failing RV inside the pericardial sac, shifting the interventricular septum leftward (ventricular interdependence) and crushing LV stroke volume!',
      '3': 'IV beta-blockers in hypotensive acute RVMI worsen bradycardia, AV block, and cardiogenic shock (COMMIT trial — Class III contraindicated in shock/hypotension!).',
      '4': 'Early reperfusion via primary PCI restores RV branch flow and dramatically reduces shock mortality and AV block duration.',
    },
    pathophysiology:
      'Proximal RCA occlusion causes acute RV free-wall ischaemic akinesis; forward pulmonary flow and LV preload collapse abruptly whenever systemic venous capacitance increases (nitrates/morphine) or atrial kick is lost.',
    clinicalReasoning:
      'Inferior STEMI (ST III > II) + hypotension + high JVP + clear lungs -> Check V4R (>=1 mm STE = RVMI!) -> STRICTLY AVOID NITRATES/DIURETICS/MORPHINE! Give judicious 250–500 mL fluid boluses + maintain AV synchrony + immediate Primary PCI!',
    clinicalManagementImplications:
      'Always obtain a right-sided V4R ECG in every inferior STEMI BEFORE giving sublingual nitroglycerin, and avoid excessive >1–2 L fluid administration if haemodynamics fail to improve (switch early to dobutamine/noradrenaline).',
    examinationPearl:
      'RV Infarction (Inferior STEMI + V4R >=1 mm STE + Hypotension + High JVP + Clear Lungs): Strictly CONTRAINDICATED = NITRATES, DIURETICS, MORPHINE! Give cautious 250–500 mL saline boluses (avoid overdistension!) + maintain AV synchrony + immediate Primary PCI!',
    commonExaminationTrap:
      'Giving sublingual nitroglycerin for chest pain or furosemide for high JVP in an inferior STEMI with clear lungs and hypotension.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0402',
    batchId: 'phase-7a-batch-09',
    title: 'De Winter T-wave ECG pattern — STEMI-equivalent signifying acute proximal LAD occlusion',
    category: 'Acute coronary syndromes',
    subcategory: 'High-risk STEMI-equivalent ECG patterns — De Winter syndrome',
    learningObjective: 'Recognise the De Winter ECG pattern (1–3 mm upsloping ST-segment depression at the J-point in precordial leads V1–V6 transitioning directly into tall, prominent, symmetric hyperacute T waves, with 0.5–1 mm ST elevation in lead aVR) as an acute STEMI-equivalent of proximal LAD occlusion requiring immediate emergency primary PCI activation.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '54-year-old man presenting to the emergency department with 45 minutes of crushing, diaphoretic retrosternal chest pain radiating to his left jaw.',
    medicalHistory: 'Smoker, dyslipidaemia; pain ongoing at 9/10 severity despite aspirin 300 mg.',
    clinicalExamination: 'BP 116/72 mmHg, HR 96 bpm, cold diaphoresis, distressed with active chest pain.',
    clinicalVignette:
      'A 54-year-old man presents with 45 minutes of severe crushing chest pain and diaphoresis. His 12-lead ECG shows NO classic precordial ST-segment elevation; instead, leads V2–V5 show 2.5 mm UPSLOPING ST-segment depression at the J-point rising smoothly into tall, symmetric, broad-based hyperacute positive T waves, accompanied by 1 mm ST-segment elevation in lead aVR. Initial bedside troponin is still pending. What is this ECG diagnosis and the immediate Class I action?',
    investigations: [
      { label: '12-Lead ECG (Active Pain)', value: '2.5 mm upsloping J-point ST depression in V2–V5 transitioning into tall, symmetric positive T waves + 1 mm STE in aVR (De Winter pattern)', abnormal: true },
      { label: 'Clinical Status', value: 'Ongoing refractory 9/10 ischaemic chest pain and diaphoresis', abnormal: true },
    ],
    options: [
      'Non-specific hyperkalaemia T-wave peaking; treat with intravenous calcium gluconate and insulin-dextrose while deferring coronary angiography',
      'DE WINTER T-WAVE PATTERN — an acute STEMI-EQUIVALENT (~2% of acute anterior MIs!) with >95% positive predictive value for ACUTE TOTAL/SUBTOTAL PROXIMAL LAD OCCLUSION -> ACTIVATE THE PRIMARY PCI CATHETERISATION LABORATORY IMMEDIATELY (do NOT wait for serial troponins or classic ST elevation to evolve, because De Winter often remains static without progressing to conventional STE while massive anterior myocardium necroses!)',
      'Low-risk NSTE-ACS; admit to a general telemetry bed and wait 48 hours for routine inpatient angiography',
      'Wellens Type A syndrome indicating spontaneous reperfusion in a pain-free patient',
      'Early benign repolarisation variant requiring reassurance and outpatient follow-up',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'The DE WINTER PATTERN (first described by De Winter et al., NEJM 2008; explicitly recognised as an immediate-angiography STEMI-EQUIVALENT in contemporary ESC & ACC/AHA ACS guidelines!) occurs in ~2% of acute proximal LAD occlusions and is frequently MISSED by automated ECG computers that only flag classic convex ST elevation! Four exact diagnostic criteria: (1) 1–3 mm UPSLOPING ST-segment depression at the J-point in leads V1–V6; (2) Transitioning directly into TALL, PROMINENT, SYMMETRIC POSITIVE T waves; (3) Absence of classic precordial ST elevation (normal or only slightly widened QRS, often poor R-wave progression); (4) Subtle 0.5–1.0 mm ST-segment elevation in lead aVR! Crucially, unlike Wellens syndrome (which occurs PAIN-FREE after spontaneous reperfusion!), De Winter occurs during ACTIVE CRUSHING CHEST PAIN with acute proximal LAD occlusion and often DOES NOT evolve into classic STEMI — waiting for "classic ST elevation" or serial troponins wastes precious myocardium! Treat identically to acute anterior STEMI -> IMMEDIATE CATHETERISATION LABORATORY ACTIVATION FOR EMERGENT PRIMARY PCI!',
    incorrectOptionExplanations: {
      '0': 'Hyperkalaemia produces narrow, tented ("Eiffel Tower") diffuse T waves with PR prolongation/QRS widening WITHOUT regional V2–V5 upsloping J-point ST depression + aVR STE + crushing angina!',
      '2': 'Waiting 48 hours with an acutely occluded proximal LAD guarantees massive anterior transmural infarction, cardiogenic shock, and fatal arrhythmias.',
      '3': 'Wellens syndrome consists of biphasic or deeply INVERTED T waves in V2–V3 recorded during a PAIN-FREE reperfused interval — De Winter shows UPSLOPING ST depression + TALL POSITIVE T waves during ACTIVE acute occlusion!',
      '4': 'Benign early repolarisation shows concave J-point ST ELEVATION with notched J-waves in healthy pain-free young adults, never 2.5 mm upsloping ST depression with crushing chest pain.',
    },
    pathophysiology:
      'Acute proximal LAD transmural ischaemia with delayed endocardial-to-epicardial activation (possibly mediated by ischaemic ATP-sensitive potassium channel [K_ATP] non-activation in subendocardial Purkinje fibres) prevents conventional ST elevation while producing hyperacute positive T waves after J-point depression.',
    clinicalReasoning:
      'Active crushing chest pain + V2–V5 upsloping J-point ST depression -> tall symmetric positive T waves + aVR STE = DE WINTER PATTERN (STEMI-equivalent acute proximal LAD occlusion!) -> Activate Cath Lab IMMEDIATELY for Primary PCI!',
    clinicalManagementImplications:
      'Train emergency and cardiology clinicians to recognise all major STEMI equivalents (De Winter pattern, isolated posterior MI V1–V3 ST depression/V7–V9 STE, Sgarbossa/Smith-modified LBBB/paced STEMI, multilead ST depression + aVR STE) for immediate reperfusion.',
    examinationPearl:
      'De Winter ECG Pattern (STEMI-equivalent = Acute Proximal LAD Occlusion!): Active chest pain + 1–3 mm UPSLOPING J-point ST depression in V1–V6 rising into TALL SYMMETRIC POSITIVE T waves + subtle aVR STE -> IMMEDIATE PRIMARY PCI! (Never wait for troponin or classic STE!)',
    commonExaminationTrap:
      'Dismissing De Winter as "non-specific ST depression / NSTEMI" or confusing it with pain-free Wellens inverted T waves.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0403',
    batchId: 'phase-7a-batch-09',
    title: 'Post-anterior STEMI left ventricular apical mural thrombus — anticoagulation duration, DOAC vs VKA, and repeat imaging before cessation',
    category: 'Acute coronary syndromes',
    subcategory: 'Post-MI complications — left ventricular mural thrombus anticoagulation',
    learningObjective: 'Manage left ventricular apical mural thrombus complicating anterior STEMI with therapeutic oral anticoagulation (VKA target INR 2.0–3.0 or DOAC as reasonable alternative per 2023 ESC ACS / AHA Scientific Statement) for at least 3–6 months paired with antiplatelet de-escalation to limit bleeding, and mandate repeat contrast echo or CMR confirming complete thrombus resolution before discontinuing anticoagulation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '58-year-old man recovering on day 4 after a large anterior STEMI (treated with proximal LAD DES) with apical akinesis and LVEF 34%.',
    medicalHistory: 'Late-presenting anterior STEMI (6 hours from onset); on aspirin 75 mg, clopidogrel 75 mg, atorvastatin 80 mg, ramipril, bisoprolol, empagliflozin; no AF or bleeding history.',
    clinicalExamination: 'BP 116/72 mmHg, HR 68 bpm, clinically stable, normal neurological examination.',
    clinicalVignette:
      'A 58-year-old man undergoes predischarge echocardiography with ultrasound enhancing agent (contrast) on day 4 after an anterior STEMI (LVEF 34%, apical akinesis, LAD DES). Contrast TTE clearly reveals a 1.6 x 1.2 cm sessile mural thrombus adherent to the akinetic LV apex. Under the 2023 ESC ACS Guidelines and AHA LV Thrombus Scientific Statement, what is the optimal antithrombotic regimen and follow-up duration?',
    investigations: [
      { label: 'Contrast Transthoracic Echo', value: 'Akinetic LV apex, LVEF 34%, well-defined 1.6 x 1.2 cm apical LV mural thrombus', abnormal: true },
      { label: 'Coronary Intervention', value: 'Proximal LAD drug-eluting stent placed 4 days ago (low bleeding risk)', abnormal: false },
    ],
    options: [
      'Continue dual antiplatelet therapy (aspirin + ticagrelor) alone without oral anticoagulation because DAPT dissolves LV mural thrombus',
      'Start lifelong full-dose triple therapy (aspirin + prasugrel + warfarin) indefinitely regardless of thrombus resolution',
      'Initiate THERAPEUTIC ORAL ANTICOAGULATION (VKA [warfarin INR 2.0–3.0] OR DOAC — both reasonable in 2023 ESC ACS Class IIa / AHA statement!) for AT LEAST 3–6 MONTHS alongside a simplified antiplatelet regimen (brief initial triple therapy with aspirin + CLOPIDOGREL [avoiding prasugrel/ticagrelor!] for ~1–4 weeks then OAC + clopidogrel dual therapy + PPI gastroprotection to minimise major bleeding!), and perform REPEAT CONTRAST ECHO OR CARDIAC MRI at 3–6 months to verify COMPLETE THROMBUS RESOLUTION (and assess apical wall motion recovery) BEFORE stopping anticoagulation!',
      'Perform immediate open surgical left ventricular thrombectomy for an uncomplicated sessile 1.6 cm apical thrombus',
      'Administer systemic intravenous alteplase thrombolysis to dissolve the mural thrombus rapidly',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Left ventricular mural thrombus complicates ~5–10% of large anterior STEMIs with apical akinesis/aneurysm (satisfying Virchow\'s triad: apical stasis, endocardial injury, post-MI hypercoagulability!) and carries a ~10–15% risk of devastating cardioembolic stroke if un-anticoagulated! Note that routine non-contrast TTE misses up to ~50% of apical thrombi -> CONTRAST TTE or LATE-GADOLINIUM-ENHANCEMENT CARDIAC MRI (the gold standard!) is essential whenever apical akinesis exists! Key management rules (2023 ESC ACS Guidelines & AHA 2022 LV Thrombus Statement): (1) THERAPEUTIC ORAL ANTICOAGULATION IS MANDATORY (Class IIa/I) for a MINIMUM OF 3–6 MONTHS — historically VKA (warfarin INR 2.0–3.0), with contemporary RCTs/meta-analyses showing full-dose DOACs (apixaban/rivaroxaban) are a reasonable, well-tolerated alternative with similar thrombus resolution and lower bleeding! (2) BLEEDING REDUCTION WITH FRESH DES: Avoid potent P2Y12 inhibitors (prasugrel/ticagrelor) with OAC -> use CLOPIDOGREL + brief aspirin (<=1 week to 1 month depending on ischaemic vs bleeding risk -> then OAC + clopidogrel dual therapy) + mandatory PPI gastroprotection! (3) MANDATORY REPEAT IMAGING (contrast TTE or CMR) at 3–6 MONTHS BEFORE STOPPING OAC: Stop OAC ONLY if thrombus has completely resolved (if thrombus persists or large apical aneurysm remains with high-risk mobility -> extend anticoagulation and re-image)!',
    incorrectOptionExplanations: {
      '0': 'Antiplatelet therapy alone (even potent DAPT) fails to prevent fibrin-rich ventricular chamber thrombosis and leaves a ~10–15% risk of disabling embolic stroke!',
      '1': 'Triple therapy with PRASUGREL + aspirin + warfarin carries an extreme, unacceptable major haemorrhage risk (Class III against prasugrel/ticagrelor in triple therapy!) and is never given lifelong if thrombus resolves.',
      '3': 'Surgical thrombectomy is rarely required (only for recurrent emboli despite therapeutic OAC or concomitant urgent cardiac surgery).',
      '4': 'Systemic thrombolysis for LV mural thrombus risks fragmenting the clot into showering cerebral emboli and causes catastrophic bleeding in a patient on post-PCI antiplatelets!',
    },
    pathophysiology:
      'Anterior STEMI produces apical akinesis (blood stasis), endocardial necrosis (subendothelial collagen exposure), and systemic prothrombotic inflammation (Virchow\'s triad), forming fibrin-rich mural thrombus requiring thrombin/factor Xa anticoagulation.',
    clinicalReasoning:
      'Anterior STEMI + apical akinesis + LV thrombus -> Therapeutic OAC (VKA INR 2–3 or DOAC) >=3–6 months + clopidogrel (brief aspirin 1–4 wk, NO prasugrel/ticagrelor!) + PPI -> Repeat Contrast Echo/CMR at 3–6 months BEFORE stopping OAC!',
    clinicalManagementImplications:
      'Add a PPI immediately whenever combining OAC and antiplatelets, verify time-in-therapeutic-range if using warfarin (or correct renal dosing if DOAC), and re-image the apex at 3 months before deciding on OAC cessation.',
    examinationPearl:
      'Post-Anterior STEMI LV Mural Thrombus: Contrast TTE / CMR (gold standard!) -> Therapeutic OAC (VKA INR 2–3 or DOAC) for >=3–6 MONTHS + clopidogrel (brief aspirin <=1–4 wk, NO prasugrel/ticagrelor!) + PPI -> MUST confirm resolution on repeat Contrast Echo/CMR BEFORE stopping OAC!',
    commonExaminationTrap:
      'Treating LV thrombus with DAPT alone, combining warfarin with ticagrelor/prasugrel, or stopping OAC at 3 months without repeat imaging confirmation.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['echo', 'cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0404',
    batchId: 'phase-7a-batch-09',
    title: 'Abbreviated DAPT in high bleeding risk (ARC-HBR / MASTER DAPT) and ticagrelor monotherapy after 3 months (TWILIGHT)',
    category: 'Acute coronary syndromes',
    subcategory: 'Post-PCI antithrombotic individualisation — high bleeding risk and P2Y12 monotherapy',
    learningObjective: 'Individualise post-PCI DAPT duration using ARC-HBR criteria and landmark trial evidence: abbreviate DAPT to 1 month followed by single antiplatelet therapy in high-bleeding-risk patients (MASTER DAPT, 2023 ESC ACS Class IIb/IIa) and transition to P2Y12 inhibitor (ticagrelor) monotherapy after 3 months of event-free DAPT in non-HBR patients (TWILIGHT, 2023 ESC ACS Class IIa).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '78-year-old man who underwent uncomplicated single-vessel mid-RCA drug-eluting stent PCI for NSTEMI 1 month ago, meeting multiple ARC-HBR high bleeding risk criteria.',
    medicalHistory: 'Prior upper GI peptic ulcer bleed 8 months ago (1 major ARC-HBR criterion!), haemoglobin 10.4 g/dL (major ARC-HBR criterion!), age 78 (minor), eGFR 44 (minor); completely event-free over the first 30 days on aspirin 75 mg + clopidogrel 75 mg + pantoprazole 40 mg.',
    clinicalExamination: 'BP 126/74 mmHg, HR 66 bpm, asymptomatic, stable haemoglobin 10.4 g/dL, no recurrent angina.',
    clinicalVignette:
      'A 78-year-old man with MULTIPLE ARC-HBR major high-bleeding-risk criteria (prior upper GI haemorrhage 8 months ago, haemoglobin 10.4 g/dL, eGFR 44) is now 1 MONTH post-uncomplicated single-vessel mid-RCA biodegradable-polymer DES PCI for NSTEMI and has been completely free of ischaemic or bleeding events on aspirin + clopidogrel + pantoprazole. Based on the MASTER DAPT and TWILIGHT trials and the 2023 ESC ACS / 2025 ACC/AHA ACS Guidelines, what is the evidence-based antithrombotic adjustment?',
    investigations: [
      { label: 'ARC-HBR Bleeding Risk', value: 'HIGH BLEEDING RISK (>=1 major criterion: GI bleed <12 mo + Hb <11 g/dL; plus 2 minor criteria: age >=75 + CKD)', abnormal: true },
      { label: 'Ischaemic Complexity', value: 'Uncomplicated single-vessel mid-RCA modern DES; 30 days event-free', abnormal: false },
    ],
    options: [
      'Escalate from clopidogrel to prasugrel 10 mg daily plus aspirin for a mandatory 24 months regardless of bleeding risk',
      'Maintain dual antiplatelet therapy with aspirin plus ticagrelor for a strict mandatory 12 months because abbreviated DAPT increases stent thrombosis ten-fold with modern DES',
      'Stop ALL antiplatelet therapy completely at 1 month and monitor on pantoprazole alone',
      'ABBREVIATE DAPT AT 1 MONTH AND TRANSITION TO SINGLE ANTIPLATELET THERAPY (preferably P2Y12 inhibitor clopidogrel monotherapy — OR aspirin monotherapy — alongside continued PPI gastroprotection!), supported by MASTER DAPT (which proved 1-month DAPT in ARC-HBR patients was non-inferior for net adverse events and MACE while significantly slashing major/clinically relevant non-major bleeding by ~30%!) and 2023 ESC ACS Guidelines (Class IIb/IIa abbreviation to 1 month in HBR; whereas in lower-bleeding-risk ACS patients event-free at 3 months, TWILIGHT supports dropping aspirin to TICAGRELOR MONOTHERAPY — Class IIa — cutting BARC 2/3/5 bleeding by 44% with zero extra ischaemic harm!)',
      'Replace both aspirin and clopidogrel with low-dose rivaroxaban 2.5 mg twice daily monotherapy at day 30',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'With contemporary thin-strut, biocompatible/biodegradable-polymer drug-eluting stents, rigid one-size-fits-all 12-month DAPT has been replaced by BLEEDING-RISK-TAILORED DE-ESCALATION (2023 ESC ACS & 2025 ACC/AHA ACS Guidelines)! First, identify HIGH BLEEDING RISK objectively via the ARC-HBR consensus (>=1 Major criterion [e.g. OAC use, severe CKD eGFR <30, Hb <11 g/dL, spontaneous bleed <6–12 mo, platelets <100k, active malignancy, liver cirrhosis, prior ICH] OR >=2 Minor criteria [age >=75, eGFR 30–59, Hb 11–12.9, chronic NSAIDs/steroids]). Second, match the landmark trial to the patient: (1) HIGH BLEEDING RISK (ARC-HBR — THIS PATIENT!): MASTER DAPT (NEJM 2021, n=4,579 HBR PCI patients including ~48% ACS!) proved stopping DAPT at 1 MONTH (transitioning to SAPT, predominantly clopidogrel!) was NON-INFERIOR for all-cause death/MI/stroke/major bleeding (NACE) and MACE while SIGNIFICANTLY REDUCING major or clinically relevant non-major bleeding (6.5% vs 9.4%, p<0.001; NNT = 35!)! (2) NON-HBR / HIGH-RISK PCI PATIENTS: TWILIGHT (NEJM 2019, n=7,119, ~65% NSTE-ACS) proved dropping ASPIRIN at 3 MONTHS and continuing TICAGRELOR MONOTHERAPY slashed BARC 2, 3, or 5 bleeding by 44% (4.0% vs 7.1%, HR 0.56, p<0.001!) with ZERO increase in death, MI, or stroke (Class IIa in 2023 ESC ACS & Class I in 2025 ACC/AHA ACS for ticagrelor monotherapy after >=1–3 months DAPT!).',
    incorrectOptionExplanations: {
      '0': 'Prasugrel 10 mg in a 78-year-old (>75 yr requires caution/5 mg!) with prior GI bleeding and Hb 10.4 g/dL would cause catastrophic life-threatening haemorrhage!',
      '1': 'Modern thin-strut DES endothelialise rapidly — MASTER DAPT proved 1-month DAPT in ARC-HBR patients does NOT increase stent thrombosis/MACE while preventing major bleeding!',
      '2': 'Stopping ALL antiplatelets (zero therapy) at 1 month post-DES causes lethal acute stent thrombosis — transition to SINGLE antiplatelet therapy (clopidogrel or aspirin), never zero!',
      '4': 'Low-dose rivaroxaban 2.5 mg BD is NEVER standalone monotherapy after fresh coronary stenting (COMPASS/ATLAS used it ON TOP OF antiplatelet therapy!).',
    },
    pathophysiology:
      'Thin-strut modern drug-eluting stents achieve rapid early re-endothelialisation, shifting the post-PCI risk curve quickly toward haemorrhagic mortality (which carries a mortality hazard comparable to MI!) when dual antiplatelets plus aspirin-induced gastric mucosal COX-1 injury persist in ARC-HBR patients.',
    clinicalReasoning:
      'Post-PCI DAPT tailoring: Default ACS = 12 mo DAPT (aspirin + prasugrel/ticagrelor). Non-HBR event-free at 3 mo -> drop aspirin to TICAGRELOR MONOTHERAPY (TWILIGHT: -44% bleeding, zero extra MACE!). ARC-HBR (>=1 major / >=2 minor criterion) -> 1-MONTH DAPT then SAPT (MASTER DAPT: -30% bleeding, non-inferior MACE!) + PPI!',
    clinicalManagementImplications:
      'Calculate ARC-HBR formally before discharge for every PCI patient, always prescribe PPI gastroprotection with DAPT (Class I in high GI bleed risk), and favour P2Y12 monotherapy (clopidogrel or ticagrelor) over aspirin when abbreviating DAPT.',
    examinationPearl:
      'Modern DAPT abbreviation trials: ARC-HBR (>=1 major: OAC, Hb <11, eGFR <30, recent bleed -> MASTER DAPT) = 1-MONTH DAPT then SAPT (-30% bleeding, non-inferior MACE)! Event-free at 3 mo (TWILIGHT) = Drop aspirin -> TICAGRELOR MONOTHERAPY (-44% BARC 2/3/5 bleeding, zero extra ischaemia)!',
    commonExaminationTrap:
      'Forcing 12 months of potent DAPT in a 78-year-old ARC-HBR patient with recent GI bleed and Hb 10.4 g/dL, or stopping ALL antiplatelets instead of switching to SAPT.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'arc-hbr-2019-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-master-dapt', 'trial-twilight'],
    relatedModuleLinks: ['angiography', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0405',
    batchId: 'phase-7a-batch-09',
    title: 'Ivabradine pharmacology — selective sinoatrial I_f channel inhibition, mandatory sinus rhythm requirement, and visual phosphenes (SHIFT)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Anti-anginal and heart failure pharmacology — ivabradine mechanism and eligibility',
    learningObjective: 'Describe ivabradine\'s selective sinoatrial node I_f ("funny" current) inhibition (pure heart rate reduction with zero drop in BP or contractility), enforce its mandatory sinus rhythm requirement (strictly ineffective in atrial fibrillation), recognise luminous visual phosphenes (retinal I_h blockade), and distinguish its HFrEF indication (SHIFT, HR >=70 bpm) from its chronic angina indication.',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '71-year-old man with chronic stable angina and ischaemic HFrEF (LVEF 32%) whose resting ventricular heart rate remains 88 bpm despite maximally tolerated carvedilol 25 mg twice daily.',
    medicalHistory: 'Persistent atrial fibrillation for 3 years (rate-controlled strategy), ischaemic HFrEF (LVEF 32%), BP 102/64 mmHg; asks whether ivabradine can be added to lower his heart rate without dropping his blood pressure.',
    clinicalExamination: 'BP 102/64 mmHg, HR 88 bpm IRREGULARLY IRREGULAR, lungs clear, no peripheral oedema.',
    clinicalVignette:
      'A 71-year-old man with ischaemic HFrEF (LVEF 32%), stable angina, and low-normal BP (102/64 mmHg) has a resting ventricular heart rate of 88 bpm on maximally tolerated carvedilol. His 12-lead ECG shows PERSISTENT ATRIAL FIBRILLATION without P waves. Should ivabradine 5 mg twice daily be initiated to lower his heart rate?',
    investigations: [
      { label: '12-Lead ECG', value: 'Persistent atrial fibrillation, ventricular rate 88 bpm (NO sinus rhythm!)', abnormal: true },
      { label: 'Haemodynamics & Echo', value: 'BP 102/64 mmHg; LVEF 32%', abnormal: true },
    ],
    options: [
      'YES — ivabradine directly slows AV nodal conduction and is first-line for rate control in persistent atrial fibrillation',
      'YES — ivabradine is indicated in all patients with LVEF <=35% and HR >=70 bpm regardless of underlying cardiac rhythm',
      'YES — ivabradine converts persistent atrial fibrillation back to sinus rhythm via potassium-channel blockade',
      'NO — ivabradine is contraindicated solely because his systolic blood pressure is below 110 mmHg',
      'NO — IVABRADINE IS COMPLETELY INEFFECTIVE (AND CONTRAINDICATED!) IN ATRIAL FIBRILLATION because it selectively blocks the hyperpolarisation-activated cyclic nucleotide-gated I_f ("funny") current EXCLUSIVELY IN THE SINOATRIAL NODE (having ZERO effect on the AV node — and actually slightly INCREASING incident AF in SIGNIFY/SHIFT!); ivabradine is ONLY indicated in patients in SINUS RHYTHM (e.g. symptomatic HFrEF LVEF <=35% with sinus HR >=70 bpm on maximal BB per SHIFT, or second-line anti-anginal in sinus rhythm!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'IVABRADINE is a unique, purely heart-rate-lowering drug that selectively inhibits the hyperpolarisation-activated I_f ("funny" Na+/K+ inward) pacemaker current EXCLUSIVELY IN THE SINOATRIAL NODE — slowing phase 4 spontaneous diastolic depolarisation WITHOUT lowering blood pressure, WITHOUT negative inotropy, and WITHOUT affecting AV nodal conduction! Therefore: (1) MANDATORY SINUS RHYTHM REQUIREMENT: Ivabradine has ZERO effect on ventricular rate in ATRIAL FIBRILLATION or atrial flutter (and meta-analyses of SHIFT/SIGNIFY showed a ~15% relative INCREASE in new-onset AF!) -> NEVER prescribe ivabradine in AF (and STOP it immediately if a patient develops persistent AF! Here, for HFrEF + AF rate control with BP 102/64, consider low-dose DIGOXIN!); (2) PROVEN INDICATIONS (IN SINUS RHYTHM ONLY): (a) HFrEF (LVEF <=35%, NYHA II–IV, SINUS RHYTHM, resting HR >=70 bpm despite maximally tolerated beta-blocker -> SHIFT trial: 18% reduction in CV death or HF hospitalisation, ESC Class IIa!); (b) Second-line anti-anginal in CCS in SINUS RHYTHM (Class IIa in 2024 ESC CCS — note SIGNIFY showed no mortality benefit in CCS without HF and harm with supratherapeutic 10 mg BD doses/verapamil!); (3) CLASSIC SIDE EFFECT: Transient luminous visual phenomena (PHOSPHENES — bright flashes in visual fields due to cross-inhibition of retinal I_h channels, benign and usually self-limiting); (4) AVOID combining with strong CYP3A4 inhibitors OR diltiazem/verapamil (excessive bradycardia + CYP3A4 elevation of ivabradine!).',
    incorrectOptionExplanations: {
      '0': 'Ivabradine acts EXCLUSIVELY on the SA node I_f current and has ZERO AV nodal blocking effect — it does NOT slow ventricular rate in atrial fibrillation!',
      '1': 'SHIFT explicitly enrolled patients in SINUS RHYTHM ONLY (HR >=70 bpm); ivabradine does not work in atrial fibrillation.',
      '2': 'Ivabradine has no class III/I antiarrhythmic properties and slightly INCREASES (not terminates) atrial fibrillation!',
      '3': 'Ivabradine is completely BP-NEUTRAL (it does NOT lower blood pressure at all — which is actually its main advantage in low-BP SINUS RHYTHM patients!); the sole reason it is contraindicated here is ATRIAL FIBRILLATION!',
    },
    pathophysiology:
      'I_f channels govern spontaneous phase 4 depolarisation solely in sinoatrial nodal pacemaker cells (with structurally homologous I_h channels in retinal photoreceptors explaining phosphenes); during AF, chaotic atrial impulses bypass the SA node and are filtered exclusively by the AV node.',
    clinicalReasoning:
      'Ivabradine board checklist: (1) Mechanism = SA node I_f ("funny" current) blocker -> pure HR lowering, BP-neutral, zero negative inotropy; (2) MUST BE IN SINUS RHYTHM (useless in AF -> use digoxin instead for low-BP HFrEF+AF!); (3) SHIFT trial = HFrEF LVEF <=35% + sinus HR >=70 bpm; (4) Side effect = visual PHOSPHENES (retinal I_h)!',
    clinicalManagementImplications:
      'Always confirm sinus rhythm on a 12-lead ECG before initiating or renewing ivabradine; for rate control in this low-BP HFrEF patient with persistent AF (HR 88 bpm), consider adding low-dose digoxin (targeting trough 0.5–0.9 ng/mL) or considering rhythm control / AF ablation.',
    examinationPearl:
      'Ivabradine (SHIFT trial): Selective SA node I_f ("funny") current blocker -> BP-neutral, pure HR drop, side effect = visual PHOSPHENES (retinal I_h)! MANDATORY SINUS RHYTHM ONLY (ZERO effect on AV node in AF — STOP if AF develops!) and AVOID verapamil/diltiazem!',
    commonExaminationTrap:
      'Prescribing ivabradine for rate control in atrial fibrillation, or thinking ivabradine lowers blood pressure.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-shift'],
    relatedModuleLinks: ['ecg', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0406',
    batchId: 'phase-7a-batch-09',
    title: 'Coronary CT angiography CAD-RADS 2.0 interpretation — intermediate stenosis (CAD-RADS 3), high-risk plaque (HRP), and CT-FFR',
    category: 'Chronic coronary syndromes',
    subcategory: 'Coronary CT angiography — CAD-RADS 2.0 classification and plaque modifiers',
    learningObjective: 'Interpret CAD-RADS 2.0 coronary CT angiography categories (CAD-RADS 3 = 50–69% moderate stenosis -> functional assessment via CT-FFR or stress imaging, plus aggressive preventive therapy), recognise the 4 high-risk plaque (HRP) features (positive remodelling, low-attenuation plaque <30 HU, spotty calcification, napkin-ring sign), and integrate SCOT-HEART / ADVANCE evidence.',
    difficulty: 'Advanced',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '57-year-old woman with moderate pretest probability atypical exertional chest discomfort referred for first-line coronary CT angiography.',
    medicalHistory: 'Hypertension, hyperlipidaemia (LDL-C 3.6 mmol/L, not yet on statin), non-smoker, normal resting ECG and LVEF 62%.',
    clinicalExamination: 'BP 134/78 mmHg, HR 64 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 57-year-old woman undergoes coronary CT angiography (CCTA) for exertional chest discomfort. The report reads: "CAD-RADS 3 / P2 / HRP — moderate 60% luminal stenosis in the mid-LAD with non-calcified plaque demonstrating positive remodelling, low-attenuation lipid core (22 HU), and napkin-ring sign; mild <25% plaque in LCx and RCA; total plaque burden moderate (P2)." Under the 2022 SCCT/ACC/AHA CAD-RADS 2.0 Consensus and 2024 ESC CCS Guidelines, what is the most appropriate next management step?',
    investigations: [
      { label: 'CCTA CAD-RADS 2.0 Grade', value: 'CAD-RADS 3 (50–69% moderate mid-LAD stenosis) / P2 (moderate plaque burden) / HRP (High-Risk Plaque present!)', abnormal: true },
      { label: 'High-Risk Plaque Features', value: 'Positive outward remodelling + low-attenuation core (<30 HU) + napkin-ring sign', abnormal: true },
    ],
    options: [
      'Initiate intensive PREVENTIVE PHARMACOTHERAPY IMMEDIATELY (high-intensity statin targeting LDL-C <1.4 mmol/L + aspirin + anti-anginal therapy — SCOT-HEART showed CCTA-guided preventive therapy slashed 5-year CHD death/non-fatal MI by 41%, especially with high-risk vulnerable plaque!) AND perform FUNCTIONAL ISCHAEMIA ASSESSMENT (such as non-invasive CT-FFR [ADVANCE registry] or stress imaging — standard CAD-RADS 3 recommendation to determine if the 60% mid-LAD stenosis is flow-limiting before committing to invasive angiography/PCI!)',
      'Proceed straight to emergency same-day PCI without functional assessment or preventive statin therapy because every 60% stenosis on CCTA mandates stenting',
      'Reassure her that 60% stenosis is non-obstructive and defer statin therapy because her 10-year SCORE2 risk is low',
      'Repeat coronary CT angiography in 3 months to check if the napkin-ring plaque has calcified',
      'Treat with 12 months of dual antiplatelet therapy plus therapeutic rivaroxaban 20 mg daily for stable CAD-RADS 3 plaque',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CAD-RADS 2.0 (2022 SCCT/ACC/AHA/ACR Consensus) standardises CCTA reporting AND links every category directly to evidence-based management! Key CAD-RADS tiers: (1) CAD-RADS 0 (0%): No plaque -> look for non-cardiac causes; (2) CAD-RADS 1–2 (1–49%): Non-obstructive CAD -> start preventive therapy (statin/lifestyle); (3) CAD-RADS 3 (50–69% moderate stenosis — THIS PATIENT!): CONSIDER FUNCTIONAL ASSESSMENT (CT-FFR [proven in the ADVANCE Registry to safely avoid ~65% of unnecessary invasive angiograms when CT-FFR >0.80!] OR stress imaging: stress echo/CMR/PET/SPECT!) PLUS aggressive preventive & anti-anginal therapy! (4) CAD-RADS 4A (70–99% 1–2 vessels): Invasive angiography OR functional testing; (5) CAD-RADS 4B (>=50% Left Main OR >=70% 3-vessel CAD) & CAD-RADS 5 (100% total occlusion): Invasive coronary angiography recommended! Crucial CAD-RADS 2.0 modifiers: (a) PLAQUE BURDEN (P1 mild to P4 extensive — guides statin/preventive intensity!); (b) MODIFIER "HRP" (HIGH-RISK / VULNERABLE PLAQUE — requires >=2 of 4 CT features: POSITIVE REMODELLING, LOW-ATTENUATION PLAQUE <30 HU [necrotic lipid core], SPOTTY CALCIFICATION, and NAPKIN-RING SIGN [low-HU core surrounded by higher-HU rim] -> strongly predicts future ACS/MI, demanding IMMEDIATE aggressive high-intensity statin + preventive therapy, echoing SCOT-HEART 5-year 41% MI/CHD death reduction!)!',
    incorrectOptionExplanations: {
      '1': 'Over half of visually 50–69% (CAD-RADS 3) stenoses on CCTA are NOT haemodynamically flow-limiting (FFR >0.80); functional testing (CT-FFR or stress imaging) prevents futile invasive angiography and unnecessary stenting!',
      '2': 'Documented coronary atherosclerosis with moderate 60% stenosis + High-Risk Plaque (HRP) on CCTA establishes ASCVD immediately (very high risk -> high-intensity statin targeting LDL-C <1.4 mmol/L!), superseding primary prevention SCORE2!',
      '3': 'Serial short-interval CCTA (3 months) exposes the patient to unnecessary radiation/contrast without clinical utility.',
      '4': 'Stable chronic CAD-RADS 3 without PCI/ACS or AF does NOT warrant DAPT or full-dose rivaroxaban 20 mg daily (excess major bleeding).',
    },
    pathophysiology:
      'Outward positive remodelling, a <30 HU lipid-rich necrotic core, spotty microcalcifications, and a napkin-ring rim signify thin-cap fibroatheroma vulnerable to rupture; intensive statin therapy thickens the fibrous cap and delipidates/stabilises the plaque.',
    clinicalReasoning:
      'CCTA CAD-RADS 3 (50–69%) + HRP (positive remodelling, <30 HU, spotty Ca2+, napkin-ring) -> (1) Immediate intensive preventive therapy (high-intensity statin + aspirin + anti-anginal — SCOT-HEART!); (2) Functional assessment (CT-FFR [ADVANCE] or stress imaging) before invasive angiography!',
    clinicalManagementImplications:
      'Order CT-FFR (if available from the existing CCTA dataset without extra radiation/contrast!) or functional stress imaging; proceed to invasive angiography only if CT-FFR <=0.80 (high-risk ischaemia) or refractory angina despite optimal medical therapy.',
    examinationPearl:
      'CAD-RADS 2.0 board essentials: CAD-RADS 3 (50–69%) -> Functional test (CT-FFR [ADVANCE] or stress imaging) + intensive preventive therapy! CAD-RADS 4B (LM >=50% or 3VD >=70%) -> Invasive angiography! 4 High-Risk Plaque (HRP) CT features = Positive remodelling, Low attenuation (<30 HU), Spotty calcium, Napkin-ring sign!',
    commonExaminationTrap:
      'Sending every CAD-RADS 3 (50–69%) lesion directly to PCI without functional assessment, or forgetting that CCTA-proven atherosclerosis mandates high-intensity statin therapy regardless of SCORE2.',
    guidelineIds: [
      { id: 'scct-acc-aha-2022-cadrads2', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['study-scot-heart-5yr', 'study-advance-registry-2019'],
    relatedModuleLinks: ['ct', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0407',
    batchId: 'phase-7a-batch-09',
    title: 'Revascularisation in ischaemic cardiomyopathy (LVEF <=35%) — contrasting REVIVED-BCIS2 (PCI neutral) versus STICHES (CABG 10-year survival benefit)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Ischaemic cardiomyopathy — PCI vs CABG revascularisation trials',
    learningObjective: 'Synthesise REVIVED-BCIS2 (PCI added to OMT in severe ischaemic LV dysfunction LVEF <=35% with viable myocardium did NOT reduce death, HF hospitalisation, or improve LVEF!) versus STICH/STICHES (CABG reduced 10-year all-cause and cardiovascular mortality in surgical candidates with LVEF <=35% and multivessel CAD), guiding Heart Team therapy under the 2024 ESC CCS Guidelines.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '66-year-old man with chronic ischaemic HFrEF (LVEF 28%, NYHA Class II, NO angina!) and extensive three-vessel CAD plus viable myocardium on cardiac MRI.',
    medicalHistory: 'Prior non-ST-elevation MI 4 years ago; currently asymptomatic for angina (CCS Class 0) on optimised quadruple GDMT (ARNI, bisoprolol, eplerenone, dapagliflozin) + ICD; good surgical candidate (STS 1.8%).',
    clinicalExamination: 'BP 116/70 mmHg, HR 64 bpm, euvolaemic, lungs clear.',
    clinicalVignette:
      'A 66-year-old low-surgical-risk man with chronic ischaemic cardiomyopathy (LVEF 28%, NYHA Class II, ZERO angina!) optimised on full quadruple GDMT has extensive 3-vessel CAD (proximal LAD, LCx, RCA; normal left main) and 6 viable dysfunctional segments on stress CMR. He asks whether multivessel PCI will improve his survival and recover his LVEF just as effectively as CABG. Based on the REVIVED-BCIS2 (NEJM 2022) and STICHES (10-year) trials and the 2024 ESC CCS Guidelines, what is the accurate evidence-based recommendation?',
    investigations: [
      { label: 'Coronary Anatomy & LVEF', value: 'Severe 3-vessel CAD (normal LM), LVEF 28%, ZERO angina, low surgical risk (STS 1.8%)', abnormal: true },
      { label: 'Cardiac MRI Viability', value: '6 viable hypokinetic segments (<25% LGE transmurality)', abnormal: true },
    ],
    options: [
      'Multivessel PCI is Class I preferred over CABG in angina-free ischaemic HFrEF because REVIVED-BCIS2 proved PCI doubled LVEF and cut mortality by 35%',
      'In surgical candidates with multivessel CAD and severe LV systolic dysfunction (LVEF <=35%), CABG PLUS OMT IS CLASS I RECOMMENDED OVER OMT ALONE to improve long-term survival (based on STICHES 10-year follow-up: 7% absolute mortality reduction, HR 0.84, NNT = 14!) — whereas in REVIVED-BCIS2 (NEJM 2022), MULTIVESSEL PCI ADDED TO OMT IN ANGINA-FREE ISCHAEMIC HFrEF WITH VIABLE MYOCARDIUM FAILED TO REDUCE ALL-CAUSE DEATH OR HF HOSPITALISATION (37.2% vs 38.0%, HR 0.99, p=0.96!) AND FAILED TO IMPROVE LVEF AT 6 OR 12 MONTHS! Therefore, PCI is NOT recommended solely to improve prognosis/LVEF in angina-free ischaemic HFrEF (reserved as a Heart Team alternative ONLY if inoperable/prohibitive surgical risk or refractory angina!)',
      'Neither CABG nor PCI offers any survival benefit in LVEF <=35% with 3-vessel CAD; surgical revascularisation is Class III contraindicated',
      'Presence of >=4 viable segments on CMR guarantees >15% LVEF recovery after PCI in REVIVED-BCIS2',
      'Discontinue quadruple GDMT immediately after CABG because surgical revascularisation cures ischaemic cardiomyopathy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'One of the most paradigm-shifting trial contrasts in modern cardiology is STICHES (CABG) vs REVIVED-BCIS2 (PCI) in chronic ischaemic LV dysfunction (LVEF <=35%)! (1) STICH / STICHES (NEJM 2011 & 2016 — 10-year follow-up, n=1,212 patients with LVEF <=35% & CAD amenable to CABG): Despite early perioperative hazard, by 10 years CABG + OMT SIGNIFICANTLY REDUCED ALL-CAUSE MORTALITY by 7% absolute (58.9% vs 66.1%, HR 0.84, p=0.02; NNT = 14!) and CV mortality by 9% (HR 0.79) -> establishing CABG + OMT as CLASS I (Level B) in surgical candidates with LVEF <=35% and multivessel CAD in the 2024 ESC CCS Guidelines! (2) REVIVED-BCIS2 (NEJM 2022, n=700 patients with LVEF <=35%, extensive CAD [BCIS-JS >=6], AND >=4 VIABLE dysfunctional myocardial segments on CMR/DSE, predominantly angina-free on modern GDMT!): Multivessel PCI + OMT showed ZERO reduction in all-cause death or HF hospitalisation at 3.4 years (37.2% vs 38.0%, HR 0.99, p=0.96!), ZERO improvement in LVEF at 6 or 12 months, and NO sustained QoL gain at 24 months — AND viability extent did NOT interact with PCI benefit (only scar burden predicted outcomes)! Consequently, 2024 ESC CCS Guidelines state: (a) In surgically eligible patients with multivessel CAD & LVEF <=35% -> CABG is CLASS I! (b) PCI should NOT be performed merely to "wake up hibernating myocardium" or improve survival in angina-free ischaemic HFrEF — reserve PCI for patients who are inoperable/high surgical risk (Class IIb) or have limiting angina/acute coronary syndrome!',
    incorrectOptionExplanations: {
      '0': 'This is the EXACT OPPOSITE of REVIVED-BCIS2 (NEJM 2022), which was completely neutral on death/HF hospitalisation (HR 0.99) AND showed ZERO LVEF gain with PCI over modern OMT!',
      '2': 'STICHES 10-year follow-up proved a clear 7% absolute survival benefit (HR 0.84, NNT = 14) for CABG + OMT in surgical candidates with LVEF <=35% and multivessel CAD (Class I in 2024 ESC CCS!).',
      '3': 'REVIVED-BCIS2 specifically enrolled patients WITH >=4 viable segments — yet PCI still produced ZERO incremental LVEF recovery over OMT (and myocardial scar burden, not viability, predicted prognosis)!',
      '4': 'Lifelong quadruple HFrEF GDMT remains strictly Class I mandatory even after complete surgical revascularisation.',
    },
    pathophysiology:
      'CABG bypasses long proximal atherosclerotic segments ("surgical collateralisation") protecting against future fatal plaque rupture and ventricular arrhythmias across diffuse vessels, whereas focal PCI in non-anginal ischaemic HFrEF neither prevents remote plaque rupture nor improves LVEF beyond modern quadruple GDMT.',
    clinicalReasoning:
      'Ischaemic HFrEF (LVEF <=35%) + 3VD + Angina-Free: Surgical candidate -> CABG + OMT = CLASS I (STICHES 10-yr survival HR 0.84, NNT 14)! Multivessel PCI -> NEUTRAL on death/HF/LVEF even with viable myocardium (REVIVED-BCIS2, HR 0.99!) -> Do NOT perform PCI purely for LVEF/prognosis!',
    clinicalManagementImplications:
      'Present to the Heart Team: offer CABG + continued quadruple GDMT given low surgical risk (STS 1.8%) and severe 3VD, avoiding reflex "viability-driven" multivessel PCI.',
    examinationPearl:
      'Ischaemic HFrEF (LVEF <=35%, 3VD, no angina): CABG + OMT = CLASS I for 10-year survival (STICHES: HR 0.84, NNT 14)! Multivessel PCI + OMT = COMPLETELY NEUTRAL on death, HF hospitalisation, AND LVEF despite viable myocardium (REVIVED-BCIS2: HR 0.99)!',
    commonExaminationTrap:
      'Assuming viable myocardium on CMR proves PCI will improve LVEF and survival in angina-free ischaemic HFrEF (directly refuted by REVIVED-BCIS2!).',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-revived-bcis2'],
    relatedModuleLinks: ['cmr', 'angiography', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0408',
    batchId: 'phase-7a-batch-09',
    title: 'SGLT2 inhibitors across the full heart failure LVEF spectrum — benign early eGFR dip and euglycaemic ketoacidosis sick-day rules',
    category: 'Heart failure',
    subcategory: 'Foundational heart failure therapy — SGLT2 inhibitors across HFrEF, HFmrEF, and HFpEF',
    learningObjective: 'Prescribe SGLT2 inhibitors (dapagliflozin or empagliflozin) as Class I (Level A) therapy across the ENTIRE heart failure LVEF spectrum (HFrEF, HFmrEF, and HFpEF) irrespective of diabetes status, correctly interpret the expected benign haemodynamic early eGFR dip (<30% drop -> DO NOT STOP!), and counsel patients on sick-day pauses to prevent euglycaemic diabetic ketoacidosis.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '72-year-old non-diabetic woman with symptomatic HFpEF (LVEF 58%, NYHA Class II, prior HF admission) started on empagliflozin 10 mg daily 3 weeks ago.',
    medicalHistory: 'Hypertension, atrial fibrillation, Stage 3a CKD (baseline eGFR 52 mL/min/1.73 m^2), NO diabetes mellitus (HbA1c 5.6%).',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, feeling less dyspnoeic, clinically euvolaemic, no symptoms of hypovolaemia or UTI.',
    clinicalVignette:
      'A 72-year-old non-diabetic woman with HFpEF (LVEF 58%) started empagliflozin 10 mg daily 3 weeks ago (Class I in 2023 ESC HF Update based on EMPEROR-Preserved & DELIVER). Routine blood tests at week 3 show her eGFR dipped modestly from 52 to 46 mL/min/1.73 m^2 (-11.5% drop; creatinine 106 -> 118 micromol/L), while serum potassium is 4.3 mmol/L and she feels clinically improved and euvolaemic. What explains this early eGFR dip and what is the correct action?',
    investigations: [
      { label: 'Renal Function (Week 3 SGLT2i)', value: 'eGFR dipped 52 -> 46 mL/min/1.73 m^2 (-11.5% drop; well below 30% concern threshold); K+ 4.3 mmol/L', abnormal: true },
      { label: 'Clinical & Glycaemic Status', value: 'Euvolaemic, feeling improved; non-diabetic (HbA1c 5.6%)', abnormal: false },
    ],
    options: [
      'Discontinue empagliflozin permanently because any drop in eGFR after starting an SGLT2 inhibitor signifies irreversible acute tubular necrosis',
      'Stop empagliflozin because SGLT2 inhibitors are only approved for patients with type 2 diabetes mellitus and LVEF <40%',
      'CONTINUE EMPAGLIFLOZIN 10 mg DAILY WITHOUT INTERRUPTION! An acute modest eGFR dip of ~3–5 mL/min (typically <20–30%) within the first 2–4 weeks of SGLT2i initiation is an EXPECTED, BENIGN, REVERSIBLE HAEMODYNAMIC EFFECT (restoration of tubuloglomerular feedback -> afferent arteriolar vasoconstriction reducing harmful intraglomerular hyperfiltration!) that predicts LONG-TERM NEPHROPROTECTION (slower chronic eGFR decline and fewer renal/HF events across DAPA-HF, EMPEROR-Reduced, EMPEROR-Preserved, and DELIVER — Class I, Level A across the ENTIRE LVEF spectrum regardless of diabetes!)',
      'Cut empagliflozin dose to 2.5 mg every other day and stop her ACE inhibitor permanently',
      'Order an urgent renal biopsy for suspected SGLT2i-induced acute interstitial nephritis',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'SGLT2 inhibitors (DAPAGLIFLOZIN and EMPAGLIFLOZIN) are the ONLY drug class carrying a CLASS I, LEVEL A recommendation across the ENTIRE HEART FAILURE LVEF SPECTRUM (HFrEF [DAPA-HF, EMPEROR-Reduced], HFmrEF, AND HFpEF [EMPEROR-Preserved, DELIVER]) — completely INDEPENDENT OF TYPE 2 DIABETES STATUS (2023 ESC HF Update)! Moreover, they powerfully slow chronic CKD progression (DAPA-CKD, EMPA-KIDNEY; can be initiated down to eGFR 20 mL/min/1.73 m^2!). One of the most common clinical pitfalls is panicking over the EXPECTED EARLY "eGFR DIP" during the first 2–4 weeks: blocking proximal tubular Na+/glucose reabsorption increases distal NaCl delivery to the macula densa -> restoring adenosine-mediated TUBULOGLOMERULAR FEEDBACK -> constricting the afferent glomerular arteriole -> lowering destructive intraglomerular pressure -> causing a transient, reversible ~3–6 mL/min (<20–30%) dip in eGFR! Crucially, in trial analyses, patients with this initial <30% eGFR dip STILL enjoyed full long-term renoprotection and mortality/HF reduction — DO NOT STOP the SGLT2 inhibitor unless eGFR drops >30% OR overt hypovolaemia/AKI/sepsis develops! Important patient counselling: (1) Practice "SICK-DAY RULES" (temporarily pause SGLT2i during acute severe vomiting/diarrhoea, prolonged fasting, major surgery >=3 days prior, or critical illness — especially in T2DM — to prevent EUGLYCAEMIC DIABETIC KETOACIDOSIS!); (2) Perineal hygiene for mild genital mycotic infections; (3) Contraindicated in Type 1 diabetes (high DKA risk!).',
    incorrectOptionExplanations: {
      '0': 'An 11.5% eGFR dip (52 -> 46) at week 3 is a classic benign reversible haemodynamic tubuloglomerular feedback response (NOT tubular necrosis!) — stopping empagliflozin robs her of Class I HFpEF and nephroprotection!',
      '1': 'DAPA-HF, EMPEROR-Reduced, EMPEROR-Preserved, and DELIVER proved identical ~20–25% reductions in CV death/HF hospitalisation in NON-DIABETIC patients AND across LVEF >40–50% (Class I, Level A in 2023 ESC HF Update)!',
      '3': 'SGLT2i for HF is a fixed simple once-daily dose (10 mg empagliflozin or 10 mg dapagliflozin) — do NOT arbitrarily cut doses or stop protective RAASi for an expected 11.5% dip!',
      '4': 'A tiny benign 11.5% haemodynamic dip with clear urine and clinical improvement never warrants a renal biopsy.',
    },
    pathophysiology:
      'SGLT2 inhibition increases macula densa sodium delivery, restoring tubuloglomerular feedback and afferent arteriolar tone; intraglomerular pressure falls (causing a mild transient reversible eGFR dip) while dramatically slowing long-term nephron sclerosis.',
    clinicalReasoning:
      'SGLT2i (dapagliflozin/empagliflozin 10 mg OD): Class I (Level A) across ALL HF (HFrEF + HFmrEF + HFpEF) regardless of diabetes! Week 2–4 eGFR dip <30% (here -11.5%) = BENIGN haemodynamic tubuloglomerular feedback -> CONTINUE! Teach sick-day pause rules (prevent euglycaemic DKA) & avoid in T1DM!',
    clinicalManagementImplications:
      'Reassure patient and primary care clinicians against premature cessation for <30% early eGFR dips, gently adjust loop diuretics only if signs of volume depletion appear, and provide written sick-day/perioperative pause instructions.',
    examinationPearl:
      'SGLT2 inhibitors (DAPA-HF, EMPEROR-Reduced, EMPEROR-Preserved, DELIVER): Class I (Level A) across HFrEF, HFmrEF, AND HFpEF independent of diabetes! Early <30% eGFR dip at weeks 2–4 = BENIGN tubuloglomerular feedback (afferent vasoconstriction) -> DO NOT STOP! Pause on sick days / 3 days pre-op (euglycaemic DKA risk)!',
    commonExaminationTrap:
      'Stopping an SGLT2 inhibitor because of a benign 10–15% early haemodynamic eGFR dip, or thinking they only work in diabetic HFrEF.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
      { id: 'acc-2023-hfpef-ecdp', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-dapa-hf', 'trial-emperor-reduced', 'trial-emperor-preserved'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0409',
    batchId: 'phase-7a-batch-09',
    title: 'Non-steroidal MRA finerenone in HFmrEF and HFpEF (FINEARTS-HF trial) versus steroidal spironolactone in TOPCAT',
    category: 'Heart failure',
    subcategory: 'HFmrEF and HFpEF pharmacotherapy — finerenone (FINEARTS-HF)',
    learningObjective: 'Interpret the landmark FINEARTS-HF trial (NEJM 2024) proving that the selective non-steroidal mineralocorticoid receptor antagonist finerenone significantly reduces total worsening heart failure events and CV death across HFmrEF and HFpEF (LVEF >=40%), independently of baseline SGLT2i use, while monitoring serum potassium.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old man with symptomatic HFpEF (LVEF 54%, NYHA Class II–III) and two recent outpatient IV diuretic visits despite empagliflozin 10 mg daily and oral furosemide.',
    medicalHistory: 'Hypertension, chronic atrial fibrillation, BMI 27 kg/m^2, eGFR 58 mL/min/1.73 m^2, serum potassium 4.2 mmol/L, NT-proBNP 1,120 pg/mL.',
    clinicalExamination: 'BP 134/78 mmHg, HR 72 bpm, mild ankle oedema, clear lungs.',
    clinicalVignette:
      'A 74-year-old man with symptomatic HFpEF (LVEF 54%, eGFR 58 mL/min/1.73 m^2, K+ 4.2 mmol/L, NT-proBNP 1,120 pg/mL) continues to have recurrent worsening heart failure episodes despite empagliflozin 10 mg daily and loop diuretics. Based on the landmark FINEARTS-HF trial (NEJM 2024), which second disease-modifying drug class has now achieved a definitively positive primary endpoint in HFmrEF/HFpEF (LVEF >=40%) on top of background SGLT2 inhibitor therapy?',
    investigations: [
      { label: 'HFpEF Phenotype', value: 'LVEF 54%, NT-proBNP 1,120 pg/mL, recurrent worsening HF on empagliflozin + loop diuretic', abnormal: true },
      { label: 'Renal & Potassium', value: 'eGFR 58 mL/min/1.73 m^2, K+ 4.2 mmol/L', abnormal: false },
    ],
    options: [
      'Verapamil 240 mg daily to slow diastolic filling and reduce HF hospitalisations',
      'Oral isosorbide mononitrate 120 mg daily (proven to improve activity levels in NEAT-HFpEF)',
      'Sildenafil 20 mg three times daily (proven to boost peak VO2 in RELAX)',
      'FINERENONE (selective non-steroidal mineralocorticoid receptor antagonist — proven in FINEARTS-HF [NEJM 2024, n=6,001 patients with LVEF >=40%!] to significantly reduce total worsening HF events and CV death by 16% [rate ratio 0.84, p=0.007!], driven by an 18% reduction in worsening HF events, with consistent efficacy regardless of LVEF [40–60%+] OR concurrent SGLT2 inhibitor use, zero gynaecomastia, and a manageable hyperkalaemia risk requiring K+/eGFR monitoring!)',
      'Ivabradine 7.5 mg twice daily (proven to reduce HFpEF mortality in EDIFY)',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'For years, mineralocorticoid receptor antagonism in HFpEF remained controversial because the legacy steroidal MRA trial TOPCAT (spironolactone) missed its overall primary endpoint (p=0.14) due to notorious regional/adherence irregularities in Russia/Georgia despite clear benefit in the Americas! The landmark FINEARTS-HF randomised trial (NEJM 2024, n=6,001 patients across HFmrEF and HFpEF with LVEF >=40% and elevated natriuretic peptides!) definitively resolved this question: FINERENONE (a selective NON-STEROIDAL MRA with balanced cardiac/renal tissue distribution and zero anti-androgenic gynaecomastia!) SIGNIFICANTLY REDUCED the primary endpoint of TOTAL WORSENING HF EVENTS AND CARDIOVASCULAR DEATH by 16% (rate ratio 0.84, 95% CI 0.74–0.95, p=0.007 — driven by an 18% reduction in total worsening HF events, RR 0.82!), improved KCCQ symptom score, worked consistently across ALL LVEF strata (>=40%, including >=60%!) AND on top of background SGLT2 inhibitors (making SGLT2i + Finerenone the emerging dual foundational pillars of HFmrEF/HFpEF, alongside GLP-1/GIP RAs in obesity-HFpEF!). Safety monitoring: Finerenone increased hyperkalaemia (K+ >6.0 mmol/L in 3.0% vs 1.4%) while HALVING hypokalaemia (4.4% vs 9.7%) -> monitor K+ and eGFR at 1 month and periodically (do not start if K+ >5.0 or eGFR <25)!',
    incorrectOptionExplanations: {
      '0': 'Verapamil has no proven outcome benefit in HFpEF.',
      '1': 'In the NEAT-HFpEF trial, isosorbide mononitrate actually REDUCED daily physical activity levels compared with placebo (harmful/ineffective in HFpEF!).',
      '2': 'In the RELAX trial, sildenafil failed to improve peak VO2, 6MWD, or clinical status in HFpEF.',
      '4': 'In EDIFY, ivabradine failed to improve E/e\', 6MWD, or NT-proBNP in HFpEF (and this patient is in atrial fibrillation anyway!).',
    },
    pathophysiology:
      'Aldosterone-mediated mineralocorticoid receptor overactivation drives myocardial interstitial fibrosis, microvascular inflammation, cardiomyocyte stiffening, and renal sodium retention in HFmrEF/HFpEF; non-steroidal finerenone selectively blocks these pathways without sex-steroid receptor side effects.',
    clinicalReasoning:
      'HFmrEF/HFpEF (LVEF >=40%) pharmacotherapy pillars: (1) SGLT2 inhibitor (EMPEROR-Preserved / DELIVER — Class I); (2) Non-steroidal MRA FINERENONE (FINEARTS-HF 2024: RR 0.84 total worsening HF/CV death, works across LVEF >=40% & on top of SGLT2i, watch K+!); (3) GLP-1/GIP RA if BMI >=30 (STEP-HFpEF / SUMMIT)!',
    clinicalManagementImplications:
      'Verify K+ <=5.0 mmol/L and eGFR >=25 mL/min/1.73 m^2 before initiating finerenone (20 mg OD if eGFR <60 -> 40 mg OD if eGFR >=60 in FINEARTS-HF dosing) and recheck potassium and creatinine in 4 weeks.',
    examinationPearl:
      'FINEARTS-HF (NEJM 2024): Non-steroidal MRA FINERENONE in HFmrEF/HFpEF (LVEF >=40%) significantly cut total worsening HF events & CV death by 16% (RR 0.84, p=0.007) — consistent across LVEF >=60% AND on top of SGLT2i! Zero gynaecomastia; monitor K+ (3.0% vs 1.4% K+ >6.0)!',
    commonExaminationTrap:
      'Assuming no MRA has ever met its primary endpoint in HFpEF (outdated pre-FINEARTS-HF thinking!), or recommending nitrates/sildenafil (which failed in NEAT-HFpEF & RELAX!).',
    guidelineIds: [
      { id: 'acc-2023-hfpef-ecdp', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-finearts-hf', 'trial-emperor-preserved'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0410',
    batchId: 'phase-7a-batch-09',
    title: 'Incretin-based therapy (semaglutide STEP-HFpEF and tirzepatide SUMMIT) in obesity-related HFpEF',
    category: 'Heart failure',
    subcategory: 'Obesity-related HFpEF — GLP-1 and dual GIP/GLP-1 receptor agonists',
    learningObjective: 'Apply landmark STEP-HFpEF (semaglutide) and SUMMIT (tirzepatide) trial evidence in obesity-related HFpEF (BMI >=30 kg/m^2, LVEF >=50%) demonstrating substantial reductions in body weight, CRP, KCCQ symptoms, 6-minute walk distance, and worsening heart failure events (SUMMIT HR 0.62).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '61-year-old woman with obesity-related HFpEF (BMI 38 kg/m^2, LVEF 60%, NYHA Class III) suffering severe exertional limitation and reduced quality of life despite dapagliflozin 10 mg daily and loop diuretics.',
    medicalHistory: 'Class II obesity (BMI 38 kg/m^2), hypertension, obstructive sleep apnoea (on CPAP), NO diabetes mellitus (HbA1c 5.8%), elevated hs-CRP 6.4 mg/L.',
    clinicalExamination: 'BP 132/76 mmHg, HR 76 bpm, BMI 38 kg/m^2, KCCQ Clinical Summary Score 48/100, 6-minute walk distance 285 m.',
    clinicalVignette:
      'A 61-year-old non-diabetic woman with obesity-related HFpEF (BMI 38 kg/m^2, LVEF 60%, KCCQ 48, hs-CRP 6.4 mg/L) remains severely limited despite dapagliflozin and diuretic optimisation. Based on the landmark STEP-HFpEF (semaglutide) and SUMMIT (tirzepatide) randomised trials, what specific targeted pharmacotherapy addresses the core obesity-inflammatory pathophysiology and reduces both HF symptoms AND worsening HF events?',
    investigations: [
      { label: 'Obesity-HFpEF Profile', value: 'BMI 38 kg/m^2, LVEF 60%, KCCQ-CSS 48/100, 6MWD 285 m, hs-CRP 6.4 mg/L (non-diabetic)', abnormal: true },
      { label: 'Current Therapy', value: 'Dapagliflozin 10 mg daily + furosemide 40 mg daily + BP control', abnormal: false },
    ],
    options: [
      'Incretin-based therapies (semaglutide/tirzepatide) are effective only in patients with type 2 diabetes mellitus and HbA1c >8%',
      'Start phentermine-topiramate as the Class I proven morbidity-reducing agent in HFpEF',
      'Prescribe high-dose oral digoxin and atenolol to treat obesity-related HFpEF',
      'Avoid GLP-1/GIP receptor agonists in HFpEF because they increase worsening heart failure hospitalisations',
      'Initiate a weekly INCRETIN-BASED THERAPY — SEMAGLUTIDE 2.4 mg weekly (GLP-1 RA: proven in STEP-HFpEF in non-diabetic obesity-HFpEF to improve KCCQ-CSS by +7.8 points, weight by -10.7%, 6MWD by +20.3 m, and slash hs-CRP by ~43%!) OR TIRZEPATIDE up to 15 mg weekly (dual GIP/GLP-1 RA: proven in the outcome-powered SUMMIT trial [NEJM 2024] to cut CV death or worsening HF events by 38% [HR 0.62, p=0.026!] AND improve KCCQ-CSS by +6.9 points, weight by -11.6%, and 6MWD by +18.3 m — independently of diabetes status!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Over 60–80% of contemporary HFpEF patients have the OBESITY-RELATED HFpEF PHENOTYPE — driven by epicardial/visceral adipose expansion, systemic pro-inflammatory cytokines (high hs-CRP), plasma volume expansion, pericardial restraint, and skeletal muscle steatosis! Two landmark NEJM trials transformed obesity-HFpEF management (even WITHOUT diabetes!): (1) STEP-HFpEF (NEJM 2023, non-diabetic BMI >=30 & LVEF >=45%) & STEP-HFpEF DM (2024): Weekly subcutaneous SEMAGLUTIDE 2.4 mg achieved massive placebo-corrected gains in KCCQ-CSS (+7.8 points!), body weight (-10.7%), 6-minute walk distance (+20.3 m), hs-CRP (-43%!), AND lowered NT-proBNP despite weight loss (proving direct decongestive/anti-inflammatory unloading!) + fewer adjudicated HF events in pooled analyses! (2) SUMMIT (NEJM 2024, n=731 patients with BMI >=30 & LVEF >=50%, powered specifically for hard clinical outcomes!): Weekly dual GIP/GLP-1 agonist TIRZEPATIDE significantly REDUCED the primary hard outcome of CV DEATH OR WORSENING HEART FAILURE EVENTS by 38% (9.9% vs 15.3%, HR 0.62, p=0.026!) alongside +6.9 KCCQ points, +18.3 m 6MWD, and -11.6% body weight! (Note: Contrast with HFrEF, where older small liraglutide trials [FIGHT/LIVE] raised mild heart rate/safety concerns in advanced HFrEF -> strongest proven HF benefit of semaglutide/tirzepatide is in OBESITY-HFpEF, while SELECT also proved 20% MACE reduction in non-diabetic overweight/obese ASCVD!)',
    incorrectOptionExplanations: {
      '0': 'STEP-HFpEF enrolled EXCLUSIVELY NON-DIABETIC patients, and ~50% of SUMMIT patients were non-diabetic — efficacy was completely independent of diabetes status!',
      '1': 'Sympathomimetic phentermine raises heart rate/BP and has zero proven HFpEF outcome benefit (avoid sympathomimetic anorectics in CVD!).',
      '2': 'Digoxin and routine beta-blockers (in the absence of AF/ischaemia) do NOT improve outcomes in HFpEF (and beta-blockers can worsen chronotropic incompetence in HFpEF!).',
      '3': 'SUMMIT (HR 0.62) and pooled STEP-HFpEF/SELECT analyses proved the exact opposite: semaglutide and tirzepatide dramatically REDUCE worsening HF events in obesity-HFpEF!',
    },
    pathophysiology:
      'Visceral and epicardial adiposity drive chronic systemic inflammation (elevated hs-CRP), aldosterone secretion, volume overload, and mechanical pericardial constraint in HFpEF; GLP-1 and dual GIP/GLP-1 receptor agonists induce substantial weight loss, direct epicardial fat/inflammation reduction, and haemodynamic unloading.',
    clinicalReasoning:
      'Obesity-HFpEF (BMI >=30, LVEF >=50%, diabetic or non-diabetic) -> Add weekly SEMAGLUTIDE (STEP-HFpEF: +7.8 KCCQ, -43% CRP, +20 m 6MWD) or TIRZEPATIDE (SUMMIT: -38% worsening HF/CV death [HR 0.62] + KCCQ/6MWD gains) on top of SGLT2i!',
    clinicalManagementImplications:
      'Titrate semaglutide or tirzepatide slowly to minimise GI side effects (nausea/constipation), encourage resistance exercise and adequate protein intake to preserve lean muscle mass, and anticipate lowering loop diuretic doses as weight and congestion decline.',
    examinationPearl:
      'Obesity-Related HFpEF (BMI >=30, LVEF >=50%, even NON-DIABETIC!): SEMAGLUTIDE (STEP-HFpEF: +7.8 KCCQ, +20 m 6MWD, -43% CRP!) and TIRZEPATIDE (SUMMIT 2024: -38% worsening HF/CV death [HR 0.62] + KCCQ/6MWD gains!) are transformative disease-modifying therapies!',
    commonExaminationTrap:
      'Restricting semaglutide/tirzepatide solely to diabetic patients or prescribing beta-blockers/digoxin for sinus-rhythm obesity-HFpEF.',
    guidelineIds: [
      { id: 'acc-2023-hfpef-ecdp', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-step-hfpef', 'trial-summit', 'trial-select'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0411',
    batchId: 'phase-7a-batch-09',
    title: 'Spot urinary sodium-guided loop diuretic titration and sequential nephron blockade in acute decompensated heart failure',
    category: 'Heart failure',
    subcategory: 'Acute decompensated heart failure — diuretic resistance and natriuresis-guided protocol',
    learningObjective: 'Use early 2-hour post-IV loop diuretic spot urinary sodium (<50–70 mmol/L) and 6-hour urine output (<100–150 mL/h) to detect diuretic resistance immediately, rapidly double IV loop diuretic doses, and add sequential nephron blockade (thiazide/metolazone, IV acetazolamide [ADVOR], or SGLT2i) per the 2021/2023 ESC HF diuretic algorithm.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '73-year-old man admitted with severe acute decompensated HFrEF (LVEF 26%, pitting oedema to thighs, JVP 16 cm H2O, orthopnoea, home furosemide 80 mg twice daily).',
    medicalHistory: 'Chronic ischaemic HFrEF, Stage 3b CKD (eGFR 38 mL/min/1.73 m^2), taking oral furosemide 80 mg BD at home; admitted warm-and-wet (BP 122/74 mmHg, warm extremities, lactate 1.2 mmol/L).',
    clinicalExamination: 'BP 122/74 mmHg, HR 86 bpm, JVP 16 cm H2O, bibasilar rales, severe leg oedema, warm limbs.',
    clinicalVignette:
      'A 73-year-old warm-and-wet man on chronic home oral furosemide 80 mg twice daily is admitted with florid acute decompensated heart failure and receives an initial bolus of IV furosemide 80 mg. Per the ESC/HFA acute heart failure diuretic protocol, a spot urine sample collected 2 hours after the IV bolus returns a urinary sodium concentration of 32 mmol/L (<50–70 mmol/L) with hourly urine output averaging only 55 mL/hour over the first 4 hours. What is the Class I/evidence-based next step?',
    investigations: [
      { label: '2-Hour Spot Urinary Sodium', value: '32 mmol/L (unsatisfactory natriuresis: <50–70 mmol/L threshold!)', abnormal: true },
      { label: 'Urine Output & Perfusion', value: '55 mL/h (<100–150 mL/h target); warm-and-wet (BP 122/74, lactate 1.2 mmol/L)', abnormal: true },
    ],
    options: [
      'RECOGNISE INADEQUATE NATRIURETIC RESPONSE IMMEDIATELY (spot urine Na+ <50–70 mmol/L at 2 hours and urine output <100–150 mL/h — note his initial IV dose 80 mg was TOO LOW because IV starting dose should be 1–2x his total daily oral dose [>=160 mg]!), IMMEDIATELY DOUBLE THE IV LOOP DIURETIC DOSE (e.g. to 160 mg IV bolus, rechecking 2-hour urine Na+!), and if natriuresis remains inadequate despite high-dose IV loop diuretics, ADD SEQUENTIAL NEPHRON BLOCKADE (a thiazide/thiazide-like diuretic such as metolazone/hydrochlorothiazide [CLOROTIC], IV ACETAZOLAMIDE 500 mg daily [ADVOR — +46% higher complete decongestion!], and/or early SGLT2 inhibitor — monitoring K+ and Mg2+ closely!)',
      'Wait 48 hours on the exact same IV furosemide 80 mg dose because it takes 2 full days to judge loop diuretic response',
      'Start intravenous dobutamine and noradrenaline immediately despite warm perfusion, BP 122/74 mmHg, and normal lactate 1.2 mmol/L',
      'Stop all diuretics immediately and perform emergent isolated ultrafiltration as first-line treatment before trying dose doubling or thiazides',
      'Give 2 litres of 0.9% intravenous saline to flush the kidneys and increase urine output',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Residual congestion at discharge is the #1 predictor of 30-day HF readmission and death, yet traditional care wastes 24–48 hours waiting for daily weights to detect loop diuretic resistance! The 2021 ESC HF Guidelines & HFA Position Statement (validated by the ENACT-HF & PUSH-AHF trials!) champion RAPID NATRIURESIS-GUIDED DIURETIC ESCALATION: (1) INITIAL IV DOSE: For loop-diuretic-naive patients give 20–40 mg IV furosemide; for patients ALREADY ON CHRONIC ORAL LOOP DIURETICS (here 160 mg/day oral -> poor gut absorption + rightward-shifted dose-response curve!), start with AT LEAST 1–2x THE TOTAL DAILY ORAL DOSE IV (so >=160 mg IV here — 80 mg IV was underdosed!); (2) EARLY 2-HOUR CHECK: Measure SPOT URINARY SODIUM AT 2 HOURS (satisfactory response = >50–70 mmol/L!) and urine output over 6 hours (satisfactory = >100–150 mL/h!). (3) IF UNSATISFACTORY (<50–70 mmol/L or <100–150 mL/h -> THIS PATIENT at 32 mmol/L & 55 mL/h!): IMMEDIATELY DOUBLE THE IV LOOP DIURETIC DOSE (up to ceiling dose ~200–250 mg IV bolus q8–12h) and recheck 2-hour urine Na+! (4) SEQUENTIAL NEPHRON BLOCKADE: If still resistant despite high-dose loop diuretics (distal tubular hypertrophy/compensatory Na+ reabsorption!), add a SECOND NEPHRON-SEGMENT BLOCKER: thiazide/metolazone (distal convoluted tubule — CLOROTIC trial, watch closely for severe hypokalaemia/hyponatraemia!), IV ACETAZOLAMIDE 500 mg OD for 3 days (proximal tubule — ADVOR trial: 42.2% vs 30.5% complete decongestion at day 3!), and early SGLT2 inhibitor (EMPULSE)! Note: Inotropes (dobutamine) are strictly Class III in warm-and-wet normotensive AHF without hypoperfusion!',
    incorrectOptionExplanations: {
      '1': 'Waiting 48 hours with spot urine Na+ 32 mmol/L guarantees prolonged refractory congestion and longer hospitalisation — the entire power of 2-hour spot urine Na+ is IMMEDIATE dose escalation!',
      '2': 'Inotropes (dobutamine) are CLASS III (HARM — increased arrhythmias and mortality!) in warm-and-wet normotensive AHF with normal perfusion/lactate 1.2!',
      '3': 'CARRESS-HF proved routine ultrafiltration caused WORSE renal function and more adverse events than stepped pharmacological diuretic escalation (reserve RRT/UF strictly for refractory oliguric diuretic failure)!',
      '4': 'Infusing 2 L of 0.9% NaCl into a severely volume-overloaded AHF patient (JVP 16 cm H2O, bibasilar rales) precipitates acute flash pulmonary oedema!',
    },
    pathophysiology:
      'Chronic loop diuretic exposure triggers compensatory proximal and distal tubular sodium avidity (distal nephron hypertrophy) and shifts the loop diuretic sigmoidal dose-response curve rightward, requiring higher single bolus doses to breach the natriuretic threshold plus multi-segment blockade.',
    clinicalReasoning:
      'Warm-and-wet AHF diuretic algorithm (ESC/HFA): Initial IV furosemide = 1–2x chronic daily oral dose -> Check 2-hour SPOT URINE Na+ (<50–70 mmol/L = poor!) & 6-h UOP (<100–150 mL/h = poor!) -> Immediately DOUBLE IV loop dose -> Add SEQUENTIAL NEPHRON BLOCKADE (thiazide/metolazone, IV acetazolamide [ADVOR], SGLT2i)! NO inotropes if warm!',
    clinicalManagementImplications:
      'Monitor serum potassium, magnesium, and sodium daily during sequential nephron blockade (metolazone/thiazide combinations cause dramatic kaliuresis), and continue foundational GDMT during decongestion unless shock/severe AKI supervenes.',
    examinationPearl:
      'ESC/HFA AHF Diuretic Protocol: Start IV furosemide at 1–2x daily oral dose -> Check 2-HOUR SPOT URINARY SODIUM! Satisfactory = >50–70 mmol/L (and UOP >100–150 mL/h). If <50–70 mmol/L -> Immediately DOUBLE IV loop dose -> Add sequential nephron blockade (thiazide/metolazone or IV acetazolamide [ADVOR])!',
    commonExaminationTrap:
      'Waiting 24–48 hours before doubling an underdosed IV loop diuretic, or starting dobutamine in a warm-and-wet normotensive patient.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-strong-hf'],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0412',
    batchId: 'phase-7a-batch-09',
    title: 'Non-biopsy diagnostic algorithm for transthyretin cardiac amyloidosis (ATTR-CM) — mandatory AL light-chain exclusion before bone scintigraphy',
    category: 'Cardiomyopathies',
    subcategory: 'Infiltrative cardiomyopathies — ATTR vs AL cardiac amyloidosis diagnostic pathway',
    learningObjective: 'Execute the mandatory non-biopsy diagnostic algorithm for ATTR cardiac amyloidosis: ALWAYS perform serum free light chain (sFLC) ratio plus serum AND urine protein electrophoresis with immunofixation (SPEP/UPEP + IFE) FIRST to rule out AL amyloidosis before interpreting Grade 2–3 Tc-99m DPD/PYP/HMDP bone scintigraphy as diagnostic of ATTR-CM, then sequence the TTR gene and initiate disease-modifying therapy (tafamidis ATTR-ACT / vutrisiran HELIOS-B).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '76-year-old man with bilateral carpal tunnel syndrome (operated 6 years ago), lumbar spinal stenosis, and new HFpEF with concentric LV thickening (16 mm) and low-normal ECG limb-lead voltages.',
    medicalHistory: 'Spontaneous distal biceps tendon rupture ("Popeye sign"), bilateral carpal tunnel release, HFpEF (LVEF 54%), echocardiographic apical-sparing longitudinal strain ("cherry-on-top" bullseye pattern).',
    clinicalExamination: 'BP 112/70 mmHg, HR 74 bpm, elevated JVP, mild ankle oedema, Popeye sign in right biceps.',
    clinicalVignette:
      'A 76-year-old man with bilateral carpal tunnel syndrome, Popeye biceps tendon rupture, and concentric LV thickening (16 mm) with apical-sparing GLS ("cherry-on-top") undergoes a Tc-99m pyrophosphate (PYP) nuclear bone scintigraphy scan, which demonstrates intense Perugini Grade 3 myocardial uptake (heart > rib uptake). Before making a definitive non-biopsy diagnosis of transthyretin cardiac amyloidosis (ATTR-CM) and initiating tafamidis, which laboratory workup is ABSOLUTELY MANDATORY?',
    investigations: [
      { label: 'Echo & Clinical Red Flags', value: '16 mm LV wall thickness, apical-sparing GLS ("cherry-on-top"), bilateral carpal tunnel, biceps tendon rupture', abnormal: true },
      { label: 'Tc-99m PYP Scintigraphy', value: 'Perugini Grade 3 diffuse myocardial uptake (confirmed on SPECT — not blood pool)', abnormal: true },
    ],
    options: [
      'No further laboratory testing is required because Perugini Grade 3 Tc-99m PYP myocardial uptake is 100% specific for ATTR-CM on its own',
      'MANDATORY MONOCLONAL PROTEIN SCREENING TO EXCLUDE AL LIGHT-CHAIN AMYLOIDOSIS — specifically ALL THREE TESTS: (1) SERUM FREE LIGHT CHAIN (kappa/lambda) ASSAY, (2) SERUM IMMUNOFIXATION ELECTROPHORESIS (SIFE), AND (3) URINE IMMUNOFIXATION ELECTROPHORESIS (UIFE) (because up to 20–40% of AL cardiac amyloidosis patients ALSO show false-positive Grade 2–3 PYP/DPD cardiac uptake, and missing haematologic emergency AL amyloidosis is rapidly fatal without chemotherapy!) — ONLY when ALL THREE monoclonal tests are completely negative does Grade 2–3 SPECT-confirmed PYP/DPD uptake establish ATTR-CM without biopsy (>99% specificity!), followed by TTR GENE SEQUENCING (wild-type vs hereditary) and disease-modifying therapy (tafamidis [ATTR-ACT] or vutrisiran [HELIOS-B])!',
      'Order a standard serum protein electrophoresis (SPEP) alone without immunofixation or free light chains',
      'Perform immediate abdominal fat pad biopsy in all cases before ordering any blood or urine tests',
      'Start high-dose beta-blocker and digoxin immediately as first-line disease-modifying therapy for cardiac amyloidosis',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'The single deadliest diagnostic trap in cardiac amyloidosis is calling a positive Grade 2–3 Tc-99m PYP/DPD/HMDP bone scan "ATTR cardiac amyloidosis" WITHOUT FIRST EXCLUDING AL LIGHT-CHAIN AMYLOIDOSIS! Why? Up to ~20–40% of patients with AL cardiac amyloidosis exhibit strong Perugini Grade 2–3 cardiac uptake on bone scintigraphy — yet untreated AL amyloidosis has a median survival of ONLY 6–12 MONTHS (haematologic emergency requiring immediate daratumumab-CyBorD plasma-cell chemotherapy, NOT tafamidis!)! Under BOTH the 2023 ESC Cardiomyopathies Guidelines and the ASNC/SCMR Amyloidosis Consensus, the non-biopsy ATTR-CM pathway achieves ~99–100% specificity ONLY when ALL THREE criteria are met simultaneously: (1) Perugini Grade 2 or 3 myocardial uptake CONFIRMED ON SPECT (to exclude false-positive LV blood-pool activity on planar views!); AND (2) COMPLETE ABSENCE OF A MONOCLONAL PROTEIN using ALL THREE mandatory assays (>99% sensitivity for AL): SERUM FREE LIGHT CHAINS (kappa/lambda ratio) + SERUM IMMUNOFIXATION (SIFE) + URINE IMMUNOFIXATION (UIFE)! (Standard SPEP alone misses ~20–30% of AL amyloidosis!) If ANY monoclonal protein is detected -> DO NOT diagnose ATTR non-invasively -> refer urgently to haematology & perform TISSUE BIOPSY (fat pad/bone marrow -> endomyocardial biopsy with mass spectrometry)! Once ATTR-CM is confirmed -> ALWAYS sequence the TTR gene (even in 80-year-olds — ~10% have hereditary ATTRv requiring family cascade testing!) and initiate TTR stabiliser TAFAMIDIS (ATTR-ACT: -30% all-cause death!) or acoramidis or RNAi silencer VUTRISIRAN (HELIOS-B 2024: -28% death/CV events)!',
    incorrectOptionExplanations: {
      '0': 'Grade 2–3 PYP/DPD uptake WITHOUT excluding monoclonal protein has ONLY ~70–80% specificity because AL amyloidosis frequently lights up Grade 2–3 on bone scans!',
      '2': 'Plain SPEP alone misses up to 25–30% of AL amyloidosis cases (small light-chain clones!) — ALL THREE tests (sFLC + SIFE + UIFE) are strictly mandatory!',
      '3': 'Fat pad aspirate has very poor sensitivity (~15%) in wild-type ATTR-CM (though ~70–80% in AL); blood/urine monoclonal screening MUST come first!',
      '4': 'Digoxin binds directly to amyloid fibrils causing severe toxicity even at normal serum levels (Class III avoid!), and high-dose beta-blockers/ACEi are poorly tolerated due to fixed stroke volume and autonomic hypotension in cardiac amyloidosis!',
    },
    pathophysiology:
      'Transthyretin tetramer dissociation produces insoluble amyloid fibrils depositing in the myocardium, carpal tunnel, lumbar ligamentum flavum, and biceps tendon; bone tracers bind microcalcifications associated with amyloid fibrils (predominantly ATTR, but also ~20–40% of AL!).',
    clinicalReasoning:
      'Red flags (carpal tunnel + Popeye sign + LVH + apical-sparing GLS) -> Non-biopsy ATTR-CM rule = Grade 2–3 SPECT-confirmed PYP/DPD uptake + NEGATIVE ALL THREE AL TESTS (sFLC + SIFE + UIFE)! Any abnormal light chain -> Haematology + Tissue Biopsy! Confirmed ATTR -> TTR genetics + Tafamidis (ATTR-ACT) / Vutrisiran (HELIOS-B)!',
    clinicalManagementImplications:
      'Avoid digoxin and non-DHP CCBs (bind amyloid fibrils -> toxicity/heart block!), anticoagulate ALL cardiac amyloidosis patients with AF REGARDLESS of CHA2DS2-VA score (extreme atrial electromechanical standstill & LAA thrombus risk!), and sequence TTR in every confirmed ATTR-CM patient.',
    examinationPearl:
      'Non-biopsy ATTR-CM diagnosis requires BOTH: (1) SPECT-confirmed Grade 2–3 PYP/DPD uptake AND (2) ALL THREE AL tests NEGATIVE (serum FLC + serum IFE + urine IFE — plain SPEP misses ~25% of AL!)! Confirmed ATTR -> ALWAYS do TTR genetics + Tafamidis (ATTR-ACT) / Vutrisiran (HELIOS-B)! Avoid digoxin & anticoagulate ALL AF regardless of CHA2DS2-VA!',
    commonExaminationTrap:
      'Diagnosing ATTR-CM from a positive PYP/DPD scan without checking sFLC + SIFE + UIFE, or ordering SPEP alone without immunofixation and free light chains.',
    guidelineIds: [
      { id: 'asnc-scmr-2019-amyloidosis-imaging', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-attr-act', 'trial-helios-b'],
    relatedModuleLinks: ['imaging', 'echo', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0413',
    batchId: 'phase-7a-batch-09',
    title: 'Lamin A/C (LMNA) cardiomyopathy — malignant conduction/arrhythmic phenotype and primary prevention ICD despite LVEF >35%',
    category: 'Cardiomyopathies',
    subcategory: 'Genetic dilated/arrhythmogenic cardiomyopathy — LMNA high-risk SCD stratification',
    learningObjective: 'Recognise Lamin A/C (LMNA) cardiomyopathy (early AV conduction block, atrial fibrillation, frequent ventricular arrhythmias, and high sudden cardiac death risk BEFORE severe LV systolic dysfunction develops) and apply the 2023 ESC Cardiomyopathies / 2022 ESC VA-SCD high-risk genotype rule recommending primary prevention ICD EVEN WHEN LVEF IS >35% (when 5-year LMNA risk score >=10% plus risk factors such as NSVT, LVEF <50%, or AV block).',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '42-year-old man presenting with new second-degree Mobitz Type I/II AV block, paroxysmal atrial fibrillation, and mildly reduced LVEF of 44%.',
    medicalHistory: 'Father died suddenly at age 46 after pacemaker implantation for complete heart block; older brother has dilated cardiomyopathy; normal coronary CT angiogram.',
    clinicalExamination: 'BP 118/72 mmHg, HR 50 bpm, mild proximal limb-girdle skeletal muscle weakness (mildly elevated CK 420 U/L), clear lungs.',
    clinicalVignette:
      'A 42-year-old man with a strong autosomal-dominant family history of young pacemaker implantation and sudden death presents with progressive AV conduction block (Mobitz II, PR 260 ms), paroxysmal AF, mildly reduced LVEF of 44%, septal mid-wall LGE on CMR, and two 8-beat runs of non-sustained VT on Holter. Genetic panel confirms a pathogenic truncating (non-missense) LMNA (Lamin A/C) variant, yielding a calculated 5-year LMNA malignant ventricular arrhythmia risk of 26% (>=10%). Under the 2023 ESC Cardiomyopathies and 2022 ESC VA/SCD Guidelines, what device should be implanted?',
    investigations: [
      { label: 'ECG, Holter & CMR', value: 'Mobitz II AV block, PR 260 ms, paroxysmal AF, runs of NSVT, LVEF 44%, basal septal mid-wall LGE', abnormal: true },
      { label: 'Genetics & Risk Score', value: 'Pathogenic truncating (non-missense) LMNA variant; 5-year LMNA-risk VTA score = 26% (>=10% threshold!)', abnormal: true },
    ],
    options: [
      'Implant a standard dual-chamber permanent pacemaker ONLY because his LVEF is 44% (>35% conventional ICD cut-off)',
      'Defer all device therapy and observe on beta-blocker alone until LVEF drops below 35%',
      'Implant a PRIMARY PREVENTION ICD (dual-chamber ICD or CRT-D if high ventricular pacing is anticipated! — CLASS IIa, Level B in 2023 ESC Cardiomyopathies & 2022 ESC VA/SCD Guidelines!) EVEN THOUGH LVEF IS 44% (>35%), because LMNA (along with FLNC, RBM20, PLN, DSP, and TMEM43!) is a HIGH-RISK MALIGNANT ARRHYTHMIC GENOTYPE in which lethal VT/VF frequently strikes BEFORE LVEF reaches <=35% (especially with 5-year LMNA risk >=10% + NSVT, LVEF <50%, AV block, male sex, or non-missense mutation — and if a pacemaker is indicated for AV block in LMNA, ALWAYS implant an ICD/CRT-D rather than a simple pacemaker!)',
      'Implant a subcutaneous ICD (S-ICD) exclusively so no transvenous leads are placed despite Mobitz II AV block',
      'Recommend intensive competitive marathon training to raise his LVEF from 44% to >55%',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'One of the biggest paradigm shifts in the 2022 ESC VA/SCD and 2023 ESC Cardiomyopathies Guidelines is moving AWAY from a blind "LVEF <=35% only" ICD rule toward GENOTYPE-SPECIFIC SCD RISK STRATIFICATION! Certain high-risk dilated/non-dilated LV cardiomyopathy genotypes — classically LMNA (Lamin A/C — nuclear envelope protein, often with mild CK rise/Emery-Dreifuss or limb-girdle skeletal myopathy!), FLNC (filamin C), DSP (desmoplakin), PLN (phospholamban), RBM20, and TMEM43 — carry an extraordinarily high rate of sudden arrhythmic death LONG BEFORE LVEF falls to <=35%! LMNA hallmark triad: (1) Early progressive AV CONDUCTION BLOCK (1st -> 2nd -> 3rd degree) + early ATRIAL FIBRILLATION in young/middle-aged adults; (2) Mid-wall septal LGE & mildly reduced LVEF (40–50%); (3) High malignant VT/VF rate! Under 2023 ESC Cardiomyopathies & 2022 ESC VA/SCD Guidelines: Primary prevention ICD is CLASS IIa (Level B) in LMNA carriers EVEN WITH LVEF >35% when the validated 5-year LMNA-risk VTA score is >=10% AND a manifest cardiac phenotype is present (NSVT, LVEF <50%, or AV conduction delay — note the 5 score predictors: male sex, non-missense/truncating mutation, AV block, NSVT, and LVEF <45%!). Crucially, NEVER implant a simple pacemaker alone in an LMNA patient needing pacing for AV block — implant a transvenous ICD (or CRT-D if high RV pacing burden is expected!) because pacemaker-only LMNA patients still die suddenly of VT/VF (just like his father at age 46!)! Also avoid high-intensity competitive sports in LMNA (accelerates systolic decline and arrhythmias!).',
    incorrectOptionExplanations: {
      '0': 'Implanting a pacemaker ONLY in an LMNA patient with AV block, NSVT, and LVEF 44% leaves him unprotected from lethal VT/VF (the exact tragedy that befell his father at age 46!) — an ICD/CRT-D is required!',
      '1': 'Waiting for LVEF <=35% in malignant genotypes like LMNA, FLNC, or PLN misses ~40–50% of sudden cardiac deaths occurring at LVEF 36–50%!',
      '3': 'He has Mobitz Type II AV block requiring BRADYCARDIA PACING — a subcutaneous ICD (S-ICD) cannot provide chronic bradycardia pacing and is contraindicated!',
      '4': 'High-intensity competitive exercise is CONTRAINDICATED (Class III) in LMNA cardiomyopathy because mechanical nuclear-envelope stress accelerates progression to LV failure and sudden death (just like ARVC)!',
    },
    pathophysiology:
      'Pathogenic LMNA variants disrupt the nuclear lamina of cardiomyocytes and His-Purkinje cells, causing premature nuclear fragility, septal replacement fibrosis (AV block + mid-wall LGE), and early re-entrant ventricular arrhythmias well before global LVEF reaches <=35%.',
    clinicalReasoning:
      'Young adult + AV block + early AF + NSVT + mildly reduced LVEF (44%) + family SCD + truncating LMNA variant (5-yr score >=10%) -> Implant TRANSVENOUS ICD / CRT-D NOW despite LVEF >35% (2023 ESC Class IIa)! NEVER implant pacemaker-only or S-ICD, and restrict high-intensity exercise!',
    clinicalManagementImplications:
      'Consider CRT-D directly (given Mobitz II AV block predicting high RV pacing + LVEF 44%!), start foundational HFrEF/HFmrEF GDMT, restrict high-intensity endurance sports, and perform cascade LMNA genetic testing for all first-degree relatives.',
    examinationPearl:
      'LMNA (Lamin A/C) Cardiomyopathy board classic: Early AV block + early AF + mild CK rise + septal LGE + malignant VT/VF BEFORE LVEF <=35%! Implant ICD/CRT-D even if LVEF >35% when 5-yr LMNA risk >=10% (+ NSVT / LVEF <50% / AV block)! NEVER put a simple pacemaker alone in LMNA, and AVOID high-intensity sports!',
    commonExaminationTrap:
      'Applying the generic LVEF <=35% cutoff and implanting a standard pacemaker alone in an LMNA carrier with Mobitz II AV block and LVEF 44%.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'cmr', 'guidelines'],
  }),
];
