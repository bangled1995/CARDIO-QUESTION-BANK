/**
 * Phase 7A General Cardiology Question Bank — Batch 16D (GC-0789 to GC-0800)
 * Categories: Cardiovascular disease in pregnancy (1), Cardio-oncology (1),
 * Infective endocarditis (2), Cardiac emergencies and critical care (3),
 * Cardiovascular pharmacology (1), Haemodynamics and cardiac catheterisation (4).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_16D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0789',
    batchId: 'phase-7a-batch-16',
    title: 'Mechanical heart valve anticoagulation in the first trimester of pregnancy — low-dose VKA (≤5 mg/day warfarin) vs monitored LMWH',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Mechanical prosthetic valves in pregnancy',
    learningObjective: 'Apply ESC Pregnancy Guidelines for mechanical heart valves in the first trimester: low-dose VKA (warfarin ≤5 mg/day) carries the lowest maternal valve thrombosis risk with very low embryopathy (<2%) and is Class IIa preferred (after shared decision-making), whereas high-dose VKA (>5 mg/day) warrants switching to dose-adjusted LMWH with strict peak anti-Xa monitoring (0.8–1.2 IU/mL) or UFH during weeks 6–12.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '31-year-old woman with a mechanical bileaflet mitral valve (target INR 2.5–3.5) maintained stably on warfarin 3.5 mg daily who has just confirmed a 5-week intrauterine pregnancy.',
    medicalHistory: 'Mechanical mitral valve implanted 4 years ago for rheumatic mitral stenosis; therapeutic INR consistently 2.8–3.2 on warfarin 3.5 mg/day; normal valve gradients on echo.',
    clinicalExamination: 'BP 112/68 mmHg, HR 76 bpm, crisp mechanical S1 closing click, no murmurs.',
    clinicalVignette:
      'A 31-year-old woman with a mechanical bileaflet mitral valve presents at 5 weeks gestation with a newly confirmed pregnancy. Her INR has been impeccably therapeutic (2.8–3.2) on low-dose warfarin 3.5 mg daily. After multidisciplinary pregnancy heart team counselling regarding maternal valve thrombosis versus fetal embryopathy risk during the first trimester (weeks 6–12), which anticoagulation statement is MOST consistent with ESC Pregnancy Guidelines?',
    investigations: [
      { label: 'Anticoagulation Requirement', value: 'Mechanical mitral valve stably therapeutic on LOW-DOSE warfarin 3.5 mg/day (≤5 mg/day)', abnormal: false },
      { label: 'Echocardiogram', value: 'Normal bileaflet mechanical mitral valve excursions, mean gradient 4 mmHg', abnormal: false },
    ],
    options: [
      'Continuing low-dose VKA (warfarin ≤5 mg/day) throughout the first trimester is recommended to be considered (Class IIa) because it provides the lowest risk of catastrophic maternal valve thrombosis with a very low (<2%) risk of warfarin embryopathy; alternatively, dose-adjusted twice-daily LMWH with strict peak (4–6 h) anti-Xa monitoring (1.0–1.2 IU/mL for mitral) is an option — while DOACs are strictly contraindicated (Class III)',
      'Switch immediately to apixaban 5 mg twice daily because DOACs do not cause warfarin embryopathy and safely protect mechanical mitral valves',
      'Discontinue all anticoagulation during weeks 6–12 and administer aspirin 150 mg daily alone until week 13',
      'Switch to fixed weight-based enoxaparin once daily without anti-Xa monitoring throughout the entire pregnancy',
      'Continue warfarin uninterrupted through spontaneous vaginal delivery at 39 weeks to avoid any bridging',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Mechanical valves in pregnancy represent one of the highest-risk scenarios in cardio-obstetrics (mWHO III, ~5% valve thrombosis risk). Under ESC Pregnancy Guidelines:\n- First trimester (weeks 6–12): When the required VKA dose is LOW (warfarin ≤5 mg/day, phenprocoumon ≤3 mg/day, acenocoumarol ≤2 mg/day), CONTINUING VKA is Class IIa preferred (lowest maternal valve thrombosis risk ~2% and very low embryopathy <2%). When the VKA dose is HIGH (>5 mg/day warfarin), switching to in-hospital-initiated dose-adjusted BD LMWH (with strict weekly peak 4–6 h anti-Xa monitoring 0.8–1.2 IU/mL [1.0–1.2 for mitral/high-risk] AND trough >0.6 IU/mL) or IV UFH during weeks 6–12 is Class IIa.\n- Second/third trimesters (weeks 13–36): VKA is Class I recommended.\n- Week 36 to delivery: Switch from VKA to LMWH/UFH (NEVER deliver vaginally on VKA due to fetal intracranial haemorrhage — if spontaneous labour begins on VKA, perform caesarean delivery!).\n- DOACs are ALWAYS Class III contraindicated for mechanical valves!',
    incorrectOptionExplanations: {
      '1': 'DOACs (apixaban/dabigatran/rivaroxaban) are strictly Class III contraindicated in ALL mechanical valves (RE-ALIGN / PROACT Xa) AND in pregnancy.',
      '2': 'Stopping anticoagulation with a mechanical mitral valve during hypercoagulable pregnancy causes near-certain fatal valve thrombosis.',
      '3': 'Once-daily unmonitored LMWH has high rates of fatal mechanical valve thrombosis in pregnancy; twice-daily dosing with mandatory anti-Xa monitoring is required whenever LMWH is used.',
      '4': 'Warfarin crosses the placenta and anticoagulates the fetus; vaginal delivery on VKA risks catastrophic fetal intracranial haemorrhage — switch to LMWH/UFH at 36 weeks (and perform caesarean section if labour starts while on VKA).',
    },
    pathophysiology:
      'Pregnancy induces a profound hypercoagulable state (elevated factors VII/VIII/X/fibrinogen, reduced protein S) while expanded blood volume and increased GFR accelerate LMWH clearance, making unmonitored LMWH dangerous for mechanical valves.',
    clinicalReasoning:
      'Mechanical mitral valve + 5 weeks pregnant + warfarin 3.5 mg/day (≤5 mg) -> Low-dose VKA Class IIa through 1st trimester (or strictly anti-Xa-monitored BD LMWH); NEVER DOACs; switch off VKA at week 36 before delivery!',
    clinicalManagementImplications:
      'Regardless of regimen, close Pregnancy Heart Team supervision and weekly INR (on VKA) or weekly peak+trough anti-Xa checks (on LMWH) are mandatory.',
    examinationPearl:
      'Mechanical Valve in Pregnancy (ESC): Warfarin ≤5 mg/day -> Continue VKA 1st trimester (Class IIa) | Warfarin >5 mg/day -> Switch to monitored BD LMWH (peak anti-Xa 0.8–1.2, trough >0.6) or UFH during weeks 6–12 | Week 13–36 = VKA (Class I) | Week 36 = Switch to LMWH/UFH (NO vaginal delivery on VKA!) | DOACs = Class III ALWAYS!',
    commonExaminationTrap:
      'Using unmonitored LMWH or prescribing a DOAC for a pregnant woman with a mechanical valve, or allowing vaginal delivery on warfarin.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0790',
    batchId: 'phase-7a-batch-16',
    title: 'Immune checkpoint inhibitor (ICI) myocarditis — fulminant early presentation, normal-LVEF trap, and immediate IV methylprednisolone 500–1,000 mg',
    category: 'Cardio-oncology',
    subcategory: 'Immune checkpoint inhibitor cardiotoxicity',
    learningObjective: 'Recognize immune checkpoint inhibitor (ICI) myocarditis (often occurring within the first 1–3 cycles, frequently overlapping with myasthenia gravis/myositis and presenting with preserved LVEF ~50% of the time), immediately interrupt ICI therapy, and administer urgent high-dose IV methylprednisolone (500–1,000 mg daily for 3 days) without waiting for biopsy confirmation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '66-year-old man with metastatic melanoma 24 days after starting combination ipilimumab + nivolumab, presenting with ptosis, proximal myalgia, new RBBB with Mobitz II AV block, troponin T 1,420 ng/L, and LVEF 56%.',
    medicalHistory: 'Received 2 cycles of dual ICI therapy (anti-CTLA-4 + anti-PD-1); normal baseline ECG and echo 4 weeks ago.',
    clinicalExamination: 'BP 118/72 mmHg, HR 52 bpm with intermittent dropped beats, bilateral ptosis, mild proximal deltoid weakness.',
    clinicalVignette:
      'A 66-year-old man receiving combination ipilimumab plus nivolumab (24 days since cycle 1) for metastatic melanoma presents with bilateral ptosis, proximal muscle pain, and presyncope. ECG shows new RBBB with Mobitz type II AV block (normal 4 weeks ago), high-sensitivity troponin T is 1,420 ng/L, CK is 4,200 U/L, coronary angiography is unobstructed, and bedside echocardiography shows PRESERVED LVEF 56%. Under the 2022 ESC Cardio-Oncology Guidelines, what is the MOST appropriate immediate action?',
    investigations: [
      { label: 'ECG & Biomarkers', value: 'New RBBB + Mobitz II AV block; hs-cTnT 1,420 ng/L; CK 4,200 U/L; normal coronaries', abnormal: true },
      { label: 'Echocardiogram', value: 'Preserved LVEF 56% (normal LVEF does NOT exclude fulminant ICI myocarditis!)', abnormal: false },
    ],
    options: [
      'Reassure and continue ipilimumab + nivolumab because LVEF is preserved at 56%, ruling out significant myocarditis',
      'Give oral ibuprofen 600 mg TDS and colchicine, withholding corticosteroids until endomyocardial biopsy results return in 5 days',
      'Start low-dose oral prednisolone 20 mg daily as an outpatient and repeat troponin in 2 weeks',
      'Immediately interrupt ICI therapy, admit to continuous telemetry/CCU (with backup pacing readiness), and administer urgent high-dose IV methylprednisolone 500–1,000 mg daily for 3–5 days (Class I) — do NOT delay steroids while awaiting CMR or biopsy, and escalate to abatacept/mycophenolate/rATG if steroid-refractory',
      'Proceed with immediate permanent pacemaker implantation and resume nivolumab tomorrow',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Immune checkpoint inhibitor (ICI) myocarditis is a rare (~1%) but highly lethal (25–50% mortality) toxicity that peaks within the first 30–60 days (cycles 1–3), is 4–5× more common with DUAL ICI therapy (CTLA-4 + PD-1), and classically presents as the "Triple M" overlap syndrome (Myocarditis + Myositis + Myasthenia gravis — seen here with ptosis and CK 4,200!). Critically, ~50% of severe ICI myocarditis cases have a PRESERVED LVEF at presentation — normal LVEF NEVER excludes fulminant conduction block or sudden death! Under the 2022 ESC Cardio-Oncology Guidelines, suspected ICI myocarditis requires: (1) immediate ICI interruption, (2) CCU telemetry monitoring, and (3) IMMEDIATE high-dose IV methylprednisolone 500–1,000 mg/day for 3–5 days (Class I) within 24 hours WITHOUT waiting for CMR or EMB confirmation (early high-dose steroids dramatically reduce MACE and mortality).',
    incorrectOptionExplanations: {
      '0': 'Nearly half of fatal ICI myocarditis cases present with preserved LVEF ≥50% — normal LVEF is a classic deadly trap!',
      '1': 'Delaying IV pulse methylprednisolone for biopsy increases MACE and mortality markedly; NSAIDs are ineffective and harmful.',
      '2': 'Low-dose oral prednisolone (20 mg) is grossly inadequate for ICI myocarditis and associated with far higher mortality than 500–1,000 mg IV methylprednisolone.',
      '4': 'Re-challenging with ICI after confirmed severe myocarditis is generally contraindicated, and untreated T-cell myocarditis will progress despite pacing.',
    },
    pathophysiology:
      'Checkpoint blockade unleashes autoreactive CD8+ T-cell infiltration targeting shared antigens expressed across cardiac myocytes and skeletal muscle, causing conduction-system necrosis and rapid arrhythmic collapse.',
    clinicalReasoning:
      'Dual ICI (day 24) + ptosis/CK 4200 ("Triple M") + new AV block + hs-cTnT 1420 + preserved LVEF 56% -> Classic fulminant ICI myocarditis -> Hold ICI + CCU telemetry + IMMEDIATE IV methylprednisolone 500–1,000 mg/day!',
    clinicalManagementImplications:
      'If troponin fails to decline by ≥50% or clinical/arrhythmic instability persists within 24–72 hours of pulse methylprednisolone ("steroid-resistant ICI myocarditis"), rapidly escalate to second-line immunosuppression (abatacept [CTLA-4 agonist], mycophenolate mofetil, IVIG, or anti-thymocyte globulin) and treat concurrent myasthenia crisis safely (avoiding beta-blockers/magnesium if respiratory weakness worsens).',
    examinationPearl:
      'ICI Myocarditis ("Triple M": Myocarditis + Myositis + Myasthenia): Dual ICI highest risk, median ~30 days, ~50% have PRESERVED LVEF! Action: Stop ICI + CCU + IMMEDIATE IV methylprednisolone 500–1,000 mg/day (Class I) — NEVER wait for biopsy!',
    commonExaminationTrap:
      'Being falsely reassured by preserved LVEF 56% or delaying high-dose IV methylprednisolone until endomyocardial biopsy returns.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0791',
    batchId: 'phase-7a-batch-16',
    title: '2023 ESC Infective Endocarditis Guidelines — urgent surgery timing for large mobile vegetation (>10 mm) with embolism or uncontrolled infection',
    category: 'Infective endocarditis',
    subcategory: 'Surgical indications and timing in left-sided infective endocarditis',
    learningObjective: 'Apply the 2023 ESC Endocarditis Guidelines three core surgical pillars (Heart failure, Uncontrolled infection, Prevention of embolism) and updated urgency definitions (Emergency <24 h, Urgent 3–5 days, Non-urgent within same admission), including Class I urgent surgery for aortic/mitral vegetations ≥10 mm after ≥1 embolic episode despite appropriate antibiotics.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '57-year-old man on Day 6 of targeted IV flucloxacillin for native mitral valve MSSA endocarditis who suffers a new splenic infarct and silent cortical ischaemic stroke with a 15 mm mobile anterior mitral leaflet vegetation.',
    medicalHistory: 'Blood cultures cleared on Day 3; no intracerebral haemorrhage on brain MRI; moderate MR with preserved LVEF 60% and no pulmonary oedema.',
    clinicalExamination: 'BP 126/74 mmHg, HR 82 bpm, afebrile, mild transient right arm drift that resolved completely within 6 hours.',
    clinicalVignette:
      'A 57-year-old man is on Day 6 of appropriate IV flucloxacillin for native mitral valve MSSA infective endocarditis. Blood cultures have cleared and he has no heart failure (moderate MR, LVEF 60%), but today he develops left upper quadrant pain from a new splenic infarct plus a small non-haemorrhagic cortical ischaemic stroke (resolved mild arm weakness; brain MRI confirms NO intracranial haemorrhage). Repeat TOE reveals a persistent 15 mm highly mobile anterior mitral leaflet vegetation. Under the 2023 ESC Endocarditis Guidelines, what is the MOST appropriate management?',
    investigations: [
      { label: 'Transoesophageal Echo', value: 'Persistent 15 mm highly mobile anterior mitral leaflet vegetation; moderate MR', abnormal: true },
      { label: 'Brain MRI & Abdominal CT', value: 'Small acute non-haemorrhagic cortical infarct + acute splenic infarct (NO ICH)', abnormal: true },
    ],
    options: [
      'Add therapeutic enoxaparin to shrink the 15 mm vegetation and prevent further embolism',
      'Continue IV antibiotics alone for 6 weeks because blood cultures have cleared and there is no heart failure',
      'Defer cardiac surgery strictly for 6 weeks after ANY ischaemic stroke regardless of vegetation size',
      'Switch to oral step-down amoxicillin-clavulanate under POET criteria today',
      'Perform URGENT cardiac surgery (within 3–5 days — Class I, Level B) to resect the persistent ≥10 mm mobile mitral vegetation after an embolic episode despite appropriate antibiotics, as non-haemorrhagic minor ischaemic stroke is NOT a contraindication to early surgery',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Under the 2023 ESC Infective Endocarditis Guidelines, prevention of recurrent embolism carries a CLASS I, LEVEL B indication for URGENT surgery (within 3–5 days) in aortic or mitral native/prosthetic IE with persistent vegetations ≥10 mm after ONE OR MORE embolic episodes despite appropriate antibiotic therapy! Crucially, a non-haemorrhagic TIA or minor/silent ischaemic stroke is NOT a contraindication to urgent valve surgery (Class I: do not delay surgery if indicated for HF, uncontrolled infection, or high embolic risk once intracranial haemorrhage and coma/severe devastating stroke are excluded). Only INTRACRANIAL HAEMORRHAGE requires delaying surgery for ≥1 month (Class IIa) unless life-saving.',
    incorrectOptionExplanations: {
      '0': 'Anticoagulation does NOT prevent septic emboli in IE and markedly increases risk of haemorrhagic transformation of cerebral infarcts!',
      '1': 'Clearing bacteraemia does not eliminate mechanical embolization risk from a persistent 15 mm mobile vegetation that has already embolized on therapy.',
      '2': 'The ≥4-week surgical delay rule applies to INTRACRANIAL HAEMORRHAGE (or devastating stroke with coma), NOT to small non-haemorrhagic ischaemic strokes where delaying surgery risks catastrophic recurrent stroke.',
      '3': 'POET oral step-down requires ≥10 days IV therapy, clinical stability, NO surgical indication, and NO abscess/uncontrolled embolism — this patient fails multiple POET eligibility criteria (and MSSA was eligible only when stable without surgery need).',
    },
    pathophysiology:
      'Large (>10 mm), mobile fibrin-platelet vegetations on the mitral valve shear off under systolic closing forces, causing recurrent systemic/cerebral embolism predominantly during the first 1–2 weeks of therapy.',
    clinicalReasoning:
      'Day 6 appropriate IV antibiotics + recurrent emboli (spleen + minor non-haemorrhagic brain infarct) + 15 mm (≥10 mm) mobile MV vegetation -> Class I URGENT surgery (3–5 days)! Non-haemorrhagic minor stroke does NOT delay surgery!',
    clinicalManagementImplications:
      'Also remember ESC 2023 updated standalone size threshold: isolated very large vegetation ≥10 mm WITHOUT embolism and WITHOUT severe valve dysfunction can now be considered for urgent surgery (Class IIb, or Class I if ≥10 mm + severe stenosis/regurgitation and low surgical risk!).',
    examinationPearl:
      'ESC 2023 IE Embolism Surgery: Vegetation ≥10 mm + ≥1 embolic event on antibiotics = Class I URGENT surgery (3–5 days)! Minor non-haemorrhagic ischaemic stroke = DO NOT DELAY surgery! Intracranial HAEMORRHAGE = Delay ≥1 month (Class IIa)!',
    commonExaminationTrap:
      'Delaying urgent valve surgery for 4 weeks after a minor non-haemorrhagic ischaemic stroke (confusing ischaemic stroke with intracranial haemorrhage) or adding anticoagulation for septic emboli.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0792',
    batchId: 'phase-7a-batch-16',
    title: '2023 Duke-ISCVID & ESC Endocarditis Criteria — 18F-FDG PET/CT in prosthetic valve endocarditis (PVE) and cardiac CT for paravalvular abscess',
    category: 'Infective endocarditis',
    subcategory: 'Multimodal diagnostic imaging in prosthetic valve endocarditis',
    learningObjective: 'Apply the 2023 ESC Endocarditis Guidelines and 2023 Duke-ISCVID Criteria integrating 18F-FDG PET/CT (major imaging criterion for PVE when valve implanted >3 months ago, and useful even <3 months with characteristic focal pattern in ESC 2023) and ECG-gated cardiac CT (superior to TOE for paravalvular abscess/pseudoaneurysm and coronary anatomy).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '71-year-old man with a bioprosthetic aortic valve implanted 2 years ago presenting with 3 weeks of fever, two positive blood cultures for Enterococcus faecalis, and an inconclusive TOE due to prosthetic acoustic shadowing.',
    medicalHistory: 'Surgical AVR 2 years ago; new first-degree AV block (PR lengthened from 168 ms to 232 ms over 4 days).',
    clinicalExamination: 'Temp 38.3°C, BP 128/68 mmHg, soft ejection systolic murmur, no peripheral stigmata.',
    clinicalVignette:
      'A 71-year-old man with a surgical bioprosthetic aortic valve implanted 2 years ago presents with 3 weeks of fever and two sets of blood cultures growing Enterococcus faecalis. His PR interval has lengthened from 168 ms to 232 ms over 4 days. Both TTE and TOE are technically inconclusive around the posterior aortic sewing ring because of prosthetic acoustic shadowing. Under the 2023 ESC Infective Endocarditis Guidelines and 2023 Duke-ISCVID Criteria, which diagnostic strategy is MOST strongly recommended (Class I)?',
    investigations: [
      { label: 'Microbiology & ECG', value: '2/2 blood cultures: Enterococcus faecalis; new PR prolongation (168 -> 232 ms)', abnormal: true },
      { label: 'TOE', value: 'Inconclusive around posterior prosthetic sewing ring due to acoustic shadowing', abnormal: true },
    ],
    options: [
      'Rule out prosthetic valve endocarditis because TOE showed no definite vegetation',
      'Perform cardiac MRI with gadolinium as the Class I replacement for TOE in prosthetic valve acoustic shadowing',
      'Perform 18F-FDG PET/CT (after myocardial glucose-suppression preparation) AND/OR ECG-gated cardiac CT angiography (both Class I in 2023 ESC Guidelines for suspected PVE with inconclusive TOE) to detect abnormal periprosthetic metabolic activity and paravalvular abscess/pseudoaneurysm (strongly suspected given progressive PR prolongation!)',
      'Order serum procalcitonin alone to determine whether paravalvular abscess is present',
      'Wait 4 weeks on empirical vancomycin before repeating TTE without advanced imaging',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In suspected PROSTHETIC VALVE ENDOCARDITIS (PVE) with inconclusive echocardiography (due to prosthetic acoustic shadowing), the 2023 ESC Endocarditis Guidelines give CLASS I, LEVEL B recommendations for BOTH:\n1. 18F-FDG PET/CT (sensitivity ~86% in PVE; abnormal intense focal/heterogeneous perivalvular uptake counts as a MAJOR imaging criterion in both 2023 ESC and 2023 Duke-ISCVID criteria — and also detects silent extracardiac septic emboli/portal of entry such as colonic neoplasia in E. faecalis/S. gallolyticus!).\n2. ECG-gated Cardiac CT Angiography (superior spatial resolution to TOE for paravalvular abscesses, pseudoaneurysms, fistulae, and preoperative coronary anatomy!).\nProgressive PR prolongation (168 -> 232 ms) in aortic valve IE is a classic red flag for an aortic root/perivalvular abscess invading the membranous septum and AV node — urgent surgical indication once confirmed!',
    incorrectOptionExplanations: {
      '0': 'TOE misses ~15–20% of PVE cases due to prosthetic ring shadowing; negative/inconclusive TOE NEVER rules out PVE with typical bacteraemia and progressive AV block.',
      '1': 'Cardiac MRI suffers from severe metallic susceptibility artefact from prosthetic rings and is inferior to cardiac CT and 18F-FDG PET/CT for PVE.',
      '3': 'Biomarkers cannot detect anatomic aortic root abscess or guide surgical debridement.',
      '4': 'Delaying imaging for 4 weeks in an evolving aortic root abscess (PR lengthening) risks complete heart block, aortic-to-RA/RV fistula, and sudden death.',
    },
    pathophysiology:
      'Activated macrophages and neutrophils within periprosthetic infection avidly take up 18F-FDG; extension of aortic root inflammation inferiorly into the fibrous trigone and membranous septum compresses the AV node/His bundle, causing progressive PR prolongation.',
    clinicalReasoning:
      'Bioprosthetic AVR (2 yr ago) + E. faecalis bacteraemia + lengthening PR interval (root abscess red flag!) + inconclusive TOE -> Class I 18F-FDG PET/CT + ECG-gated Cardiac CT!',
    clinicalManagementImplications:
      'Also note in 2023 Duke-ISCVID: Enterococcus faecalis is now classified as a TYPICAL endocarditis pathogen regardless of community vs healthcare acquisition or presence of a primary focus (and always arrange colonoscopy in E. faecalis or S. gallolyticus IE!).',
    examinationPearl:
      'Suspected PVE + Inconclusive TOE (2023 ESC Class I): Order 18F-FDG PET/CT (major Duke-ISCVID/ESC criterion + finds extracardiac emboli/source!) AND ECG-gated Cardiac CT (gold standard for paravalvular abscess/pseudoaneurysm!). Progressive PR prolongation in aortic IE = Aortic Root Abscess until proven otherwise!',
    commonExaminationTrap:
      'Excluding PVE after a shadowed TOE or overlooking progressive PR prolongation as a sign of aortic root abscess.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'duke-iscvid-2023-ie-criteria', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0793',
    batchId: 'phase-7a-batch-16',
    title: 'Targeted temperature management (TTM2 trial) and immediate vs delayed angiography (TOMAHAWK / COACT) after out-of-hospital cardiac arrest without STEMI',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Post-cardiac arrest care (OHCA without ST-elevation)',
    learningObjective: 'Apply TTM2 (active fever prevention ≤37.5°C is non-inferior to 33°C hypothermia with fewer arrhythmias) and COACT / TOMAHAWK (routine immediate coronary angiography offers NO survival benefit over delayed/selective angiography in resuscitated OHCA without ST-elevation and without shock/electrical instability).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old man successfully resuscitated after witnessed VF out-of-hospital cardiac arrest (ROSC in 14 minutes), comatose (GCS 5), haemodynamically stable (BP 118/72 mmHg off vasopressors), with post-ROSC ECG showing sinus rhythm without ST-segment elevation.',
    medicalHistory: 'Hypertension and hyperlipidaemia; no ongoing chest pain (intubated/comatose); no recurrent VT/VF after ROSC.',
    clinicalExamination: 'BP 118/72 mmHg, HR 78 bpm, SpO2 98% on ventilator, GCS 5, temp 37.9°C.',
    clinicalVignette:
      'A 62-year-old man achieves ROSC after 14 minutes of witnessed VF out-of-hospital cardiac arrest. He remains comatose (GCS 5) and mechanically ventilated, but is haemodynamically stable (BP 118/72 mmHg without vasopressors) and electrically stable. His post-ROSC 12-lead ECG shows sinus rhythm with mild diffuse ST flattening and NO ST-segment elevation or new LBBB. Core temperature is 37.9°C. Based on the COACT, TOMAHAWK, and TTM2 trials and 2023 ESC ACS Guidelines, which post-arrest management plan is MOST appropriate?',
    investigations: [
      { label: 'Post-ROSC 12-Lead ECG', value: 'Sinus rhythm, NO ST-segment elevation, NO new LBBB', abnormal: false },
      { label: 'Haemodynamics & Temp', value: 'BP 118/72 mmHg off pressors; core temperature 37.9°C; GCS 5', abnormal: true },
    ],
    options: [
      'Mandatory emergency coronary angiography within 60 minutes (Class I) plus forced rapid cooling to 32°C for 48 hours',
      'Immediate systemic thrombolysis with tenecteplase because all VF arrests are caused by occluded LAD lesions',
      'Defer routine immediate coronary angiography in favour of ICU stabilization and delayed/selective angiography (Class III against routine immediate angiography in stable non-STEMI OHCA — COACT / TOMAHAWK), AND actively prevent fever maintaining temperature ≤37.5°C for at least 72 hours (TTM2)',
      'Allow permissive fever up to 39.5°C to accelerate neurological awakening',
      'Perform immediate neurological prognostication and withdraw life-sustaining therapy at 6 hours post-ROSC because GCS is 5',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Two landmark evidence shifts govern modern post-OHCA care in comatose, haemodynamically/electrically STABLE survivors WITHOUT ST-segment elevation:\n1. Coronary Angiography Timing (COACT & TOMAHAWK trials; 2023 ESC ACS Guidelines): Routine IMMEDIATE coronary angiography does NOT improve survival (and TOMAHAWK showed a trend toward worse 30-day death/severe neurological deficit!) compared with delayed/selective angiography — hence routine immediate angiography is CLASS III (not recommended) in haemodynamically stable OHCA without persistent ST-elevation! (Immediate angiography remains Class I if persistent ST-elevation, cardiogenic shock, or refractory electrical instability is present.)\n2. Temperature Control (TTM2 trial, 1,850 patients): Targeted hypothermia at 33°C did NOT reduce 6-month mortality or improve neurological outcome vs targeted NORMOTHERMIA with active fever prevention (≤37.5°C), and 33°C caused significantly MORE haemodynamically compromising arrhythmias! Continuous temperature monitoring with active fever prevention (≤37.5–37.7°C for ≥72 hours) is now standard.',
    incorrectOptionExplanations: {
      '0': 'COACT and TOMAHAWK disproved routine immediate angiography in stable non-STEMI OHCA (now Class III in ESC 2023!), and TTM2 showed 33°C adds arrhythmias without survival benefit over active fever prevention.',
      '1': 'Empiric fibrinolysis without STEMI or confirmed massive PE increases fatal bleeding (including post-CPR rib/hepatic/intracranial haemorrhage) with zero benefit (TROICA trial).',
      '3': 'Post-arrest fever (>37.7°C) exacerbates secondary ischaemic brain injury and MUST be actively prevented.',
      '4': 'Multimodal neurological prognostication must NEVER be performed before ≥72 hours post-ROSC (and after sedative washout).',
    },
    pathophysiology:
      'In resuscitated OHCA without ST-elevation, acute thrombotic coronary occlusion is present in only ~15–20% (often chronic scar-related VT/VF or non-cardiac causes), and immediate cath-lab transport delays critical ICU neuro-haemodynamic stabilization.',
    clinicalReasoning:
      'Comatose OHCA + ROSC + haemodynamically/electrically stable + NO ST-elevation -> COACT/TOMAHAWK (NO routine immediate cath — Class III!) + TTM2 (active fever prevention ≤37.5°C for ≥72 h)!',
    clinicalManagementImplications:
      'Delay multimodal neuro-prognostication until ≥72 hours post-ROSC using ≥2 concordant predictors (bilateral absent pupillary/corneal reflexes, bilateral absent N20 SSEP, malignant EEG, high NSE, diffuse anoxic injury on MRI/CT).',
    examinationPearl:
      'Post-OHCA Without ST-Elevation (Stable): COACT/TOMAHAWK -> NO routine immediate angiography (ESC 2023 Class III; do delayed/selective!) | TTM2 -> Active fever prevention ≤37.5°C (33°C gave NO survival gain & more arrhythmias) | Neuro-prognostication >=72 hours!',
    commonExaminationTrap:
      'Rushing every post-OHCA patient without STEMI straight to emergency cath (outdated pre-COACT/TOMAHAWK practice) or forcing 33°C hypothermia.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0794',
    batchId: 'phase-7a-batch-16',
    title: 'High-risk (massive) acute pulmonary embolism — systemic thrombolysis as first-line reperfusion and fluid-overload avoidance',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'High-risk acute pulmonary embolism and obstructive shock',
    learningObjective: 'Recognize high-risk acute PE (haemodynamic instability: SBP <90 mmHg for ≥15 min, vasopressor requirement, or cardiac arrest), administer immediate IV UFH plus systemic thrombolysis (Class I, Level B) in the absence of absolute contraindications, and avoid aggressive IV fluid boluses that worsen RV overdistension and LV underfilling.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '64-year-old woman 12 days after total knee arthroplasty presenting with syncope, BP 76/48 mmHg, HR 128 bpm, SpO2 84% on 15 L O2, and bedside TTE showing severe RV dilation with McConnell sign and D-shaped LV.',
    medicalHistory: 'Total knee replacement 12 days ago (not an absolute contraindication to systemic thrombolysis; no prior stroke, no active bleeding, no recent neurosurgery); CTPA confirms saddle pulmonary embolism.',
    clinicalExamination: 'BP 76/48 mmHg despite noradrenaline infusion, HR 128 bpm, JVP +10 cm, mottled knees, SpO2 84%.',
    clinicalVignette:
      'A 64-year-old woman 12 days after total knee arthroplasty collapses with obstructive shock (BP 76/48 mmHg on noradrenaline, HR 128 bpm, SpO2 84% on high-flow oxygen). Bedside echocardiography shows severe RV dilatation, McConnell sign, and a D-shaped left ventricle; CTPA confirms a massive saddle pulmonary embolism. She has no history of stroke, intracranial neoplasm, recent neurosurgery, or active bleeding. Under the 2019 ESC Acute PE Guidelines, what is the MOST appropriate immediate definitive management?',
    investigations: [
      { label: 'Haemodynamics & Echo', value: 'BP 76/48 mmHg on noradrenaline; severe RV dilation, McConnell sign, D-shaped LV', abnormal: true },
      { label: 'CTPA', value: 'Large saddle pulmonary embolism occluding bilateral main pulmonary arteries', abnormal: true },
    ],
    options: [
      'Administer 3 litres of rapid IV 0.9% saline to maximize RV preload before starting anticoagulation',
      'Start oral rivaroxaban 15 mg twice daily and admit to a general medical ward',
      'Insert an IVC filter immediately as definitive reperfusion therapy instead of thrombolysis',
      'Intubate immediately with propofol induction and apply high PEEP (15 cmH2O) to improve oxygenation',
      'Initiate immediate IV unfractionated heparin AND administer systemic thrombolysis (e.g., alteplase 100 mg IV over 2 hours — Class I, Level B), maintain MAP with noradrenaline, and strictly limit IV fluids (≤500 mL cautious challenge only if low CVP) to prevent fatal RV overdistension',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'High-risk (massive) PE is defined by haemodynamic instability (cardiac arrest, obstructive shock with SBP <90 mmHg + end-organ hypoperfusion, or persistent hypotension SBP <90 mmHg or drop ≥40 mmHg for >15 min). Under the 2019 ESC Acute PE Guidelines:\n1. Immediate IV UFH (weight-adjusted bolus + infusion) + SYSTEMIC THROMBOLYSIS (alteplase 100 mg over 2 h, or accelerated 0.6 mg/kg over 15 min in arrest/peri-arrest) is CLASS I, LEVEL B! (Orthopaedic surgery >10 days ago is only a relative, NOT absolute, contraindication in life-threatening shock — if thrombolysis is truly contraindicated or fails, perform surgical embolectomy [Class I] or percutaneous catheter-directed thrombectomy [Class IIa]!)\n2. Avoid aggressive fluid boluses (>500 mL): overfilling a pressure-overloaded RV worsens ventricular interdependence, bowing the septum further into the LV, collapsing LV filling and cardiac output, and causing RV subendocardial ischaemia!\n3. Avoid intubation/high PEEP if possible (loss of sympathetic tone + positive intrathoracic pressure abruptly crashes RV preload and precipitates cardiac arrest).',
    incorrectOptionExplanations: {
      '0': 'Aggressive fluid loading (3 L saline) in acute RV obstructive shock is deadly — it overdistends the failing RV, exacerbates septal leftward shift, worsens TR, and collapses LV output!',
      '1': 'DOACs are contraindicated as initial therapy in haemodynamically unstable high-risk PE requiring reperfusion.',
      '2': 'IVC filters do not dissolve pulmonary artery thrombus or relieve obstructive shock (and are reserved only for absolute contraindication to anticoagulation or recurrence despite therapeutic anticoagulation).',
      '3': 'Propofol induction plus high PEEP frequently triggers immediate cardiac arrest in high-risk PE by dropping systemic vascular resistance (coronary perfusion to the RV) and impairing RV venous return.',
    },
    pathophysiology:
      'Sudden massive pulmonary arterial obstruction spikes RV afterload and wall tension, bowing the interventricular septum leftward into the LV (dropping LV preload/output) while systemic hypotension compromises RCA perfusion to the pressure-loaded RV ("RV death spiral").',
    clinicalReasoning:
      'Saddle PE + BP 76/48 on pressors + D-shaped LV -> High-risk PE -> Immediate IV UFH + Systemic Thrombolysis (Class I, Level B) + noradrenaline + avoid fluid overload & avoid unnecessary intubation!',
    clinicalManagementImplications:
      'Contrast with INTERMEDIATE-HIGH-RISK PE (normotensive + RV dysfunction + elevated troponin): PEITHO showed routine systemic thrombolysis caused excessive intracranial haemorrhage (2.0% vs 0.2%) — give anticoagulation + close monitoring and rescue reperfusion ONLY if haemodynamic decompensation occurs!',
    examinationPearl:
      'High-Risk PE (Shock / SBP <90): IV UFH + Systemic Thrombolysis (Class I, Level B) + Noradrenaline! NEVER flood with litres of saline (worsens RV-LV interdependence!), and avoid propofol/high-PEEP intubation unless unavoidable! Intermediate-high-risk PE = Anticoagulation + rescue thrombolysis ONLY if decompensating (PEITHO).',
    commonExaminationTrap:
      'Giving 2–3 litres of IV crystalloid for hypotension in massive PE or using routine full-dose systemic lysis in normotensive intermediate-risk PE.',
    guidelineIds: [
      { id: 'esc-2019-acute-pe', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0795',
    batchId: 'phase-7a-batch-16',
    title: 'Post-MI papillary muscle rupture vs ventricular septal rupture — diagnostic differentiation and urgent surgical management',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Mechanical complications of acute myocardial infarction',
    learningObjective: 'Differentiate acute post-MI posteromedial papillary muscle rupture (inferior STEMI, single blood supply from PDA, sudden flash pulmonary oedema, severe eccentric MR without left-to-right step-up, hyperdynamic LV) from ventricular septal rupture (step-up in O2 saturation from RA to RV/PA), and prioritize urgent surgical repair with afterload reduction/MCS bridge.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '73-year-old man who presented late (36 hours) with an inferior STEMI and suddenly develops flash pulmonary oedema and cardiogenic shock (BP 78/50 mmHg) on Day 3.',
    medicalHistory: 'Late-presenting RCA occlusion treated with delayed PCI on Day 2.',
    clinicalExamination: 'BP 78/50 mmHg, HR 126 bpm, diffuse inspiratory crackles bilaterally, soft early systolic murmur at apex (NO palpable parasternal thrill), JVP elevated.',
    clinicalVignette:
      'A 73-year-old man who presented 36 hours late with an inferior STEMI suddenly develops fulminant pulmonary oedema and cardiogenic shock (BP 78/50 mmHg, HR 126 bpm) on Day 3. Auscultation reveals a soft, short early-systolic apical murmur WITHOUT a parasternal thrill. Right heart catheterisation shows tall giant v-waves (58 mmHg) on the PAWP tracing with NO oxygen saturation step-up between the right atrium (54%) and pulmonary artery (55%). Bedside echo reveals a hyperdynamic LV with a flail anterior-directed mass prolapsing into the left atrium during systole. What is the MOST likely diagnosis and immediate definitive strategy?',
    investigations: [
      { label: 'RHC Oximetry & PAWP', value: 'RA SpO2 54%, PA SpO2 55% (NO step-up); giant PAWP v-wave 58 mmHg', abnormal: true },
      { label: 'Bedside Echo', value: 'Hyperdynamic LV; flail leaflet with attached mobile head prolapsing into LA in systole', abnormal: true },
    ],
    options: [
      'Posteromedial papillary muscle rupture causing acute severe mitral regurgitation — stabilize with cautious afterload reduction (if BP allows)/IABP or Impella/VA-ECMO bridge and perform EMERGENCY surgical mitral valve replacement (Class I)',
      'Ventricular septal rupture (VSR) — confirmed by the giant PAWP v-wave without any RA-to-PA oxygen saturation step-up',
      'Anterolateral papillary muscle rupture — because the anterolateral papillary muscle has a single blood supply exclusively from the RCA',
      'Free wall myocardial rupture with cardiac tamponade — treat immediately with IV alteplase',
      'Right ventricular myocardial infarction — treat with 4 litres of IV normal saline and withhold diuretics',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The POSTEROMEDIAL papillary muscle has a SINGLE blood supply exclusively from the posterior descending artery (PDA, usually RCA) — making it 6–12× more likely to rupture after an inferior STEMI than the anterolateral papillary muscle (which enjoys dual LAD + LCx supply!). Classic presentation on Days 2–7 post-MI: sudden flash pulmonary oedema + cardiogenic shock + hyperdynamic LV + a surprisingly SOFT or absent systolic murmur (rapid LA-LV pressure equalization!) + giant PAWP v-waves WITHOUT an RA-to-PA oxygen saturation step-up (distinguishing it from VSR, which produces a ≥7% O2 step-up from RA to RV/PA and a loud harsh pansystolic murmur with a palpable parasternal thrill!). Medical therapy alone carries ~80% mortality within days — EMERGENCY surgical mitral valve replacement (with IABP/MCS bridge to reduce regurgitant fraction) is mandatory (Class I)!',
    incorrectOptionExplanations: {
      '1': 'VSR produces a significant O2 saturation step-up (≥7%) from RA to RV/PA and typically a loud harsh holosystolic murmur with a palpable thrill at the left sternal border; here RA 54% -> PA 55% excludes a left-to-right shunt.',
      '2': 'The ANTEROLATERAL papillary muscle has DUAL blood supply (LAD diagonal + LCx obtuse marginal); it is the POSTEROMEDIAL papillary muscle that has a single PDA supply!',
      '3': 'Free wall rupture causes electromechanical dissociation/haemopericardium tamponade (not flash pulmonary oedema with a flail mitral head), and fibrinolysis would be fatal.',
      '4': 'RV infarction causes clear lung fields (not flash pulmonary oedema) and elevated JVP with low PAWP.',
    },
    pathophysiology:
      'Acute rupture of the posteromedial papillary muscle causes unrestrained systolic regurgitation into a small, non-compliant left atrium, spiking LA/pulmonary venous pressure (giant v-waves) and collapsing forward stroke volume.',
    clinicalReasoning:
      'Day 3 late inferior STEMI + flash pulmonary oedema + soft murmur (no thrill) + giant PAWP v-wave + NO O2 step-up + flail head into LA -> Posteromedial papillary muscle rupture -> MCS/IABP bridge + EMERGENCY surgical MVR!',
    clinicalManagementImplications:
      'Note that a giant PAWP v-wave can appear in BOTH acute severe MR AND acute VSR (via massive pulmonary venous return), so bedside TTE/TOE and RHC oximetry (absence vs presence of RA->PA O2 step-up) are essential to differentiate them!',
    examinationPearl:
      'Post-MI Mechanical Complications (Days 2–7): Posteromedial papillary muscle = SINGLE supply (PDA/inferior MI) -> Flash pulmonary oedema, SOFT murmur, giant v-wave, NO O2 step-up -> Emergency MVR! VSR = Loud harsh murmur + thrill + RA->PA O2 step-up ≥7%! (Anterolateral papillary muscle = DUAL supply LAD+LCx!)',
    commonExaminationTrap:
      'Assuming a soft murmur rules out severe acute MR, or confusing which papillary muscle has the single blood supply (Posteromedial = PDA single supply!).',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0796',
    batchId: 'phase-7a-batch-16',
    title: 'Amiodarone-induced thyrotoxicosis (AIT) — differentiating Type 1 (excess synthesis) vs Type 2 (destructive thyroiditis) and treatment',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Amiodarone organ toxicity and thyroid dysfunction',
    learningObjective: 'Differentiate Amiodarone-Induced Thyrotoxicosis Type 1 (underlying autonomous/Graves thyroid, increased colour-flow Doppler vascularity, treated with thionamides e.g. carbimazole/methimazole) from Type 2 (normal gland, destructive thyroiditis, absent/low Doppler vascularity, treated with oral corticosteroids e.g. prednisolone).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 75,
    patientDemographics: '68-year-old man on amiodarone 200 mg daily for 18 months for recurrent VT with an ICD who develops weight loss, tremor, and breakthrough rapid AF/VT.',
    medicalHistory: 'No prior thyroid disease; TSH <0.01 mIU/L, free T4 64 pmol/L; TSH-receptor antibodies (TRAb) and TPO antibodies negative.',
    clinicalExamination: 'BP 134/78 mmHg, HR 116 bpm irregular, fine tremor, small non-tender normal-sized thyroid gland without bruit.',
    clinicalVignette:
      'A 68-year-old man taking amiodarone 200 mg daily for 18 months for recurrent VT develops tremor, 5 kg weight loss, and recurrent ICD shocks from rapid AF/VT. Labs show TSH <0.01 mIU/L, free T4 64 pmol/L (normal 12–22), and negative TSH-receptor and TPO antibodies. Colour-flow Doppler thyroid ultrasound reveals a normal-sized homogeneous gland with ABSENT intraparenchymal hypervascularity (pattern 0). What is the MOST likely diagnosis and targeted first-line therapy?',
    investigations: [
      { label: 'Thyroid Function & Antibodies', value: 'TSH <0.01 mIU/L, fT4 64 pmol/L; TRAb and TPO antibodies negative', abnormal: true },
      { label: 'Colour-Flow Doppler Thyroid US', value: 'Normal-sized gland, NO nodules, ABSENT intraparenchymal vascularity (pattern 0)', abnormal: true },
    ],
    options: [
      'Amiodarone-induced hypothyroidism — initiate levothyroxine 100 µg daily',
      'Type 1 AIT (Jod-Basedow excess synthesis) — treat with radioiodine (I-131) ablation immediately',
      'Subclinical hyperthyroidism — continue amiodarone unchanged without thyroid therapy',
      'Type 2 Amiodarone-Induced Thyrotoxicosis (destructive thyroiditis in a previously normal gland, absent Doppler vascularity) — initiate oral corticosteroids (e.g., prednisolone 30–40 mg/day with slow taper), and avoid unnecessary immediate amiodarone withdrawal if life-saving for VT (or consider combined steroid + thionamide if mixed type is uncertain)',
      'Propylthiouracil monotherapy is uniquely curative because it heals destructive follicular necrosis within 48 hours',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Amiodarone contains ~37% iodine by weight and causes two distinct forms of thyrotoxicosis (AIT):\n- TYPE 1 AIT (Jod-Basedow phenomenon): Occurs in a gland with underlying nodular goitre or latent Graves disease; TRAb often positive, colour-flow Doppler shows INCREASED hypervascularity (patterns 1–3) -> Treat with THIONAMIDES (carbimazole/methimazole ± potassium perchlorate).\n- TYPE 2 AIT (Destructive Thyroiditis — THIS PATIENT!): Occurs in a previously NORMAL gland without thyroid antibodies; amiodarone directly lyses thyroid follicles releasing preformed hormone, with ABSENT/LOW colour-flow Doppler vascularity (pattern 0) -> Treat with ORAL CORTICOSTEROIDS (prednisolone 30–40 mg/day, tapering over 2–3 months)!\nNote also: (1) Because amiodarone has a 40–100 day half-life AND blocks peripheral T4->T3 conversion, stopping amiodarone immediately does NOT rapidly lower thyroid hormone and may even transiently worsen cardiac thyrotoxicosis/VT in life-threatening arrhythmia; (2) Radioiodine (I-131) is generally ineffective due to massive iodine saturation.',
    incorrectOptionExplanations: {
      '0': 'TSH <0.01 with fT4 64 pmol/L is overt severe thyrotoxicosis, not hypothyroidism.',
      '1': 'Absent Doppler vascularity + normal gland + negative TRAb indicates Type 2 (not Type 1), AND radioactive iodine uptake is blocked by amiodarone iodine load.',
      '2': 'Overt AIT causing recurrent VT/ICD shocks carries high cardiac mortality and demands urgent treatment.',
      '4': 'Thionamides block NEW hormone synthesis (Type 1) and are ineffective alone for destructive hormone release (Type 2), which responds to corticosteroids.',
    },
    pathophysiology:
      'Direct cytotoxic/lysosomal toxicity of amiodarone and desethylamiodarone disrupts thyroid follicular epithelium in Type 2 AIT, flooding the circulation with stored T4/T3 independent of new iodine organification.',
    clinicalReasoning:
      'Amiodarone 18 mo + TSH <0.01 / fT4 64 + normal gland + neg antibodies + ABSENT Doppler flow -> Type 2 AIT (destructive thyroiditis) -> Oral Prednisolone (30–40 mg/day)!',
    clinicalManagementImplications:
      'If Doppler/clinical features are indeterminate ("mixed AIT") or the patient is critically unstable with heart failure/VT storm, start BOTH prednisolone AND carbimazole/methimazole together (and consider urgent total thyroidectomy if refractory to medical therapy!).',
    examinationPearl:
      'AIT Differentiation: Type 1 = Abnormal gland / +TRAb / HIGH Doppler flow -> Thionamides (carbimazole/methimazole) | Type 2 = Normal gland / -TRAb / ABSENT Doppler flow (destructive thyroiditis) -> Oral Corticosteroids (prednisolone)! Mixed/unstable -> Treat BOTH!',
    commonExaminationTrap:
      'Treating destructive Type 2 AIT with carbimazole alone (fails) or assuming stopping amiodarone immediately cures AIT (half-life 40–100 days).',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0797',
    batchId: 'phase-7a-batch-16',
    title: 'Right heart catheterisation — differentiating post-capillary IpcPH vs CpcPH (PAWP >15 mmHg and PVR ≤2 vs >2 WU)',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Pulmonary hypertension haemodynamic classification (2022 ESC/ERS)',
    learningObjective: 'Apply the 2022 ESC/ERS & 2024 WSPH updated haemodynamic definitions: PH = mPAP >20 mmHg; Pre-capillary = PAWP ≤15 & PVR >2 WU; Isolated post-capillary PH (IpcPH) = PAWP >15 & PVR ≤2 WU; Combined post- and pre-capillary PH (CpcPH) = PAWP >15 & PVR >2 WU, AND calculate PVR accurately as (mPAP − PAWP) / CO.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '70-year-old woman with HFpEF and exertional dyspnoea undergoing right heart catheterisation: mPAP 38 mmHg, PAWP 22 mmHg, thermodilution cardiac output 4.0 L/min.',
    medicalHistory: 'Hypertension, obesity, persistent AF, LVEF 60%, severe LA enlargement.',
    clinicalExamination: 'BP 142/84 mmHg, HR 78 bpm, mild bilateral ankle oedema.',
    clinicalVignette:
      'A 70-year-old woman with HFpEF undergoes right heart catheterisation for suspected pulmonary hypertension. Resting haemodynamics show: mean pulmonary artery pressure (mPAP) 38 mmHg, mean pulmonary arterial wedge pressure (PAWP) 22 mmHg, and thermodilution cardiac output (CO) 4.0 L/min. Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines (reaffirmed by the 2024 7th WSPH), what is her calculated pulmonary vascular resistance (PVR) and exact haemodynamic classification?',
    investigations: [
      { label: 'RHC Pressures & Flow', value: 'mPAP 38 mmHg, PAWP 22 mmHg, CO 4.0 L/min', abnormal: true },
    ],
    options: [
      'PVR 9.5 WU — Pre-capillary pulmonary hypertension (Group 1 PAH)',
      'PVR 2.0 WU — Isolated post-capillary pulmonary hypertension (IpcPH)',
      'PVR 4.0 WU — Pre-capillary pulmonary hypertension because PVR exceeds 2.0 WU',
      'PVR 1.6 WU — Normal pulmonary haemodynamics',
      'PVR 4.0 WU [(38 − 22) / 4.0] — Combined post- and pre-capillary pulmonary hypertension (CpcPH: mPAP >20 mmHg, PAWP >15 mmHg, AND PVR >2.0 WU)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Step 1 — Calculate PVR accurately:\nPVR = (mPAP − PAWP) / CO = (38 − 22) / 4.0 = 16 / 4.0 = 4.0 Wood Units (WU)!\n(Common trap: forgetting to subtract PAWP gives 38 / 4.0 = 9.5 WU — WRONG!)\nStep 2 — Apply the updated 2022 ESC/ERS (and 2024 7th WSPH) Haemodynamic Thresholds (lowered from old mPAP ≥25 and PVR >3 WU!):\n- Pulmonary Hypertension: mPAP >20 mmHg (38 > 20 -> YES)\n- Post-capillary component: PAWP >15 mmHg (22 > 15 -> YES, Group 2 PH due to left heart disease!)\n- Pre-capillary remodelling component: PVR >2.0 WU (4.0 > 2.0 -> YES!)\nTherefore, mPAP >20 + PAWP >15 + PVR >2.0 WU = COMBINED POST- AND PRE-CAPILLARY PH (CpcPH)! (If PVR were ≤2.0 WU, it would be Isolated Post-Capillary PH [IpcPH].)',
    incorrectOptionExplanations: {
      '0': '9.5 WU erroneously divides mPAP (38) by CO (4.0) without subtracting PAWP (22), AND PAWP 22 (>15) proves post-capillary Group 2 involvement, excluding pure pre-capillary PAH.',
      '1': 'PVR is (38 − 22)/4 = 4.0 WU (not 2.0 WU), which exceeds the 2.0 WU threshold for CpcPH.',
      '2': 'Pre-capillary PH requires PAWP ≤15 mmHg; here PAWP is 22 mmHg, so it is CpcPH (Group 2), not isolated pre-capillary PH.',
      '3': 'Arithmetic error: 16 / 4.0 = 4.0 WU, and mPAP 38 / PAWP 22 is markedly abnormal.',
    },
    pathophysiology:
      'Chronically elevated left atrial pressure (PAWP >15 mmHg) initially transmits passively backwards (IpcPH, PVR ≤2 WU); sustained pulmonary venous hypertension eventually triggers reactive pulmonary arteriolar vasoconstriction and medial remodelling, elevating PVR >2 WU (CpcPH).',
    clinicalReasoning:
      'PVR = (mPAP 38 − PAWP 22) / CO 4.0 = 4.0 WU. Check thresholds: mPAP >20, PAWP >15, PVR >2.0 WU -> Combined post- and pre-capillary PH (CpcPH)!',
    clinicalManagementImplications:
      'Crucially, PAH-specific vasodilators (ERAs, riociguat, prostacyclins) are generally NOT recommended (Class III) in Group 2 PH-LHD because they can flood the non-compliant LV and trigger acute pulmonary oedema; optimize HFpEF therapy (diuretics, SGLT2i, BP/AF control) first!',
    examinationPearl:
      '2022 ESC/ERS & 2024 WSPH PH Thresholds: PH = mPAP >20 mmHg | Pre-capillary = PAWP ≤15 & PVR >2 WU | IpcPH = PAWP >15 & PVR ≤2 WU | CpcPH = PAWP >15 & PVR >2 WU! Formula: PVR = (mPAP − PAWP) / CO!',
    commonExaminationTrap:
      'Using outdated thresholds (mPAP ≥25 or PVR >3 WU) or dividing mPAP by CO without subtracting PAWP.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0798',
    batchId: 'phase-7a-batch-16',
    title: 'Ventricular interdependence in constrictive pericarditis vs restrictive cardiomyopathy — systolic area index (SAI >1.1) and respiratory discordance',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive differentiation of constriction vs restriction',
    learningObjective: 'Distinguish constrictive pericarditis from restrictive cardiomyopathy during simultaneous LV/RV catheterisation using dynamic respiratory ventricular interdependence: discordant LV/RV peak systolic pressures on inspiration (RV rises while LV falls; Systolic Area Index >1.1 has ~97% sensitivity and ~100% specificity for constriction) versus concordant LV/RV respiratory changes in restriction.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '62-year-old man with prior mediastinal radiotherapy 14 years ago presenting with right-sided congestion undergoing simultaneous LV and RV dual-catheter haemodynamic study.',
    medicalHistory: 'Both dip-and-plateau ("square-root") sign and near-equalized diastolic pressures are present; clinicians must distinguish radiation-induced constrictive pericarditis from radiation-induced restrictive cardiomyopathy.',
    clinicalExamination: 'BP 110/72 mmHg, HR 78 bpm, JVP +10 cm with Kussmaul sign, hepatomegaly, ascites.',
    clinicalVignette:
      'A 62-year-old man who received mantle radiotherapy for Hodgkin lymphoma 14 years ago undergoes simultaneous LV and RV dual-catheter haemodynamics to distinguish constrictive pericarditis from restrictive cardiomyopathy. Both LV and RV show a "dip-and-plateau" diastolic waveform. Which invasive haemodynamic finding during deep inspiration has the HIGHEST diagnostic accuracy (~97% sensitivity, ~100% specificity) for CONSTRICTIVE PERICARDITIS over restrictive cardiomyopathy?',
    investigations: [
      { label: 'Dual-Catheter LV/RV Study', value: 'Dip-and-plateau diastolic morphology present; assessing respiratory LV/RV systolic pressure interaction', abnormal: true },
    ],
    options: [
      'Presence of a dip-and-plateau ("square-root") sign in the RV diastolic pressure tracing alone',
      'Concordant decrease in BOTH LV and RV peak systolic pressures during inspiration',
      'RV systolic pressure >65 mmHg with LVEDP exceeding RVEDP by 12 mmHg during exercise',
      'Discordant respiratory LV and RV systolic pressures during inspiration (RV systolic pressure RISES while LV systolic pressure FALLS due to enhanced ventricular interdependence inside a rigid pericardial shell), yielding a Systolic Area Index (RV/LV systolic pressure-time area ratio in inspiration vs expiration) >1.1',
      'Blunted y-descent on the right atrial pressure waveform with absent x-descent',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Classical static criteria (dip-and-plateau sign, equalization of LVEDP and RVEDP within 5 mmHg) overlap significantly (~25–30% false positives/negatives) between constrictive pericarditis and restrictive cardiomyopathy (especially after radiotherapy, where mixed disease occurs!). The GOLD-STANDARD invasive discriminator (Talreja/Mayo Clinic) is DYNAMIC RESPIRATORY VENTRICULAR INTERDEPENDENCE:\n- CONSTRICTIVE PERICARDITIS: During inspiration, negative intrathoracic pressure lowers pulmonary venous pressure (outside the rigid pericardial shell) WITHOUT lowering pericardial/LA pressure -> reduced LV filling -> leftward septal shift -> compensatory increased RV filling inside the fixed total pericardial volume -> DISCORDANT systolic pressures (RV systolic pressure RISES while LV systolic pressure FALLS!) -> Systolic Area Index (SAI) >1.1 (~97% sensitivity, ~100% specificity!).\n- RESTRICTIVE CARDIOMYOPATHY: Intrathoracic pressure transmits normally to the cardiac chambers -> LV and RV systolic pressures rise and fall CONCORDANTLY (together) during respiration (SAI ≤1.1)!',
    incorrectOptionExplanations: {
      '0': 'The dip-and-plateau ("square-root") sign occurs in BOTH constrictive pericarditis AND restrictive cardiomyopathy (non-specific).',
      '1': 'Concordant inspiratory fall in BOTH LV and RV peak systolic pressures is the hallmark of RESTRICTIVE CARDIOMYOPATHY, not constriction!',
      '2': 'Severe pulmonary hypertension (RVSP >55–65 mmHg) and LVEDP − RVEDP >5 mmHg favour RESTRICTIVE cardiomyopathy over pure constriction.',
      '4': 'Constrictive pericarditis has a PROMINENT, steep y-descent ("W" or "M" sign — rapid early diastolic filling abruptly halted by the rigid shell); a blunted y-descent is classic for cardiac TAMPONADE!',
    },
    pathophysiology:
      'Two mechanisms drive constriction: (1) dissociation of intrathoracic from intracardiac pressures during inspiration reduces the PV-to-LA gradient and LV filling, and (2) fixed total intrapericardial volume forces exaggerated ventricular interdependence across the interventricular septum.',
    clinicalReasoning:
      'Constriction vs Restriction on simultaneous LV/RV cath -> Dip-and-plateau is non-specific -> Look for respiratory DISCORDANCE (Inspiration: RV UP, LV DOWN) -> Systolic Area Index >1.1 = Constriction!',
    clinicalManagementImplications:
      'Remember the right atrial waveform contrast too: Constriction = steep x AND steep y descents ("M"/"W" waveform) + Kussmaul sign | Tamponade = preserved x-descent + BLUNTED/ABSENT y-descent + pulsus paradoxus!',
    examinationPearl:
      'Constriction vs Restriction Cath Gold Standard: DISCORDANT LV/RV systolic pressures on inspiration (RV UP, LV DOWN) + Systolic Area Index (SAI) >1.1 = CONSTRICTION (~97% sens / ~100% spec)! CONCORDANT LV/RV changes = RESTRICTION! (Dip-and-plateau occurs in BOTH!)',
    commonExaminationTrap:
      'Relying solely on the dip-and-plateau sign (which occurs in both conditions) or confusing discordant vs concordant respiratory LV/RV systolic pressure patterns.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0799',
    batchId: 'phase-7a-batch-16',
    title: 'Gorlin aortic valve area calculation and Hakki simplified formula vs Carabello sign in severe aortic stenosis catheterisation',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive valvular haemodynamics and Carabello sign',
    learningObjective: 'Recognize the Carabello sign (an abrupt ≥5 mmHg rise in central aortic systolic pressure upon withdrawing a retrograde catheter across a critically stenotic aortic valve) as an invasive marker of critical aortic stenosis (AVA ≤0.6–0.7 cm²), and apply the simplified Hakki formula (AVA ≈ CO / √mean gradient).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '79-year-old man with discordant low-flow aortic stenosis undergoing invasive haemodynamic assessment with a 6 Fr retrograde catheter across the aortic valve.',
    medicalHistory: 'Cardiac output 4.5 L/min, mean transaortic gradient 36 mmHg on simultaneous LV-aortic tracing.',
    clinicalExamination: 'BP 114/68 mmHg, HR 68 bpm, tardus et parvus carotid pulse, soft S2.',
    clinicalVignette:
      'A 79-year-old man with discordant aortic stenosis undergoes simultaneous LV and ascending aortic catheterisation using a 6 Fr catheter positioned across the aortic valve. Measured cardiac output is 4.5 L/min and mean transvalvular gradient is 36 mmHg. As the operator pulls the 6 Fr catheter back out of the left ventricle into the ascending aorta, central aortic systolic pressure abruptly RISES by 10 mmHg (from 108 to 118 mmHg). What is this pullback phenomenon called, what does it indicate, and what is the estimated AVA by the simplified Hakki formula?',
    investigations: [
      { label: 'Invasive Valve Study', value: 'CO 4.5 L/min, mean transaortic gradient 36 mmHg; aortic SBP rises +10 mmHg on catheter pullback', abnormal: true },
    ],
    options: [
      'Carabello sign — caused by the 6 Fr catheter itself critically obstructing an already pinpoint orifice (indicating critical AS, AVA ≤0.7–0.8 cm²); estimated AVA by the simplified Hakki formula (CO / √mean gradient) = 4.5 / √36 = 0.75 cm²',
      'Brockenbrough-Braunwald-Morrow sign — diagnostic of dynamic left ventricular outflow tract obstruction in hypertrophic cardiomyopathy; AVA = 1.50 cm²',
      'Kussmaul sign — diagnostic of constrictive pericarditis; AVA = 0.12 cm²',
      'Pressure recovery artefact proving mild aortic stenosis (AVA >1.5 cm²)',
      'Catheter damping error caused by coronary ostial engagement; estimated AVA = 4.5 / 36 = 0.125 cm²',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Two classic invasive haemodynamic board concepts appear together here:\n1. CARABELLO SIGN: When withdrawing a retrograde catheter (e.g., 6–8 Fr) from the LV back into the aorta across a critically stenotic aortic valve (typically AVA ≤0.6–0.75 cm²), central aortic systolic pressure abruptly RISES by ≥5 mmHg because the catheter shaft itself occupied a substantial fraction of the tiny residual valve orifice and relieved obstruction when removed!\n2. SIMPLIFIED HAKKI FORMULA: Provides a rapid bedside approximation of the Gorlin equation (valid at heart rates 60–100 bpm):\nAVA (cm²) ≈ CO (L/min) / √(mean or peak-to-peak gradient in mmHg)\nHere: AVA ≈ 4.5 / √36 = 4.5 / 6 = 0.75 cm² (severe aortic stenosis <1.0 cm²)!',
    incorrectOptionExplanations: {
      '1': 'The Brockenbrough-Braunwald-Morrow sign is a FALL in aortic pulse pressure (with a RISE in LV-aortic gradient) on the post-PVC beat in dynamic obstructive HCM — NOT a rise in aortic SBP upon catheter pullback across a fixed calcified valve!',
      '2': 'Kussmaul sign is inspiratory rise in JVP/RA pressure (constriction/RV failure), unrelated to aortic valve pullback.',
      '3': 'Pressure recovery occurs in small aortic roots (<30 mm) downstream of the vena contracta, whereas Carabello sign specifically confirms CRITICAL fixed valve stenosis!',
      '4': 'Hakki divides CO by the SQUARE ROOT of the gradient (√36 = 6), not by the gradient itself (36).',
    },
    pathophysiology:
      'A 6 Fr catheter has a cross-sectional area of ~0.03 cm², and with boundary-layer flow effects across a pinpoint ~0.6–0.75 cm² calcified orifice it measurably increases obstruction; removing it immediately increases forward stroke volume and central aortic systolic pressure.',
    clinicalReasoning:
      'Pullback of retrograde LV catheter across AS -> Aortic SBP jumps +10 mmHg -> CARABELLO SIGN (critical AS)! Hakki AVA = CO / √ΔP = 4.5 / √36 = 4.5 / 6 = 0.75 cm²!',
    clinicalManagementImplications:
      'Remember the contrast on the post-PVC beat: Fixed valvular AS -> BOTH LV pressure AND aortic pulse pressure RISE (normal post-extrasystolic potentiation) | Dynamic obstructive HCM -> LV pressure rises while aortic pulse pressure FALLS (Brockenbrough-Braunwald-Morrow sign!).',
    examinationPearl:
      'Carabello Sign = Aortic SBP rises ≥5 mmHg on catheter pullback out of LV -> Critical AS (AVA ≤0.7 cm²)! Hakki Formula = CO / √(mean gradient)! (Contrast with Brockenbrough-Braunwald-Morrow sign = Post-PVC fall in aortic pulse pressure -> Obstructive HCM!)',
    commonExaminationTrap:
      'Confusing the Carabello sign (catheter pullback rise in Ao SBP in critical AS) with the Brockenbrough-Braunwald-Morrow sign (post-PVC fall in Ao pulse pressure in HCM), or forgetting the square root in Hakki.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0800',
    batchId: 'phase-7a-batch-16',
    title: 'SCAI cardiogenic shock staging (A–E) and Pulmonary Artery Pulsatility Index (PAPi <0.9) for acute RV failure recognition',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Cardiogenic shock haemodynamic profiling and RV failure indices',
    learningObjective: 'Calculate the Pulmonary Artery Pulsatility Index [PAPi = (PASP − PADP) / RAP] and recognize PAPi <0.9 (in acute MI shock) or <1.85 (pre-LVAD) alongside RAP/PAWP >0.63–0.86 as markers of severe right ventricular failure requiring RV-specific haemodynamic/MCS management.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '66-year-old man with inferior STEMI and persistent shock despite proximal RCA primary PCI (BP 82/52 mmHg on noradrenaline + dobutamine, lactate 5.4 mmol/L) undergoing pulmonary artery catheterisation.',
    medicalHistory: 'RHC demonstrates RAP 20 mmHg, PASP 30 mmHg, PADP 18 mmHg, PAWP 14 mmHg, cardiac index 1.7 L/min/m².',
    clinicalExamination: 'BP 82/52 mmHg, HR 108 bpm, JVP grossly distended, clear lung fields, oliguria.',
    clinicalVignette:
      'A 66-year-old man remains in SCAI Stage D deteriorating cardiogenic shock (BP 82/52 mmHg on noradrenaline and dobutamine, lactate 5.4 mmol/L) after primary PCI for a proximal RCA occlusion. Pulmonary artery catheterisation reveals: RAP 20 mmHg, PA pressure 30/18 mmHg (mPAP 22 mmHg), PAWP 14 mmHg, and cardiac index 1.7 L/min/m². What is his Pulmonary Artery Pulsatility Index (PAPi) and dominant haemodynamic shock phenotype?',
    investigations: [
      { label: 'PA Catheter Profile', value: 'RAP 20 mmHg, PASP 30 mmHg, PADP 18 mmHg, PAWP 14 mmHg, CI 1.7 L/min/m²', abnormal: true },
      { label: 'Lactate & SCAI Stage', value: 'Lactate 5.4 mmol/L on escalating pressors/inotropes (SCAI Stage D)', abnormal: true },
    ],
    options: [
      'PAPi = 2.4 — Isolated left ventricular failure with preserved RV function; implant isolated LV Impella CP immediately',
      'PAPi = 1.5 — Vasoplegic distributive shock with normal biventricular contractility',
      'PAPi = 0.90 — Isolated high-afterload pulmonary arterial hypertension with preserved RV output',
      'PAPi = 1.43 (RAP/PAWP ratio) — Pure hypovolaemic shock; administer 4 litres of IV crystalloid rapidly',
      'PAPi = 0.60 [(30 − 18) / 20] with RAP/PAWP ratio 1.43 (>0.86) — Severe predominant RIGHT VENTRICULAR cardiogenic shock (PAPi <0.9 in acute MI shock strongly predicts need for RV-specific support such as Impella RP / ProtekDuo / VA-ECMO rather than univentricular LV MCS alone!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Pulmonary Artery Pulsatility Index (PAPi) quantifies RV systolic force generated per unit of RV filling pressure:\nPAPi = (PASP − PADP) / RAP\nHere: PAPi = (30 − 18) / 20 = 12 / 20 = 0.60!\nIn acute inferior MI cardiogenic shock, PAPi <0.9 (and RAP/PAWP >0.86; here 20/14 = 1.43!) is a highly sensitive and specific invasive marker of SEVERE RIGHT VENTRICULAR FAILURE! (For durable LVAD pre-implant screening, PAPi <1.85 predicts severe post-LVAD RV failure.) Critically, recognizing severe RV failure prevents two lethal mistakes: (1) over-resuscitating with massive IV fluids when RAP is already 20 mmHg (overdistending the RV!), and (2) placing an isolated LV-only Impella without RV support, which fails because the failing RV cannot deliver preload to the LV!',
    incorrectOptionExplanations: {
      '0': 'PAPi is (30 − 18)/20 = 0.60 (not 2.4), and placing an isolated LV-only Impella in severe RV failure (PAPi 0.60, RAP 20 > PAWP 14) fails due to inadequate LV preload ("suction events").',
      '1': 'Cardiac index is severely depressed at 1.7 L/min/m² with RAP 20 mmHg — classic RV cardiogenic shock, not vasoplegia.',
      '2': 'PA pressure is low (30/18) despite RAP 20 — the RV cannot generate pulse pressure (12 mmHg), confirming intrinsic RV pump failure rather than high-afterload PAH.',
      '3': 'RAP is 20 mmHg (already severely elevated/overloaded — NOT hypovolaemia!); giving 4 litres of saline will catastrophically worsen RV overdistension and LV compression.',
    },
    pathophysiology:
      'Proximal RCA occlusion causes acute RV free-wall ischaemia/necrosis; the failing RV generates minimal pulmonary artery pulse pressure (PASP − PADP) despite soaring right atrial filling pressure (RAP), starving the LV of preload.',
    clinicalReasoning:
      'Proximal RCA MI shock + RAP 20, PA 30/18, PAWP 14, CI 1.7 -> PAPi = (30 − 18) / 20 = 0.60 (<0.9!) & RAP/PAWP = 1.43 (>0.86) -> Severe RV cardiogenic shock -> Avoid fluid overload, optimize perfusion/rhythm/AV synchrony, consider RV-directed MCS or VA-ECMO!',
    clinicalManagementImplications:
      'Also calculate Cardiac Power Output [CPO = (MAP × CO) / 451; <0.6 W predicts high mortality] alongside PAPi and PAWP to select tailored MCS (LV-only vs RV-only vs BiV/VA-ECMO) in SCAI C–E cardiogenic shock.',
    examinationPearl:
      'PAPi Formula = (PASP − PADP) / RAP! Cut-offs: PAPi <0.9 in acute MI shock = Severe RV failure (needs RV-directed support/VA-ECMO; avoid isolated LV Impella & avoid fluid overload when RAP ≥15–20 mmHg!) | PAPi <1.85 pre-LVAD = High risk of post-LVAD RV failure!',
    commonExaminationTrap:
      'Giving aggressive IV fluid boluses to an RV infarction patient whose RAP is already 20 mmHg, or confusing PAPi with RAP/PAWP ratio.',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'angio'],
  }),
];
