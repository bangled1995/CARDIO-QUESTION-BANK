/**
 * Phase 7A General Cardiology Question Bank — Batch 15A (GC-0701 to GC-0713)
 * Categories: Acute coronary syndromes (3), Chronic coronary syndromes (2),
 * Heart failure (2), Cardiomyopathies (3), Arrhythmias (3).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_15A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0701',
    batchId: 'phase-7a-batch-15',
    title: 'Complete revascularisation in multivessel STEMI without cardiogenic shock (COMPLETE / MULTISTARS AMI)',
    category: 'Acute coronary syndromes',
    subcategory: 'Multivessel STEMI revascularisation strategy',
    learningObjective: 'Apply the 2023 ESC ACS Guidelines Class I, Level A recommendation for complete revascularisation of non-culprit angiographically significant stenoses (either during the index procedure or staged within 45 days) in haemodynamically stable STEMI patients WITHOUT cardiogenic shock.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '62-year-old man undergoing uncomplicated primary PCI of an occluded proximal RCA for inferior STEMI who also has a severe 85% mid-LAD stenosis.',
    medicalHistory: 'Hypertension, hyperlipidaemia; haemodynamically stable (BP 126/74 mmHg, Killip class I); uncomplicated primary PCI to proximal RCA with TIMI 3 flow.',
    clinicalExamination: 'BP 126/74 mmHg, HR 72 bpm, pain-free post-RCA stenting, clear lungs.',
    clinicalVignette:
      'A 62-year-old haemodynamically stable man (Killip class I, BP 126/74 mmHg) undergoes successful primary PCI of an occluded proximal right coronary artery for inferior STEMI. Diagnostic angiography also reveals a discrete 85% stenosis in the mid-LAD (reference diameter 3.25 mm) with normal distal runoff. Under the 2023 ESC ACS and 2025 ACC/AHA ACS Guidelines (COMPLETE trial), what is the recommended management of the non-culprit mid-LAD stenosis?',
    investigations: [
      { label: 'Coronary Angiogram', value: 'Culprit proximal RCA stented (TIMI 3); non-culprit mid-LAD 85% stenosis (3.25 mm vessel)', abnormal: true },
      { label: 'Haemodynamics', value: 'Killip class I, BP 126/74 mmHg, NO cardiogenic shock', abnormal: false },
    ],
    options: [
      'Perform complete revascularisation of the significant non-culprit mid-LAD stenosis either during the index procedure or as a staged PCI within 45 days (Class I, Level A — COMPLETE trial showed significant reduction in CV death or MI)',
      'Manage the 85% mid-LAD lesion strictly conservatively forever because CULPRIT-SHOCK proved non-culprit PCI increases mortality in ALL STEMI patients',
      'Defer revascularisation for 12 months unless recurrent STEMI occurs',
      'Refer immediately for emergency surgical CABG during the acute STEMI presentation despite single discrete mid-LAD disease',
      'Withhold P2Y12 inhibitor therapy until the staged PCI is completed',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A critical board-exam contrast exists between STEMI WITHOUT cardiogenic shock vs STEMI WITH cardiogenic shock:\n- STEMI WITHOUT shock (Killip I–II, like this patient): COMPLETE trial (4,041 patients) proved that complete revascularisation of significant non-culprit lesions (≥70% visually or 50–69% with FFR ≤0.80) significantly reduced CV death or MI by 26% (HR 0.74)! Accordingly, BOTH 2023 ESC ACS and 2025 ACC/AHA ACS Guidelines assign CLASS I, LEVEL A to complete revascularisation either during the index PCI (MULTISTARS AMI) or staged within 45 days! (Note: in ESC 2023 ACS, angiography-guided selection of non-culprit lesions during STEMI is actually preferred over invasive epicardial FFR during the acute STEMI phase because microvascular dysfunction acutely can yield false-negative FFR!)\n- STEMI WITH cardiogenic shock: Culprit-lesion-only PCI during the index procedure is Class I (CULPRIT-SHOCK), with staged non-culprit PCI later once shock resolves.',
    incorrectOptionExplanations: {
      '1': 'CULPRIT-SHOCK applied exclusively to STEMI WITH CARDIOGENIC SHOCK — in stable STEMI without shock, COMPLETE proved clear benefit for complete revascularisation (Class I, Level A)!',
      '2': 'Delaying revascularisation of an 85% proximal/mid-LAD lesion for 12 months leaves vulnerable plaques at high risk of recurrent MI.',
      '3': 'A discrete single non-culprit mid-LAD lesion is ideal for PCI, not emergency CABG.',
      '4': 'Uninterrupted DAPT (aspirin + prasugrel/ticagrelor) is mandatory immediately after RCA stenting to prevent acute stent thrombosis.',
    },
    pathophysiology:
      'Acute STEMI triggers pancoronary vascular inflammation that destabilizes non-culprit thin-cap fibroatheromas; sealing severe non-culprit lesions early prevents recurrent plaque rupture and MI.',
    clinicalReasoning:
      'Stable STEMI (NO cardiogenic shock!) + 85% mid-LAD non-culprit lesion -> Complete revascularisation (index or staged within 45 days, Class I Level A — COMPLETE)! Contrast with STEMI + Shock -> Culprit-only index PCI (CULPRIT-SHOCK)!',
    clinicalManagementImplications:
      'For older (≥75 y) multivessel MI patients, the FIRE trial also proved physiology-guided complete revascularisation reduced death, MI, stroke, or ischaemia-driven revascularisation by 27%.',
    examinationPearl:
      'Multivessel STEMI Contrast (2023 ESC ACS): NO Cardiogenic Shock -> Complete Revascularisation (index or ≤45 d, Class I Level A, COMPLETE)! WITH Cardiogenic Shock -> Culprit-Only Index PCI (Class I, CULPRIT-SHOCK; staged later)!',
    commonExaminationTrap:
      'Applying CULPRIT-SHOCK (culprit-only) to a stable non-shock STEMI patient instead of COMPLETE (complete revascularisation).',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0702',
    batchId: 'phase-7a-batch-15',
    title: 'Post-ACS antithrombotic therapy in patients requiring oral anticoagulation (triple therapy duration and AUGUSTUS)',
    category: 'Acute coronary syndromes',
    subcategory: 'ACS with concomitant atrial fibrillation (antithrombotic de-escalation)',
    learningObjective: 'Apply the 2023 ESC ACS & 2024 ESC AF guidelines (AUGUSTUS): in AF patients undergoing PCI for ACS, administer triple therapy (DOAC + aspirin + clopidogrel — NEVER prasugrel/ticagrelor in triple therapy!) for ONLY UP TO 1 WEEK (in-hospital, or up to 1 month if very high ischaemic risk), then step down to DUAL therapy (DOAC + clopidogrel) for 12 months, followed by DOAC MONOTHERAPY indefinitely.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '73-year-old man with persistent AF (CHA2DS2-VA 4) undergoing uncomplicated single-stent DES PCI for NSTEMI.',
    medicalHistory: 'Persistent AF on apixaban 5 mg BID, hypertension, diabetes; uncomplicated mid-LCx DES for NSTEMI; normal renal function, standard bleeding and ischaemic risk.',
    clinicalExamination: 'BP 126/74 mmHg, HR 72 bpm (AF), radial access site clean.',
    clinicalVignette:
      'A 73-year-old man with persistent atrial fibrillation (CHA2DS2-VA score 4) taking apixaban 5 mg twice daily undergoes uncomplicated single-vessel DES implantation in the mid-LCx for NSTEMI. His ischaemic and bleeding risks are balanced without complex left main/bifurcation stenting. Under the 2023 ESC ACS Guidelines (informed by AUGUSTUS, PIONEER AF-PCI, RE-DUAL PCI, and ENTRUST-AF PCI), what is the default recommended antithrombotic regimen from hospital discharge through 12 months and beyond?',
    investigations: [
      { label: 'Clinical Profile', value: 'AF (CHA2DS2-VA 4) + uncomplicated single-stent NSTEMI DES; balanced bleeding/ischaemic risk', abnormal: true },
    ],
    options: [
      'Triple therapy with warfarin, aspirin, and ticagrelor for 6 months, then warfarin plus aspirin indefinitely',
      'Triple therapy with apixaban, aspirin, and prasugrel for 3 months',
      'Stop apixaban completely for 12 months and prescribe aspirin plus ticagrelor only',
      'Triple therapy (apixaban 5 mg BID + aspirin + clopidogrel) for up to 1 week (typically until hospital discharge), then drop aspirin to DUAL therapy (apixaban 5 mg BID + clopidogrel 75 mg daily) through 12 months, and then step down to apixaban MONOTHERAPY indefinitely after 12 months (with PPI protection throughout)',
      'Apixaban 2.5 mg twice daily monotherapy starting immediately on Day 1 post-PCI without any antiplatelet drug',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The AUGUSTUS 2×2 factorial trial definitively established BOTH pillars of AF + ACS/PCI antithrombotic management: (1) A DOAC (specifically full stroke-prevention dose apixaban 5 mg BID unless dose-reduction criteria met!) causes far less major/intracranial bleeding than warfarin, and (2) Dropping aspirin early (after up to 1 week / hospital discharge) cuts major bleeding nearly in half without significantly increasing ischaemic events! Accordingly, the 2023 ESC ACS Guidelines default strategy (Class I, Level A) is: Triple therapy (DOAC + aspirin + CLOPIDOGREL) for ≤1 week (extendable to 1 month ONLY if high stent-thrombosis/ischaemic risk!) -> Dual therapy (DOAC + clopidogrel) up to 12 months (or 6 months if HBR/CCS) -> DOAC MONOTHERAPY lifelong after 12 months (AFIRE / EPIC-CAD — adding lifelong aspirin after 12 months increases bleeding and mortality!). NEVER use prasugrel or ticagrelor in triple therapy (Class III)!',
    incorrectOptionExplanations: {
      '0': 'Warfarin increases intracranial bleeding vs DOACs, ticagrelor in triple therapy is Class III contraindicated, and continuing aspirin alongside OAC indefinitely beyond 12 months increases bleeding/mortality (AFIRE).',
      '1': 'Prasugrel and ticagrelor as part of triple antithrombotic therapy with OAC are strictly Class III CONTRAINDICATED due to severe major bleeding.',
      '2': 'Stopping oral anticoagulation in AF with CHA2DS2-VA 4 exposes the patient to devastating cardioembolic stroke (DAPT is vastly inferior to OAC for AF stroke prevention per ACTIVE-W!).',
      '4': 'Omitting P2Y12 blockade on Day 1 after coronary DES risks lethal acute stent thrombosis, and arbitrary off-label dose reduction of apixaban to 2.5 mg BID without meeting 2-of-3 dose criteria increases stroke!',
    },
    pathophysiology:
      'Stent endothelialisation requires potent platelet P2Y12 inhibition early, whereas atrial appendage stasis thrombosis requires coagulation cascade inhibition (DOAC); prolonged COX-1 aspirin blockade on top of both causes redundant GI/intracranial haemorrhage.',
    clinicalReasoning:
      'AF (CHA2DS2-VA 4) + Uncomplicated NSTEMI PCI -> Default 2023 ESC ACS: Triple (Full-dose Apixaban + ASA + Clopidogrel) ≤1 week -> Dual (Apixaban + Clopidogrel) up to 12 months -> Apixaban MONOTHERAPY forever (>12 mo) + PPI! NEVER prasugrel/ticagrelor in triple therapy!',
    clinicalManagementImplications:
      'Remember to add a proton pump inhibitor (PPI — pantoprazole/rabeprazole rather than omeprazole with clopidogrel!) during combined antithrombotic therapy (Class I) to prevent GI bleeding.',
    examinationPearl:
      'AF + ACS PCI Antithrombotic Ladder (2023 ESC / AUGUSTUS): Default = Triple (DOAC + ASA + Clopidogrel) for ≤1 WEEK (max 1 mo if very high ischaemic risk) -> Dual (DOAC + Clopidogrel) to 12 mo -> DOAC ALONE lifelong (>12 mo, AFIRE/EPIC-CAD)! NEVER Prasugrel/Ticagrelor in triple therapy (Class III)!',
    commonExaminationTrap:
      'Continuing triple therapy for 3–6 months in an uncomplicated PCI, using prasugrel/ticagrelor in triple therapy, or arbitrarily underdosing apixaban to 2.5 mg BID.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0703',
    batchId: 'phase-7a-batch-15',
    title: 'Post-MI left ventricular mural thrombus: early detection, anticoagulation duration, and DOAC vs VKA',
    category: 'Acute coronary syndromes',
    subcategory: 'Thromboembolic complications after anterior STEMI',
    learningObjective: 'Manage left ventricular thrombus after large anterior STEMI: diagnose with contrast echocardiography or cardiac MRI (highest sensitivity), initiate therapeutic oral anticoagulation (VKA INR 2–3 or DOAC per AHA 2022/2023 ESC ACS) for 3–6 months alongside clopidogrel (brief/omitted aspirin), and repeat imaging before discontinuing anticoagulation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old man 5 days after a late-presenting anterior STEMI with apical akinesia (LVEF 34%) and a mobile 1.8 cm LV apical thrombus.',
    medicalHistory: 'Proximal LAD DES 5 days ago; currently on aspirin, ticagrelor, atorvastatin, ramipril, bisoprolol; contrast TTE reveals a 1.8 × 1.3 cm mobile protruding apical LV thrombus.',
    clinicalExamination: 'BP 116/70 mmHg, HR 74 bpm, no focal neurological deficit, clear lungs.',
    clinicalVignette:
      'A 58-year-old man who underwent primary PCI of the proximal LAD 5 days ago for a large anterior STEMI undergoes contrast-enhanced transthoracic echocardiography. It demonstrates severe apical akinesia (LVEF 34%) and a protruding, mobile 1.8 × 1.3 cm left ventricular apical mural thrombus. He is currently taking aspirin 75 mg and ticagrelor 90 mg twice daily. Under the 2023 ESC ACS Guidelines, what is the most appropriate antithrombotic adjustment?',
    investigations: [
      { label: 'Contrast TTE (Day 5)', value: 'LVEF 34%, apical akinesia, 1.8 × 1.3 cm protruding mobile LV apical thrombus', abnormal: true },
    ],
    options: [
      'Continue aspirin plus ticagrelor alone because potent DAPT reliably dissolves LV mural thrombi',
      'Administer immediate intravenous alteplase 100 mg to lyse the LV thrombus',
      'Initiate therapeutic oral anticoagulation (VKA targeting INR 2.0–3.0 or a DOAC — Class IIa) for 3–6 months, switch ticagrelor to clopidogrel (limiting/shortening aspirin duration to minimize bleeding), and perform repeat imaging (contrast TTE or CMR) at 3–6 months to confirm thrombus resolution before stopping OAC',
      'Refer immediately for emergency surgical LV thrombectomy',
      'Stop all antiplatelet therapy immediately on Day 5 after proximal LAD stenting and use warfarin alone',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Large anterior STEMI with apical akinesia creates Virchow triad inside the LV apex (stasis, endothelial injury, hypercoagulability), leading to LV thrombus in ~5–15% (detected with highest sensitivity by contrast TTE or LGE-CMR!). Under the 2023 ESC ACS Guidelines (Class IIa, Level C), confirmed LV thrombus mandates therapeutic ORAL ANTICOAGULATION (either VKA targeting INR 2.0–3.0 OR a DOAC — meta-analyses and contemporary trials show comparable thrombus resolution and lower bleeding with DOACs!) for 3–6 months, guided by repeat imaging before discontinuation! Crucially, because adding OAC to aspirin + ticagrelor carries prohibitive bleeding risk, ticagrelor should be switched to CLOPIDOGREL (with brief or omitted aspirin per triple-to-dual de-escalation principles, plus PPI)!',
    incorrectOptionExplanations: {
      '0': 'Antiplatelet therapy (even aspirin + ticagrelor) is ineffective against fibrin-rich LV stasis thrombi and leaves the patient at high risk (~15–20%) of devastating cardioembolic stroke.',
      '1': 'Systemic thrombolysis for LV thrombus causes catastrophic fragmentation/embolic stroke and intracranial bleeding.',
      '3': 'Surgical thrombectomy is reserved strictly for exceptional refractory cases or when concomitant cardiac surgery (e.g., CABG/VSR) is already required.',
      '4': 'Stopping all P2Y12 antiplatelet therapy on Day 5 after proximal LAD DES implantation risks fatal acute stent thrombosis.',
    },
    pathophysiology:
      'Apical dyskinesia/akinesia generates sluggish swirling blood flow over necrotic subendocardium, activating the intrinsic/extrinsic coagulation cascade to form a fibrin-rich mural thrombus.',
    clinicalReasoning:
      'Anterior STEMI (Day 5 LAD DES) + Mobile LV apical thrombus -> Start therapeutic OAC (VKA or DOAC) for 3–6 mo + Switch ticagrelor -> clopidogrel (minimize triple therapy duration) + Repeat imaging at 3–6 mo before stopping OAC!',
    clinicalManagementImplications:
      'Remember that cardiac MRI with long-inversion-time (long-TI ~600 ms) LGE imaging is the single highest-sensitivity gold standard for detecting subtle apical LV thrombi missed on non-contrast TTE!',
    examinationPearl:
      'Post-MI LV Thrombus Management (2023 ESC ACS): Confirm by contrast TTE or Long-TI CMR -> Therapeutic OAC (VKA or DOAC, Class IIa) for 3–6 months + Repeat imaging before stopping! Switch ticagrelor/prasugrel -> CLOPIDOGREL + PPI to avoid lethal triple-therapy bleeding!',
    commonExaminationTrap:
      'Continuing ticagrelor alongside aspirin and warfarin (triple therapy with potent P2Y12 = Class III!) or relying on DAPT alone without anticoagulation.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0704',
    batchId: 'phase-7a-batch-15',
    title: 'ISCHEMIA trial and 2024 ESC CCS: initial conservative GDMT vs routine invasive revascularisation in chronic coronary syndrome',
    category: 'Chronic coronary syndromes',
    subcategory: 'Revascularisation vs optimal medical therapy in stable CAD',
    learningObjective: 'Apply ISCHEMIA trial and 2024 ESC CCS / 2023 AHA/ACC CCD evidence: in stable CCS with moderate-to-severe ischaemia AFTER excluding left main disease (≥50% on CCTA), LVEF <35%, or refractory angina, initial optimal GDMT has equivalent long-term all-cause mortality to routine upfront revascularisation, whereas revascularisation improves angina/QoL and reduces spontaneous MI.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old man with mild CCS Class I angina, moderate lateral wall ischaemia on stress CMR, and 2-vessel CAD without left main disease.',
    medicalHistory: 'Mild exertional angina once every 2 weeks; CCTA excludes left main stenosis (<20%) and shows 75% mid-LCx and 70% mid-RCA stenoses; LVEF 60%; not yet on anti-anginal titration.',
    clinicalExamination: 'BP 132/78 mmHg, HR 76 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 64-year-old man with mild stable angina (CCS Class I, once every 2 weeks) has moderate lateral ischaemia (12% myocardium) on stress CMR. Coronary CT angiography rules out left main disease (<20% stenosis) and demonstrates 75% mid-LCx and 70% mid-RCA stenoses with normal LVEF (60%). He is currently taking only aspirin and simvastatin 20 mg. Applying the ISCHEMIA / ISCHEMIA-EXTEND trial and the 2024 ESC CCS Guidelines, how should you counsel him regarding initial optimal medical therapy vs immediate routine revascularisation?',
    investigations: [
      { label: 'Stress CMR & CCTA', value: '12% lateral ischaemia; NO left main stenosis (<20%); 75% mid-LCx & 70% mid-RCA; LVEF 60%', abnormal: true },
    ],
    options: [
      'Immediate routine PCI is mandatory to reduce 7-year all-cause mortality whenever ischaemia exceeds 10% on stress imaging',
      'Initial optimal guideline-directed medical therapy (high-intensity statin + ezetimibe, antiplatelet, BP control, and anti-anginal titration) is safe with NO significant difference in all-cause mortality compared with upfront routine revascularisation once left main disease and LVEF <35% are excluded — reserving revascularisation for angina/QoL relief if symptoms persist or worsen despite GDMT (noting early revasc also reduces spontaneous MI at the expense of peri-procedural MI)',
      'Because ISCHEMIA was neutral, coronary CT angiography was unnecessary to exclude left main stenosis',
      'Urgent 2-vessel CABG is Class I mandatory for asymptomatic/mildly symptomatic mid-LCx and mid-RCA stenoses with LVEF 60%',
      'Withhold statin escalation until invasive FFR confirms ischaemia',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the landmark ISCHEMIA trial (5,179 patients with moderate-to-severe ischaemia after blinded CCTA excluded ≥50% LEFT MAIN stenosis, LVEF <35%, and severe unacceptable angina), an initial routine invasive strategy did NOT reduce the primary composite CV endpoint or 7-year all-cause mortality (ISCHEMIA-EXTEND) compared with initial optimal GDMT (though invasive therapy yielded modestly lower cardiovascular mortality offset by higher non-CV mortality, fewer spontaneous MIs offset by more peri-procedural MIs, and significantly better angina/QoL relief in symptomatic patients!). Thus, under BOTH the 2024 ESC CCS and 2023 AHA/ACC CCD Guidelines, once high-risk survival-benefit anatomy (left main ≥50%, 3-vessel CAD with LVEF ≤35% [STICHES], or severe refractory angina) is excluded, initial intensive GDMT is entirely safe, with revascularisation added through shared decision-making to relieve refractory/limiting angina!',
    incorrectOptionExplanations: {
      '0': 'ISCHEMIA and ISCHEMIA-EXTEND refuted the historical belief that ≥10% ischaemia in non-left-main preserved-LVEF CCS requires routine PCI to save lives.',
      '2': 'Excluding ≥50% LEFT MAIN stenosis (by blinded CCTA) was a mandatory prerequisite in ISCHEMIA because left main disease STILL carries a Class I survival indication for revascularisation!',
      '3': 'CABG carries a Class I survival benefit in left main disease, 3-vessel disease with diabetes/complex anatomy, or multivessel CAD with LVEF ≤35% (STICHES) — NOT mild 2-vessel LCx/RCA disease with LVEF 60% and no proximal LAD/LM involvement.',
      '4': 'Aggressive LDL-C lowering (<1.4 mmol/L) is Class I mandatory immediately for documented obstructive coronary atherosclerosis.',
    },
    pathophysiology:
      'High-intensity lipid lowering, blood pressure control, and antiplatelet therapy stabilize fibrous caps across the ENTIRE coronary tree, preventing plaque rupture more effectively than focal stenting of stable flow-limiting stenoses.',
    clinicalReasoning:
      'CCS Class I angina + 12% ischaemia + NO left main + LVEF 60% (no proximal LAD/3VD) -> Exact ISCHEMIA profile -> Optimize GDMT first (equal all-cause survival); revascularise for persistent limiting angina/QoL!',
    clinicalManagementImplications:
      'Always check the 3 classic anatomical/clinical EXCLUSIONS from ISCHEMIA where revascularisation DOES remain Class I for survival/prognosis: (1) Left Main ≥50%, (2) Multivessel CAD with LVEF ≤35% (STICHES CABG), and (3) Severe refractory angina / recent ACS!',
    examinationPearl:
      'ISCHEMIA / ISCHEMIA-EXTEND Exam Takeaways: Must FIRST exclude Left Main ≥50% (via CCTA) & LVEF <35%! In non-LM preserved-LVEF CCS -> Initial GDMT = Equal all-cause mortality to routine PCI/CABG! Revascularisation wins on ANGINA/QoL relief (ORBITA-2 / ISCHEMIA) & fewer spontaneous MIs!',
    commonExaminationTrap:
      'Forgetting that ISCHEMIA explicitly excluded Left Main ≥50% and LVEF <35%, or claiming routine PCI saves lives in mild 2-vessel stable CCS with LVEF 60%.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ct', 'angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0705',
    batchId: 'phase-7a-batch-15',
    title: 'Second-line anti-anginal pharmacotherapy selection: ranolazine vs ivabradine vs nicorandil in bradycardic/hypotensive CCS',
    category: 'Chronic coronary syndromes',
    subcategory: 'Individualised anti-anginal pharmacology (diamond approach)',
    learningObjective: 'Tailor anti-anginal therapy to patient haemodynamics and comorbidities (2024 ESC CCS): use ranolazine (late INa inhibitor — neutral on HR and BP, lowers HbA1c, watch QTc!) in bradycardic/hypotensive or AF patients, avoid ivabradine in AF or HR <70 bpm (works ONLY in sinus rhythm via If channels!), and avoid combining beta-blockers with verapamil/diltiazem.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '70-year-old woman with refractory stable angina, permanent atrial fibrillation, BP 102/62 mmHg, and HR 56 bpm.',
    medicalHistory: 'Diffuse non-revascularisable 3-vessel CAD, permanent AF, type 2 diabetes; already on bisoprolol 5 mg (BP 102/62 mmHg, HR 56 bpm), QTc 425 ms.',
    clinicalExamination: 'BP 102/62 mmHg, HR 56 bpm (irregular AF), no oedema, clear lungs.',
    clinicalVignette:
      'A 70-year-old woman with diffuse non-revascularisable coronary artery disease, type 2 diabetes, and permanent atrial fibrillation continues to experience daily exertional angina (CCS Class III). Her resting blood pressure is 102/62 mmHg, ventricular rate is 56 bpm on bisoprolol 5 mg, and baseline QTc is 425 ms. Which add-on anti-anginal agent is MOST appropriate given her low blood pressure, bradycardia, and permanent atrial fibrillation?',
    investigations: [
      { label: 'Haemodynamics & ECG', value: 'BP 102/62 mmHg (low), HR 56 bpm (bradycardic), permanent AF, QTc 425 ms', abnormal: true },
    ],
    options: [
      'Ivabradine 7.5 mg twice daily',
      'Amlodipine 10 mg daily plus isosorbide mononitrate 120 mg daily',
      'Verapamil 240 mg daily added to bisoprolol 5 mg daily',
      'Ranolazine (or trimetazidine) — haemodynamically neutral anti-anginal therapy (inhibiting the late inward sodium current INa without lowering blood pressure or heart rate, safe in permanent AF, with bonus HbA1c reduction in diabetes; monitor QTc)',
      'Sildenafil 50 mg daily plus sublingual nitroglycerin',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Using the 2024 ESC CCS "diamond" individualised anti-anginal approach:\n- Low BP (102/62) excludes dihydropyridine CCBs (amlodipine) and high-dose long-acting nitrates/nicorandil (which cause symptomatic hypotension).\n- Low HR (56 bpm) AND permanent AF DOUBLE-EXCLUDE ivabradine (which blocks sinoatrial If funny channels -> completely INEFFECTIVE in AF, increases AF incidence, and worsens bradycardia! Remember SIGNIFY!).\n- Combining non-DHP CCB (verapamil/diltiazem) with bisoprolol at HR 56 bpm risks complete AV block/asystole (Class III!).\n- RANOLAZINE (late INa inhibitor reducing intracellular Ca²⁺ overload and diastolic wall tension) — or trimetazidine (metabolic shift to glucose oxidation) — has ZERO effect on heart rate or blood pressure, works fully in atrial fibrillation, and modestly improves HbA1c in T2DM! (Check QTc — safe at 425 ms; avoid if congenital LQTS or strong CYP3A4 inhibitors!)',
    incorrectOptionExplanations: {
      '0': 'Ivabradine works exclusively on sinoatrial node If channels — it has ZERO efficacy in permanent atrial fibrillation, increases AF risk, and worsens bradycardia (HR 56 bpm)!',
      '1': 'High-dose amlodipine + high-dose nitrates will precipitate severe symptomatic hypotension at baseline BP 102/62 mmHg.',
      '2': 'Adding verapamil to a beta-blocker at HR 56 bpm is dangerous (high-grade AV block / severe bradycardia).',
      '4': 'Combining a PDE5 inhibitor (sildenafil) with nitrates causes lethal refractory hypotension (Class III strictly contraindicated!).',
    },
    pathophysiology:
      'Ischaemia activates the persistent late inward sodium current (late INa), driving Na⁺/Ca²⁺-exchanger-mediated calcium overload that impairs diastolic relaxation and compresses subendocardial microvessels; ranolazine selectively inhibits late INa without altering HR or SVR.',
    clinicalReasoning:
      'Refractory angina + Low BP (102/62) + Low HR (56) + Permanent AF + T2DM + Normal QTc (425 ms) -> Ranolazine (haemodynamically neutral, safe in AF, improves HbA1c)!',
    clinicalManagementImplications:
      'Remember the key ranolazine contraindications: severe renal impairment (eGFR <30), moderate-to-severe hepatic cirrhosis, congenital LQTS / QT-prolonging drugs, and strong CYP3A4 inhibitors.',
    examinationPearl:
      'Anti-Anginal "Diamond" Matching (2024 ESC CCS): Low BP + Low HR + AF -> RANOLAZINE (or Trimetazidine — zero HR/BP drop)! High HR (>70) in SINUS rhythm + HFrEF -> IVABRADINE (NEVER in AF!)! Never combine Verapamil/Diltiazem + Beta-blocker (AV block) or Nitrates + PDE5i (shock)!',
    commonExaminationTrap:
      'Prescribing ivabradine to a patient in permanent atrial fibrillation or with a heart rate of 56 bpm.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0706',
    batchId: 'phase-7a-batch-15',
    title: 'HFimpEF (Heart Failure with Improved Ejection Fraction): mandatory lifelong continuation of GDMT (TRED-HF)',
    category: 'Heart failure',
    subcategory: 'Heart failure with improved ejection fraction (HFimpEF)',
    learningObjective: 'Apply the TRED-HF trial and 2022 AHA/ACC/HFSA & 2021/2023 ESC HF guidelines: patients with HFrEF whose LVEF recovers to >40–50% (HFimpEF) represent myocardial REMISSION rather than permanent cure; withdrawing GDMT causes ~40–44% relapse within 6 months, so ALL quadruple GDMT MUST BE CONTINUED INDEFINITELY (Class I).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '48-year-old man with prior idiopathic dilated cardiomyopathy (baseline LVEF 24%) whose LVEF normalized to 56% after 18 months of quadruple GDMT.',
    medicalHistory: 'Presented 18 months ago with NYHA III HFrEF (LVEF 24%, LVEDD 64 mm, normal coronaries); now completely asymptomatic (NYHA I) with LVEF 56%, normal LVEDD 49 mm, NT-proBNP 48 ng/L.',
    clinicalExamination: 'BP 118/72 mmHg, HR 62 bpm, completely asymptomatic, normal examination.',
    clinicalVignette:
      'A 48-year-old man diagnosed 18 months ago with non-ischaemic dilated cardiomyopathy (baseline LVEF 24%, LVEDD 64 mm) has achieved complete clinical and structural recovery on sacubitril/valsartan, carvedilol, spironolactone, and dapagliflozin: he is asymptomatic (NYHA I), his repeat LVEF is 56%, LVEDD normalized to 49 mm, and NT-proBNP is 48 ng/L. He feels cured and asks to stop his heart failure medications. Based on the TRED-HF trial and ACC/AHA & ESC Heart Failure Guidelines, what should you advise?',
    investigations: [
      { label: 'Recovery Echo & Labs', value: 'LVEF improved 24% -> 56% (HFimpEF), LVEDD 64 -> 49 mm, NT-proBNP 48 ng/L', abnormal: false },
    ],
    options: [
      'Stop all four heart failure medications now because LVEF >55% and normal NT-proBNP prove permanent cure',
      'Stop sacubitril/valsartan and carvedilol while continuing low-dose furosemide alone',
      'Wean off all GDMT over 4 weeks and only restart if symptoms recur in 1 year',
      'Switch quadruple GDMT to aspirin and atorvastatin alone',
      'CONTINUE guideline-directed medical therapy indefinitely (Class I, Level B) because HFimpEF reflects pharmacologically sustained REMISSION rather than cure — in the TRED-HF randomized trial, phased withdrawal of GDMT caused cardiomyopathy relapse in 44% of asymptomatic recovered patients within just 6 months!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Heart Failure with Improved Ejection Fraction (HFimpEF: baseline LVEF ≤40%, ≥10% absolute improvement, and repeat LVEF >40%) represents myocardial REMISSION maintained by ongoing neurohormonal blockade, NOT permanent molecular cure! In the landmark TRED-HF randomized trial (Lancet 2019), asymptomatic recovered DCM patients (LVEF ≥50%, normal LV volumes, normal NT-proBNP) who underwent carefully supervised stepwise withdrawal of GDMT suffered a 44% relapse rate within just 6 months (vs 0% in those continuing therapy)! Consequently, BOTH the 2022 AHA/ACC/HFSA HF Guidelines (Class I, Level B-R) and ESC HF Guidelines explicitly mandate CONTINUING GDMT INDEFINITELY even in completely asymptomatic HFimpEF patients (only loop diuretics may be cautiously tapered/stopped if persistently euvolaemic).',
    incorrectOptionExplanations: {
      '0': 'Normal LVEF and NT-proBNP do not confirm permanent cure; stopping GDMT precipitates rapid ventricular redilation and relapse in >40% within 6 months (TRED-HF).',
      '1': 'Loop diuretics do not prevent remodelling and are the ONE drug class that can be reduced/stopped when euvolaemic, whereas neurohormonal GDMT must be continued!',
      '2': 'Phased weaning in TRED-HF caused 44% relapse within 6 months — some patients fail to recover fully a second time.',
      '3': 'Aspirin and statins do not treat or prevent relapse of non-ischaemic dilated cardiomyopathy.',
    },
    pathophysiology:
      'Even after macroscopic LVEF normalizes, persistent subclinical transcriptomic, epigenetic, and extracellular matrix alterations remain poised for rapid neurohormonally driven redilation once beta/RAAS/MRA/SGLT2 blockade is removed.',
    clinicalReasoning:
      'Prior DCM LVEF 24% -> Recovered to LVEF 56% (HFimpEF) -> TRED-HF rule (44% relapse in 6 mo if stopped!) -> CONTINUE GDMT indefinitely (Class I, Level B)! Only loop diuretic can be stopped if euvolaemic!',
    clinicalManagementImplications:
      'Note that loop diuretics are NOT disease-modifying GDMT and CAN be safely reduced or discontinued in euvolaemic HFimpEF patients while maintaining ARNI/ACEi, beta-blocker, MRA, and SGLT2i.',
    examinationPearl:
      'HFimpEF = Remission, NOT Cure! TRED-HF Trial: Stopping GDMT in completely recovered DCM (LVEF ≥50%, normal NT-proBNP) -> 44% RELAPSE in 6 months! Guideline Mandate (Class I): CONTINUE GDMT indefinitely (only taper/stop loop diuretics)!',
    commonExaminationTrap:
      'Discontinuing beta-blocker, ARNI, MRA, or SGLT2i after LVEF normalizes to 56% in non-ischaemic cardiomyopathy.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0707',
    batchId: 'phase-7a-batch-15',
    title: 'FINEARTS-HF and STEP-HFpEF: finerenone and GLP-1/GIP-GLP-1 agonists expanding HFmrEF/HFpEF pharmacotherapy',
    category: 'Heart failure',
    subcategory: 'HFpEF modern phenotype-guided pharmacotherapy',
    learningObjective: 'Integrate modern evidence-based HFpEF/HFmrEF pharmacotherapy: SGLT2 inhibitors (empagliflozin/dapagliflozin — Class I, Level A across all LVEF >40%), non-steroidal MRA finerenone (FINEARTS-HF — reduced CV death and total worsening HF events across LVEF ≥40%), and semaglutide/tirzepatide in obese HFpEF (STEP-HFpEF / SUMMIT).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '70-year-old woman with symptomatic HFpEF (LVEF 58%), BMI 34 kg/m², eGFR 54 mL/min/1.73m², and K+ 4.2 mmol/L already on empagliflozin.',
    medicalHistory: 'Hypertension, obesity (BMI 34 kg/m²), prior HF hospitalisation 3 months ago, LVEF 58%, NT-proBNP 1,150 ng/L; taking empagliflozin 10 mg, losartan, and torsemide.',
    clinicalExamination: 'BP 132/76 mmHg, HR 72 bpm, BMI 34 kg/m², mild exertional dyspnoea (NYHA II–III).',
    clinicalVignette:
      'A 70-year-old woman with symptomatic HFpEF (LVEF 58%, NYHA II–III, NT-proBNP 1,150 ng/L, recent HF hospitalisation) and obesity (BMI 34 kg/m², non-diabetic) is already taking empagliflozin 10 mg, losartan, and torsemide. Her eGFR is 54 mL/min/1.73m² and serum K+ is 4.2 mmol/L. Reviewing contemporary landmark HFpEF outcome trials (EMPEROR-Preserved, DELIVER, FINEARTS-HF, STEP-HFpEF, SUMMIT), which statement regarding additional disease-modifying therapy is MOST accurate?',
    investigations: [
      { label: 'HFpEF Phenotype', value: 'LVEF 58%, BMI 34 kg/m² (obese HFpEF), NT-proBNP 1,150 ng/L, eGFR 54, K+ 4.2 mmol/L, on empagliflozin', abnormal: true },
    ],
    options: [
      'Non-steroidal MRA finerenone (FINEARTS-HF: 16% reduction in CV death + total worsening HF events across LVEF ≥40%, irrespective of baseline SGLT2i use) AND incretin therapy (semaglutide in STEP-HFpEF / tirzepatide in SUMMIT for obese HFpEF) provide additive evidence-based reductions in worsening HF events and major symptom/KCCQ improvements on top of Class I SGLT2i therapy',
      'High-dose digoxin plus isosorbide mononitrate is the Class I foundation of obese HFpEF therapy',
      'SGLT2 inhibitors have no proven benefit when LVEF exceeds 50%',
      'Phosphodiesterase-5 inhibition (sildenafil) is Class I indicated in HFpEF to improve exercise capacity',
      'Routine high-dose beta-blockers improve survival and exercise capacity in all HFpEF patients regardless of heart rate or chronotropic competence',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'HFpEF/HFmrEF pharmacotherapy has been revolutionized by three pillars:\n1. SGLT2 INHIBITORS (empagliflozin in EMPEROR-Preserved, dapagliflozin in DELIVER): Universal CLASS I, LEVEL A foundation in 2023 ESC HF Update across ALL HFmrEF/HFpEF (LVEF >40%).\n2. NON-STEROIDAL MRA FINERENONE (FINEARTS-HF, NEJM 2024 — 6,001 patients with LVEF ≥40%): Significantly reduced the primary composite of CV death and total worsening HF events by 16% (RR 0.84), consistently ON TOP OF SGLT2i (and with lower hyperkalaemia when combined with SGLT2i!).\n3. INCRETIN THERAPY FOR OBESE HFpEF (BMI ≥30 kg/m²): Semaglutide (STEP-HFpEF / STEP-HFpEF DM) produced large improvements in KCCQ symptoms, 6-minute walk distance, weight, and CRP, and tirzepatide (SUMMIT, NEJM 2024) significantly reduced CV death or worsening HF events by 38% (HR 0.62) in obese HFpEF!',
    incorrectOptionExplanations: {
      '1': 'Isosorbide mononitrate actually WORSENED daily physical activity in HFpEF (NEAT-HFpEF trial) and digoxin has no mortality benefit in HFpEF.',
      '2': 'EMPEROR-Preserved and DELIVER proved consistent ~20% reductions in CV death/HFH across the ENTIRE LVEF spectrum including LVEF >50–60% (Class I, Level A in 2023 ESC HF Update!).',
      '3': 'Sildenafil completely failed to improve peak VO2 or clinical status in HFpEF (RELAX trial).',
      '4': 'Unindicated beta-blockers in HFpEF frequently worsen chronotropic incompetence and exercise capacity (PRESERVE-HR showed withdrawing unnecessary beta-blockers improved peak VO2 in chronotropically incompetent HFpEF!).',
    },
    pathophysiology:
      'Obese/cardiometabolic HFpEF is driven by visceral/epicardial adipose inflammation, sodium-volume retention, microvascular endothelial dysfunction, and mineralocorticoid-receptor-mediated fibrosis—targeted synergistically by SGLT2i, finerenone, and incretins.',
    clinicalReasoning:
      'Symptomatic obese HFpEF (LVEF 58%, BMI 34, K+ 4.2, eGFR 54) already on Class I empagliflozin -> Additive benefits from Finerenone (FINEARTS-HF, RR 0.84) AND Semaglutide/Tirzepatide (STEP-HFpEF / SUMMIT)! Avoid nitrates (NEAT-HFpEF), sildenafil (RELAX), and unindicated beta-blockers!',
    clinicalManagementImplications:
      'Notice the classic HFpEF "failed trials" still tested on cardiology boards: NEAT-HFpEF (nitrates failed), RELAX (sildenafil failed), and TOPCAT-Americas vs overall (spironolactone regional heterogeneity, now superseded by global positive FINEARTS-HF with finerenone!).',
    examinationPearl:
      'Modern HFpEF Trial Map: WINNERS = SGLT2i (EMPEROR-Preserved/DELIVER = Class I!), Finerenone (FINEARTS-HF, RR 0.84!), Semaglutide/Tirzepatide in obese HFpEF (STEP-HFpEF/SUMMIT)! LOSERS = Nitrates (NEAT-HFpEF), Sildenafil (RELAX)!',
    commonExaminationTrap:
      'Prescribing isosorbide mononitrate or sildenafil for HFpEF, or assuming SGLT2i stops working above LVEF 50%.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-2023-hfpef-ecdp', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0708',
    batchId: 'phase-7a-batch-15',
    title: 'Cardiac sarcoidosis: clinical presentation (young adult AV block/VT), FDG-PET/CMR diagnosis, and early ICD/immunosuppression',
    category: 'Cardiomyopathies',
    subcategory: 'Inflammatory and granulomatous cardiomyopathies',
    learningObjective: 'Suspect cardiac sarcoidosis in adults <60 years presenting with unexplained Mobitz II / complete AV block or monomorphic VT, diagnose using complementary CMR (basal septal/epicardial non-ischaemic LGE) and fasting 18F-FDG PET (active granulomatous inflammation), treat active inflammation with corticosteroids (± methotrexate), and implant an ICD (not a pacemaker alone!) whenever permanent pacing is indicated (Class I).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '46-year-old woman presenting with unexplained complete AV block, basal septal thinning on echo, and biopsy-proven hilar lymph node sarcoidosis.',
    medicalHistory: 'Previously healthy 46-year-old woman; presented with syncope and complete heart block; coronary angiogram normal; LVEF 48%; EBUS biopsy of hilar lymph node confirms non-caseating granulomas; cardiac 18F-FDG PET shows intense focal basal-septal FDG uptake.',
    clinicalExamination: 'BP 118/72 mmHg, HR 38 bpm (escape rhythm, temporary transvenous wire in place), clear lungs.',
    clinicalVignette:
      'A 46-year-old woman presents with syncope due to unexplained complete AV block (normal coronary arteries, LVEF 48%, basal interventricular septal thinning on echo). Chest CT reveals bilateral hilar lymphadenopathy, EBUS biopsy confirms non-caseating granulomas (sarcoidosis), and high-fat-suppressed cardiac 18F-FDG PET demonstrates intense focal inflammatory uptake in the basal septum matching patchy basal septal LGE on CMR. What is the correct device AND medical management?',
    investigations: [
      { label: 'Biopsy & Multimodality Imaging', value: 'Hilar non-caseating granulomas; CMR basal septal LGE (LVEF 48%); intense focal basal-septal 18F-FDG PET uptake', abnormal: true },
      { label: 'ECG', value: 'Complete AV block (syncope)', abnormal: true },
    ],
    options: [
      'Implant a standard dual-chamber pacemaker (without defibrillator) because LVEF is 48% (>35%) and wait to see if steroids resolve the inflammation',
      'Implant a transvenous ICD (or CRT-D given high pacing need + LVEF 48% — Class I/IIa: ANY cardiac sarcoidosis patient with a permanent pacing indication MUST receive an ICD rather than a pacemaker alone, regardless of LVEF!) AND initiate immunosuppression (prednisone ± steroid-sparing methotrexate) guided by serial 18F-FDG PET',
      'Withhold all device implantation because corticosteroids permanently cure complete AV block in 100% of cardiac sarcoidosis patients',
      'Perform immediate endomyocardial biopsy as mandatory before starting therapy even though hilar node biopsy + CMR/PET already establish probable/definite cardiac sarcoidosis',
      'Start flecainide monotherapy without immunosuppression or device therapy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Unexplained high-grade AV block in an adult aged <60 years is a classic red flag for CARDIAC SARCOIDOSIS (alongside LMNA cardiomyopathy and giant cell myocarditis!). Because myocardial granulomas are patchy, random RV endomyocardial biopsy has low sensitivity (~20–30%), so diagnosis is typically established clinically via extracardiac tissue biopsy (e.g., hilar lymph node) PLUS characteristic CMR LGE (basal septal thinning/subepicardial/RV septal LGE) and focal-on-diffuse 18F-FDG PET uptake! Crucially, under BOTH 2022 ESC VA/SCD & 2017 AHA/ACC/HRS Guidelines: (1) Whenever a cardiac sarcoidosis patient has an indication for permanent pacing (e.g., complete AV block), an ICD (Class I in AHA/ACC/HRS; Class IIa in ESC — specifically transvenous ICD or CRT-D if LVEF <50% and high pacing burden!) MUST be implanted rather than a pacemaker alone EVEN IF LVEF IS >35% (48%) because granulomatous septal scar carries high risk of sudden ventricular fibrillation! (2) Corticosteroids (prednisone 30–40 mg/day, often paired with methotrexate) suppress active FDG-avid inflammation and may recover AV conduction in ~40–50% — though never reliably enough to omit ICD protection!',
    incorrectOptionExplanations: {
      '0': 'Implanting a pacemaker alone in cardiac sarcoidosis with complete AV block and septal LGE leaves the patient unprotected from fatal VT/VF (ICD is Class I/IIa whenever pacing is indicated, even at LVEF 48%!).',
      '2': 'Steroids recover AV conduction in only ~40–50% of cases and do NOT abolish sudden arrhythmic death risk from septal LGE scar.',
      '3': 'Random RV EMB has only ~20–30% sensitivity due to patchy granulomas and is unnecessary when extracardiac biopsy + CMR LGE + FDG-PET already establish cardiac sarcoidosis.',
      '4': 'Flecainide is Class III contraindicated in structural septal scar/LGE and fails to treat granulomatous inflammation or complete AV block.',
    },
    pathophysiology:
      'Non-caseating epithelioid granulomas preferentially infiltrate the basal interventricular septum and AV node/His bundle, causing high-grade conduction block and scar-mediated re-entrant VT/VF.',
    clinicalReasoning:
      'Age 46 + unexplained CHB + basal septal thinning + hilar granulomas + CMR LGE + focal FDG-PET = Cardiac Sarcoidosis -> Implant ICD/CRT-D (NEVER pacemaker alone whenever pacing is needed!) + Prednisone (± methotrexate) monitored by FDG-PET!',
    clinicalManagementImplications:
      'Note that CMR detects SCAR (LGE) whereas fasting high-fat/low-carb 18F-FDG PET detects ACTIVE INFLAMMATION (guiding whether to initiate or escalate immunosuppression!).',
    examinationPearl:
      'Cardiac Sarcoidosis 4 Board Rules: (1) Suspect in ANY adult <60 y with unexplained Mobitz II/CHB or VT! (2) Basal septal thinning + LGE (CMR = scar) + Focal 18F-FDG PET (= active inflammation)! (3) Random EMB sensitivity only ~25% -> biopsy hilar node instead! (4) Pacing indication in cardiac sarcoidosis = ALWAYS implant an ICD (or CRT-D), NEVER a pacemaker alone (even if LVEF >35%)!',
    commonExaminationTrap:
      'Implanting a regular pacemaker without ICD backup in a cardiac sarcoidosis patient with complete heart block because LVEF is 48%.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0709',
    batchId: 'phase-7a-batch-15',
    title: 'Anderson-Fabry disease cardiomyopathy: X-linked red flags, low native T1 on CMR, and enzyme replacement/chaperone therapy',
    category: 'Cardiomyopathies',
    subcategory: 'Metabolic storage cardiomyopathies (Fabry disease)',
    learningObjective: 'Recognize Anderson-Fabry disease (X-linked GLA deficiency: unexplained concentric LVH, short PR interval without delta wave, basal inferolateral LGE + LOW native T1 on CMR, angiokeratomas, acroparesthesias, hypohidrosis, cornea verticillata, proteinuria), confirm via alpha-galactosidase A activity in men vs GLA gene sequencing in women (crucial!), and treat with ERT (agalsidase) or migalastat (amenable variants).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '44-year-old woman with unexplained concentric LVH (16 mm), basal inferolateral LGE, LOW native T1 on CMR, and proteinuria.',
    medicalHistory: 'Burning palm/sole pain in childhood, mild proteinuria, corneal whorls on slit-lamp exam; ECG shows LVH with short PR interval (112 ms) without delta wave; 1.5T CMR shows LOW native T1 (865 ms; normal 950–1,030 ms) and patchy mid-wall basal inferolateral LGE.',
    clinicalExamination: 'BP 126/76 mmHg, HR 64 bpm, subtle periumbilical angiokeratomas.',
    clinicalVignette:
      'A 44-year-old woman presents with unexplained concentric LV hypertrophy (wall thickness 16 mm), mild proteinuria, childhood burning pain in her hands and feet, and corneal whorls on slit-lamp examination. Her ECG shows LVH with a short PR interval (112 ms) without a delta wave. Cardiac MRI (1.5T) reveals a markedly LOW septal native T1 (865 ms; normal 950–1,030 ms) and mid-wall LGE localized to the basal inferolateral wall. Which confirmatory diagnostic test is MANDATORY specifically because she is FEMALE?',
    investigations: [
      { label: '1.5T Cardiac MRI', value: 'Concentric LVH (16 mm), LOW native T1 (865 ms), mid-wall basal inferolateral LGE', abnormal: true },
      { label: 'ECG & Systemic Clues', value: 'Short PR (112 ms, no delta wave), acroparesthesias, cornea verticillata, proteinuria', abnormal: true },
    ],
    options: [
      'Measure leukocyte alpha-galactosidase A enzyme activity ONLY and rule out Fabry disease if enzyme activity is normal',
      'Perform GLA gene sequencing (Class I mandatory in FEMALE patients!) because Fabry disease is X-linked and random X-chromosome inactivation yields normal or borderline alpha-galactosidase A enzyme activity in up to 30–50% of affected heterozygous women — followed by enzyme replacement therapy (agalsidase alfa/beta) or oral chaperone therapy (migalastat for amenable variants)',
      'Order 99mTc-PYP bone scintigraphy to confirm Fabry disease',
      'Perform serum ferritin and cardiac T2* mapping because low T1 is exclusively caused by haemochromatosis',
      'Initiate mavacamten immediately as definitive disease-modifying therapy for Fabry disease',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Every clinical and imaging hallmark points squarely to ANDERSON-FABRY DISEASE (X-linked lysosomal alpha-galactosidase A [GLA] deficiency causing globotriaosylceramide [Gb3] storage): concentric LVH, short PR interval without delta wave, acroparesthesias, angiokeratomas, cornea verticillata, proteinuria, basal inferolateral mid-wall LGE, and the pathognomonic LOW NATIVE T1 on CMR (intracellular sphingolipid lowers myocardial T1, distinguishing Fabry sharply from amyloidosis [HIGH T1] and HCM [normal/high T1]!).\nThe classic postgraduate exam trap is SEX-SPECIFIC DIAGNOSTIC TESTING:\n- In MEN (hemizygous): Leukocyte/plasma alpha-galactosidase A enzyme activity is diagnostic (<1–5% normal), followed by GLA genotyping.\n- In WOMEN (heterozygous): Random X-chromosome inactivation (Lyonisation) produces NORMAL enzyme activity in 30–50% of clinically affected females — therefore GLA GENE SEQUENCING (plus plasma lyso-Gb3) IS MANDATORY TO DIAGNOSE OR EXCLUDE FABRY DISEASE IN WOMEN (2023 ESC Cardiomyopathy Guidelines)!',
    incorrectOptionExplanations: {
      '0': 'Normal alpha-galactosidase A enzyme activity does NOT rule out Fabry disease in women due to random X-inactivation (Lyonisation) — GLA gene sequencing is mandatory in females!',
      '2': '99mTc-PYP bone scintigraphy diagnoses ATTR cardiac amyloidosis (which has markedly HIGH native T1 and ECV >40%), not Fabry disease.',
      '3': 'Both iron overload AND Fabry disease lower native T1, but iron overload also markedly lowers T2* (<20 ms), whereas Fabry preserves normal T2* and features basal inferolateral LGE + systemic Fabry red flags.',
      '4': 'Mavacamten treats sarcomeric obstructive HCM, NOT lysosomal storage Fabry disease (which requires ERT [agalsidase alfa/beta, pegunigalsidase] or oral chaperone migalastat for amenable GLA mutations).',
    },
    pathophysiology:
      'Lysosomal GLA deficiency causes intracellular Gb3 sphingolipid accumulation inside cardiomyocytes (lowering native T1), renal podocytes, dorsal root ganglia, and vascular endothelium, driving secondary inflammation and basal inferolateral fibrosis.',
    clinicalReasoning:
      'Concentric LVH + short PR + acroparesthesias + cornea verticillata + LOW native T1 + basal inferolateral LGE = Anderson-Fabry Disease -> FEMALE patient -> GLA GENE SEQUENCING mandatory (enzyme assay misses ~30–50% of women!) -> ERT or migalastat!',
    clinicalManagementImplications:
      'Note one subtle CMR pitfall: in the basal inferolateral wall where dense replacement fibrosis (LGE) develops in Fabry disease, local T1 "pseudo-normalises" upward — so always measure native T1 in the non-fibrotic interventricular septum!',
    examinationPearl:
      'Anderson-Fabry Disease Board Essentials: X-linked GLA -> Concentric LVH + Short PR (no delta) + Basal Inferolateral LGE + LOW Native T1 (normal T2*!) + Acroparesthesias + Angiokeratomas + Cornea Verticillata! Men = Enzyme activity + GLA! WOMEN = MUST DO GLA GENE SEQUENCING (enzyme can be normal due to X-inactivation)! Treat = ERT or Migalastat!',
    commonExaminationTrap:
      'Ruling out Anderson-Fabry disease in a woman based on a normal alpha-galactosidase A enzyme activity level.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0710',
    batchId: 'phase-7a-batch-15',
    title: 'Takotsubo (stress) cardiomyopathy: acute LVOT obstruction trap (avoid inotropes/diuretics) and diagnostic differentiation',
    category: 'Cardiomyopathies',
    subcategory: 'Takotsubo syndrome acute haemodynamic complications',
    learningObjective: 'Manage Takotsubo syndrome complicated by acute cardiogenic shock with dynamic LVOT obstruction (hyperdynamic basal segments + SAM): NEVER give catecholamine inotropes (dobutamine/epinephrine/dopamine worsen dynamic LVOT obstruction and apical ballooning!); use cautious IV fluids, pure alpha-agonist phenylephrine (if hypotensive) or ultra-short-acting beta-blocker esmolol, and mechanical circulatory support (Impella/VA-ECMO) if refractory.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '72-year-old woman presenting after sudden bereavement with apical ballooning Takotsubo shock and a 78 mmHg dynamic LVOT gradient.',
    medicalHistory: 'Sudden chest pain and dyspnoea 4 hours after death of her spouse; urgent coronary angiography shows completely normal coronary arteries; left ventriculogram shows classic apical akinesia with hyperdynamic basal segments.',
    clinicalExamination: 'BP 78/48 mmHg, HR 118 bpm, new harsh grade 4/6 crescendo-decrescendo systolic murmur at left sternal border, mild bibasal crackles.',
    clinicalVignette:
      'A 72-year-old woman presents 4 hours after the sudden death of her spouse with acute chest pain, anterior ST elevations, and hypotension (BP 78/48 mmHg, HR 118 bpm). Urgent coronary angiography shows normal coronary arteries, and bedside echocardiography confirms Takotsubo cardiomyopathy with apical ballooning (LVEF 30%), hyperdynamic basal segments, systolic anterior motion (SAM) of the anterior mitral leaflet, moderate-to-severe eccentric MR, and a dynamic LVOT peak gradient of 78 mmHg. Which immediate haemodynamic management is MOST appropriate?',
    investigations: [
      { label: 'Bedside Echo & Angio', value: 'Normal coronaries; apical ballooning (LVEF 30%) + hyperdynamic base + SAM + dynamic LVOT gradient 78 mmHg', abnormal: true },
      { label: 'Vitals', value: 'BP 78/48 mmHg, HR 118 bpm, harsh new systolic murmur', abnormal: true },
    ],
    options: [
      'Start high-dose intravenous dobutamine and intravenous furosemide immediately to boost apical contractility',
      'Start intravenous nitroglycerin and place an intra-aortic balloon pump (IABP) immediately',
      'AVOID catecholamine inotropes (dobutamine/dopamine/epinephrine), nitrates, and aggressive diuresis (all catastrophically worsen SAM and LVOT obstruction!); administer cautious IV fluid boluses to augment LV preload, phenylephrine (pure alpha-1 vasoconstrictor to raise afterload without beta-1 hypercontractility) ± cautious ultra-short-acting beta-blocker (esmolol) to relieve dynamic LVOT obstruction, escalating to VA-ECMO/Impella if shock remains refractory',
      'Administer intravenous tenecteplase for presumed microvascular thrombosis',
      'Perform emergency surgical septal myectomy immediately',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Approximately 15–20% of Takotsubo syndrome patients develop acute DYNAMIC LVOT OBSTRUCTION (due to vigorous catecholamine-driven hypercontractility of the spared basal myocardium pulling the anterior mitral leaflet into the LVOT [SAM]!) — making bedside echocardiography MANDATORY before starting ANY inotrope or IABP in Takotsubo shock! Giving dobutamine, epinephrine, dopamine, nitroglycerin, furosemide, or an IABP (which reduces systolic afterload!) catastrophically worsens SAM, skyrockets the LVOT gradient, and causes lethal refractory shock! Instead, treat dynamic LVOT obstruction in Takotsubo shock just like obstructive HCM shock: (1) Cautious IV fluid loading (increases LV cavity size/preload to push the mitral leaflet away from the septum), (2) PHENYLEPHRINE (pure alpha-1 agonist raising systemic afterload to stent open the LVOT without beta-1 inotropic drive!), (3) Cautious ultra-short-acting IV beta-blocker (esmolol) if BP tolerates to slow HR and blunt basal hypercontractility, and (4) Short-term mechanical support (VA-ECMO / Impella) if refractory!',
    incorrectOptionExplanations: {
      '0': 'Dobutamine intensifies basal hypercontractility/SAM and furosemide depletes preload — BOTH massively worsen dynamic LVOT obstruction (78 mmHg) and kill the patient!',
      '1': 'Both nitroglycerin (preload/afterload drop) and IABP (systolic afterload unloading) acutely WORSEN dynamic LVOT obstruction and SAM!',
      '3': 'Coronary arteries are angiographically normal; fibrinolysis is strictly contraindicated.',
      '4': 'Takotsubo myocardial dysfunction and dynamic LVOT obstruction resolve spontaneously over days to weeks; surgical myectomy is completely inappropriate.',
    },
    pathophysiology:
      'Catecholamine surge stuns beta-2-rich apical myocardium while stimulating beta-1-rich basal myocardium into intense hypercontractility; small hyperdynamic LV cavity + low afterload/preload induces SAM and acute outflow tract collapse.',
    clinicalReasoning:
      'Takotsubo shock + Bedside echo shows SAM & 78 mmHg LVOT gradient -> STOP/AVOID all inotropes (dobutamine!), nitrates, diuretics, and IABP -> Give cautious IV fluids + Phenylephrine (pure alpha-1) ± cautious Esmolol (or VA-ECMO/Impella if refractory)!',
    clinicalManagementImplications:
      'Also watch closely for acquired severe QT prolongation (>500 ms -> torsades de pointes) and apical LV thrombus (anticoagulate for 3 months if thrombus forms) during acute Takotsubo hospitalisation!',
    examinationPearl:
      'Takotsubo Shock Golden Rule: ALWAYS echo first to check for DYNAMIC LVOT OBSTRUCTION (15–20%!)! If LVOT obstruction present -> NEVER give Dobutamine, Epinephrine, Nitrates, Furosemide, or IABP! Give Fluids + PHENYLEPHRINE ± cautious Esmolol (or VA-ECMO/Impella)!',
    commonExaminationTrap:
      'Starting dobutamine or inserting an IABP in Takotsubo cardiogenic shock with dynamic LVOT obstruction and SAM.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0711',
    batchId: 'phase-7a-batch-15',
    title: 'Long QT Syndrome (LQTS) genotype triggers (LQT1 swimming, LQT2 auditory/postpartum, LQT3 sleep) and beta-blocker selection',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies (Long QT syndrome)',
    learningObjective: 'Distinguish the three classic congenital Long QT genotypes (LQT1 KCNQ1 = exercise/swimming + broad-based T wave; LQT2 KCNH2 = sudden auditory startle/postpartum + notched bifid T wave; LQT3 SCN5A = rest/sleep + long flat ST segment with late T wave) and recognize nadolol/propranolol (NON-selective beta-blockers) as superior to metoprolol, plus mexiletine in LQT3 (Class I).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '19-year-old woman with recurrent syncope triggered by her morning alarm clock and a QTc of 510 ms with notched bifid T waves.',
    medicalHistory: 'Two syncopal episodes immediately after her alarm clock rang; postpartum sister died suddenly at age 26; ECG shows QTc 510 ms with low-amplitude bifid/notched T waves in V3–V5; genetic testing confirms KCNH2 variant (LQT2).',
    clinicalExamination: 'BP 112/68 mmHg, HR 66 bpm, structurally normal heart on echo.',
    clinicalVignette:
      'A 19-year-old woman presents after two syncopal episodes triggered immediately by her loud morning alarm clock. Her older sister died suddenly 4 weeks postpartum at age 26. Her 12-lead ECG reveals sinus rhythm with a corrected QT interval (QTc) of 510 ms and low-amplitude notched (bifid) T waves across V3–V5. Genetic testing confirms a pathogenic KCNH2 (hERG) variant (LQT2). Under the 2022 ESC Ventricular Arrhythmia / SCD Guidelines, which first-line pharmacological therapy has the highest proven protective efficacy against lethal events in LQT2?',
    investigations: [
      { label: '12-Lead ECG & Genetics', value: 'QTc 510 ms, notched bifid T waves V3–V5; pathogenic KCNH2 variant (LQT2)', abnormal: true },
    ],
    options: [
      'Nadolol (or propranolol — NON-selective beta-blockers are Class I, Level B preferred over metoprolol/atenolol in LQTS, with nadolol showing the strongest protection specifically in LQT2!), alongside strict avoidance of all QT-prolonging drugs (CredibleMeds), aggressive K+/Mg2+ maintenance, removal of sudden auditory triggers, and close postpartum surveillance if she later becomes pregnant',
      'Metoprolol tartrate 25 mg daily because cardioselective beta-1 blockers have the lowest breakthrough event rate in LQT2',
      'Oral amiodarone 200 mg daily to suppress torsades de pointes',
      'Oral sotalol 80 mg twice daily',
      'Reassurance without beta-blockers unless QTc exceeds 600 ms',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Congenital Long QT Syndrome exhibits striking genotype-phenotype specificity:\n- LQT1 (KCNQ1, ↓IKs): Exercise/SWIMMING trigger, broad-based T wave.\n- LQT2 (KCNH2/hERG, ↓IKr — THIS PATIENT!): Sudden AUDITORY/emotional startle AND POSTPARTUM period (first 9 months!) trigger, low-amplitude NOTCHED/BIFID T waves.\n- LQT3 (SCN5A, gain-of-function ↑late INa): Rest/SLEEP trigger, long flat ST segment with late peaked T wave -> responds specifically to MEXILETINE (late INa blocker, Class I in 2022 ESC VA/SCD!)!\nCrucially, under the 2022 ESC VA/SCD Guidelines (Class I, Level B), NON-SELECTIVE BETA-BLOCKERS — specifically NADOLOL (or propranolol) — are strongly preferred over metoprolol/atenolol (metoprolol had significantly higher breakthrough cardiac arrest rates, especially in LQT2!). Remove loud alarms/telephones, maintain K+ >4.0 mmol/L, strictly avoid all CredibleMeds QT-prolonging drugs, and if syncope/torsades recurs ON nadolol, escalate to ICD + left cardiac sympathetic denervation (LCSD)!',
    incorrectOptionExplanations: {
      '1': 'Metoprolol is significantly INFERIOR to nadolol/propranolol in congenital LQTS (especially LQT2) with high breakthrough event rates and should be avoided.',
      '2': 'Amiodarone markedly prolongs the QT interval (IKr blockade) and is dangerous in congenital LQTS.',
      '3': 'Sotalol is a potent IKr blocker that dramatically prolongs QTc and provokes lethal torsades de pointes (strictly contraindicated in LQTS!).',
      '4': 'Symptomatic LQTS (syncope + QTc 510 ms) carries high sudden death risk and requires immediate Class I nadolol/propranolol therapy.',
    },
    pathophysiology:
      'Loss-of-function KCNH2 mutations impair the rapid delayed rectifier potassium current (IKr), lengthening phase 3 repolarisation and triggering early afterdepolarisations (EADs) upon abrupt adrenergic spikes (alarm clock) or hypokalaemia.',
    clinicalReasoning:
      'Alarm-clock syncope + postpartum family SCD + QTc 510 + notched bifid T waves + KCNH2 = LQT2 -> First-line NADOLOL (or propranolol; NEVER metoprolol, sotalol, or amiodarone!) + K+ repletion + avoid QT drugs + remove alarms!',
    clinicalManagementImplications:
      'Remember that in LQT3 (SCN5A gain-of-function), oral MEXILETINE is Class I recommended (2022 ESC VA/SCD) because it directly blocks the mutant persistent late sodium current and markedly shortens QTc!',
    examinationPearl:
      'LQTS Genotype Triad (2022 ESC VA/SCD): LQT1 (KCNQ1) = SWIMMING + Broad T! LQT2 (KCNH2) = ALARM CLOCK / POSTPARTUM + Notched T! LQT3 (SCN5A) = SLEEP + Long flat ST -> MEXILETINE (Class I)! Best beta-blocker across LQTS = NADOLOL (or propranolol; AVOID metoprolol — high breakthrough)!',
    commonExaminationTrap:
      'Prescribing metoprolol or sotalol instead of nadolol/propranolol in LQT2.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0712',
    batchId: 'phase-7a-batch-15',
    title: 'Brugada syndrome: spontaneous Type 1 ECG pattern, fever/drug avoidance, and ICD vs quinidine indications',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies (Brugada syndrome)',
    learningObjective: 'Diagnose Brugada syndrome strictly by a Type 1 coved ST-elevation ≥2 mm with negative T wave in ≥1 right precordial lead (V1–V2, standard or high 2nd/3rd intercostal space), distinguish spontaneous Type 1 + arrhythmic syncope (Class IIa ICD!) from asymptomatic drug-induced Type 1 (conservative management — fever control + avoid Brugadadrugs.org!), and use quinidine or epicardial RVOT ablation for recurrent VF.',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '37-year-old man presenting after an unexplained nocturnal gasping/syncopal episode with a spontaneous Type 1 Brugada ECG pattern.',
    medicalHistory: 'No structural heart disease (normal CMR/echo); wife witnessed sudden nocturnal agonal breathing and unresponsiveness for 45 seconds followed by spontaneous recovery; baseline ECG shows 3 mm coved ST elevation with inverted T wave in V1–V2.',
    clinicalExamination: 'BP 120/74 mmHg, HR 64 bpm, afebrile, normal physical examination.',
    clinicalVignette:
      'A 37-year-old man presents after his wife witnessed an abrupt episode of nocturnal agonal breathing and unresponsiveness lasting 45 seconds before spontaneous recovery. His resting afebrile 12-lead ECG demonstrates a spontaneous Type 1 Brugada pattern (3 mm coved ST-segment elevation followed by a deep negative T wave in V1 and V2). Echocardiography and cardiac MRI confirm a structurally normal heart. Under the 2022 ESC Ventricular Arrhythmia / SCD Guidelines, what is the most appropriate management?',
    investigations: [
      { label: '12-Lead ECG', value: 'Spontaneous Type 1 coved ST elevation (3 mm) + inverted T wave in V1–V2', abnormal: true },
      { label: 'Clinical Event', value: 'Nocturnal agonal breathing / arrhythmic syncope; normal CMR/echo', abnormal: true },
    ],
    options: [
      'Reassure and observe without an ICD because he has not had a documented cardiac arrest requiring external defibrillation',
      'Prescribe flecainide 100 mg twice daily to suppress nocturnal ventricular arrhythmias',
      'Start high-dose propranolol monotherapy as definitive sudden death prevention',
      'Perform immediate ajmaline provocation testing despite an already visible spontaneous Type 1 pattern',
      'Implant a primary-prevention ICD (Class IIa — spontaneous Type 1 Brugada pattern PLUS suspected arrhythmic syncope / nocturnal agonal respiration carries high SCD risk!), alongside strict Class I lifestyle measures (aggressive antipyretic treatment of ANY fever, avoidance of sodium channel blockers/Brugadadrugs.org list, and avoidance of excessive alcohol)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In Brugada syndrome, nocturnal agonal respiration (self-terminating polymorphic VT/VF during high vagal tone in sleep!) represents classic ARRHYTHMIC SYNCOPE! Combined with a SPONTANEOUS Type 1 coved Brugada ECG (≥2 mm in V1–V2), this carries a substantial annual risk of sudden cardiac death (~1.5–3%/year) and is a clear CLASS IIa indication for ICD implantation under the 2022 ESC VA/SCD Guidelines (whereas resuscitated cardiac arrest or documented spontaneous sustained VT is Class I!). Equally crucial are universal Class I preventive measures for ALL Brugada patients: (1) Treat ANY FEVER immediately and aggressively with antipyretics (fever impairs SCN5A sodium channel kinetics and triggers VF storm!), (2) Strictly avoid sodium channel blockers and Brugadadrugs.org triggers (flecainide, ajmaline, procainamide, tricyclic antidepressants, propofol infusions, cocaine, binge alcohol!). Remember: ajmaline/flecainide testing is NEVER performed if a spontaneous Type 1 ECG is already present (unnecessary and risks VF!).',
    incorrectOptionExplanations: {
      '0': 'Spontaneous Type 1 ECG PLUS arrhythmic syncope/nocturnal agonal breathing is a high-risk Class IIa ICD indication — conservative observation alone applies only to truly ASYMPTOMATIC Brugada patients.',
      '1': 'Flecainide is a Class IC sodium channel blocker that provokes Type 1 ST elevation and triggers LETHAL VF in Brugada syndrome (strictly Class III contraindicated!).',
      '2': 'Beta-blockers do NOT prevent sudden cardiac death in Brugada syndrome (unlike LQTS/CPVT); quinidine (blocking Ito) and epicardial RVOT ablation are the targeted antiarrhythmic therapies for recurrent Brugada VF!',
      '3': 'Sodium channel blocker challenge (ajmaline/flecainide) is strictly contraindicated when a spontaneous Type 1 pattern is already present (adds zero diagnostic value and risks incessant VF!).',
    },
    pathophysiology:
      'Loss-of-function SCN5A sodium channel currents (and unopposed epicardial RVOT Ito potassium currents) create transmural/epicardial repolarisation dispersion and phase-2 re-entry, exacerbated by fever and high nocturnal vagal tone.',
    clinicalReasoning:
      'Spontaneous Type 1 coved Brugada ECG + nocturnal agonal breathing (arrhythmic syncope) -> ICD (Class IIa) + aggressive fever treatment + avoid Brugadadrugs.org (NEVER flecainide or ajmaline challenge when spontaneous Type 1 is present)!',
    clinicalManagementImplications:
      'If a Brugada patient develops electrical VF storm in hospital, remember the two life-saving drugs: IV ISOPROTERENOL acutely (increases ICaL and restores epicardial dome) and oral QUINIDINE chronically (blocks Ito), plus epicardial RVOT catheter ablation for refractory shocks!',
    examinationPearl:
      'Brugada Syndrome Exam Checklist (2022 ESC VA/SCD): Spontaneous Type 1 + Cardiac Arrest = Class I ICD! Spontaneous Type 1 + Arrhythmic Syncope / Nocturnal Agonal Breathing = Class IIa ICD! Asymptomatic = Conservative (treat FEVER aggressively + avoid Brugadadrugs.org)! VF Storm = ISOPROTERENOL (acute) + QUINIDINE (chronic) + RVOT Epicardial Ablation! NEVER give Flecainide/Ajmaline if spontaneous Type 1 is already present!',
    commonExaminationTrap:
      'Ordering an ajmaline/flecainide challenge when a spontaneous Type 1 Brugada ECG is already diagnostic, or prescribing beta-blockers/flecainide instead of ICD/quinidine.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0713',
    batchId: 'phase-7a-batch-15',
    title: 'Catecholaminergic polymorphic ventricular tachycardia (CPVT): bidirectional VT, nadolol + flecainide, and ICD shock hazard',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies (CPVT)',
    learningObjective: 'Diagnose CPVT (normal resting ECG/QTc and normal echo; exercise/emotion-triggered bidirectional or polymorphic VT caused by RYR2/CASQ2 mutations), treat first-line with non-selective beta-blockers (nadolol/propranolol — Class I) PLUS FLECAINIDE (Class IIa/I — uniquely effective in CPVT by blocking RyR2 diastolic Ca2+ leak!), and recognize that ICD shocks in CPVT can trigger fatal catecholamine VF storms.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '15-year-old boy with exertional syncope, normal resting ECG (QTc 405 ms), and exercise-induced bidirectional VT.',
    medicalHistory: 'Collapsed while sprinting in school athletics; resting ECG and echocardiogram completely normal; treadmill stress test provokes progressively frequent polymorphic PVCs culminating in classic 180-degree alternating-axis bidirectional VT at HR 145 bpm; pathogenic RYR2 variant.',
    clinicalExamination: 'BP 112/68 mmHg, HR 62 bpm, structurally normal heart.',
    clinicalVignette:
      'A 15-year-old boy collapses while sprinting during athletics. His resting 12-lead ECG (QTc 405 ms) and echocardiogram are completely normal. During exercise stress testing, progressive polymorphic ventricular ectopy appears at heart rate 130 bpm, degenerating into classic beat-to-beat alternating-axis bidirectional VT at 145 bpm before terminating promptly on stopping exercise. Genetic testing confirms a pathogenic RYR2 variant (CPVT). Despite maximally tolerated nadolol, repeat exercise testing still triggers couplets and non-sustained polymorphic VT. Under the 2022 ESC VA/SCD Guidelines, what is the PREFERRED NEXT pharmacological step?',
    investigations: [
      { label: 'Exercise ECG & Genetics', value: 'Normal resting ECG (QTc 405 ms); exercise-induced bidirectional VT at HR 145 bpm; pathogenic RYR2 variant (CPVT)', abnormal: true },
    ],
    options: [
      'Add oral FLECAINIDE to nadolol (Class IIa/I — uniquely effective in CPVT because flecainide directly inhibits cardiac ryanodine receptor RyR2-mediated diastolic sarcoplasmic reticulum Ca²⁺ leak and sodium-dependent delayed afterdepolarisations!), along with strict exercise restriction and consideration of left cardiac sympathetic denervation (LCSD) if refractory',
      'Stop nadolol and implant a subcutaneous ICD as standalone therapy because flecainide is contraindicated in all ventricular arrhythmias',
      'Switch nadolol to oral digoxin to increase vagal tone',
      'Start intravenous isoproterenol to suppress ventricular ectopy',
      'Clear him for competitive sprinting once metoprolol 25 mg is started',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Catecholaminergic Polymorphic Ventricular Tachycardia (CPVT — autosomal dominant RYR2 or autosomal recessive CASQ2 mutations) presents classically in children/adolescents with a COMPLETELY NORMAL resting ECG and normal echo, developing reproducible exercise/emotion-triggered bidirectional or polymorphic VT! Treatment priorities under the 2022 ESC VA/SCD Guidelines:\n1. Strict avoidance of competitive/strenuous exercise (Class I).\n2. NON-SELECTIVE beta-blocker (NADOLOL or propranolol, Class I — superior to metoprolol!).\n3. ADD FLECAINIDE (Class IIa in ESC / Class I in HRS when arrhythmias persist on beta-blocker!): Remarkably, unlike ischaemic/structural heart disease where flecainide is harmful, in structurally normal CPVT hearts FLECAINIDE directly blocks RyR2 open-state diastolic calcium release and inhibits INa-triggered delayed afterdepolarisations (DADs), powerfully suppressing exercise-induced VT!\n4. Left Cardiac Sympathetic Denervation (LCSD, Class IIa) for refractory patients.\n5. CRITICAL ICD CAVEAT: ICDs are used cautiously (primarily after cardiac arrest or refractory syncope/VT despite nadolol + flecainide + LCSD) and programmed with HIGH detection rates/long delays, because painful ICD shocks trigger massive catecholamine surges that can provoke LETHAL INEXORABLE VF STORM in CPVT!',
    incorrectOptionExplanations: {
      '1': 'Stopping nadolol and relying on an ICD alone in CPVT is potentially lethal because shocks provoke massive sympathetic surges and electrical storm — AND flecainide is uniquely beneficial in CPVT!',
      '2': 'Digoxin increases intracellular Ca²⁺ loading and produces bidirectional VT itself — strictly harmful in CPVT!',
      '3': 'Isoproterenol (catecholamine) directly triggers lethal polymorphic VT/VF in CPVT!',
      '4': 'Competitive sprinting is Class III contraindicated in CPVT, and metoprolol is inferior to nadolol.',
    },
    pathophysiology:
      'Gain-of-function RYR2 mutations cause adrenergically triggered diastolic Ca²⁺ leak from the sarcoplasmic reticulum, driving NCX-mediated delayed afterdepolarisations (DADs) and alternating Purkinje-fascicular bidirectional VT.',
    clinicalReasoning:
      'Adolescent exertional syncope + Normal resting ECG/QTc + Exercise-induced bidirectional VT + RYR2 = CPVT -> Nadolol + ADD FLECAINIDE (blocks RyR2 Ca²⁺ leak!) + Exercise restriction (± LCSD)! Beware ICD shock-induced storm!',
    clinicalManagementImplications:
      'Remember the two classic causes of BIDIRECTIONAL VT on cardiology board exams: (1) CPVT (young, exertional, RYR2), and (2) DIGOXIN TOXICITY (older, hyperkalaemia, atrial tachycardia with block)! (Also Andersen-Tawil syndrome [LQT7/KCNJ2]!)',
    examinationPearl:
      'CPVT Board Gems (2022 ESC VA/SCD): Normal resting ECG + Exercise Bidirectional VT + RYR2/CASQ2! Treatment Ladder: (1) NADOLOL (non-selective, Class I) + Exercise restriction -> (2) ADD FLECAINIDE (directly blocks RyR2 Ca²⁺ leak!) -> (3) LCSD! NEVER rely on ICD alone (shocks trigger lethal catecholamine VF storm)!',
    commonExaminationTrap:
      'Assuming flecainide is contraindicated in CPVT or stopping beta-blockers to rely on an ICD alone.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),
];
