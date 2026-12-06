/**
 * Phase 7A General Cardiology Question Bank — Batch 12A (GC-0551 to GC-0563)
 * Categories: Acute coronary syndromes (4), Chronic coronary syndromes (3),
 * Heart failure (2), Cardiomyopathies (4).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_12A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0551',
    batchId: 'phase-7a-batch-12',
    title: 'Immediate vs staged complete revascularisation in STEMI with multivessel disease (COMPLETE / MULTISTARS AMI)',
    category: 'Acute coronary syndromes',
    subcategory: 'Multivessel PCI timing in haemodynamically stable STEMI',
    learningObjective: 'Distinguish multivessel PCI in haemodynamically STABLE STEMI (complete revascularisation recommended during index procedure or within 45 days — COMPLETE / MULTISTARS AMI) from STEMI with cardiogenic shock (culprit-only index PCI — CULPRIT-SHOCK).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '60-year-old man undergoing successful primary PCI of an acutely occluded proximal RCA for inferior STEMI.',
    medicalHistory: 'Hypertension and smoking; haemodynamically stable (BP 126/74 mmHg, Killip class I) after RCA stenting.',
    clinicalExamination: 'Pain-free post-RCA PCI, BP 126/74 mmHg, HR 70 bpm, clear lung fields.',
    clinicalVignette:
      'A 60-year-old man in Killip class I (BP 126/74 mmHg, no cardiogenic shock) undergoes uncomplicated primary PCI of a totally occluded proximal right coronary artery for acute inferior STEMI with restoration of TIMI 3 flow. Angiography also reveals a discrete, non-calcified 85% stenosis in the mid-left anterior descending artery (non-culprit lesion). Under the 2023 ESC ACS guidelines and 2025 ACC/AHA ACS guidelines (COMPLETE and MULTISTARS AMI trials), what is the optimal management of this severe non-culprit LAD stenosis?',
    investigations: [
      { label: 'Coronary Angiography', value: 'Culprit proximal RCA stented (TIMI 3); non-culprit discrete 85% mid-LAD stenosis; Killip I', abnormal: true },
    ],
    options: [
      'Complete revascularisation of the non-culprit 85% LAD stenosis (either immediately during the index procedure or staged within 45 days, Class I, Level A) to reduce cardiovascular death and recurrent myocardial infarction',
      'Leave the 85% non-culprit LAD lesion strictly untreated medically regardless of angina because CULPRIT-SHOCK proved non-culprit PCI is harmful in all STEMI patients',
      'Perform routine optical coherence tomography-guided thrombectomy of the non-culprit LAD without stenting',
      'Wait at least 12 months before reassessing the non-culprit LAD lesion',
      'Administer intravenous tenecteplase immediately after primary PCI to dissolve non-culprit plaque',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In haemodynamically STABLE STEMI patients (WITHOUT cardiogenic shock) who have significant non-culprit multivessel coronary artery disease, the COMPLETE trial (4,041 patients) demonstrated a 26% reduction in CV death or MI with complete revascularisation versus culprit-only PCI, and MULTISTARS AMI confirmed immediate non-culprit PCI was non-inferior/superior for composite events compared with staged PCI at 19–45 days. Accordingly, the 2023 ESC ACS guidelines recommend complete revascularisation either during the index PCI or within 45 days as Class I, Level A (and angiographic severity suffices in STEMI, whereas physiology-guided non-culprit PCI showed mixed results in FLOWER-MI). By contrast, culprit-only index PCI (CULPRIT-SHOCK) applies strictly to CARDIOGENIC SHOCK.',
    incorrectOptionExplanations: {
      '1': 'CULPRIT-SHOCK enrolled ONLY cardiogenic shock patients; in stable STEMI, COMPLETE proved major CV death/MI reduction with complete revascularisation.',
      '2': 'Thrombectomy without stenting does not treat a fixed 85% atherosclerotic stenosis.',
      '3': 'Delaying complete revascularisation for 12 months exposes the patient to early non-culprit plaque events within the first weeks post-STEMI.',
      '4': 'Fibrinolysis after successful primary PCI is contraindicated and causes major haemorrhage.',
    },
    pathophysiology:
      'Acute STEMI triggers systemic pro-inflammatory and prothrombotic activation that destabilizes vulnerable non-culprit thin-cap fibroatheromas across the coronary tree.',
    clinicalReasoning:
      'Stable Killip I STEMI + severe 85% non-culprit mid-LAD stenosis -> 2023 ESC ACS Class I, Level A complete revascularisation (index or staged ≤45 days; COMPLETE / MULTISTARS AMI).',
    clinicalManagementImplications:
      'Choose index vs staged within 45 days based on contrast load, lesion complexity, clinical stability, and renal function.',
    examinationPearl:
      'Multivessel STEMI Contrast Rule: Stable STEMI -> COMPLETE Revascularisation (index or ≤45 days) = Class I, Level A (COMPLETE / MULTISTARS AMI)! STEMI + Cardiogenic Shock -> CULPRIT-ONLY Index PCI = Class I (CULPRIT-SHOCK)!',
    commonExaminationTrap:
      'Confusing CULPRIT-SHOCK (cardiogenic shock only) with stable multivessel STEMI (where complete revascularisation is Class I).',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0552',
    batchId: 'phase-7a-batch-12',
    title: 'Post-MI left ventricular thrombus: anticoagulation choice and duration (vitamin K antagonist vs DOAC)',
    category: 'Acute coronary syndromes',
    subcategory: 'Left ventricular mural thrombus after anterior STEMI',
    learningObjective: 'Manage acute post-anterior-STEMI left ventricular apical thrombus with therapeutic oral anticoagulation for 3–6 months (guided by repeat CMR/contrast echocardiography), recognizing both VKA and contemporary DOAC guideline positioning alongside antiplatelet de-escalation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old man 4 days after a late-presenting anterior STEMI treated with proximal LAD DES.',
    medicalHistory: 'LVEF 34% with apical akinesia; currently on aspirin, ticagrelor, ramipril, bisoprolol, and atorvastatin.',
    clinicalExamination: 'BP 116/72 mmHg, HR 68 bpm, no neurological deficit.',
    clinicalVignette:
      'Four days after primary PCI (DES) of a proximal LAD occlusion for late-presenting anterior STEMI, a 58-year-old man undergoes contrast transthoracic echocardiography showing apical akinesia (LVEF 34%) and a mobile 16 × 12 mm mural thrombus adherent to the LV apex. He has no prior atrial fibrillation and low bleeding risk. Under the 2023 ESC ACS guidelines and 2022 AHA Scientific Statement on LV Thrombus, what is the most appropriate antithrombotic adjustment?',
    investigations: [
      { label: 'Contrast TTE', value: 'LVEF 34%, apical akinesia, mobile 16 × 12 mm apical LV mural thrombus', abnormal: true },
    ],
    options: [
      'Continue aspirin plus ticagrelor alone without anticoagulation because DAPT dissolves LV mural thrombi',
      'Initiate therapeutic oral anticoagulation (VKA targeting INR 2.0–3.0 or a DOAC per ESC Class IIa/AHA guidance) for 3–6 months with repeat imaging (contrast TTE or CMR) to confirm thrombus resolution, transitioning his antiplatelet regimen from ticagrelor to clopidogrel with brief triple therapy followed by OAC + clopidogrel to minimize bleeding',
      'Proceed immediately to emergency open surgical ventriculotomy and thrombectomy',
      'Administer full-dose intravenous alteplase 100 mg immediately',
      'Start lifelong oral anticoagulation without ever repeating cardiac imaging even if apical wall motion fully recovers',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Post-MI LV mural thrombus carries a ~10–15% risk of ischaemic stroke/systemic embolism without anticoagulation. Both the 2023 ESC ACS Guidelines (Class IIa: OAC—either VKA or DOAC—for 3–6 months guided by repeat imaging) and AHA guidance recommend prompt therapeutic anticoagulation alongside repeat contrast TTE or cardiac MRI at 3–6 months to verify thrombus resolution. Crucially, whenever full oral anticoagulation is combined with post-PCI antiplatelet therapy, potent P2Y12 inhibitors (ticagrelor/prasugrel) should be switched to clopidogrel (and aspirin stopped early after ~1 week–1 month depending on ischaemic/bleeding risk) to prevent excessive triple-therapy haemorrhage.',
    incorrectOptionExplanations: {
      '0': 'Antiplatelet therapy alone (DAPT) does NOT resolve fibrin-rich ventricular mural thrombi formed by Virchow triad stasis.',
      '2': 'Surgical thrombectomy is rarely required (reserved for refractory recurrent embolism despite therapeutic anticoagulation or concurrent surgical indication).',
      '3': 'Systemic thrombolysis for LV thrombus risks fragmenting the clot into fatal embolic stroke and severe haemorrhage.',
      '4': 'Anticoagulation duration (typically 3–6 months) is guided by repeat contrast echo/CMR confirming resolution and LV apical recovery.',
    },
    pathophysiology:
      'Anterior MI fulfils Virchow triad—apical akinesia (stasis), subendocardial necrosis (endothelial injury), and post-infarct inflammation (hypercoagulability)—driving fibrin-rich mural thrombus formation.',
    clinicalReasoning:
      'Anterior STEMI + DES + mobile apical LV thrombus -> add therapeutic OAC (VKA or DOAC) for 3–6 months + switch ticagrelor to clopidogrel (brief triple therapy -> OAC + clopidogrel) + repeat contrast echo/CMR at 3–6 months.',
    clinicalManagementImplications:
      'Use ultrasound enhancing agent (contrast TTE) or early gadolinium-enhanced CMR (highest sensitivity) to confirm complete resolution before discontinuing anticoagulation.',
    examinationPearl:
      'Post-MI LV Thrombus (2023 ESC ACS Class IIa): Therapeutic OAC (VKA or DOAC) for 3–6 months + repeat Contrast Echo/CMR! Always downgrade ticagrelor/prasugrel -> CLOPIDOGREL when adding OAC after PCI to prevent major bleeding!',
    commonExaminationTrap:
      'Keeping ticagrelor plus aspirin plus full-dose anticoagulation (high-bleeding-risk potent triple therapy) or omitting anticoagulation altogether.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0553',
    batchId: 'phase-7a-batch-12',
    title: 'Right ventricular myocardial infarction (inferior STEMI + V4R): preload preservation and strict nitrate avoidance',
    category: 'Acute coronary syndromes',
    subcategory: 'Right ventricular infarction haemodynamics',
    learningObjective: 'Recognize acute right ventricular infarction complicating proximal RCA inferior STEMI (hypotension, elevated JVP, clear lung fields, ≥1 mm ST elevation in V4R) and strictly avoid nitrates/diuretics while restoring RV preload with IV normal saline and urgent primary PCI.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '66-year-old man presenting with acute inferior STEMI, hypotension, and clear lungs.',
    medicalHistory: 'Hypertension; 2 hours of severe crushing epigastric/chest pain and diaphoresis.',
    clinicalExamination: 'BP 78/48 mmHg, HR 54 bpm, markedly elevated JVP with Kussmaul sign, completely clear lung fields bilaterally.',
    clinicalVignette:
      'A 66-year-old man presents 2 hours after chest pain onset with ST-segment elevation in leads II, III, and aVF (ST elevation III > II) and ≥1.5 mm ST-segment elevation in right-sided lead V4R. His BP is 78/48 mmHg, HR is 54 bpm (sinus bradycardia), JVP is markedly elevated with Kussmaul sign, and both lung fields are completely clear to auscultation. While activating immediate primary PCI, which immediate haemodynamic management is correct?',
    investigations: [
      { label: '12-Lead + Right-Sided ECG', value: 'STE in II, III, aVF (III > II) with 1.5 mm STE in V4R; sinus bradycardia 54 bpm', abnormal: true },
    ],
    options: [
      'Administer intravenous nitroglycerin infusion and intravenous furosemide 40 mg for the elevated JVP',
      'Give sublingual glyceryl trinitrate spray and IV morphine 10 mg to relieve chest pain rapidly',
      'Strictly AVOID nitrates, diuretics, and excessive opioids; administer cautious intravenous isotonic saline boluses (250–500 mL guided by response) to maintain RV preload, preserve AV synchrony/heart rate (atropine or temporary pacing if symptomatic bradycardia), and expedite immediate primary PCI of the proximal RCA',
      'Start intravenous metoprolol 5 mg boluses to reduce myocardial oxygen demand',
      'Delay primary PCI for 24 hours until right ventricular contractility recovers spontaneously',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'The classic clinical triad of acute right ventricular infarction—complicating ~30–50% of proximal RCA inferior STEMIs—is HYPOTENSION + ELEVATED JVP (often with Kussmaul sign) + CLEAR LUNG FIELDS, confirmed by ≥1 mm ST elevation in right precordial lead V4R (and STE III > II). Because the ischaemic, stiff right ventricle becomes a passive conduit highly dependent on venous filling pressure (preload) and atrial kick (AV synchrony) to push blood across the lungs into the LV, vasodilators/venodilators (nitrates, morphine, diuretics) cause catastrophic cardiovascular collapse! Management comprises: strict avoidance of nitrates/diuretics, cautious IV saline preload boluses (avoiding over-distension), maintaining sinus rhythm/AV synchrony (atropine/pacing if needed, inotropes like dobutamine if refractory), and immediate primary PCI of the proximal RCA.',
    incorrectOptionExplanations: {
      '0': 'Nitrates and diuretics abruptly drop venous return/RV preload, precipitating lethal shock in RV infarction.',
      '1': 'Sublingual GTN and large morphine doses are potent venodilators that trigger profound hypotension in RV MI.',
      '3': 'IV beta-blockers worsen bradycardia, hypotension, and RV systolic depression in acute RV MI.',
      '4': 'Immediate reperfusion via primary PCI is the definitive treatment that rapidly restores RV contractile recovery.',
    },
    pathophysiology:
      'Proximal RCA occlusion proximal to the right ventricular marginal branches causes acute RV free-wall ischaemia and failure to generate forward pulmonary flow without elevated RA filling pressure and synchronized atrial contraction.',
    clinicalReasoning:
      'Inferior STEMI (III > II) + V4R STE + hypotension + high JVP + clear lungs -> Acute RV MI -> NO nitrates/diuretics/beta-blockers -> cautious IV saline + maintain HR/AV synchrony + emergency primary PCI.',
    clinicalManagementImplications:
      'Always record right-sided lead V4R promptly in every inferior STEMI (ST elevation in V4R is transient and often resolves within 10–12 hours!).',
    examinationPearl:
      'Acute RV MI Classic Triad: Hypotension + Elevated JVP (Kussmaul sign) + Clear Lungs + STE in V4R (STE III > II)! NEVER give Nitrates or Diuretics! Give cautious IV Saline + preserve AV synchrony + Immediate Primary PCI!',
    commonExaminationTrap:
      'Administering nitroglycerin or furosemide because of the elevated JVP in an inferior STEMI patient.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0554',
    batchId: 'phase-7a-batch-12',
    title: 'Routine P2Y12 inhibitor pre-treatment in NSTE-ACS with planned early invasive strategy (<24 h): ESC Class III',
    category: 'Acute coronary syndromes',
    subcategory: 'Antiplatelet pre-treatment timing in NSTE-ACS',
    learningObjective: 'Apply the 2023 ESC ACS Class III recommendation AGAINST routine P2Y12 inhibitor pre-treatment before coronary angiography in NSTE-ACS when early invasive strategy (<24 hours) is planned (ACCOAST / DUBIUS / ISAR-REACT 5).',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '69-year-old man admitted with high-risk NSTEMI scheduled for coronary angiography in 8 hours.',
    medicalHistory: 'Diabetes, multivessel peripheral vascular disease, diffuse ST depression in V2–V6 with ST elevation in aVR (suggesting possible left main/3-vessel CAD requiring CABG).',
    clinicalExamination: 'BP 132/76 mmHg, HR 78 bpm, pain-free on aspirin and fondaparinux.',
    clinicalVignette:
      'A 69-year-old diabetic man presents with high-risk NSTEMI (hs-cTnT 420 ng/L, diffuse ST depression in V2–V6 with ST elevation in aVR). He has received aspirin 300 mg and fondaparinux 2.5 mg SC, is pain-free, and is booked for early coronary angiography in 8 hours. Under the 2023 ESC ACS guidelines (informed by ACCOAST, DUBIUS, and ISAR-REACT 5), what is the correct recommendation regarding routine pre-treatment with an oral P2Y12 inhibitor (prasugrel or ticagrelor) BEFORE coronary anatomy is defined?',
    investigations: [
      { label: '12-Lead ECG & Plan', value: 'Diffuse STD V2–V6 + STE aVR; hs-cTnT 420 ng/L; early invasive angiography in 8 hours', abnormal: true },
    ],
    options: [
      'Routine pre-treatment with prasugrel 60 mg immediately in the ED is Class I recommended for all NSTEMI patients',
      'Routine pre-treatment with ticagrelor 180 mg immediately in the ED reduces mortality compared with in-lab loading',
      'Withhold aspirin until coronary angiography is completed',
      'Routine pre-treatment with a P2Y12 receptor inhibitor is NOT recommended (Class III, Level A) in NSTE-ACS patients in whom coronary anatomy is unknown and an early invasive strategy (<24 hours) is planned, as it increases major bleeding (and delays urgent CABG if left main/3-vessel CAD is found) without reducing ischaemic events',
      'Administer intravenous abciximab upstream in the emergency department before angiography',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In NSTE-ACS patients planned for an early invasive strategy (<24 hours), routine pre-treatment with an oral P2Y12 inhibitor BEFORE defining coronary anatomy is Class III, Level A (NOT recommended) in the 2023 ESC ACS Guidelines! In ACCOAST (prasugrel pre-treatment) and DUBIUS (ticagrelor pre-treatment), upstream loading failed to reduce ischaemic MACE while significantly increasing major/CABG-related bleeding—and here the ECG (diffuse STD + aVR STE) specifically raises high suspicion for left main/multivessel disease needing urgent CABG! Instead, administer aspirin + anticoagulation upfront, define coronary anatomy first, and load the potent P2Y12 inhibitor (prasugrel preferred over ticagrelor for PCI per ISAR-REACT 5) on the catheter table once PCI is selected. (Pre-treatment may only be considered [Class IIb] if invasive angiography is delayed >24 hours without high bleeding risk).',
    incorrectOptionExplanations: {
      '0': 'Prasugrel pre-treatment before angiography in NSTE-ACS is explicitly contraindicated (ACCOAST doubled major/CABG bleeding with zero ischaemic benefit).',
      '1': 'DUBIUS and Swedish registry data showed no ischaemic benefit and higher bleeding with routine upstream ticagrelor pre-treatment in early-invasive NSTE-ACS.',
      '2': 'Aspirin (loading 150–300 mg) IS Class I recommended immediately on diagnosis of NSTE-ACS.',
      '4': 'Routine upstream GP IIb/IIIa inhibitor administration prior to angiography in NSTE-ACS is Class III (increases bleeding without benefit).',
    },
    pathophysiology:
      'Rapid-onset oral P2Y12 inhibitors (prasugrel/ticagrelor) achieve potent platelet inhibition within 30–60 minutes on the cath-lab table once PCI is confirmed, avoiding unnecessary bleeding and surgical washout delays in patients found to need CABG or having non-obstructive CAD/dissection.',
    clinicalReasoning:
      'NSTE-ACS + early invasive angiography (<24 h, here 8 h) + diffuse STD/aVR STE (possible CABG) -> 2023 ESC ACS Class III AGAINST routine P2Y12 pre-treatment -> define anatomy first -> load prasugrel/ticagrelor on table if PCI.',
    clinicalManagementImplications:
      'Remember fondaparinux (OASIS-5) requires a single supplemental IV bolus of unfractionated heparin (85 U/kg) during PCI to prevent catheter thrombosis!',
    examinationPearl:
      '2023 ESC NSTE-ACS Antiplatelet Timing: Early Invasive (<24 h) -> NO Routine P2Y12 Pre-Treatment (Class III, Level A — ACCOAST/DUBIUS)! Load on cath table after anatomy defined (Prasugrel > Ticagrelor in PCI per ISAR-REACT 5)! Also: Fondaparinux ALWAYS needs IV UFH bolus at PCI!',
    commonExaminationTrap:
      'Reflexively loading prasugrel or ticagrelor in the ED for an NSTEMI patient going to the cath lab within 24 hours (especially with aVR ST elevation suggesting CABG).',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0555',
    batchId: 'phase-7a-batch-12',
    title: 'ISCHEMIA trial and 2024 ESC CCS revascularisation indications: left main disease vs stable non-LM multivessel CAD',
    category: 'Chronic coronary syndromes',
    subcategory: 'Revascularisation versus optimal medical therapy in stable CCS',
    learningObjective: 'Apply ISCHEMIA trial findings and 2024 ESC CCS guidelines: optimal medical therapy is foundational in stable non-left-main CAD with preserved LVEF (revascularisation improves angina quality of life, not all-cause mortality), whereas unprotected left main ≥50% or multivessel CAD with LVEF ≤35% retains a Class I prognostic survival indication for CABG.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old man with mild CCS class I exertional angina and moderate inferior-wall ischaemia on stress CMR.',
    medicalHistory: 'CCTA confirms completely NORMAL left main stem, normal proximal LAD, and a 75% mid-RCA stenosis; LVEF 62%.',
    clinicalExamination: 'BP 122/74 mmHg, HR 62 bpm, rare angina only when sprinting uphill.',
    clinicalVignette:
      'A 64-year-old man with mild exertional angina (CCS class I, occurring once a month when running uphill) has moderate inferior ischaemia (12% myocardium) on stress CMR. Coronary CT angiography excludes left main disease and shows a single 75% mid-RCA stenosis with preserved LVEF (62%). He has not yet started antianginal or statin therapy. Based on the ISCHEMIA trial and 2024 ESC CCS / 2023 AHA/ACC CCD guidelines, what is the most accurate counselling and initial management strategy?',
    investigations: [
      { label: 'Stress CMR & CCTA', value: '12% inferior ischaemia; NORMAL left main & LAD; isolated 75% mid-RCA stenosis; LVEF 62%', abnormal: true },
    ],
    options: [
      'Immediate PCI of the mid-RCA is mandatory to reduce his all-cause mortality compared with optimal medical therapy',
      'Emergency CABG is Class I indicated because any ischaemia >10% requires surgical revascularisation',
      'Defer statin therapy until after PCI is completed',
      'Initiate intensive guideline-directed optimal medical therapy (antiplatelet, high-intensity statin, risk-factor control, and antianginal therapy) first—explaining that in stable non-left-main CAD with preserved LVEF (ISCHEMIA), an initial invasive strategy does NOT reduce all-cause mortality over OMT, while PCI remains highly effective if limiting angina persists despite medical therapy',
      'Perform routine annual surveillance coronary angiography every 12 months',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In the landmark ISCHEMIA trial (5,179 patients with stable moderate-to-severe ischaemia, EXCLUDING left main ≥50% on blinded CCTA and LVEF <35%), an initial invasive revascularisation strategy did NOT reduce all-cause mortality or the composite primary endpoint compared with initial optimal medical therapy (OMT) over median 3.2 years (and 5.7-year ISCHEMIA-EXTEND follow-up showed identical all-cause mortality, with lower CV death offset by higher non-CV death), while markedly improving angina symptoms in symptomatic patients! Thus, in stable non-LM single-vessel CAD with mild CCS I angina and LVEF 62%, intensive OMT is the cornerstone initial strategy, reserving PCI for refractory/limiting angina or patient preference for symptom relief.',
    incorrectOptionExplanations: {
      '0': 'ISCHEMIA and COURAGE proved PCI does NOT reduce all-cause mortality in stable single-vessel non-LM CAD with preserved LVEF.',
      '1': 'Isolated mid-RCA disease with LVEF 62% is not a Class I CABG indication.',
      '2': 'Intensive lipid lowering and risk-factor control are the single strongest mortality-reducing interventions in CCS and must begin immediately.',
      '4': 'Routine surveillance angiography in stable asymptomatic/mildly symptomatic CAD is Class III.',
    },
    pathophysiology:
      'Most fatal MIs arise from rupture of non-flow-limiting lipid-rich plaques across the coronary tree, which systemic OMT (high-intensity statins, BP control, antiplatelets) stabilizes globally—whereas focal PCI relieves flow-limiting ischaemia and angina.',
    clinicalReasoning:
      'Stable CCS I + normal LM (ruled out by CCTA!) + isolated mid-RCA 75% + LVEF 62% -> exact ISCHEMIA population -> initial OMT first; revascularisation improves angina QoL, not all-cause survival.',
    clinicalManagementImplications:
      'Always exclude left main stenosis (≥50%) and severe LV dysfunction (LVEF ≤35%), where prognostic CABG survival benefit persists (2024 ESC CCS Class I).',
    examinationPearl:
      'ISCHEMIA Trial & 2024 ESC CCS Key Rule: Always exclude Left Main ≥50% (CCTA) and LVEF ≤35%! In stable non-LM CAD with preserved LVEF, initial OMT matches initial PCI for all-cause mortality; PCI shines for refractory angina symptom relief!',
    commonExaminationTrap:
      'Telling a stable single-vessel RCA patient with mild CCS I angina and normal LVEF that PCI is needed to prolong life.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ct', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0556',
    batchId: 'phase-7a-batch-12',
    title: 'CABG versus PCI in diabetic multivessel coronary artery disease (FREEDOM trial)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Revascularisation modality selection in diabetes mellitus',
    learningObjective: 'Select coronary artery bypass grafting (CABG) over multivessel PCI in patients with diabetes mellitus and complex 3-vessel CAD (including LAD) based on FREEDOM trial mortality/MI reduction and ESC/ACC Class I guidelines.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 70,
    patientDemographics: '62-year-old man with type 2 diabetes and refractory CCS class III angina.',
    medicalHistory: 'HbA1c 7.6%, normal renal function, low surgical risk (EuroSCORE II 1.4%); diffuse 3-vessel CAD involving proximal LAD, obtuse marginal, and distal RCA (SYNTAX score 31); LVEF 48%.',
    clinicalExamination: 'BP 126/76 mmHg, HR 64 bpm, fit and active, no frailty.',
    clinicalVignette:
      'A 62-year-old man with type 2 diabetes mellitus and refractory CCS class III angina despite optimal antianginal therapy undergoes coronary angiography demonstrating diffuse 3-vessel coronary artery disease involving the proximal LAD, circumflex, and RCA (SYNTAX score 31), with LVEF 48% and low surgical risk (EuroSCORE II 1.4%). Based on the FREEDOM trial and ESC/ACC revascularisation guidelines, what is the preferred revascularisation modality?',
    investigations: [
      { label: 'Coronary Angiography', value: 'Diffuse 3-vessel CAD including proximal LAD, SYNTAX score 31, LVEF 48%, EuroSCORE II 1.4%', abnormal: true },
    ],
    options: [
      'Ad-hoc multivessel PCI with 5 overlapping drug-eluting stents during the diagnostic angiogram',
      'Isolated balloon angioplasty of the proximal LAD only',
      'Continuation of medical therapy alone despite refractory CCS class III angina',
      'Transcatheter alcohol septal ablation',
      'Coronary artery bypass grafting (CABG, utilizing LIMA-to-LAD) — Class I, Level A recommended over PCI in diabetic patients with complex multivessel CAD to significantly reduce all-cause mortality, myocardial infarction, and repeat revascularisation (FREEDOM trial)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In the FREEDOM randomized trial (1,900 diabetic patients with multivessel CAD) and its 8-year FREEDOM Follow-On study, CABG significantly reduced all-cause mortality (18.3% vs 24.3%, HR 1.36 for PCI vs CABG), myocardial infarction, and repeat revascularisation compared with multivessel DES PCI across all SYNTAX tertiles (at the cost of a small early increase in stroke). Both 2024 ESC CCS and 2021 ACC/AHA/SCAI Revascularisation Guidelines assign CABG (with LIMA-to-LAD) Class I, Level A over PCI in surgically eligible diabetic patients with multivessel CAD involving the LAD.',
    incorrectOptionExplanations: {
      '0': 'In diabetic diffuse 3-vessel CAD with SYNTAX 31, multivessel PCI carries significantly higher long-term mortality, MI, and repeat revascularisation than CABG (FREEDOM).',
      '1': 'Plain balloon angioplasty has unacceptable restenosis and leaves severe diffuse 3-vessel ischaemia untreated.',
      '2': 'He already has refractory CCS class III angina despite optimal medical therapy and complex 3-vessel diabetic CAD.',
      '3': 'Alcohol septal ablation treats obstructive HCM, not coronary atherosclerosis.',
    },
    pathophysiology:
      'Diabetic atherosclerosis is characteristically diffuse with smaller vessel calibres and accelerated neointimal hyperplasia; arterial bypass conduits (LIMA-to-LAD) bypass entire diseased proximal segments, conferring durable protection against future proximal plaque ruptures.',
    clinicalReasoning:
      'Type 2 diabetes + diffuse 3-vessel CAD (proximal LAD) + SYNTAX 31 + low surgical risk -> FREEDOM trial -> CABG (LIMA-to-LAD) is Class I, Level A over PCI!',
    clinicalManagementImplications:
      'Discuss in the Heart Team, utilize internal mammary artery grafting (LIMA-to-LAD +/- radial artery), and continue SGLT2i/GLP-1 RA, high-intensity statin, and aspirin postoperatively.',
    examinationPearl:
      'FREEDOM Trial (2024 ESC CCS / ACC-AHA Class I, Level A): Diabetes + Multivessel CAD (involving LAD) + Low/Moderate Surgical Risk -> CABG beats PCI for All-Cause Mortality and MI across all SYNTAX scores (small ↑early stroke with CABG)!',
    commonExaminationTrap:
      'Performing ad-hoc multivessel PCI in a fit diabetic patient with diffuse 3-vessel CAD and high SYNTAX score (31).',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0557',
    batchId: 'phase-7a-batch-12',
    title: 'Risk-factor-weighted clinical likelihood (RF-CL) model in the 2024 ESC Chronic Coronary Syndromes guidelines',
    category: 'Chronic coronary syndromes',
    subcategory: 'Pre-test probability and initial non-invasive diagnostic test selection',
    learningObjective: 'Apply the 2024 ESC CCS risk-factor-weighted clinical likelihood (RF-CL) model to stratify suspected obstructive CAD (<5% very low -> defer; 5–15% low -> CACS/CCTA; >15–50% moderate -> CCTA or functional imaging; >50–85% high -> functional imaging; >85% very high -> invasive angiography).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '44-year-old woman presenting with non-anginal sharp left-sided chest twinges lasting 5 seconds at rest.',
    medicalHistory: 'Non-smoker, normotensive, normal lipids, no diabetes, no family history of premature CAD (0 cardiovascular risk factors).',
    clinicalExamination: 'BP 114/70 mmHg, HR 66 bpm, normal 12-lead ECG, normal cardiopulmonary exam.',
    clinicalVignette:
      'A 44-year-old woman with zero traditional cardiovascular risk factors presents with brief 5-second sharp left-sided chest twinges unrelated to exertion and a completely normal resting 12-lead ECG. Using the 2024 ESC Chronic Coronary Syndromes risk-factor-weighted clinical likelihood (RF-CL) table, her estimated clinical likelihood of obstructive CAD is <5% (very low, ~1–2%). What is the recommended next diagnostic step under the 2024 ESC CCS guidelines?',
    investigations: [
      { label: 'RF-CL Assessment', value: '44F, 0 risk factors, symptom score 0–1 (non-anginal); RF-CL <5% (very low likelihood)', abnormal: false },
    ],
    options: [
      'Proceed directly to invasive coronary angiography with FFR measurement',
      'Defer further diagnostic cardiac testing for obstructive CAD (Class I/IIa), reassure the patient, and evaluate non-cardiac causes of chest pain—avoiding unnecessary downstream testing and false-positive results',
      'Order routine exercise treadmill ECG followed by nuclear SPECT perfusion imaging',
      'Initiate dual antiplatelet therapy with aspirin and clopidogrel empirically',
      'Perform immediate stress cardiac MRI with adenosine',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'A major refinement in the 2024 ESC Chronic Coronary Syndromes Guidelines is replacing the older Diamond–Forrester pre-test probability table with the Risk-Factor-Weighted Clinical Likelihood (RF-CL) model (incorporating age, sex, symptom score 0–3, AND number of cardiovascular risk factors 0–5), which substantially reduces overestimation of CAD probability and reclassifies ~50% of low-risk patients to "very low" (<5%). When RF-CL is ≤5% (very low), routine diagnostic testing for obstructive CAD should be DEFERRED to avoid radiation, cost, and false-positive invasive cascades! CCTA is preferred in low-to-moderate likelihood (>5–50%), functional stress imaging in moderate-to-high (>15–85%), and direct invasive angiography in very high (>85%) or severe refractory angina.',
    incorrectOptionExplanations: {
      '0': 'Invasive coronary angiography in a <5% likelihood patient exposes her to procedural risk with negligible diagnostic yield.',
      '2': 'Exercise ECG has poor diagnostic accuracy (Class III to diagnose obstructive CAD when imaging is available), and nuclear SPECT adds unnecessary radiation in <5% likelihood.',
      '3': 'Empiric DAPT without proven CAD increases bleeding without benefit.',
      '4': 'Advanced stress imaging is reserved for moderate-to-high likelihood (>15–85%), not very low (<5%) likelihood.',
    },
    pathophysiology:
      'By Bayes’ theorem, applying diagnostic tests in very low pre-test likelihood populations (<5%) yields predominantly false-positive results rather than true obstructive CAD.',
    clinicalReasoning:
      '44F + 0 risk factors + non-anginal pain -> 2024 ESC CCS RF-CL <5% (very low) -> DEFER cardiac CAD testing and evaluate non-cardiac causes.',
    clinicalManagementImplications:
      'If RF-CL is borderline low (>5–15%), CACS (coronary artery calcium score = 0) can further reclassify >50% of patients down to <5% very low likelihood (CACS-CL model).',
    examinationPearl:
      '2024 ESC CCS RF-CL Testing Ladder: ≤5% Very Low -> DEFER testing! >5–15% Low -> CACS (reclassifies) or CCTA! >15–50% Moderate -> CCTA or Functional Imaging! >50–85% High -> Functional Imaging! >85% Very High -> Invasive Angiography!',
    commonExaminationTrap:
      'Ordering routine exercise ECG or nuclear stress testing in a young patient with RF-CL <5%.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2021-chest-pain', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0558',
    batchId: 'phase-7a-batch-12',
    title: 'Rapid simultaneous initiation and up-titration of quadruple HFrEF GDMT post-hospitalization (STRONG-HF)',
    category: 'Heart failure',
    subcategory: 'Acute heart failure discharge and rapid GDMT optimization',
    learningObjective: 'Apply the STRONG-HF trial and 2023 ESC HF Focused Update Class I, Level B recommendation for intensive pre-discharge and early post-discharge (within 6 weeks) up-titration of quadruple HFrEF GDMT with close clinical/laboratory monitoring.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '63-year-old man recovering from an acute decompensated HFrEF (LVEF 28%) hospitalization, now euvolaemic prior to discharge.',
    medicalHistory: 'No contraindications to ARNI, beta-blocker, MRA, or SGLT2i; BP 118/72 mmHg, HR 76 bpm, eGFR 62 mL/min/1.73 m², K+ 4.1 mmol/L.',
    clinicalExamination: 'Euvolaemic, clear lungs, JVP normal, no peripheral oedema.',
    clinicalVignette:
      'A 63-year-old man admitted with acute decompensated HFrEF (LVEF 28%) is now clinically euvolaemic with BP 118/72 mmHg, HR 76 bpm, eGFR 62 mL/min/1.73 m², and potassium 4.1 mmol/L. He has been started on low doses of sacubitril/valsartan, bisoprolol, spironolactone, and empagliflozin prior to discharge. Based on the STRONG-HF randomized trial and the 2023 ESC Focused Update on Heart Failure, what is the optimal post-discharge titration strategy?',
    investigations: [
      { label: 'Pre-Discharge Labs & Vitals', value: 'BP 118/72 mmHg, HR 76 bpm, eGFR 62 mL/min/1.73 m², K+ 4.1 mmol/L, euvolaemic', abnormal: false },
    ],
    options: [
      'Keep all four agents at starting doses for 6 months and see him routinely in outpatient clinic twice a year',
      'Stop spironolactone and empagliflozin at discharge and up-titrate only one drug class per year sequentially',
      'Implement an intensive strategy of initiation and rapid up-titration of evidence-based oral HF therapies BEFORE discharge and during frequent careful follow-up visits (at weeks 1, 2, 3, and 6) checking symptoms, BP, HR, NT-proBNP, potassium, and eGFR—targeting full guideline doses within 2–6 weeks (Class I, Level B)',
      'Withhold beta-blockers completely for 3 months after every heart failure admission',
      'Maintain intravenous dobutamine at home for 6 weeks before starting oral GDMT',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In the STRONG-HF randomized trial (1,078 patients hospitalized for acute HF), an intensive high-intensity care strategy—initiating and rapidly up-titrating GDMT to 100% of target doses within 2 weeks of discharge with structured close follow-up visits (weeks 1, 2, 3, and 6 monitoring congestion, BP, HR, K+, creatinine, and NT-proBNP)—was stopped early for overwhelming efficacy, cutting 180-day all-cause death or HF readmission by 34% (15.2% vs 23.3%, p=0.0021) and markedly improving quality of life! This directly prompted a NEW Class I, Level B recommendation in the 2023 ESC Focused Update on Heart Failure.',
    incorrectOptionExplanations: {
      '0': 'Therapeutic inertia ("start low and go slow" over 6–12 months) leaves patients exposed during the highest-risk vulnerable 90-day post-discharge window.',
      '1': 'Historical sequential single-drug titration over months is obsolete; simultaneous low-dose initiation of all four pillars followed by rapid structured up-titration saves lives.',
      '3': 'Once euvolaemic and off IV inotropes, initiating/continuing beta-blockers prior to discharge significantly reduces early mortality and readmission.',
      '4': 'Home inotropes increase mortality and are reserved strictly for palliative or bridge-to-transplant/LVAD Stage D shock.',
    },
    pathophysiology:
      'Early comprehensive blockade of the sympathetic, RAAS, neprilysin, and SGLT2 pathways rapidly reverses maladaptive neurohormonal activation and ventricular remodelling during the high-risk vulnerable post-discharge period.',
    clinicalReasoning:
      'Euvolaemic post-ADHF HFrEF patient -> STRONG-HF trial -> 2023 ESC HF Update Class I, Level B: start all 4 pillars pre-discharge + rapid structured up-titration with close safety visits over the first 6 weeks!',
    clinicalManagementImplications:
      'Ensure an outpatient follow-up visit within 1–2 weeks of discharge checking BP, HR, congestion, renal function, potassium, and NT-proBNP.',
    examinationPearl:
      'STRONG-HF (2023 ESC HF Update Class I, Level B): Rapid pre-discharge & early post-discharge GDMT up-titration with close visits over first 6 weeks cut 180-day death/HF readmission by 34%! End of "start low, go slow"!',
    commonExaminationTrap:
      'Waiting 3–6 months before up-titrating HFrEF quadruple therapy after discharge.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-2024-hfref-ecdp', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0559',
    batchId: 'phase-7a-batch-12',
    title: 'HFimpEF (heart failure with improved ejection fraction): strict continuation of GDMT (TRED-HF trial)',
    category: 'Heart failure',
    subcategory: 'Heart failure with improved ejection fraction (HFimpEF)',
    learningObjective: 'Mandate lifelong continuation of guideline-directed medical therapy in patients with recovered/improved LVEF (HFimpEF), citing the TRED-HF trial showing ~40–44% relapse within 6 months upon phased GDMT withdrawal.',
    difficulty: 'Foundation',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 70,
    patientDemographics: '49-year-old man with prior idiopathic dilated cardiomyopathy (initial LVEF 26%) whose LVEF has normalized to 58% after 2 years of quadruple GDMT.',
    medicalHistory: 'Completely asymptomatic (NYHA class I), normal LV dimensions, NT-proBNP 42 pg/mL; asks if he can stop his heart failure medications now that his heart is "cured".',
    clinicalExamination: 'BP 118/72 mmHg, HR 62 bpm, normal cardiopulmonary examination.',
    clinicalVignette:
      'A 49-year-old man with non-ischaemic dilated cardiomyopathy (initial LVEF 26% two years ago) has achieved full normalization of LV size and LVEF (58%) with normal NT-proBNP (42 pg/mL) and NYHA class I status on sacubitril/valsartan, carvedilol, spironolactone, and dapagliflozin. He feels completely well and asks to stop his heart failure medications because his heart has "recovered". Based on the TRED-HF trial and AHA/ACC/ESC Heart Failure guidelines, what should you advise?',
    investigations: [
      { label: 'Follow-Up Echo & Labs', value: 'LVEF improved 26% -> 58%, normal LVEDD 49 mm, NT-proBNP 42 pg/mL', abnormal: false },
    ],
    options: [
      'Continue guideline-directed medical therapy indefinitely (Class I) because LVEF normalization represents pharmacological REMISSION rather than permanent cure—the TRED-HF trial demonstrated that phased GDMT withdrawal caused rapid dilated cardiomyopathy relapse in ~44% of patients within 6 months',
      'Discontinue all four heart failure medications immediately because LVEF >55% guarantees permanent cure',
      'Stop beta-blocker and ARNI while continuing furosemide monotherapy',
      'Withdraw GDMT over 4 weeks and discharge him permanently from cardiology follow-up',
      'Replace all four GDMT agents with aspirin 75 mg daily',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the TRED-HF randomized open-label trial (51 asymptomatic patients with recovered dilated cardiomyopathy, LVEF ≥50%, normal LVEDV, and NT-proBNP <250 ng/L), structured phased withdrawal of heart failure therapy resulted in relapse (LVEF fall >10% to <50%, LVEDV rise >10%, 2-fold NT-proBNP rise, or clinical HF) in 44% of patients within just 6 months, compared with 0% in the continued-therapy group! Consequently, both the 2022 AHA/ACC/HFSA (Class I, Level B-R) and ESC HF guidelines emphasize that HFimpEF reflects treatment-induced REMISSION and recommend CONTINUING GDMT indefinitely to prevent relapse.',
    incorrectOptionExplanations: {
      '1': 'TRED-HF proved nearly half of "normalized" DCM patients relapse rapidly when GDMT is stopped.',
      '2': 'Loop diuretics do not prevent neurohormonal relapse, whereas neurohormonal GDMT (ARNI/ACEi, BB, MRA, SGLT2i) maintains myocardial remission.',
      '3': 'Discontinuing GDMT risks sudden deterioration and arrhythmic recurrence.',
      '4': 'Aspirin has no role in maintaining remission in non-ischaemic dilated cardiomyopathy.',
    },
    pathophysiology:
      'Underlying genetic/myopathic cellular vulnerability persists despite macroscopic reverse remodelling; withdrawing neurohormonal blockade reinstates sympathetic and RAAS-mediated adverse ventricular dilatation.',
    clinicalReasoning:
      'Recovered DCM (LVEF 26% -> 58%, HFimpEF) asking to stop meds -> TRED-HF (44% relapse in 6 months on withdrawal) -> Class I CONTINUE GDMT indefinitely (remission ≠ cure)!',
    clinicalManagementImplications:
      'Only loop diuretics can typically be weaned/stopped once euvolaemic; maintain neurohormonal GDMT (and monitor LVEF if a specific reversible trigger like pregnancy requires temporary regimen modification).',
    examinationPearl:
      'HFimpEF (Improved LVEF) = REMISSION, NOT CURE! TRED-HF Trial: 44% relapsed within 6 months when GDMT was withdrawn vs 0% continuing -> 2022 AHA/ACC Class I: CONTINUE GDMT indefinitely!',
    commonExaminationTrap:
      'Stopping beta-blockers and ARNI/ACEi once LVEF recovers above 50% in dilated cardiomyopathy.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0560',
    batchId: 'phase-7a-batch-12',
    title: 'Anderson–Fabry disease cardiomyopathy: CMR low native T1, inferolateral LGE, and enzyme/chaperone therapy',
    category: 'Cardiomyopathies',
    subcategory: 'Infiltrative/storage HCM phenocopies — Anderson–Fabry disease',
    learningObjective: 'Recognize Anderson–Fabry disease as an X-linked HCM phenocopy featuring short PR interval, concentric LVH, characteristic LOW native T1 on cardiac MRI (glycosphingolipid accumulation), basal inferolateral mid-wall LGE, and diagnosis via α-galactosidase A activity/GLA genotyping.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '46-year-old man presenting with unexplained concentric LV hypertrophy, proteinuria, and burning neuropathic pain in his hands and feet since childhood.',
    medicalHistory: 'History of angiokeratomas, hypohidrosis, and mild proteinuria; normotensive.',
    clinicalExamination: 'BP 118/72 mmHg, HR 58 bpm, small dark red cutaneous angiokeratomas in a bathing-trunk distribution.',
    clinicalVignette:
      'A 46-year-old normotensive man with unexplained concentric LV hypertrophy (wall thickness 16 mm), mild proteinuria, childhood acroparesthesia, and bathing-trunk angiokeratomas undergoes cardiac MRI. ECG shows sinus bradycardia with a short PR interval (112 ms) and LVH voltage criteria. Cardiac MRI demonstrates concentric LVH with markedly REDUCED global myocardial native T1 relaxation time (860 ms; normal 1.5 T range 950–1,050 ms), normal ECV (24%), and focal mid-wall late gadolinium enhancement in the basal inferolateral wall. What is the underlying diagnosis and confirmatory diagnostic test?',
    investigations: [
      { label: 'ECG & Cardiac MRI', value: 'Short PR (112 ms), concentric LVH (16 mm), LOW native T1 (860 ms), normal ECV (24%), basal inferolateral mid-wall LGE', abnormal: true },
    ],
    options: [
      'Wild-type transthyretin cardiac amyloidosis; order Tc-99m DPD bone scintigraphy',
      'Cardiac haemochromatosis; measure serum ferritin and T2* relaxation time',
      'Anderson–Fabry disease (X-linked α-galactosidase A deficiency causing intracellular globotriaosylceramide [Gb3] storage); confirm in males via leukocyte α-galactosidase A enzyme activity plus GLA gene sequencing (in females, GLA gene sequencing is mandatory because enzyme activity may be normal)',
      'Danon disease (LAMP2 deficiency); confirm via serum ACE level',
      'Sarcomeric MYBPC3 hypertrophic cardiomyopathy; enzyme replacement therapy is contraindicated',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Anderson–Fabry disease is an X-linked lysosomal storage disorder (GLA gene mutations causing α-galactosidase A deficiency and intracellular Gb3 sphingolipid accumulation) that mimics HCM ("HCM phenocopy"). Its textbook diagnostic signature combines extracardiac red flags (acroparesthesia, angiokeratomas, cornea verticillata, hypohidrosis, proteinuria/CKD, early stroke), ECG short PR interval (early) -> AV block (late), and a UNIQUE cardiac MRI tissue signature: LOW myocardial native T1 (sphingolipid fat shortens T1—unlike almost all other cardiomyopathies like amyloidosis/fibrosis which RAISE native T1!) plus classic basal inferolateral mid-wall LGE (pseudo-normalizing T1 locally where fibrosis develops). Confirm via α-Gal A activity + GLA genotyping in males (and mandatory GLA genotyping in females due to X-inactivation) to initiate enzyme replacement therapy (agalsidase alfa/beta) or oral chaperone (migalastat for amenable variants).',
    incorrectOptionExplanations: {
      '0': 'Cardiac amyloidosis causes markedly ELEVATED native T1 and markedly elevated ECV (>40%), NOT low native T1.',
      '1': 'Iron overload lowers BOTH native T1 and T2* (<20 ms) without angiokeratomas, acroparesthesia, or concentric LVH with basal inferolateral LGE.',
      '3': 'Danon disease causes extreme LVH, WPW pre-excitation, skeletal myopathy, and intellectual disability (and elevated T1/extensive LGE); serum ACE does not diagnose it.',
      '4': 'Sarcomeric HCM causes elevated/normal native T1 (not low T1) and lacks angiokeratomas, acroparesthesia, and proteinuria.',
    },
    pathophysiology:
      'Intracellular lysosomal glycosphingolipid (Gb3) deposition in cardiomyocytes shortens longitudinal T1 relaxation time (lipid effect) while sparing extracellular volume initially, before triggering inflammation and basal inferolateral fibrosis.',
    clinicalReasoning:
      'Concentric LVH + angiokeratomas + acroparesthesia + proteinuria + short PR + CMR LOW native T1 (860 ms) + basal inferolateral mid-wall LGE -> Anderson–Fabry disease -> α-Gal A activity + GLA sequencing -> ERT / migalastat.',
    clinicalManagementImplications:
      'Initiate disease-specific therapy (ERT or migalastat) early before extensive myocardial fibrosis develops, avoid amiodarone (causes phospholipidosis/corneal/lysosomal toxicity), and screen family pedigree.',
    examinationPearl:
      'Anderson–Fabry Disease Board Buzzwords: Concentric LVH + Angiokeratomas + Acroparesthesia + Proteinuria + Short PR + CMR LOW Native T1 + Basal Inferolateral Mid-Wall LGE! (Only TWO things lower native T1: Lipid [Fabry] and Iron [Haemochromatosis, low T2*])! Females ALWAYS need GLA genetic testing!',
    commonExaminationTrap:
      'Confusing cardiac amyloidosis (HIGH native T1 + HIGH ECV) with Anderson–Fabry disease (LOW native T1 + normal ECV), or relying on α-Gal A enzyme level alone to exclude Fabry in a woman.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0561',
    batchId: 'phase-7a-batch-12',
    title: 'Arrhythmogenic right ventricular cardiomyopathy (ARVC): epsilon waves, exercise restriction, and ICD indications',
    category: 'Cardiomyopathies',
    subcategory: 'Arrhythmogenic right ventricular cardiomyopathy (ARVC)',
    learningObjective: 'Recognize classic ARVC features (desmosomal PKP2 mutation, T-wave inversions V1–V3, epsilon wave, LBBB-morphology VT, RV fibrofatty regional akinesia) and enforce strict Class I avoidance of competitive/high-intensity endurance exercise alongside beta-blockers and ICD risk stratification.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '29-year-old endurance cyclist presenting with palpitations and presyncope during training.',
    medicalHistory: 'Father diagnosed with ARVC (pathogenic PKP2 mutation); resting ECG shows T-wave inversions in V1–V4 and a reproducible epsilon wave in V1.',
    clinicalExamination: 'BP 118/70 mmHg, HR 56 bpm, normal physical exam.',
    clinicalVignette:
      'A 29-year-old competitive endurance cyclist with a pathogenic PKP2 mutation presents after presyncope during a race. Resting 12-lead ECG reveals deep T-wave inversions across V1–V4 and a terminal notch (epsilon wave) in V1–V2. Telemetry captures sustained monomorphic ventricular tachycardia with LBBB morphology and superior axis (HR 210 bpm). Cardiac MRI confirms RV dilatation (RVEDVi 124 mL/m²), RVEF 36%, and regional RV free-wall dyskinesia. Under the 2023 ESC Cardiomyopathy and 2020 ESC Sports Cardiology guidelines, what are the essential management pillars?',
    investigations: [
      { label: 'ECG & Telemetry', value: 'TWI V1–V4, epsilon wave V1–V2; sustained LBBB-morphology VT at 210 bpm', abnormal: true },
      { label: 'Cardiac MRI', value: 'RVEDVi 124 mL/m², RVEF 36%, regional RV free-wall dyskinesia', abnormal: true },
    ],
    options: [
      'Allow continued competitive endurance cycling once an ICD is implanted because the device prevents disease progression',
      'Perform catheter ablation of VT alone and advise him to continue competitive cycling without an ICD',
      'Reassure as physiological athlete’s heart because endurance cyclists normally have RV dilatation and TWI V1–V4',
      'Implant a secondary prevention ICD (Class I for haemodynamically symptomatic/sustained VT), initiate beta-blocker therapy (Class I), and MANDATE permanent cessation of competitive and high-intensity endurance exercise (Class I/III) because endurance exercise directly accelerates RV fibrofatty progression and malignant arrhythmias even with an ICD',
      'Prescribe high-dose oral flecainide monotherapy without beta-blocker or ICD',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'This patient has definite desmosomal ARVC (PKP2, TWI V1–V4, epsilon wave, RV dyskinesia/RVEF 36%, sustained LBBB-morphology VT). Management has three Class I cornerstones under 2023 ESC Cardiomyopathy, 2022 ESC VA/SCD, and 2020 ESC Sports Cardiology guidelines: (1) Secondary prevention ICD implantation (Class I for sustained VT), (2) Beta-blocker therapy (first-line antiarrhythmic/sympathetic blockade), and (3) STRICT PERMANENT RESTRICTION FROM COMPETITIVE AND HIGH-INTENSITY ENDURANCE EXERCISE (even after an ICD is implanted!), because mechanical RV wall stress during endurance training directly accelerates desmosomal disruption, fibrofatty replacement, RV heart failure, and fatal electrical storm/ICD shocks!',
    incorrectOptionExplanations: {
      '0': 'An ICD shocks arrhythmias but does NOT stop exercise-accelerated RV mechanical destruction and progressive heart failure/storm; endurance sports remain Class III contraindicated.',
      '1': 'Catheter ablation reduces VT/ICD shock burden as adjunctive therapy but does NOT replace an ICD in ARVC because progressive fibrofatty scarring creates new VT circuits.',
      '2': 'Epsilon waves, deep TWI V1–V4 in a non-Black adult, regional RV dyskinesia, and sustained VT are pathognomonic for ARVC, NOT benign athlete’s heart.',
      '4': 'Flecainide monotherapy without an ICD/beta-blocker is unsafe in structural ARVC with sustained VT (flecainide is only an add-on to beta-blocker in ICD-protected patients).',
    },
    pathophysiology:
      'Defective desmosomal plakophilin-2 (PKP2) cell–cell junctions detach under high right-ventricular exercise wall stress, triggering myocyte apoptosis, inflammation, and fibrofatty replacement that creates macro-re-entrant RV VT circuits.',
    clinicalReasoning:
      'PKP2 ARVC + epsilon wave + TWI V1–V4 + RV dyskinesia + sustained LBBB VT -> Secondary prevention ICD (Class I) + Beta-blocker + STRICT cessation of competitive/high-intensity endurance exercise (even with ICD!).',
    clinicalManagementImplications:
      'Perform genetic cascade screening of first-degree relatives (restricting high-intensity endurance sport even in genotype-positive, phenotype-negative PKP2 carriers per ESC Class IIa/III guidance).',
    examinationPearl:
      'ARVC High-Yield Quartet: (1) Desmosome (PKP2) + Epsilon wave + TWI V1–V3 + LBBB VT; (2) Secondary ICD for sustained VT (Class I); (3) Beta-blocker first-line; (4) STRICT NO competitive/high-intensity endurance exercise (accelerates fibrofatty RV destruction even WITH an ICD)!',
    commonExaminationTrap:
      'Allowing an ARVC athlete to return to competitive endurance cycling simply because an ICD has been implanted.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2020-sports-cardiology', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0562',
    batchId: 'phase-7a-batch-12',
    title: 'Cardiac sarcoidosis: young adult unexplained complete AV block, FDG-PET inflammation, and ICD + immunosuppression',
    category: 'Cardiomyopathies',
    subcategory: 'Inflammatory cardiomyopathy — cardiac sarcoidosis',
    learningObjective: 'Suspect cardiac sarcoidosis in adults <60 years presenting with unexplained high-degree AV block or VT, utilize CMR + 18F-FDG PET (with prolonged fasting/ketogenic myocardial glucose suppression) to detect active granulomatous inflammation, and implant an ICD (not a standard pacemaker) when permanent pacing is needed.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '47-year-old man presenting with syncope and new complete heart block without coronary artery disease.',
    medicalHistory: 'No prior cardiac history; chest CT shows bilateral hilar and mediastinal lymphadenopathy (EBUS biopsy confirms non-caseating granulomas).',
    clinicalExamination: 'BP 116/72 mmHg, HR 36 bpm (complete AV block with narrow junctional escape).',
    clinicalVignette:
      'A 47-year-old man presents with syncope due to complete (third-degree) AV block. Coronary angiography is normal, and EBUS biopsy of enlarged mediastinal lymph nodes confirms non-caseating granulomas (sarcoidosis). Cardiac MRI demonstrates LVEF 46% with basal anteroseptal thinning and subepicardial/mid-wall LGE, and a dedicated 18F-FDG PET scan (after 18-hour low-carb/high-fat ketogenic preparation) shows intense focal basal septal FDG uptake matching a resting perfusion defect. What is the most appropriate combined medical and device management?',
    investigations: [
      { label: 'CMR & Cardiac FDG-PET', value: 'LVEF 46%, basal septal thinning + LGE; focal active basal septal FDG uptake + perfusion mismatch', abnormal: true },
      { label: 'ECG & Biopsy', value: 'Complete AV block; mediastinal EBUS shows non-caseating granulomas', abnormal: true },
    ],
    options: [
      'Implant a standard dual-chamber pacemaker (without defibrillator capability) and withhold immunosuppression',
      'Start oral prednisolone (corticosteroid immunosuppression, +/- steroid-sparing methotrexate) to suppress active granulomatous inflammation AND implant an ICD (or CRT-D given anticipated high ventricular pacing and LVEF 46%), because ANY cardiac sarcoidosis patient requiring permanent pacing carries a Class I/IIa indication for an ICD rather than a pacemaker alone due to high sudden death risk',
      'Prescribe colchicine plus ibuprofen for 3 months without pacing or steroids',
      'Perform immediate surgical septal myectomy',
      'Defer all device therapy until LVEF drops below 35%',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Unexplained high-degree AV block in an adult aged <60 years should ALWAYS prompt evaluation for cardiac sarcoidosis (as well as LMNA cardiomyopathy, giant-cell myocarditis, and Lyme carditis). Once cardiac sarcoidosis with active myocardial inflammation (focal 18F-FDG PET uptake with perfusion mismatch) is confirmed: (1) Initiate corticosteroid immunosuppression (e.g., prednisolone 30–40 mg/day +/- methotrexate) to halt active inflammation, prevent scar progression, and potentially recover AV conduction; AND (2) Whenever a patient with cardiac sarcoidosis has an indication for permanent pacing (complete AV block), guidelines (2022 ESC VA/SCD & HRS/ACC) recommend an ICD (or CRT-D if LVEF <50% with high anticipated RV pacing) rather than a pacemaker alone, because cardiac sarcoidosis with AV block and septal LGE carries a high independent risk of fatal ventricular arrhythmias even when LVEF >35%!',
    incorrectOptionExplanations: {
      '0': 'Implanting a standard pacemaker without ICD capability leaves the patient unprotected against malignant VT/VF arising from basal septal granulomatous scar.',
      '2': 'NSAIDs/colchicine do not treat granulomatous cardiac sarcoidosis or resolve complete heart block.',
      '3': 'Septal myectomy treats obstructive HCM, not inflammatory sarcoid septal thinning.',
      '4': 'Waiting for LVEF ≤35% ignores the Class I/IIa ICD recommendation in cardiac sarcoidosis patients requiring pacing or having extensive LGE/inducible VT.',
    },
    pathophysiology:
      'Macrophage-rich non-caseating granulomas preferentially infiltrate the basal interventricular septum (destroying the AV node/His bundle) and LV epicardium, creating both complete heart block and re-entrant VT substrate.',
    clinicalReasoning:
      '47M (<60 y) + unexplained complete AV block + non-caseating granulomas + basal septal LGE & active FDG-PET inflammation + LVEF 46% -> Corticosteroid immunosuppression (+/- methotrexate) + ICD / CRT-D (NEVER a standalone pacemaker in cardiac sarcoidosis!).',
    clinicalManagementImplications:
      'Repeat 18F-FDG PET at 3–6 months to assess inflammatory response and guide steroid tapering/methotrexate transition.',
    examinationPearl:
      'Cardiac Sarcoidosis Board Rules: (1) Always suspect in <60 y with unexplained AV block or VT! (2) Active inflammation = Focal FDG-PET uptake (after ketogenic/fasting prep!) + Perfusion defect! (3) ANY pacing indication in cardiac sarcoidosis = Implant an ICD (or CRT-D), NEVER a standard pacemaker alone! (4) Treat active inflammation with Corticosteroids (+/- Methotrexate)!',
    commonExaminationTrap:
      'Implanting a regular dual-chamber pacemaker instead of an ICD/CRT-D in a cardiac sarcoidosis patient with complete heart block because LVEF is 46% (>35%).',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0563',
    batchId: 'phase-7a-batch-12',
    title: 'HCM Sudden Cardiac Death (SCD) risk stratification: apical aneurysm, LGE ≥15%, and ESC HCM Risk-SCD ≥6%',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy — primary prevention ICD risk stratification',
    learningObjective: 'Compare ESC HCM Risk-SCD calculator (≥6% 5-year risk = Class IIa ICD) and additional high-risk imaging enhancers (LV apical aneurysm, extensive LGE ≥15% of LV mass, LVEF <50%) under the 2023 ESC Cardiomyopathy and 2024 AHA/ACC HCM guidelines.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '41-year-old man with mid-ventricular hypertrophic cardiomyopathy presenting for routine CMR risk assessment.',
    medicalHistory: 'No syncope, no family history of SCD, no NSVT on 48-hour Holter; maximum wall thickness 21 mm, LA diameter 42 mm, resting LVOT gradient 12 mmHg.',
    clinicalExamination: 'BP 120/74 mmHg, HR 64 bpm, NYHA class I.',
    clinicalVignette:
      'A 41-year-old asymptomatic man with mid-ventricular hypertrophic cardiomyopathy has a low 5-year ESC HCM Risk-SCD score of 2.8% (no syncope, no family SCD history, no NSVT, wall thickness 21 mm, LA 42 mm). However, his cardiac MRI reveals a discrete thin-walled 2.4 cm left ventricular APICAL ANEURYSM with transmural apical scar and extensive global myocardial late gadolinium enhancement totalling 22% of LV mass (LVEF 54%). Under the 2023 ESC Cardiomyopathy and 2024 AHA/ACC HCM guidelines, how do these CMR findings alter his management?',
    investigations: [
      { label: 'Cardiac MRI & Risk Score', value: '5-yr HCM Risk-SCD 2.8% (low); CMR shows 2.4 cm LV apical aneurysm + extensive LGE 22% of LV mass', abnormal: true },
    ],
    options: [
      'Reassure without ICD or anticoagulation because his ESC HCM Risk-SCD score is below 4%',
      'Start lifelong dual antiplatelet therapy alone without ICD consideration',
      'Perform prophylactic surgical septal myectomy immediately despite resting LVOT gradient 12 mmHg',
      'Start high-dose disopyramide to shrink the apical aneurysm',
      'Despite the low baseline HCM Risk-SCD score (2.8%), both the LV apical aneurysm and extensive LGE (≥15% of LV mass) are major independent SCD risk modifiers supporting primary prevention ICD implantation (AHA/ACC Class IIa; ESC Class IIb/individualized risk-modifier consideration), AND an LV apical aneurysm warrants careful evaluation for apical thrombus/oral anticoagulation',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'While the ESC HCM Risk-SCD score (≥6% 5-year risk = Class IIa ICD; 4–<6% = Class IIb; <4% = generally not indicated) integrates 7 clinical/echo variables, it does NOT include cardiac MRI markers! Both the 2024 AHA/ACC HCM Guidelines (Class IIa) and the 2023 ESC Cardiomyopathy Guidelines explicitly recognize three powerful high-risk imaging modifiers that warrant primary prevention ICD consideration EVEN when the standard ESC risk score is <4%: (1) LV APICAL ANEURYSM (irrespective of size, though especially ≥2 cm—also confers high apical thrombus/stroke risk warranting anticoagulation assessment!), (2) EXTENSIVE LGE ≥15% of LV mass on CMR, and (3) End-stage systolic dysfunction (LVEF <50%).',
    incorrectOptionExplanations: {
      '0': 'Relying blindly on the 7-variable score (<4%) misses the major independent arrhythmic mortality risk of LV apical aneurysm (~5%/year SCD/VT event rate) and LGE ≥15%.',
      '1': 'DAPT does not protect against ventricular fibrillation or effectively prevent ventricular apical aneurysm mural thrombus (anticoagulation is required if thrombus/high-risk aneurysm).',
      '2': 'Resting gradient is only 12 mmHg (non-obstructive LVOT); septal myectomy is unindicated.',
      '3': 'Disopyramide does not remodel a fibrotic transmural apical aneurysm.',
    },
    pathophysiology:
      'Mid-ventricular HCM generates high apical intraventricular cavity pressure and microvascular ischaemia, producing apical infarction/aneurysm formation whose scar border zone serves as a potent re-entrant VT circuit and stasis pocket for thrombus.',
    clinicalReasoning:
      'HCM + low 7-variable score (2.8%) BUT CMR shows 2.4 cm LV apical aneurysm + LGE 22% (≥15%) -> high-risk imaging modifiers -> primary prevention ICD discussion (AHA/ACC IIa; ESC IIb modifier) + evaluate anticoagulation for apical aneurysm.',
    clinicalManagementImplications:
      'Include contrast/CMR evaluation for occult thrombus within the apical aneurysm and discuss shared decision-making for primary prevention ICD plus anticoagulation.',
    examinationPearl:
      'HCM Primary Prevention ICD Beyond the Score (<4% ESC Risk-SCD): 3 Powerful Imaging Modifiers = (1) LV Apical Aneurysm (also check for thrombus/anticoagulation!), (2) Extensive CMR LGE ≥15% of LV mass, (3) End-Stage LVEF <50%! (AHA/ACC Class IIa; ESC 2023 explicitly added as Class IIb modifiers in low-risk score patients)!',
    commonExaminationTrap:
      'Withholding ICD discussion solely because the 7-variable ESC HCM Risk-SCD score is <4% despite an LV apical aneurysm and 22% LGE.',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr'],
  }),
];
