/**
 * Phase 7A General Cardiology Question Bank — Batch 17A (GC-0801 to GC-0813)
 * Categories: Acute coronary syndromes (3), Chronic coronary syndromes (2),
 * Heart failure (2), Cardiomyopathies (3), Arrhythmias (3).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_17A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0801',
    batchId: 'phase-7a-batch-17',
    title: 'Spontaneous coronary artery dissection (SCAD) — conservative management preference, avoidance of unnecessary PCI, and fibromuscular dysplasia screening',
    category: 'Acute coronary syndromes',
    subcategory: 'Spontaneous coronary artery dissection (SCAD)',
    learningObjective: 'Manage haemodynamically stable spontaneous coronary artery dissection (SCAD) conservatively (as >80–90% heal spontaneously and PCI risks iatrogenic dissection propagation), prefer beta-blockers to reduce recurrence, and screen all SCAD patients for extracoronary fibromuscular dysplasia (FMD) from brain to pelvis.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '43-year-old woman with no atherosclerotic risk factors presenting with acute NSTEMI and Type 2 long smooth diffuse narrowing of the mid-to-distal LAD with TIMI 3 flow.',
    medicalHistory: 'History of migraines; pain resolved completely on arrival to the cath lab; normal lipid panel; never smoked.',
    clinicalExamination: 'BP 118/72 mmHg, HR 70 bpm, completely pain-free, clear lungs, no murmurs.',
    clinicalVignette:
      'A 43-year-old woman with migraines and no traditional cardiovascular risk factors presents with NSTEMI (hs-cTnI 4,800 ng/L). Her chest pain has completely resolved and she is haemodynamically stable. Coronary angiography demonstrates a long, smooth, tapered narrowing of the mid-to-distal LAD (Type 2 spontaneous coronary artery dissection [SCAD]) with normal TIMI 3 distal flow and otherwise completely normal coronary arteries. What is the MOST appropriate management strategy?',
    investigations: [
      { label: 'Coronary Angiogram', value: 'Long smooth diffuse mid-to-distal LAD narrowing (Type 2 SCAD), TIMI 3 flow, no atherosclerosis', abnormal: true },
      { label: 'Clinical Status', value: 'Pain-free, haemodynamically stable, no ongoing ischaemia or left main involvement', abnormal: false },
    ],
    options: [
      'Immediate multi-stent PCI covering the entire mid-to-distal LAD dissection plane',
      'Emergency CABG with LIMA to the distal LAD because all LAD SCAD lesions require surgical revascularisation',
      'Systemic fibrinolysis with tenecteplase to lyse the intramural haematoma',
      'Lifelong triple antithrombotic therapy (warfarin + aspirin + ticagrelor) and immediate high-intensity statin for presumed plaque rupture',
      'Conservative medical management with inpatient monitoring (3–5 days), beta-blocker therapy (to reduce shear stress and SCAD recurrence), single antiplatelet therapy (or short cautious DAPT without stenting), cardiac rehabilitation, and head-to-pelvis CT/MR angiography screening for fibromuscular dysplasia (FMD)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In haemodynamically stable patients with SCAD who have resolved ischaemia, TIMI 3 flow, and no left main/proximal high-risk occlusion, CONSERVATIVE MANAGEMENT is strongly preferred over PCI! Over 80–90% of conservatively managed SCAD vessels heal spontaneously within weeks to months, whereas PCI in SCAD carries high technical failure rates (~30–50%) because wiring risks entering the false lumen and stenting squeezes the intramural haematoma proximally/distally ("toothpaste effect"), propagating dissection into the left main! Key post-SCAD measures: (1) monitor inpatient 3–5 days for early extension, (2) beta-blocker + strict BP control (associated with ~64% lower recurrent SCAD), (3) avoid fibrinolysis (worsens intramural bleeding!), and (4) screen brain-to-pelvis (CTA/MRA) for fibromuscular dysplasia (present in ~50–60% of SCAD patients!).',
    incorrectOptionExplanations: {
      '0': 'PCI in stable TIMI 3 mid/distal SCAD causes frequent false-lumen wiring and haematoma propagation and is reserved only for ongoing refractory ischaemia, haemodynamic instability, or left main/proximal occlusion.',
      '1': 'CABG is reserved for left main or failed-PCI unstable SCAD; graft occlusion rates are high once the native SCAD vessel heals spontaneously.',
      '2': 'Fibrinolysis is strictly contraindicated in SCAD because it expands the intramural haematoma and can cause coronary rupture or tamponade.',
      '3': 'SCAD is non-atherosclerotic (intramural haematoma/intimal tear), so anticoagulation/triple therapy worsens intramural haemorrhage and statins are only given if separate hyperlipidaemia exists.',
    },
    pathophysiology:
      'Spontaneous haemorrhage from vasa vasorum or an intimal tear creates an intramural haematoma compressing the true coronary lumen without underlying atherosclerotic plaque rupture.',
    clinicalReasoning:
      'Young woman + no risk factors + Type 2 mid-distal LAD SCAD + pain-free + TIMI 3 -> Conservative medical therapy + beta-blocker + 3–5 d observation + brain-to-pelvis FMD screening!',
    clinicalManagementImplications:
      'Avoid intense isometric exercise/heavy Valsalva lifting and counsel on pregnancy risk (pregnancy-associated SCAD is severe and recurrent SCAD risk is ~10–20% over 3–5 years).',
    examinationPearl:
      'SCAD Rules: Stable + TIMI 3 + non-LM = CONSERVATIVE management (>85% heal spontaneously; PCI propagates haematoma!) | Fibrinolysis = CONTRAINDICATED! | Beta-blocker lowers recurrence | Screen ALL patients brain-to-pelvis for Fibromuscular Dysplasia (FMD ~50–60%)!',
    commonExaminationTrap:
      'Routine stenting of a stable TIMI 3 Type 2 SCAD lesion or giving thrombolysis.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['angio', 'ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0802',
    batchId: 'phase-7a-batch-17',
    title: 'High bleeding risk (HBR) ACS after PCI — abbreviated 1-month DAPT (MASTER DAPT / ARC-HBR) and PPI gastroprotection',
    category: 'Acute coronary syndromes',
    subcategory: 'Antiplatelet de-escalation in high bleeding risk ACS',
    learningObjective: 'Identify ARC-HBR major criteria (e.g., recent GI bleed, anaemia Hb <110 g/L, severe thrombocytopenia <100×10^9/L, OAC requirement, active malignancy) and apply 2023 ESC ACS / MASTER DAPT recommendations for abbreviated 1-month DAPT followed by P2Y12 inhibitor (or aspirin) monotherapy plus mandatory PPI.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '78-year-old man undergoing PCI with a modern drug-eluting stent for NSTEMI who has chronic anaemia (Hb 98 g/L), eGFR 26 mL/min/1.73 m², and a history of peptic ulcer haemorrhage 4 months ago.',
    medicalHistory: 'No atrial fibrillation; uncomplicated single-vessel mid-RCA DES implantation; not complex left main or bifurcation stenting.',
    clinicalExamination: 'BP 128/74 mmHg, HR 68 bpm, pale conjunctivae, stable post-PCI.',
    clinicalVignette:
      'A 78-year-old man undergoes uncomplicated single-vessel mid-RCA drug-eluting stent implantation for NSTEMI. He has multiple ARC-HBR (Academic Research Consortium High Bleeding Risk) major criteria: baseline haemoglobin 98 g/L, CKD stage 4 (eGFR 26 mL/min/1.73 m²), and an upper GI bleed 4 months ago. He is in sinus rhythm. Under the 2023 ESC ACS Guidelines (informed by MASTER DAPT), what is the MOST appropriate antiplatelet and gastroprotection strategy?',
    investigations: [
      { label: 'ARC-HBR Profile', value: '3 MAJOR HBR criteria: Hb 98 g/L (<110), eGFR 26 (<30), upper GI bleed 4 mo ago (<6 mo)', abnormal: true },
      { label: 'PCI Complexity', value: 'Uncomplicated single DES in mid-RCA (low ischaemic/stent-thrombosis complexity)', abnormal: false },
    ],
    options: [
      'Prescribe a proton pump inhibitor (Class I), consider an abbreviated 1-month course of DAPT (aspirin + clopidogrel) followed by single antiplatelet therapy (P2Y12 inhibitor or aspirin monotherapy — Class IIb/IIa in HBR post-PCI per MASTER DAPT / ESC 2023), and avoid potent prasugrel/ticagrelor if bleeding risk is prohibitive',
      'Mandate 12 months of aspirin plus full-dose prasugrel 10 mg daily regardless of age and bleeding risk',
      'Withhold ALL antiplatelet agents immediately on Day 1 post-DES because of prior GI bleeding',
      'Prescribe 36 months of extended DAPT with ticagrelor 90 mg twice daily plus low-dose rivaroxaban 2.5 mg twice daily',
      'Use bare-metal stenting next time because bare-metal stents permit shorter DAPT than modern polymer-coated DES',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'This patient has THREE ARC-HBR MAJOR criteria (Hb <110 g/L, severe CKD eGFR <30, recent spontaneous bleeding <6 months — ANY 1 major or 2 minor ARC-HBR criteria defines High Bleeding Risk with ≥4% 1-year BARC 3/5 bleeding!). Under the 2023 ESC ACS Guidelines and MASTER DAPT trial:\n1. Mandatory PPI gastroprotection whenever on DAPT in elevated GI bleeding risk (Class I, Level A).\n2. In HBR patients after uncomplicated modern DES implantation, abbreviating DAPT to as short as 1 MONTH (followed by SAPT — P2Y12 inhibitor or aspirin monotherapy) reduces major/clinically relevant bleeding without increasing net ischaemic/stent thrombosis events (MASTER DAPT).\n3. Note also: prasugrel 10 mg is contraindicated/avoided in age ≥75 years (and weight <60 kg), and modern thin-strut DES outperform bare-metal stents even with 1-month DAPT (LEADERS FREE / ONYX ONE)!',
    incorrectOptionExplanations: {
      '1': 'Full-dose prasugrel 10 mg is contraindicated/avoided at age ≥75 years and in severe HBR with recent GI haemorrhage.',
      '2': 'Stopping ALL antiplatelets on Day 1 post-DES causes catastrophic acute stent thrombosis.',
      '3': 'Extended DAPT + COMPASS-dose rivaroxaban is strictly contraindicated in HBR patients.',
      '4': 'Outdated myth! Modern second/third-generation DES have LOWER stent thrombosis and target-lesion failure than bare-metal stents even on 1-month DAPT (LEADERS FREE, ONYX ONE, SENIOR).',
    },
    pathophysiology:
      'Thin-strut biocompatible polymer DES endothelialize rapidly within 4 weeks, permitting early de-escalation to monotherapy in patients whose bleeding mortality outweighs late ischaemic benefit.',
    clinicalReasoning:
      'Age 78 + Hb 98 + eGFR 26 + GI bleed 4 mo ago (3 major ARC-HBR criteria!) + uncomplicated mid-RCA DES -> PPI (Class I) + Abbreviated 1-month DAPT -> Single antiplatelet therapy (MASTER DAPT / ESC 2023)!',
    clinicalManagementImplications:
      'Remember ARC-HBR definition: ≥1 MAJOR criterion (OAC, eGFR <30, Hb <110, prior bleed <6 mo, platelets <100k, active cancer, prior ICH/AVM, recent trauma/surgery) OR ≥2 MINOR criteria (age ≥75, eGFR 30–59, Hb 110–129, prior bleed 6–12 mo, chronic NSAID/steroids).',
    examinationPearl:
      'ARC-HBR (≥1 Major or ≥2 Minor criteria): Mandatory PPI (Class I) + Modern DES (NEVER BMS!) + Abbreviated DAPT down to 1 MONTH (MASTER DAPT) -> P2Y12i or aspirin monotherapy!',
    commonExaminationTrap:
      'Choosing a bare-metal stent to shorten DAPT (disproved by LEADERS FREE/ONYX ONE) or forcing 12 months of potent prasugrel in a 78-year-old HBR patient.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'arc-hbr-2019-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['angio', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0803',
    batchId: 'phase-7a-batch-17',
    title: 'ACS with multivessel disease — COMPLETE trial (STEMI) & FIRE trial (elderly ≥75 years physiology-guided complete revascularisation) vs CULPRIT-SHOCK (cardiogenic shock)',
    category: 'Acute coronary syndromes',
    subcategory: 'Complete vs culprit-only revascularisation in ACS',
    learningObjective: 'Distinguish multivessel PCI strategies across ACS subgroups: STEMI WITHOUT shock = Complete revascularisation (Class I, Level A — COMPLETE); Elderly (≥75 yr) STEMI/NSTEMI WITHOUT shock = Physiology-guided complete revascularisation reduces death/MI (FIRE); ACS WITH cardiogenic shock = Culprit-only PCI during index procedure (Class I — CULPRIT-SHOCK; immediate non-culprit PCI = Class III HARM!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '81-year-old haemodynamically stable man undergoing successful primary PCI of a culprit proximal RCA for inferior STEMI, with a residual 75% non-culprit mid-LAD stenosis (QFR 0.72).',
    medicalHistory: 'Killip class I, BP 134/78 mmHg, HR 68 bpm, eGFR 58 mL/min/1.73 m², independent functional status.',
    clinicalExamination: 'Pain-free post-RCA stenting, warm extremities, clear lungs.',
    clinicalVignette:
      'An 81-year-old haemodynamically stable man (Killip class I, BP 134/78 mmHg) undergoes successful primary PCI of an occluded proximal RCA for inferior STEMI. Angiography also reveals a non-culprit 75% mid-LAD stenosis with confirmed physiological significance (QFR 0.72 / FFR ≤0.80). Based on the COMPLETE and FIRE trials and 2023 ESC ACS Guidelines, what is the MOST appropriate strategy for the non-culprit mid-LAD lesion?',
    investigations: [
      { label: 'Index Primary PCI', value: 'Culprit RCA successfully stented; haemodynamically stable (NO cardiogenic shock)', abnormal: false },
      { label: 'Non-Culprit Lesion', value: '75% mid-LAD stenosis with physiological significance (QFR 0.72)', abnormal: true },
    ],
    options: [
      'Leave the mid-LAD untreated indefinitely because CULPRIT-SHOCK proved non-culprit PCI increases mortality in ALL STEMI patients',
      'Defer non-culprit revascularisation strictly because patients aged ≥75 years derive zero benefit from complete revascularisation',
      'Administer systemic alteplase to dissolve potential non-culprit plaque before deciding on PCI',
      'Perform complete revascularisation of the physiologically significant non-culprit mid-LAD stenosis (either during the index procedure or staged within 45 days — Class I, Level A in 2023 ESC ACS Guidelines; proven even in older adults ≥75 years in the FIRE trial to reduce death, MI, stroke, or ischaemia-driven revascularisation)',
      'Perform emergency on-table CABG for every single-vessel non-culprit LAD lesion immediately after RCA stenting',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Do NOT confuse stable multivessel STEMI with cardiogenic shock!\n- HAEMODYNAMICALLY STABLE STEMI with multivessel disease: Complete revascularisation (index or staged within 45 days) is CLASS I, LEVEL A in the 2023 ESC ACS Guidelines (COMPLETE trial: 26% reduction in CV death or MI)! Moreover, the landmark FIRE trial (1,445 older MI patients aged ≥75 years with multivessel disease, STEMI & NSTEMI) specifically proved that PHYSIOLOGY-GUIDED complete revascularisation significantly reduced the primary composite of death, MI, stroke, or ischaemia-driven revascularisation — INCLUDING lower all-cause mortality (9.2% vs 12.8%)!\n- ACS WITH CARDIOGENIC SHOCK ONLY: CULPRIT-SHOCK proved that immediate multivessel PCI INCREASES 30-day death or renal replacement therapy — therefore ONLY in cardiogenic shock is index PCI restricted to the culprit lesion (Class I culprit-only; Class III immediate non-culprit PCI; staged revascularisation considered later once stabilized).',
    incorrectOptionExplanations: {
      '0': 'CULPRIT-SHOCK applies EXCLUSIVELY to ACS complicated by CARDIOGENIC SHOCK — this patient is Killip class I and stable!',
      '1': 'The FIRE trial specifically enrolled older adults aged ≥75 years (median 80 yr) and proved physiology-guided complete revascularisation reduced BOTH hard MACE and all-cause death!',
      '2': 'Fibrinolysis has no role after successful primary PCI.',
      '4': 'Emergency CABG is unnecessary when straightforward staged/index PCI of a single mid-LAD lesion is safe and guideline-indicated.',
    },
    pathophysiology:
      'Non-culprit plaques in acute MI frequently harbour vulnerable thin-cap fibroatheroma inflamed by systemic post-MI cytokine surges, driving recurrent MI if left un-revascularised in stable patients; conversely, in shock, extra contrast and ischaemic time worsen renal and myocardial collapse.',
    clinicalReasoning:
      'Age 81 + STABLE STEMI (Killip I) + physiologically significant non-culprit LAD (QFR 0.72) -> COMPLETE & FIRE trials -> Complete revascularisation (index or staged within 45 days, Class I, Level A)!',
    clinicalManagementImplications:
      'Note the nuance between STEMI vs NSTEMI guidance in ESC 2023: In STEMI without shock, complete revascularisation can be guided by angiography (COMPLETE — Class I, Level A; FLOWER-MI showed FFR was not superior to angio in younger STEMI, though QFR/FFR excelled in elderly FIRE!). In NSTEMI multivessel without shock, complete revascularisation is Class IIa (with functional assessment Class IIb/IIa).',
    examinationPearl:
      'Multivessel ACS Matrix: Stable STEMI = Complete Revasc (Class I, A — COMPLETE) | Older ≥75 yr Stable STEMI/NSTEMI = Physiology-guided Complete Revasc reduces death/MI (FIRE) | Cardiogenic Shock = Culprit-ONLY at index PCI (Class I — CULPRIT-SHOCK; immediate non-culprit = Class III)!',
    commonExaminationTrap:
      'Applying CULPRIT-SHOCK (which is ONLY for cardiogenic shock!) to a haemodynamically stable 81-year-old STEMI patient.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-culprit-shock'],
    relatedModuleLinks: ['angio', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0804',
    batchId: 'phase-7a-batch-17',
    title: '2024 ESC Chronic Coronary Syndromes — Risk-Factor-Weighted Clinical Likelihood (RF-CL) model and first-line CCTA in low-to-moderate likelihood',
    category: 'Chronic coronary syndromes',
    subcategory: 'Pre-test clinical likelihood and diagnostic testing selection',
    learningObjective: 'Apply the 2024 ESC CCS Guidelines updated Risk-Factor-Weighted Clinical Likelihood (RF-CL) model: >5–50% (low-to-moderate likelihood) favours CCTA (Class I, Level A) to diagnose/exclude obstructive CAD; >15–85% favours functional imaging (stress echo, CMR, PET/SPECT — Class I); >85% (very high likelihood) or refractory angina warrants direct ICA with FFR/iFR.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '54-year-old woman with atypical exertional chest tightness, hypertension, hyperlipidaemia, normal resting ECG, and normal LVEF — calculated RF-CL of obstructive CAD is 18% (low-to-moderate clinical likelihood).',
    medicalHistory: 'No prior CAD, sinus rhythm HR 62 bpm, normal renal function (eGFR 88 mL/min/1.73 m²), BMI 25 kg/m².',
    clinicalExamination: 'BP 132/78 mmHg, HR 62 bpm regular, normal heart sounds.',
    clinicalVignette:
      'A 54-year-old woman with hypertension and dyslipidaemia presents with 3 months of intermittent exertional retrosternal discomfort. Her resting ECG and echocardiogram are normal, sinus heart rate is 62 bpm, and eGFR is 88 mL/min/1.73 m². Using the 2024 ESC Chronic Coronary Syndromes Risk-Factor-Weighted Clinical Likelihood (RF-CL) model, her clinical likelihood of obstructive CAD is 18% (low-to-moderate: >5% to 50%). Which first-line diagnostic test carries a CLASS I, LEVEL A recommendation to diagnose or rule out obstructive CAD and detect non-obstructive atherosclerosis to guide preventive therapy?',
    investigations: [
      { label: '2024 ESC RF-CL Score', value: '18% clinical likelihood of obstructive CAD (low-to-moderate >5–50% range)', abnormal: true },
      { label: 'Baseline Suitability', value: 'Sinus rhythm 62 bpm, normal eGFR 88, no prior stents or severe calcification', abnormal: false },
    ],
    options: [
      'Direct invasive coronary angiography as first-line test without prior non-invasive testing',
      'Exercise treadmill ECG alone because it has higher sensitivity and specificity than CCTA in women',
      '24-hour Holter monitor to detect silent ST-segment depression',
      'Defer all diagnostic testing and discharge without preventive assessment because 18% is below 50%',
      'Coronary CT angiography (CCTA — Class I, Level A in 2024 ESC CCS for low-to-moderate >5–50% clinical likelihood) — offers the highest negative predictive value to exclude obstructive CAD AND identifies non-obstructive plaque to target preventive statin/lifestyle therapy (SCOT-HEART)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The 2024 ESC Chronic Coronary Syndromes Guidelines replaced the old symptom-age-sex pre-test probability table with the RISK-FACTOR-WEIGHTED CLINICAL LIKELIHOOD (RF-CL) model (incorporating family history, smoking, dyslipidaemia, hypertension, diabetes — plus optional CACS reclassification!). Diagnostic pathway:\n- Very low (≤5%): Defer testing.\n- Low-to-moderate (>5% to 50%): CORONARY CT ANGIOGRAPHY (CCTA) is CLASS I, LEVEL A preferred to diagnose/exclude obstructive CAD (highest NPV!) AND uncover non-obstructive plaque, which guides preventive statin/aspirin therapy and reduced MI/CHD death in SCOT-HEART!\n- Moderate-to-high (>15% to 85%): Non-invasive functional ischaemia imaging (stress echo, stress CMR, PET, SPECT — Class I, Level B).\n- Very high (>85%) or severe angina refractory to medical therapy: Direct ICA with physiological assessment (FFR/iFR).',
    incorrectOptionExplanations: {
      '0': 'Direct ICA is NOT recommended (Class III/inappropriate) as first-line in low-to-moderate (18%) likelihood without severe refractory symptoms or high-risk features.',
      '1': 'Exercise ECG has poor sensitivity (~58%) and high false-positive rates (especially in women) and was downgraded when CCTA or functional imaging is available.',
      '2': 'Ambulatory Holter monitoring is not a diagnostic test for obstructive stable CAD.',
      '3': 'Only ≤5% ("very low" likelihood) warrants deferring testing; 18% sits squarely in the low-to-moderate (>5–50%) zone where CCTA is Class I.',
    },
    pathophysiology:
      'CCTA directly visualizes both luminal stenosis and arterial wall atherosclerosis, unmasking high-risk non-obstructive plaque invisible to functional ischaemia tests.',
    clinicalReasoning:
      '54-yr woman + RF-CL 18% (low-to-moderate >5–50%) + HR 62 sinus + normal eGFR -> 2024 ESC CCS Class I, Level A first-line test = CCTA (SCOT-HEART)!',
    clinicalManagementImplications:
      'If CCTA reveals a moderate stenosis of uncertain functional significance (50–90% or CAD-RADS 3), add CT-FFR or downstream functional imaging rather than reflexly performing ICA.',
    examinationPearl:
      '2024 ESC CCS Testing by RF-CL: ≤5% = Defer | >5–50% (low-mod) = CCTA (Class I, Level A — SCOT-HEART!) | >15–85% (mod-high) = Functional imaging (Class I) | >85% / refractory severe angina = Direct ICA + FFR/iFR!',
    commonExaminationTrap:
      'Ordering exercise treadmill ECG (downgraded) or direct ICA in a low-to-moderate (18%) RF-CL patient.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2021-chest-pain', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0805',
    batchId: 'phase-7a-batch-17',
    title: 'ANOCA / INOCA endotyping (CorMicA) — invasive coronary function testing (CFR <2.0, IMR ≥25, acetylcholine spasm) and stratified therapy',
    category: 'Chronic coronary syndromes',
    subcategory: 'ANOCA / INOCA — microvascular angina and vasospastic angina',
    learningObjective: 'Interpret invasive coronary function testing in ANOCA (normal epicardial coronaries): Coronary Microvascular Dysfunction (CMD) = CFR <2.0 and/or IMR ≥25 (treat with beta-blockers, ACEi/statin, ranolazine/nicorandil); Epicardial Vasospastic Angina = ≥90% spasm + ischaemic ECG + angina on acetylcholine (treat with calcium channel blockers + long-acting nitrates, AVOID non-selective beta-blockers!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '52-year-old woman with recurrent nocturnal and early-morning resting chest pain with transient inferior ST elevation and unobstructed coronary arteries undergoing invasive acetylcholine provocation.',
    medicalHistory: 'Smoker; previously given propranolol 40 mg TDS which WORSENED her nocturnal angina attacks.',
    clinicalExamination: 'BP 116/72 mmHg, HR 64 bpm, normal cardiac exam.',
    clinicalVignette:
      'A 52-year-old woman who smokes presents with recurrent early-morning resting chest pain accompanied by transient ST-segment elevation in leads II, III, and aVF. Her symptoms WORSENED after starting propranolol. Invasive coronary angiography shows completely unobstructed epicardial arteries (FFR 0.94, CFR 3.1, IMR 14). Intracoronary acetylcholine provocation reproduces her exact chest pain, 2.5 mm inferior ST elevation, and 95% focal spasm of the mid-RCA that resolves immediately with intracoronary nitroglycerin. Under the 2024 ESC CCS Guidelines and CorMicA strategy, what is the diagnosis and Class I first-line pharmacotherapy?',
    investigations: [
      { label: 'Microvascular Testing', value: 'FFR 0.94, CFR 3.1 (normal ≥2.0), IMR 14 (normal <25)', abnormal: false },
      { label: 'Acetylcholine Provocation', value: '95% focal mid-RCA spasm + 2.5 mm inferior ST elevation + typical angina, reversed by IC GTN', abnormal: true },
    ],
    options: [
      'Structural coronary microvascular dysfunction (CMD) — treat with high-dose non-selective beta-blocker (propranolol) as first-line therapy',
      'Non-cardiac oesophageal spasm — reassure and stop all cardiac medications',
      'Epicardial vasospastic angina (Prinzmetal / variant angina; COVADIS criteria met) — smoking cessation plus calcium channel blockers (Class I, Level A; e.g., diltiazem, verapamil, or amlodipine; may combine dihydropyridine + non-DHP CCB or add long-acting nitrate/nicorandil) and STRICTLY AVOID non-selective beta-blockers (which cause unopposed α-adrenergic vasoconstriction!)',
      'Myocardial bridging requiring immediate surgical unroofing and drug-eluting stent implantation',
      'Routine aspirin 300 mg daily plus high-dose sumatriptan for presumed migraine-related chest pain',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'This patient meets all three COVADIS diagnostic criteria for EPICARDIAL VASOSPASTIC ANGINA during intracoronary acetylcholine testing: (1) ≥90% epicardial vasoconstriction, (2) ischaemic ECG changes (transient ST elevation), and (3) reproduction of typical angina (with normal CFR 3.1 and IMR 14 excluding structural CMD!). Under the 2024 ESC CCS Guidelines (Class I for invasive coronary function testing in persistent ANOCA — CorMicA trial):\n- First-line therapy = CALCIUM CHANNEL BLOCKERS (Class I, Level A — diltiazem, verapamil, amlodipine, or combination DHP + non-DHP CCB in refractory spasm) + complete SMOKING CESSATION (strongest modifiable trigger!) + long-acting nitrates or nicorandil.\n- STRICTLY AVOID non-selective beta-blockers (like propranolol, which block β2-mediated coronary vasodilation leaving unopposed α-adrenergic vasoconstriction and WORSENING spasm!), high-dose aspirin (>325 mg, inhibits prostacyclin), triptans, and ergot alkaloids!',
    incorrectOptionExplanations: {
      '0': 'Normal CFR (3.1 ≥2.0) and normal IMR (14 <25) exclude structural CMD; non-selective beta-blockers WORSEN epicardial vasospasm via unopposed α-mediated vasoconstriction!',
      '1': 'Reproducible 95% RCA spasm with 2.5 mm ST-elevation on acetylcholine is definitively cardiac epicardial vasospastic angina (which can cause MI and fatal ventricular arrhythmias!).',
      '3': 'Stenting vasospastic segments fails because spasm migrates adjacent to the stent.',
      '4': 'Sumatriptan (5-HT1B/1D agonist) and high-dose aspirin both PROVOKE severe coronary vasospasm and are contraindicated!',
    },
    pathophysiology:
      'Vascular smooth muscle hyper-reactivity (Rho-kinase overactivation) and endothelial nitric oxide deficiency cause paradoxical acetylcholine-induced severe epicardial constriction, exacerbated by smoking and β2-blockade.',
    clinicalReasoning:
      'Smoker + early-morning rest angina + transient ST-elevation + worsened by propranolol + ACh 95% spasm (normal CFR/IMR) -> Epicardial Vasospastic Angina -> Stop smoking + CCB (Class I) + nitrates/nicorandil; AVOID non-selective beta-blockers & triptans!',
    clinicalManagementImplications:
      'Contrast the two ANOCA endotypes (CorMicA / ESC 2024 CCS): Structural CMD (CFR <2.0, IMR ≥25) -> Beta-blockers FIRST-LINE + ACEi/statin + ranolazine | Epicardial Vasospasm (≥90% spasm on ACh) -> CCBs FIRST-LINE + nitrates + STOP smoking (NO non-selective beta-blockers!).',
    examinationPearl:
      'ANOCA Endotyping (ESC 2024 CCS Class I): CMD (CFR <2.0 / IMR ≥25) = Beta-blocker first-line | Epicardial Vasospasm (≥90% ACh spasm + ECG + pain) = CCB first-line (Class I) + smoking cessation; AVOID non-selective beta-blockers (unopposed α spasm!) & triptans!',
    commonExaminationTrap:
      'Prescribing propranolol (or high-dose aspirin/triptans) to a patient with epicardial vasospastic angina, or confusing CMD thresholds (CFR <2.0, IMR ≥25) with epicardial spasm.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2020-inoca-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angio', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0806',
    batchId: 'phase-7a-batch-17',
    title: 'Intravenous iron repletion (ferric carboxymaltose / ferric derisomaltose) in HFrEF/HFmrEF — diagnostic cut-offs and oral iron failure (IRONOUT-HF)',
    category: 'Heart failure',
    subcategory: 'Iron deficiency management in heart failure',
    learningObjective: 'Diagnose iron deficiency in heart failure using HF-specific criteria (ferritin <100 ng/mL, OR ferritin 100–299 ng/mL with TSAT <20%) even WITHOUT anaemia, administer IV ferric carboxymaltose or ferric derisomaltose (Class I symptoms/QoL, Class IIa HF hospitalization reduction — AFFIRM-AHF / IRONMAN / ESC 2023 HF Update), and recognize oral iron is ineffective (IRONOUT-HF).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '69-year-old man with symptomatic HFrEF (LVEF 31%, NYHA III) on optimal quadruple GDMT, haemoglobin 134 g/L (NOT anaemic), serum ferritin 148 ng/mL, and transferrin saturation (TSAT) 14%.',
    medicalHistory: 'Recent hospitalization for decompensated HF 6 weeks ago; normal colonoscopy 1 year ago.',
    clinicalExamination: 'BP 114/68 mmHg, HR 64 bpm, euvolaemic on examination.',
    clinicalVignette:
      'A 69-year-old man with NYHA class III HFrEF (LVEF 31%) on maximally tolerated sacubitril/valsartan, bisoprolol, eplerenone, and dapagliflozin has persistent exertional fatigue. Laboratory testing shows haemoglobin 134 g/L (non-anaemic), serum ferritin 148 ng/mL, and transferrin saturation (TSAT) 14%. Under the 2023 ESC Heart Failure Focused Update (incorporating AFFIRM-AHF, IRONMAN, and HEART-FID), what is the MOST appropriate next intervention?',
    investigations: [
      { label: 'Iron Studies & FBC', value: 'Hb 134 g/L (normal); Ferritin 148 ng/mL + TSAT 14% (<20%) -> Functional iron deficiency in HF!', abnormal: true },
    ],
    options: [
      'No iron therapy is indicated because haemoglobin is normal (134 g/L) and ferritin exceeds 100 ng/mL',
      'Administer intravenous iron supplementation (ferric carboxymaltose or ferric derisomaltose) — Class I, Level A to improve symptoms and quality of life (and Class IIa, Level A to reduce HF hospitalizations) in symptomatic HFrEF/HFmrEF meeting HF iron-deficiency criteria (ferritin <100 ng/mL OR ferritin 100–299 ng/mL with TSAT <20%), regardless of anaemia!',
      'Start oral ferrous sulfate 200 mg three times daily because oral iron matches IV iron in heart failure',
      'Administer subcutaneous darbepoetin alfa (erythropoiesis-stimulating agent) to boost haemoglobin to 150 g/L',
      'Transfuse 2 units of packed red blood cells to increase myocardial oxygen delivery',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Because heart failure is a chronic inflammatory state elevating ferritin (an acute-phase reactant), HF-specific iron deficiency is defined as:\n- Serum ferritin <100 ng/mL (absolute deficiency), OR\n- Serum ferritin 100–299 ng/mL WITH transferrin saturation (TSAT) <20% (functional deficiency — THIS PATIENT: ferritin 148 + TSAT 14%!) — REGARDLESS OF HAEMOGLOBIN LEVEL (iron is essential for skeletal and cardiac mitochondrial oxidative phosphorylation independent of erythropoiesis!).\nUnder the 2023 ESC HF Focused Update:\n- IV ferric carboxymaltose or ferric derisomaltose is CLASS I, LEVEL A to alleviate HF symptoms and improve QoL, and CLASS IIa, LEVEL A to reduce HF hospitalizations in symptomatic HFrEF/HFmrEF!\n- Oral iron FAILED to improve peak VO2 or ferritin meaningfully in IRONOUT-HF (elevated hepcidin blocks gut ferroportin absorption!).\n- ESAs (darbepoetin) FAILED in RED-HF and increased thromboembolism/stroke — CLASS III HARM!',
    incorrectOptionExplanations: {
      '0': 'Neither normal haemoglobin (134 g/L) nor ferritin 100–299 ng/mL excludes HF iron deficiency when TSAT is <20% (14%).',
      '2': 'IRONOUT-HF proved oral iron polysaccharide fails to replete iron stores or improve exercise capacity in HFrEF because chronic inflammation elevates hepcidin and blocks intestinal iron absorption.',
      '3': 'RED-HF proved darbepoetin alfa provides zero mortality/HF benefit while significantly increasing thromboembolic events and ischaemic stroke — strictly Class III in ESC HF Guidelines!',
      '4': 'Red blood cell transfusion at Hb 134 g/L is inappropriate and precipitates volume overload.',
    },
    pathophysiology:
      'Inflammation-induced hepatic hepcidin degrades intestinal ferroportin (blocking oral iron absorption) and traps iron inside reticuloendothelial macrophages, starving cardiomyocytes and skeletal muscle mitochondria of iron-sulfur clusters.',
    clinicalReasoning:
      'Symptomatic HFrEF (LVEF 31%) + normal Hb 134 + Ferritin 148 + TSAT 14% (<20%) -> Meets HF iron-deficiency criteria -> IV ferric carboxymaltose / ferric derisomaltose (ESC 2023 Class I symptoms / Class IIa HF hosp)!',
    clinicalManagementImplications:
      'Also always investigate unexplained new iron deficiency (especially absolute ferritin <30–50 ng/mL or anaemia) for occult GI blood loss or malignancy.',
    examinationPearl:
      'HF Iron Deficiency Definition: Ferritin <100 ng/mL OR (Ferritin 100–299 + TSAT <20%), EVEN WITHOUT ANAEMIA! Treatment = IV ferric carboxymaltose / derisomaltose (ESC 2023: Class I QoL/symptoms, Class IIa HF hosp). Oral iron fails (IRONOUT-HF); ESAs/darbepoetin = Class III HARM (RED-HF)!',
    commonExaminationTrap:
      'Withholding IV iron because haemoglobin is normal (134 g/L) or prescribing oral ferrous sulfate (which fails due to hepcidin blockade).',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0807',
    batchId: 'phase-7a-batch-17',
    title: 'HFpEF obesity phenotype and non-steroidal MRA (FINEARTS-HF / STEP-HFpEF) + SGLT2i (Class I, Level A) cornerstone management',
    category: 'Heart failure',
    subcategory: 'HFpEF pharmacotherapy and phenotype-directed care',
    learningObjective: 'Apply the 2023 ESC HF Focused Update Class I, Level A recommendation for SGLT2 inhibitors (empagliflozin / dapagliflozin — EMPEROR-Preserved / DELIVER) across HFpEF/HFmrEF, recognize finerenone (FINEARTS-HF) reducing worsening HF/CV death, and identify GLP-1/GIP receptor agonists (semaglutide STEP-HFpEF / tirzepatide SUMMIT) improving symptoms/events in obesity-related HFpEF.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '67-year-old woman with obesity-related HFpEF (LVEF 62%, BMI 36.5 kg/m², NYHA class III, NT-proBNP 920 pg/mL, eGFR 66 mL/min/1.73 m², K+ 4.2 mmol/L, no diabetes).',
    medicalHistory: 'Hypertension well controlled on amlodipine and losartan; taking bumetanide 1 mg daily for oedema.',
    clinicalExamination: 'BP 126/74 mmHg, HR 72 bpm, BMI 36.5 kg/m², trace ankle oedema.',
    clinicalVignette:
      'A 67-year-old non-diabetic woman with obesity-related HFpEF (LVEF 62%, BMI 36.5 kg/m², NYHA class III, NT-proBNP 920 pg/mL, eGFR 66 mL/min/1.73 m², K+ 4.2 mmol/L) has persistent exertional dyspnoea and impaired exercise capacity despite controlled blood pressure and loop diuretics. Based on the 2023 ESC HF Focused Update and recent landmark HFpEF trials (EMPEROR-Preserved, DELIVER, STEP-HFpEF, FINEARTS-HF), what is the MOST appropriate disease-modifying regimen to initiate?',
    investigations: [
      { label: 'HFpEF Phenotype', value: 'LVEF 62%, BMI 36.5 kg/m², non-diabetic, NT-proBNP 920 pg/mL, eGFR 66, K+ 4.2', abnormal: true },
    ],
    options: [
      'Withhold SGLT2 inhibitors because she does not have type 2 diabetes mellitus',
      'Start high-dose beta-blocker (carvedilol 25 mg twice daily) as Class I disease-modifying mortality therapy for HFpEF',
      'Start ivabradine 7.5 mg twice daily to lower resting heart rate below 55 bpm',
      'Discontinue loop diuretics and start oral sildenafil 20 mg TDS to reduce LV stiffness',
      'Initiate an SGLT2 inhibitor (empagliflozin or dapagliflozin — Class I, Level A in 2023 ESC HF Update regardless of diabetes status!) AND address the obesity/HFpEF phenotype with an incretin agonist (semaglutide [STEP-HFpEF] / tirzepatide [SUMMIT]) and consider an MRA (finerenone [FINEARTS-HF] or spironolactone)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'HFpEF therapy has undergone a historic transformation:\n1. SGLT2 INHIBITORS (empagliflozin [EMPEROR-Preserved] or dapagliflozin [DELIVER]) are the ONLY CLASS I, LEVEL A foundational disease-modifying therapy for ALL patients with HFpEF/HFmrEF in the 2023 ESC HF Focused Update — proven equally effective WITH OR WITHOUT DIABETES!\n2. OBESITY-RELATED HFpEF (BMI ≥30 kg/m²): Semaglutide (STEP-HFpEF) produced large KCCQ symptom/QoL and 6-minute walk improvements + CRP/weight reductions, and tirzepatide (SUMMIT) additionally proved significant reduction in CV death or worsening HF events!\n3. NON-STEROIDAL MRA (finerenone): FINEARTS-HF (6,001 patients with HFmrEF/HFpEF) demonstrated a significant 16% reduction in total worsening HF events and CV death (rate ratio 0.84) with lower hyperkalaemia/gynaecomastia than steroidal MRAs (while spironolactone/ARNI carry Class IIb in ACC/AHA 2022).\n4. Beta-blockers have NO proven benefit in uncomplicated HFpEF (and worsen chronotropic incompetence!), and sildenafil FAILED in RELAX.',
    incorrectOptionExplanations: {
      '0': 'EMPEROR-Preserved and DELIVER proved identical ~20% reductions in CV death/HF hospitalization in NON-DIABETIC and diabetic HFpEF patients (Class I, Level A in ESC 2023).',
      '1': 'Beta-blockers have no Class I indication in isolated HFpEF without AF/CAD and frequently worsen exertional dyspnoea via chronotropic incompetence.',
      '2': 'Ivabradine failed to improve outcomes in HFpEF (EDIFY trial) and impairs heart-rate reserve.',
      '3': 'Sildenafil showed ZERO benefit in HFpEF in the RELAX trial (and is not recommended).',
    },
    pathophysiology:
      'Visceral/epicardial adiposity drives systemic microvascular inflammation, pericardial restraint, plasma volume expansion, and titin phosphorylation loss in obesity-HFpEF; SGLT2i, incretin-mediated weight/inflammation reduction, and mineralocorticoid blockade directly reverse these pathways.',
    clinicalReasoning:
      'Non-diabetic obesity-HFpEF (LVEF 62%, BMI 36.5) -> SGLT2i FIRST-LINE (Class I, A regardless of diabetes!) + obesity-HFpEF incretin therapy (semaglutide/tirzepatide) + MRA (finerenone FINEARTS-HF)!',
    clinicalManagementImplications:
      'Note that in obesity-HFpEF, NT-proBNP levels are paradoxically LOWER (~20–30% suppressed by adipose neprilysin/NPR-C clearance) for a given wedge pressure — so lower NT-proBNP does not rule out severe congestion!',
    examinationPearl:
      'HFpEF Pillars: SGLT2i = Class I, Level A (ESC 2023 — diabetic OR non-diabetic!) | Obesity-HFpEF = Semaglutide (STEP-HFpEF) / Tirzepatide (SUMMIT) | Non-steroidal MRA = Finerenone (FINEARTS-HF, -16% worsening HF/CV death)! Sildenafil (RELAX) & ivabradine (EDIFY) FAILED!',
    commonExaminationTrap:
      'Withholding SGLT2i because the patient is non-diabetic, or prescribing beta-blockers/sildenafil as HFpEF disease-modifying therapy.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-2023-hfpef-ecdp', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0808',
    batchId: 'phase-7a-batch-17',
    title: 'Cardiac myosin inhibitors (mavacamten / aficamten) in symptomatic obstructive HCM — mechanism, LVEF <50% interruption rule, and CYP2C19 monitoring',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy — cardiac myosin inhibitors',
    learningObjective: 'Apply 2023 ESC Cardiomyopathy & 2024 AHA/ACC HCM Guidelines for cardiac myosin inhibitors (mavacamten — EXPLORER-HCM / VALOR-HCM): Class IIa (ESC) / Class I (AHA/ACC 2024) second-line therapy for persistent symptomatic obstructive HCM (LVOT gradient ≥30–50 mmHg) refractory to beta-blockers/verapamil, with MANDATORY serial echo LVEF monitoring and immediate drug interruption if LVEF drops <50%.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '55-year-old man with symptomatic obstructive HCM (NYHA class III, resting LVOT gradient 68 mmHg rising to 96 mmHg with Valsalva, LVEF 70%) despite maximally tolerated bisoprolol 10 mg daily, who wishes to avoid surgical myectomy if possible.',
    medicalHistory: 'Disopyramide caused intolerable urinary retention and QTc prolongation; normal renal and hepatic function.',
    clinicalExamination: 'BP 124/74 mmHg, HR 58 bpm, loud harsh systolic murmur increasing sharply on Valsalva.',
    clinicalVignette:
      'A 55-year-old man with symptomatic obstructive hypertrophic cardiomyopathy (NYHA class III, LVEF 70%, resting LVOT gradient 68 mmHg increasing to 96 mmHg on Valsalva) remains severely limited despite maximally tolerated bisoprolol and was intolerant of disopyramide. He prefers a medical alternative before septal reduction therapy. Mavacamten is proposed based on EXPLORER-HCM and VALOR-HCM. Which statement accurately describes its guideline role and mandatory safety monitoring?',
    investigations: [
      { label: 'Echocardiogram', value: 'Asymmetric septal hypertrophy 22 mm, SAM, resting LVOT gradient 68 mmHg (Valsalva 96 mmHg), LVEF 70%', abnormal: true },
    ],
    options: [
      'Mavacamten is an allosteric cardiac myosin ATPase inhibitor that reduces excessive actin-myosin cross-bridge formation (reducing LVOT obstruction and improving NYHA class/pVO2 in EXPLORER-HCM and reducing need for septal reduction in VALOR-HCM — Class IIa ESC 2023 / Class I AHA/ACC 2024), requires scheduled echocardiographic LVEF surveillance, and MUST be temporarily interrupted if LVEF falls below 50% (and is contraindicated in pregnancy/teratogenic)',
      'Mavacamten is a positive inotrope that increases systolic contractility to overcome LVOT obstruction, and requires no echocardiographic follow-up once started',
      'Mavacamten is Class I first-line therapy BEFORE trying beta-blockers or non-DHP calcium channel blockers in asymptomatic non-obstructive HCM',
      'If LVEF falls to 44% on mavacamten, double the dose immediately to suppress dynamic gradients further',
      'Mavacamten is completely safe throughout pregnancy and has zero CYP2C19/CYP3A4 drug interactions',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Mavacamten is a selective, reversible allosteric inhibitor of cardiac β-myosin heavy chain ATPase that shifts myosin heads into the energy-conserving "super-relaxed" (SRX) state, decreasing excessive actin-myosin cross-bridges that drive hypercontractility and SAM-mediated LVOT obstruction.\n- Evidence: EXPLORER-HCM (marked gradient drop, improved pVO2 & NYHA class) and VALOR-HCM (only ~18% on mavacamten vs ~77% on placebo remained eligible for septal reduction therapy at 16 weeks!).\n- Guidelines: Second-line therapy (AFTER beta-blocker or verapamil/diltiazem) in persistent symptomatic obstructive HCM (Class IIa, Level A in 2023 ESC Cardiomyopathies; upgraded to Class I, Level B in 2024 AHA/ACC HCM Guidelines — alongside disopyramide or septal reduction therapy!).\n- Mandatory Safety Rules: (1) Do NOT initiate if baseline LVEF <55%; (2) Regular REMS/echo monitoring of Valsalva LVOT gradient AND LVEF — INTERRUPT IMMEDIATELY if LVEF drops <50%! (3) Strictly teratogenic (contraception required); (4) CYP2C19 genotyping (Europe) & CYP2C19/CYP3A4 drug-interaction checks (avoid omeprazole, fluconazole, clarithromycin!).',
    incorrectOptionExplanations: {
      '1': 'Mavacamten is a NEGATIVE inotrope (reduces hypercontractility) and carries a strict boxed warning/REMS requiring serial echo LVEF monitoring because ~5–10% develop reversible systolic dysfunction (LVEF <50%).',
      '2': 'First-line therapy in obstructive HCM remains non-vasodilating beta-blockers (Class I), followed by verapamil/diltiazem; mavacamten is NOT indicated in asymptomatic patients or non-obstructive HCM (ODYSSEY-HCM negative!).',
      '3': 'LVEF <50% (44%) mandates IMMEDIATE TEMPORARY INTERRUPTION of mavacamten until LVEF recovers ≥50%, NEVER dose escalation!',
      '4': 'Mavacamten is teratogenic (strictly contraindicated in pregnancy) and has major CYP2C19/CYP3A4 interactions (e.g., strong inhibitors like omeprazole/voriconazole cause toxic accumulation and systolic HF).',
    },
    pathophysiology:
      'Sarcomeric mutations destabilize the myosin super-relaxed state, producing excessive actin-myosin cross-bridges, hyperdynamic systolic emptying, Venturi/drag SAM, and high myocardial energetic cost; mavacamten restores normal cross-bridge equilibrium.',
    clinicalReasoning:
      'Obstructive HCM (gradient 68/96, NYHA III, LVEF 70%) refractory to beta-blocker -> Second-line Mavacamten (Class IIa ESC / Class I AHA-ACC 2024) -> Serial echo surveillance -> STOP immediately if LVEF <50% + avoid in pregnancy + check CYP2C19/3A4!',
    clinicalManagementImplications:
      'Also remember: vasodilators (dihydropyridine CCBs like amlodipine, ACEi/ARBs, nitrates), digoxin, and high-dose diuretics WORSEN LVOT obstruction in obstructive HCM and should be avoided!',
    examinationPearl:
      'Mavacamten (EXPLORER-HCM / VALOR-HCM): Cardiac myosin ATPase inhibitor for symptomatic OBSTRUCTIVE HCM refractory to BB/verapamil (Class IIa ESC / Class I AHA 2024). Rules: Baseline LVEF ≥55% | INTERRUPT if LVEF <50% | Teratogenic | CYP2C19/CYP3A4 checks!',
    commonExaminationTrap:
      'Continuing mavacamten when LVEF falls to 44% or using it as first-line therapy in asymptomatic/non-obstructive HCM.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0809',
    batchId: 'phase-7a-batch-17',
    title: 'High-risk genetic dilated/non-dilated LV cardiomyopathy (LMNA, FLNC, RBM20, DSP, TMEM43) — early primary-prevention ICD even when LVEF >35%',
    category: 'Cardiomyopathies',
    subcategory: 'Genotype-guided sudden cardiac death risk stratification in DCM/NDLVC',
    learningObjective: 'Apply the 2023 ESC Cardiomyopathy Guidelines genotype-first ICD paradigm: pathogenic variants in high-risk arrhythmogenic genes (LMNA, FLNC, RBM20, DSP, PLN, TMEM43) confer high sudden cardiac death risk EVEN WHEN LVEF IS >35% (e.g., LVEF 36–50%), warranting earlier primary-prevention ICD (Class IIa) using gene-specific risk calculators (LMNA-risk VTA ≥10% at 5 years + manifest phenotype) rather than waiting for LVEF ≤35%.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '38-year-old man with a confirmed pathogenic LMNA (Lamin A/C) truncating mutation, LVEF 44%, first-degree AV block (PR 240 ms), frequent NSVT on Holter, and mid-wall septal LGE on CMR.',
    medicalHistory: 'Father died suddenly at age 43; currently NYHA class I–II on ramipril and bisoprolol; calculated 5-year LMNA-risk VTA score is 26%.',
    clinicalExamination: 'BP 118/72 mmHg, HR 60 bpm, mild proximal skeletal muscle weakness.',
    clinicalVignette:
      'A 38-year-old man with a confirmed pathogenic truncating LMNA (Lamin A/C) variant presents for sudden cardiac death risk assessment. His father died suddenly at age 43. Investigations reveal LVEF 44%, PR interval 240 ms (first-degree AV block), multiple runs of non-sustained VT on Holter monitoring, and mid-wall septal late gadolinium enhancement on cardiac MRI. His calculated 5-year LMNA-risk VTA score is 26%. Under the 2023 ESC Cardiomyopathy Guidelines, what is the MOST appropriate device recommendation?',
    investigations: [
      { label: 'Genetics & Risk Score', value: 'Pathogenic truncating LMNA variant; 5-year LMNA-risk VTA score 26% (threshold ≥10%)', abnormal: true },
      { label: 'Phenotype', value: 'LVEF 44% (>35%!), PR 240 ms (AV conduction disease), NSVT, septal mid-wall LGE', abnormal: true },
    ],
    options: [
      'Defer ICD implantation strictly until LVEF falls to ≤35% because non-ischaemic cardiomyopathy never qualifies for an ICD above LVEF 35%',
      'Implant a leadless VVI pacemaker for first-degree AV block and avoid defibrillator therapy',
      'Start oral flecainide to suppress NSVT and repeat echocardiography in 2 years',
      'Implant a primary-prevention ICD now (Class IIa, Level B in 2023 ESC Cardiomyopathy Guidelines) — LMNA is a high-risk malignant arrhythmogenic genotype in which ICD implantation is recommended at LVEF >35% when 5-year VTA risk is ≥10% accompanied by manifest cardiac phenotype (NSVT, LVEF <50%, or AV conduction delay)',
      'Clear him for unrestricted high-intensity competitive marathon running because LVEF is >40%',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'A landmark paradigm shift of the 2023 ESC Cardiomyopathy Guidelines (and 2022 ESC VA/SCD Guidelines) is GENOTYPE-GUIDED SCD RISK STRATIFICATION moving beyond the blunt LVEF ≤35% cut-off! Pathogenic variants in high-risk arrhythmogenic genes — notably LMNA (Lamin A/C), FLNC (truncating Filamin C), RBM20, DSP (Desmoplakin), PLN, and TMEM43 — cause life-threatening ventricular arrhythmias and conduction collapse LONG BEFORE LVEF falls below 35%!\nSpecifically for LMNA (Class IIa, Level B): Primary-prevention ICD SHOULD be considered when 5-year predicted risk of life-threatening ventricular tachyarrhythmia (LMNA-risk VTA calculator) is ≥10% AND a manifest cardiac phenotype is present (NSVT, LVEF <50%, OR AV conduction delay — this patient has ALL THREE plus 26% 5-year risk!).\nNote also: High-intensity competitive endurance sports are CONTRAINDICATED (Class III) in LMNA cardiomyopathy because vigorous exercise accelerates LV dysfunction and fatal arrhythmias!',
    incorrectOptionExplanations: {
      '0': 'Waiting for LVEF ≤35% in malignant genotypes like LMNA, truncating FLNC, RBM20, or DSP leads to preventable sudden cardiac death — the 2023 ESC guidelines explicitly recommend ICD above 35%!',
      '1': 'If an LMNA patient develops a pacing indication (AV block), they should receive a transvenous ICD (or CRT-D) rather than a pacemaker alone because of extreme VT/VF risk!',
      '2': 'Class IC antiarrhythmics (flecainide) are strictly Class III contraindicated in structural heart disease/cardiomyopathy with myocardial scar (LGE).',
      '4': 'High-intensity competitive exercise is Class III contraindicated in LMNA cardiomyopathy (as well as ARVC/PKP2)!',
    },
    pathophysiology:
      'Nuclear envelope lamin A/C deficiency causes progressive fibro-fatty degeneration targeting the interventricular septum and His-Purkinje system early, creating macro-reentrant VT circuits and high-grade AV block well before global LVEF falls ≤35%.',
    clinicalReasoning:
      'LMNA truncating variant + LVEF 44% + PR 240 ms + NSVT + septal LGE + 5-yr LMNA-risk VTA 26% (≥10%) -> High-risk genotype -> Primary-prevention ICD NOW despite LVEF >35% (ESC 2023 Class IIa, Level B)!',
    clinicalManagementImplications:
      'Memorize the 2023 ESC High-Risk Arrhythmogenic DCM/NDLVC Genes warranting ICD consideration at LVEF >35% (e.g., LVEF <50% + LGE/syncope/NSVT): LMNA, FLNC (truncating), RBM20, DSP, PLN, TMEM43!',
    examinationPearl:
      '2023 ESC Genotype-First ICD Rule: NEVER wait for LVEF ≤35% in high-risk genes (LMNA, FLNC, RBM20, DSP, PLN, TMEM43)! For LMNA: 5-yr LMNA-risk VTA ≥10% + manifest phenotype (NSVT, LVEF <50%, or AV block) = Class IIa ICD! Also: High-intensity sports = Class III in LMNA & ARVC!',
    commonExaminationTrap:
      'Denying a primary-prevention ICD to an LMNA carrier with AV block, NSVT, and LGE solely because LVEF is 44% (>35%).',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0810',
    batchId: 'phase-7a-batch-17',
    title: 'Fabry disease cardiomyopathy — α-galactosidase A testing (men) vs GLA genetic testing (women), inferolateral LGE, and low native T1 on CMR',
    category: 'Cardiomyopathies',
    subcategory: 'Infiltrative/storage HCM phenocopies — Fabry disease',
    learningObjective: 'Recognize Anderson-Fabry disease as an X-linked HCM phenocopy (low native T1 on CMR due to glycosphingolipid storage, basal inferolateral LGE, short PR interval, acroparesthesias/angiokeratomas/proteinuria) and know the critical diagnostic rule: enzyme α-galactosidase A activity diagnoses MEN, whereas WOMEN require direct GLA gene sequencing because X-inactivation yields normal enzyme activity in >30–50% of affected females!',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '47-year-old woman with unexplained concentric LV hypertrophy (wall thickness 16 mm), mild proteinuria, cornea verticillata, basal inferolateral LGE, and markedly LOW native T1 (880 ms at 1.5 T) on CMR.',
    medicalHistory: 'Normal blood pressure; mother had cryptogenic stroke at age 52; leukocyte α-galactosidase A enzyme activity returned NORMAL.',
    clinicalExamination: 'BP 118/72 mmHg, HR 62 bpm, small dark-red angiokeratomas around umbilicus.',
    clinicalVignette:
      'A 47-year-old normotensive woman with unexplained concentric LV hypertrophy (16 mm), mild proteinuria, and cornea verticillata undergoes cardiac MRI, which shows markedly LOW myocardial native T1 (880 ms at 1.5 T; normal ~950–1,050 ms) with focal mid-wall late gadolinium enhancement in the basal inferolateral wall. A colleague ordered leukocyte α-galactosidase A enzyme activity, which returned within the normal reference range, and proposes ruling out Fabry disease. What is the MOST appropriate next diagnostic step?',
    investigations: [
      { label: 'Cardiac MRI', value: 'Concentric LVH 16 mm, markedly LOW native T1 (880 ms at 1.5 T), basal inferolateral LGE', abnormal: true },
      { label: 'Enzyme Assay', value: 'Leukocyte α-galactosidase A activity: NORMAL (female patient!)', abnormal: false },
    ],
    options: [
      'Exclude Fabry disease definitively because normal α-galactosidase A activity has 100% negative predictive value in both men and women',
      'Diagnose cardiac ATTR amyloidosis because low native T1 is pathognomonic for amyloid deposition',
      'Perform bone scintigraphy (99mTc-DPD) because normal enzyme activity rules out all X-linked storage disorders',
      'Start empirical tafamidis immediately without genetic testing',
      'Perform direct GLA gene sequencing (and plasma lyso-Gb3) — because Fabry disease is X-linked, random X-chromosome inactivation causes NORMAL α-galactosidase A enzyme activity in 30–50% of affected heterozygous WOMEN, making genetic testing mandatory to diagnose or exclude Fabry disease in females!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Anderson-Fabry disease is an X-linked lysosomal storage disorder caused by GLA gene mutations leading to globotriaosylceramide (Gb3) accumulation. Key board-exam diagnostic pillars:\n1. SEX-SPECIFIC TESTING RULE: In MEN (hemizygous), markedly reduced leukocyte/plasma α-galactosidase A activity is diagnostic (confirmed by GLA genotyping). In WOMEN (heterozygous), random X-chromosome inactivation (lyonization) yields NORMAL enzyme activity in 30–50%+ of clinically affected females — therefore DIRECT GLA GENE SEQUENCING IS MANDATORY in women!\n2. CMR SIGNATURE: Because glycosphingolipid (fat-like) lowers T1 relaxation time, Fabry disease is the classic HCM phenocopy with MARKEDLY LOW NATIVE T1 (in contrast to cardiac amyloidosis, which has markedly HIGH native T1 and high ECV!), paired with characteristic BASAL INFEROLATERAL mid-wall LGE (where pseudonormalization of T1 occurs due to fibrosis)!',
    incorrectOptionExplanations: {
      '0': 'Normal α-galactosidase A activity NEVER excludes Fabry disease in women because of random X-inactivation!',
      '1': 'Cardiac amyloidosis produces markedly ELEVATED native T1 and ECV (>40%), the exact opposite of Fabry disease (LOW native T1) and iron overload (low T1 & low T2*)!',
      '2': '99mTc-DPD diagnoses ATTR amyloidosis, not Fabry disease.',
      '3': 'Tafamidis is a TTR stabilizer for ATTR amyloidosis; Fabry disease is treated with enzyme replacement therapy (agalsidase alfa/beta) or oral chaperone therapy (migalastat — only for amenable GLA mutations!).',
    },
    pathophysiology:
      'Deficient lysosomal α-galactosidase A causes intracellular glycosphingolipid (Gb3) accumulation in cardiomyocytes, podocytes, and vascular endothelium, driving concentric hypertrophy, low native T1, conduction disease, and basal inferolateral replacement fibrosis.',
    clinicalReasoning:
      'Woman + concentric LVH + proteinuria + cornea verticillata + angiokeratomas + LOW CMR native T1 + basal inferolateral LGE + normal enzyme -> Classic Fabry disease in female -> Direct GLA gene sequencing (NEVER exclude on normal enzyme in a woman)!',
    clinicalManagementImplications:
      'Once GLA mutation is confirmed, determine amenability to oral pharmacological chaperone therapy (migalastat) versus IV enzyme replacement therapy (agalsidase alfa/beta or pegunigalsidase alfa), and offer cascade family screening!',
    examinationPearl:
      'Fabry Disease Rules: CMR = LOW Native T1 + Basal Inferolateral LGE (vs Amyloid = HIGH Native T1 + High ECV)! Testing: MEN = α-Gal A enzyme + GLA gene | WOMEN = GLA GENE SEQUENCING MANDATORY (normal enzyme in ~40% due to X-inactivation)!',
    commonExaminationTrap:
      'Ruling out Fabry disease in a female patient based on a normal α-galactosidase A enzyme assay, or confusing low native T1 (Fabry/iron) with high native T1 (amyloid).',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0811',
    batchId: 'phase-7a-batch-17',
    title: '2024 ESC AF Guidelines — CHA2DS2-VA score (removing sex category) and anticoagulation thresholds (≥2 Class I, 1 Class IIa)',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation stroke risk stratification (2024 ESC update)',
    learningObjective: 'Apply the 2024 ESC Atrial Fibrillation Guidelines transition from CHA2DS2-VASc to the sex-neutral CHA2DS2-VA score (removing female sex as a scoring point, since female sex is an age-dependent risk modifier rather than an independent risk factor), with OAC Class I at CHA2DS2-VA ≥2 and Class IIa at CHA2DS2-VA = 1.',
    difficulty: 'Advanced',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '58-year-old woman with paroxysmal non-valvular atrial fibrillation and well-controlled hypertension as her sole vascular risk factor (no HF, diabetes, stroke, vascular disease, or age ≥65).',
    medicalHistory: 'Hypertension treated with amlodipine; no HCM, cardiac amyloidosis, or mitral stenosis; normal renal function.',
    clinicalExamination: 'BP 126/76 mmHg, HR 68 bpm sinus rhythm.',
    clinicalVignette:
      'A 58-year-old woman with paroxysmal atrial fibrillation has hypertension as her ONLY comorbidity (no heart failure, diabetes, prior stroke/TIA, vascular disease, HCM, or amyloidosis). Under the 2024 ESC Atrial Fibrillation Guidelines (which introduced the AF-CARE framework and updated stroke risk scoring), what is her stroke risk score and anticoagulation recommendation class compared with older CHA2DS2-VASc scoring?',
    investigations: [
      { label: 'Risk Factors', value: 'Age 58, Female sex, Hypertension (no HF, DM, Stroke/TIA, Vascular disease)', abnormal: false },
    ],
    options: [
      'Her 2024 ESC score is CHA2DS2-VA = 2 (female sex + hypertension), giving a Class I mandate for warfarin only',
      'Female sex alone automatically mandates Class I lifelong DOAC therapy in the 2024 ESC AF Guidelines',
      'Under the 2024 ESC AF Guidelines, female sex ("Sc") was REMOVED to create the sex-neutral CHA2DS2-VA score: her score is CHA2DS2-VA = 1 (hypertension alone), giving a Class IIa recommendation to CONSIDER oral anticoagulation (DOAC preferred), whereas CHA2DS2-VA ≥2 is Class I (and note HCM/cardiac amyloidosis mandate OAC regardless of score!)',
      'Under the 2024 ESC AF Guidelines, CHA2DS2-VA = 1 is treated with aspirin 75 mg daily instead of OAC',
      'Both 2024 ESC and 2023 ACC/AHA guidelines completely abandoned clinical risk scores in favour of left atrial appendage velocity alone',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A flagship update of the 2024 ESC Atrial Fibrillation Guidelines (AF-CARE pathway) is replacing CHA2DS2-VASc with the sex-neutral **CHA2DS2-VA** score (0–8 points) — removing the "Sc" (female sex) criterion because female sex is a risk modifier in older/higher-risk women rather than an independent risk factor, and sex-specific cut-offs complicated clinical practice and excluded non-binary/transgender individuals!\nExact 2024 ESC CHA2DS2-VA Anticoagulation Cut-offs:\n- CHA2DS2-VA ≥2 -> CLASS I, Level C (recommended)\n- CHA2DS2-VA = 1 -> CLASS IIa, Level C (should be considered — THIS PATIENT: hypertension alone = 1 point!)\n- CHA2DS2-VA = 0 -> No OAC (unless HCM or cardiac amyloidosis, which mandate Class I OAC REGARDLESS of CHA2DS2-VA score!)\n- Aspirin/antiplatelets for AF stroke prevention -> STRICTLY CLASS III (no benefit, real bleeding!).\n(Contrast: 2023 ACC/AHA AF Guidelines still cite CHA2DS2-VASc [≥2 men / ≥3 women = Class I; 1 man / 2 women = Class IIa] alongside alternative validated tools like ATRIA/GARFIELD-AF.)',
    incorrectOptionExplanations: {
      '0': 'Female sex no longer adds a point in the 2024 ESC CHA2DS2-VA score (so her score is 1, not 2), and DOACs are preferred over warfarin in non-valvular AF.',
      '1': 'Even under old CHA2DS2-VASc, isolated female sex (score 1) NEVER merited OAC; in 2024 ESC CHA2DS2-VA, female sex is omitted entirely.',
      '3': 'Antiplatelet therapy (aspirin/clopidogrel) is strictly CLASS III (NOT recommended) as an alternative to OAC for AF stroke prevention!',
      '4': 'Clinical scoring remains the foundation (CHA2DS2-VA in ESC 2024; CHA2DS2-VASc/validated tools in ACC/AHA 2023).',
    },
    pathophysiology:
      'Hypertension promotes atrial fibrosis, endothelial dysfunction, and stasis in the left atrial appendage, driving cardioembolic thrombus formation proportional to cumulative vascular risk factors.',
    clinicalReasoning:
      '58-yr woman + HTN only -> 2024 ESC removed "Sc" -> CHA2DS2-VA = 1 -> Class IIa consider OAC (DOAC preferred)! (CHA2DS2-VA ≥2 = Class I; HCM/amyloid = Class I regardless of score; Aspirin = Class III!)',
    clinicalManagementImplications:
      'Remember the 2024 ESC AF-CARE acronym: [C] Comorbidity & risk factor management | [A] Avoid stroke & thromboembolism (CHA2DS2-VA) | [R] Reduce symptoms by rate & rhythm control | [E] Evaluation & dynamic reassessment!',
    examinationPearl:
      '2024 ESC AF Guidelines Update: Sex-neutral CHA2DS2-VA (removed female sex!) -> ≥2 = Class I OAC | 1 = Class IIa OAC | HCM or Cardiac Amyloidosis = Class I OAC regardless of score! Antiplatelets for AF stroke prevention = Class III! Framework = AF-CARE!',
    commonExaminationTrap:
      'Adding 1 point for female sex under the 2024 ESC AF Guidelines (giving score 2/Class I instead of CHA2DS2-VA 1/Class IIa) or prescribing aspirin for score 1.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0812',
    batchId: 'phase-7a-batch-17',
    title: 'Pre-excited atrial fibrillation (WPW syndrome) — avoidance of AV nodal blockers (Class III HARM) and immediate cardioversion or IV procainamide/ibutilide',
    category: 'Arrhythmias',
    subcategory: 'Wolff-Parkinson-White syndrome and pre-excited AF',
    learningObjective: 'Recognize pre-excited atrial fibrillation (irregularly irregular broad-complex tachycardia with varying QRS morphology and very rapid ventricular rates >200–250 bpm), strictly avoid ALL AV nodal blocking drugs (adenosine, verapamil, diltiazem, digoxin, beta-blockers, IV amiodarone — Class III HARM precipitating VF!), and treat with synchronized DC cardioversion (if unstable or preferred) or IV procainamide/ibutilide (if stable) followed by catheter ablation.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 70,
    patientDemographics: '26-year-old man presenting to the ED with palpitations and dizziness; 12-lead ECG shows an irregularly irregular broad-complex tachycardia at 220–260 bpm with beat-to-beat variation in QRS width and morphology (shortest pre-excited R-R interval 220 ms).',
    medicalHistory: 'Prior baseline ECG showed short PR interval and delta waves; BP 102/64 mmHg, alert.',
    clinicalExamination: 'BP 102/64 mmHg, HR ~230 bpm irregular, mild diaphoresis, clear lungs.',
    clinicalVignette:
      'A 26-year-old man with known Wolff-Parkinson-White (WPW) pattern presents with palpitations and light-headedness (BP 102/64 mmHg). His 12-lead ECG demonstrates an irregularly irregular broad-complex tachycardia with beat-to-beat variation in QRS width/amplitude and ventricular rates reaching 260 bpm (shortest pre-excited R-R interval 220 ms). Which acute pharmacological action is STRICTLY CONTRAINDICATED (Class III HARM) because it risks precipitating ventricular fibrillation?',
    investigations: [
      { label: '12-Lead ECG', value: 'Irregularly irregular broad-complex tachycardia at 220–260 bpm, beat-to-beat varying QRS morphology, SPERRI 220 ms', abnormal: true },
    ],
    options: [
      'Synchronized direct-current cardioversion under procedural sedation',
      'Administering AV nodal blocking drugs — specifically IV verapamil, diltiazem, digoxin, adenosine, beta-blockers, OR IV amiodarone — because blocking the AV node promotes unopposed, accelerated antegrade conduction down the accessory pathway (and shortens AP refractoriness with digoxin/verapamil), triggering ventricular fibrillation (Class III HARM)!',
      'Administering intravenous procainamide or ibutilide (Class IIa) in a haemodynamically stable patient to slow accessory pathway conduction',
      'Referring for definitive catheter ablation of the accessory pathway (Class I) following acute rhythm stabilization',
      'Applying defibrillator pads immediately before any intervention given the rapid SPERRI <250 ms',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'An IRREGULARLY IRREGULAR broad-complex tachycardia with varying QRS morphology and very rapid ventricular rates (>200–250 bpm; shortest pre-excited R-R interval [SPERRI] ≤250 ms = high sudden-death risk!) is PRE-EXCITED ATRIAL FIBRILLATION in WPW syndrome.\n- STRICTLY CONTRAINDICATED (CLASS III HARM — 2019 ESC SVT & 2015 ACC/AHA/HRS SVT Guidelines): ALL AV nodal blockers — ADENOSINE, VERAPAMIL, DILTIAZEM, DIGOXIN, BETA-BLOCKERS, AND IV AMIODARONE (specifically Class III HARM in ESC 2019 SVT due to β-blocking/AV-nodal effects and documented VF degeneration!). Blocking the AV node eliminates concealed retrograde penetration into the accessory pathway and (with verapamil/digoxin) shortens AP refractory period, accelerating conduction straight into VENTRICULAR FIBRILLATION!\n- CORRECT ACUTE TREATMENT: Synchronized DC cardioversion (Class I if unstable, or anytime rapid/safest!) OR IV procainamide / ibutilide (Class IIa if stable; flecainide/propafenone also slows AP in ESC 2019), followed by Class I catheter ablation of the accessory pathway!',
    incorrectOptionExplanations: {
      '0': 'Synchronized DC cardioversion is the safest and Class I recommended therapy for pre-excited AF (mandatory if unstable, preferred if SPERRI ≤250 ms).',
      '2': 'IV ibutilide or procainamide slows accessory pathway conduction safely in haemodynamically stable pre-excited AF (Class IIa).',
      '3': 'Catheter ablation of the accessory pathway is Class I definitive curative therapy after pre-excited AF.',
      '4': 'Applying defibrillator pads immediately is essential safety preparation given SPERRI 220 ms (<250 ms = imminent VF risk).',
    },
    pathophysiology:
      'Accessory pathways lack decremental AV nodal conduction properties; during AF, chaotic atrial impulses (400–600/min) race directly to the ventricles, and AV nodal blockade removes competing wavefronts while hypotension/reflex sympathetic surge further shortens AP ERP, igniting VF.',
    clinicalReasoning:
      'Irregularly irregular broad-complex tachycardia + varying QRS + HR 260 (SPERRI 220 ms) -> Pre-excited AF (WPW) -> NEVER give ABCD-V (Adenosine, Beta-blockers, CCBs [verapamil/diltiazem], Digoxin, IV Amiodarone = Class III HARM!) -> DC cardioversion or IV procainamide/ibutilide!',
    clinicalManagementImplications:
      'Notice the critical exam detail in 2019 ESC SVT Guidelines: IV AMIODARONE is explicitly CLASS III (POTENTIALLY HARMFUL) in pre-excited AF — do NOT reflexively reach for amiodarone for every broad-complex tachycardia!',
    examinationPearl:
      'Pre-Excited AF (WPW): Irregularly irregular wide-complex tachycardia with varying QRS! NEVER give Adenosine, Beta-blockers, Verapamil/Diltiazem, Digoxin, OR IV AMIODARONE (Class III HARM -> VF!). Treat with Synchronized DC Cardioversion (safest!) or IV Procainamide/Ibutilide, then Catheter Ablation (Class I)!',
    commonExaminationTrap:
      'Treating pre-excited AF with IV amiodarone, adenosine, or diltiazem — precipitating immediate ventricular fibrillation.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0813',
    batchId: 'phase-7a-batch-17',
    title: 'Brugada syndrome — fever as Class I trigger, spontaneous Type 1 pattern risk, quinidine for electrical storm, and avoiding Class IC drugs',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies — Brugada syndrome',
    learningObjective: 'Recognize spontaneous Type 1 Brugada pattern (≥2 mm coved ST elevation + negative T wave in ≥1 right precordial lead V1–V2 positioned in 2nd–4th ICS), prioritize aggressive antipyretic treatment of fever and strict avoidance of sodium-channel blockers (brugadadrugs.org), know ICD indications (aborted arrest Class I; arrhythmic syncope + spontaneous Type 1 Class IIa), and use quinidine or isoproterenol (NOT amiodarone/lidocaine) for Brugada electrical storm.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '34-year-old man with known Brugada syndrome and an ICD admitted with influenza (temp 39.4°C) who experiences four appropriate ICD shocks in 3 hours for recurrent polymorphic VT/VF triggered by short-coupled PVCs.',
    medicalHistory: 'SCN5A-positive Brugada syndrome; spontaneous Type 1 coved ST elevation (4 mm) in V1–V2 during current fever; normal electrolytes and normal echocardiogram.',
    clinicalExamination: 'Temp 39.4°C, BP 112/68 mmHg, HR 106 bpm sinus rhythm between VF episodes.',
    clinicalVignette:
      'A 34-year-old man with Brugada syndrome and a transvenous ICD is admitted with influenza (temperature 39.4°C) and develops electrical storm with four appropriate ICD shocks in 3 hours for recurrent VF. His ECG shows prominent 4 mm coved ST-segment elevation with inverted T waves in leads V1 and V2. Serum potassium and magnesium are normal. Under the 2022 ESC VA/SCD Guidelines, what is the MOST appropriate acute pharmacological management of Brugada electrical storm?',
    investigations: [
      { label: '12-Lead ECG (Febrile 39.4°C)', value: 'Prominent 4 mm spontaneous Type 1 coved ST-segment elevation in V1–V2; recurrent short-coupled PVC-triggered VF', abnormal: true },
    ],
    options: [
      'Administer intravenous procainamide and flecainide to suppress short-coupled PVCs',
      'Administer high-dose intravenous metoprolol and propofol infusion to blunt sympathetic tone',
      'Administer intravenous lidocaine bolus and infusion as first-line sodium-channel stabilization',
      'Allow fever to persist while starting oral verapamil to prevent phase-2 reentry',
      'Aggressively treat fever immediately (IV paracetamol/cooling) AND administer intravenous ISOPROTERENOL (Class IIa) acutely (and/or oral QUINIDINE [Class IIa] for recurrent storm/maintenance) — because β-adrenergic stimulation increases ICa-L and quinidine blocks Ito, restoring epicardial action-potential dome homogeneity and extinguishing Brugada VF storm!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Brugada syndrome electrical storm is uniquely driven by FEVER (temperature-accelerated inactivation of mutant Nav1.5 sodium channels!) and high vagal/low sympathetic tone (accentuating the transmural Ito vs ICa-L notch in RVOT epicardium, causing phase-2 reentry VF).\nTherefore, under the 2022 ESC VA/SCD Guidelines:\n1. IMMEDIATE aggressive antipyretics/active cooling (Class I — fever is a lethal trigger!).\n2. ACUTE STORM DRUG OF CHOICE: IV ISOPROTERENOL infusion (Class IIa, Level C — increases L-type calcium current ICa-L, abolishing the epicardial action-potential notch and normalizing ST elevation rapidly!) AND/OR oral QUINIDINE (Class IIa — potent Ito potassium-channel blocker, uniquely effective in Brugada storm and chronic suppression!).\n3. Refractory storm -> Epicardial RVOT substrate catheter ablation (Class IIa!).\n4. STRICTLY CONTRAINDICATED: Sodium-channel blockers (flecainide, ajmaline, procainamide, propafenone, high-dose lidocaine/bupivacaine), propofol infusion (listed on brugadadrugs.org!), and beta-blockers (worsen ICa-L/Ito imbalance!).',
    incorrectOptionExplanations: {
      '0': 'Procainamide and flecainide are sodium-channel blockers that UNMASK and catastrophically WORSEN Brugada VF storm (used only as controlled provocation tests, NEVER treatment!).',
      '1': 'Beta-blockers suppress ICa-L (worsening phase-2 reentry), and propofol is a known Brugada VF trigger listed on brugadadrugs.org (avoid!).',
      '2': 'Lidocaine blocks INa and is ineffective/potentially harmful in Brugada storm.',
      '3': 'Verapamil blocks ICa-L (worsening Brugada!), and failing to treat 39.4°C fever immediately allows ongoing Nav1.5 inactivation and VF storm.',
    },
    pathophysiology:
      'Loss-of-function Nav1.5 sodium-channel reduction leaves unopposed transient outward potassium current (Ito) in RVOT epicardium, causing loss of action-potential dome and phase-2 reentry; isoproterenol restores ICa-L and quinidine blocks Ito.',
    clinicalReasoning:
      'Brugada + fever 39.4°C + 4 ICD shocks for VF storm -> Aggressive antipyretics + IV ISOPROTERENOL (↑ICa-L) + Oral QUINIDINE (blocks Ito) [Class IIa]! (And epicardial RVOT ablation if refractory!)',
    clinicalManagementImplications:
      'Contrast electrical storm pharmacology: Long QT / CPVT / Structural scar VT -> Beta-blockers! Brugada / Early Repolarization Syndrome -> ISOPROTERENOL + QUINIDINE (opposite direction — raising HR & ICa-L/blocking Ito)!',
    examinationPearl:
      'Brugada Electrical Storm (2022 ESC): (1) Treat FEVER aggressively! (2) IV ISOPROTERENOL (Class IIa, boosts ICa-L) + Oral QUINIDINE (Class IIa, blocks Ito)! (3) Epicardial RVOT ablation if refractory (Class IIa)! AVOID Class IA/IC (procainamide/flecainide), beta-blockers, verapamil, & propofol!',
    commonExaminationTrap:
      'Giving beta-blockers, procainamide, or propofol for Brugada VF storm instead of isoproterenol, quinidine, and aggressive fever suppression.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),
];
