/**
 * Phase 7A General Cardiology Question Bank — Batch 3C (GC-0126 to GC-0138)
 * Categories: Echocardiography Principles (2), Advanced Cardiac Imaging (2),
 * Interventional Cardiology (2), Preventive Cardiology & Dyslipidaemia (3),
 * Hypertension (2), Pulmonary Hypertension (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_03C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0126',
    batchId: 'phase-7a-batch-03',
    title: 'Continuous-wave Doppler interrogation error and simplified Bernoulli gradient calculation',
    category: 'Echocardiography principles',
    subcategory: 'Doppler physics, angle dependence, and simplified Bernoulli equation',
    learningObjective: 'Apply the simplified Bernoulli equation and recognise how non-parallel Doppler beam alignment systematically underestimates peak transvalvular velocity and pressure gradients.',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '74-year-old man undergoing transthoracic echocardiography for exertional dyspnoea and a harsh ejection systolic murmur.',
    medicalHistory: 'Hypertension and calcific aortic valve sclerosis followed for 5 years. Recently developed exertional presyncope.',
    clinicalExamination: 'Slow-rising carotid pulse, absent A2, grade 4/6 late-peaking harsh systolic murmur radiating to both carotids; BP 128/76 mmHg, HR 72 bpm.',
    clinicalVignette:
      'A 74-year-old man with a slow-rising carotid pulse and late-peaking systolic murmur undergoes transthoracic echocardiography. From the apical 5-chamber view, continuous-wave (CW) Doppler across a heavily calcified aortic valve measures a peak velocity of 3.2 m/s (estimated peak gradient 41 mmHg), whereas the sonographer notes an intercept angle of roughly 35° between the ultrasound beam and an eccentric systolic jet. Repositioning the non-imaging Pedoff CW transducer to the right parasternal border aligns the beam parallel to the jet and records a peak velocity of 4.4 m/s (mean gradient 48 mmHg), with a tricuspid regurgitation jet peak velocity of 3.5 m/s and an estimated right atrial pressure of 8 mmHg. Which haemodynamic principle best explains this discrepancy and the pulmonary systolic pressure estimate?',
    investigations: [
      { label: 'Apical 5-chamber CW Doppler (35° off-axis)', value: 'AV Vmax 3.2 m/s (peak gradient 41 mmHg)', abnormal: true },
      { label: 'Right parasternal Pedoff CW Doppler (parallel)', value: 'AV Vmax 4.4 m/s (peak gradient 77 mmHg, mean gradient 48 mmHg); TR Vmax 3.5 m/s, RAP 8 mmHg', abnormal: true },
    ],
    options: [
      'Because measured velocity scales with cos(theta), off-axis interrogation >20° systematically underestimates true peak velocity (squaring the error in Delta P = 4v^2); the true peak aortic gradient is 77 mmHg and estimated PASP is 57 mmHg',
      'Because measured velocity scales with sin(theta), off-axis interrogation systematically overestimates true aortic velocity and the lower apical velocity of 3.2 m/s should be reported',
      'Angle correction software on continuous-wave Doppler should always be applied at 35° from the apical window rather than interrogating the right parasternal acoustic window',
      'The simplified Bernoulli equation (Delta P = 4v^2) yields a peak aortic gradient of 17.6 mmHg at 4.4 m/s and an estimated PASP of 22 mmHg at TR Vmax 3.5 m/s',
      'Pulsed-wave Doppler should replace continuous-wave Doppler across the calcified aortic orifice to avoid angle error and accurately capture velocities above 4.0 m/s',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the Doppler equation, measured velocity equals true velocity multiplied by cos(theta). Because cos(theta) <= 1, any misalignment between the ultrasound beam and blood flow jet ONLY UNDERESTIMATES true velocity (up to ~6% at 20°, but ~18% at 35°). Because the simplified Bernoulli equation squares velocity (Delta P = 4v^2), an 18% velocity underestimate causes a ~33% pressure gradient underestimate. Consequently, ASE/EACVI aortic stenosis guidelines mandate multi-window interrogation (apical, right parasternal, suprasternal, subcostal) with a small non-imaging Pedoff CW probe, reporting the HIGHEST well-defined velocity envelope: 4 x (4.4)^2 = 77.4 mmHg peak gradient, and estimated PASP = 4 x (3.5)^2 + 8 = 49 + 8 = 57 mmHg.',
    incorrectOptionExplanations: {
      '1': 'Doppler shift is proportional to cos(theta), not sin(theta), so misalignment always underestimates (never overestimates) true velocity; the highest true jet velocity must be reported.',
      '2': 'Manual angle correction is strictly discouraged in valvular CW Doppler because the 3D jet direction is unknown and angle-correction amplifies errors; instead, parallel acoustic windows such as the right parasternal border must be used.',
      '3': 'This forgets to square the velocity: 4 x (4.4)^2 = 77.4 mmHg (not 4 x 4.4 = 17.6 mmHg) and 4 x (3.5)^2 + 8 = 57 mmHg (not 4 x 3.5 + 8 = 22 mmHg).',
      '4': 'Pulsed-wave (PW) Doppler is bounded by the Nyquist limit and aliases severely at high stenotic velocities (>1.5–2.0 m/s), making it incapable of measuring a 4.4 m/s aortic stenosis jet.',
    },
    pathophysiology:
      'Convective acceleration across a discrete stenotic orifice dominates total pressure loss, allowing the full Bernoulli equation to simplify to Delta P = 4(V2^2 - V1^2), or 4V2^2 when proximal LVOT velocity V1 is <=1.0 m/s. Non-parallel beam alignment reduces detected Doppler shift by cos(theta), compounding quadratically in pressure estimation.',
    clinicalReasoning:
      'Whenever clinical examination (slow-rising pulse, absent A2) indicates severe AS despite moderate apical velocities, immediately suspect off-axis alignment and interrogate the right parasternal window with a Pedoff probe. Always check whether proximal LVOT velocity exceeds 1.5 m/s (where the expanded Bernoulli equation 4[V2^2 - V1^2] must be used).',
    clinicalManagementImplications:
      'Routine multi-window CW Doppler prevents misclassifying severe symptomatic aortic stenosis as moderate and directly alters referral timing for surgical or transcatheter aortic valve replacement.',
    examinationPearl:
      'Doppler misalignment ALWAYS underestimates velocity by cos(theta) and gradient by cos^2(theta); always report the HIGHEST parallel multi-window CW jet, and PASP = 4(TR Vmax)^2 + RAP.',
    commonExaminationTrap:
      'Forgetting to square velocity in 4v^2, omitting RAP when estimating PASP, or accepting an off-axis apical velocity without right parasternal Pedoff interrogation.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-2025-right-heart-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0127',
    batchId: 'phase-7a-batch-03',
    title: 'Differentiating aortic bioprosthetic stenosis from patient-prosthesis mismatch on echocardiography',
    category: 'Echocardiography principles',
    subcategory: 'Prosthetic heart valve haemodynamic assessment',
    learningObjective: 'Distinguish acquired prosthetic aortic valve stenosis (structural valve degeneration or thrombosis) from patient-prosthesis mismatch using Doppler velocity index, acceleration time, contour shape, and baseline fingerprint.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 105,
    patientDemographics: '69-year-old woman presenting 6 years after surgical bioprosthetic aortic valve replacement (21 mm stented porcine valve) with progressive dyspnoea.',
    medicalHistory: 'Post-operative baseline echo 2 months after surgery showed mean gradient 18 mmHg, peak velocity 2.7 m/s, Doppler velocity index (DVI) 0.44, and acceleration time (AT) 68 ms. Body surface area is 1.98 m^2.',
    clinicalExamination: 'BP 132/78 mmHg, HR 76 bpm, new grade 4/6 harsh late-peaking systolic murmur over the aortic area and soft basal crackles.',
    clinicalVignette:
      'A 69-year-old woman (BSA 1.98 m^2) presents with NYHA class III dyspnoea 6 years after implantation of a 21 mm surgical aortic bioprosthesis. Transthoracic echocardiography demonstrates thickened, restricted bioprosthetic leaflets with a peak aortic velocity of 4.3 m/s, mean transprosthetic gradient of 46 mmHg (up from 18 mmHg on her post-operative baseline study), Doppler velocity index (DVI = VTI_LVOT / VTI_PrAV) of 0.21, rounded symmetrical CW Doppler jet contour, acceleration time (AT) of 114 ms, AT/ejection time ratio of 0.41, and indexed effective orifice area (iEOA) of 0.48 cm^2/m^2. Which interpretation and next diagnostic step are most appropriate under the 2024 ASE Prosthetic Valve Guidelines?',
    investigations: [
      { label: 'Current TTE Doppler indices', value: 'Vmax 4.3 m/s, mean gradient 46 mmHg (delta +28 mmHg vs baseline), DVI 0.21, AT 114 ms, AT/ET 0.41, rounded jet contour', abnormal: true },
      { label: 'Post-operative baseline fingerprint', value: 'Vmax 2.7 m/s, mean gradient 18 mmHg, DVI 0.44, AT 68 ms', abnormal: false },
    ],
    options: [
      'Isolated severe patient-prosthesis mismatch present since implantation; reassure and continue annual transthoracic surveillance without further imaging',
      'Acquired intrinsic prosthetic valve obstruction (structural valve degeneration or valve thrombosis) evidenced by DVI <0.25, AT >100 ms, AT/ET >0.37, rounded contour, and >20 mmHg gradient rise; perform TOE and/or 4D cardiac CT to differentiate thrombosis from calcific degeneration',
      'High-flow state secondary to anaemia or paravalvular regurgitation; confirm by checking haemoglobin alone because DVI <0.25 excludes intrinsic leaflet obstruction',
      'Pressure recovery artefact within a small ascending aorta; no further imaging is required because prosthetic EOA is intrinsically unreliable after surgery',
      'Immediate empirical fibrinolysis with alteplase before performing transoesophageal echocardiography or gated 4D cardiac CT',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Per the 2024 ASE Guidelines for Evaluation of Prosthetic Valve Function, high prosthetic aortic gradients must be separated into (1) high-flow state, (2) patient-prosthesis mismatch (PPM), and (3) true acquired intrinsic obstruction (structural valve degeneration [SVD], leaflet thrombosis, or pannus). Key markers favouring intrinsic prosthetic stenosis over PPM or high flow are: DVI <0.25 (independent of LVOT measurement error), prolonged acceleration time (AT >100 ms), AT/ejection time ratio >0.37, a rounded late-peaking CW Doppler contour, AND a >20 mmHg mean gradient increase compared with the post-operative baseline fingerprint. By contrast, isolated PPM is present from baseline with a normal triangular early-peaking contour, AT <80–100 ms, and normal leaflet mobility. Urgent TOE and/or ECG-gated 4D cardiac CT is required to distinguish leaflet thrombosis (HALT — potentially reversible with anticoagulation) from calcific SVD or pannus.',
    incorrectOptionExplanations: {
      '0': 'Isolated PPM is static from the immediate post-operative baseline and typically exhibits a triangular early-peaking contour, AT <100 ms, and normal leaflet motion — not a +28 mmHg late gradient jump with DVI 0.21 and AT 114 ms.',
      '2': 'In a pure high-flow state, both LVOT and prosthetic velocities rise proportionally so the DVI remains normal (>0.30–0.35), AT stays short (<80–100 ms), and leaflet motion is normal.',
      '3': 'Pressure recovery can slightly elevate Doppler gradients in narrow aortic roots (<30 mm), but it does not produce thickened restricted leaflets, AT 114 ms, DVI 0.21, or a +28 mmHg rise from baseline.',
      '4': 'Empirical systemic thrombolysis without imaging confirmation risks catastrophic bleeding when calcific SVD or fibrous pannus (not thrombus) may be the cause; 4D CT/TOE must first define the aetiology.',
    },
    pathophysiology:
      'Fixed leaflet thickening from dystrophic calcification, bioprosthetic valve thrombosis (HALT/RELM), or pannus ingrowth reduces the true anatomic orifice, prolonging ejection acceleration time (>100 ms), flattening the velocity curve into a rounded contour, and lowering the LVOT-to-valve velocity ratio (DVI <0.25).',
    clinicalReasoning:
      'Always compare prosthetic gradients against the patient-specific post-operative baseline ("fingerprint") echo and inspect flow-independent contour indices: DVI <0.25 + AT >100 ms + AT/ET >0.37 + rounded contour = true intrinsic obstruction -> get 4D cardiac CT / TOE to rule out treatable valve thrombosis.',
    clinicalManagementImplications:
      'Identifying bioprosthetic valve thrombosis on 4D CT or TOE enables targeted oral anticoagulation that can restore leaflet mobility and avoid unnecessary redo surgery or valve-in-valve TAVR.',
    examinationPearl:
      'Prosthetic aortic obstruction vs PPM: Intrinsic obstruction = DVI <0.25, AT >100 ms, AT/ET >0.37, rounded contour, rising gradient from baseline -> obtain 4D CT/TOE to exclude thrombosis.',
    commonExaminationTrap:
      'Attributing a newly elevated prosthetic gradient in a 21 mm valve to benign PPM without checking AT (>100 ms), DVI (<0.25), and the baseline post-operative echocardiogram.',
    guidelineIds: [
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0128',
    batchId: 'phase-7a-batch-03',
    title: 'CAD-RADS 2.0 classification and high-risk plaque modifiers on coronary CT angiography',
    category: 'Advanced cardiac imaging',
    subcategory: 'Coronary CT angiography — CAD-RADS 2.0 reporting and plaque characterisation',
    learningObjective: 'Interpret CAD-RADS 2.0 stenosis categories, P-plaque burden modifiers, and high-risk plaque (HRP) features on coronary CTA to guide preventive and functional/invasive management.',
    difficulty: 'Advanced',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '58-year-old man evaluated for 4 months of intermittent substernal chest tightness on brisk uphill walking.',
    medicalHistory: 'Hyperlipidaemia (untreated LDL-C 4.4 mmol/L), ex-smoker, hypertension on amlodipine 5 mg daily. Normal resting ECG and normal left ventricular systolic function.',
    clinicalExamination: 'BP 134/80 mmHg, HR 64 bpm regular, normal cardiopulmonary examination.',
    clinicalVignette:
      'A 58-year-old man with atypical exertional chest discomfort undergoes ECG-gated coronary CT angiography (CCTA). The scan demonstrates a 75% diameter stenosis in the proximal left anterior descending artery (LAD), mild 30% non-obstructive plaque in the right coronary artery, an Agatston coronary artery calcium score of 420 (segment involvement score 5), and a non-calcified proximal LAD plaque showing positive remodelling (remodelling index 1.28), a low-attenuation lipid core (22 HU), and a napkin-ring sign. There is no left main stenosis >=50% and no 3-vessel obstructive disease. How is this scan classified under CAD-RADS 2.0, and what is the most appropriate next management strategy?',
    investigations: [
      { label: 'Coronary CTA', value: 'Proximal LAD 75% stenosis with positive remodelling, 22 HU low-attenuation core, and napkin-ring sign; RCA 30% stenosis; Agatston CAC 420', abnormal: true },
      { label: 'Fasting lipid profile', value: 'LDL-C 4.4 mmol/L (170 mg/dL); HbA1c 38 mmol/mol', abnormal: true },
    ],
    options: [
      'CAD-RADS 3/P2; reassure the patient that non-calcified plaque carries low risk and defer statin therapy until myocardial perfusion imaging is performed',
      'CAD-RADS 4B/P4/HRP; mandate immediate emergent fibrinolysis followed by surgical coronary artery bypass grafting',
      'CAD-RADS 4A/P3/HRP; initiate aggressive guideline-directed preventive therapy (high-intensity statin targeting LDL-C <1.4 mmol/L, antiplatelet and anti-anginal therapy) and pursue functional ischaemia assessment (CT-FFR or stress imaging) or invasive coronary angiography',
      'CAD-RADS 2/P1; discharge from cardiology follow-up because single-vessel proximal LAD disease without left main involvement requires no preventive therapy',
      'CAD-RADS 5/P4; withhold medical therapy and perform ad-hoc left main stenting based solely on the calcium score of 420',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under the 2022 SCCT/ACC/AHA CAD-RADS 2.0 consensus: a single-vessel severe stenosis (70–99%) in the proximal LAD without left main (>=50%) or 3-vessel (>=70%) disease is classified as CAD-RADS 4A (whereas 4B denotes left main >=50% or 3-vessel >=70% disease). An Agatston CAC >300 (301–999) or SIS 5–7 denotes extensive plaque burden (modifier P3). The presence of >=2 adverse plaque characteristics — positive remodelling, low-attenuation plaque (<30 HU), spotty calcification, or napkin-ring sign — assigns the High-Risk Plaque (HRP) modifier, which independently predicts future ACS. As demonstrated in SCOT-HEART, identifying extensive and high-risk coronary atherosclerosis mandates aggressive preventive therapy (high-intensity statin, risk-factor control, anti-anginals) alongside functional testing (CT-FFR or stress imaging) or invasive coronary angiography.',
    incorrectOptionExplanations: {
      '0': 'A 75% stenosis is CAD-RADS 4A (not CAD-RADS 3, which is 50–69%), CAC 420 is P3 (not P2), and non-calcified low-attenuation plaque with positive remodelling and napkin-ring sign represents high-risk (not low-risk) vulnerable plaque.',
      '1': 'CAD-RADS 4B requires >=50% left main or >=70% 3-vessel disease, and fibrinolysis is never indicated for chronic coronary syndromes.',
      '3': 'CAD-RADS 2 denotes mild 25–49% stenosis; a 75% proximal LAD lesion with HRP and CAC 420 requires intensive preventive therapy and further ischaemic/invasive evaluation.',
      '4': 'CAD-RADS 5 denotes total coronary occlusion (100%), and there is no left main stenosis here.',
    },
    pathophysiology:
      'Vulnerable thin-cap fibroatheromas manifest on CCTA as outward vessel expansion (positive remodelling), necrotic lipid-rich cores (<30 HU), peripheral rim enhancement (napkin-ring sign), and micro-calcifications (spotty calcification), conferring markedly elevated plaque rupture risk.',
    clinicalReasoning:
      'Break down CAD-RADS 2.0 systematically: (1) Stenosis grade: 0 (0%), 1 (1–24%), 2 (25–49%), 3 (50–69%), 4A (1–2 vessel 70–99%), 4B (LM >=50% or 3V >=70%), 5 (100% occlusion); (2) Plaque burden P1–P4 (CAC 301–999 = P3, >=1000 = P4); (3) HRP modifier if >=2 of 4 high-risk plaque features are present.',
    clinicalManagementImplications:
      'CCTA plaque characterisation shifts management beyond luminal stenosis alone, driving early intensive lipid lowering (as validated in SCOT-HEART) plus targeted ischaemia or invasive coronary assessment.',
    examinationPearl:
      'CAD-RADS 2.0: 4A = 1–2 vessel 70–99%; 4B = LM >=50% or 3-vessel >=70%; P3 = CAC 301–999; HRP = >=2 of positive remodelling, <30 HU low-attenuation plaque, spotty calcification, or napkin-ring sign.',
    commonExaminationTrap:
      'Confusing CAD-RADS 4A with 4B or overlooking the prognostic mandate for intensive preventive therapy triggered by the P3 and HRP modifiers.',
    guidelineIds: [
      { id: 'scct-acc-aha-2022-cadrads2', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scct-2021-plaque-cac-consensus', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-scot-heart-5yr'],
    relatedModuleLinks: ['ct', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0129',
    batchId: 'phase-7a-batch-03',
    title: 'Late gadolinium enhancement patterns on cardiac MRI for viability and arrhythmic risk',
    category: 'Advanced cardiac imaging',
    subcategory: 'Cardiac MRI tissue characterisation — ischaemic vs non-ischaemic LGE',
    learningObjective: 'Distinguish ischaemic subendocardial-to-transmural LGE viability thresholds from non-ischaemic mid-wall septal fibrosis and interpret their prognostic impact on revascularisation and sudden cardiac death risk.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '61-year-old man referred for cardiac MRI to clarify the aetiology of newly diagnosed HFrEF (LVEF 34%) after normal coronary angiography.',
    medicalHistory: 'Presented with 6 months of exertional breathlessness and frequent symptomatic non-sustained ventricular tachycardia on Holter monitoring. Invasive coronary angiography showed unobstructed epicardial arteries.',
    clinicalExamination: 'BP 118/74 mmHg, HR 70 bpm, displaced apex beat, mild bibasal crepitations.',
    clinicalVignette:
      'A 61-year-old man with non-ischaemic dilated cardiomyopathy (unobstructed coronary arteries, LVEF 34%, LVEDVi 128 mL/m^2) undergoes contrast-enhanced cardiac MRI. Late gadolinium enhancement (LGE) imaging shows a distinct linear stripe of mid-wall fibrosis within the basal-to-mid interventricular septum that completely spares the subendocardium and does not conform to a single coronary artery territory. He asks how this pattern differs from ischaemic scar assessment and what it implies for his prognosis. Which statement is most accurate?',
    investigations: [
      { label: 'Invasive coronary angiography', value: 'Unobstructed epicardial coronary arteries', abnormal: false },
      { label: 'Cardiac MRI (cine & LGE)', value: 'LVEF 34%, LVEDVi 128 mL/m^2; linear mid-wall interventricular septal LGE sparing the subendocardium', abnormal: true },
    ],
    options: [
      'Mid-wall septal LGE sparing the subendocardium confirms an occult prior transmural LAD myocardial infarction requiring urgent PCI',
      'Non-ischaemic mid-wall LGE in dilated cardiomyopathy is a benign imaging variant with no independent association with all-cause mortality or sudden cardiac death',
      'In ischaemic cardiomyopathy, >75% transmural LGE predicts an >80% probability of contractile recovery after coronary revascularisation',
      'Subendocardial sparing with mid-wall septal LGE reflects non-ischaemic replacement fibrosis, which independently predicts ventricular arrhythmias, sudden cardiac death, and adverse mortality beyond LVEF in DCM — whereas ischaemic scar always involves the subendocardium first, with >50% transmurality predicting low likelihood of functional recovery',
      'Subepicardial or mid-wall LGE in DCM automatically contraindicates guideline-directed medical therapy with beta-blockers and ARNI',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Ischaemic necrosis progresses as a wavefront from the vulnerable subendocardium outward toward the epicardium within a coronary territory; segments with >50% transmural LGE have a low likelihood of contractile recovery following revascularisation (viability threshold). Conversely, LGE that SPARES the subendocardium (mid-wall or subepicardial) signifies a NON-ISCHAEMIC process. In dilated cardiomyopathy, as established in the landmark Gulati et al. cohort and incorporated into the 2023 ESC Cardiomyopathies Guidelines, linear mid-wall septal fibrosis is a powerful independent predictor of all-cause mortality, sudden cardiac death, and aborted SCD/ventricular arrhythmias incremental to LVEF alone — informing genetic testing (e.g., LMNA, FLNC, DSP, RBM20) and primary-prevention ICD risk stratification.',
    incorrectOptionExplanations: {
      '0': 'Ischaemic infarction follows the wavefront phenomenon starting in the subendocardium; subendocardial sparing argues strongly against epicardial coronary infarction.',
      '1': 'Mid-wall fibrosis in DCM is one of the strongest CMR predictors of sudden cardiac death and adverse arrhythmic outcomes (hazard ratio ~4–5 for SCD/aborted SCD in Gulati et al.).',
      '2': 'Transmurality >50% (and especially >75%) predicts a VERY LOW (<10%) probability of segmental contractile recovery after revascularisation.',
      '4': 'Mid-wall fibrosis reinforces (never contraindicates) full four-pillar GDMT alongside genetic evaluation and tailored SCD risk assessment.',
    },
    pathophysiology:
      'Gadolinium chelates distribute in the extracellular space and wash out slowly from expanded collagenous replacement scar. Mid-wall replacement fibrosis creates electrical conduction heterogeneity and re-entrant circuits capable of sustaining monomorphic or polymorphic ventricular tachycardia.',
    clinicalReasoning:
      'Read LGE by anatomical layer first: Subendocardial-to-transmural in a coronary territory = ischaemic (check 50% transmurality for viability); Mid-wall septal stripe = DCM/genetic cardiomyopathy; Subepicardial inferolateral = myocarditis/DSP/sarcoidosis; Global subendocardial with difficult myocardial nulling = cardiac amyloidosis.',
    clinicalManagementImplications:
      'Documenting mid-wall LGE in DCM prompts targeted genetic testing, rhythm surveillance, optimal four-pillar HF therapy, and refined primary-prevention ICD counselling under 2023 ESC Cardiomyopathy Guidelines.',
    examinationPearl:
      'Ischaemic LGE ALWAYS starts subendocardially (>50% transmural = non-viable); DCM mid-wall septal LGE spares the subendocardium and independently predicts SCD/VA (Gulati et al.)!',
    commonExaminationTrap:
      'Reversing the viability rule (thinking >50% transmural LGE is viable) or dismissing mid-wall septal LGE in DCM as prognostically neutral.',
    guidelineIds: [
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-gulati-2013-dcm-lge'],
    relatedModuleLinks: ['cmr', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0130',
    batchId: 'phase-7a-batch-03',
    title: 'Ellis Grade III coronary artery perforation with acute cardiac tamponade during PCI',
    category: 'Interventional cardiology',
    subcategory: 'Catheterisation laboratory emergencies — coronary perforation management',
    learningObjective: 'Execute the immediate step-by-step salvage algorithm for Ellis Grade III coronary perforation with haemodynamic tamponade while avoiding premature heparin reversal before equipment removal.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '76-year-old woman undergoing high-pressure post-dilatation of a heavily calcified mid-LAD stent.',
    medicalHistory: 'Stable angina, chronic kidney disease stage 3a, severe coronary calcification treated with rotational atherectomy and drug-eluting stenting.',
    clinicalExamination: 'Within 60 seconds of high-pressure non-compliant balloon inflation, BP plunges from 138/76 to 64/42 mmHg, HR rises to 124 bpm, and JVP distends acutely.',
    clinicalVignette:
      'During high-pressure non-compliant balloon post-dilatation of a heavily calcified mid-LAD stent in a 76-year-old woman, cine angiography reveals frank free-flowing contrast jetting through a >1 mm arterial wall tear directly into the pericardial space (Ellis Grade III perforation). Within seconds her arterial blood pressure drops to 64/42 mmHg, heart rate rises to 124 bpm, and fluoroscopy/bedside echo shows a rapidly expanding pericardial effusion with right ventricular collapse. The coronary guidewire remains across the perforated segment. What is the most appropriate immediate sequence of interventions?',
    investigations: [
      { label: 'Coronary angiography', value: 'Ellis Grade III mid-LAD perforation with vigorous contrast extravasation into pericardial space', abnormal: true },
      { label: 'Haemodynamics & bedside TTE', value: 'BP 64/42 mmHg, HR 124 bpm; acute pericardial effusion with RV diastolic collapse (tamponade)', abnormal: true },
    ],
    options: [
      'Immediately withdraw the coronary guidewire, administer full-dose IV protamine, and transfer to the coronary care unit for observation',
      'Administer an intracoronary GP IIb/IIIa inhibitor bolus to prevent stent thrombosis while awaiting cardiac surgery without balloon inflation',
      'Inject intracoronary adenosine and nitroglycerin to relieve presumed coronary vasospasm and repeat angiography in 15 minutes',
      'Immediately inject full-dose IV protamine while the guidewire and balloons remain inside the coronary tree, then attempt covered stenting without pericardiocentesis',
      'Immediately inflate a 1:1 sized semi-compliant balloon at low pressure across/proximal to the perforation for prolonged tamponade (5–15 min), perform emergent pericardiocentesis with pigtail catheter, and prepare covered stent implantation (ideally via dual-guide ping-pong technique), deferring protamine reversal until wires/devices are safely managed',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Ellis Grade III coronary perforation (frank extravasation >1 mm into the pericardium) is a life-threatening cath-lab emergency with high mortality. The absolute FIRST reflex is immediate, prolonged low-pressure (4–6 atm) 1:1 balloon inflation directly across (or just proximal to) the perforation site to halt bleeding while maintaining wire position. Simultaneously, call for help, give IV fluids/vasopressors, and perform emergent echocardiographic/fluoroscopic pericardiocentesis with a pericardial pigtail drain (autotransfusing aspirated blood if needed) to relieve tamponade. Definitive sealing of a large proximal/mid epicardial vessel rupture requires a PTFE/polyurethane-covered stent (often delivered via a second guide catheter "ping-pong" technique to minimise balloon deflation bleeding time). Crucially, do NOT administer protamine prematurely while guidewires, balloons, and stents remain inside the coronary tree, as acute catastrophic guide/coronary thrombosis can occur.',
    incorrectOptionExplanations: {
      '0': 'Pulling the guidewire forfeits access needed to seal the tear with a balloon or covered stent, and observation alone in Ellis Grade III tamponade is rapidly fatal.',
      '1': 'GP IIb/IIIa inhibitors worsen uncontrollable pericardial haemorrhage; if running, they must be stopped immediately rather than initiated.',
      '2': 'Contrast streaming freely into the pericardial space with tamponade is arterial rupture, not spasm; vasodilators further drop blood pressure.',
      '3': 'Giving full-dose protamine while wires/balloons are still intracoronary risks catastrophic acute coronary/catheter thrombosis, and failing to drain acute tamponade leads to pulseless electrical activity.',
    },
    pathophysiology:
      'High-pressure balloon overexpansion against rigid eccentric calcific plaque causes full-thickness adventitial tearing; high-pressure arterial blood rapidly fills the non-compliant pericardial sac, equalising diastolic pressures and abolishing ventricular filling.',
    clinicalReasoning:
      'Memorise the Ellis III triad: (1) SEAL immediately (prolonged low-pressure 1:1 balloon inflation — NEVER pull the wire), (2) DRAIN tamponade (emergent pericardiocentesis + autotransfusion), (3) DEFINITIVE CLOSURE (covered stent via ping-pong dual guide for large vessels; coils/fat/microspheres for distal wire perforations) — avoid premature protamine while gear is intracoronary!',
    clinicalManagementImplications:
      'Every interventional suite maintains a ready perforation kit (covered stents, pericardiocentesis tray, coils) and rehearses dual-guide ping-pong delivery to avoid lethal delays.',
    examinationPearl:
      'Ellis Grade III perforation: FIRST inflate 1:1 balloon low-pressure at site (keep wire!) -> emergent pericardiocentesis -> covered stent (ping-pong dual guide); avoid premature protamine with gear in the artery!',
    commonExaminationTrap:
      'Giving IV protamine immediately while wires/balloons are still in the coronary artery, or withdrawing the guidewire before sealing the tear.',
    guidelineIds: [
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' },
    ],
    relatedModuleLinks: ['angiography', 'haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0131',
    batchId: 'phase-7a-batch-03',
    title: 'Complex distal left main true bifurcation PCI strategy and intracoronary imaging',
    category: 'Interventional cardiology',
    subcategory: 'Left main and complex bifurcation percutaneous coronary intervention',
    learningObjective: 'Select the optimal bifurcation stenting technique (DK-crush vs provisional) for complex distal left main true bifurcation disease and integrate Class I intracoronary imaging (IVUS/OCT) guidance.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '68-year-old man with severe symptomatic distal left main coronary artery disease turned down for CABG due to severe porcelain aorta and advanced pulmonary fibrosis.',
    medicalHistory: 'Heart Team agreed on high-risk PCI. Resting LVEF 52%; low-to-intermediate anatomical SYNTAX score of 24.',
    clinicalExamination: 'BP 126/74 mmHg, HR 62 bpm, normal cardiopulmonary auscultation apart from fine basal pulmonary fibrosis crackles.',
    clinicalVignette:
      'A 68-year-old man accepted by the Heart Team for left main PCI has a complex distal left main true bifurcation lesion (Medina 1,1,1): severe distal left main stenosis (4.5 mm reference diameter), tight ostial-to-proximal LAD disease (3.5 mm), and a large dominant left circumflex (LCx, 3.25 mm) with 85% calcific ostial stenosis extending 16 mm into the proximal LCx at a 75° bifurcation angle. Under the 18th European Bifurcation Club consensus and contemporary randomised imaging trials (RENOVATE-COMPLEX-PCI, OCTOBER, DKCRUSH-V), which PCI technique and imaging strategy provides the strongest evidence-based reduction in target lesion failure and stent thrombosis?',
    investigations: [
      { label: 'Coronary angiography', value: 'Distal LM Medina 1,1,1 true bifurcation; large dominant LCx (3.25 mm) with 85% stenosis extending 16 mm from ostium, angle 75°', abnormal: true },
      { label: 'Heart Team assessment', value: 'SYNTAX score 24; prohibitive surgical risk (porcelain aorta + severe pulmonary fibrosis)', abnormal: true },
    ],
    options: [
      'Planned upfront two-stent double-kissing (DK) crush technique incorporating two kissing-balloon inflations and proximal optimisation technique (POT), systematically guided by intracoronary imaging (IVUS or OCT)',
      'Single-stent provisional crossover stenting from left main to LAD without wiring the dominant LCx and without intravascular imaging',
      'Bare-metal stent implantation across the distal left main bifurcation using angiography alone to shorten DAPT duration to 14 days',
      'Plain old balloon angioplasty (POBA) alone to the distal left main and LCx ostium to avoid metallic carinal shift',
      'Upfront simultaneous kissing stent (SKS) technique leaving a long metallic double-barrel neocarina in the left main shaft without POT or IVUS',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'While provisional single-stent strategy remains the default for simple bifurcations, complex distal left main true bifurcations (Medina 1,1,1 with a large diseased side branch >=2.75 mm AND lesion length >10 mm into the LCx ostium, per DEFINITION criteria and the 18th EBC Consensus) show superior target lesion failure and lower stent thrombosis with a planned upfront two-stent Double-Kissing (DK) crush strategy (DKCRUSH-V) incorporating mandatory Proximal Optimisation Technique (POT) and two kissing-balloon inflations (first kiss after side-branch crush, final kiss after main-vessel stenting, followed by re-POT). Equally essential, systematic intracoronary imaging (IVUS or OCT — validated in RENOVATE-COMPLEX-PCI, OCTOBER, IVUS-XPL, and ULTIMATE) is now Class I in 2024 ESC CCS guidelines for left main and complex bifurcation PCI to verify true vessel sizing, optimal stent expansion, apposition, and absence of edge dissection.',
    incorrectOptionExplanations: {
      '1': 'Failing to protect a large dominant LCx with 85% long ostial disease (>10 mm) risks catastrophic side-branch occlusion and myocardial infarction, and angiography-only left main PCI carries higher TLF and mortality than IVUS/OCT-guided PCI.',
      '2': 'Modern thin-strut drug-eluting stents are mandatory in left main PCI; bare-metal stents carry unacceptably high restenosis rates.',
      '3': 'POBA alone in calcific distal left main bifurcation disease causes severe acute recoil, dissection, and abrupt vessel closure.',
      '4': 'Simultaneous kissing stents (SKS) create an unendothelialised double-barrel metallic neocarina prone to stent thrombosis and make future re-access virtually impossible.',
    },
    pathophysiology:
      'Complex distal left main bifurcations exhibit marked fractal diameter step-down (Murray law) and eccentric carinal plaque; without POT and structured double-kissing re-crossing, side-branch ostial malapposition or underexpansion drives stent thrombosis and restenosis.',
    clinicalReasoning:
      'Apply two rules for distal LM bifurcation PCI: (1) Simple side branch (<10 mm lesion) -> Provisional stenting (with POT); (2) Complex true bifurcation (Medina 1,1,1, large SB with >10 mm disease/calcification) -> Upfront DK-crush (with POT + two KBI + final re-POT); (3) ALWAYS use IVUS/OCT guidance (Class I in 2024 ESC CCS; RENOVATE-COMPLEX-PCI & OCTOBER).',
    clinicalManagementImplications:
      'Intravascular imaging confirms adequate left main minimal stent area (MSA >8 mm^2 in LM, >5–6 mm^2 in ostial LAD/LCx) and dramatically reduces cardiac death, target-vessel MI, and stent thrombosis.',
    examinationPearl:
      'Complex distal LM Medina 1,1,1 with long (>10 mm) LCx ostial disease = upfront DK-CRUSH + POT + mandatory IVUS/OCT guidance (Class I; RENOVATE-COMPLEX-PCI / OCTOBER)!',
    commonExaminationTrap:
      'Choosing provisional single-stent angiography-only PCI for a complex long-lesion dominant LCx distal left main true bifurcation.',
    guidelineIds: [
      { id: 'ebc-2024-bifurcation-18th', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-renovate-complex-pci', 'trial-october'],
    relatedModuleLinks: ['angiography', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0132',
    batchId: 'phase-7a-batch-03',
    title: 'Diagnosis, lipid targets, and cascade screening in heterozygous familial hypercholesterolaemia',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Familial hypercholesterolaemia — clinical criteria and intensive LDL lowering',
    learningObjective: 'Recognise heterozygous familial hypercholesterolaemia using Dutch Lipid Clinic Network criteria, initiate intensive combination LDL-C lowering, and mandate family cascade screening.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '36-year-old man presenting for routine executive health screening with markedly elevated cholesterol.',
    medicalHistory: 'Asymptomatic, non-smoker, normotensive, normal BMI (23.4 kg/m^2). His father suffered an anterior STEMI at age 44 and his older sister has hypercholesterolaemia.',
    clinicalExamination: 'BP 118/72 mmHg, HR 66 bpm, prominent bilateral arcus cornealis (at age 36) and firm nodular thickening of both Achilles tendons (tendon xanthomata).',
    clinicalVignette:
      'A 36-year-old asymptomatic man presents after routine blood tests show a fasting total cholesterol of 9.4 mmol/L (363 mg/dL), LDL-C of 7.3 mmol/L (282 mg/dL), HDL-C of 1.3 mmol/L, and triglycerides of 1.6 mmol/L. Secondary causes (hypothyroidism, nephrotic syndrome, cholestasis) are excluded. His father had an MI at age 44, and examination reveals bilateral Achilles tendon xanthomata and corneal arcus. What is the diagnosis and most appropriate management plan under the 2025 ESC/EAS Dyslipidaemia Guidelines?',
    investigations: [
      { label: 'Fasting lipid panel', value: 'Total cholesterol 9.4 mmol/L, LDL-C 7.3 mmol/L (282 mg/dL), HDL-C 1.3 mmol/L, TG 1.6 mmol/L', abnormal: true },
      { label: 'Secondary screen (TSH, LFTs, urine ACR)', value: 'All within normal reference limits', abnormal: false },
    ],
    options: [
      'Calculate his 10-year SCORE2 cardiovascular risk first and withhold pharmacotherapy if SCORE2 is below 5%',
      'Definite heterozygous familial hypercholesterolaemia (Dutch Lipid Clinic Network score >8); initiate maximally tolerated high-intensity statin plus ezetimibe (escalating to a PCSK9 inhibitor if target LDL-C <1.8 mmol/L [or <1.4 mmol/L if very high risk] and >=50% reduction are not achieved), confirm with genetic testing (LDLR/APOB/PCSK9), and perform cascade screening of first-degree relatives',
      'Start low-dose simvastatin 10 mg daily plus lifestyle modification for 12 months before considering ezetimibe or family testing',
      'Treat exclusively with omega-3 ethyl esters and plant sterols because he has no established coronary symptoms',
      'Prescribe fibrate monotherapy to reduce premature coronary risk and defer family screening until relatives reach age 40',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'This patient scores >8 points on the Dutch Lipid Clinic Network (DLCN) criteria — Definite Heterozygous Familial Hypercholesterolaemia (HeFH): premature family CAD (1 pt) + Achilles tendon xanthomata (6 pts) + premature arcus cornealis <45 years (4 pts) + LDL-C 6.5–8.4 mmol/L (5 pts) = 16 points. Crucially, standard 10-year risk calculators (SCORE2/PCE) MUST NOT be used in FH because lifelong LDL-C exposure automatically places patients at HIGH risk (target LDL-C <1.8 mmol/L and >=50% reduction) or VERY HIGH risk if ASCVD or another major risk factor is present (target LDL-C <1.4 mmol/L and >=50% reduction). Management comprises immediate high-intensity statin + ezetimibe (frequently requiring PCSK9 inhibitor addition), genetic testing (LDLR, APOB, PCSK9), Lp(a) measurement, and mandatory cascade screening of all first-degree relatives (including children from age 5–10 years).',
    incorrectOptionExplanations: {
      '0': 'Standard 10-year risk calculators severely underestimate lifetime risk in FH and are explicitly NOT used to decide whether to treat FH.',
      '2': 'Low-dose simvastatin 10 mg will never achieve the >=50% LDL-C reduction and <1.8 mmol/L goal from a baseline of 7.3 mmol/L, and family screening should not be delayed.',
      '3': 'Omega-3 esters and plant sterols provide minimal LDL-C lowering and are wholly inadequate for definite FH.',
      '4': 'Fibrates primarily lower triglycerides (not markedly elevated LDL-C), and cascade screening of children/relatives must begin early (typically age 5–10 years, not 40).',
    },
    pathophysiology:
      'Autosomal dominant loss-of-function mutations in LDLR (~85–90%), APOB (~5–10%), or gain-of-function mutations in PCSK9 (~1–2%) impair hepatic LDL clearance, exposing arterial walls to lifelong severe hypercholesterolaemia and premature atherosclerosis.',
    clinicalReasoning:
      'When LDL-C >4.9 mmol/L (190 mg/dL) with premature family CAD or tendon xanthomata/arcus <45 years -> diagnose FH immediately, bypass 10-year risk calculators, start high-intensity statin + ezetimibe (+/- PCSK9i), check Lp(a), and trigger cascade family screening.',
    clinicalManagementImplications:
      'Early combination lipid-lowering and cascade screening of children and siblings dramatically reduces premature myocardial infarction across affected families.',
    examinationPearl:
      'Definite FH (DLCN >8: tendon xanthomata = 6 pts, arcus <45 yrs = 4 pts, LDL >4.9 mmol/L): NEVER use SCORE2/PCE to defer statins; start high-intensity statin + ezetimibe (+/- PCSK9i) and cascade-screen family!',
    commonExaminationTrap:
      'Using a 10-year SCORE2 or PCE risk score in a young patient with definite FH and mistakenly deferring statin therapy.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['guidelines', 'calculators'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0133',
    batchId: 'phase-7a-batch-03',
    title: 'GLP-1 receptor agonist cardiovascular outcome benefit in non-diabetic ASCVD with obesity',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Cardiometabolic risk reduction — GLP-1 receptor agonists without diabetes',
    learningObjective: 'Apply the SELECT trial findings and 2024 ESC CCS guidelines to prescribe semaglutide 2.4 mg weekly for secondary MACE reduction in overweight/obese patients with established ASCVD without diabetes.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '62-year-old man attending secondary prevention clinic 14 months after an NSTEMI treated with PCI.',
    medicalHistory: 'Established coronary artery disease, hypertension, and obesity (BMI 32.4 kg/m^2). No history of diabetes mellitus (HbA1c 40 mmol/mol [5.8%]). Current therapy: aspirin, atorvastatin 80 mg, ezetimibe 10 mg, ramipril 10 mg, bisoprolol 5 mg.',
    clinicalExamination: 'BP 124/74 mmHg, HR 60 bpm, BMI 32.4 kg/m^2, waist circumference 112 cm, normal cardiac examination.',
    clinicalVignette:
      'A 62-year-old man with prior NSTEMI and PCI 14 months ago attends preventive cardiology clinic. He is adherent to aspirin, atorvastatin 80 mg, ezetimibe 10 mg, ramipril 10 mg, and bisoprolol 5 mg, with well-controlled BP (124/74 mmHg) and LDL-C (1.2 mmol/L). Despite structured diet and exercise counselling, his BMI remains 32.4 kg/m^2 and his fasting glucose and HbA1c (40 mmol/mol / 5.8%) confirm he does NOT have diabetes mellitus. Which additional pharmacotherapy has randomised cardiovascular outcome trial evidence to reduce major adverse cardiovascular events (CV death, non-fatal MI, or non-fatal stroke) in this non-diabetic patient?',
    investigations: [
      { label: 'Lipid & glycaemic profile', value: 'LDL-C 1.2 mmol/L, TG 1.5 mmol/L, HbA1c 40 mmol/mol (5.8%, non-diabetic)', abnormal: false },
      { label: 'Anthropometrics', value: 'BMI 32.4 kg/m^2, waist circumference 112 cm', abnormal: true },
    ],
    options: [
      'Oral metformin 1,000 mg twice daily to reduce recurrent MI despite normal HbA1c',
      'Oral orlistat 120 mg three times daily because weight loss from lipase inhibition has proven MACE reduction',
      'Subcutaneous semaglutide titrated to 2.4 mg once weekly (Class IIa in 2024 ESC CCS Guidelines, supported by SELECT showing a 20% relative reduction in 3-point MACE)',
      'Subcutaneous insulin glargine at low basal dose to attenuate post-prandial vascular inflammation',
      'Oral phentermine-topiramate combination because sympathomimetic anorectics improve long-term survival after MI',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'The landmark SELECT randomised trial (n = 17,604) enrolled adults aged >=45 years with established ASCVD (prior MI, stroke, or symptomatic PAD), BMI >=27 kg/m^2, and NO history of diabetes (HbA1c <6.5%). Weekly subcutaneous semaglutide 2.4 mg reduced the primary 3-point MACE endpoint (CV death, non-fatal MI, or non-fatal stroke) by 20% (HR 0.80, 95% CI 0.72–0.90; p < 0.001), with separation of curves occurring early before maximal weight loss. Based on SELECT, the 2024 ESC Chronic Coronary Syndromes Guidelines recommend considering semaglutide (Class IIa, Level B) in overweight/obese patients (BMI >27 kg/m^2) with CCS without diabetes to reduce CV mortality, MI, or stroke.',
    incorrectOptionExplanations: {
      '0': 'Metformin lacks randomised MACE-reduction trial evidence in non-diabetic established ASCVD.',
      '1': 'Orlistat produces modest weight loss without any proven randomised reduction in cardiovascular mortality, MI, or stroke.',
      '3': 'Insulin therapy causes hypoglycaemia and weight gain and is never indicated in non-diabetic patients for CV prevention.',
      '4': 'Sympathomimetic weight-loss agents increase heart rate and blood pressure and lack MACE-reduction evidence in CAD.',
    },
    pathophysiology:
      'GLP-1 receptor agonism reduces visceral adiposity, systemic inflammation (hs-CRP), blood pressure, and atherogenic remnant particles while exerting direct endothelial and plaque-stabilising effects independent of glycaemic lowering.',
    clinicalReasoning:
      'Recognise the paradigm shift from SELECT: GLP-1 receptor agonist cardiovascular protection is NO LONGER restricted to type 2 diabetes — established ASCVD + BMI >=27 kg/m^2 WITHOUT diabetes is now an evidence-based Class IIa indication for semaglutide 2.4 mg weekly.',
    clinicalManagementImplications:
      'Titrate semaglutide gradually (0.25 -> 0.5 -> 1.0 -> 1.7 -> 2.4 mg weekly) to minimise gastrointestinal side effects, and counsel regarding pancreatitis warning symptoms and contraindication in medullary thyroid cancer/MEN2.',
    examinationPearl:
      'SELECT trial: Semaglutide 2.4 mg weekly in established ASCVD + BMI >=27 kg/m^2 WITHOUT diabetes reduced 3-point MACE by 20% (HR 0.80) -> Class IIa in 2024 ESC CCS Guidelines!',
    commonExaminationTrap:
      'Assuming GLP-1 receptor agonists are only indicated for cardiovascular risk reduction when type 2 diabetes mellitus is present.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-cvd-prevention', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-select'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0134',
    batchId: 'phase-7a-batch-03',
    title: 'Residual hypertriglyceridaemia on statin therapy in established ASCVD: icosapent ethyl vs fibrates',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Residual lipid risk — hypertriglyceridaemia management',
    learningObjective: 'Select high-dose purified icosapent ethyl over mixed EPA/DHA or fibrates for persistent mild-to-moderate hypertriglyceridaemia in statin-treated high-risk ASCVD patients, while weighing atrial fibrillation and bleeding trade-offs.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old woman with type 2 diabetes and prior coronary artery bypass grafting presenting with persistent elevated triglycerides.',
    medicalHistory: 'CABG 3 years ago, type 2 diabetes on metformin and empagliflozin (HbA1c 50 mmol/mol), taking rosuvastatin 40 mg and ezetimibe 10 mg daily. Non-drinker; no prior atrial fibrillation.',
    clinicalExamination: 'BP 126/76 mmHg, HR 68 bpm regular, BMI 29.2 kg/m^2, normal cardiovascular examination.',
    clinicalVignette:
      'A 64-year-old woman with prior CABG and well-controlled type 2 diabetes (HbA1c 50 mmol/mol) takes rosuvastatin 40 mg and ezetimibe 10 mg daily. Her fasting lipid profile reveals LDL-C 1.3 mmol/L (50 mg/dL), HDL-C 1.0 mmol/L, and persistently elevated triglycerides of 3.2 mmol/L (283 mg/dL) despite lifestyle optimisation and alcohol abstinence. She has no history of atrial fibrillation. Which targeted triglyceride-lowering agent has proven randomised trial efficacy for reducing ischaemic cardiovascular events on top of statin therapy, and what key adverse effect requires counselling?',
    investigations: [
      { label: 'Fasting lipid panel on rosuvastatin 40 mg + ezetimibe', value: 'LDL-C 1.3 mmol/L, HDL-C 1.0 mmol/L, Triglycerides 3.2 mmol/L (283 mg/dL)', abnormal: true },
      { label: 'Glycaemic & thyroid screen', value: 'HbA1c 50 mmol/mol (6.7%), TSH 1.8 mIU/L', abnormal: false },
    ],
    options: [
      'Fenofibrate 160 mg daily because fibrates consistently reduce major cardiovascular events when added to modern statin therapy',
      'Over-the-counter mixed EPA/DHA omega-3 fish oil 4 g daily because STRENGTH demonstrated identical MACE reduction to purified EPA',
      'Extended-release niacin 2 g daily to simultaneously raise HDL-C and lower triglycerides with proven mortality benefit',
      'High-dose purified icosapent ethyl (EPA 2 g twice daily; REDUCE-IT showed 25% relative MACE reduction, HR 0.75), counselling on a modest increase in atrial fibrillation/flutter and mild bleeding',
      'Pemafibrate 0.2 mg twice daily because PROMINENT confirmed significant reduction in myocardial infarction and cardiovascular death',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In patients with established ASCVD (or diabetes + additional risk factors) who have controlled LDL-C on statin therapy yet persistent mild-to-moderate hypertriglyceridaemia (1.5–5.6 mmol/L [135–499 mg/dL]), high-dose purified icosapent ethyl (EPA ethyl ester 2 g twice daily) is the ONLY triglyceride-targeted therapy with positive randomised cardiovascular outcome data: REDUCE-IT demonstrated a 25% relative risk reduction (4.8% absolute risk reduction; HR 0.75, p < 0.001) in 5-point MACE. Clinicians must counsel patients on its statistically significant increase in hospitalisation for atrial fibrillation/flutter (3.1% vs 2.1%) and minor bleeding. Conversely, mixed EPA/DHA (STRENGTH), fenofibrate (ACCORD-Lipid), pemafibrate (PROMINENT), and niacin (AIM-HIGH/HPS2-THRIVE) ALL failed to reduce MACE on top of statin therapy.',
    incorrectOptionExplanations: {
      '0': 'Adding fenofibrate to statin therapy did not reduce the primary MACE endpoint in ACCORD-Lipid; fibrates are reserved mainly for severe hypertriglyceridaemia (>5.6–10 mmol/L) to prevent acute pancreatitis.',
      '1': 'The STRENGTH trial of mixed EPA/DHA omega-3 carboxylic acids (4 g/day) was stopped early for futility (HR 0.99), demonstrating that mixed fish oils are NOT interchangeable with purified icosapent ethyl.',
      '2': 'Niacin failed to reduce CV events in AIM-HIGH and HPS2-THRIVE while increasing infections, bleeding, and glycaemic deterioration.',
      '4': 'PROMINENT (pemafibrate vs placebo in T2DM with elevated TG/low HDL on statins) was completely neutral for MACE (HR 1.03) despite lowering triglycerides by 26%.',
    },
    pathophysiology:
      'Beyond lowering triglyceride-rich remnant lipoproteins, high-dose purified EPA incorporates into cell membranes, reducing oxidation, platelet aggregation, and inflammatory eicosanoids without raising LDL-C (unlike DHA-containing formulations).',
    clinicalReasoning:
      'Separate two triglyceride thresholds cleanly: (1) TG 1.5–5.6 mmol/L on statin in high-risk ASCVD -> Icosapent ethyl 2 g BID (REDUCE-IT; watch for AF/bleeding); (2) Severe TG >5.6–10 mmol/L -> Fenofibrate/lifestyle to prevent acute pancreatitis.',
    clinicalManagementImplications:
      'Verify true adherence to statins, glycaemic control, and alcohol cessation before adding icosapent ethyl 2 g twice daily with food, and avoid over-the-counter mixed EPA/DHA substitutes.',
    examinationPearl:
      'REDUCE-IT: Icosapent ethyl 2 g BID cuts MACE by 25% (HR 0.75) in statin-treated ASCVD with TG 1.5–5.6 mmol/L (watch for AF & mild bleeding); STRENGTH (EPA+DHA) and PROMINENT (pemafibrate) were NEUTRAL!',
    commonExaminationTrap:
      'Substituting over-the-counter mixed EPA/DHA fish oil or fenofibrate/pemafibrate for prescription purified icosapent ethyl to reduce MACE.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-2022-nonstatin-ecdp', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-reduce-it'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0135',
    batchId: 'phase-7a-batch-03',
    title: 'Primary aldosteronism diagnostic pathway and adrenal venous sampling prior to surgery',
    category: 'Hypertension',
    subcategory: 'Secondary hypertension — primary aldosteronism workup',
    learningObjective: 'Execute the guideline-recommended diagnostic and lateralisation sequence for primary aldosteronism, recognising why adrenal venous sampling (AVS) is required before adrenalectomy in patients over 35 years.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '52-year-old man referred to hypertension clinic with difficult-to-control blood pressure and mild spontaneous hypokalaemia.',
    medicalHistory: 'Hypertension for 6 years despite amlodipine 10 mg, perindopril 8 mg, and indapamide 2.5 mg daily. Adherence confirmed by pharmacy refill and observed dosing. No Cushingoid features or paroxysmal palpitations.',
    clinicalExamination: 'BP 162/96 mmHg (24-h ABPM daytime mean 158/94 mmHg), HR 72 bpm, normal peripheral pulses, no abdominal bruits.',
    clinicalVignette:
      'A 52-year-old man with confirmed resistant hypertension (24-h ABPM daytime 158/94 mmHg on amlodipine, perindopril, and indapamide) has a serum potassium of 3.3 mmol/L. After switching to minimally interfering antihypertensives (verapamil slow-release and doxazosin) and correcting potassium to 4.1 mmol/L, his morning plasma aldosterone-to-renin ratio (ARR) is markedly elevated with suppressed direct renin concentration and plasma aldosterone of 680 pmol/L. An intravenous saline infusion confirmatory test fails to suppress aldosterone (post-saline aldosterone 410 pmol/L), confirming primary aldosteronism. Dedicated adrenal CT demonstrates a 1.3 cm low-attenuation left adrenal nodule and a normal-appearing right adrenal gland. He desires potentially curative surgery. What is the most appropriate next step?',
    investigations: [
      { label: 'Confirmatory IV saline suppression test', value: 'Suppressed renin; post-saline plasma aldosterone 410 pmol/L (positive for primary aldosteronism)', abnormal: true },
      { label: 'Dedicated adrenal CT', value: '1.3 cm lipid-rich left adrenal nodule; normal right adrenal gland', abnormal: true },
    ],
    options: [
      'Proceed directly to laparoscopic left adrenalectomy based solely on the 1.3 cm CT adenoma',
      'Exclude surgery and start lifelong triple therapy with hydrochlorothiazide, lisinopril, and losartan',
      'Perform 24-hour urinary catecholamines and proceed directly to bilateral adrenalectomy',
      'Repeat the aldosterone-to-renin ratio after adding spironolactone 100 mg daily to confirm unilateral disease',
      'Perform bilateral adrenal venous sampling (AVS) to confirm true unilateral aldosterone lateralisation before proceeding to laparoscopic unilateral adrenalectomy (or initiate mineralocorticoid receptor antagonist therapy if bilateral adrenal hyperplasia is demonstrated)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In patients with biochemically confirmed primary aldosteronism who are surgical candidates, dedicated adrenal CT alone has a high discordance rate (~35–40%) compared with functional lateralisation because non-functioning adrenal incidentalomas are very common after age 35 and micro-adenomas may be CT-invisible. Therefore, both 2024 ESC and 2025 AHA/ACC Hypertension Guidelines recommend bilateral Adrenal Venous Sampling (AVS) as the gold standard to distinguish unilateral aldosterone-producing adenoma (cured or markedly improved by unilateral laparoscopic adrenalectomy) from bilateral adrenal hyperplasia (treated medically with spironolactone or eplerenone). Only selected young patients (<35 years) with spontaneous hypokalaemia, marked hyperaldosteronism, and a clear solitary unilateral cortical adenoma >1 cm on CT may bypass AVS.',
    incorrectOptionExplanations: {
      '0': 'At age 52, a 1.3 cm left adrenal nodule may be a non-functioning incidentaloma overlying bilateral hyperplasia or a contralateral micro-adenoma; skipping AVS risks removing the wrong gland.',
      '1': 'Dual RAS blockade (ACEi + ARB) is contraindicated (Class III), and potentially curable unilateral disease should be evaluated via AVS before committing solely to medical therapy.',
      '2': 'Bilateral adrenalectomy causes lifelong adrenal insufficiency and is never indicated for primary aldosteronism.',
      '3': 'Spironolactone un-suppresses renin and invalidates ARR interpretation; furthermore, ARR cannot lateralise unilateral vs bilateral secretion.',
    },
    pathophysiology:
      'Autonomous zona glomerulosa aldosterone secretion drives distal nephron ENaC-mediated sodium retention, volume expansion, potassium/hydrogen wasting, and direct mineralocorticoid-receptor-mediated myocardial and vascular fibrosis — conferring disproportionately higher stroke, AF, and LVH risk than essential hypertension at equivalent BP.',
    clinicalReasoning:
      'Follow the 4-step primary aldosteronism sequence: (1) Screen with ARR (even if K+ is normal — >50% of PA is normokalaemic!) -> (2) Confirmatory suppression test (saline load/oral salt) -> (3) Adrenal CT (excludes large >4 cm carcinoma) -> (4) Adrenal Venous Sampling (AVS) if surgical candidate >35 years -> unilateral adrenalectomy vs MRA (spironolactone/eplerenone).',
    clinicalManagementImplications:
      'Confirmed lateralisation on AVS permits curative unilateral laparoscopic adrenalectomy, while bilateral hyperplasia responds robustly to spironolactone or eplerenone.',
    examinationPearl:
      'Primary aldosteronism age >35 years wanting surgery: NEVER operate on adrenal CT alone (incidentalomas mislead ~35–40% of cases) -> perform bilateral Adrenal Venous Sampling (AVS) first!',
    commonExaminationTrap:
      'Sending a 52-year-old directly for unilateral adrenalectomy based solely on a 1.3 cm CT nodule without AVS lateralisation.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0136',
    batchId: 'phase-7a-batch-03',
    title: 'ESC 2024 vs AHA/ACC 2025 blood pressure classification and intensive systolic targets',
    category: 'Hypertension',
    subcategory: 'Guideline comparison — BP categories and SPRINT-informed systolic targets',
    learningObjective: 'Contrast the 2024 ESC Elevated Blood Pressure / Hypertension framework (target 120–129 mmHg) with the 2025 AHA/ACC High Blood Pressure framework (<130/80 mmHg, encouraging <120 mmHg) and apply risk-based treatment initiation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '66-year-old man with well-controlled type 2 diabetes and stable coronary artery disease attending clinic for blood pressure optimisation.',
    medicalHistory: 'Prior PCI 2 years ago, eGFR 64 mL/min/1.73 m^2, no orthostatic hypotension or frailty. Currently on lifestyle measures plus low-dose ramipril 2.5 mg daily.',
    clinicalExamination: 'Standardised unattended office BP 134/78 mmHg (confirmed by 7-day home BP average 132/76 mmHg); standing BP 130/76 mmHg; HR 66 bpm.',
    clinicalVignette:
      'A 66-year-old non-frail man with established coronary artery disease and type 2 diabetes has a standardised office blood pressure of 134/78 mmHg (confirmed home BP mean 132/76 mmHg) with no orthostatic hypotension. He asks how both the 2024 ESC Guidelines for Elevated Blood Pressure and Hypertension and the 2025 AHA/ACC High Blood Pressure Guidelines classify his blood pressure, whether pharmacotherapy escalation is recommended, and what on-treatment systolic BP target applies. Which statement accurately aligns both contemporary guidelines?',
    investigations: [
      { label: 'Standardised office & 7-day HBPM', value: 'Office BP 134/78 mmHg; Home BP mean 132/76 mmHg; no orthostatic drop', abnormal: true },
      { label: 'Cardiovascular risk profile', value: 'Established CAD + T2DM; eGFR 64 mL/min/1.73 m^2; non-frail', abnormal: true },
    ],
    options: [
      '2024 ESC classifies 120–139/70–89 mmHg as "Elevated BP" (initiating/escalating drug therapy when BP >=130/80 mmHg in high-risk CVD/diabetes patients) with a Class I on-treatment SBP target of 120–129 mmHg if tolerated; 2025 AHA/ACC classifies 130–139/80–89 mmHg as Stage 1 Hypertension, recommends drug treatment given established CVD/diabetes, and targets <130/80 mmHg while encouraging <120 mmHg (SPRINT-informed)',
      '2024 ESC retains the 2018 "High-Normal" category and strictly prohibits lowering systolic BP below 130 mmHg in coronary artery disease due to a proven J-curve',
      '2025 AHA/ACC defines Stage 1 Hypertension starting at >=140/90 mmHg and recommends deferring pharmacotherapy until BP exceeds 145/90 mmHg even with prior PCI',
      'Both 2024 ESC and 2025 AHA/ACC recommend avoiding BP-lowering intensification in patients aged >65 years until systolic BP exceeds 150 mmHg',
      'Both guidelines mandate initiating simultaneous ACE inhibitor plus ARB dual RAS blockade to reach a systolic BP target below 110 mmHg',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The 2024 ESC Guidelines introduced a major simplified 3-tier classification: Non-elevated BP (<120/70 mmHg), Elevated BP (120–139 / 70–89 mmHg), and Hypertension (>=140/90 mmHg). Crucially, for patients with Elevated BP >=130/80 mmHg AND high CVD risk (established CVD, diabetes, CKD, or 10-year risk >=10%), 2024 ESC recommends pharmacotherapy after 3 months of lifestyle measures (or promptly in established CVD) to a unified Class I on-treatment systolic target of 120–129 mmHg (provided treatment is well tolerated — using the "ALARA" principle if poorly tolerated). Meanwhile, 2025 AHA/ACC maintains Stage 1 Hypertension at 130–139/80–89 mmHg, initiates drug therapy immediately for established CVD/diabetes/high PREVENT risk, and targets <130/80 mmHg while encouraging SBP <120 mmHg when tolerated (aligned with SPRINT, ESPRIT, and BPROAD).',
    incorrectOptionExplanations: {
      '1': 'The 2024 ESC Guidelines abolished the older "Optimal/Normal/High-Normal" split in favour of "Non-elevated (<120/70)" vs "Elevated BP (120–139/70–89)" and explicitly endorse targeting SBP 120–129 mmHg (not prohibiting <130 mmHg).',
      '2': 'AHA/ACC defines Stage 1 Hypertension at 130–139/80–89 mmHg (not >=140/90) and mandates drug treatment at >=130/80 mmHg in patients with established ASCVD or diabetes.',
      '3': 'Neither guideline withholds treatment up to 150 mmHg in non-frail 66-year-olds; both base treatment relaxation on frailty/orthostasis/limited life expectancy rather than chronological age 65.',
      '4': 'Combining an ACE inhibitor and ARB is strictly contraindicated (Class III) due to hyperkalaemia, hypotension, and AKI without CV benefit, and targeting <110 mmHg is not recommended.',
    },
    pathophysiology:
      'Log-linear cardiovascular risk rises continuously from SBP 115 mmHg upward; intensive systolic lowering toward 120–129 mmHg (or <120 mmHg in selected SPRINT/ESPRIT/BPROAD-eligible patients) reduces stroke, heart failure, and CV mortality.',
    clinicalReasoning:
      'Notice the major trans-Atlantic convergence: even though 2024 ESC labels 130–139/80–89 mmHg "Elevated BP" and 2025 AHA/ACC labels it "Stage 1 Hypertension", BOTH now recommend drug therapy at >=130/80 mmHg in high-risk patients and BOTH target SBP in the 120s (ESC 120–129 mmHg; AHA/ACC <130, encouraging <120 mmHg).',
    clinicalManagementImplications:
      'Escalate to single-pill combination therapy (e.g., ACEi/ARB + dihydropyridine CCB or thiazide-like diuretic) with home BP monitoring and orthostatic checks to achieve SBP 120–129 mmHg safely.',
    examinationPearl:
      '2024 ESC = Non-elevated (<120/70), Elevated (120–139/70–89), HTN (>=140/90), Class I SBP target 120–129 mmHg; 2025 AHA/ACC = Stage 1 HTN (130–139/80–89), target <130/80 encouraging <120 mmHg (SPRINT).',
    commonExaminationTrap:
      'Quoting outdated 2018 ESC "High-Normal" / "<140/90 then <130/80" rules instead of the 2024 ESC "Elevated BP" + unified 120–129 mmHg target.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-sprint'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0137',
    batchId: 'phase-7a-batch-03',
    title: 'Screening, operability assessment, and curative therapy in chronic thromboembolic pulmonary hypertension',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 4 PH — CTEPH diagnostic screening and multimodal therapy',
    learningObjective: 'Select ventilation-perfusion (V/Q) scintigraphy as the Class I screening test to exclude CTEPH, and prioritise multidisciplinary operability evaluation for potentially curative pulmonary endarterectomy alongside lifelong anticoagulation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '57-year-old man with persistent WHO functional class III exertional dyspnoea 9 months after an acute submassive pulmonary embolism.',
    medicalHistory: 'Completed 6 months of rivaroxaban following unprovoked bilateral PE 9 months ago, then anticoagulation was stopped. Progressively worsening breathlessness and exertional presyncope over the past 3 months.',
    clinicalExamination: 'BP 116/72 mmHg, HR 86 bpm, loud P2, mild right ventricular heave, subtle systolic murmur over the right posterior lung field, SpO2 94% on room air.',
    clinicalVignette:
      'A 57-year-old man presents with progressive WHO functional class III dyspnoea 9 months after an acute pulmonary embolism (anticoagulation stopped at 6 months). Transthoracic echocardiography shows a dilated right ventricle, D-shaped septum, TR Vmax 3.9 m/s, and high probability of pulmonary hypertension. A routine community CT pulmonary angiogram was reported as "negative for acute pulmonary embolism". Right heart catheterisation confirms pre-capillary pulmonary hypertension (mPAP 42 mmHg, PAWP 10 mmHg, PVR 7.8 Wood units). Which screening test is Class I recommended to rule out or detect chronic thromboembolic pulmonary hypertension (CTEPH), and what is the primary curative treatment if proximal organised thromboembolic disease is confirmed?',
    investigations: [
      { label: 'Transthoracic echocardiography', value: 'Dilated RV, D-shaped septum, TR Vmax 3.9 m/s (high PH probability)', abnormal: true },
      { label: 'Right heart catheterisation', value: 'mPAP 42 mmHg, PAWP 10 mmHg, PVR 7.8 Wood units (pre-capillary PH)', abnormal: true },
    ],
    options: [
      'Accept the negative routine CTPA as definitively ruling out CTEPH and start empirical upfront triple PAH therapy with epoprostenol',
      'Perform planar ventilation-perfusion (V/Q) lung scintigraphy (Class I preferred screening test with >96% sensitivity to exclude CTEPH); if mismatched perfusion defects are present, refer to an expert CTEPH multidisciplinary team for catheter pulmonary angiography, resume lifelong therapeutic anticoagulation, and prioritise surgical pulmonary endarterectomy (PEA, Class I) if operable — reserving riociguat (CHEST-1) and balloon pulmonary angioplasty (BPA) for inoperable or persistent post-PEA disease',
      'Initiate upfront riociguat monotherapy without evaluating surgical operability because medical therapy achieves equivalent cure rates to pulmonary endarterectomy',
      'Place a permanent inferior vena cava filter and treat with aspirin 300 mg daily instead of therapeutic anticoagulation',
      'Perform immediate systemic thrombolysis with tenecteplase to lyse 9-month-old organised fibrotic thrombus',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines and 2024 WSPH updates, planar V/Q lung scintigraphy is the Class I, Level C screening test of choice for CTEPH in all patients with unexplained PH because it carries >96% sensitivity (a completely normal V/Q scan effectively rules out CTEPH), whereas routine community CTPA misses subtle chronic webs, bands, and distal vessel pruning. Once mismatched segmental/lobar perfusion defects are detected, patients require lifelong therapeutic anticoagulation and referral to a dedicated CTEPH multidisciplinary team (MDT) for high-resolution CTPA and selective catheter pulmonary angiography. Surgical Pulmonary Endarterectomy (PEA) is the Class I, Level B treatment of choice and the ONLY potentially curative therapy for operable CTEPH. Inoperable CTEPH or persistent/recurrent PH after PEA is managed with riociguat (CHEST-1, Class I) and/or staged balloon pulmonary angioplasty (BPA, Class I).',
    incorrectOptionExplanations: {
      '0': 'A "negative for acute PE" routine CTPA does NOT exclude chronic organised CTEPH webs/slits; V/Q scanning is mandatory to avoid misdiagnosing curable Group 4 PH as Group 1 PAH.',
      '2': 'Riociguat is indicated for inoperable CTEPH or persistent/recurrent PH after PEA — never as a substitute for surgical operability assessment when potentially curative PEA is feasible.',
      '3': 'Lifelong therapeutic anticoagulation (VKA traditionally preferred, especially mandatory in antiphospholipid syndrome) is Class I; aspirin and routine IVC filters are not indicated.',
      '4': 'Chronic fibrotic endothelialised webs/scar in CTEPH cannot be lysed by thrombolytics and thrombolysis risks major haemorrhage.',
    },
    pathophysiology:
      'Incomplete resolution of pulmonary thromboemboli leads to fibrotic luminal organisation (webs, bands, strictures) plus secondary distal small-vessel vasculopathy in unobstructed vascular beds, elevating PVR and driving progressive right ventricular failure.',
    clinicalReasoning:
      'Whenever pre-capillary PH is found — especially after prior VTE — ALWAYS order a V/Q scan (even if CTPA was called "negative for PE") -> lifelong anticoagulation -> CTEPH MDT -> Operable = Pulmonary Endarterectomy (curative Class I); Inoperable/persistent = Riociguat (CHEST-1) + Balloon Pulmonary Angioplasty (BPA).',
    clinicalManagementImplications:
      'Screen also for antiphospholipid syndrome (where VKAs are mandatory over DOACs) and never delay CTEPH MDT referral with off-label PAH drugs.',
    examinationPearl:
      'CTEPH screening = V/Q scan (Class I, normal V/Q rules it out; routine CTPA misses chronic webs!); Lifelong anticoagulation + expert MDT -> Operable = Pulmonary Endarterectomy (curative Class I); Inoperable = Riociguat (CHEST-1) + BPA.',
    commonExaminationTrap:
      'Relying on a normal routine CTPA report to exclude CTEPH, or starting PAH vasodilators without V/Q screening and CTEPH surgical operability review.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    trialIds: ['trial-chest-1'],
    relatedModuleLinks: ['haemodynamics', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0138',
    batchId: 'phase-7a-batch-03',
    title: 'Risk stratification and management of intermediate-high-risk acute pulmonary embolism',
    category: 'Pulmonary hypertension',
    subcategory: 'Acute pulmonary embolism — intermediate-high-risk management and rescue reperfusion',
    learningObjective: 'Stratify acute pulmonary embolism into intermediate-high risk and apply therapeutic anticoagulation with close monitoring and rescue-only reperfusion while avoiding routine upfront systemic thrombolysis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '71-year-old woman presenting to the emergency department with acute dyspnoea and pleuritic chest pain 10 days after knee arthroplasty.',
    medicalHistory: 'Hypertension, osteoarthritis; no active bleeding. Recently completed total knee replacement 10 days earlier.',
    clinicalExamination: 'BP 118/74 mmHg (stable without vasopressors), HR 112 bpm, RR 24/min, SpO2 91% on room air (96% on 3 L/min nasal oxygen), clear lungs, mild right calf swelling.',
    clinicalVignette:
      'A 71-year-old woman presents with acute dyspnoea 10 days after knee arthroplasty. She is normotensive (BP 118/74 mmHg, lactate 1.6 mmol/L) with heart rate 112 bpm and SpO2 91% on room air (simplified PESI score = 1). CT pulmonary angiography demonstrates bilateral lobar pulmonary emboli with an RV/LV diameter ratio of 1.35, bedside echocardiography confirms right ventricular hypokinesis (TAPSE 14 mm), and high-sensitivity troponin T is elevated at 84 ng/L (URL <14 ng/L). How is her acute PE risk-stratified under the 2019 ESC Acute PE Guidelines, and what is the most appropriate immediate management?',
    investigations: [
      { label: 'CTPA & bedside TTE', value: 'Bilateral lobar PE; CT RV/LV ratio 1.35; TTE RV dilatation/hypokinesis (TAPSE 14 mm)', abnormal: true },
      { label: 'Haemodynamics & biomarkers', value: 'BP 118/74 mmHg, HR 112 bpm, sPESI 1, hs-cTnT 84 ng/L (elevated), lactate 1.6 mmol/L', abnormal: true },
    ],
    options: [
      'High-risk (massive) PE; administer immediate full-dose systemic alteplase 100 mg IV because RV/LV ratio >1.0 mandates upfront thrombolysis',
      'Low-risk PE; discharge directly from the emergency department on oral apixaban with outpatient clinic follow-up in 4 weeks',
      'Intermediate-high-risk PE (normotensive, sPESI >=1, BOTH RV dysfunction on imaging AND elevated cardiac troponin); initiate immediate therapeutic parenteral anticoagulation (LMWH preferred over UFH unless imminent reperfusion anticipated), admit to a monitored unit (HDU/CCU) with PERT involvement, AVOID routine upfront systemic thrombolysis (Class III), and reserve rescue thrombolysis (or catheter-directed therapy/embolectomy) strictly for haemodynamic decompensation',
      'Intermediate-low-risk PE; withhold anticoagulation for 48 hours due to recent knee arthroplasty and insert a permanent IVC filter as standalone therapy',
      'High-risk PE; administer aggressive 2-litre crystalloid fluid boluses immediately to raise RV preload before initiating anticoagulation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under the 2019 ESC Acute PE Guidelines, normotensive patients (no shock/persistent SBP <90 mmHg) with sPESI >=1 PLUS BOTH right ventricular dysfunction (on CTPA/echo) AND elevated cardiac troponin are classified as INTERMEDIATE-HIGH RISK. The landmark PEITHO trial demonstrated that routine upfront systemic thrombolysis (tenecteplase) in intermediate-high-risk PE reduced haemodynamic decompensation but caused an unacceptable excess of major extracranial haemorrhage (6.3% vs 1.2%) and intracranial haemorrhage/haemorrhagic stroke (2.0% vs 0.2%) with no mortality benefit. Therefore, routine primary systemic thrombolysis is Class III (NOT recommended). Management is prompt therapeutic anticoagulation (LMWH or UFH if rapid reversal/reperfusion may be needed), close haemodynamic monitoring for 48–72 hours, Pulmonary Embolism Response Team (PERT) notification, cautious fluid handling, and RESCUE reperfusion (systemic thrombolysis or catheter-directed therapy/surgical embolectomy if bleeding risk is high, e.g., recent major surgery) ONLY if clinical haemodynamic deterioration occurs.',
    incorrectOptionExplanations: {
      '0': 'High-risk PE requires haemodynamic instability (cardiac arrest, obstructive shock, or persistent hypotension SBP <90 mmHg or >=40 mmHg drop for >15 min); routine systemic thrombolysis in normotensive intermediate-high-risk PE is Class III due to ICH risk (PEITHO), and knee arthroplasty 10 days ago is also a relative/strong bleeding hazard.',
      '1': 'Early outpatient discharge is strictly restricted to low-risk PE (sPESI = 0 and Hestia-negative without RV dysfunction).',
      '3': 'Both RV dysfunction AND elevated troponin define intermediate-HIGH (not intermediate-low) risk, and routine IVC filter insertion without active bleeding/absolute anticoagulation contraindication is Class III.',
      '4': 'Aggressive fluid loading overdistends an already failing right ventricle, worsens leftward septal bowing, impairs LV filling, and can precipitate obstructive shock (limit cautious fluid challenges to <=500 mL only if central venous pressure is low).',
    },
    pathophysiology:
      'Abrupt pulmonary arterial obstruction elevates RV afterload, causing RV dilatation, wall-tension-driven ischaemia (troponin release), leftward septal shift impairing LV preload, and risk of a downward spiral into obstructive shock — particularly if exacerbated by excess IV fluids.',
    clinicalReasoning:
      'Apply the 4-tier ESC Acute PE grid cleanly: (1) High risk (hypotension/shock) -> UFH + systemic thrombolysis (Class I); (2) Intermediate-HIGH (normotensive, sPESI >=1, RV dysfunction + positive troponin) -> Anticoagulation + monitored bed + PERT + RESCUE reperfusion only (NO routine upfront lysis, Class III); (3) Intermediate-LOW (sPESI >=1 with 0–1 positive RV/troponin) -> Anticoagulation + ward admission; (4) Low risk (sPESI 0, no RV strain) -> Consider early discharge.',
    clinicalManagementImplications:
      'Given recent knee arthroplasty 10 days ago, if she deteriorates haemodynamically, PERT should strongly favour catheter-directed thrombectomy/low-dose CDT or surgical embolectomy over full-dose systemic thrombolysis.',
    examinationPearl:
      'Intermediate-HIGH risk PE (normotensive + sPESI >=1 + RV strain + troponin+) = Therapeutic anticoagulation + close monitoring + PERT; NO routine upfront systemic thrombolysis (Class III, PEITHO ICH risk); rescue reperfusion ONLY if decompensating!',
    commonExaminationTrap:
      'Giving upfront full-dose systemic thrombolysis to a normotensive intermediate-high-risk PE patient or infusing aggressive 2 L fluid boluses into an acutely overloaded right ventricle.',
    guidelineIds: [
      { id: 'esc-2019-acute-pe', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines'],
  }),
];
