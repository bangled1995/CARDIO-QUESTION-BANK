/**
 * Phase 7A General Cardiology Question Bank — Batch 10C (GC-0476 to GC-0488)
 * Categories: Echocardiography principles (2), Advanced cardiac imaging (2),
 * Interventional cardiology (3), Preventive cardiology and dyslipidaemia (3), Hypertension (3).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_10C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0476',
    batchId: 'phase-7a-batch-10',
    title: 'RV-to-pulmonary artery coupling (TAPSE/PASP ratio) and 2025 ASE Right Heart guidelines',
    category: 'Echocardiography principles',
    subcategory: 'Right ventricular systolic function and RV-PA coupling',
    learningObjective: 'Interpret TAPSE (<17 mm abnormal), RV S\' (<9.5 cm/s), FAC (<35%), and the TAPSE/PASP ratio (<0.55 mm/mmHg impaired RV-PA coupling; <0.32 severe uncoupling; <0.19 high-risk PAH stratum) per 2025 ASE Right Heart and 2022 ESC/ERS PH guidelines.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old woman with systemic sclerosis and progressive WHO functional class III dyspnoea.',
    medicalHistory: 'Limited cutaneous systemic sclerosis referred for pulmonary hypertension evaluation.',
    clinicalExamination: 'BP 114/72 mmHg, HR 88 bpm, loud P2, elevated JVP, mild ankle oedema.',
    clinicalVignette:
      'A 64-year-old woman with systemic sclerosis undergoes echocardiography showing RV basal diameter 46 mm, TAPSE 14 mm, RV S\' 8.2 cm/s, TR peak velocity 3.8 m/s (estimated PASP ~68 mmHg with dilated non-collapsing IVC), and a TAPSE/PASP ratio of 0.21 mm/mmHg. Under the 2025 ASE Right Heart and 2022 ESC/ERS PH guidelines, what does a TAPSE/PASP ratio of 0.21 mm/mmHg signify?',
    investigations: [
      { label: 'RV Function & Coupling', value: 'TAPSE 14 mm (<17 mm); RV S\' 8.2 cm/s (<9.5); PASP 68 mmHg; TAPSE/PASP 0.21 mm/mmHg', abnormal: true },
    ],
    options: [
      'Normal preserved right ventricular adaptation to afterload requiring routine 3-year follow-up',
      'Severe right ventricular-to-pulmonary artery (RV-PA) uncoupling (<0.32 mm/mmHg; abnormal <0.55 mm/mmHg), signifying RV systolic maladaptation against high afterload and placing her in a high-risk prognostic stratum requiring urgent PH-centre RHC and combination therapy',
      'Isolated left ventricular diastolic dysfunction with normal pulmonary pressures',
      'Technical error because TAPSE/PASP cannot be computed when TR velocity exceeds 3.0 m/s',
      'Benign athletic right ventricular remodelling',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Under the 2022 ESC/ERS PH Guidelines and 2025 ASE Right Heart Guidelines, the TAPSE/PASP ratio is a validated non-invasive surrogate of RV–PA coupling (Ees/Ea). Normal TAPSE/PASP is >0.55 mm/mmHg; <0.55 indicates impaired RV-PA coupling, <0.32 marks severe uncoupling across PH and valvular disease, and <0.19 identifies the high-risk PAH stratum. TAPSE 14 mm / PASP 68 mmHg = 0.21 mm/mmHg alongside RV dilatation and elevated RAP signals severe RV maladaptation requiring urgent diagnostic RHC at an expert PH centre.',
    incorrectOptionExplanations: {
      '0': 'TAPSE 14 mm, RV S\' 8.2 cm/s, PASP 68 mmHg, and TAPSE/PASP 0.21 are severely abnormal.',
      '2': 'Systemic sclerosis with severe RV dilatation and PASP 68 mmHg strongly points to Group 1 PAH requiring RHC confirmation.',
      '3': 'TAPSE/PASP specifically uses TR-derived PASP (4v² + RAP) as its denominator.',
      '4': 'Athletic remodelling preserves normal PASP (<35 mmHg) and normal TAPSE/PASP (>0.55).',
    },
    pathophysiology:
      'When pulmonary vascular afterload exceeds RV homeometric contractile reserve, longitudinal shortening (TAPSE) declines relative to generated pressure (PASP), indicating mechanical RV-PA uncoupling.',
    clinicalReasoning:
      'Systemic sclerosis + TAPSE 14 / PASP 68 = 0.21 (<0.32 severe uncoupling) -> high-risk PH -> urgent RHC at PH centre.',
    clinicalManagementImplications:
      'Refer urgently for diagnostic RHC and upfront combination PAH vasodilator therapy once pre-capillary PH is confirmed.',
    examinationPearl:
      'RV Echo Cut-offs (2025 ASE / 2022 ESC-ERS PH): TAPSE <17 mm, RV S\' <9.5 cm/s, FAC <35%; TAPSE/PASP <0.55 = impaired RV-PA coupling, <0.32 = severe uncoupling, <0.19 = high-risk PAH!',
    commonExaminationTrap:
      'Evaluating TAPSE in isolation without indexing to PASP, or underestimating systemic sclerosis PAH risk.',
    guidelineIds: [
      { id: 'ase-2025-right-heart-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0477',
    batchId: 'phase-7a-batch-10',
    title: 'Global longitudinal strain (GLS) surveillance for cancer therapy-related cardiac dysfunction (CTRCD)',
    category: 'Echocardiography principles',
    subcategory: 'Speckle-tracking strain — subclinical cardiotoxicity detection',
    learningObjective: 'Apply the 2022 ESC Cardio-Oncology and EACVI/ASE strain criteria defining a >15% relative GLS decline from baseline (despite LVEF >=50%) as mild asymptomatic CTRCD warranting early cardioprotection without halting curative oncology therapy.',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '52-year-old woman receiving adjuvant doxorubicin followed by trastuzumab for HER2-positive breast cancer.',
    medicalHistory: 'Baseline pre-chemotherapy LVEF 63%, GLS -21.0%; asymptomatic at 3-month surveillance.',
    clinicalExamination: 'BP 126/74 mmHg, HR 72 bpm, clear lungs, no oedema.',
    clinicalVignette:
      'A 52-year-old asymptomatic woman receiving trastuzumab after anthracycline chemotherapy undergoes 3-month TTE on the same vendor platform. Her 3D LVEF remains 58% (baseline 63%), but GLS has worsened from -21.0% to -16.8% (a 20% relative reduction). Under the 2022 ESC Cardio-Oncology guidelines, how is this classified and managed?',
    investigations: [
      { label: 'Serial Strain Surveillance', value: 'LVEF 63% -> 58% (>=50%); GLS -21.0% -> -16.8% (20% relative drop, >15% threshold)', abnormal: true },
    ],
    options: [
      'Normal physiological variation because LVEF remains above 50%; discharge from cardio-oncology follow-up',
      'Severe CTRCD requiring permanent immediate discontinuation of trastuzumab',
      'Mild asymptomatic CTRCD (LVEF >=50% with >15% relative GLS reduction) — continue curative trastuzumab while initiating cardioprotective therapy (ACEi/ARB and/or beta-blocker, Class IIa) and closer serial TTE/GLS and biomarker surveillance',
      'Diagnostic of acute anterior STEMI requiring emergency thrombolysis',
      'Switch to a different ultrasound machine vendor next month so GLS values appear higher',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A >15% RELATIVE reduction in GLS from baseline (here 20%) while LVEF remains >=50% defines mild asymptomatic CTRCD under the 2022 ESC Cardio-Oncology guidelines. Crucially, curative HER2-targeted therapy should NOT be prematurely stopped for mild asymptomatic CTRCD; instead continue trastuzumab, initiate cardioprotective ACEi/ARB and/or beta-blocker (Class IIa), and perform closer serial TTE/GLS (always on the SAME vendor platform) and troponin/NT-proBNP monitoring.',
    incorrectOptionExplanations: {
      '0': 'A 20% relative GLS drop exceeds the validated 15% threshold predicting subsequent LVEF decline.',
      '1': 'Stopping curative trastuzumab at LVEF 58% compromises oncologic survival; interruption is reserved for severe/symptomatic LVEF drop (<40%) or refractory moderate CTRCD.',
      '3': 'Diffuse GLS decline during anthracycline/trastuzumab therapy indicates CTRCD, not STEMI.',
      '4': 'Serial GLS must always be measured on the SAME vendor/software platform due to inter-vendor variability.',
    },
    pathophysiology:
      'Subendocardial longitudinal myocardial fibres are the earliest sites of anthracycline/HER2-blockade oxidative injury, impairing GLS weeks before circumferential fibres lose global LVEF.',
    clinicalReasoning:
      'Trastuzumab + LVEF 58% (>=50%) + 20% relative GLS decline (>15%) = Mild asymptomatic CTRCD -> continue trastuzumab + start ACEi/ARB +/- BB + closer surveillance on same vendor.',
    clinicalManagementImplications:
      'Initiate ramipril/candesartan and/or carvedilol/bisoprolol and repeat 3D LVEF + GLS in 4–6 weeks.',
    examinationPearl:
      '2022 ESC Cardio-Oncology GLS rule: >15% RELATIVE GLS drop with LVEF >=50% = Mild asymptomatic CTRCD -> DO NOT stop curative trastuzumab; start cardioprotection + monitor on same vendor!',
    commonExaminationTrap:
      'Confusing 15% relative decline with 15 absolute percentage points, or halting trastuzumab at LVEF 58%.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'eacvi-ase-2015-strain-standardization', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0478',
    batchId: 'phase-7a-batch-10',
    title: 'CAD-RADS 2.0 classification on coronary CT angiography — CAD-RADS 4B (left main / 3-vessel) and plaque burden (P4)',
    category: 'Advanced cardiac imaging',
    subcategory: 'Coronary CT angiography reporting — CAD-RADS 2.0 and SCOT-HEART',
    learningObjective: 'Apply CAD-RADS 2.0 (SCCT/ACC/AHA 2022): CAD-RADS 4B denotes left main stenosis >=50% or 3-vessel obstructive (>=70%) CAD requiring invasive angiography/Heart Team evaluation, P1–P4 quantifies total plaque burden, and HRP flags high-risk vulnerable plaque features.',
    difficulty: 'Advanced',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '63-year-old man with stable exertional chest discomfort undergoing first-line coronary CT angiography.',
    medicalHistory: 'Hypertension, dyslipidaemia; intermediate pre-test probability of obstructive CAD.',
    clinicalExamination: 'BP 132/78 mmHg, HR 62 bpm, normal physical exam.',
    clinicalVignette:
      'A 63-year-old man with exertional angina undergoes CCTA reporting "CAD-RADS 4B / P4 / HRP" with a 65% distal left main stenosis and extensive plaque showing positive remodelling and low-attenuation core (<30 HU). Under CAD-RADS 2.0, what does "4B / P4 / HRP" signify and what is the immediate next step?',
    investigations: [
      { label: 'CCTA Report', value: 'CAD-RADS 4B / P4 / HRP (65% distal LM stenosis + extensive plaque + high-risk plaque features)', abnormal: true },
    ],
    options: [
      'Mild non-obstructive plaque (25–49%); reassure and repeat CCTA in 5 years',
      'CAD-RADS 4B indicates high-risk anatomy (left main >=50% or 3-vessel >=70% obstructive CAD), P4 denotes extensive overall plaque burden, and HRP flags >=2 vulnerable plaque features (low-attenuation <30 HU, positive remodelling, spotty calcification, napkin-ring sign) — mandating prompt invasive angiography, Heart Team revascularisation review, and intensive preventive therapy',
      'Non-diagnostic scan due to motion artefact requiring repeat CT only',
      'Chronic total occlusion of a single diagonal branch without left main involvement',
      'Normal coronary arteries with an incidental pulmonary embolism',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'CAD-RADS 2.0 standardises CCTA reporting: 0 = no plaque; 1 = 1–24%; 2 = 25–49%; 3 = 50–69%; 4A = 1–2 vessel >=70%; 4B = LEFT MAIN >=50% OR 3-vessel >=70% (high-risk anatomy demanding invasive angiography and Heart Team discussion); 5 = total occlusion (100%). Modifier P1–P4 quantifies total plaque burden (guiding preventive intensity per SCOT-HEART), and HRP denotes >=2 high-risk plaque features (low-attenuation <30 HU, positive remodelling, spotty calcification, napkin-ring sign).',
    incorrectOptionExplanations: {
      '0': '25–49% non-obstructive stenosis is CAD-RADS 2, not 4B.',
      '2': 'Non-diagnostic studies are coded CAD-RADS N.',
      '3': 'Total occlusion is CAD-RADS 5; 4B specifically indicates LM >=50% or 3-vessel >=70% CAD.',
      '4': 'Normal coronaries are CAD-RADS 0.',
    },
    pathophysiology:
      'Low-attenuation (<30 HU) lipid-rich necrotic cores with positive outward remodelling and napkin-ring caps reflect thin-cap fibroatheromas prone to rupture, while >=50% LM stenosis jeopardises most LV myocardium.',
    clinicalReasoning:
      'CCTA = CAD-RADS 4B (LM >=50% or 3VD >=70%) + P4 + HRP -> prompt invasive angiography + Heart Team evaluation + intensive statin/antiplatelet therapy.',
    clinicalManagementImplications:
      'Start high-intensity statin + aspirin + anti-anginal therapy immediately and expedite invasive coronary angiography.',
    examinationPearl:
      'CAD-RADS 2.0: 4A = 1–2 vessel >=70%; 4B = LEFT MAIN >=50% OR 3-vessel >=70% (invasive angio + Heart Team!); 5 = 100% occlusion; P1–P4 = plaque burden; HRP = >=2 vulnerable plaque features!',
    commonExaminationTrap:
      'Confusing CAD-RADS 4A with 4B and failing to expedite invasive angiography for left main disease.',
    guidelineIds: [
      { id: 'scct-acc-aha-2022-cadrads2', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['study-scot-heart-5yr', 'study-discharge-2022'],
    relatedModuleLinks: ['ct', 'angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0479',
    batchId: 'phase-7a-batch-10',
    title: 'Gadolinium-based contrast agent (GBCA) safety in severe CKD — ACR/NKF 2021 Group II macrocyclic consensus',
    category: 'Advanced cardiac imaging',
    subcategory: 'CMR contrast safety — Group II GBCAs and nephrogenic systemic fibrosis',
    learningObjective: 'Apply the 2021 ACR/NKF Consensus distinguishing legacy linear Group I GBCAs (contraindicated in CKD 4–5 due to NSF) from modern macrocyclic Group II GBCAs (<0.07% NSF risk), so clinically indicated contrast CMR should NOT be withheld solely for eGFR <30 mL/min/1.73 m².',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old woman with stage 4 CKD (eGFR 22 mL/min/1.73 m²) requiring contrast LGE CMR to distinguish amyloidosis from sarcoidosis.',
    medicalHistory: 'Diabetic nephropathy (non-dialysis); LGE imaging will directly govern life-saving therapy.',
    clinicalExamination: 'BP 134/78 mmHg, HR 74 bpm.',
    clinicalVignette:
      'A 64-year-old non-dialysis woman with stage 4 CKD (eGFR 22 mL/min/1.73 m²) needs a clinically essential LGE cardiac MRI to guide urgent therapy for suspected infiltrative cardiomyopathy. Under the 2021 ACR/NKF Consensus on GBCAs in Kidney Disease, what is the evidence-based guidance regarding Group II macrocyclic GBCAs?',
    investigations: [
      { label: 'Renal Function', value: 'eGFR 22 mL/min/1.73 m² (CKD stage 4, non-dialysis)', abnormal: true },
    ],
    options: [
      'All gadolinium agents are strictly forbidden below eGFR 30 mL/min/1.73 m² due to a universal 10% risk of NSF',
      'Initiate temporary emergency haemodialysis immediately after MRI in this non-dialysis patient to clear gadolinium',
      'Administer a Group I linear GBCA (gadodiamide) because linear agents have the lowest NSF risk',
      'Standard-dose macrocyclic Group II GBCAs (e.g., gadoterate, gadobutrol, gadoteridol) carry an exceedingly low (<0.07%) NSF risk even in CKD 4–5, so clinically indicated contrast CMR should NOT be withheld solely for eGFR 22 (use lowest diagnostic dose of a Group II agent, strictly avoid Group I linear agents, and do NOT initiate dialysis solely to clear GBCA)',
      'Gadolinium causes severe iodinated-type acute tubular necrosis requiring 4 litres of IV sodium bicarbonate',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Historical NSF cases were overwhelmingly caused by unstable LINEAR Group I GBCAs (gadodiamide, gadopentetate). Modern MACROCYCLIC Group II GBCAs tightly cage Gd3+ with virtually zero unconfounded NSF cases across >4,900 CKD 4–5/dialysis administrations (risk <0.07%). Per ACR/NKF 2021, harms of withholding an essential Group II GBCA MRI outweigh negligible NSF risk: use lowest diagnostic Group II dose, NEVER use Group I linear agents, and NEVER initiate dialysis in a non-dialysis patient merely to clear a Group II GBCA.',
    incorrectOptionExplanations: {
      '0': 'This outdated rule confused linear Group I agents with modern safe macrocyclic Group II GBCAs.',
      '1': 'Initiating dialysis solely for Group II GBCA removal carries procedural/haemodynamic harm exceeding negligible NSF risk and is NOT recommended.',
      '2': 'Group I linear agents (gadodiamide) carry the highest NSF risk and remain contraindicated in CKD 4–5.',
      '4': 'Standard-dose GBCAs do not cause iodinated contrast-associated AKI, and 4 L fluid risks pulmonary oedema.',
    },
    pathophysiology:
      'Macrocyclic ring chelates bind Gd3+ with high kinetic stability, preventing free gadolinium release and dermal/systemic macrophage-fibrocyte NSF activation.',
    clinicalReasoning:
      'CKD stage 4 (eGFR 22) + clinically essential LGE CMR -> 2021 ACR/NKF -> lowest standard dose MACROCYCLIC Group II GBCA (avoid Group I; do NOT start dialysis!).',
    clinicalManagementImplications:
      'Confirm macrocyclic Group II agent availability with radiology and proceed with LGE + native T1/T2 mapping.',
    examinationPearl:
      '2021 ACR/NKF GBCA in CKD 4–5: Macrocyclic GROUP II GBCAs (<0.07% NSF risk) -> do NOT withhold essential CMR solely for eGFR <30! Avoid GROUP I linear agents and do NOT initiate dialysis for clearance!',
    commonExaminationTrap:
      'Refusing essential Group II macrocyclic LGE CMR in CKD stage 4 or starting dialysis solely to clear gadolinium.',
    guidelineIds: [
      { id: 'acr-nkf-2021-gbca-kidney', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0480',
    batchId: 'phase-7a-batch-10',
    title: 'Radial versus femoral vascular access for coronary angiography and PCI — Class I default radial preference',
    category: 'Interventional cardiology',
    subcategory: 'Vascular access — transradial safety and bleeding reduction',
    learningObjective: 'Apply 2023 ESC ACS / 2025 ACC/AHA ACS Class I, Level A default preference for transradial over transfemoral access to significantly reduce major bleeding, vascular complications, and mortality in ACS.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '72-year-old obese woman with high-risk NSTEMI on anticoagulation and DAPT scheduled for early invasive angiography.',
    medicalHistory: 'Hypertension, BMI 33 kg/m², strong palpable bilateral radial pulses, no dialysis fistulae.',
    clinicalExamination: 'BP 138/80 mmHg, HR 74 bpm, strong bilateral radial pulses.',
    clinicalVignette:
      'A 72-year-old obese woman with high-risk NSTEMI receiving anticoagulation and DAPT is brought to the cath lab for early invasive angiography and PCI, with strong bilateral radial pulses. Under the 2023 ESC ACS and 2025 ACC/AHA ACS guidelines, which vascular access site is the Class I, Level A default standard?',
    investigations: [
      { label: 'Pre-Procedure Access Check', value: 'Anticoagulated obese elderly woman with NSTEMI; strong bilateral radial pulses', abnormal: false },
    ],
    options: [
      'Transfemoral access is default in obese anticoagulated women to lower retroperitoneal bleeding',
      'Brachial artery cutdown is Class I first-line for all NSTEMI procedures',
      'Transradial access (standard or distal radial) — Class I, Level A default over transfemoral access because it significantly lowers access-site major bleeding, vascular complications, and all-cause mortality in ACS (MATRIX, RIVAL, RIFLE-STEACS)',
      'Routine bilateral femoral access for every diagnostic angiogram',
      'Transradial access is contraindicated whenever systemic anticoagulation has been administered',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Randomised trials (MATRIX, RIVAL, RIFLE-STEACS) proved transradial access significantly lowers major bleeding, pseudoaneurysm/retroperitoneal haematoma, and all-cause mortality in ACS compared with transfemoral access, with greatest absolute benefit in elderly, female, and obese anticoagulated patients. Both ESC and ACC/AHA guidelines assign transradial access a Class I, Level A default recommendation.',
    incorrectOptionExplanations: {
      '0': 'Obese anticoagulated elderly women carry the highest retroperitoneal bleeding hazard with femoral access and benefit most from radial access.',
      '1': 'Brachial cutdown carries high nerve-injury and ischaemic complication rates.',
      '3': 'Bilateral femoral access is reserved for complex CTO/MCS cases.',
      '4': 'The superficial compressible radial artery is far safer than the femoral artery during anticoagulation.',
    },
    pathophysiology:
      'The superficial radial artery sits over bone with dual palmar arch supply, enabling reliable patent haemostasis without retroperitoneal bleeding risk.',
    clinicalReasoning:
      'Anticoagulated obese elderly woman + NSTEMI -> Class I, Level A default TRANSRADIAL access.',
    clinicalManagementImplications:
      'Perform transradial PCI with patent haemostasis post-procedure; reserve ultrasound-guided femoral access for large-bore MCS or unfeasible radial anatomy.',
    examinationPearl:
      'Transradial access is CLASS I, Level A default for coronary angiography and PCI (reduces major bleeding, vascular complications, AND ACS mortality)!',
    commonExaminationTrap:
      'Defaulting to transfemoral access in an obese anticoagulated NSTEMI patient without radial contraindications.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0481',
    batchId: 'phase-7a-batch-10',
    title: 'Coronary no-reflow phenomenon during primary PCI — distal microcatheter intracoronary vasodilators',
    category: 'Interventional cardiology',
    subcategory: 'Primary PCI complications — microvascular obstruction and no-reflow',
    learningObjective: 'Recognise acute coronary no-reflow (TIMI 0–1 flow despite patent epicardial stent with no dissection/thrombus) caused by distal microvascular embolisation/spasm, and treat via distal microcatheter intracoronary vasodilators (adenosine, nitroprusside, verapamil, nicardipine) +/- bailout GP IIb/IIIa inhibitor.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '65-year-old man undergoing primary PCI for a high-thrombus-burden proximal RCA inferior STEMI.',
    medicalHistory: 'Presented 5 hours after chest pain onset; stented in proximal RCA.',
    clinicalExamination: 'BP 98/62 mmHg, HR 82 bpm, recurrent chest pain and inferior ST elevation immediately after post-dilation.',
    clinicalVignette:
      'Immediately after post-dilating a freshly stented thrombus-laden proximal RCA during primary PCI, contrast stagnates (TIMI 0–1 flow) with worsening chest pain and rising ST elevation. Angiography confirms a widely patent stent with NO edge dissection, NO stent thrombosis, and NO epicardial spasm. What is the diagnosis and immediate cath-lab therapy?',
    investigations: [
      { label: 'Post-Stent Angiogram', value: 'Widely patent proximal RCA stent (no dissection/epicardial spasm), abrupt drop to TIMI 0–1 flow', abnormal: true },
    ],
    options: [
      'Perform repeated high-pressure post-dilatations with an oversized balloon to push contrast forward',
      'Administer intravenous beta-blocker immediately',
      'Stop heparin and administer protamine sulphate immediately',
      'Acute coronary no-reflow due to distal microvascular atherothrombotic embolisation and arteriolar spasm — deliver targeted distal intracoronary vasodilators (adenosine, nitroprusside, verapamil, or nicardipine via a distal microcatheter so drug reaches the microvascular bed), consider bailout GP IIb/IIIa inhibitor for heavy thrombus, and support perfusion pressure',
      'Deploy three additional overlapping stents down the distal RCA',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'No-reflow (abrupt TIMI 0–1 flow despite a patent epicardial vessel without dissection, spasm, or proximal thrombus) reflects distal microvascular embolisation, neutrophil plugging, oedema, and arteriolar spasm. After excluding mechanical causes and confirming therapeutic ACT, administer microvascular vasodilators (IC adenosine, sodium nitroprusside, verapamil, or nicardipine; or IC epinephrine in refractory hypotensive cases) through a DISTAL microcatheter or over-the-wire balloon so the drug reaches the distal microvasculature rather than washing out into the aorta, plus bailout GP IIb/IIIa inhibition for heavy thrombus.',
    incorrectOptionExplanations: {
      '0': 'Repeated balloon inflations shower even more atherothrombotic debris distally and worsen no-reflow.',
      '1': 'Beta-blockers do not dilate constricted resistance arterioles and worsen hypotension/bradycardia.',
      '2': 'Reversing heparin with protamine inside a fresh stent precipitates catastrophic acute stent thrombosis.',
      '4': 'Stenting an unobstructed distal epicardial artery fails to treat the microcirculation.',
    },
    pathophysiology:
      'Crushed lipid-rich plaque and thrombus shower distal arterioles (<200 µm), inducing endothelin/serotonin-mediated microvascular spasm, neutrophil micro-plugs, and reperfusion oedema.',
    clinicalReasoning:
      'High-thrombus STEMI post-stent + patent stent (no dissection) + TIMI 0–1 = NO-REFLOW -> distal microcatheter IC vasodilators (adenosine/nitroprusside/nicardipine/verapamil) +/- bailout GP IIb/IIIa.',
    clinicalManagementImplications:
      'Deliver vasodilators distally via microcatheter, monitor for transient heart block/hypotension, and avoid further unnecessary post-dilatations.',
    examinationPearl:
      'PCI No-Reflow (patent stent, no dissection, TIMI 0–1): Deliver IC vasodilators (adenosine, nitroprusside, verapamil, nicardipine) via a DISTAL microcatheter! NEVER reverse heparin or keep post-dilating!',
    commonExaminationTrap:
      'Injecting vasodilators only from the guide catheter in TIMI 0 flow (washing out into the aorta) or re-ballooning the stent.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C-LD' },
    ],
    relatedModuleLinks: ['angiography'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0482',
    batchId: 'phase-7a-batch-10',
    title: 'Severe calcific coronary lesion preparation — intravascular lithotripsy (IVL) and atherectomy guided by OCT/IVUS',
    category: 'Interventional cardiology',
    subcategory: 'Heavily calcified coronary lesions — calcium modification prior to stenting',
    learningObjective: 'Recognise the OCT calcium "rule of 5s" (arc >180°, thickness >0.5 mm, length >5 mm) predicting stent underexpansion, and perform dedicated calcium modification (IVL or rotational/orbital atherectomy) with confirmed 1:1 non-compliant balloon expansion BEFORE deploying any stent.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '75-year-old man with CKD undergoing PCI of a heavily calcified proximal LAD lesion.',
    medicalHistory: 'Refractory effort angina; angiography reveals dense concentric tram-track proximal LAD calcium.',
    clinicalExamination: 'BP 132/76 mmHg, HR 66 bpm.',
    clinicalVignette:
      'During PCI of a severely calcified proximal LAD stenosis, OCT shows 320° concentric calcium with thickness 1.1 mm and length 14 mm, and a 3.0 mm non-compliant balloon at 18 atm leaves a persistent "dog-bone" waist. What is the critical procedural step BEFORE deploying a drug-eluting stent?',
    investigations: [
      { label: 'OCT & Balloon Expansion', value: '320° circumferential calcium, thickness 1.1 mm, length 14 mm; NC balloon fails to expand ("dog-bone" waist)', abnormal: true },
    ],
    options: [
      'Deploy the drug-eluting stent immediately across the unexpanded calcific ring and attempt post-dilation afterwards',
      'Perform dedicated calcium modification FIRST — intravascular lithotripsy (IVL, ideal for thick deep circumferential calcium >180°/0.5 mm) or rotational/orbital atherectomy — and confirm full 1:1 non-compliant balloon expansion and calcium fractures on OCT/IVUS BEFORE deploying any stent',
      'Implant an undersized 2.0 mm stent inside the 3.5 mm proximal LAD to avoid the calcium',
      'Abandon anticoagulation and administer systemic calcium-channel blockers',
      'Inflate a semi-compliant balloon to 30 atm to burst the proximal LAD wall',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Stent underexpansion in an unyielding calcified ring is the leading mechanical cause of stent thrombosis and restenosis. On OCT, the Fujino "Rule of 5s" (calcium arc >180°, thickness >0.5 mm, length >5 mm) strongly predicts underexpansion. NEVER deploy a stent across an unexpanded lesion ("dog-bone" waist)! Modify calcium FIRST — intravascular lithotripsy (IVL) uses acoustic sonic pressure waves to fracture both superficial and deep circumferential calcium safely when a balloon crosses, while rotational/orbital atherectomy debulks uncrossable or bulky luminal calcium. Confirm complete 1:1 NC balloon expansion before stent implantation.',
    incorrectOptionExplanations: {
      '0': 'Deploying a stent inside an unexpanded calcified ring traps an underexpanded stent, driving acute stent thrombosis and restenosis.',
      '2': 'Undersizing a 2.0 mm stent in a 3.5 mm proximal LAD creates severe malapposition and thrombosis.',
      '3': 'Calcium channel blockers do not dissolve hydroxyapatite vascular calcium.',
      '4': 'Extreme semi-compliant balloon inflation causes eccentric rupture of the non-calcified wall and lethal Ellis Type III perforation.',
    },
    pathophysiology:
      'Thick circumferential hydroxyapatite rings resist radial expansion; acoustic shockwaves (IVL) or atherectomy create transmural fractures that restore vessel compliance.',
    clinicalReasoning:
      'OCT 320° calcium, 1.1 mm thick, 14 mm long + NC balloon waist -> NEVER stent yet -> modify calcium FIRST (IVL or atherectomy) -> confirm full 1:1 NC expansion -> THEN stent!',
    clinicalManagementImplications:
      'Confirm calcium fracture and adequate minimal stent area (>5.5 mm² in proximal non-LM LAD) on final OCT/IVUS.',
    examinationPearl:
      'OCT Calcification "Rule of 5s": arc >180°, thickness >0.5 mm, length >5 mm -> high stent-underexpansion risk! Golden rule: NEVER deploy a stent until a 1:1 NC balloon expands fully (use IVL or atherectomy FIRST)!',
    commonExaminationTrap:
      'Stenting across an unexpanded calcified waist hoping post-dilation will fix it later.',
    guidelineIds: [
      { id: 'eapci-2019-intracoronary-imaging-p2', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angiography'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0483',
    batchId: 'phase-7a-batch-10',
    title: 'Icosapent ethyl (pure EPA 4 g/day) for persistent hypertriglyceridaemia in statin-treated CVD — REDUCE-IT trial',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Hypertriglyceridaemia and residual cardiovascular risk',
    learningObjective: 'Apply REDUCE-IT showing purified icosapent ethyl 4 g/day cuts MACE by 25% (HR 0.75) in statin-treated ASCVD/high-risk diabetes with TG 1.5–5.6 mmol/L (135–499 mg/dL), noting modest AF/bleeding excess and neutral mixed EPA+DHA (STRENGTH) / fibrate (PROMINENT) trials.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man with established CAD and type 2 diabetes on atorvastatin 80 mg + ezetimibe with LDL-C 1.3 mmol/L and TG 3.2 mmol/L.',
    medicalHistory: 'HbA1c 6.7%, no history of atrial fibrillation.',
    clinicalExamination: 'BP 124/74 mmHg, HR 66 bpm, BMI 29 kg/m².',
    clinicalVignette:
      'A 64-year-old man with CAD and type 2 diabetes achieves LDL-C 1.3 mmol/L on atorvastatin 80 mg plus ezetimibe, yet fasting triglycerides remain 3.2 mmol/L (283 mg/dL). Based on REDUCE-IT and the 2025 ESC/EAS Dyslipidaemia guidelines, which agent is recommended (Class IIa) to reduce recurrent MACE — and what arrhythmia side effect must be counselled?',
    investigations: [
      { label: 'Lipid Panel', value: 'LDL-C 1.3 mmol/L (at target); fasting TG 3.2 mmol/L (283 mg/dL)', abnormal: true },
    ],
    options: [
      'Fenofibrate 160 mg daily — proven to cut MACE by 35% on top of statins in PROMINENT and ACCORD',
      'Over-the-counter mixed fish oil (EPA + DHA) 1 g daily — proven identical to icosapent ethyl in STRENGTH',
      'High-dose purified icosapent ethyl (EPA ethyl ester, 2 g twice daily = 4 g/day) — reduced 5-point MACE by 25% (HR 0.75) and CV death by 20% in REDUCE-IT, with a known modest excess of atrial fibrillation hospitalisation (3.1% vs 2.1%) and minor bleeding',
      'Gemfibrozil 600 mg twice daily combined with atorvastatin 80 mg',
      'Oral niacin 2 g daily',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In REDUCE-IT (NEJM 2019), purified high-dose icosapent ethyl (2 g BD) lowered 5-point MACE by 25% (HR 0.75, NNT 21) and CV death by 20% in statin-treated ASCVD/high-risk diabetes with TG 135–499 mg/dL — whereas mixed EPA+DHA (STRENGTH) and pemafibrate (PROMINENT) were neutral. Counsel patients on the modest absolute rise in atrial fibrillation/flutter and minor bleeding.',
    incorrectOptionExplanations: {
      '0': 'Fibrates (ACCORD, PROMINENT) failed to reduce MACE on top of statins (used mainly for pancreatitis prevention at severe TG >5.6–10 mmol/L).',
      '1': 'Mixed EPA+DHA supplements failed in STRENGTH, VITAL, and ASCEND and are NOT interchangeable with pure icosapent ethyl.',
      '3': 'Gemfibrozil plus statin causes severe rhabdomyolysis and is strictly contraindicated.',
      '4': 'Niacin failed to cut MACE in AIM-HIGH and HPS2-THRIVE.',
    },
    pathophysiology:
      'High-dose purified EPA integrates into plaque cell membranes, attenuating vascular inflammation, lipid oxidation, and platelet aggregation beyond triglyceride reduction.',
    clinicalReasoning:
      'Statin-treated ASCVD + LDL-C at target + TG 1.5–5.6 mmol/L -> REDUCE-IT -> icosapent ethyl 2 g BD (Class IIa) + counsel on modest AF/bleeding excess.',
    clinicalManagementImplications:
      'Prescribe icosapent ethyl 2 g twice daily with food and monitor for AF symptoms.',
    examinationPearl:
      'REDUCE-IT: Pure icosapent ethyl 4 g/day (TG 1.5–5.6 mmol/L on statin) cuts MACE 25% (HR 0.75)! Watch for modest ATRIAL FIBRILLATION excess! Mixed EPA/DHA (STRENGTH) & fibrates (PROMINENT) were NEUTRAL!',
    commonExaminationTrap:
      'Substituting OTC mixed fish oil or fenofibrate for pure icosapent ethyl, or combining gemfibrozil with a statin.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-diabetes-cvd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-reduce-it'],
    relatedModuleLinks: ['trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0484',
    batchId: 'phase-7a-batch-10',
    title: 'ESC extreme-risk LDL-C target (<1.0 mmol/L / <40 mg/dL) for recurrent vascular events within 2 years',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Extreme cardiovascular risk — stepwise LDL-C targets and PCSK9 inhibition',
    learningObjective: 'Identify the ESC/EAS extreme-risk threshold (second vascular event within 2 years on maximally tolerated statin) where LDL-C <1.0 mmol/L (<40 mg/dL) may be considered (Class IIb) using PCSK9 inhibition (evolocumab/alirocumab, Class I).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '61-year-old man sustaining a second ACS (NSTEMI) 14 months after an index STEMI despite full adherence to rosuvastatin 40 mg + ezetimibe 10 mg.',
    medicalHistory: 'LDL-C today is 1.5 mmol/L (58 mg/dL); non-smoker, normotensive.',
    clinicalExamination: 'BP 122/72 mmHg, HR 64 bpm, stable post-PCI.',
    clinicalVignette:
      'A 61-year-old man experiences a second ACS (NSTEMI) 14 months after an index STEMI despite verified adherence to rosuvastatin 40 mg and ezetimibe 10 mg, with LDL-C 1.5 mmol/L (58 mg/dL). Under ESC/EAS Dyslipidaemia guidelines, what intensified LDL-C goal and pharmacological upgrade are indicated?',
    investigations: [
      { label: 'Lipid Profile on Max Statin + Ezetimibe', value: 'LDL-C 1.5 mmol/L (58 mg/dL) during 2nd ACS within 14 months', abnormal: true },
    ],
    options: [
      'Maintain current therapy unchanged because LDL-C 1.5 mmol/L is already below 1.8 mmol/L',
      'Stop ezetimibe and switch to pravastatin 40 mg',
      'Very-high-risk baseline target is <1.4 mmol/L (<55 mg/dL) + >=50% drop (Class I), AND because he had a second vascular event within 2 years on maximally tolerated statin, an intensified LDL-C target of <1.0 mmol/L (<40 mg/dL) may be considered (Class IIb) — add a PCSK9 inhibitor (evolocumab or alirocumab, Class I, Level A per FOURIER / ODYSSEY OUTCOMES)',
      'Initiate bile acid sequestrant monotherapy because PCSK9 inhibitors are contraindicated post-ACS',
      'LDL-C below 1.0 mmol/L causes dementia and haemorrhagic stroke so levels must remain above 1.4 mmol/L',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In very-high-risk ASCVD, ESC/EAS guidelines mandate LDL-C <1.4 mmol/L (<55 mg/dL) AND >=50% reduction (Class I), making addition of a PCSK9 inhibitor (evolocumab/alirocumab — FOURIER, ODYSSEY OUTCOMES) Class I, Level A when LDL-C remains 1.5 mmol/L on statin + ezetimibe. Moreover, a second vascular event within 2 years on maximally tolerated statin identifies "extreme risk" where targeting LDL-C <1.0 mmol/L (<40 mg/dL) may be considered (Class IIb), with EBBINGHAUS and FOURIER-OLE proving safety without neurocognitive harm.',
    incorrectOptionExplanations: {
      '0': '1.5 mmol/L fails even the standard very-high-risk goal (<1.4 mmol/L), and recurrent ACS within 2 years qualifies for <1.0 mmol/L.',
      '1': 'Downgrading to moderate-intensity pravastatin markedly raises recurrent MI risk.',
      '3': 'PCSK9 inhibitors are Class I, Level A in post-ACS patients not at LDL-C goal on statin + ezetimibe.',
      '4': 'EBBINGHAUS and FOURIER-OLE showed no neurocognitive harm or excess ICH even at LDL-C <0.5 mmol/L.',
    },
    pathophysiology:
      'PCSK9 blockade prevents lysosomal degradation of hepatic LDL receptors, driving an additional 50–60% LDL-C drop and promoting fibrous-cap thickening and plaque regression.',
    clinicalReasoning:
      '2nd ACS within 14 mo (<2 yr) on max statin + ezetimibe + LDL-C 1.5 -> add PCSK9i (Class I) -> target <1.4 mmol/L (Class I) and consider <1.0 mmol/L (Class IIb extreme risk)!',
    clinicalManagementImplications:
      'Start evolocumab 140 mg SC q2wk or alirocumab 75–150 mg SC q2wk prior to discharge and recheck lipids at 4–6 weeks.',
    examinationPearl:
      'ESC/EAS LDL-C targets: High risk <1.8 (<70); Very high risk <1.4 (<55) + >=50% drop; 2nd vascular event within 2 yr on max statin (Extreme risk) -> consider <1.0 mmol/L (<40 mg/dL, Class IIb)! No cognitive harm (EBBINGHAUS)!',
    commonExaminationTrap:
      'Accepting LDL-C 1.5 mmol/L in recurrent ACS or fearing neurocognitive decline below 1.0 mmol/L.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-fourier', 'trial-odyssey-outcomes', 'trial-improve-it'],
    relatedModuleLinks: ['trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0485',
    batchId: 'phase-7a-batch-10',
    title: 'Coronary artery calcium (CAC) scoring for primary-prevention statin reclassification — MESA "power of zero"',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Primary prevention — CAC = 0 deferral and high-risk exceptions',
    learningObjective: 'Apply ACC/AHA Primary Prevention and SCCT CAC consensus using CAC = 0 to safely defer statin therapy in borderline/intermediate-risk adults (EXCEPT active smokers, diabetics, LDL >=190, or premature family CAD), while CAC >=100 strongly favours statin initiation.',
    difficulty: 'Foundation',
    questionType: 'Risk stratification',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old asymptomatic non-smoking woman with intermediate 10-year ASCVD risk (8.5%) uncertain about starting a statin.',
    medicalHistory: 'No diabetes, no premature family CAD, LDL-C 3.4 mmol/L (132 mg/dL), BP 126/76 mmHg.',
    clinicalExamination: 'Normal physical exam.',
    clinicalVignette:
      'A 58-year-old non-smoking, non-diabetic woman with 10-year ASCVD risk 8.5% and LDL-C 3.4 mmol/L is hesitant to start lifelong statin therapy. A gated coronary artery calcium (CAC) CT scan returns an Agatston score of 0. Under ACC/AHA Primary Prevention guidelines and MESA, how should CAC = 0 guide management?',
    investigations: [
      { label: 'Coronary Artery Calcium', value: 'Agatston CAC = 0; non-smoker, non-diabetic, no premature family CAD', abnormal: false },
    ],
    options: [
      'Start high-intensity rosuvastatin 40 mg plus evolocumab immediately despite CAC = 0',
      'Proceed directly to invasive coronary angiography because CAC = 0 misses severe left main stenosis in asymptomatic intermediate-risk women',
      'CAC = 0 ("power of zero") reclassifies her 10-year ASCVD risk substantially downward (~1–2%/10 yr in MESA), making it reasonable (Class IIa) to defer statin therapy, reinforce lifestyle optimisation, and reassess in 3–5 years (noting CAC = 0 does NOT override statin therapy in active smokers, diabetes, LDL >=190 mg/dL, or strong premature family CAD)',
      'Start aspirin 100 mg daily instead of a statin for primary prevention',
      'Repeat the CAC CT scan every 6 months',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In borderline/intermediate-risk asymptomatic adults (5–20% 10-year ASCVD risk) with uncertain statin preference, CAC = 0 predicts a very low 10-year event rate (<1–2% in MESA) and supports safely deferring statin therapy with lifestyle measures and 3–5 year reassessment (Class IIa) — EXCEPT in active smokers, diabetics, LDL-C >=4.9 mmol/L (>=190 mg/dL), or strong premature family history of ASCVD. Conversely, CAC >=100 (or >=75th percentile) strongly supports initiating statin therapy.',
    incorrectOptionExplanations: {
      '0': 'CAC = 0 in a non-smoking, non-diabetic intermediate-risk woman favours deferral, not maximal statin + PCSK9i.',
      '1': 'Invasive angiography is unindicated in asymptomatic primary prevention with CAC = 0.',
      '3': 'Primary-prevention aspirin increases bleeding without net benefit in low-risk/CAC = 0 adults (ARRIVE/ASPREE).',
      '4': 'Rescanning earlier than 3–5 years adds unnecessary radiation without clinical value.',
    },
    pathophysiology:
      'Coronary calcification reflects cumulative subclinical plaque burden; CAC = 0 indicates minimal short-to-medium-term plaque-rupture risk in non-smoking, non-diabetic adults.',
    clinicalReasoning:
      'Intermediate risk (8.5%) + non-smoker/non-diabetic + CAC = 0 -> MESA "power of zero" (Class IIa) -> defer statin + lifestyle + reassess in 3–5 yr.',
    clinicalManagementImplications:
      'Optimise diet, exercise, and BP and schedule repeat risk evaluation in 3–5 years.',
    examinationPearl:
      'CAC Primary Prevention (MESA / ACC-AHA): CAC = 0 -> defer statin 3–5 yr (UNLESS smoker, diabetes, LDL >=190, or premature family CAD!); CAC >=100 or >=75th percentile -> START statin!',
    commonExaminationTrap:
      'Using CAC = 0 to withhold statins in a diabetic or active smoker, or starting primary-prevention aspirin.',
    guidelineIds: [
      { id: 'acc-aha-2019-primary-prevention', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
      { id: 'scct-2021-plaque-cac-consensus', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-mesa-cac-2008'],
    relatedModuleLinks: ['ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0486',
    batchId: 'phase-7a-batch-10',
    title: 'True resistant hypertension — fourth-line spironolactone (PATHWAY-2) and avoiding dual RAAS blockade',
    category: 'Hypertension',
    subcategory: 'Resistant hypertension — spironolactone fourth-line superiority',
    learningObjective: 'Confirm true resistant hypertension (ABPM/HBPM + adherence + optimal triple A+C+D therapy) and select low-dose spironolactone 25–50 mg daily as #1 fourth-line agent (PATHWAY-2) when K+ <=4.5 and eGFR >=30–45.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old man with confirmed true resistant hypertension (daytime ABPM 154/94 mmHg) on optimal triple therapy.',
    medicalHistory: 'Verified adherence to telmisartan 80 mg, amlodipine 10 mg, chlorthalidone 25 mg; eGFR 68, K+ 3.9 mmol/L; secondary causes excluded.',
    clinicalExamination: 'BP 158/96 mmHg, HR 72 bpm, BMI 31 kg/m².',
    clinicalVignette:
      'A 58-year-old man has confirmed true resistant hypertension (daytime ABPM 154/94 mmHg, verified adherence, secondary causes excluded) despite maximal telmisartan 80 mg, amlodipine 10 mg, and chlorthalidone 25 mg daily. His eGFR is 68 mL/min/1.73 m² and K+ is 3.9 mmol/L. Under the 2024 ESC Hypertension guidelines and PATHWAY-2 trial, what is the FIRST-CHOICE fourth-line drug?',
    investigations: [
      { label: '24-Hour ABPM & Labs', value: 'Daytime ABPM 154/94 mmHg on ARB + CCB + chlorthalidone; eGFR 68; K+ 3.9 mmol/L', abnormal: true },
    ],
    options: [
      'Add lisinopril 20 mg daily to telmisartan 80 mg for dual RAAS blockade',
      'Add low-dose spironolactone 25 mg daily (titrating to 50 mg if needed while monitoring K+ and eGFR — clearly superior to bisoprolol and doxazosin in PATHWAY-2)',
      'Stop chlorthalidone and switch to clonidine monotherapy',
      'Add diltiazem 240 mg to amlodipine 10 mg',
      'Proceed directly to bilateral surgical adrenalectomy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In PATHWAY-2 (Lancet 2015), spironolactone 25–50 mg daily reduced home systolic BP significantly more than bisoprolol, doxazosin, or placebo in true resistant hypertension on optimal triple A+C+D therapy, establishing spironolactone as the #1 fourth-line agent (2024 ESC HTN Class IIa, Level B) when K+ <=4.5 mmol/L and eGFR >=30–45 (eplerenone, amiloride, beta-blocker, or doxazosin if intolerant). Dual RAAS blockade (ACEi + ARB) is Class III Harm.',
    incorrectOptionExplanations: {
      '0': 'Combining ACEi + ARB increases hyperkalaemia, AKI, and hypotension without CV benefit (ONTARGET — Class III Harm).',
      '2': 'Stopping the diuretic worsens sodium retention, and clonidine carries severe rebound hypertension risk.',
      '3': 'Combining CCBs is inferior to spironolactone in resistant HTN.',
      '4': 'Adrenalectomy is strictly for AVS-proven unilateral aldosterone-producing adenoma.',
    },
    pathophysiology:
      'True resistant hypertension is predominantly a low-renin sodium-retaining state; mineralocorticoid receptor blockade directly reverses distal nephron Na+ retention.',
    clinicalReasoning:
      'Confirmed true resistant HTN (ABPM + adherence + ARB/CCB/chlorthalidone) + eGFR 68 + K+ 3.9 -> PATHWAY-2 -> spironolactone 25–50 mg OD fourth-line!',
    clinicalManagementImplications:
      'Start spironolactone 25 mg daily, reinforce sodium restriction (<5 g salt/day), and recheck K+ and creatinine in 2–4 weeks.',
    examinationPearl:
      'True Resistant HTN (PATHWAY-2): Verify ABPM + adherence + A+C+D -> #1 fourth-line drug = SPIRONOLACTONE 25–50 mg (if K+ <=4.5 & eGFR >=30–45)! NEVER combine ACEi + ARB (Class III Harm)!',
    commonExaminationTrap:
      'Combining an ACE inhibitor with an ARB or choosing doxazosin ahead of spironolactone.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0487',
    batchId: 'phase-7a-batch-10',
    title: 'Hypertensive encephalopathy — controlled 20–25% MAP reduction to prevent watershed ischaemia',
    category: 'Hypertension',
    subcategory: 'Hypertensive emergencies — organ-specific acute BP targets',
    learningObjective: 'Distinguish acute BP reduction rates in hypertensive emergencies: hypertensive encephalopathy/malignant HTN requires controlled 20–25% MAP lowering via titratable IV labetalol/nicardipine (NOT rapid normalisation to 120/80, avoiding watershed stroke and sublingual nifedipine), unlike acute aortic dissection (HR <60, SBP <120 immediately).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '56-year-old man presenting with confusion, severe headache, bilateral grade IV papilloedema, and BP 228/134 mmHg (CT head/CTA aorta negative).',
    medicalHistory: 'Stopped antihypertensives 4 months ago; creatinine 168 µmol/L.',
    clinicalExamination: 'BP 228/134 mmHg, HR 92 bpm, bilateral papilloedema and flame haemorrhages, mildly confused.',
    clinicalVignette:
      'A 56-year-old man presents with hypertensive encephalopathy (confusion, headache, bilateral papilloedema, BP 228/134 mmHg; CT head excludes stroke/haemorrhage and CTA excludes aortic dissection). Under the 2024 ESC Hypertension guidelines, what is the safe initial rate and target of IV blood pressure lowering?',
    investigations: [
      { label: 'Presentation & Imaging', value: 'BP 228/134 mmHg; bilateral papilloedema; CT head & CTA aorta negative', abnormal: true },
    ],
    options: [
      'Administer sublingual nifedipine 20 mg to lower BP to 110/70 mmHg within 10 minutes',
      'Lower mean arterial pressure (MAP) immediately by 20–25% (NOT to normal 120/80!) using a titratable IV agent (IV labetalol or nicardipine) to reverse vasogenic cerebral oedema WITHOUT precipitating watershed cerebral or renal ischaemia across the right-shifted autoregulatory curve',
      'Withhold all antihypertensives for 48 hours until papilloedema resolves spontaneously',
      'Drop systolic BP below 100 mmHg within 15 minutes using IV nitroprusside bolus',
      'Start oral spironolactone alone and discharge home',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Chronic severe hypertension shifts cerebral autoregulation rightward. In hypertensive encephalopathy / malignant hypertension (without aortic dissection or pulmonary oedema), abruptly normalising BP to 120/80 mmHg drops perfusion below the lower autoregulatory threshold, causing watershed stroke, cortical blindness, and AKI. The 2024 ESC target is an immediate controlled 20–25% MAP reduction using titratable IV labetalol or nicardipine (never sublingual nifedipine), contrasting with acute aortic dissection (HR <60 and SBP <120 within 20 min).',
    incorrectOptionExplanations: {
      '0': 'Sublingual nifedipine causes unpredictable BP collapse, stroke, and MI and is strictly contraindicated.',
      '2': 'Hypertensive encephalopathy with papilloedema is a medical emergency requiring immediate IV titratable BP reduction.',
      '3': 'Lowering SBP from 228 to <100 mmHg (>55% drop) induces catastrophic watershed cerebral infarction.',
      '4': 'Oral outpatient management is unsafe in acute hypertensive encephalopathy.',
    },
    pathophysiology:
      'Extreme BP breaches upper cerebral autoregulation (vasogenic oedema), while chronic arteriolar hypertrophy shifts the lower autoregulatory limit upward so >25% abrupt reduction induces watershed ischaemia.',
    clinicalReasoning:
      'BP 228/134 + papilloedema + confusion (dissection/haemorrhage excluded) = hypertensive encephalopathy -> IV labetalol/nicardipine -> lower MAP 20–25% (NEVER sublingual nifedipine!).',
    clinicalManagementImplications:
      'Admit to ICU/HDU with arterial line, titrate IV labetalol or nicardipine to a 20–25% MAP drop, and transition gradually to oral combination therapy.',
    examinationPearl:
      'Hypertensive Emergency targets (2024 ESC): Encephalopathy / Malignant HTN = lower MAP 20–25% (IV labetalol/nicardipine; NEVER sublingual nifedipine!); Acute Aortic Dissection = HR <60 FIRST then SBP <120 within 20 min!',
    commonExaminationTrap:
      'Normalising BP rapidly to 120/80 mmHg in hypertensive encephalopathy or giving sublingual nifedipine.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0488',
    batchId: 'phase-7a-batch-10',
    title: 'Phaeochromocytoma perioperative blockade — mandatory alpha-blockade BEFORE beta-blockade',
    category: 'Hypertension',
    subcategory: 'Secondary hypertension — phaeochromocytoma pharmacological safety',
    learningObjective: 'Enforce the mandatory preoperative sequence in phaeochromocytoma: ALWAYS start alpha-blockade (doxazosin or phenoxybenzamine) for 7–14 days with high salt/fluid intake BEFORE introducing any beta-blocker, preventing unopposed alpha-1 hypertensive crisis.',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '44-year-old woman with paroxysmal hypertension (210/118 mmHg), headaches, diaphoresis, and a 4.5 cm left adrenal phaeochromocytoma.',
    medicalHistory: 'Plasma free metanephrines elevated 8-fold above ULN; scheduled for laparoscopic adrenalectomy.',
    clinicalExamination: 'BP 168/102 mmHg, HR 108 bpm between paroxysms.',
    clinicalVignette:
      'A 44-year-old woman with a confirmed 4.5 cm left adrenal phaeochromocytoma (plasma free metanephrines 8x ULN) has resting BP 168/102 mmHg and HR 108 bpm before planned adrenalectomy. Which preoperative pharmacological sequence is MANDATORY to avoid precipitating a lethal hypertensive crisis?',
    investigations: [
      { label: 'Biochemistry & CT', value: 'Plasma free metanephrines 8x ULN; 4.5 cm left adrenal phaeochromocytoma', abnormal: true },
    ],
    options: [
      'Start high-dose oral propranolol FIRST to control her HR of 108 bpm before giving any alpha-blocker',
      'Give IV labetalol monotherapy as sole preoperative blockade without alpha-1 blockade',
      'Perform immediate CT-guided biopsy of the adrenal mass prior to medical blockade',
      'Initiate ALPHA-adrenergic blockade FIRST (doxazosin or phenoxybenzamine for 7–14 days) alongside high sodium and fluid intake to expand contracted intravascular volume — and ONLY add a beta-blocker AFTER adequate alpha-blockade is established if reflex tachycardia persists',
      'Withhold all antihypertensives until anaesthetic induction',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Starting a beta-blocker FIRST in phaeochromocytoma blocks vasodilatory beta-2 receptors while leaving intense catecholamine alpha-1 vasoconstriction unopposed — triggering catastrophic hypertensive crisis and pulmonary oedema! Alpha-blockade (doxazosin or phenoxybenzamine) MUST ALWAYS be established first for 7–14 days with generous salt/fluids (reversing chronic catecholamine volume contraction), adding a beta-blocker ONLY afterwards for persistent tachycardia. Never biopsy a suspected phaeochromocytoma.',
    incorrectOptionExplanations: {
      '0': 'Beta-blocker before alpha-blockade provokes unopposed alpha-1 hypertensive crisis.',
      '1': 'Labetalol has a strong beta:alpha ratio (~7:1 IV) and can paradoxically worsen BP if used first alone.',
      '2': 'Adrenal biopsy of an unblocked phaeochromocytoma is strictly contraindicated (fatal catecholamine storm).',
      '4': 'Operating on an unblocked phaeochromocytoma carries high perioperative mortality.',
    },
    pathophysiology:
      'Beta-2 blockade eliminates peripheral vasodilation during catecholamine surges, leaving unopposed alpha-1 arteriolar constriction and extreme SVR elevation.',
    clinicalReasoning:
      'Confirmed phaeochromocytoma -> ALPHA-BLOCKADE FIRST (doxazosin/phenoxybenzamine 7–14 days + salt/fluids) -> THEN beta-blocker! NEVER beta-blocker first, NEVER biopsy!',
    clinicalManagementImplications:
      'Coordinate endocrinology and surgery for 7–14 days of alpha-blockade titration and post-resection hypotension/hypoglycaemia vigilance.',
    examinationPearl:
      'Phaeochromocytoma golden rule: ALPHA-BLOCKER FIRST (doxazosin/phenoxybenzamine + salt/fluids 7–14 d), THEN beta-blocker! Beta-blocker first = UNOPPOSED ALPHA-1 crisis! Never biopsy!',
    commonExaminationTrap:
      'Treating tachycardia (108 bpm) in phaeochromocytoma with propranolol before establishing alpha-blockade.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),
];
