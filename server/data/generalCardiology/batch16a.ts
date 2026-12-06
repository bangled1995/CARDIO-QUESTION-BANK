/**
 * Phase 7A General Cardiology Question Bank — Batch 16A (GC-0751 to GC-0763)
 * Categories: Acute coronary syndromes (3), Chronic coronary syndromes (2),
 * Heart failure (2), Cardiomyopathies (3), Arrhythmias (3).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_16A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0751',
    batchId: 'phase-7a-batch-16',
    title: 'ESC 0/1-hour high-sensitivity cardiac troponin rule-out/rule-in algorithm and Type 2 MI vs acute myocardial injury',
    category: 'Acute coronary syndromes',
    subcategory: 'High-sensitivity troponin algorithms and Fourth Universal Definition of MI',
    learningObjective: 'Distinguish Type 1 MI (plaque rupture/erosion), Type 2 MI (supply-demand oxygen mismatch WITH acute ischaemic symptoms/ECG/imaging evidence), and Acute Non-Ischaemic Myocardial Injury (dynamic troponin rise/fall >99th URL WITHOUT ischaemia), applying the 2023 ESC ACS 0h/1h hs-cTn rule-out/rule-in protocol.',
    difficulty: 'Foundation',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '78-year-old woman presenting with severe upper GI bleeding (Hb 6.4 g/dL), sinus tachycardia 128 bpm, dynamic hs-cTnT rise (18 -> 145 ng/L), and 2 mm transient ischaemic ST depressions.',
    medicalHistory: 'Peptic ulcer bleeding, known mild 40% non-obstructive coronary artery disease on CCTA 6 months ago; acute melena with hypotension (BP 86/52 mmHg), chest discomfort, 2 mm diffuse horizontal ST depressions, and dynamic hs-cTnT rise from 18 to 145 ng/L.',
    clinicalExamination: 'BP 86/52 mmHg, HR 128 bpm, pale conjunctivae, melena on exam.',
    clinicalVignette:
      'A 78-year-old woman with known mild non-obstructive CAD (40% stenosis on CCTA 6 months ago) presents with brisk upper gastrointestinal bleeding, haemoglobin 6.4 g/dL, BP 86/52 mmHg, and heart rate 128 bpm. She reports ischaemic chest pressure, her ECG shows new 2 mm diffuse ST-segment depressions, and serial hs-cTnT rises dynamically from 18 to 145 ng/L. Under the Fourth Universal Definition of Myocardial Infarction and 2023 ESC ACS Guidelines, how is this event classified and managed initially?',
    investigations: [
      { label: 'Labs & ECG', value: 'Hb 6.4 g/dL, BP 86/52, HR 128 bpm, new 2 mm diffuse ST depression, dynamic hs-cTnT 18 -> 145 ng/L', abnormal: true },
    ],
    options: [
      'Type 2 Myocardial Infarction (acute supply-demand myocardial oxygen mismatch driven by severe anaemia, hypotension, and tachycardia WITH overt clinical/ECG evidence of acute myocardial ischaemia!) — primary immediate management is treating the underlying precipitant (packed red blood cell transfusion, haemodynamic resuscitation, urgent upper endoscopy) while STRICTLY AVOIDING empiric therapeutic anticoagulation and potent DAPT during active GI haemorrhage!',
      'Type 1 NSTEMI requiring immediate intravenous unfractionated heparin, ticagrelor loading, and emergency angiography before endoscopy',
      'Chronic myocardial injury because haemoglobin is low',
      'Acute non-ischaemic myocardial injury because she has no chest pain or ST changes',
      'Type 4a periprocedural myocardial infarction',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Under the Fourth Universal Definition of Myocardial Infarction:\n- MYOCARDIAL INJURY = hs-cTn >99th percentile URL (acute if dynamic rise/fall; chronic if stable plateau) WITHOUT clinical/ECG/imaging evidence of ischaemia.\n- TYPE 1 MI = Dynamic hs-cTn rise/fall + ischaemia caused by acute coronary atherothrombosis (plaque rupture/erosion -> treated with antithrombotics + invasive strategy).\n- TYPE 2 MI (THIS PATIENT!) = Dynamic hs-cTn rise/fall (18 -> 145 ng/L) + overt acute ischaemia (chest pressure + new 2 mm ST depression!) caused by OXYGEN SUPPLY-DEMAND MISMATCH (severe GI bleed Hb 6.4 g/dL, shock BP 86/52, tachycardia 128 bpm) rather than plaque rupture!\nThe cornerstone management of Type 2 MI is reversing the acute physiological trigger (blood transfusion, volume resuscitation, urgent endoscopic haemostasis) — NOT blindly administering heparin, aspirin, and ticagrelor, which would cause fatal exsanguination!',
    incorrectOptionExplanations: {
      '1': 'Giving heparin and ticagrelor during massive upper GI haemorrhage (Hb 6.4 g/dL) for supply-demand Type 2 MI can be lethal.',
      '2': 'Dynamic rise from 18 to 145 ng/L is ACUTE (not chronic), and chest pain + new 2 mm ST depression defines MI (not mere injury).',
      '3': 'She explicitly has BOTH ischaemic chest pressure AND new 2 mm horizontal ST depressions — qualifying as Type 2 MI, not non-ischaemic injury.',
      '4': 'Type 4a MI is PCI-related periprocedural MI (>5× URL hs-cTn + ischaemia/angiographic complication).',
    },
    pathophysiology:
      'Severe haemorrhagic anaemia and hypotension slash myocardial oxygen delivery (supply) while reflex tachycardia at 128 bpm shortens diastolic coronary perfusion and increases oxygen consumption (demand), inducing subendocardial necrosis.',
    clinicalReasoning:
      'Acute GI haemorrhage (Hb 6.4, BP 86/52, HR 128) + chest pain + 2 mm ST depression + dynamic hs-cTnT (18 -> 145) = Type 2 MI -> Treat bleeding/shock (transfuse + endoscopy); AVOID heparin/DAPT acutely!',
    clinicalManagementImplications:
      'Once haemostasis and recovery are complete, evaluate Type 2 MI survivors for underlying obstructive CAD (since many have significant bystander atherosclerosis carrying high long-term CV mortality!).',
    examinationPearl:
      'Universal Definition of MI Contrast: Dynamic Troponin ALONE (no ischaemia) = Acute Myocardial Injury! Dynamic Troponin + Ischaemia (symptoms/ECG/echo) from Plaque Rupture = Type 1 MI! From Supply-Demand Mismatch (anaemia/sepsis/tachyarrhythmia/HTN) = Type 2 MI (treat the trigger FIRST, NOT blind heparin/DAPT)!',
    commonExaminationTrap:
      'Reflexively loading heparin and ticagrelor for a rising troponin in a patient with active upper GI haemorrhage (Type 2 MI).',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0752',
    batchId: 'phase-7a-batch-16',
    title: 'Posterior (inferobasal) STEMI equivalent: isolated V1–V3 horizontal ST depression with tall R waves and V7–V9 confirmation',
    category: 'Acute coronary syndromes',
    subcategory: 'STEMI equivalents and posterior myocardial infarction',
    learningObjective: 'Recognize isolated horizontal ST-segment depression ≥0.5–1 mm in leads V1–V3 with tall prominent R waves and upright T waves as a reciprocal STEMI equivalent indicating acute circumflex/posterior wall transmural occlusion, confirm with posterior leads V7–V9 (≥0.5 mm ST elevation), and activate IMMEDIATE primary PCI rather than waiting 24 hours as routine NSTEMI.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '57-year-old man with severe crushing chest pain, 2.5 mm horizontal ST depression in V1–V3 with upright T waves, and 1.5 mm ST elevation in posterior leads V7–V9.',
    medicalHistory: 'Smoker, hyperlipidaemia; 60 minutes of severe persistent crushing chest pain unrelieved by IV nitrates.',
    clinicalExamination: 'BP 122/76 mmHg, HR 92 bpm, diaphoretic, ongoing severe chest pain.',
    clinicalVignette:
      'A 57-year-old man presents 60 minutes after onset of severe crushing chest pain. His standard 12-lead ECG shows sinus rhythm with 2.5 mm horizontal ST-segment depression, dominant tall R waves, and upright T waves localized specifically to leads V1–V3, with subtle 0.5 mm ST elevation in V6. Posterior leads V7–V9 are immediately recorded and reveal 1.5 mm ST-segment elevation in V7, V8, and V9. Under the 2023 ESC ACS and 2025 ACC/AHA ACS Guidelines, what is the diagnosis and immediate reperfusion pathway?',
    investigations: [
      { label: '12-Lead + Posterior ECG', value: 'V1–V3: 2.5 mm horizontal ST depression + tall R waves + upright T waves; Posterior leads V7–V9: 1.5 mm ST elevation (≥0.5 mm cutoff)', abnormal: true },
    ],
    options: [
      'Low-risk NSTEMI; admit to medical ward and schedule angiography in 48 hours',
      'Anterior subendocardial ischaemia; start fondaparinux and observe for 6 hours',
      'Acute posterior (inferobasal) STEMI (most commonly acute obtuse marginal / proximal LCx occlusion, classically missed on standard 12-lead ECG!) — activate the PRIMARY PCI catheterisation laboratory IMMEDIATELY (<60–90 minutes, Class I) exactly as a standard STEMI!',
      'Brugada Type 2 saddleback pattern; discharge for outpatient EP follow-up',
      'Acute pulmonary embolism with right ventricular strain; withhold coronary angiography',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Acute occlusion of the left circumflex (LCx) or dominant obtuse marginal artery supplies the posterior (inferobasal) left ventricular wall, which has NO direct facing leads on a standard 12-lead ECG! Instead, it casts an exact mirror-image RECIPROCAL shadow onto anterior leads V1–V3: horizontal ST-segment depression (≥0.5–1 mm), tall/broad R waves (mirror of posterior Q waves), and upright T waves! Placing posterior leads V7–V9 (5th intercostal space: posterior axillary line [V7], mid-scapular line [V8], paraspinal [V9]) confirms acute transmural posterior STEMI at a LOWER diagnostic cutoff of ≥0.5 mm ST elevation (≥1 mm in men <40 y) due to greater distance from the myocardium! Under 2023 ESC ACS & 2025 ACC/AHA ACS Guidelines, isolated posterior MI is a TRUE STEMI EQUIVALENT mandating IMMEDIATE PRIMARY PCI activation (Class I) — delaying it as a routine NSTEMI causes massive silent lateral/posterior myocardial necrosis and acute papillary muscle rupture!',
    incorrectOptionExplanations: {
      '0': 'Treating an acute transmural LCx occlusion (V7–V9 STE 1.5 mm) as a 48-hour routine NSTEMI results in extensive irreversible infarction and high mortality.',
      '1': 'Fondaparinux is Class III in primary PCI (causes catheter thrombosis!) and 1.5 mm ST elevation in V7–V9 proves acute transmural occlusion, not mere subendocardial ischaemia.',
      '3': 'Brugada shows right precordial ST elevation (not depression) with negative T wave in V1–V2 and no V7–V9 ST elevation.',
      '4': '1.5 mm ST elevation in posterior leads V7–V9 with crushing angina is acute posterior STEMI, not PE.',
    },
    pathophysiology:
      'Transmural epicardial injury current directed posteriorly (away from anterior chest electrodes V1–V3) registers as mirror-image ST depression in V1–V3 and direct ST elevation in posterior chest leads V7–V9.',
    clinicalReasoning:
      'Crushing chest pain + V1–V3 horizontal ST depression + tall R waves + upright T waves + V7–V9 ST elevation 1.5 mm (≥0.5 mm threshold!) = Acute Posterior (Inferobasal) STEMI -> IMMEDIATE Primary PCI!',
    clinicalManagementImplications:
      'Remember ALL 5 high-yield STEMI Equivalents requiring immediate cath lab activation: (1) Posterior MI (V1–V3 STD -> V7–V9 STE ≥0.5 mm), (2) De Winter T waves (upsloping V1–V6 STD into hyperacute peaked T -> proximal LAD occlusion!), (3) Sgarbossa / Modified Smith-Sgarbossa criteria in LBBB/paced rhythm, (4) Hyperacute T waves, and (5) Diffuse STD ≥6 leads + aVR/V1 STE with shock/haemodynamic instability (left main / severe 3VD)!',
    examinationPearl:
      'Posterior (Inferobasal) STEMI Rule: V1–V3 horizontal ST depression + Tall R + Upright T -> Record V7–V9 immediately! Cutoff = ≥0.5 mm STE in V7–V9 -> IMMEDIATE Primary PCI (Class I, most commonly occluded LCx)! Never give fondaparinux in primary PCI (Class III)!',
    commonExaminationTrap:
      'Misclassifying an acute posterior STEMI (LCx occlusion) as a non-urgent NSTEMI and waiting 24–48 hours for angiography.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0753',
    batchId: 'phase-7a-batch-16',
    title: 'Post-ACS DAPT de-escalation (TWILIGHT / TICO / MASTER DAPT): ticagrelor monotherapy after 3 months in stable post-PCI patients',
    category: 'Acute coronary syndromes',
    subcategory: 'Post-ACS dual antiplatelet therapy de-escalation',
    learningObjective: 'Apply 2023 ESC ACS & 2025 ACC/AHA ACS DAPT de-escalation evidence (TWILIGHT, TICO, ULTIMATE-DAPT): in event-free post-ACS PCI patients after 1–3 months of standard DAPT, stepping down to P2Y12 INHIBITOR MONOTHERAPY (specifically ticagrelor 90 mg BID monotherapy — dropping aspirin!) cuts clinically relevant bleeding by ~40–50% WITHOUT increasing stent thrombosis or MACE (Class IIa ESC / Class I ACC/AHA 2025!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '69-year-old woman 3 months after complex LAD DES PCI for NSTEMI who has remained event-free on aspirin + ticagrelor and has mild GI bruising/bleeding concern.',
    medicalHistory: 'NSTEMI 3 months ago treated with complex LAD/diagonal DES; event-free for 3 months on aspirin 75 mg + ticagrelor 90 mg BID; moderate bleeding concern (mild recurrent epistaxis, age 69, eGFR 52 mL/min).',
    clinicalExamination: 'BP 126/74 mmHg, HR 66 bpm, stable post-ACS.',
    clinicalVignette:
      'A 69-year-old woman who underwent complex DES PCI of the LAD for NSTEMI 3 months ago has remained completely free of ischaemic events on aspirin 75 mg plus ticagrelor 90 mg twice daily. She reports bothersome minor mucosal bleeding (recurrent epistaxis and easy bruising) and asks if her antiplatelet regimen can be safely simplified to reduce bleeding without raising her risk of stent thrombosis. Based on TWILIGHT, TICO, ULTIMATE-DAPT, and the 2023 ESC / 2025 ACC/AHA ACS Guidelines, what is the BEST evidence-based de-escalation option at Month 3?',
    investigations: [
      { label: 'Post-ACS Status', value: '3 months event-free after NSTEMI DES PCI on ASA + ticagrelor; bothersome minor bleeding (epistaxis)', abnormal: true },
    ],
    options: [
      'Stop ticagrelor at Month 3 and continue aspirin 75 mg monotherapy for the remaining 9 months in a non-HBR complex ACS patient',
      'Stop BOTH aspirin and ticagrelor completely at Month 3',
      'Switch from ticagrelor to prasugrel 10 mg plus aspirin 325 mg daily',
      'Add low-dose rivaroxaban 2.5 mg twice daily on top of aspirin plus ticagrelor',
      'Discontinue aspirin at Month 3 and continue TICAGRELOR 90 mg twice daily MONOTHERAPY (P2Y12 inhibitor monotherapy — Class IIa in 2023 ESC ACS and upgraded to CLASS I in 2025 ACC/AHA ACS Guidelines based on TWILIGHT, TICO, and ULTIMATE-DAPT: cuts BARC 2–5 bleeding by ~45% with NO increase in MACE or stent thrombosis!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'A major evolution across TWILIGHT (complex PCI), TICO (ACS), and ULTIMATE-DAPT (1-month DAPT -> ticagrelor monotherapy in ACS) is the "ASPIRIN-FREE" P2Y12 MONOTHERAPY strategy after an initial 1–3 months of DAPT! Dropping ASPIRIN (which causes gastric mucosal COX-1 injury and adds minimal extra platelet blockade on top of potent ticagrelor!) while continuing TICAGRELOR MONOTHERAPY slashes BARC 2, 3, or 5 bleeding by ~44–55% with ZERO excess in death, MI, stroke, or stent thrombosis! Consequently, P2Y12 inhibitor monotherapy (preferably ticagrelor!) after 3–6 months of event-free DAPT is Class IIa, Level A in the 2023 ESC ACS Guidelines and was elevated to CLASS I, LEVEL A (after ≥1 month DAPT) in the 2025 ACC/AHA ACS Guidelines! (Note: Do NOT stop P2Y12 early in favour of aspirin monotherapy in non-HBR ACS — STOPDAPT-2 ACS showed clopidogrel monotherapy after 1 mo in ACS had excess MI vs 12 mo DAPT, whereas TICAGRELOR monotherapy succeeded across TWILIGHT/TICO/ULTIMATE-DAPT!)',
    incorrectOptionExplanations: {
      '0': 'Dropping the P2Y12 inhibitor at 3 months to aspirin monotherapy in a non-HBR complex ACS PCI patient leaves high ischaemic/stent thrombosis risk — dropping ASPIRIN and keeping TICAGRELOR monotherapy is the proven strategy!',
      '1': 'Stopping all antiplatelet therapy at 3 months post-NSTEMI DES causes catastrophic stent thrombosis.',
      '2': 'Escalating to prasugrel + high-dose 325 mg aspirin drastically increases bleeding.',
      '3': 'Triple antithrombotic therapy with rivaroxaban + ASA + ticagrelor causes severe haemorrhage.',
    },
    pathophysiology:
      'Potent P2Y12 receptor antagonism (ticagrelor) already suppresses thromboxane-amplified platelet aggregation; removing aspirin preserves gastroduodenal mucosal COX-1 prostaglandins and cuts GI/mucosal bleeding nearly in half.',
    clinicalReasoning:
      'Event-free 3 mo post-NSTEMI complex DES PCI with nuisance bleeding -> Drop ASPIRIN, continue TICAGRELOR MONOTHERAPY (TWILIGHT / TICO / ULTIMATE-DAPT; Class IIa ESC 2023 / Class I ACC/AHA 2025)!',
    clinicalManagementImplications:
      'Also remember that unguided de-escalation from prasugrel/ticagrelor to clopidogrel is NOT recommended in the first 30 days after ACS (Class III in 2023 ESC ACS) — only considered after 30 days (Class IIb, TALOS-AMI / TOPIC)!',
    examinationPearl:
      'Post-ACS DAPT De-escalation (TWILIGHT / TICO / ULTIMATE-DAPT): After 1–3 mo event-free DAPT -> DROP ASPIRIN & keep TICAGRELOR MONOTHERAPY (Class IIa ESC 2023 / Class I ACC/AHA 2025 -> ~45% less bleeding, zero excess MACE/ST)! NEVER de-escalate potent P2Y12 to clopidogrel within the FIRST 30 DAYS of ACS (Class III)!',
    commonExaminationTrap:
      'Stopping ticagrelor at 3 months to stay on aspirin monotherapy instead of stopping aspirin and continuing ticagrelor monotherapy.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-twilight'],
    relatedModuleLinks: ['angio', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0754',
    batchId: 'phase-7a-batch-16',
    title: 'STICHES vs REVIVED-BCIS2: CABG survival benefit vs neutral PCI in severe ischaemic HFrEF (LVEF ≤35%)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Revascularisation in ischaemic cardiomyopathy (LVEF ≤35%)',
    learningObjective: 'Contrast the 10-year survival benefit of CABG + GDMT over GDMT alone in multivessel ischaemic cardiomyopathy with LVEF ≤35% (STICH / STICHES — Class I ESC 2024 CCS!) against the neutral effect of PCI + GDMT in REVIVED-BCIS2 (no reduction in death, HFH, or LVEF recovery despite extensive viability!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man with severe ischaemic HFrEF (LVEF 28%, NYHA II, minimal angina), 3-vessel CAD, and low surgical risk.',
    medicalHistory: 'Multivessel CAD (proximal LAD 85%, LCx 80%, RCA 90%, NO left main), LVEF 28%, NYHA II dyspnoea, NO limiting angina; already on maximally tolerated quadruple GDMT; STS score 1.8% (surgically eligible).',
    clinicalExamination: 'BP 116/70 mmHg, HR 64 bpm, euvolaemic, good functional status.',
    clinicalVignette:
      'A 64-year-old surgically eligible man (STS 1.8%) with ischaemic cardiomyopathy (LVEF 28%, NYHA class II, minimal angina) is already optimized on quadruple HFrEF GDMT. Coronary angiography shows severe 3-vessel CAD (proximal LAD 85%, mid-LCx 80%, mid-RCA 90%; no left main) with good distal surgical targets. Comparing STICH/STICHES with REVIVED-BCIS2 under the 2024 ESC Chronic Coronary Syndromes Guidelines, what is the recommended revascularisation strategy to improve long-term survival?',
    investigations: [
      { label: 'Angiogram & Echo', value: 'Severe 3-vessel CAD (good distal targets, no LM), LVEF 28%, STS 1.8% (surgically eligible), minimal angina', abnormal: true },
    ],
    options: [
      'Multivessel PCI is Class I superior to CABG for reducing 5-year all-cause mortality in ischaemic HFrEF',
      'Surgical CABG + optimal GDMT is Class I, Level B recommended over GDMT alone in surgically eligible patients with multivessel CAD and LVEF ≤35% to improve long-term survival (STICHES 10-year follow-up: 7% absolute mortality reduction, NNT 14!), whereas PCI did NOT improve death, HF hospitalisation, or LVEF over GDMT alone in REVIVED-BCIS2 (reserved as Class IIb alternative primarily for surgically ineligible patients or refractory angina/ACS)',
      'Both CABG and PCI are Class III contraindicated whenever LVEF is below 35%',
      'Viability testing on CMR guarantees that PCI will improve LVEF by ≥15% and lower mortality',
      'Defer CABG indefinitely because STICH showed zero survival benefit at 10 years',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'One of the sharpest modern clinical trial contrasts in cardiology is STICH/STICHES vs REVIVED-BCIS2:\n- STICH / STICHES (10-year follow-up, NEJM 2016): In patients with multivessel CAD and LVEF ≤35%, CABG + medical therapy significantly reduced 10-year all-cause mortality (58.9% vs 66.1%, HR 0.84, NNT 14!) and CV death (HR 0.79) despite modestly higher 30-day perioperative mortality — earning a CLASS I, LEVEL B recommendation for CABG in surgically eligible patients with multivessel CAD + LVEF ≤35% in BOTH 2024 ESC CCS and 2021 ACC/AHA/SCAI Guidelines!\n- REVIVED-BCIS2 (NEJM 2022, 700 patients with severe ischaemic LV dysfunction LVEF ≤35%, extensive CAD, AND demonstrable myocardial viability!): Multivessel PCI + modern quadruple GDMT did NOT reduce all-cause death or HF hospitalisation (37.2% vs 38.0%, HR 0.99) AND did NOT improve LVEF recovery compared with GDMT alone! Moreover, neither STICH nor REVIVED-BCIS2 showed a treatment interaction with viability testing (though scar burden predicts overall prognosis)!\nWhy does CABG beat PCI here? Bypass grafts (especially LIMA-to-LAD!) protect the ENTIRE distal myocardium against future proximal plaque ruptures/fatal MIs across long diseased segments, whereas focal stents do not!',
    incorrectOptionExplanations: {
      '0': 'REVIVED-BCIS2 proved PCI did NOT reduce death, HFH, or improve LVEF over optimal GDMT in severe ischaemic HFrEF.',
      '2': 'CABG is Class I, Level B recommended for surgically eligible multivessel CAD + LVEF ≤35% (STICHES).',
      '3': 'REVIVED-BCIS2 enrolled exclusively patients with ≥4 viable dysfunctional myocardial segments and STILL found zero mortality or LVEF recovery benefit from PCI!',
      '4': 'STICHES 10-year follow-up demonstrated a highly significant 7.2% absolute reduction in all-cause mortality (NNT 14) with CABG!',
    },
    pathophysiology:
      'Surgical conduit grafting (LIMA-LAD + vein/arterial grafts) bypasses the entire vulnerable proximal/mid atherosclerotic bed, preventing catastrophic future fatal MIs in a fragile low-EF ventricle.',
    clinicalReasoning:
      'Surgically eligible (STS 1.8%) + 3-vessel CAD + LVEF 28% (≤35%) -> CABG + GDMT (Class I, Level B — STICHES 10-yr survival win!) vs PCI (REVIVED-BCIS2 neutral -> reserve PCI for inoperable/refractory angina/ACS)!',
    clinicalManagementImplications:
      'In surgically INELIGIBLE patients with LVEF ≤35% and multivessel CAD without angina, modern quadruple GDMT + ICD/CRT is preferred over routine PCI (unless severe refractory angina, acute coronary syndrome, or critical left main stenosis exists).',
    examinationPearl:
      'Ischaemic HFrEF (LVEF ≤35% + Multivessel CAD) Trial Contrast: CABG = WINS 10-yr survival (STICHES, NNT 14 -> Class I if surgically eligible)! PCI = NEUTRAL for death, HFH, & LVEF recovery EVEN WITH VIABILITY (REVIVED-BCIS2 -> Class IIb only if inoperable/angina/LM)!',
    commonExaminationTrap:
      'Assuming PCI provides the same survival benefit as CABG in multivessel ischaemic cardiomyopathy with LVEF ≤35% when viability is present.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angio', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0755',
    batchId: 'phase-7a-batch-16',
    title: 'Perioperative cardiovascular risk assessment before non-cardiac surgery (2022 ESC & 2024 AHA/ACC): when to defer elective surgery post-DES/ACS',
    category: 'Chronic coronary syndromes',
    subcategory: 'Perioperative cardiology and non-cardiac surgery timing',
    learningObjective: 'Apply the 2022 ESC Non-Cardiac Surgery & 2024 AHA/ACC Perioperative Guidelines: avoid routine preoperative beta-blocker loading on the morning of surgery (POISE — Class III harm!), continue chronic beta-blockers/statins, and time elective non-cardiac surgery AFTER recent PCI/DES (delay ≥1 month for time-sensitive/essential surgery, ≥6 months for elective CCS DES, and ≥12 months for elective ACS DES where feasible, continuing aspirin perioperatively whenever bleeding risk permits!).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '68-year-old man who underwent LAD DES implantation for NSTEMI 4 months ago and is scheduled for an elective, non-urgent total hip arthroplasty.',
    medicalHistory: 'NSTEMI 4 months ago treated with proximal LAD DES; currently taking aspirin 75 mg, ticagrelor 90 mg BID, bisoprolol 5 mg, and atorvastatin 80 mg; no angina, good functional capacity (>4 METs). Orthopaedic surgeon requests stopping BOTH aspirin and ticagrelor for 7 days.',
    clinicalExamination: 'BP 126/74 mmHg, HR 64 bpm, completely asymptomatic, >4 METs functional capacity.',
    clinicalVignette:
      'A 68-year-old man who underwent proximal LAD drug-eluting stent implantation for NSTEMI 4 months ago is scheduled for an elective, completely non-urgent total hip arthroplasty for osteoarthritis. He is asymptomatic with >4 METs functional capacity on aspirin, ticagrelor, bisoprolol, and atorvastatin. The orthopaedic surgeon requests stopping BOTH aspirin and ticagrelor for 7 days preoperatively. Under the 2022 ESC Non-Cardiac Surgery and 2024 AHA/ACC Perioperative Guidelines, what is the most appropriate recommendation?',
    investigations: [
      { label: 'Perioperative Context', value: 'Proximal LAD DES for NSTEMI 4 months ago; non-urgent elective total hip arthroplasty; >4 METs functional capacity', abnormal: true },
    ],
    options: [
      'Proceed with elective hip surgery next week after stopping BOTH aspirin and ticagrelor for 7 days',
      'Proceed next week while loading high-dose metoprolol 100 mg on the morning of surgery to prevent perioperative MI',
      'Bridge ticagrelor with subcutaneous enoxaparin for 7 days before hip surgery next week',
      'POSTPONE the elective non-urgent hip replacement until at least 6–12 months after ACS/DES (specifically ≥6 months minimum [ideally 12 months post-ACS!], Class I!), CONTINUE chronic bisoprolol and atorvastatin perioperatively, and when surgery eventually proceeds, CONTINUE low-dose aspirin perioperatively (if surgical bleeding risk permits) while holding ticagrelor only for 3–5 days (NOT bridging with LMWH/heparin, which is Class III harmful!)',
      'Order routine preoperative dobutamine stress echocardiography and repeat coronary angiography despite >4 METs and zero angina',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'This vignette packs FOUR classic perioperative cardiology board rules (2022 ESC & 2024 AHA/ACC):\n1. Surgery Timing After Recent ACS / DES: Completely ELECTIVE non-urgent surgery (hip replacement for OA) requiring DAPT interruption should be DELAYED at least 6 months after CCS DES and ideally 12 months (minimum ≥6 months) after ACS DES (Class I)! (Only TIME-SENSITIVE surgery such as cancer resection is performed at ≥1–3 months post-DES if unavoidable!)\n2. NEVER Bridge Antiplatelets with LMWH / UFH: Heparin/LMWH does NOT prevent platelet-mediated stent thrombosis and causes massive surgical bleeding (Class III contraindicated! Only IV cangrelor/tirofiban is used in ultra-high-risk unavoidable urgent surgery!).\n3. Continue Chronic Beta-Blockers & Statins (Class I), NEVER Start High-Dose Beta-Blocker on Morning of Surgery (POISE trial: increased stroke and mortality — Class III!).\n4. Skip Routine Stress Testing when Asymptomatic with Good Functional Capacity (>4 METs, Class III)!',
    incorrectOptionExplanations: {
      '0': 'Interrupting BOTH aspirin and ticagrelor 4 months after a proximal LAD DES for NSTEMI carries a catastrophic risk of fatal acute perioperative stent thrombosis!',
      '1': 'Initiating high-dose beta-blockers acutely on the day of surgery caused excess stroke and death in the POISE trial (Class III!).',
      '2': 'LMWH/heparin bridging for antiplatelets is strictly Class III — it fails to prevent stent thrombosis and massively increases surgical haemorrhage.',
      '4': 'Routine preoperative stress testing or prophylactic coronary revascularisation (CARP trial) in an asymptomatic patient with >4 METs functional capacity is Class III (no benefit, causes delay/harm).',
    },
    pathophysiology:
      'Surgical trauma triggers a systemic prothrombotic catecholamine/inflammatory surge that precipitates catastrophic acute thrombosis on incompletely endothelialised proximal LAD stent struts when DAPT is stopped prematurely.',
    clinicalReasoning:
      'NSTEMI proximal LAD DES 4 mo ago + Elective non-urgent hip arthroplasty -> DELAY elective surgery ≥6–12 mo post-ACS (Class I)! Continue chronic beta-blocker & statin; NO LMWH bridging (Class III); NO routine stress echo (>4 METs)!',
    clinicalManagementImplications:
      'Also know the exact pre-op P2Y12 washout durations when surgery MUST proceed (2022 ESC NCS): Ticagrelor = 3–5 days, Clopidogrel = 5 days, Prasugrel = 7 days (always continuing low-dose aspirin whenever bleeding risk allows)!',
    examinationPearl:
      'Perioperative Non-Cardiac Surgery 5 Golden Rules (2022 ESC / 2024 AHA/ACC): (1) Delay elective surgery ≥6 mo post-CCS DES / ≥6–12 mo post-ACS DES (time-sensitive cancer ≥1–3 mo)! (2) NEVER bridge antiplatelets with LMWH/UFH (Class III)! (3) Hold P2Y12: Ticagrelor 3–5 d, Clopidogrel 5 d, Prasugrel 7 d (keep ASA)! (4) Continue chronic BB/statin; NEVER start BB morning of surgery (POISE Class III)! (5) >4 METs + asymptomatic -> NO routine stress testing!',
    commonExaminationTrap:
      'Bridging ticagrelor with enoxaparin (Class III!) or clearing non-urgent hip surgery 4 months after an NSTEMI proximal LAD DES.',
    guidelineIds: [
      { id: 'esc-2022-noncardiac-surgery', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2024-perioperative', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angio', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0756',
    batchId: 'phase-7a-batch-16',
    title: 'Vericiguat (VICTORIA trial) and ivabradine (SHIFT trial) as targeted second-line add-ons in worsening HFrEF',
    category: 'Heart failure',
    subcategory: 'Second-line HFrEF pharmacotherapy (vericiguat and ivabradine)',
    learningObjective: 'Distinguish second-line HFrEF therapies added AFTER quadruple GDMT: Ivabradine (SHIFT — Class IIa when LVEF ≤35%, SINUS rhythm, resting HR ≥70 bpm despite max beta-blocker) vs Vericiguat (soluble guanylate cyclase stimulator, VICTORIA — Class IIb for recent worsening HFrEF [LVEF <45%, recent HFH/IV diuretic] to cut CV death/HFH, avoiding co-administration with PDE5 inhibitors!).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '65-year-old man with HFrEF (LVEF 28%) in sinus rhythm with resting HR 78 bpm despite maximally tolerated carvedilol 25 mg BID.',
    medicalHistory: 'Prior anterior MI, NYHA III HFrEF (LVEF 28%), sinus rhythm HR 78 bpm, BP 114/68 mmHg, QRS 108 ms (narrow — no CRT indication); already on sacubitril/valsartan, maximally tolerated carvedilol 25 mg BID, eplerenone 50 mg, and empagliflozin 10 mg; 1 HF hospitalisation 4 months ago.',
    clinicalExamination: 'BP 114/68 mmHg, HR 78 bpm (regular sinus rhythm), euvolaemic.',
    clinicalVignette:
      'A 65-year-old man with ischaemic HFrEF (LVEF 28%, NYHA III, narrow QRS 108 ms, recent HF hospitalisation 4 months ago) is already taking maximally tolerated quadruple therapy: sacubitril/valsartan 97/103 mg BID, carvedilol 25 mg BID, eplerenone 50 mg daily, and empagliflozin 10 mg daily. His blood pressure is 114/68 mmHg, and his ECG shows regular SINUS RHYTHM with a resting heart rate of 78 bpm. Under the 2021/2023 ESC and 2022 AHA/ACC/HFSA Heart Failure Guidelines, which targeted add-on medication carries a CLASS IIa indication to reduce HF hospitalisations and CV death?',
    investigations: [
      { label: 'ECG & Echo', value: 'Regular SINUS RHYTHM, resting HR 78 bpm (≥70 bpm despite max carvedilol), QRS 108 ms, LVEF 28%', abnormal: true },
    ],
    options: [
      'Add ivabradine 5 mg twice daily (Class IIa per SHIFT trial — specifically indicated in symptomatic HFrEF LVEF ≤35% in SINUS RHYTHM with resting HR ≥70 bpm despite maximally tolerated beta-blocker to reduce HF hospitalisations and CV death!)',
      'Add diltiazem 180 mg daily to slow sinus heart rate below 65 bpm',
      'Implant a CRT-D immediately despite narrow QRS of 108 ms',
      'Add verapamil 120 mg twice daily',
      'Stop carvedilol and replace it with ivabradine monotherapy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Once all 4 foundational pillars of HFrEF GDMT (ARNI/ACEi, beta-blocker, MRA, SGLT2i) are maximally tolerated, targeted second-line agents match specific phenotypes:\n1. IVABRADINE (SHIFT trial — CLASS IIa, Level B): Selective sinoatrial node If ("funny") channel blocker that slows sinus heart rate WITHOUT lowering blood pressure or myocardial contractility! Exact Class IIa criteria: Symptomatic HFrEF (LVEF ≤35%), SINUS RHYTHM, and resting HR ≥70 bpm despite maximally tolerated beta-blocker (or beta-blocker intolerance) -> reduced CV death or HF hospitalisation by 18% (and watch for transient luminous visual phenomena / phosphenes and incident AF!).\n2. VERICIGUAT (VICTORIA trial — CLASS IIb, Level B): Oral soluble guanylate cyclase (sGC) stimulator considered in symptomatic HFrEF (LVEF <45%) with RECENT WORSENING HF (recent HF hospitalisation or IV diuretic) despite GDMT (never combine with PDE5i or long-acting nitrates due to hypotension!).\n3. HYDRALAZINE + ISOSORBIDE DINITRATE (A-HeFT — CLASS I in self-identified Black patients with NYHA III–IV HFrEF on GDMT; Class IIa if ACEi/ARB/ARNI intolerant!).',
    incorrectOptionExplanations: {
      '1': 'Non-DHP CCBs (diltiazem, verapamil) are negative inotropes and strictly Class III CONTRAINDICATED in HFrEF (LVEF <40%)!',
      '2': 'CRT in HFrEF with narrow QRS <130 ms (without AV block pacing need) is strictly Class III HARMFUL (EchoCRT trial increased mortality!).',
      '3': 'Verapamil is Class III contraindicated in HFrEF.',
      '4': 'Ivabradine is ADDED ON TOP OF maximally tolerated beta-blocker (never replaces a tolerated beta-blocker, which has proven Class I all-cause mortality benefit!).',
    },
    pathophysiology:
      'Selective blockade of hyperpolarisation-activated cyclic nucleotide-gated (If) pacemaker channels in the sinoatrial node prolongs diastolic perfusion time and reduces myocardial oxygen demand without negative inotropy.',
    clinicalReasoning:
      'HFrEF (LVEF 28% ≤35%) + Max quadruple GDMT + SINUS RHYTHM + Resting HR 78 bpm (≥70 bpm) -> Add IVABRADINE (SHIFT trial, Class IIa)! Never non-DHP CCB (Class III) and never CRT for narrow QRS 108 ms (EchoCRT Class III)!',
    clinicalManagementImplications:
      'Remember the exact target dose and monitoring for ivabradine: start 5 mg BID (2.5 mg BID if age ≥75), titrate to 7.5 mg BID to keep resting HR 50–60 bpm, and discontinue if persistent AF develops (ineffective in AF!).',
    examinationPearl:
      'HFrEF Second-Line Phenotype Matching (Post-Quadruple GDMT): Sinus Rhythm + HR ≥70 bpm + LVEF ≤35% -> IVABRADINE (Class IIa, SHIFT)! Recent Worsening HF + LVEF <45% -> VERICIGUAT (Class IIb, VICTORIA)! Self-identified Black NYHA III–IV (or RAASi-intolerant) -> Hydralazine + ISDN (A-HeFT)! Narrow QRS <130 ms -> CRT is Class III HARM (EchoCRT)!',
    commonExaminationTrap:
      'Implanting CRT for a narrow QRS (108 ms), giving diltiazem/verapamil in HFrEF, or stopping carvedilol when starting ivabradine.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0757',
    batchId: 'phase-7a-batch-16',
    title: 'Heart transplant candidacy & advanced HF referral ("I NEED HELP") and absolute vs reversible pulmonary hypertension (PVR >3–5 WU)',
    category: 'Heart failure',
    subcategory: 'Advanced heart failure, durable LVAD, and heart transplantation',
    learningObjective: 'Apply the "I NEED HELP" referral triggers for advanced heart failure (LVEF ≤35% with recurrent HFH, inotrope dependence, GDMT intolerance, end-organ dysfunction, escalating diuretics, peak VO2 ≤12–14 mL/kg/min) and recognize FIXED SEVERE PULMONARY HYPERTENSION (PVR >3–5 WU unresponsive to vasodilators/inotropes/LVAD unloading) as a major contraindication to orthotopic heart transplantation due to fatal acute donor RV failure.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '54-year-old man with Stage D HFrEF (LVEF 18%, peak VO2 10.4 mL/kg/min) undergoing heart transplant evaluation with PVR 6.4 WU unresponsive to IV nitroprusside.',
    medicalHistory: 'Dilated cardiomyopathy (LVEF 18%), 3 HF admissions in 6 months, intolerant of ARNI due to SBP 84 mmHg, peak VO2 10.4 mL/kg/min (RER 1.15); RHC shows mPAP 56 mmHg, PAWP 26 mmHg, CO 4.7 L/min, PVR 6.4 WU -> after IV nitroprusside + milrinone challenge, PAWP drops to 20 mmHg but PVR stays 5.6 WU and TPG stays 24 mmHg.',
    clinicalExamination: 'BP 86/56 mmHg, HR 96 bpm, cool extremities, elevated JVP.',
    clinicalVignette:
      'A 54-year-old man with Stage D dilated cardiomyopathy (LVEF 18%, 3 HF hospitalisations in 6 months, peak VO2 10.4 mL/kg/min at RER 1.15) is evaluated for orthotopic heart transplantation. Right heart catheterisation reveals mPAP 56 mmHg, PAWP 26 mmHg, TPG 30 mmHg, and PVR 6.4 WU. After an acute intravenous vasodilator and inotrope challenge (nitroprusside + milrinone), his PVR remains elevated at 5.6 WU (TPG 24 mmHg, PASP 68 mmHg). What is the clinical significance of this persistent PVR >5 WU and the BEST next strategy to achieve transplant eligibility?',
    investigations: [
      { label: 'CPET & RHC', value: 'Peak VO2 10.4 mL/kg/min (RER 1.15); RHC PVR 6.4 WU -> remains 5.6 WU (TPG 24 mmHg, PASP 68 mmHg) after acute vasodilator challenge', abnormal: true },
    ],
    options: [
      'Proceed directly to immediate orthotopic heart transplantation without pulmonary unloading because a healthy young donor RV adapts instantly to PVR 5.6 WU',
      'Declare him permanently ineligible for any advanced heart failure therapy and discharge on oral furosemide only',
      'Persistent PVR >5 WU (or TPG >15 mmHg / PASP >50–60 mmHg) refractory to acute vasodilators is a MAJOR CONTRAINDICATION to direct orthotopic heart transplantation because an unconditioned donor right ventricle suffers fatal acute RV failure upon implantation! Implant a durable continuous-flow LEFT VENTRICULAR ASSIST DEVICE (LVAD — e.g., HeartMate 3) as a "BRIDGE TO CANDIDACY" to chronically unload the LA/PAWP for 3–6 months, which reverses reactive pulmonary vascular remodelling and lowers PVR <3 WU in most patients, enabling safe subsequent heart transplantation!',
      'Initiate upfront high-dose bosentan plus epoprostenol without LVAD unloading while keeping PAWP at 26 mmHg',
      'Perform isolated surgical tricuspid annuloplasty alone to normalize PVR',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A classic advanced heart failure / transplant board scenario:\n1. CPET Transplant Listing Thresholds: Peak VO2 ≤12 mL/kg/min ON beta-blockers (or ≤14 mL/kg/min OFF beta-blockers, or <50% predicted in young/women/obese) with maximal effort (RER >1.05–1.10) — met here (10.4 mL/kg/min)! Note also the "I NEED HELP" mnemonic triggers for early advanced HF referral.\n2. FIXED PULMONARY HYPERTENSION CONTRAINDICATION: A normal donor right ventricle has thin walls adapted to PVR <1.5 WU; transplanting it into a recipient with fixed PVR >5 WU (or TPG >15 mmHg / PASP >50–60 mmHg) causes immediate catastrophic donor RV failure and perioperative death!\n3. BRIDGE TO CANDIDACY WITH DURABLE LVAD (HeartMate 3 — MOMENTUM 3): Chronically unloading the failing left ventricle and left atrium with a durable continuous-flow LVAD drops PAWP from 26 to <10 mmHg continuously for 3–6 months, inducing dramatic reverse pulmonary arteriolar remodelling that drops PVR below 3.0 WU in the majority of patients — converting them into safe, eligible heart transplant candidates!',
    incorrectOptionExplanations: {
      '0': 'Direct orthotopic transplantation into fixed PVR 5.6 WU causes lethal acute donor RV failure!',
      '1': 'Refractory acute vasodilator PVR frequently REVERSES after 3–6 months of chronic durable LVAD unloading ("bridge to candidacy") — declaring him permanently untreatable deprives a 54-year-old of life-saving therapy!',
      '3': 'Giving pulmonary arteriolar vasodilators (epoprostenol/ERAs) while PAWP is 26 mmHg causes severe flash pulmonary oedema and worsens left heart failure (Class III).',
      '4': 'Tricuspid repair does not unload the failing LV (LVEF 18%) or lower LA pressure/PVR.',
    },
    pathophysiology:
      'Sustained left atrial hypertension triggers medial hypertrophy and vasoconstriction of pulmonary arterioles (CpcPH); continuous mechanical LA decompression by an LVAD removes the upstream stimulus, allowing vascular reverse remodelling over months.',
    clinicalReasoning:
      'Stage D HFrEF (Peak VO2 10.4 ≤12) + Refractory PVR 5.6 WU (>5 WU / TPG >15) -> Contraindication to direct transplant (acute donor RV failure!) -> Implant durable LVAD (HeartMate 3) as BRIDGE TO CANDIDACY to chronically lower PVR <3 WU -> Re-cath -> Safe Heart Transplant!',
    clinicalManagementImplications:
      'Also remember MOMENTUM 3 & ARIES-HM3 LVAD pearls: The magnetically levitated centrifugal HeartMate 3 virtually eliminated pump thrombosis (vs HeartMate II), and ARIES-HM3 proved that omitting aspirin (warfarin INR 2–3 alone without aspirin!) reduced non-surgical bleeding by 34% without increasing thrombosis in HeartMate 3 recipients!',
    examinationPearl:
      'Heart Transplant & LVAD Pearls: CPET listing = Peak VO2 ≤12 (on BB) or ≤14 (off BB) at RER >1.05! Fixed PVR >5 WU / TPG >15 = Contraindication to direct transplant (donor RV failure!) -> Durable LVAD (HeartMate 3) "Bridge to Candidacy" drops PVR <3 WU in 3–6 mo! ARIES-HM3 = Warfarin alone (no aspirin!) cuts bleeding without thrombosis in HeartMate 3!',
    commonExaminationTrap:
      'Sending a patient with vasodilator-refractory PVR 5.6 WU straight to heart transplantation (fatal donor RV failure) or giving up without considering LVAD bridge-to-candidacy.',
    guidelineIds: [
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0758',
    batchId: 'phase-7a-batch-16',
    title: 'Hypertrophic cardiomyopathy (HCM) sudden death risk stratification: ESC HCM Risk-SCD vs ACC/AHA 2024 apical aneurysm & extensive LGE ≥15%',
    category: 'Cardiomyopathies',
    subcategory: 'HCM sudden cardiac death risk stratification and ICD indications',
    learningObjective: 'Apply the 2024 AHA/ACC HCM and 2023 ESC Cardiomyopathy Guidelines ICD risk modifiers: recognize that even when traditional ESC Risk-SCD score is intermediate (<6%), modern high-risk structural markers — specifically LV APICAL ANEURYSM, extensive LGE ≥15% of LV mass on CMR, and end-stage burned-out LVEF <50% — independently warrant primary-prevention ICD implantation (Class IIa).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '49-year-old man with non-obstructive mid-ventricular HCM, a 2.8 cm thin-walled LV apical aneurysm, and 22% LGE on CMR.',
    medicalHistory: 'No syncope, no family history of SCD, max wall thickness 19 mm, no resting/provoked LVOT gradient, no NSVT on 48 h Holter (5-year ESC HCM Risk-SCD score 2.6% — low); however, CMR demonstrates a 2.8 cm thin-walled dyskinetic LV apical aneurysm with 22% myocardial LGE mass (LVEF 56%).',
    clinicalExamination: 'BP 124/74 mmHg, HR 64 bpm, asymptomatic (NYHA I), normal examination.',
    clinicalVignette:
      'A 49-year-old asymptomatic man with mid-ventricular hypertrophic cardiomyopathy has no family history of sudden death, no syncope, maximum wall thickness 19 mm, no LVOT obstruction, and no NSVT on 48-hour Holter (calculated 5-year ESC HCM Risk-SCD score is 2.6%). However, contrast cardiac MRI reveals a 2.8 cm thin-walled dyskinetic LV apical aneurysm with dense contiguous scarring and extensive late gadolinium enhancement comprising 22% of total LV mass (LVEF 56%). Under the 2024 AHA/ACC HCM and 2023 ESC Cardiomyopathy Guidelines, what is the appropriate ICD and anticoagulation management?',
    investigations: [
      { label: 'Traditional Risk Score', value: '5-year ESC HCM Risk-SCD = 2.6% (no syncope, no FHx SCD, MWT 19 mm, no NSVT)', abnormal: false },
      { label: 'Cardiac MRI', value: '2.8 cm dyskinetic LV apical aneurysm + EXTENSIVE LGE = 22% of LV mass (≥15%), LVEF 56%', abnormal: true },
    ],
    options: [
      'Reassure without ICD implantation solely because his ESC HCM Risk-SCD calculator score is <4%',
      'Consider primary-prevention ICD implantation (Class IIa in 2024 AHA/ACC HCM & 2023 ESC Cardiomyopathies!) because BOTH an LV apical aneurysm AND extensive CMR LGE (≥15% of LV mass) are major independent sudden death risk markers NOT captured in the base ESC Risk-SCD equation — AND monitor closely for apical aneurysm thrombus (anticoagulate if thrombus forms or consider prophylactic OAC for large aneurysm!)',
      'Perform urgent alcohol septal ablation to eliminate the apical aneurysm',
      'Start mavacamten 15 mg daily to prevent ventricular fibrillation',
      'Prescribe prophylactic amiodarone instead of an ICD because amiodarone prevents SCD equally well in HCM',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'This question tests the single most important modern update across BOTH the 2024 AHA/ACC HCM and 2023 ESC Cardiomyopathy Guidelines: the classic 7-variable ESC HCM Risk-SCD calculator (age, max wall thickness, LA diameter, max LVOT gradient, FHx SCD, NSVT, unexplained syncope — ≥6% Class IIa ICD, 4–<6% Class IIb, <4% low) DOES NOT INCLUDE three potent modern structural SCD markers:\n1. LV APICAL ANEURYSM (thin-walled scarred apical pouch in mid-ventricular/apical HCM — carries ~5%/year arrhythmic/thromboembolic event rate!).\n2. EXTENSIVE LGE ≥15% of LV mass on cardiac MRI!\n3. Systolic dysfunction ("burned-out" HCM with LVEF <50%)!\nPresence of ANY of these three markers independently upgrades a patient to CLASS IIa (2024 AHA/ACC) / Class IIa–IIb (2023 ESC) primary-prevention ICD consideration EVEN IF the base ESC score is <4%! In addition, LV apical aneurysms carry a high risk of thromboembolic stroke (~1–2%/yr; contrast echo/CMR surveillance and OAC if thrombus develops — and ACC/AHA even considers OAC in large aneurysms!).',
    incorrectOptionExplanations: {
      '0': 'Blindly relying on the base 7-variable ESC score (<4%) misses LV apical aneurysm and extensive LGE (22% ≥15%), both major independent SCD predictors!',
      '2': 'He has NON-obstructive mid-ventricular HCM; alcohol septal ablation treats symptomatic basal subaortic LVOT obstruction (≥50 mmHg), not an apical aneurysm.',
      '3': 'Mavacamten is indicated for symptomatic OBSTRUCTIVE HCM, NOT non-obstructive HCM or SCD prevention.',
      '4': 'Amiodarone does NOT replace an ICD for primary/secondary SCD prevention in high-risk HCM (Class III to substitute drugs for ICD).',
    },
    pathophysiology:
      'Mid-ventricular muscular obliteration generates extreme apical systolic pressure and ischaemia, forming a thin fibrotic apical aneurysm whose dense scarred rim serves as a fixed macro-reentrant substrate for monomorphic VT/VF and mural thrombus.',
    clinicalReasoning:
      'Base ESC Risk-SCD 2.6% BUT CMR shows BOTH LV Apical Aneurysm (2.8 cm) AND Extensive LGE 22% (≥15%) -> High-risk structural SCD modifiers (2024 AHA/ACC & 2023 ESC) -> Primary-prevention ICD (Class IIa) + watch/anticoagulate for apical thrombus!',
    clinicalManagementImplications:
      'Also remember the classic HCM atrial fibrillation rule: ANY clinical AF in HCM mandates LIFELONG ORAL ANTICOAGULATION (DOAC preferred over VKA!) REGARDLESS of CHA2DS2-VA score (even if score = 0!) — Class I in both ESC and ACC/AHA!',
    examinationPearl:
      'HCM 3 High-Risk CMR/Echo SCD Modifiers (Outside Base ESC Score!): (1) LV APICAL ANEURYSM, (2) Extensive LGE ≥15% LV mass, (3) Burned-out LVEF <50% -> All independently support Primary-Prevention ICD (Class IIa)! Also: ANY AF in HCM -> Lifelong DOAC REGARDLESS of CHA2DS2-VA score (Class I)!',
    commonExaminationTrap:
      'Withholding an ICD in an HCM patient with a 2.8 cm apical aneurysm and 22% LGE solely because the base ESC Risk-SCD score is 2.6%.',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0759',
    batchId: 'phase-7a-batch-16',
    title: 'AL vs ATTR cardiac amyloidosis: mandatory AL exclusion BEFORE bone scintigraphy and disease-modifying therapies (tafamidis/acoramidis/vutrisiran)',
    category: 'Cardiomyopathies',
    subcategory: 'Cardiac amyloidosis diagnostic pathway and targeted therapy',
    learningObjective: 'Enforce the mandatory rule in cardiac amyloidosis diagnosis: ALWAYS perform ALL THREE monoclonal protein tests (serum free light chain [sFLC] kappa/lambda ratio + serum immunofixation + urine immunofixation — NEVER SPEP alone!) BEFORE interpreting a Grade 2–3 99mTc-PYP/DPD/HMDP scan as ATTR, because >20% of AL amyloidosis shows Grade 2–3 uptake; once ATTR is confirmed, initiate TTR stabilisers (tafamidis/acoramidis) or RNA silencer (vutrisiran) and AVOID digoxin/CCBs.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '71-year-old man with Grade 3 myocardial uptake on 99mTc-DPD bone scintigraphy AND an elevated lambda serum free light chain (kappa/lambda ratio 0.08).',
    medicalHistory: 'Rapidly progressive heart failure over 4 months, macroglossia, periorbital purpura, nephrotic-range proteinuria; 99mTc-DPD bone scan was ordered first and showed Grade 3 cardiac uptake; subsequent sFLC shows markedly elevated lambda light chains (480 mg/L, ratio 0.08) and positive IgG-lambda on serum immunofixation.',
    clinicalExamination: 'BP 98/60 mmHg, HR 94 bpm, periorbital ecchymoses, macroglossia, JVP 14 cm, marked leg oedema.',
    clinicalVignette:
      'A 71-year-old man presenting with rapidly progressive heart failure over 4 months, nephrotic proteinuria, macroglossia, and periorbital purpura underwent a 99mTc-DPD bone scintigraphy scan that showed Grade 3 intense myocardial uptake. However, monoclonal protein screening simultaneously returns a markedly elevated serum lambda free light chain (480 mg/L, kappa/lambda ratio 0.08) and positive IgG-lambda band on serum immunofixation. What is the MANDATORY NEXT diagnostic step before initiating amyloid-specific therapy?',
    investigations: [
      { label: '99mTc-DPD Scan', value: 'Grade 3 intense myocardial uptake on SPECT/planar imaging', abnormal: true },
      { label: 'Monoclonal Screen', value: 'Serum lambda FLC 480 mg/L (kappa/lambda ratio 0.08 — markedly abnormal!), IgG-lambda on immunofixation', abnormal: true },
    ],
    options: [
      'Start tafamidis immediately without biopsy because Grade 3 99mTc-DPD uptake has 100% specificity for ATTR amyloidosis regardless of light chains',
      'Perform URGENT TISSUE BIOPSY (fat pad/bone marrow, or directly endomyocardial biopsy if fat pad is negative!) with Congo red staining AND mass spectrometry / immunohistochemistry typing — NEVER diagnose non-biopsy ATTR when ANY monoclonal protein screen is abnormal because up to 20–40% of AL amyloidosis exhibits Grade 2–3 bone scan uptake, and untreated AL cardiac amyloidosis is rapidly fatal (requiring urgent haematology daratumumab-CyBorD plasma-cell clone therapy!)',
      'Repeat 99mTc-DPD scintigraphy in 6 months to see if uptake fades',
      'Start high-dose oral digoxin and verapamil for heart rate control',
      'Perform serum protein electrophoresis (SPEP) alone without immunofixation to exclude AL amyloidosis',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Non-biopsy diagnosis of ATTR cardiac amyloidosis using 99mTc-PYP/DPD/HMDP bone scintigraphy (Grade 2–3 myocardial uptake confirmed on SPECT!) has ~100% specificity ONLY IF AND ONLY IF ALL THREE MONOCLONAL PROTEIN TESTS ARE COMPLETELY NEGATIVE: (1) Serum Free Light Chain (sFLC) assay, (2) Serum Immunofixation Electrophoresis (SPIE), AND (3) Urine Immunofixation Electrophoresis (UPIE) — standard SPEP alone misses ~20–30% of AL cases! Because ~20–40% of AL amyloidosis patients ALSO display Grade 2–3 myocardial uptake on bone scans (AND ~20% of older ATTR patients have coexisting benign MGUS!), ANY abnormality in sFLC/SPIE/UPIE IMMEDIATELY INVALIDATES non-biopsy ATTR diagnosis and mandates URGENT HISTOLOGICAL BIOPSY + MASS SPECTROMETRY TYPING (endomyocardial biopsy if needed) + urgent haematology referral! Missing AL amyloidosis (macroglossia, periorbital purpura, nephrotic proteinuria, rapid decline!) by treating with tafamidis is FATAL within months — AL requires immediate anti-plasma-cell therapy (Daratumumab + CyBorD — ANDROMEDA trial)!',
    incorrectOptionExplanations: {
      '0': 'Grade 3 bone tracer uptake has ~100% specificity for ATTR ONLY AFTER excluding monoclonal protein (sFLC, SPIE, UPIE); ~20–40% of AL amyloidosis shows Grade 2–3 uptake, and tafamidis is completely useless in AL!',
      '2': 'Untreated advanced AL cardiac amyloidosis carries a median survival of <6 months — waiting 6 months is fatal.',
      '3': 'Both DIGOXIN (binds directly to amyloid fibrils -> severe local toxicity!) and NON-DHP CCBs (verapamil/diltiazem -> profound negative inotropy/vasodilation/shock!) are classically CONTRAINDICATED/AVOIDED in cardiac amyloidosis!',
      '4': 'Standard SPEP/UPEP lacks sensitivity and misses up to 30% of AL amyloidosis — immunofixation (SPIE + UPIE) PLUS sFLC assay are ALL THREE mandatory!',
    },
    pathophysiology:
      'Clonal bone marrow plasma cells secrete cardiotoxic misfolded immunoglobulin light chains (AL) that directly injure cardiomyocytes and cause microcalcifications capable of binding 99mTc bone tracers.',
    clinicalReasoning:
      'Grade 3 99mTc-DPD uptake + ABNORMAL lambda sFLC (ratio 0.08) + IgG-lambda + macroglossia/periorbital purpura -> CANNOT diagnose non-biopsy ATTR! Mandatory URGENT BIOPSY (fat pad/BM/EMB) + Mass Spectrometry typing -> Urgent Daratumumab-CyBorD if AL!',
    clinicalManagementImplications:
      'Once true ATTR IS confirmed (negative AL screen + Grade 2–3 SPECT uptake, OR biopsy-proven ATTR), always perform TTR gene sequencing (even in octogenarians, to identify hereditary ATTRv for family screening!) and initiate TTR-directed disease-modifying therapy (tafamidis [ATTR-ACT], acoramidis [ATTRibute-CM], or vutrisiran [HELIOS-B])!',
    examinationPearl:
      'Cardiac Amyloidosis Lethal Board Trap: Grade 2–3 99mTc-PYP/DPD ONLY diagnoses ATTR if ALL THREE AL tests are negative (sFLC + SPIE + UPIE — NEVER SPEP alone)! ANY monoclonal abnormality -> MANDATORY BIOPSY + Mass Spec Typing (up to 40% of AL has Grade 2–3 PYP uptake)! Avoid Digoxin & Verapamil/Diltiazem in amyloidosis!',
    commonExaminationTrap:
      'Diagnosing ATTR cardiac amyloidosis from a Grade 3 PYP/DPD scan without acting on abnormal serum free light chains / immunofixation.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'asnc-scmr-2019-amyloidosis-imaging', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0760',
    batchId: 'phase-7a-batch-16',
    title: 'Cardiac iron overload (haemochromatosis / beta-thalassaemia major): CMR T2* <10 ms high HF risk and chelation/phlebotomy',
    category: 'Cardiomyopathies',
    subcategory: 'Infiltrative and metabolic cardiomyopathies (iron overload)',
    learningObjective: 'Interpret myocardial T2* cardiac MRI in iron overload (normal >20 ms; mild-to-moderate iron loading 10–20 ms; SEVERE iron overload <10 ms carrying very high risk of imminent heart failure/arrhythmias!) and initiate intensive iron chelation (deferiprone + deferoxamine/deferasirox in transfusion-dependent thalassaemia; therapeutic phlebotomy in HFE hereditary haemochromatosis).',
    difficulty: 'Advanced',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '26-year-old man with transfusion-dependent beta-thalassaemia major presenting with mild exertional fatigue and a myocardial T2* of 7.2 ms.',
    medicalHistory: 'Monthly red cell transfusions since childhood, poor adherence to oral deferasirox; serum ferritin 4,100 µg/L; resting TTE shows preserved LVEF 56% (normal!); however, 1.5T CMR reveals myocardial T2* = 7.2 ms (and markedly low native T1 720 ms).',
    clinicalExamination: 'BP 114/68 mmHg, HR 82 bpm, bronze skin hue, hepatomegaly, clear lungs.',
    clinicalVignette:
      'A 26-year-old man with transfusion-dependent beta-thalassaemia major and poor chelation adherence undergoes surveillance 1.5T cardiac MRI. Although his resting LVEF on echocardiography is still preserved at 56%, his myocardial septal T2* relaxation time measures 7.2 ms (normal >20 ms) and his native T1 is markedly reduced at 720 ms. How should this T2* value be interpreted and managed?',
    investigations: [
      { label: '1.5T Cardiac MRI', value: 'Myocardial T2* = 7.2 ms (<10 ms = SEVERE cardiac iron overload!), low native T1 720 ms, LVEF 56%', abnormal: true },
      { label: 'Labs', value: 'Serum ferritin 4,100 µg/L', abnormal: true },
    ],
    options: [
      'Reassure without changing therapy because LVEF is still 56% and heart failure never develops while LVEF >50%',
      'Perform weekly therapeutic phlebotomy of 500 mL whole blood to remove myocardial iron',
      'SEVERE myocardial iron overload (T2* <10 ms carries a >40–50% 1-year risk of acute decompensated heart failure and lethal arrhythmias EVEN BEFORE LVEF drops!); IMMEDIATELY intensify iron chelation (e.g., combination deferiprone [superior myocardial iron penetration!] PLUS deferoxamine or optimized deferasirox) with close arrhythmia/HF surveillance and repeat CMR T2* in 6 months!',
      'Diagnose Anderson-Fabry disease because native T1 is reduced and start agalsidase beta',
      'Start high-dose oral vitamin C 2 g/day monotherapy to mobilize myocardial iron rapidly',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Myocardial T2* mapping on 1.5T CMR is the universal gold standard for quantifying cardiac iron deposition (serum ferritin and liver iron correlate poorly with cardiac iron!). Memorize the exact T2* thresholds:\n- T2* >20 ms = Normal (no significant cardiac iron).\n- T2* 10–20 ms = Mild-to-moderate cardiac iron overload (optimize chelation).\n- T2* <10 ms (HERE 7.2 ms!) = SEVERE cardiac iron overload carrying an imminent ~47% 1-year risk of acute heart failure and malignant arrhythmias EVEN WHILE RESTING LVEF IS STILL NORMAL (56%) — waiting for LVEF to fall is often too late!\nIn transfusion-dependent beta-thalassaemia major (unlike HFE hereditary haemochromatosis where phlebotomy is used!), phlebotomy is IMPOSSIBLE because the patient is severely anaemic -> IMMEDIATELY escalate to intensive COMBINATION IRON CHELATION (specifically DEFERIPRONE [small lipophilic oral chelator with the highest myocardial iron clearance! Watch for agranulocytosis/weekly CBC!] PLUS parenteral deferoxamine or deferasirox), which completely reverses cardiac iron and restores T2* >20 ms!',
    incorrectOptionExplanations: {
      '0': 'LVEF stays deceptively normal until late catastrophic decompensation; T2* <10 ms predicts imminent HF within 1 year and mandates immediate intensive chelation.',
      '1': 'Therapeutic phlebotomy is for HFE hereditary haemochromatosis (non-anaemic!), NOT transfusion-dependent beta-thalassaemia major!',
      '3': 'Anderson-Fabry disease lowers native T1 WITHOUT shortening T2* (<20 ms); profoundly shortened T2* (7.2 ms) is pathognomonic for paramagnetic iron overload!',
      '4': 'High-dose vitamin C without chelation mobilizes toxic free labile iron (Fenton free radicals) and can precipitate FATAL acute fulminant iron-overload heart failure and arrhythmias!',
    },
    pathophysiology:
      'Paramagnetic intracellular hemosiderin/ferritin iron disrupts local magnetic field homogeneity, causing rapid T2* signal decay (<10 ms) and generating reactive oxygen species that impair calcium cycling and mitochondrial energetics.',
    clinicalReasoning:
      'Beta-thalassaemia major + LVEF 56% + CMR T2* 7.2 ms (<10 ms) -> SEVERE cardiac iron overload (imminent HF risk!) -> Immediate intensive combination chelation (DEFERIPRONE + deferoxamine/deferasirox; NEVER phlebotomy in thalassaemia, NEVER high-dose vitamin C monotherapy)!',
    clinicalManagementImplications:
      'Compare T1 vs T2* cleanly: Low native T1 + NORMAL T2* (>20 ms) = Anderson-Fabry disease; Low native T1 + SHORTENED T2* (<20 ms) = Cardiac Iron Overload!',
    examinationPearl:
      'Cardiac Iron Overload CMR T2* Cutoffs: >20 ms = Normal | 10–20 ms = Moderate | <10 ms = SEVERE (imminent HF/SCD EVEN IF LVEF IS NORMAL!)! Thalassaemia Rx = Intensive chelation (DEFERIPRONE best for cardiac iron — watch agranulocytosis!) + Deferoxamine! HFE Haemochromatosis Rx = Phlebotomy! NEVER give high-dose Vitamin C alone (free-radical cardiac arrest)!',
    commonExaminationTrap:
      'Waiting for LVEF to drop before intensifying chelation when T2* is <10 ms, or prescribing phlebotomy to a transfusion-dependent thalassaemia patient.',
    guidelineIds: [
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0761',
    batchId: 'phase-7a-batch-16',
    title: 'Wide-complex regular tachycardia differentiation (Brugada / Vereckei aVR criteria): VT vs SVT with aberrancy',
    category: 'Arrhythmias',
    subcategory: 'Wide-complex tachycardia (WCT) ECG diagnosis',
    learningObjective: 'Apply clinical and ECG algorithms (Brugada criteria, Vereckei aVR algorithm, AV dissociation, capture/fusion beats, extreme northwest axis, precordial concordance) to diagnose ventricular tachycardia (VT) over SVT with aberrancy — remembering that in a patient with prior MI/structural heart disease, >90–95% of regular WCTs are VT and IV verapamil/diltiazem is strictly lethal!',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '71-year-old man with prior inferior MI presenting with a haemodynamically stable regular wide-complex tachycardia at 168 bpm.',
    medicalHistory: 'Prior inferior MI 6 years ago (LVEF 42%); presents with 45 minutes of palpitations and mild dyspnoea; BP 112/70 mmHg (stable).',
    clinicalExamination: 'BP 112/70 mmHg, HR 168 bpm (regular), intermittent cannon a-waves in neck veins, variable S1 intensity.',
    clinicalVignette:
      'A 71-year-old man with a history of prior inferior myocardial infarction (LVEF 42%) presents with 45 minutes of palpitations. He is alert with BP 112/70 mmHg. His 12-lead ECG reveals a regular wide-complex tachycardia (QRS 175 ms) at 168 bpm with an extreme "northwest" QRS axis (−130°), positive concordance across all precordial leads (monophasic R waves in V1–V6), an initial dominant R wave in lead aVR, and intermittent dissociated P waves with an occasional narrow capture beat. What is the definitive ECG diagnosis and appropriate immediate management?',
    investigations: [
      { label: '12-Lead ECG', value: 'Regular WCT 168 bpm, QRS 175 ms, northwest axis −130°, positive concordance V1–V6, initial dominant R in aVR, AV dissociation + capture beat', abnormal: true },
    ],
    options: [
      'Supraventricular tachycardia (AVNRT) with RBBB aberrancy; administer IV verapamil 10 mg bolus',
      'Atrial flutter with 2:1 conduction and bifascicular block; administer IV diltiazem 20 mg bolus',
      'Antidromic AVRT; start oral digoxin',
      'Monomorphic Ventricular Tachycardia (proven by AV dissociation, capture beat, northwest axis, precordial positive concordance, initial dominant R in aVR, AND prior MI history!) — treat with synchronized DC cardioversion (preferred/Class I if any concern or procedural sedation available) OR IV procainamide (Class IIa — superior to amiodarone in PROCAMIO for haemodynamically stable monomorphic VT without severe HF!) or IV amiodarone, while STRICTLY AVOIDING verapamil/diltiazem!',
      'Sinus tachycardia with hyperkalaemia; administer IV atropine',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Every single high-specificity hallmark of VENTRICULAR TACHYCARDIA is present simultaneously:\n1. Clinical Bayes rule: Regular WCT + Prior MI / Structural Heart Disease = >90–95% probability of VT BEFORE even reading the ECG! (And haemodynamic stability NEVER rules out VT!)\n2. Pathognomonic VT Features (~100% specificity!): AV DISSOCIATION (seen clinically as intermittent cannon a-waves & variable S1 intensity, and on ECG as dissociated P waves!) and CAPTURE / FUSION beats!\n3. Brugada & Vereckei aVR Criteria: Absence of RS complexes across V1–V6 (positive concordance V1–V6), RS interval >100 ms, extreme "northwest" (no-man\'s-land, −90° to ±180°) QRS axis, and initial dominant R wave in lead aVR (Vereckei Step 1)!\nManagement (2022 ESC VA/SCD Guidelines): Synchronized DC cardioversion is Class I (always safe & definitive when sedated, mandatory if unstable!). For truly stable monomorphic VT, IV PROCAINAMIDE (Class IIa — beat IV amiodarone in PROCAMIO with higher 40-min termination [67% vs 38%] and fewer adverse events in non-severe-HF patients!) or IV amiodarone (preferred if severe HFrEF/LVEF <30–35% or active ischaemia). NEVER give IV verapamil/diltiazem to undifferentiated WCT (causes lethal hypotension/VF)!',
    incorrectOptionExplanations: {
      '0': 'Giving IV verapamil to scar-related VT causes profound negative inotropy, systemic vasodilation, and cardiac arrest (Class III!).',
      '1': 'AV dissociation, capture beat, northwest axis, positive concordance, and initial R in aVR definitively exclude atrial flutter with aberrancy; diltiazem is similarly dangerous.',
      '2': 'Antidromic AVRT has 1:1 VA relationship (no AV dissociation, no capture beats!) and occurs in younger WPW patients, not a 71-year-old with prior MI scar.',
      '4': 'Sinus tachycardia does not exhibit AV dissociation, capture beats, or northwest axis at 168 bpm.',
    },
    pathophysiology:
      'Macro-reentrant impulse propagation around healed inferior infarct scar exits from ventricular myocardium rather than the His-Purkinje tree, producing slow initial QRS activation (initial R in aVR, wide QRS, northwest axis) independent of atrial depolarisation (AV dissociation).',
    clinicalReasoning:
      'Prior MI + Regular WCT + AV dissociation + capture beat + northwest axis + positive concordance + initial R in aVR = Definite Scar-Related Monomorphic VT -> Synchronized DC cardioversion (or IV Procainamide [PROCAMIO] / Amiodarone)! NEVER verapamil/diltiazem!',
    clinicalManagementImplications:
      'Remember that haemodynamic stability (BP 112/70 mmHg) NEVER excludes VT — many patients with scar-related VT at 150–170 bpm walk into the emergency department comfortably!',
    examinationPearl:
      'Regular WCT = VT Until Proven Otherwise! >90% VT if prior MI! Pathognomonic VT Signs: AV Dissociation (cannon a-waves, variable S1), Capture/Fusion beats, Precordial Concordance, Northwest Axis (−90° to ±180°), Initial R in aVR (Vereckei)! Stable VT Drug = IV PROCAINAMIDE (beats amiodarone in PROCAMIO unless severe HF/MI -> IV Amiodarone) or Sync DC Cardioversion! NEVER Verapamil/Diltiazem!',
    commonExaminationTrap:
      'Assuming a wide-complex tachycardia is SVT with aberrancy because the patient is normotensive and comfortable, then giving IV verapamil/diltiazem.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0762',
    batchId: 'phase-7a-batch-16',
    title: 'Subclinical atrial fibrillation (AHRE / device-detected AF): NOAH-AFNET 6 & ARTESiA trial evidence and anticoagulation balance',
    category: 'Arrhythmias',
    subcategory: 'Device-detected subclinical atrial fibrillation (AHRE)',
    learningObjective: 'Interpret NOAH-AFNET 6 (edoxaban — stopped early, bleeding harm without significant stroke benefit) and ARTESiA (apixaban — reduced stroke/SE by 37% [0.78% vs 1.24%/yr] at the cost of +80% major bleeding [1.71% vs 0.94%/yr], with greatest net benefit in CHA2DS2-VASc >4!) under the 2024 ESC AF Guidelines (Class IIb individualized OAC for high stroke-risk / low bleeding-risk subclinical AF).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '76-year-old woman with a dual-chamber pacemaker showing a single asymptomatic 4-hour atrial high-rate episode (AHRE) and CHA2DS2-VA score 5.',
    medicalHistory: 'Prior ischaemic stroke 3 years ago, hypertension, diabetes (CHA2DS2-VA 5), NO history of major bleeding; routine pacemaker download detects an asymptomatic 4-hour atrial high-rate episode (190 bpm) confirmed on intracardiac electrogram as atrial fibrillation (NO surface ECG documentation of clinical AF).',
    clinicalExamination: 'BP 128/74 mmHg, HR 66 bpm (sinus rhythm), asymptomatic.',
    clinicalVignette:
      'A 76-year-old woman with a dual-chamber pacemaker (prior ischaemic stroke, hypertension, diabetes — CHA2DS2-VA score 5, low bleeding risk) has an asymptomatic 4-hour atrial high-rate episode (AHRE, confirmed on intracardiac EGM as subclinical AF) detected on device interrogation, with no clinical surface-ECG AF ever documented. Synthesizing NOAH-AFNET 6, ARTESiA, and the 2024 ESC Atrial Fibrillation Guidelines, how should anticoagulation be approached?',
    investigations: [
      { label: 'Pacemaker Interrogation', value: 'Asymptomatic 4-hour subclinical AF (AHRE confirmed on EGM); NO surface ECG AF; CHA2DS2-VA = 5 (prior stroke), low bleeding risk', abnormal: true },
    ],
    options: [
      'Subclinical device-detected AF carries the exact same Class I universal OAC mandate as clinical surface-ECG AF regardless of bleeding risk or CHA2DS2-VA score',
      'Anticoagulation is strictly Class III contraindicated in ALL device-detected subclinical AF regardless of stroke risk',
      'Subclinical device-detected AF carries a LOWER annual stroke rate (~1%/yr) than clinical AF; across ARTESiA (apixaban reduced stroke/SE by 37% but increased major bleeding by 80%) and NOAH-AFNET 6 (edoxaban increased bleeding without significant MACE reduction), 2024 ESC AF Guidelines recommend INDIVIDUALIZED DOAC consideration (Class IIb) specifically in patients with HIGH ischaemic stroke risk (e.g., prior stroke / CHA2DS2-VASc >4, as in this patient!) and ABSENCE of high bleeding risk — alongside close monitoring for progression to clinical AF!',
      'Start dual antiplatelet therapy (aspirin plus clopidogrel) instead of a DOAC',
      'Perform immediate surgical left atrial appendage amputation for a single 4-hour AHRE',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A quintessential modern arrhythmia exam topic integrating NOAH-AFNET 6 (edoxaban vs placebo) and ARTESiA (apixaban vs aspirin) into the 2024 ESC Atrial Fibrillation Guidelines:\n1. First verify true atrial arrhythmia on the intracardiac EGM (excluding far-field R-wave oversensing/noise!) and look for surface-ECG clinical AF.\n2. Subclinical device-detected AF (AHREs lasting 6 min to 24 h) carries a MUCH LOWER baseline annual stroke risk (~1.0–1.2%/year) than overt clinical AF (~3–5%/year)!\n3. Trial Synthesis: NOAH-AFNET 6 was halted early for futility + increased major bleeding with edoxaban, while ARTESiA (4,012 patients) showed apixaban significantly cut stroke/systemic embolism by 37% (0.78% vs 1.24%/yr, especially disabling/fatal strokes!) at the expense of increased non-fatal major bleeding (1.71% vs 0.94%/yr) — with subgroup analysis proving clear net clinical benefit in the HIGHEST stroke-risk tier (CHA2DS2-VASc >4 or prior stroke, like this patient!).\n4. 2024 ESC AF Guideline Recommendation: DOAC therapy MAY BE CONSIDERED (Class IIb, Level B) in selected patients with device-detected subclinical AF who have ELEVATED ischaemic stroke risk (prior stroke / high CHA2DS2-VA) AND NO high bleeding risk, recognizing that episodes ≥24 hours or progression to surface-ECG clinical AF shift to standard Class I OAC!',
    incorrectOptionExplanations: {
      '0': 'Unlike clinical surface-ECG AF (Class I OAC at CHA2DS2-VA ≥2), device-detected subclinical AF (<24 h) is Class IIb individualized based on stroke-vs-bleeding trade-off (NOAH-AFNET 6 / ARTESiA).',
      '1': 'ARTESiA proved apixaban significantly reduced disabling/fatal strokes in high-risk subclinical AF (especially CHA2DS2-VASc >4 / prior stroke) — it is NOT Class III contraindicated.',
      '3': 'Antiplatelet therapy is inferior to DOACs for AF stroke prevention and still causes major bleeding.',
      '4': 'Surgical LAA exclusion is not indicated for an isolated 4-hour device-detected AHRE.',
    },
    pathophysiology:
      'Brief asymptomatic atrial fibrillatory episodes cause transient left atrial appendage stasis with lower absolute thromboembolic risk than sustained clinical AF, shifting the risk-benefit tipping point toward patients with high baseline stroke risk (prior stroke / CHA2DS2-VA ≥4–5).',
    clinicalReasoning:
      'Pacemaker 4-h subclinical AF (confirmed on EGM) + Prior stroke (CHA2DS2-VA 5) + Low bleeding risk -> ARTESiA & NOAH-AFNET 6 -> 2024 ESC Class IIb individualized DOAC (strongest net benefit when CHA2DS2-VASc >4 / prior stroke & low bleed risk)!',
    clinicalManagementImplications:
      'Always remember that subclinical AF episodes lasting ≥24 hours carry markedly higher stroke risk (approaching clinical AF) and warrant much stronger consideration of full DOAC therapy (2023 ACC/AHA Class IIa for ≥24 h + CHA2DS2-VASc ≥2)!',
    examinationPearl:
      'Subclinical Device-Detected AF (AHRE) Rules (NOAH-AFNET 6 / ARTESiA / 2024 ESC): Much lower baseline stroke rate (~1%/yr) than clinical AF -> ARTESiA: Apixaban ↓stroke 37% but ↑major bleeding 80%! 2024 ESC = Class IIb DOAC for HIGH stroke risk (especially CHA2DS2-VASc >4 / prior stroke) + LOW bleeding risk! Always confirm true AF on EGM first!',
    commonExaminationTrap:
      'Treating a brief 10-minute AHRE identically to Class I clinical AF in a low-risk/high-bleeding patient, or conversely ignoring ARTESiA in a prior-stroke CHA2DS2-VA 5 patient.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0763',
    batchId: 'phase-7a-batch-16',
    title: 'Idiopathic outflow tract PVCs and PVC-induced cardiomyopathy: burden threshold (>10–20%) and Class I catheter ablation',
    category: 'Arrhythmias',
    subcategory: 'Ventricular ectopy and PVC-induced cardiomyopathy',
    learningObjective: 'Recognize PVC-induced cardiomyopathy (high monomorphic PVC burden >10%, especially >15–20% on 24 h Holter, classically RVOT origin showing LBBB + inferior axis [positive II/III/aVF], wide QRS, or epicardial origin, causing reversible LV systolic dysfunction!) and treat with CATHETER ABLATION (Class I, Level C/B in 2022 ESC VA/SCD) to restore normal LVEF.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '52-year-old man with newly reduced LVEF (38%), normal coronary arteries, no scar on CMR, and a 28% burden of monomorphic RVOT PVCs.',
    medicalHistory: '6 months of fatigue and mild dyspnoea; normal coronary angiogram, CMR shows LVEF 38% with ZERO late gadolinium enhancement (no scar); 7-day Holter reveals a 28% burden of monomorphic PVCs with LBBB morphology (negative V1), inferior axis (tall R in II, III, aVF), and precordial transition at V4 (classic RVOT origin).',
    clinicalExamination: 'BP 122/74 mmHg, HR 72 bpm (frequent bigeminy), mild fatigue, clear lungs.',
    clinicalVignette:
      'A 52-year-old man presents with 6 months of fatigue and newly reduced LVEF (38%). Coronary angiography is normal, and cardiac MRI confirms ZERO myocardial scar (no LGE). A 7-day Holter monitor demonstrates a 28% daily burden of monomorphic PVCs displaying LBBB morphology (negative in V1), inferior axis (tall upright R waves in II, III, aVF), and precordial R/S transition in V4 (classic RVOT origin). Under the 2022 ESC Ventricular Arrhythmia / SCD Guidelines, what is the Class I definitive treatment most likely to normalize his LVEF?',
    investigations: [
      { label: 'Holter & ECG Morphology', value: '28% monomorphic PVC burden (>10–20% threshold); LBBB + inferior axis + V4 transition (classic RVOT origin)', abnormal: true },
      { label: 'CMR', value: 'LVEF 38%, ZERO LGE scar (highly reversible PVC-induced cardiomyopathy)', abnormal: true },
    ],
    options: [
      'Implant a primary-prevention ICD immediately without attempting PVC suppression',
      'Start oral flecainide 100 mg twice daily despite LVEF 38%',
      'Perform catheter ablation of the predominant monomorphic RVOT PVC focus (Class I, Level C in 2022 ESC VA/SCD for suspected PVC-induced cardiomyopathy — >85–90% acute success and full LVEF recovery in the majority when CMR shows no scar!) alongside temporary HFrEF GDMT',
      'Reassure that PVCs are always benign regardless of daily burden and require zero treatment',
      'Start lifelong oral amiodarone 400 mg daily as first-line therapy in a 52-year-old over curative RVOT ablation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A high daily burden of monomorphic PVCs (typically >10%, especially >15–24% of total beats!) causes reversible ventricular dyssynchrony and abnormal calcium handling leading to PVC-INDUCED CARDIOMYOPATHY! Notice two high-yield ECG & CMR clues in this case:\n1. Classic RVOT PVC Localization: LBBB pattern (negative in V1) + INFERIOR AXIS (tall positive R waves in II, III, aVF — depolarising from superior outflow tract downward!) + LATE precordial transition (≥V3–V4 = RVOT; early transition V1–V2 = LVOT/aortic cusps!).\n2. Absence of LGE on CMR: Predicts near-complete LVEF normalization after eliminating the PVCs!\nUnder the 2022 ESC VA/SCD Guidelines, CATHETER ABLATION is CLASS I, LEVEL C recommended as first-line definitive therapy for cardiomyopathy suspected to be caused by frequent, predominantly monomorphic PVCs (AND Class I for symptomatic idiopathic RVOT/fascicular PVCs!) — offering ~90% curative elimination without lifelong amiodarone organ toxicity or unnecessary ICD implantation!',
    incorrectOptionExplanations: {
      '0': 'Implanting a permanent ICD before curing reversible PVC-induced cardiomyopathy (LVEF 38%, zero scar) is inappropriate; once PVCs are ablated, LVEF typically normalizes >55% within 3–6 months!',
      '1': 'Flecainide is generally avoided/contraindicated in HFrEF (LVEF 38%) due to proarrhythmia/negative inotropy — catheter ablation is far safer and curative.',
      '3': 'While low-burden (<5–10%) asymptomatic PVCs in a normal heart are benign, a 28% PVC burden with LVEF 38% causes progressive heart failure and requires curative ablation.',
      '4': 'Long-term high-dose amiodarone in a 52-year-old carries severe thyroid/pulmonary/hepatic toxicity and is vastly inferior to curative RVOT catheter ablation (Class I).',
    },
    pathophysiology:
      'Frequent ectopic ventricular depolarisations (>15–20% of beats) induce chronic eccentric dyssynchrony, T-tubule remodelling, and reversible calcium-handling depression without permanent myocyte necrosis (absence of LGE).',
    clinicalReasoning:
      'LVEF 38% + Normal coronaries + ZERO CMR LGE + 28% monomorphic RVOT PVCs (LBBB + inferior axis + V4 transition) = PVC-Induced Cardiomyopathy -> First-line CATHETER ABLATION (2022 ESC Class I)!',
    clinicalManagementImplications:
      'Note that asymptomatic patients with >10–20% PVC burden and NORMAL LVEF should undergo serial echocardiography every 6–12 months (and ablation is Class IIa if burden >20% even with normal LVEF to prevent future cardiomyopathy!).',
    examinationPearl:
      'PVC-Induced Cardiomyopathy (2022 ESC VA/SCD): Risk starts at >10% PVC burden (high risk >15–20%)! RVOT ECG = LBBB (neg V1) + Inferior Axis (pos II/III/aVF) + Late transition (≥V3–V4)! [Early transition V1–V2 = LVOT!] Absent CMR LGE predicts full LVEF recovery -> First-line CATHETER ABLATION (Class I)!',
    commonExaminationTrap:
      'Implanting an ICD or prescribing long-term amiodarone/flecainide instead of curative RVOT catheter ablation for a 28% monomorphic PVC cardiomyopathy with zero scar.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'cmr'],
  }),
];
