/**
 * Phase 7A General Cardiology Question Bank — Batch 11A (GC-0501 to GC-0513)
 * Categories: Acute coronary syndromes (4), Chronic coronary syndromes (3),
 * Heart failure (2), Cardiomyopathies (4).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_11A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0501',
    batchId: 'phase-7a-batch-11',
    title: 'Spontaneous coronary artery dissection (SCAD): conservative management versus PCI',
    category: 'Acute coronary syndromes',
    subcategory: 'Spontaneous coronary artery dissection (SCAD)',
    learningObjective: 'Recognize angiographic Type 2 SCAD in a young woman without atherosclerotic risk factors and choose conservative medical management over routine PCI when haemodynamically stable with TIMI 3 flow.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '41-year-old woman presenting with NSTEMI after severe emotional stress.',
    medicalHistory: 'History of migraine headaches; non-smoker, normotensive, normal lipids, no diabetes.',
    clinicalExamination: 'BP 118/72 mmHg, HR 70 bpm, chest pain now resolved, clear lung fields.',
    clinicalVignette:
      'A 41-year-old woman with no traditional cardiovascular risk factors presents with chest pain and high-sensitivity troponin I of 1,850 ng/L. Urgent coronary angiography shows normal left main, circumflex, and right coronary arteries, with a long (45 mm), smooth, diffuse tubular luminal narrowing in the mid-to-distal LAD with abrupt calibre return distally and preserved TIMI 3 flow (Saw Type 2A SCAD). Her chest pain has completely resolved and she is haemodynamically stable without ventricular arrhythmias. What is the most appropriate management strategy?',
    investigations: [
      { label: 'Coronary Angiography', value: 'Mid-to-distal LAD smooth 45 mm tubular narrowing, TIMI 3 flow, normal remaining vessels (Type 2A SCAD)', abnormal: true },
    ],
    options: [
      'Conservative medical management with beta-blocker therapy, blood pressure control, inpatient telemetry monitoring for 3–5 days, and screening for fibromuscular dysplasia, reserving PCI strictly for ongoing ischaemia, left main involvement, or haemodynamic instability',
      'Immediate multivessel intravascular ultrasound and long overlapping drug-eluting stenting across the entire 45 mm LAD segment',
      'Intravenous tenecteplase thrombolysis to dissolve intramural haematoma',
      'Urgent single-vessel LIMA-to-LAD coronary artery bypass grafting',
      'Triple antithrombotic therapy with aspirin, ticagrelor, and therapeutic enoxaparin for 30 days',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In haemodynamically stable patients with SCAD and preserved distal perfusion (TIMI 3 flow) without left main/proximal high-risk occlusion or ongoing ischaemia, conservative management is strongly preferred because >80–90% of dissected vessels heal spontaneously within weeks to months. PCI in SCAD carries high technical failure rates and risks iatrogenic propagation of the intramural haematoma and abrupt vessel closure. Beta-blockers reduce recurrent SCAD risk, thrombolysis is contraindicated (worsens intramural bleeding), and cross-sectional CT/MR angiography from brain to pelvis should screen for underlying fibromuscular dysplasia (FMD).',
    incorrectOptionExplanations: {
      '1': 'Routine PCI in stable SCAD with TIMI 3 flow causes wire passage into the false lumen and longitudinal haematoma propagation.',
      '2': 'Thrombolysis is strictly contraindicated in SCAD because it expands the intramural haematoma and precipitates coronary rupture or tamponade.',
      '3': 'CABG is reserved for left main or proximal multivessel SCAD with refractory ischaemia/instability; grafts frequently fail late once the native vessel heals.',
      '4': 'Full therapeutic anticoagulation is avoided once SCAD is confirmed without an independent indication, as it may worsen intramural haemorrhage.',
    },
    pathophysiology:
      'Intimal tear or spontaneous rupture of vasa vasorum creates an intramural haematoma within the tunica media that compresses the true arterial lumen, frequently associated with fibromuscular dysplasia and arterial wall fragility.',
    clinicalReasoning:
      'Young woman + migraine + diffuse smooth mid-distal LAD narrowing + TIMI 3 flow + stable -> Type 2A SCAD -> conservative therapy (beta-blocker, BP control, FMD screen); avoid PCI/thrombolysis.',
    clinicalManagementImplications:
      'Observe inpatient 3–5 days for early haematoma extension, treat hypertension aggressively, prescribe beta-blocker, and perform brain-to-pelvis CTA/MRA for FMD.',
    examinationPearl:
      'SCAD Management Rule: Stable + TIMI 3 flow + non-LM -> CONSERVATIVE therapy (>85% heal spontaneously)! PCI risks haematoma propagation; thrombolysis is CONTRAINDICATED; screen for FMD!',
    commonExaminationTrap:
      'Treating SCAD with aggressive PCI or systemic thrombolysis as if it were atherosclerotic plaque rupture.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0502',
    batchId: 'phase-7a-batch-11',
    title: 'Post-MI left ventricular free-wall rupture versus papillary muscle rupture',
    category: 'Acute coronary syndromes',
    subcategory: 'Mechanical complications of acute myocardial infarction',
    learningObjective: 'Differentiate acute posteromedial papillary muscle rupture from LV free-wall rupture and ventricular septal rupture by timing, murmur, haemodynamics, and bedside echocardiography.',
    difficulty: 'Foundation',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '73-year-old woman 4 days after a late-presenting inferior STEMI.',
    medicalHistory: 'Presented 18 hours after symptom onset with occluded distal RCA; initially stabilized after delayed PCI.',
    clinicalExamination: 'BP 76/48 mmHg, HR 128 bpm, SpO2 84% on high-flow oxygen, diffuse bilateral alveolar crackles, soft early systolic murmur at the apex without a palpable thrill.',
    clinicalVignette:
      'Four days after a late-presenting inferior STEMI, a 73-year-old woman abruptly develops fulminant pulmonary oedema and cardiogenic shock (BP 76/48 mmHg). Auscultation reveals a soft, short apical systolic murmur without a parasternal thrill. Urgent bedside echocardiography demonstrates hyperdynamic LV contraction, a flail posterior mitral leaflet tip with a mobile echodense mass prolapsing into the left atrium, and torrential eccentric mitral regurgitation without a pericardial effusion or interventricular septal defect. What is the anatomical basis for this complication?',
    investigations: [
      { label: 'Bedside TTE', value: 'Hyperdynamic LV, flail mitral leaflet with mobile papillary head in LA, torrential MR, no VSD, no effusion', abnormal: true },
    ],
    options: [
      'Rupture of the anterolateral papillary muscle due to isolated LAD occlusion',
      'Acute posteromedial papillary muscle rupture, which is far more vulnerable to inferior MI because it receives a single coronary blood supply (typically from the posterior descending artery)',
      'Subacute left ventricular free-wall rupture with haemopericardium',
      'Apical muscular ventricular septal rupture with left-to-right shunt',
      'Dynamic systolic anterior motion of the mitral valve causing LVOT obstruction',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Acute papillary muscle rupture typically occurs 2–7 days after transmural MI and causes catastrophic acute severe mitral regurgitation with flash pulmonary oedema and shock. The posteromedial papillary muscle ruptures 6–12 times more frequently than the anterolateral papillary muscle because the posteromedial muscle has a SINGLE blood supply (usually the PDA from the RCA or LCx), whereas the anterolateral muscle has a dual supply (LAD and LCx). Because LA pressure rises instantaneously to equalize with LV systolic pressure, the systolic murmur is often soft, short, or even absent.',
    incorrectOptionExplanations: {
      '0': 'The anterolateral papillary muscle enjoys dual coronary perfusion (LAD + LCx) and rarely ruptures in inferior RCA infarction.',
      '2': 'Free-wall rupture presents with sudden PEA arrest and pericardial tamponade/haemopericardium, not torrential MR without effusion.',
      '3': 'VSR produces a harsh holosystolic parasternal murmur with a thrill and left-to-right colour Doppler flow across the septum.',
      '4': 'SAM occurs in anterior apical MI with hyperdynamic basal segments, not with a flail mitral leaflet and detached papillary head in the LA.',
    },
    pathophysiology:
      'Necrosis of the single-vessel-supplied posteromedial papillary muscle causes complete detachment of chordal support to both leaflets, driving acute massive systolic regurgitant volume into a non-compliant left atrium.',
    clinicalReasoning:
      'Day 4 inferior MI + flash pulmonary oedema/shock + soft murmur + flail leaflet with mobile head in LA -> posteromedial papillary muscle rupture (single PDA supply) -> emergency surgical MVR + afterload/MCS stabilization.',
    clinicalManagementImplications:
      'Immediate haemodynamic stabilization (vasodilator/afterload reduction if BP permits, IABP/MCS bridge) and emergency cardiac surgery for mitral valve replacement (mortality >75% with medical therapy alone).',
    examinationPearl:
      'Posteromedial papillary muscle = SINGLE supply (PDA) -> ruptures in INFERIOR MI (days 2–7)! Anterolateral = DUAL supply (LAD + LCx). Murmur in acute severe MR may be SOFT or ABSENT due to rapid LV-LA pressure equalization!',
    commonExaminationTrap:
      'Ruling out severe papillary muscle rupture because the systolic murmur is quiet or absent.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0503',
    batchId: 'phase-7a-batch-11',
    title: 'Short DAPT (1–3 months) followed by P2Y12 inhibitor monotherapy in high bleeding risk ACS',
    category: 'Acute coronary syndromes',
    subcategory: 'Antiplatelet de-escalation in high bleeding risk (ARC-HBR)',
    learningObjective: 'Apply ARC-HBR criteria and 2023 ESC / 2025 ACC/AHA ACS recommendations for abbreviated DAPT (1–3 months) followed by P2Y12 inhibitor (or aspirin) monotherapy after DES implantation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '79-year-old woman 1 month after uncomplicated PCI of a mid-RCA NSTEMI lesion.',
    medicalHistory: 'Age 79, stage 3b CKD (eGFR 36 mL/min/1.73 m²), haemoglobin 10.4 g/dL, and history of upper GI bleeding 8 months ago (healed peptic ulcer); no AF.',
    clinicalExamination: 'BP 126/74 mmHg, HR 66 bpm, asymptomatic, no recurrent bleeding.',
    clinicalVignette:
      'A 79-year-old woman with stage 3b CKD (eGFR 36 mL/min/1.73 m²), baseline haemoglobin 10.4 g/dL, and a healed upper GI bleed 8 months ago underwent uncomplicated single-stent DES PCI of the mid-RCA for NSTEMI 1 month ago. She is taking aspirin 75 mg, clopidogrel 75 mg, and omeprazole 20 mg without ischaemic or bleeding events since discharge. She meets multiple ARC-HBR criteria. Under the 2023 ESC ACS guidelines and MASTER DAPT / TICO / TWILIGHT evidence, what is the most appropriate antiplatelet strategy at 1 month?',
    investigations: [
      { label: 'ARC-HBR Criteria', value: 'Major: Hb <11 g/dL, recent GI bleed (<12 mo); Minor: Age ≥75, CKD eGFR 30–59', abnormal: true },
    ],
    options: [
      'Escalate from clopidogrel to full-dose prasugrel 10 mg daily plus aspirin for 12 months',
      'Continue aspirin plus clopidogrel for 36 months to prevent late stent thrombosis',
      'De-escalate to single antiplatelet therapy (preferably P2Y12 inhibitor monotherapy such as clopidogrel or ticagrelor, or aspirin monotherapy) after 1 month of DAPT while maintaining PPI gastroprotection',
      'Stop all antiplatelet agents completely at 1 month',
      'Replace DAPT with apixaban 5 mg twice daily monotherapy',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'This patient satisfies two ARC-HBR major criteria (haemoglobin <11 g/dL and spontaneous GI bleeding within 12 months) plus two minor criteria (age ≥75 and eGFR 30–59 mL/min). In high bleeding risk (HBR) ACS patients who remain event-free after uncomplicated contemporary DES implantation, both the 2023 ESC ACS guidelines (Class IIb at 1 month; Class IIa at 3–6 months, informed by MASTER DAPT, TWILIGHT, TICO, and ULTIMATE-DAPT) and 2025 ACC/AHA ACS guidelines endorse stopping aspirin after 1–3 months and continuing P2Y12 inhibitor monotherapy (or SAPT) to significantly cut major bleeding without increasing ischaemic MACE.',
    incorrectOptionExplanations: {
      '0': 'Prasugrel 10 mg is generally avoided in patients ≥75 years and markedly elevates bleeding in ARC-HBR patients.',
      '1': 'Extended DAPT beyond 12 months is reserved for high ischaemic risk WITHOUT high bleeding risk.',
      '3': 'Discontinuing all antiplatelet therapy 1 month after ACS DES risks catastrophic stent thrombosis.',
      '4': 'She has no atrial fibrillation or VTE; DOAC monotherapy does not prevent stent thrombosis.',
    },
    pathophysiology:
      'Contemporary ultrathin-strut biocompatible DES endothelialize rapidly, allowing early withdrawal of aspirin (which causes direct gastric mucosal cyclooxygenase-1 injury) while retaining P2Y12-mediated platelet inhibition.',
    clinicalReasoning:
      'ARC-HBR (Hb 10.4, GI bleed 8 mo ago, age 79, eGFR 36) + uncomplicated single DES at 1 month -> abbreviate DAPT to P2Y12 monotherapy (MASTER DAPT / 2023 ESC ACS) + maintain PPI.',
    clinicalManagementImplications:
      'Continue PPI gastroprotection, confirm strict adherence to single antiplatelet therapy, and optimize lipid/BP control.',
    examinationPearl:
      'ARC-HBR (≥1 Major OR ≥2 Minor criteria) post-DES: Abbreviated DAPT (1–3 months) -> P2Y12 monotherapy cuts major bleeding without increasing MI/stent thrombosis (MASTER DAPT, TWILIGHT, TICO, ULTIMATE-DAPT)!',
    commonExaminationTrap:
      'Forcing 12 months of potent DAPT in an elderly ARC-HBR patient with recent GI haemorrhage and anaemia.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'arc-hbr-2019-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-twilight'],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0504',
    batchId: 'phase-7a-batch-11',
    title: 'High-sensitivity troponin 0h/1h ESC rule-out algorithm and assay-specific thresholds',
    category: 'Acute coronary syndromes',
    subcategory: 'Rapid rule-in and rule-out diagnostic pathways in NSTE-ACS',
    learningObjective: 'Apply the ESC 0h/1h high-sensitivity cardiac troponin algorithm, recognizing that a single-sample rule-out requires symptom onset >3 hours before presentation and a value below the assay limit of detection.',
    difficulty: 'Foundation',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '52-year-old man presenting to the ED 45 minutes after onset of central chest tightness.',
    medicalHistory: 'Hypertension and hyperlipidaemia; pain resolved en route in ambulance.',
    clinicalExamination: 'BP 134/82 mmHg, HR 72 bpm, normal cardiopulmonary exam.',
    clinicalVignette:
      'A 52-year-old man arrives in the emergency department 45 minutes after a 20-minute episode of central chest tightness. His initial 12-lead ECG shows normal sinus rhythm without ischaemic ST-T changes. His initial 0-hour high-sensitivity troponin T (hs-cTnT) is 4 ng/L (below the very low rule-out cut-off of 5 ng/L). Under the 2023 ESC ACS guidelines 0h/1h algorithm, what is the most appropriate next step?',
    investigations: [
      { label: '0-Hour hs-cTnT', value: '4 ng/L (measured 45 minutes after symptom onset)', abnormal: false },
      { label: '12-Lead ECG', value: 'Normal sinus rhythm, no ST-T deviation', abnormal: false },
    ],
    options: [
      'Immediate discharge home now based solely on the single 0-hour hs-cTnT <5 ng/L',
      'Administer intravenous fibrinolysis immediately',
      'Proceed directly to emergency invasive coronary angiography within 2 hours',
      'Repeat high-sensitivity troponin T at 1 hour (0h/1h algorithm) because single-sample direct rule-out is ONLY valid if chest pain onset occurred >3 hours before blood sampling',
      'Wait 12 hours before repeating troponin as earlier serial sampling has no diagnostic value',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Under the 2023 ESC ACS Guidelines (Class I, Level B), the 0h/1h hs-cTn algorithm is preferred over longer protocols. While a single 0-hour hs-cTn below the very low threshold (e.g., <5 ng/L for Roche hs-cTnT) can directly rule out MI, that single-sample rule-out is ONLY validated when symptom onset occurred >3 hours prior to blood draw! Because this patient presented just 45 minutes after symptom onset ("early presenter"), troponin may not yet have risen into circulation; therefore a repeat 1-hour hs-cTnT (checking both absolute value and 1-hour Δ) is mandatory.',
    incorrectOptionExplanations: {
      '0': 'Single-sample rule-out at 45 minutes post-onset risks missing an evolving MI because circulating hs-cTn takes 1–3 hours to exceed detection thresholds.',
      '1': 'Fibrinolysis is strictly contraindicated in patients without STEMI.',
      '2': 'Immediate (<2 h) invasive angiography is reserved for very high-risk NSTE-ACS (instability, refractory angina, malignant arrhythmias, acute HF).',
      '4': '12-hour serial delays are obsolete with high-sensitivity assays; the 0h/1h algorithm achieves >99% negative predictive value.',
    },
    pathophysiology:
      'After acute cardiomyocyte necrosis, cytosolic troponin release into the venous circulation exhibits a brief kinetic lag (~1–3 hours), making single-draw rule-out unreliable in very early presenters.',
    clinicalReasoning:
      'hs-cTnT 4 ng/L (<5 ng/L) BUT onset only 45 min ago (<3 h) -> CANNOT use 0h direct rule-out -> repeat hs-cTnT at 1 hour.',
    clinicalManagementImplications:
      'If both 0h (<12 ng/L) and 1h Δ (<3 ng/L) remain below cut-offs with normal serial ECGs and low clinical risk, MI is safely ruled out; arrange outpatient functional or CCTA evaluation as clinically indicated.',
    examinationPearl:
      'ESC 0h/1h hs-cTn Single-Sample Rule-Out Rule: ONLY valid if symptom onset was >3 HOURS before the 0h draw! Early presenters (<3 h) ALWAYS require a 1-hour repeat hs-cTn!',
    commonExaminationTrap:
      'Discharging an early presenter (<3 h from pain onset) after a single undetectable 0-hour troponin.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2021-chest-pain', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0505',
    batchId: 'phase-7a-batch-11',
    title: 'Colchicine 0.5 mg daily for secondary prevention in chronic coronary syndrome (LoDoCo2)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Anti-inflammatory secondary prevention in chronic CAD',
    learningObjective: 'Apply the 2024 ESC CCS Class IIa recommendation (LoDoCo2 trial) for low-dose colchicine 0.5 mg daily in atherosclerotic chronic coronary syndrome while recognizing renal and drug-interaction contraindications.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '64-year-old man with stable multivessel CAD 2 years after NSTEMI and PCI.',
    medicalHistory: 'Already taking aspirin 75 mg, atorvastatin 80 mg + ezetimibe 10 mg (LDL-C 1.2 mmol/L), ramipril 10 mg, and bisoprolol 5 mg; eGFR 74 mL/min/1.73 m²; no strong CYP3A4/P-gp inhibitors.',
    clinicalExamination: 'BP 122/72 mmHg, HR 62 bpm, pain-free on exertion.',
    clinicalVignette:
      'A 64-year-old man with stable atherosclerotic multivessel CAD (prior NSTEMI 2 years ago) is well controlled on aspirin, atorvastatin 80 mg, ezetimibe 10 mg (LDL-C 1.2 mmol/L), ramipril, and bisoprolol. His eGFR is 74 mL/min/1.73 m², liver enzymes are normal, and he takes no CYP3A4 or P-glycoprotein inhibitors. Under the 2024 ESC Chronic Coronary Syndromes guidelines (informed by LoDoCo2), which targeted anti-inflammatory agent now carries a Class IIa recommendation to further reduce MI, stroke, and ischaemia-driven revascularisation?',
    investigations: [
      { label: 'Lipid & Renal Panel', value: 'LDL-C 1.2 mmol/L, eGFR 74 mL/min/1.73 m², normal LFTs', abnormal: false },
    ],
    options: [
      'Low-dose oral methotrexate 15 mg weekly',
      'Oral prednisolone 5 mg daily indefinitely',
      'Daily celecoxib 200 mg twice daily',
      'Intravenous tocilizumab monthly',
      'Low-dose oral colchicine 0.5 mg once daily',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In the LoDoCo2 randomized trial (5,522 patients with chronic coronary disease), low-dose colchicine 0.5 mg once daily reduced the primary composite of CV death, spontaneous MI, ischaemic stroke, or ischaemia-driven revascularisation by 31% (HR 0.69, p<0.001) on top of optimal statin and antiplatelet therapy. The 2024 ESC Chronic Coronary Syndromes Guidelines upgraded low-dose colchicine (0.5 mg daily) to a Class IIa, Level A recommendation for atherosclerotic CCS (provided eGFR is not severely impaired <30 mL/min and there is no co-administration with strong CYP3A4/P-gp inhibitors such as clarithromycin or ciclosporin).',
    incorrectOptionExplanations: {
      '0': 'In the CIRT trial, low-dose methotrexate failed to lower IL-1β/IL-6/CRP or reduce cardiovascular events.',
      '1': 'Chronic corticosteroids worsen hypertension, dyslipidaemia, diabetes, and cardiovascular mortality.',
      '2': 'NSAIDs/COX-2 inhibitors increase atherothrombotic and heart failure events in CAD.',
      '3': 'Tocilizumab is not guideline-recommended for chronic secondary CAD prevention.',
    },
    pathophysiology:
      'Cholesterol crystals within atherosclerotic plaques activate the macrophage NLRP3 inflammasome and IL-1β/IL-6 axis; low-dose colchicine inhibits microtubule polymerization and inflammasome signalling, stabilizing vulnerable plaques.',
    clinicalReasoning:
      'Atherosclerotic CCS on optimal LDL-C (1.2 mmol/L) + eGFR 74 + no CYP3A4/P-gp inhibitors -> LoDoCo2 -> low-dose colchicine 0.5 mg daily (2024 ESC CCS Class IIa, Level A).',
    clinicalManagementImplications:
      'Avoid colchicine in severe CKD (eGFR <30 mL/min) or with strong CYP3A4/P-gp inhibitors (macrolides, ketoconazole, ciclosporin) due to myotoxicity/cytopenia risk.',
    examinationPearl:
      '2024 ESC CCS Anti-Inflammatory Update: Low-dose Colchicine 0.5 mg OD = Class IIa, Level A (LoDoCo2: 31% RRR)! Methotrexate failed in CIRT! Avoid colchicine if eGFR <30 or on strong CYP3A4/P-gp inhibitors!',
    commonExaminationTrap:
      'Confusing LoDoCo2 (colchicine positive) with CIRT (methotrexate neutral) or prescribing colchicine 0.5 mg BD (the pericarditis dose) instead of 0.5 mg OD.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-lodoco2'],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0506',
    batchId: 'phase-7a-batch-11',
    title: 'Coronary microvascular dysfunction (CMD) diagnosis by CFR and IMR in ANOCA/INOCA',
    category: 'Chronic coronary syndromes',
    subcategory: 'ANOCA / INOCA and invasive coronary function testing',
    learningObjective: 'Interpret invasive coronary physiology indices (normal FFR >0.80, reduced CFR <2.0–2.5, and elevated IMR ≥25) to diagnose structural coronary microvascular dysfunction and tailor stratified medical therapy (CorMicA).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '59-year-old woman with persistent CCS class III exertional angina despite unobstructed epicardial coronaries on angiography.',
    medicalHistory: 'Hypertension, type 2 diabetes; prior angiogram reported "normal coronaries", symptoms persisted on empiric long-acting nitrates.',
    clinicalExamination: 'BP 134/78 mmHg, HR 76 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 59-year-old woman with limiting exertional angina and unobstructed epicardial coronary arteries undergoes invasive coronary function testing in the LAD. During intravenous adenosine hyperaemia, fractional flow reserve (FFR) is 0.91, coronary flow reserve (CFR) is 1.6, and the index of microcirculatory resistance (IMR) is 34 U. Intracoronary acetylcholine provocation reproduces no focal or diffuse epicardial spasm (<90% constriction) and no ischaemic ECG shifts. Under the 2024 ESC CCS guidelines and EAPCI INOCA consensus, what is the specific endotype and first-line antianginal therapy?',
    investigations: [
      { label: 'Invasive Coronary Physiology', value: 'FFR 0.91 (>0.80), CFR 1.6 (<2.0), IMR 34 U (≥25); negative ACh spasm test', abnormal: true },
    ],
    options: [
      'Epicardial vasospastic angina; prescribe non-selective beta-blocker propranolol as first-line monotherapy',
      'Microvascular coronary artery dysfunction (structural CMD: impaired CFR <2.0 and elevated IMR ≥25 with unobstructed epicardial vessels); initiate beta-blocker (e.g., nebivolol or carvedilol) plus ACE inhibitor/statin, adding ranolazine or trimetazidine if refractory',
      'Flow-limiting epicardial LAD stenosis requiring immediate drug-eluting stent implantation',
      'Non-cardiac chest pain because FFR >0.80 rules out all myocardial ischaemia',
      'Pure microvascular vasospasm requiring high-dose long-acting nitrate monotherapy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'An unobstructed epicardial artery (FFR 0.91) combined with impaired vasodilatory reserve (CFR <2.0) and elevated hyperaemic microvascular resistance (IMR ≥25) defines structural/endothelium-independent coronary microvascular dysfunction (CMD). In the CorMicA trial and 2024 ESC CCS guidelines (Class I recommendation for invasive coronary function testing in persistent ANOCA/INOCA), stratified therapy for CMD centres on beta-blockers (first-line to reduce myocardial oxygen demand and prolong diastole), ACEi/ARB and statins for endothelial/microvascular remodelling, plus calcium-channel blockers, ranolazine, or trimetazidine if needed—whereas long-acting nitrates are often poorly effective or counterproductive in isolated CMD.',
    incorrectOptionExplanations: {
      '0': 'Acetylcholine provocation was negative; moreover, non-selective beta-blockers can worsen epicardial vasospasm via unopposed alpha-adrenergic constriction.',
      '2': 'FFR 0.91 excludes flow-limiting epicardial stenosis; PCI is harmful/unindicated.',
      '3': 'Normal epicardial FFR does not exclude microvascular ischaemia (CFR <2.0 and IMR ≥25 prove CMD).',
      '4': 'Negative ACh test excludes microvascular spasm, and nitrates have limited efficacy in structural CMD.',
    },
    pathophysiology:
      'Arteriolar remodelling, capillary rarefaction, and perivascular fibrosis increase minimal hyperaemic microvascular resistance (IMR ≥25), blunting maximal coronary blood flow augmentation (CFR <2.0) during exertion.',
    clinicalReasoning:
      'ANOCA + FFR 0.91 (normal) + CFR 1.6 (<2.0) + IMR 34 (≥25) + negative ACh -> structural CMD -> beta-blocker + ACEi/statin (CorMicA / 2024 ESC CCS Class I CFT).',
    clinicalManagementImplications:
      'Discontinue ineffective empiric long-acting nitrates if causing headache/steal, aggressively control BP and diabetes, and titrate beta-blocker + ACEi/statin.',
    examinationPearl:
      'ANOCA Endotype Formula (2024 ESC CCS Class I): FFR >0.80 + CFR <2.0 + IMR ≥25 = Structural CMD -> Beta-blocker + ACEi/Statin! Positive ACh (≥90% epicardial constriction + angina + ischaemic ECG) = Vasospastic Angina -> CCB + Nitrates (avoid non-selective BBs)!',
    commonExaminationTrap:
      'Dismissing angina as non-cardiac after a normal epicardial angiogram/FFR without assessing CFR, IMR, and acetylcholine reactivity.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'eapci-2020-inoca-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0507',
    batchId: 'phase-7a-batch-11',
    title: 'Ivabradine mechanism, sinus rhythm requirement, and HR threshold in chronic angina',
    category: 'Chronic coronary syndromes',
    subcategory: 'Second-line antianginal pharmacotherapy',
    learningObjective: 'Identify the exact mechanism (If funny-channel inhibition in the sinoatrial node), mandatory sinus rhythm requirement, heart rate threshold (≥70 bpm), and key side effects (phosphenes, bradycardia, AF risk) of ivabradine.',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '70-year-old man with chronic stable angina and persistent atrial fibrillation.',
    medicalHistory: 'CCS class II angina on bisoprolol 10 mg daily and amlodipine 5 mg; permanent atrial fibrillation with resting ventricular rate 82 bpm.',
    clinicalExamination: 'BP 118/70 mmHg, HR 82 bpm irregularly irregular, clear lungs.',
    clinicalVignette:
      'A 70-year-old man with chronic stable angina and permanent atrial fibrillation (ventricular rate 82 bpm) continues to experience exertional chest tightness despite maximally tolerated bisoprolol 10 mg daily and amlodipine 5 mg. His LVEF is 55%. A colleague suggests adding ivabradine 5 mg twice daily to further lower his heart rate. Why is ivabradine inappropriate in this patient?',
    investigations: [
      { label: '12-Lead ECG', value: 'Atrial fibrillation with ventricular rate 82 bpm, no ST-segment depression', abnormal: true },
    ],
    options: [
      'Ivabradine selectively inhibits the sinoatrial node If ("funny") current and therefore has NO rate-lowering effect in atrial fibrillation (and actually increases AF incidence); alternative antianginals such as ranolazine, trimetazidine, or long-acting nitrates should be considered',
      'Ivabradine causes severe reflex tachycardia when combined with bisoprolol',
      'Ivabradine is strictly contraindicated when LVEF exceeds 50%',
      'Ivabradine lowers systolic blood pressure by 25–30 mmHg and causes syncope',
      'Ivabradine accelerates AV nodal conduction via vagolytic effects',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Ivabradine selectively blocks the hyperpolarization-activated cyclic nucleotide-gated (HCN / If "funny") channel exclusively in sinoatrial node pacemaker cells. It therefore ONLY slows heart rate in SINUS RHYTHM (indicated when resting sinus HR remains ≥70 bpm despite beta-blocker or beta-blocker intolerance) and has zero rate-control effect in atrial fibrillation, where AV nodal conduction governs ventricular rate. Moreover, ivabradine increases the risk of incident atrial fibrillation (SIGNIFY/SHIFT).',
    incorrectOptionExplanations: {
      '1': 'Ivabradine slows sinus rate without reflex tachycardia and is commonly combined with beta-blockers in sinus rhythm.',
      '2': 'Ivabradine is used in CCS with preserved LVEF (provided sinus rhythm and HR ≥70 bpm, though SIGNIFY showed harm at high doses 10 mg BD without HF—keep ≤7.5 mg BD).',
      '3': 'Ivabradine is haemodynamically neutral with virtually no effect on blood pressure or myocardial contractility.',
      '4': 'Ivabradine has no direct effect on AV nodal conduction.',
    },
    pathophysiology:
      'The If current mediates diastolic depolarization (phase 4) in sinoatrial nodal cells; in AF, the SA node is overridden by fibrillatory atrial impulses filtered by the AV node.',
    clinicalReasoning:
      'Permanent AF (ventricular rate 82 bpm) + persistent angina -> ivabradine only acts on SA node If channel (useless in AF) -> choose ranolazine, long-acting nitrate, or trimetazidine (and optimize AV nodal rate control).',
    clinicalManagementImplications:
      'Consider ranolazine (inhibits late INa current, neutral on HR/BP, also exhibits modest antiarrhythmic properties in AF) or long-acting nitrates/trimetazidine.',
    examinationPearl:
      'Ivabradine Rules: ONLY works in SINUS RHYTHM (If channel in SA node, resting HR ≥70 bpm)! Zero effect in AF! Side effects: luminous visual phenomena (phosphenes via retinal Ih channels), bradycardia, and increased AF risk!',
    commonExaminationTrap:
      'Prescribing ivabradine to lower ventricular rate in a patient with atrial fibrillation.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0508',
    batchId: 'phase-7a-batch-11',
    title: 'Finerenone in HFmrEF/HFpEF (FINEARTS-HF) and hyperkalaemia/eGFR monitoring',
    category: 'Heart failure',
    subcategory: 'Non-steroidal mineralocorticoid receptor antagonists in HFpEF/HFmrEF',
    learningObjective: 'Evaluate the clinical trial evidence for the non-steroidal MRA finerenone in HFmrEF/HFpEF (FINEARTS-HF) alongside SGLT2 inhibitors, including potassium and eGFR eligibility thresholds.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old woman with symptomatic HFpEF (LVEF 56%) and recent heart failure hospitalization.',
    medicalHistory: 'Hypertension, obesity, stage 3a CKD (eGFR 48 mL/min/1.73 m²); serum potassium 4.3 mmol/L.',
    clinicalExamination: 'BP 132/76 mmHg, HR 70 bpm, euvolaemic on dapagliflozin 10 mg, furosemide 40 mg, and candesartan 16 mg.',
    clinicalVignette:
      'A 74-year-old woman with symptomatic HFpEF (LVEF 56%, NT-proBNP 1,180 pg/mL) was recently discharged after a heart failure hospitalization. She is currently taking dapagliflozin 10 mg daily, candesartan 16 mg daily, and furosemide 40 mg daily. Her eGFR is 48 mL/min/1.73 m² and serum potassium is 4.3 mmol/L. Based on the FINEARTS-HF randomized controlled trial, which additional disease-modifying therapy has demonstrated a significant reduction in total worsening heart failure events and cardiovascular death in patients with LVEF ≥40%?',
    investigations: [
      { label: 'HFpEF Profile', value: 'LVEF 56%, NT-proBNP 1,180 pg/mL, eGFR 48 mL/min/1.73 m², K+ 4.3 mmol/L', abnormal: true },
    ],
    options: [
      'Ivabradine 7.5 mg twice daily',
      'Digoxin titrated to a trough level of 1.5 ng/mL',
      'Isosorbide mononitrate 120 mg daily',
      'Finerenone (non-steroidal selective MRA), titrated according to eGFR and serum potassium, which reduced total worsening HF events and CV death by 16% on top of background therapy including SGLT2 inhibitors',
      'Ivabradine combined with vericiguat as first-line HFpEF therapy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In the FINEARTS-HF randomized trial (6,001 patients with symptomatic HF and LVEF ≥40%), the non-steroidal selective mineralocorticoid receptor antagonist finerenone significantly reduced the primary composite endpoint of total (first and recurrent) worsening HF events and cardiovascular death (rate ratio 0.84, 95% CI 0.74–0.95, p=0.007), with consistent benefit regardless of background SGLT2 inhibitor use. Entry required eGFR ≥25 mL/min/1.73 m² and K+ ≤5.0 mmol/L, with careful potassium monitoring for hyperkalaemia (though lower hypokalaemia risk).',
    incorrectOptionExplanations: {
      '0': 'Ivabradine has no proven mortality or HF hospitalization benefit in HFpEF (EDIFY trial neutral).',
      '1': 'High digoxin levels (>1.2 ng/mL) increase toxicity/mortality and digoxin did not reduce mortality in HFpEF (DIG-PEF).',
      '2': 'In NEAT-HFpEF, isosorbide mononitrate actually reduced daily physical activity in HFpEF patients.',
      '4': 'Vericiguat (VICTORIA/VITALITY-HFpEF) failed to improve quality of life or outcomes in HFpEF.',
    },
    pathophysiology:
      'Non-steroidal MRA blockade inhibits mineralocorticoid-receptor-mediated myocardial inflammation, fibrosis, oxidative stress, and sodium retention with more balanced cardiac-to-renal tissue distribution than steroidal MRAs.',
    clinicalReasoning:
      'Symptomatic HFpEF (LVEF 56%) already on SGLT2i + eGFR 48 (≥25) + K+ 4.3 (≤5.0) -> FINEARTS-HF supports adding finerenone to reduce worsening HF events and CV death.',
    clinicalManagementImplications:
      'Recheck serum potassium and creatinine 4 weeks after initiation or dose titration (10 mg -> 20 mg if eGFR ≤60; 20 mg -> 40 mg if eGFR >60).',
    examinationPearl:
      'HFmrEF/HFpEF Disease-Modifying Pillars: (1) SGLT2i (EMPEROR-Preserved / DELIVER — Class I), (2) Finerenone (FINEARTS-HF: RR 0.84 for worsening HF/CV death), (3) Semaglutide/Tirzepatide in obesity-related HFpEF (STEP-HFpEF / SUMMIT)!',
    commonExaminationTrap:
      'Assuming SGLT2 inhibitors are the only randomized trial-proven therapy to reduce HF events across LVEF ≥40%, or prescribing nitrates (NEAT-HFpEF showed harm/lower activity).',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-2023-hfpef-ecdp', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0509',
    batchId: 'phase-7a-batch-11',
    title: 'Iron deficiency treatment with IV ferric carboxymaltose/derisomaltose in HFrEF (IRONMAN / AFFIRM-AHF)',
    category: 'Heart failure',
    subcategory: 'Comorbidity management: intravenous iron repletion in HFrEF/HFmrEF',
    learningObjective: 'Diagnose iron deficiency in heart failure (ferritin <100 µg/L, or ferritin 100–299 µg/L with TSAT <20%) and prescribe intravenous iron (ferric carboxymaltose or ferric derisomaltose) rather than oral iron (IRONOUT-HF).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '68-year-old man with NYHA class III HFrEF (LVEF 30%) on optimal quadruple GDMT.',
    medicalHistory: 'Ischaemic cardiomyopathy; haemoglobin 12.6 g/dL (non-anaemic), persistent exertional fatigue and 2 HF admissions in the past year.',
    clinicalExamination: 'BP 110/68 mmHg, HR 64 bpm, euvolaemic.',
    clinicalVignette:
      'A 68-year-old man with ischaemic HFrEF (LVEF 30%, NYHA class III) remains significantly limited by fatigue despite target-dose sacubitril/valsartan, carvedilol, spironolactone, and empagliflozin. Routine screening reveals haemoglobin 12.6 g/dL (normal), serum ferritin 142 µg/L, and transferrin saturation (TSAT) 14%. Under the 2023 ESC Focused Update on Heart Failure (informed by AFFIRM-AHF and IRONMAN), what is the most appropriate treatment?',
    investigations: [
      { label: 'Iron Studies & FBC', value: 'Hb 12.6 g/dL (normal), Ferritin 142 µg/L, TSAT 14% (<20%)', abnormal: true },
    ],
    options: [
      'No iron therapy because haemoglobin is normal and ferritin exceeds 100 µg/L',
      'Oral ferrous sulfate 200 mg three times daily for 6 months',
      'Subcutaneous darbepoetin alfa targeting haemoglobin 14.5 g/dL',
      'Monthly packed red blood cell transfusion',
      'Intravenous iron repletion (ferric carboxymaltose or ferric derisomaltose) to improve symptoms and quality of life (Class I) and reduce heart failure hospitalizations (Class IIa)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Iron deficiency in heart failure is defined as serum ferritin <100 µg/L, OR ferritin 100–299 µg/L with transferrin saturation (TSAT) <20%—irrespective of anaemia! This patient meets functional iron deficiency criteria (ferritin 142 µg/L + TSAT 14%). Per the 2023 ESC HF Focused Update (AFFIRM-AHF, IRONMAN, FAIR-HF), IV ferric carboxymaltose or ferric derisomaltose carries a Class I recommendation to alleviate symptoms and improve quality of life, and a Class IIa recommendation to reduce HF hospitalizations. Oral iron is ineffective in HFrEF (IRONOUT-HF), and ESAs like darbepoetin alfa are Class III (RED-HF: increased thromboembolism without benefit).',
    incorrectOptionExplanations: {
      '0': 'Functional iron deficiency (ferritin 100–299 with TSAT <20%) impairs skeletal and myocardial mitochondrial energetics even without anaemia.',
      '1': 'IRONOUT-HF proved oral iron fails to replete iron stores or improve peak VO2 in HFrEF due to elevated hepcidin blocking gut absorption.',
      '2': 'RED-HF demonstrated darbepoetin alfa increases thromboembolic events and stroke with zero clinical benefit in HFrEF (Class III).',
      '3': 'Blood transfusion is unindicated at Hb 12.6 g/dL and causes volume overload.',
    },
    pathophysiology:
      'Chronic heart failure elevates inflammatory cytokines and hepcidin, trapping iron in reticuloendothelial stores and blocking intestinal ferroportin; IV iron bypasses gut hepcidin blockade to restore cardiomyocyte and skeletal muscle mitochondrial oxidative phosphorylation.',
    clinicalReasoning:
      'Symptomatic HFrEF + Hb 12.6 + ferritin 142 + TSAT 14% (<20%) -> meets HF iron deficiency criteria -> IV ferric carboxymaltose or ferric derisomaltose (2023 ESC Class I symptoms / Class IIa HF hospitalizations).',
    clinicalManagementImplications:
      'Also investigate for occult gastrointestinal blood loss when appropriate and recheck full blood count, ferritin, and TSAT 3–6 months post-infusion.',
    examinationPearl:
      'HF Iron Deficiency Definition: Ferritin <100 µg/L OR (Ferritin 100–299 µg/L AND TSAT <20%), EVEN WITHOUT ANAEMIA! Treat with IV iron (FCM/FDI — 2023 ESC Class I/IIa)! NEVER oral iron (IRONOUT-HF failed) and NEVER ESA (RED-HF Class III)!',
    commonExaminationTrap:
      'Withholding IV iron because haemoglobin is normal or prescribing oral ferrous sulfate.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0510',
    batchId: 'phase-7a-batch-11',
    title: 'Cardiac myosin inhibitor (mavacamten) in obstructive HCM (EXPLORER-HCM / VALOR-HCM)',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy — targeted sarcomeric pharmacotherapy',
    learningObjective: 'Identify indications, mechanism (selective cardiac myosin ATPase inhibition), and mandatory LVEF echocardiographic monitoring rules (<50% temporary interruption) for mavacamten in symptomatic obstructive HCM.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '54-year-old woman with symptomatic obstructive HCM (NYHA class III) despite maximally tolerated metoprolol.',
    medicalHistory: 'Asymmetric septal hypertrophy (20 mm), no atrial fibrillation, wishes to avoid invasive septal reduction therapy if possible.',
    clinicalExamination: 'BP 124/76 mmHg, HR 58 bpm, loud harsh systolic murmur increasing markedly with Valsalva.',
    clinicalVignette:
      'A 54-year-old woman with obstructive hypertrophic cardiomyopathy remains NYHA class III with exertional dyspnoea and presyncope despite metoprolol succinate 200 mg daily (resting HR 58 bpm). Echocardiography shows LVEF 68%, septal thickness 20 mm, systolic anterior motion of the mitral valve, resting LVOT gradient 48 mmHg, and Valsalva LVOT gradient 92 mmHg. Under the 2023 ESC Cardiomyopathy and 2024 AHA/ACC HCM guidelines, which targeted pharmacotherapy specifically reduces hypercontractile myosin–actin cross-bridge formation and LVOT obstruction, and what key safety surveillance does it mandate?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'LVEF 68%, IVS 20 mm, SAM, resting LVOT gradient 48 mmHg, Valsalva 92 mmHg', abnormal: true },
    ],
    options: [
      'Mavacamten (cardiac myosin ATPase inhibitor) added to beta-blocker therapy, requiring serial echocardiographic monitoring of LVEF and Valsalva LVOT gradient with mandatory temporary interruption if LVEF falls below 50%',
      'Digoxin plus oral hydralazine to augment forward cardiac output across the LVOT',
      'High-dose loop diuretic monotherapy plus sublingual nitroglycerin before exertion',
      'Mavacamten initiated at maximal dose without follow-up echocardiography because it never depresses systolic function',
      'Ivabradine combined with amlodipine to dilate the left ventricular outflow tract',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Mavacamten is a first-in-class selective allosteric inhibitor of cardiac β-myosin ATPase that shifts myosin heads into the energy-sparing "super-relaxed" state, normalizing sarcomeric hypercontractility and markedly lowering LVOT gradients while improving NYHA class and peak VO2 (EXPLORER-HCM) and obviating septal reduction therapy in >80% of eligible patients (VALOR-HCM). Both the 2023 ESC Cardiomyopathy (Class IIa) and 2024 AHA/ACC HCM (Class I) guidelines endorse mavacamten for symptomatic obstructive HCM refractory to beta-blockers/verapamil, with mandatory REMS/echocardiographic LVEF surveillance and temporary discontinuation if LVEF <50%.',
    incorrectOptionExplanations: {
      '1': 'Positive inotropes (digoxin) and arterial vasodilators (hydralazine) worsen SAM and dynamic LVOT obstruction.',
      '2': 'Preload reduction (aggressive diuretics, nitrates) narrows the LV cavity and dramatically worsens dynamic LVOT obstruction.',
      '3': 'Because mavacamten directly reduces myocardial contractility, excessive exposure can cause reversible systolic dysfunction (LVEF <50%), making serial TTE mandatory.',
      '4': 'Dihydropyridine CCBs (amlodipine) reduce afterload and exacerbate LVOT gradients in obstructive HCM.',
    },
    pathophysiology:
      'Sarcomeric mutations in HCM increase myosin–actin cross-bridge cycling and hypercontractility; mavacamten stabilizes myosin in the off/super-relaxed conformation, attenuating SAM and dynamic outflow obstruction.',
    clinicalReasoning:
      'Symptomatic oHCM (NYHA III, Valsalva gradient 92 mmHg, LVEF 68%) refractory to beta-blocker -> mavacamten (EXPLORER-HCM / VALOR-HCM) + mandatory serial TTE LVEF monitoring (hold if LVEF <50%).',
    clinicalManagementImplications:
      'Screen for CYP2C19/CYP3A4 drug interactions (e.g., omeprazole, verapamil + strong inhibitors) and educate the patient regarding teratogenicity (avoid in pregnancy).',
    examinationPearl:
      'Mavacamten in Obstructive HCM (2024 AHA/ACC Class I / 2023 ESC Class IIa): Cardiac myosin ATPase inhibitor -> shifts myosin to super-relaxed state -> lowers LVOT gradient! Mandatory serial TTE: HOLD if LVEF <50%! Avoid positive inotropes, nitrates, and dihydropyridine CCBs!',
    commonExaminationTrap:
      'Prescribing dihydropyridine CCBs (amlodipine) or nitrates in obstructive HCM, or forgetting the LVEF <50% interruption threshold for mavacamten.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0511',
    batchId: 'phase-7a-batch-11',
    title: 'Non-invasive diagnosis of transthyretin cardiac amyloidosis (ATTR-CM): mandatory AL exclusion before Tc-99m DPD/PYP',
    category: 'Cardiomyopathies',
    subcategory: 'Cardiac amyloidosis diagnostic pathway',
    learningObjective: 'Apply the non-biopsy diagnostic criteria for ATTR cardiac amyloidosis (Perugini Grade 2–3 myocardial uptake on Tc-99m PYP/DPD/HMDP scintigraphy ONLY AFTER ruling out a monoclonal gammopathy with serum free light chains and serum/urine immunofixation).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '77-year-old man with HFpEF, bilateral carpal tunnel release history, and concentric LV wall thickening (17 mm).',
    medicalHistory: 'Lumbar spinal stenosis, bilateral carpal tunnel syndrome 6 years ago; low-normal ECG voltages despite thick LV walls.',
    clinicalExamination: 'BP 108/68 mmHg, HR 74 bpm, elevated JVP, mild bilateral ankle oedema.',
    clinicalVignette:
      'A 77-year-old man with bilateral carpal tunnel syndrome and lumbar spinal stenosis presents with HFpEF. Echocardiography shows symmetric LV wall thickness of 17 mm, biatrial enlargement, and apical-sparing longitudinal strain ("cherry-on-top"). A Tc-99m DPD bone scintigraphy scan shows intense Perugini Grade 3 myocardial radiotracer uptake (greater than rib uptake). Before making a non-biopsy diagnosis of ATTR cardiac amyloidosis and initiating tafamidis, which laboratory work-up is MANDATORY to exclude AL amyloidosis?',
    investigations: [
      { label: 'Echo & Tc-99m DPD', value: 'IVS/PW 17 mm, apical-sparing GLS; Tc-99m DPD Perugini Grade 3 cardiac uptake', abnormal: true },
    ],
    options: [
      'No further testing is needed because Perugini Grade 3 bone scintigraphy is 100% specific for ATTR regardless of light-chain status',
      'Serum protein electrophoresis (SPEP) alone without immunofixation or free light chains',
      'Serum free light-chain (kappa/lambda) assay PLUS serum AND urine protein electrophoresis with immunofixation (SPIE and UPIE) to strictly exclude a monoclonal protein (AL amyloidosis), followed by TTR genetic sequencing once ATTR is confirmed',
      'Endomyocardial biopsy is mandatory in every patient even if monoclonal testing is completely negative',
      'Serum angiotensin-converting enzyme (ACE) level and cardiac CT calcium score',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Up to 10–20% of patients with AL cardiac amyloidosis can show Grade 2–3 uptake on Tc-99m PYP/DPD/HMDP bone scintigraphy! Therefore, a non-biopsy diagnosis of ATTR-CM (specificity >99%) requires BOTH Grade 2–3 myocardial uptake on SPECT-confirmed bone scintigraphy AND complete absence of a monoclonal protein on ALL THREE mandatory tests: serum free light chains (sFLC kappa/lambda ratio), serum immunofixation electrophoresis (SPIE), and urine immunofixation electrophoresis (UPIE). If any monoclonal protein is present, haematology referral and tissue biopsy (with mass spectrometry/immunohistochemistry typing) are mandatory before diagnosing ATTR.',
    incorrectOptionExplanations: {
      '0': 'Grade 2–3 uptake occurs in ~10–20% of AL amyloidosis cases; skipping light-chain testing risks fatal delay in treating AL amyloidosis.',
      '1': 'SPEP alone misses up to 30% of light-chain monoclonal gammopathies; SPIE + UPIE + sFLC assay are all required.',
      '3': 'When Grade 2–3 SPECT-confirmed uptake coexists with completely negative sFLC/SPIE/UPIE, non-biopsy ATTR-CM diagnosis is >99% specific and avoids invasive biopsy.',
      '4': 'Serum ACE and CAC have no role in differentiating AL from ATTR cardiac amyloidosis.',
    },
    pathophysiology:
      'Misfolded transthyretin or immunoglobulin light-chain fibrils deposit in the myocardial extracellular matrix, causing restrictive physiology, conduction disease, and microcalcification that binds bone-avid tracers.',
    clinicalReasoning:
      'Grade 3 Tc-99m DPD uptake + apical sparing + bilateral CTS -> MUST perform sFLC + SPIE + UPIE first to exclude AL amyloidosis; if all negative -> non-biopsy ATTR-CM confirmed -> TTR gene sequencing (wild-type vs hereditary) + tafamidis.',
    clinicalManagementImplications:
      'Once ATTR-CM is confirmed, perform TTR genetic testing in all patients regardless of age (distinguishes ATTRv vs ATTRwt for family screening and silencer eligibility) and initiate tafamidis/acoramidis.',
    examinationPearl:
      'Non-Biopsy ATTR-CM Rule: Tc-99m PYP/DPD Grade 2–3 (with SPECT!) + ALL THREE negative monoclonal tests (sFLC + SPIE + UPIE) = >99% specific! NEVER skip light chains (up to 20% of AL has Grade 2–3 uptake)! Always do TTR genotyping!',
    commonExaminationTrap:
      'Diagnosing ATTR-CM from a positive bone scan alone without ordering sFLC, SPIE, and UPIE.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'asnc-scmr-2019-amyloidosis-imaging', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0512',
    batchId: 'phase-7a-batch-11',
    title: 'High-risk genetic dilated cardiomyopathy (LMNA, FLNC, DSP, RBM20): primary prevention ICD above LVEF 35%',
    category: 'Cardiomyopathies',
    subcategory: 'Arrhythmogenic high-risk genetic DCM and NDLVC',
    learningObjective: 'Recognize high-risk arrhythmogenic cardiomyopathy genotypes (LMNA, FLNC, DSP, PLN, TMEM43, RBM20) under the 2023 ESC Cardiomyopathy guidelines where primary prevention ICD implantation is indicated even when LVEF exceeds 35%.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '43-year-old man with mild LV systolic dysfunction (LVEF 44%), PR prolongation (230 ms), and frequent non-sustained VT.',
    medicalHistory: 'Father died suddenly at age 48 after pacemaker implantation for complete heart block; genetic panel identifies a pathogenic LMNA (Lamin A/C) truncating variant.',
    clinicalExamination: 'BP 118/72 mmHg, HR 62 bpm, NYHA class I, no signs of congestion.',
    clinicalVignette:
      'A 43-year-old man with a family history of premature sudden cardiac death and conduction disease undergoes cascade genetic testing, identifying a pathogenic truncating variant in LMNA (Lamin A/C). ECG reveals first-degree AV block (PR 230 ms), 48-hour Holter shows multiple runs of non-sustained VT, and cardiac MRI demonstrates LVEF 44% with mid-wall septal late gadolinium enhancement. His calculated 5-year LMNA-risk VTA score is 26%. Under the 2023 ESC Cardiomyopathy and 2022 ESC VA/SCD guidelines, what is the most appropriate device recommendation?',
    investigations: [
      { label: 'Genetics & Risk Score', value: 'Pathogenic LMNA truncating variant; 5-year LMNA-risk VTA score = 26% (≥10%)', abnormal: true },
      { label: 'ECG, Holter & CMR', value: 'PR 230 ms, NSVT on Holter, LVEF 44%, mid-wall septal LGE', abnormal: true },
    ],
    options: [
      'Defer ICD implantation until LVEF deteriorates below 35% after 3 months of GDMT',
      'Implant a dual-chamber pacemaker only (without defibrillator capability) for the PR prolongation',
      'Perform catheter ablation of NSVT without device implantation',
      'Implant a primary prevention ICD (considering CRT-D if pacing is anticipated) now, because pathogenic LMNA cardiomyopathy with ≥10% 5-year VTA risk and clinical risk factors (NSVT, LVEF <50%, AV block) warrants early ICD implantation regardless of LVEF >35%',
      'Recommend competitive marathon training with annual Holter monitoring',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Under the 2023 ESC Cardiomyopathy Guidelines and 2022 ESC VA/SCD Guidelines, non-ischaemic DCM/NDLVC caused by high-risk arrhythmogenic genotypes—especially LMNA, FLNC, DSP, PLN, TMEM43, and RBM20—carries a disproportionately high risk of sudden arrhythmic death even with mild-to-moderate LV dysfunction (LVEF 36–50%). Specifically for LMNA, primary prevention ICD is Class IIa when 5-year predicted VTA risk is ≥10% PLUS at least one of: NSVT, LVEF <50%, or AV conduction delay (this patient has all three and 26% 5-year risk). Moreover, high-intensity competitive sport is contraindicated in LMNA carriers because intense exercise accelerates ventricular arrhythmias and LV deterioration.',
    incorrectOptionExplanations: {
      '0': 'Waiting for LVEF ≤35% in pathogenic LMNA cardiomyopathy with AV block, NSVT, and LGE exposes the patient to high fatal SCD risk.',
      '1': 'Whenever a patient with LMNA cardiomyopathy requires pacing or has high arrhythmic risk, an ICD/CRT-D—never a pacemaker alone—is indicated.',
      '2': 'Catheter ablation of NSVT does not eliminate SCD risk in progressive fibrotic LMNA cardiomyopathy.',
      '4': 'Intense/competitive endurance exercise is strictly contraindicated (Class III) in LMNA cardiomyopathy as it accelerates disease progression and sudden death.',
    },
    pathophysiology:
      'Lamin A/C nuclear envelope defects cause early replacement fibrosis in the basal interventricular septum and His–Purkinje system, triggering both progressive AV block and malignant re-entrant ventricular arrhythmias well before severe systolic failure.',
    clinicalReasoning:
      'Pathogenic LMNA + 5-yr risk 26% (≥10%) + PR 230 ms + NSVT + LVEF 44% (<50%) -> ESC Class IIa primary prevention ICD NOW (do NOT wait for LVEF ≤35%); avoid competitive sport.',
    clinicalManagementImplications:
      'Screen first-degree relatives genetically, restrict high-intensity competitive sports, and monitor closely for progression to complete AV block and atrial fibrillation.',
    examinationPearl:
      'High-Risk Genetic DCM/NDLVC (LMNA, FLNC, DSP, PLN, TMEM43, RBM20): Do NOT wait for LVEF ≤35% for primary prevention ICD! LMNA: 5-year VTA risk ≥10% + (LVEF <50% OR NSVT OR AV block) = Class IIa ICD! Also avoid high-intensity sports in LMNA!',
    commonExaminationTrap:
      'Applying the generic LVEF ≤35% DCM ICD rule to a pathogenic LMNA carrier with conduction disease and NSVT.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0513',
    batchId: 'phase-7a-batch-11',
    title: 'Takotsubo syndrome with LVOT obstruction and cardiogenic shock: avoiding inotropes',
    category: 'Cardiomyopathies',
    subcategory: 'Takotsubo (stress) cardiomyopathy complications',
    learningObjective: 'Recognize dynamic LVOT obstruction complicating Takotsubo cardiomyopathy and avoid catecholamine inotropes (dobutamine, dopamine, epinephrine) in favour of cautious fluid loading, short-acting beta-blocker (esmolol), or pure alpha-agonist (phenylephrine).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '69-year-old woman presenting with acute anterior ST elevation and hypotension hours after bereavement.',
    medicalHistory: 'No prior CAD; emergency coronary angiography shows completely unobstructed epicardial coronary arteries.',
    clinicalExamination: 'BP 80/50 mmHg, HR 118 bpm, new harsh late-peaking systolic murmur at the left sternal border, clear lung bases.',
    clinicalVignette:
      'A 69-year-old woman presents with chest pain and anterior ST-segment elevation 4 hours after learning of her husband’s death. Emergency angiography reveals normal coronary arteries, and LV ventriculography shows classic apical ballooning with hypercontractile basal segments (Takotsubo syndrome). In the CCU she becomes hypotensive (BP 80/50 mmHg, HR 118 bpm) with a new harsh systolic murmur. Urgent bedside echocardiography demonstrates LVEF 38%, systolic anterior motion (SAM) of the mitral valve, moderate eccentric MR, and a dynamic LVOT peak gradient of 78 mmHg. What is the most appropriate immediate haemodynamic intervention?',
    investigations: [
      { label: 'Bedside Echo', value: 'Apical akinesia, hyperdynamic basal segments, SAM with LVOT gradient 78 mmHg, moderate MR', abnormal: true },
    ],
    options: [
      'Start intravenous dobutamine 10 µg/kg/min to augment apical contractility',
      'Administer intravenous furosemide 80 mg plus nitroglycerin infusion to reduce mitral regurgitation',
      'Start intravenous epinephrine infusion to reverse hypotension',
      'Insert an intra-aortic balloon pump immediately to lower systolic afterload',
      'Avoid all catecholamine inotropes and vasodilators; administer cautious intravenous fluid resuscitation plus a pure alpha-agonist (phenylephrine) and/or ultra-short-acting beta-blocker (esmolol) to reduce basal hypercontractility and relieve SAM/LVOT obstruction',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Dynamic LVOT obstruction (caused by hypercontractile basal segments drawing the anterior mitral leaflet toward the septum—SAM) complicates ~15–20% of Takotsubo cardiomyopathy cases and is a classic mimic of pump-failure shock. Treating it with catecholamine inotropes (dobutamine, epinephrine, dopamine) or afterload-reducing devices/drugs (IABP, nitroglycerin, diuretics) catastrophically WORSENS basal hypercontractility, SAM, and shock! First-line management is gentle IV crystalloid preload optimization, pure alpha-adrenergic vasoconstriction (phenylephrine) to increase afterload and stent open the LVOT, and ultra-short-acting beta-blockade (esmolol) to slow heart rate and blunt basal hypercontractility (with VA-ECMO/Impella if refractory).',
    incorrectOptionExplanations: {
      '0': 'Dobutamine exacerbates catecholamine toxicity, worsens basal hypercontractility and SAM, and deepens shock.',
      '1': 'Diuretics and nitroglycerin reduce LV preload and afterload, dramatically worsening dynamic LVOT obstruction.',
      '2': 'Epinephrine accelerates heart rate and basal inotropy, aggravating Takotsubo LVOT obstruction.',
      '3': 'IABP reduces systolic afterload, which paradoxically worsens dynamic LVOT gradient and SAM.',
    },
    pathophysiology:
      'Intense sympathetic surge causes apical β2-adrenergic Gi-coupled stunning while basal myocardium remains hypercontractile, generating Venturi/drag forces that pull the mitral leaflet into the LVOT.',
    clinicalReasoning:
      'Takotsubo + hypotension + new systolic murmur + echo SAM/LVOT gradient 78 mmHg -> dynamic obstructive shock -> STOP/AVOID inotropes/nitrates/diuretics/IABP -> IV fluids + phenylephrine +/- esmolol.',
    clinicalManagementImplications:
      'Always perform bedside TTE BEFORE starting inotropes in Takotsubo hypotension to distinguish dynamic LVOT obstruction from pure primary pump failure.',
    examinationPearl:
      'Takotsubo Shock Rule: ALWAYS echo first! If LVOT obstruction / SAM is present -> NO inotropes, NO nitrates, NO diuretics, NO IABP! Give IV fluids + Phenylephrine (pure α-agonist) +/- Esmolol!',
    commonExaminationTrap:
      'Starting dobutamine or inserting an IABP in Takotsubo hypotension without checking for dynamic LVOT obstruction.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'angio'],
  }),
];
