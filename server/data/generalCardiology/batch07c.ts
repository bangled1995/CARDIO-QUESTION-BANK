/**
 * Phase 7A General Cardiology Question Bank — Batch 7C (GC-0326 to GC-0338)
 * Categories: Echocardiography principles (2), Advanced cardiac imaging (2),
 * Interventional cardiology (3), Preventive cardiology and dyslipidaemia (2),
 * Hypertension (2), Pulmonary hypertension (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_07C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0326',
    batchId: 'phase-7a-batch-07',
    title: 'Colour-flow Doppler Nyquist limit and baseline shift optimisation for mitral PISA radius',
    category: 'Echocardiography principles',
    subcategory: 'Doppler physics — proximal isovelocity surface area (PISA) acquisition',
    learningObjective: 'Optimise colour-flow Doppler settings (zoomed apical view, shifting colour baseline in the direction of the regurgitant jet to achieve an aliasing velocity of 30–40 cm/s) to measure an accurate hemispheric PISA radius.',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '68-year-old man undergoing transthoracic echocardiography for quantification of primary posterior leaflet prolapse mitral regurgitation.',
    medicalHistory: 'Asymptomatic moderate-to-severe mitral regurgitation on prior visual assessment; preserved LVEF 62%.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, grade 3/6 pansystolic apical murmur radiating to the axilla.',
    clinicalVignette:
      'During apical 4-chamber transthoracic echocardiography to quantify mitral regurgitation by the proximal isovelocity surface area (PISA) method, the default colour-flow Doppler scale is set symmetrically at ±68 cm/s, making the flow convergence hemisphere tiny and indistinct. According to the ASE 2017 Native Valvular Regurgitation Guidelines, what exact colour-flow Doppler adjustment should the sonographer perform before measuring the PISA radius (r) in mid-systole?',
    investigations: [
      { label: 'Default Colour Scale', value: '±68 cm/s (too high — yields tiny flattened convergence zone prone to large EROA error)', abnormal: true },
      { label: 'CW Doppler Peak MR Velocity', value: '5.2 m/s (520 cm/s)', abnormal: true },
    ],
    options: [
      'Zoom on the mitral valve, SHIFT the colour baseline DOWNWARD (in the direction of the MR jet away from the apical transducer) to lower the aliasing velocity (Va) to approximately 30–40 cm/s so a well-defined hemispheric convergence shell forms, and measure r at mid-systole simultaneously with peak CW MR velocity',
      'Increase the Nyquist limit upward to 90–100 cm/s so all colour aliasing disappears across the mitral valve',
      'Shift the colour baseline UPWARD (opposite to the MR jet direction) to 15 cm/s to flatten the proximal convergence zone',
      'Use continuous-wave Doppler instead of colour-flow Doppler to measure the PISA radius directly',
      'Switch to a high-frequency 10 MHz linear vascular transducer to eliminate aliasing',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the PISA method, effective regurgitant orifice area (EROA) is calculated from continuity of flow across a hemisphere: Flow = 2 x pi x r^2 x Va, and EROA = Flow / V_max(MR). Because r is SQUARED (r^2), even a 1–2 mm measurement error on a tiny radius produces massive EROA inaccuracy! Under the ASE 2017 Native Valvular Regurgitation Guidelines: (1) Zoom tightly on the regurgitant orifice; (2) SHIFT the colour baseline IN THE DIRECTION OF THE REGURGITANT JET (downward in apical views where MR flows away from the transducer into the LA) until the aliasing velocity (Va) is approximately 30–40 cm/s (optimal ~40 cm/s for primary MR, ~28–40 cm/s for secondary MR); (3) This enlarges the convergence shell into a crisp hemisphere whose radius r is measured parallel to the ultrasound beam in mid-systole at the exact frame matching peak CW MR velocity (V_max). Note that if Va is shifted too low (<20 cm/s), the shell becomes elongated (hemi-ellipsoidal) rather than hemispheric and overestimates EROA.',
    incorrectOptionExplanations: {
      '1': 'Eliminating aliasing destroys the isovelocity boundary completely — PISA relies precisely on the sharp red-blue aliasing interface to define the known velocity shell Va.',
      '2': 'Shifting the baseline OPPOSITE to the jet direction INCREASES the aliasing velocity in the jet direction, shrinking the convergence zone instead of enlarging it.',
      '3': 'Continuous-wave Doppler provides the peak regurgitant velocity (V_max) and VTI, not spatial colour-flow convergence geometry (r).',
      '4': 'A 10 MHz linear vascular probe lacks penetration to image adult intracardiac structures at 12–16 cm depth.',
    },
    pathophysiology:
      'By conservation of mass, blood accelerating toward a small regurgitant orifice forms concentric hemispheric shells of equal velocity (isovelocity surfaces) whose flow rate equals 2 * pi * r^2 * Va.',
    clinicalReasoning:
      'Optimising PISA: Zoom + shift baseline IN THE DIRECTION OF THE JET to Va ~30–40 cm/s + measure r at mid-systole + align with peak CW velocity (EROA = 2*pi*r^2*Va / V_max; severe primary MR EROA >=0.40 cm^2).',
    clinicalManagementImplications:
      'Accurate PISA quantification guides Class I surgical mitral valve repair timing in severe primary MR (EROA >=0.40 cm^2, RVol >=60 mL) and avoids erroneous misclassification from unshifted high Nyquist limits.',
    examinationPearl:
      'PISA rule: Shift the colour baseline IN THE DIRECTION OF THE JET to Va = 30–40 cm/s! Because r is SQUARED in 2*pi*r^2*Va, never measure a tiny unshifted shell. Shortcut at Va = 40 cm/s and V_max = 500 cm/s: EROA ≈ r^2 / 2!',
    commonExaminationTrap:
      'Shifting the baseline opposite to the jet direction or raising the Nyquist limit to remove aliasing.',
    guidelineIds: [
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0327',
    batchId: 'phase-7a-batch-07',
    title: 'Transoesophageal echocardiography absolute contraindications and mid-oesophageal omniplane views',
    category: 'Echocardiography principles',
    subcategory: 'Transoesophageal echocardiography — procedural safety and anatomical orientation',
    learningObjective: 'Identify absolute contraindications to transoesophageal echocardiography (oesophageal stricture/perforation/active upper GI bleed/prior oesophagectomy) and recognise standard mid-oesophageal omniplane angles (0°, 60°, 90°, 120–135°).',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '71-year-old man referred for transoesophageal echocardiography to exclude left atrial appendage thrombus before electrical cardioversion for persistent atrial fibrillation.',
    medicalHistory: 'History of oesophageal squamous cell carcinoma treated with subtotal oesophagectomy and gastric pull-up 3 years ago, plus recent dysphagia from a tight anastomotic oesophageal stricture requiring balloon dilatation 2 weeks earlier.',
    clinicalExamination: 'BP 132/78 mmHg, HR 96 bpm irregularly irregular, clear chest, mild weight loss.',
    clinicalVignette:
      'A 71-year-old man with persistent atrial fibrillation of unknown duration is scheduled for transoesophageal echocardiography (TOE) to rule out left atrial appendage (LAA) thrombus prior to cardioversion. Pre-procedure review reveals a prior subtotal oesophagectomy and a tight anastomotic oesophageal stricture dilated 2 weeks ago. What is the most appropriate clinical action?',
    investigations: [
      { label: 'ECG', value: 'Atrial fibrillation, ventricular rate 96 bpm', abnormal: true },
      { label: 'GI History', value: 'Prior oesophagectomy with tight anastomotic stricture', abnormal: true },
    ],
    options: [
      'Proceed with TOE using a standard adult probe under general anaesthesia to overcome resistance across the stricture',
      'CANCEL TOE because oesophageal stricture and prior oesophagectomy are ABSOLUTE CONTRAINDICATIONS to TOE (high risk of fatal oesophageal perforation), and instead perform a two-phase ECG-gated CARDIAC CT (with delayed venous phase at 60–90 seconds) OR treat with >=3 consecutive weeks of uninterrupted therapeutic oral anticoagulation before cardioversion',
      'Proceed with TOE after giving intravenous metoclopramide and omeprazole to relax the oesophageal anastomosis',
      'Proceed directly to immediate electrical cardioversion without imaging or anticoagulation because TOE is contraindicated',
      'Substitute a transthoracic echocardiogram (TTE) to definitively exclude LAA thrombus and cardiovert the same afternoon',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Transoesophageal echocardiography (TOE) carries a small (~0.03–0.09%) but potentially fatal risk of oesophageal perforation that rises dramatically in structural oesophageal disease. ABSOLUTE CONTRAINDICATIONS to TOE include: (1) Perforated viscus; (2) Oesophageal stricture, tumour, perforation, laceration, or diverticulum (e.g. Zenker diverticulum); (3) Prior oesophagectomy; (4) Active upper gastrointestinal haemorrhage. Relative contraindications (requiring GI clearance/caution) include history of mediastinal radiation, oesophageal varices, symptomatic hiatal hernia, coagulopathy, and severe cervical arthritis. For LAA thrombus exclusion prior to AF cardioversion when TOE is contraindicated, two safe evidence-based alternatives exist: (a) ECG-gated CARDIAC CT with a DELAYED VENOUS PHASE (60–90 s post-contrast, achieving ~99% negative predictive value by distinguishing true thrombus from slow-flow circulatory stasis), OR (b) >=3 uninterrupted weeks of therapeutic OAC (DOAC or warfarin INR 2–3) before cardioversion. (On standard TOE when safe: mid-oesophageal 0° = 4-chamber; 45–60° = commissural/AV short-axis; 90° = 2-chamber/LAA; 120–135° = long-axis LVOT/aortic root.)',
    incorrectOptionExplanations: {
      '0': 'Forcing a TOE probe across an oesophageal stricture/anastomosis under general anaesthesia removes patient pain feedback and causes catastrophic oesophageal perforation and mediastinitis.',
      '2': 'Prokinetics and PPIs do not relieve a fixed fibrotic anastomotic stricture or eliminate perforation risk.',
      '3': 'Immediate cardioversion of AF >48 h / unknown duration without >=3 weeks OAC or LAA imaging carries an unacceptable ~5–7% thromboembolic stroke risk.',
      '4': 'Standard TTE has poor sensitivity (<50%) for visualising the posteriorly located left atrial appendage and CANNOT exclude LAA thrombus.',
    },
    pathophysiology:
      'The oesophagus lies immediately posterior to the left atrium; rigid mechanical passage of a TOE transducer through a narrowed or reconstructed oesophageal lumen risks transmural mucosal tear and fulminant mediastinitis.',
    clinicalReasoning:
      'Recognise absolute TOE contraindications (stricture, tumour, diverticulum, prior oesophagectomy, active upper GI bleed) and pivot safely to delayed-phase cardiac CT or >=3 weeks therapeutic OAC.',
    clinicalManagementImplications:
      'Always screen every TOE patient for dysphagia, odynophagia, GI bleeding, prior oesophageal surgery/stricture, and mediastinal radiation prior to sedation.',
    examinationPearl:
      'Absolute TOE contraindications: oesophageal stricture, tumour, perforation, diverticulum, prior oesophagectomy, active upper GI bleed. Safe LAA thrombus alternative = ECG-gated Cardiac CT with 60–90 s DELAYED phase (to distinguish slow flow from true thrombus) OR >=3 weeks OAC!',
    commonExaminationTrap:
      'Using TTE to exclude LAA thrombus or attempting gentle/sedated TOE passage across an oesophageal stricture.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-eacvi-2015-chamber-quantification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0328',
    batchId: 'phase-7a-batch-07',
    title: 'Cardiac 18F-FDG PET metabolic preparation for suspected cardiac sarcoidosis and prosthetic valve endocarditis',
    category: 'Advanced cardiac imaging',
    subcategory: 'Nuclear cardiology — 18F-FDG PET physiological myocardial suppression',
    learningObjective: 'Prescribe the mandatory high-fat, zero-carbohydrate diet (>=18–24 hours) plus prolonged fasting (>=12–18 hours, optionally with IV unfractionated heparin) prior to cardiac 18F-FDG PET to suppress physiological myocardial glucose uptake.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '49-year-old woman with biopsy-proven pulmonary sarcoidosis presenting with new complete heart block and patchy mid-wall septal late gadolinium enhancement on CMR.',
    medicalHistory: 'Pulmonary sarcoidosis diagnosed 2 years ago; no diabetes mellitus or coronary artery disease.',
    clinicalExamination: 'BP 118/72 mmHg, HR 44 bpm (junctional escape), normal chest auscultation.',
    clinicalVignette:
      'A 49-year-old woman with pulmonary sarcoidosis and new complete heart block is scheduled for cardiac 18F-fluorodeoxyglucose positron emission tomography (18F-FDG PET) paired with resting myocardial perfusion imaging to detect active myocardial granulomatous inflammation prior to initiating corticosteroids. Which patient preparation protocol is ESSENTIAL before injecting 18F-FDG so inflammatory uptake is not obscured by physiological myocardial glucose uptake?',
    investigations: [
      { label: 'ECG', value: 'Complete (third-degree) AV block with escape rate 44 bpm', abnormal: true },
      { label: 'Cardiac MRI', value: 'Patchy basal anteroseptal mid-wall and epicardial LGE', abnormal: true },
    ],
    options: [
      'Administer an oral 75 g glucose load plus intravenous regular insulin 1 hour before 18F-FDG injection',
      'Instruct the patient to follow a standard 4-hour overnight fast after a normal carbohydrate-rich dinner',
      'Mandate a STRICT HIGH-FAT, ZERO-CARBOHYDRATE DIET (at least 2 meals over 18–24 hours) followed by PROLONGED FASTING (>=12–18 hours) — optionally combined with low-dose intravenous unfractionated heparin 15 minutes pre-FDG — to shift healthy cardiomyocytes entirely to free fatty acid metabolism and suppress physiological myocardial FDG uptake',
      'Pre-treat with oral prednisolone 60 mg daily for 7 days before the scan to enhance inflammatory FDG contrast',
      'Perform standard regadenoson vasodilator pharmacological stress immediately before 18F-FDG injection',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Normal myocardium freely metabolises BOTH glucose and free fatty acids (FFAs). If a patient eats carbohydrates or has elevated insulin levels, healthy cardiomyocytes avidly take up 18F-FDG — producing diffuse or heterogeneous physiological background uptake that completely masks or mimics active inflammation (cardiac sarcoidosis or prosthetic valve endocarditis)! Conversely, inflammatory macrophages in active sarcoid granulomas have constitutive insulin-independent GLUT1/GLUT3 glucose transporters and remain intensely FDG-avid even during ketosis. Therefore, cardiac inflammation FDG-PET requires: (1) A STRICT HIGH-FAT, VERY-LOW/ZERO-CARBOHYDRATE DIET for >=18–24 hours (at least two fat-rich, carb-free meals); (2) PROLONGED FASTING for >=12–18 hours (water only); and (3) Optionally IV unfractionated heparin (50 IU/kg) 15 minutes prior to FDG to activate lipoprotein lipase and acutely raise circulating FFAs. The classic active cardiac sarcoidosis signature is a FOCAL-ON-DIFFUSE or FOCAL FDG uptake pattern matched with a resting PERFUSION DEFECT ("perfusion-metabolism mismatch")!',
    incorrectOptionExplanations: {
      '0': 'Oral glucose + IV insulin ("euglycaemic hyperinsulinaemic clamp") is the exact OPPOSITE protocol — used for myocardial VIABILITY FDG-PET (forcing viable hibernating myocardium to absorb glucose), NOT inflammation imaging!',
      '1': 'A brief 4-hour fast after a carbohydrate meal leaves insulin elevated and causes heavy false-positive physiological myocardial FDG uptake in >50% of patients.',
      '3': 'Giving high-dose corticosteroids BEFORE diagnostic FDG-PET suppresses granulomatous inflammation and causes a false-negative scan!',
      '4': 'Regadenoson vasodilator stress is used for ischaemia perfusion imaging (SPECT/PET), not for suppressing physiological myocardial glucose uptake.',
    },
    pathophysiology:
      'High circulating free fatty acids and low insulin inhibit myocardial pyruvate dehydrogenase and GLUT4 translocation (Randle cycle), silencing normal cardiomyocyte glucose uptake while activated macrophages continue intense FDG trapping.',
    clinicalReasoning:
      'Contrast the two opposite cardiac FDG-PET protocols: VIABILITY PET = glucose + insulin loading (maximise cardiomyocyte FDG); INFLAMMATION PET (sarcoidosis / PVE) = high-fat zero-carb diet + prolonged fasting ± heparin (suppress cardiomyocyte FDG).',
    clinicalManagementImplications:
      'Always verify strict dietary compliance prior to tracer injection and defer initiating corticosteroids until baseline 18F-FDG PET is acquired unless life-threatening arrhythmia mandates immediate therapy.',
    examinationPearl:
      'Cardiac 18F-FDG PET preparation exam classic: Inflammation (sarcoidosis / PVE) = High-fat, ZERO-carb diet (18–24 h) + prolonged fast (12–18 h) ± IV heparin (suppress normal myocardium). Viability = Glucose + insulin loading (light up viable myocardium)!',
    commonExaminationTrap:
      'Confusing the glucose-insulin viability protocol with the high-fat zero-carb inflammation suppression protocol.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['imaging', 'cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0329',
    batchId: 'phase-7a-batch-07',
    title: 'Coronary CT angiography radiation dose optimisation — prospective ECG-triggered axial scanning and kVp reduction',
    category: 'Advanced cardiac imaging',
    subcategory: 'Cardiac CT physics — radiation dose optimisation (SCCT guidelines)',
    learningObjective: 'Apply SCCT radiation dose reduction techniques in coronary CT angiography: heart rate control (<60–65 bpm), prospective ECG-triggered axial ("step-and-shoot") acquisition, lowered tube voltage (80–100 kVp in non-obese patients), and iterative reconstruction.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '46-year-old non-obese woman (BMI 22 kg/m^2) referred for coronary CT angiography (CCTA) to evaluate atypical exertional chest pain.',
    medicalHistory: 'No asthma, normal renal function, baseline resting heart rate 82 bpm in regular sinus rhythm.',
    clinicalExamination: 'BP 122/76 mmHg, HR 82 bpm regular, weight 60 kg, BMI 22 kg/m^2.',
    clinicalVignette:
      'A 46-year-old woman (BMI 22 kg/m^2) in regular sinus rhythm at 82 bpm is scheduled for coronary CT angiography (CCTA) for intermediate-low pretest probability chest pain. The imaging cardiologist wants to minimise ionising radiation exposure to breast tissue (target effective dose <1–2 mSv) while preserving diagnostic coronary image quality. According to the SCCT 2018 Radiation Optimization Guidelines, which acquisition strategy produces the greatest safe radiation dose reduction?',
    investigations: [
      { label: 'Baseline Rhythm & HR', value: 'Regular sinus rhythm, HR 82 bpm', abnormal: false },
      { label: 'Body Habitus', value: 'BMI 22 kg/m^2 (non-obese)', abnormal: false },
    ],
    options: [
      'Use retrospective ECG-gated helical scanning across the entire cardiac cycle at 140 kVp without heart rate control',
      'Eliminate sublingual nitroglycerin to shorten the scan window and maintain 120 kVp retrospective acquisition',
      'Perform dual-phase arterial plus delayed venous retrospective helical scanning at 120 kVp',
      'Administer beta-blocker (metoprolol/ivabradine) to lower heart rate to <60–65 bpm, switch from retrospective helical to PROSPECTIVE ECG-TRIGGERED AXIAL ("step-and-shoot" or high-pitch helical) acquisition targeted to mid-diastole, and reduce tube potential from 120 kVp to 80–100 kVp (given BMI 22 kg/m^2) with iterative reconstruction',
      'Increase tube current (mAs) by 50% and scan from the thyroid cartilage to the diaphragm to avoid repeat scans',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Radiation dose in CCTA can be dramatically reduced from historical ~12–15 mSv down to <1–3 mSv (often <1 mSv in slim patients!) without losing diagnostic accuracy by combining SCCT-recommended dose-saving levers: (1) HEART RATE CONTROL (<60–65 bpm using oral/IV beta-blocker ± ivabradine) lengthens the quiescent mid-diastolic diastasis window; (2) PROSPECTIVE ECG-TRIGGERED AXIAL ("step-and-shoot") or high-pitch dual-source helical acquisition fires the X-ray beam ONLY during the brief mid-diastolic target window (~70–80% R-R interval), cutting dose by 60–80% compared with continuous retrospective helical scanning; (3) REDUCED TUBE POTENTIAL (kVp) — radiation dose scales approximately with the SQUARE of kVp (Dose ∝ kVp^2)! Lowering from 120 kVp to 100 kVp reduces dose by ~30–40% (and 80 kVp by >50%) while actually INCREASING iodine contrast-to-noise ratio (closer to iodine\'s 33 keV K-edge) in non-obese patients (BMI <25–30 kg/m^2); (4) Tight z-axis scan coverage (carina to cardiac apex) and iterative reconstruction. Sublingual GTN should ALWAYS be given (unless contraindicated) for coronary vasodilatation.',
    incorrectOptionExplanations: {
      '0': 'Retrospective helical scanning at 140 kVp without HR control delivers massive unnecessary radiation (>15–20 mSv) to radiosensitive breast tissue in a young slim woman.',
      '1': 'Sublingual nitroglycerin improves diagnostic coronary diameter/accuracy and does NOT increase radiation dose; keeping 120 kVp retrospective wastes massive radiation.',
      '2': 'Dual-phase arterial + venous scanning is for LAA thrombus exclusion, not routine chest pain CCTA, and doubles radiation exposure.',
      '4': 'Increasing mAs linearly increases radiation dose, and extending z-axis coverage above the carina irradiates the thyroid and upper chest needlessly.',
    },
    pathophysiology:
      'X-ray tube output scales linearly with mAs and approximately with the square of tube voltage (kVp^2); turning the beam off outside mid-diastole via prospective ECG triggering eliminates ~75% of wasted systolic/early-diastolic radiation.',
    clinicalReasoning:
      'CCTA dose optimisation pillars (SCCT 2018): (1) HR <60–65 bpm -> (2) Prospective ECG-triggered axial / high-pitch scan -> (3) Lower kVp (80–100 kVp if BMI <30) -> (4) Tight z-axis coverage (carina to base of heart) -> (5) Iterative reconstruction.',
    clinicalManagementImplications:
      'Routine implementation of prospective ECG triggering and BMI-adapted kVp selection achieves sub-2 mSv CCTA in most patients, minimising lifetime stochastic cancer risk particularly in younger women.',
    examinationPearl:
      'CCTA radiation dose scales with kVp^2! Dropping 120 -> 100 kVp in non-obese patients cuts dose ~35–40% AND boosts iodine contrast (closer to iodine\'s 33 keV K-edge). Combine with HR <60–65 bpm + PROSPECTIVE ECG-triggered axial scanning!',
    commonExaminationTrap:
      'Thinking retrospective ECG-gated helical scanning is required for routine coronary anatomy in regular sinus rhythm, or fearing lower kVp degrades iodine contrast.',
    guidelineIds: [
      { id: 'scct-2018-radiation-optimization', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scct-acc-aha-2022-cadrads2', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0330',
    batchId: 'phase-7a-batch-07',
    title: 'Evidence-based prevention of contrast-associated acute kidney injury in CKD coronary angiography (PRESERVE)',
    category: 'Interventional cardiology',
    subcategory: 'Procedural renal protection — contrast-associated AKI prevention',
    learningObjective: 'Apply evidence-based contrast-associated AKI prophylaxis (pre- and post-procedural IV isotonic crystalloid 0.9% NaCl, radial access, ultra-low iso-/low-osmolar contrast volume targeting contrast volume/eGFR ratio <2–3, and high-dose statin) while avoiding unproven NAC or IV sodium bicarbonate (PRESERVE trial).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '73-year-old man with Stage 4 CKD (eGFR 24 mL/min/1.73 m^2) and high-risk NSTEMI referred for coronary angiography and possible PCI.',
    medicalHistory: 'Type 2 diabetes mellitus, hypertension, diabetic nephropathy (stable baseline creatinine 248 micromol/L [2.8 mg/dL], eGFR 24), LVEF 50%, euvolaemic without pulmonary oedema.',
    clinicalExamination: 'BP 134/78 mmHg, HR 72 bpm, JVP not elevated, lungs clear, no peripheral oedema.',
    clinicalVignette:
      'A 73-year-old euvolaemic man with NSTEMI and Stage 4 CKD (eGFR 24 mL/min/1.73 m^2, LVEF 50%) requires coronary angiography and probable PCI. Which peri-procedural renal protection strategy is best supported by contemporary ESC, ACC/AHA, and ACR 2024 guidelines and the PRESERVE randomised trial?',
    investigations: [
      { label: 'Renal Function', value: 'Creatinine 248 micromol/L (2.8 mg/dL); eGFR 24 mL/min/1.73 m^2', abnormal: true },
      { label: 'Volume Status', value: 'Euvolaemic, LVEF 50%, clear lungs', abnormal: false },
    ],
    options: [
      'Administer oral N-acetylcysteine (NAC) 1200 mg twice daily plus intravenous 1.26% sodium bicarbonate instead of normal saline',
      'Perform prophylactic pre-procedural haemodialysis immediately after angiography to clear iodinated contrast',
      'Administer intravenous furosemide and mannitol pre-procedure to induce brisk forced diuresis without IV fluids',
      'Withhold coronary angiography indefinitely in all patients with eGFR <30 mL/min/1.73 m^2 regardless of high-risk NSTEMI',
      'Administer peri-procedural INTRAVENOUS ISOTONIC SALINE (0.9% NaCl, e.g. 1 mL/kg/h for 12 h pre- and post-procedure or LVEDP-guided), use radial access with MINIMISED low- or iso-osmolar contrast volume (targeting total contrast volume / eGFR ratio <2–3, i.e. <50–70 mL, aided by IVUS/zero-contrast techniques), continue/initiate high-intensity statin, and withhold nephrotoxins (NSAIDs)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Contrast-associated acute kidney injury (CA-AKI) risk rises sharply when eGFR <30 mL/min/1.73 m^2. The landmark PRESERVE trial (5,177 high-risk CKD patients undergoing angiography, NEJM 2018) definitively proved that NEITHER intravenous sodium bicarbonate NOR oral N-acetylcysteine (NAC) reduced death, dialysis, persistent kidney decline, or CA-AKI compared with standard intravenous 0.9% isotonic saline and placebo! Under 2023 ESC ACS, 2021 ACC/AHA/SCAI Revascularisation, and 2024 ACR Contrast Safety Guidelines, the proven Class I pillars are: (1) Adequate peri-procedural IV ISOTONIC CRYSTALLOID (0.9% NaCl — or LVEDP-guided hydration per POSEIDON in HF/borderline volume status); (2) MINIMISING CONTRAST VOLUME using low- or iso-osmolar contrast (strictly targeting Contrast Volume / eGFR <2–3, e.g. <50–70 mL here; IVUS guidance and saline flush dramatically cut contrast); (3) Radial access (reduces cholesterol embolisation and bleeding-induced hypotension/AKI); (4) High-intensity statin therapy and avoidance of nephrotoxins (NSAIDs). Prophylactic haemodialysis is Class III (harmful/ineffective)!',
    incorrectOptionExplanations: {
      '0': 'The large definitive PRESERVE RCT (n=5,177) showed ZERO benefit of IV sodium bicarbonate over 0.9% NaCl and ZERO benefit of oral NAC over placebo (no longer recommended!).',
      '1': 'Prophylactic haemodialysis or haemofiltration for contrast removal is CLASS III (No Benefit / Potential Harm) — it does not prevent CA-AKI and causes intradialytic hypotension and catheter complications.',
      '2': 'Forced diuresis with furosemide/mannitol WITHOUT matched volume replacement causes hypovolaemia and markedly WORSENS contrast-associated AKI!',
      '3': 'High-risk NSTEMI carries high ischaemic mortality; CKD is NOT a contraindication to angiography when careful hydration and ultra-low contrast protocols are used.',
    },
    pathophysiology:
      'Iodinated contrast induces renal medullary vasoconstriction, outer medullary hypoxia, and direct tubular epithelial toxicity; isotonic volume expansion increases tubular flow velocity and dilutes intratubular contrast concentration.',
    clinicalReasoning:
      'Apply PRESERVE trial evidence: IV 0.9% NaCl + ultra-low contrast volume (<2–3 x eGFR) + radial access + statin = Class I. NAC, NaHCO3, and prophylactic dialysis = NOT beneficial!',
    clinicalManagementImplications:
      'Pre-calculate the maximum allowable contrast dose (MACD = 2–3 x eGFR) before entering the cath lab, use biplane/IVUS/zero-contrast techniques, and check serum creatinine 48–72 hours post-procedure.',
    examinationPearl:
      'CA-AKI prevention (PRESERVE trial): IV 0.9% isotonic saline + MINIMISE contrast volume (ratio Contrast mL / eGFR <2–3) + radial access + statin. Oral NAC, IV sodium bicarbonate, and prophylactic dialysis are ALL ineffective (Class III)!',
    commonExaminationTrap:
      'Prescribing oral N-acetylcysteine or IV sodium bicarbonate out of outdated habit despite the definitive negative PRESERVE trial.',
    guidelineIds: [
      { id: 'acr-2024-contrast-media-safety', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0331',
    batchId: 'phase-7a-batch-07',
    title: 'Prevention of radial artery occlusion after transradial catheterisation via patent haemostasis',
    category: 'Interventional cardiology',
    subcategory: 'Vascular access — transradial haemostasis and radial artery occlusion prevention',
    learningObjective: 'Prevent post-procedural radial artery occlusion (RAO) using adequate intraprocedural systemic anticoagulation (>=50–70 IU/kg UFH), slender/minimal sheath-to-artery ratio, and non-occlusive patent haemostasis verified by the reverse Barbeau test.',
    difficulty: 'Advanced',
    questionType: 'Complication recognition',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '62-year-old woman completing elective diagnostic coronary angiography via right transradial access using a 6-French sheath.',
    medicalHistory: 'Hypertension, exertional angina; normal coronary arteries on diagnostic angiography.',
    clinicalExamination: 'BP 128/74 mmHg, HR 66 bpm, right radial sheath in situ, warm right hand with normal capillary refill.',
    clinicalVignette:
      'A 62-year-old woman finishes diagnostic coronary angiography through a 6-French right radial sheath. She received 200 mcg intra-arterial nitroglycerin and 5,000 IU (70 IU/kg) IV unfractionated heparin after sheath insertion. The operator now removes the sheath and applies a pneumatic radial compression band. Which haemostasis technique is proven to minimise post-procedural radial artery occlusion (RAO)?',
    investigations: [
      { label: 'Procedural Anticoagulation', value: 'IV UFH 5,000 IU (70 IU/kg) administered after sheath insertion', abnormal: false },
      { label: 'Pulse Oximetry Probe', value: 'Placed on right index finger for reverse Barbeau plethysmography', abnormal: false },
    ],
    options: [
      'Apply PATENT HAEMOSTASIS: inflate the radial band just enough to stop bleeding, then deflate gradually while manually compressing the ipsilateral ulnar artery until a pulsatile plethysmographic waveform returns on the finger pulse oximeter (reverse Barbeau test) without bleeding — maintaining continuous antegrade radial flow during short-duration compression (~2 hours)',
      'Inflate the radial compression band to maximum manufacturer pressure (18 mL air) for 6 hours to guarantee complete occlusive haemostasis and prevent haematoma',
      'Reverse the procedural unfractionated heparin immediately with intravenous protamine sulphate prior to sheath removal',
      'Omit systemic heparin during diagnostic radial angiography because bleeding risk outweighs radial artery thrombosis',
      'Routinely leave the radial sheath in place for 4 hours until ACT normalises below 150 seconds before removal',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Although transradial access dramatically reduces major bleeding and mortality compared with transfemoral access (Class I default approach), RADIAL ARTERY OCCLUSION (RAO) occurs in 1–10% of procedures and permanently compromises future radial access, CABG radial conduits, or dialysis fistulae. The strongest modifiable procedural predictor of RAO is OCCLUSIVE compression (halting blood flow completely during haemostasis)! The PROPHET and PROPHET-II trials proved that PATENT HAEMOSTASIS reduces RAO by >50–75%: (1) Inflate the pneumatic band just until bleeding stops; (2) Place a pulse oximeter on the ipsilateral thumb/index finger and manually compress the ULNAR artery (reverse Barbeau test); (3) Slowly deflate the radial band 1 mL at a time until a pulsatile oximetry waveform reappears WITHOUT bleeding — proving antegrade radial flow persists during haemostasis! Combine with adequate systemic UFH (>=50–70 IU/kg or >=5,000 IU even for diagnostic cases), slender sheath sizing, and short compression duration (~2 h).',
    incorrectOptionExplanations: {
      '1': 'Prolonged, high-pressure OCCLUSIVE radial compression causes stasis thrombosis and is the single biggest driver of radial artery occlusion!',
      '2': 'Routine protamine reversal promotes radial thrombosis and is unnecessary with radial compression.',
      '3': 'Omitting systemic heparin during diagnostic radial angiography causes unacceptably high RAO rates (>20–30%).',
      '4': 'Unlike femoral sheaths, radial sheaths should be removed IMMEDIATELY at the end of the procedure regardless of ACT to minimise endothelial trauma and thrombosis.',
    },
    pathophysiology:
      'Sheath-induced endothelial injury plus complete flow cessation during overly tight compression satisfies Virchow\'s triad, triggering occlusive radial thrombosis; preserving antegrade blood flow ("patent haemostasis") prevents thrombus propagation.',
    clinicalReasoning:
      'Prevent RAO with four pillars: (1) Adequate anticoagulation (UFH >=5,000 IU / 50–70 U/kg); (2) Minimal sheath size / slender sheaths; (3) Immediate sheath removal; (4) PATENT HAEMOSTASIS verified by reverse Barbeau ulnar compression + short deflation protocol.',
    clinicalManagementImplications:
      'Preserving radial patency safeguards future PCI access, radial artery CABG conduits, and haemodialysis access across a patient\'s lifetime.',
    examinationPearl:
      'Radial artery occlusion (RAO) prevention = Adequate UFH (>=5,000 IU / 50–70 U/kg) + IMMEDIATE sheath removal + PATENT HAEMOSTASIS confirmed by the REVERSE BARBEAU TEST (compress ulnar artery -> deflate radial band until pulse oximetry waveform returns without bleeding)!',
    commonExaminationTrap:
      'Applying maximum occlusive pressure for 4–6 hours or leaving a radial sheath in until ACT drops (femoral-era habit!).',
    guidelineIds: [
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0332',
    batchId: 'phase-7a-batch-07',
    title: 'Coronary physiology discordance — preserved FFR (>0.80) with impaired CFR (<2.0) and high IMR (>=25) in INOCA',
    category: 'Interventional cardiology',
    subcategory: 'Coronary physiology — INOCA, microvascular dysfunction, and pullback pressure gradient',
    learningObjective: 'Interpret invasive coronary physiology showing preserved FFR (>0.80), reduced CFR (<2.0), and elevated IMR (>=25) as structural/functional coronary microvascular dysfunction (CMD) rather than flow-limiting epicardial stenosis, guiding stratified medical therapy (CorMicA).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Coronary angiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '58-year-old woman with persistent Canadian Cardiovascular Society (CCS) Class III exertional angina and a positive exercise ECG despite unobstructed epicardial coronary arteries.',
    medicalHistory: 'Hypertension, type 2 diabetes mellitus, dyslipidaemia; recurrent emergency visits for exertional chest tightness relieved by rest.',
    clinicalExamination: 'BP 136/80 mmHg, HR 70 bpm, normal cardiac examination.',
    clinicalVignette:
      'A 58-year-old woman with debilitating exertional angina and anterior stress perfusion defect undergoes invasive coronary angiography showing only mild non-obstructive diffuse LAD plaque (35% diameter stenosis). Invasive wire-based coronary physiology is performed in the LAD using bolus thermodilution during adenosine hyperaemia plus acetylcholine provocation testing: FFR = 0.89 (>0.80), Coronary Flow Reserve (CFR) = 1.5 (<2.0), Index of Microcirculatory Resistance (IMR) = 38 (>=25), and acetylcholine testing shows NO epicardial spasm (<90% constriction). Under the 2024 ESC CCS Guidelines and EAPCI INOCA Consensus, what is the diagnosis and optimal management?',
    investigations: [
      { label: 'LAD FFR (Hyperaemic)', value: '0.89 (normal >0.80 — excludes flow-limiting epicardial stenosis)', abnormal: false },
      { label: 'LAD CFR', value: '1.5 (abnormal <2.0)', abnormal: true },
      { label: 'LAD IMR', value: '38 units (abnormal >=25 — high microvascular resistance)', abnormal: true },
      { label: 'Acetylcholine Provocation', value: 'No epicardial coronary spasm; no ischaemic ECG shifts', abnormal: false },
    ],
    options: [
      'Perform immediate LAD drug-eluting stent PCI because CFR <2.0 proves flow-limiting epicardial obstruction',
      'Diagnose CORONARY MICROVASCULAR DYSFUNCTION (CMD / microvascular angina — preserved FFR >0.80 excluding epicardial obstruction, with reduced CFR <2.0 and elevated IMR >=25), DEFER PCI, and initiate stratified medical therapy (beta-blocker as first-line anti-anginal, ACEi/ARB, high-intensity statin, ± ranolazine/nicorandil, plus aggressive risk-factor control — CorMicA strategy)',
      'Reassure the patient that her pain is non-cardiac and stop all cardiovascular medications because FFR is 0.89',
      'Treat exclusively with high-dose non-dihydropyridine calcium-channel blocker and long-acting nitrates for epicardial vasospastic angina',
      'Administer dual antiplatelet therapy (aspirin + ticagrelor) for 12 months plus colchicine for acute plaque rupture',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Up to 50–65% of patients with angina and non-obstructive coronary arteries (ANOCA/INOCA) have objective coronary vascular dysfunction! Invasive functional testing (Class I in 2024 ESC CCS Guidelines for persistently symptomatic ANOCA/INOCA patients) precisely classifies the endotype: (1) FFR >0.80 EXCLUDES a haemodynamically significant epicardial stenosis (PCI offers ZERO benefit and causes harm); (2) CFR <2.0 indicates impaired global vasodilator reserve across the epicardial + microvascular circulation; (3) IMR >=25 specifically localises the pathology to elevated MICROVASCULAR RESISTANCE (structural/functional coronary microvascular dysfunction, CMD)! (Conversely, epicardial vasospastic angina is diagnosed by >=90% epicardial constriction with ischaemic ECG changes and angina during acetylcholine provocation.) In the CorMicA randomised trial, endotype-stratified medical therapy for CMD — beta-blocker (first-line for exertional microvascular angina), ACEi/ARB + statin (endothelial/microvascular remodelling), plus ranolazine/ivabradine/trimetazidine/CCB if refractory, and strict BP/diabetes/lipid control — significantly improved angina and quality of life!',
    incorrectOptionExplanations: {
      '0': 'FFR is 0.89 (>0.80), proving there is NO flow-limiting epicardial stenosis; stenting a 35% lesion will NOT fix microvascular resistance (IMR 38) and exposes the patient to stent thrombosis/restenosis.',
      '2': 'Dismissing angina as "non-cardiac" purely because epicardial vessels are unobstructed is a classic clinical error; CFR 1.5 and IMR 38 prove objective myocardial ischaemia from CMD.',
      '3': 'Calcium-channel blockers + long-acting nitrates (avoiding non-selective beta-blockers) are the cornerstone of EPICARDIAL VASOSPASTIC ANGINA (positive acetylcholine test), whereas acetylcholine was negative here.',
      '4': 'There is no ACS or plaque rupture; chronic DAPT with ticagrelor increases bleeding without benefit in stable CMD.',
    },
    pathophysiology:
      'Structural remodelling (arteriolar rarefaction, capillary wall thickening, perivascular fibrosis) and endothelial dysfunction elevate minimal microcirculatory resistance (IMR >=25), blunting hyperaemic flow augmentation (CFR <2.0) even without epicardial stenosis (FFR >0.80).',
    clinicalReasoning:
      'INOCA invasive physiology matrix: FFR <=0.80 = epicardial CAD; FFR >0.80 + CFR <2.0 + IMR >=25 = Coronary Microvascular Dysfunction (CMD -> beta-blocker + ACEi + statin + ranolazine); >=90% spasm on ACh + ECG ischaemia = Vasospastic Angina (CCB + nitrates, avoid beta-blockers).',
    clinicalManagementImplications:
      'Endotype-guided therapy (CorMicA) validates the patient\'s diagnosis, avoids repeated futile angiograms, and tailors anti-anginal therapy to the exact underlying vascular mechanism.',
    examinationPearl:
      'INOCA endotype numbers (2024 ESC CCS Class I): FFR >0.80 + CFR <2.0 + IMR >=25 = Coronary Microvascular Dysfunction (CMD -> beta-blocker, ACEi, statin, ranolazine; NO PCI). Positive ACh (>=90% constriction + ECG change + pain) = Vasospastic angina (CCB + nitrates)!',
    commonExaminationTrap:
      'Stenting a non-obstructive lesion (FFR 0.89) because CFR is low, or telling the patient her heart is completely normal.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'eapci-2020-inoca-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angiography', 'haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0333',
    batchId: 'phase-7a-batch-07',
    title: 'SCORE2 and SCORE2-OP 10-year fatal and non-fatal cardiovascular risk estimation in European primary prevention',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Cardiovascular risk assessment — SCORE2 / SCORE2-OP and risk modifiers',
    learningObjective: 'Distinguish SCORE2 (ages 40–69) and SCORE2-OP (ages >=70, competing-risk adjusted) from legacy SCORE by their prediction of combined 10-year fatal AND non-fatal CVD events, non-HDL-C input, four European risk regions, and age-stratified treatment thresholds.',
    difficulty: 'Foundation',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '74-year-old apparently healthy man from a moderate-risk European country attending a primary prevention cardiology review.',
    medicalHistory: 'No established ASCVD, no diabetes mellitus, no CKD, no familial hypercholesterolaemia; non-smoker.',
    clinicalExamination: 'BP 138/80 mmHg, HR 68 bpm, BMI 26 kg/m^2, normal physical examination.',
    clinicalVignette:
      'A 74-year-old apparently healthy European man without prior ASCVD, diabetes, or CKD asks for a 10-year cardiovascular risk estimate to guide primary prevention lipid therapy. Under the 2021 ESC CVD Prevention Guidelines and 2025 ESC/EAS Dyslipidaemia Update, which risk model applies to him and what key methodological advancement distinguishes it from the legacy SCORE chart?',
    investigations: [
      { label: 'Lipid Panel', value: 'Total cholesterol 5.8 mmol/L, HDL-C 1.2 mmol/L, Non-HDL-C 4.6 mmol/L, LDL-C 3.9 mmol/L', abnormal: true },
      { label: 'Renal Function & HbA1c', value: 'eGFR 76 mL/min/1.73 m^2; HbA1c 37 mmol/mol (5.5%)', abnormal: false },
    ],
    options: [
      'Legacy SCORE chart, because it predicts 10-year fatal CVD mortality only in adults up to age 85 using total cholesterol',
      'CHA2DS2-VA score, which estimates 10-year myocardial infarction and stroke risk in primary prevention',
      'SCORE2-OP (Older Persons, age >=70 years), which estimates 10-year combined FATAL AND NON-FATAL CVD events (MI, stroke, CV death) using NON-HDL cholesterol, is calibrated to four European risk regions, and specifically adjusts for COMPETING NON-CARDIOVASCULAR MORTALITY RISK to prevent systematic overestimation in older adults',
      'SCORE2-Diabetes, which is mandatory for all adults over 70 years regardless of glycaemic status',
      'GRACE 2.0 risk score, which estimates 10-year primary prevention ASCVD risk',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'The 2021 ESC CVD Prevention Guidelines (and 2025 ESC/EAS Dyslipidaemia Update) replaced the old fatal-only SCORE chart with SCORE2 (ages 40–69 years) and SCORE2-OP (ages >=70 years). Four major advancements are high-yield exam targets: (1) Predicts 10-year FATAL + NON-FATAL CVD (first-onset MI, stroke, or CV death) rather than fatal CVD alone; (2) Uses NON-HDL CHOLESTEROL (Total-C minus HDL-C) rather than total cholesterol, capturing all atherogenic apoB-containing lipoproteins; (3) Calibrated across FOUR European regional risk tiers (low, moderate, high, very high); (4) SCORE2-OP explicitly incorporates COMPETING NON-CARDIOVASCULAR MORTALITY RISK, preventing massive overestimation of 10-year CV risk in older people, AND uses AGE-STRATIFIED "very high risk" thresholds (<50 yr: >=7.5%; 50–69 yr: >=10%; >=70 yr: >=15%) so young high-lifetime-risk adults are not undertreated and older adults are not overtreated! Note: Patients with established ASCVD, diabetes (use SCORE2-Diabetes), moderate/severe CKD, or familial hypercholesterolaemia are ALREADY classified directly without SCORE2/SCORE2-OP.',
    incorrectOptionExplanations: {
      '0': 'Legacy SCORE predicted fatal CVD only (underestimating total CV morbidity, especially in younger patients and women), stopped at age 65, and did not account for competing mortality.',
      '1': 'CHA2DS2-VA estimates annual thromboembolic stroke risk in ATRIAL FIBRILLATION, not primary prevention ASCVD risk.',
      '3': 'SCORE2-Diabetes applies specifically to patients with TYPE 2 DIABETES MELLITUS (ages 40–69 without ASCVD/severe target organ damage), not non-diabetic individuals.',
      '4': 'GRACE 2.0 predicts acute/6-month mortality in Acute Coronary Syndromes (NSTEMI/STEMI), not 10-year primary prevention risk.',
    },
    pathophysiology:
      'In adults >=70 years, non-cardiovascular causes of death compete with cardiovascular events; unadjusted Cox models systematically overestimate absolute 10-year CVD risk and inflate apparent benefit of lifelong preventive therapy.',
    clinicalReasoning:
      'ESC risk algorithm selection: Apparently healthy 40–69 yr -> SCORE2; Apparently healthy >=70 yr -> SCORE2-OP (competing-risk adjusted); Type 2 DM without ASCVD/severe TOD -> SCORE2-Diabetes; Established ASCVD/severe CKD/FH -> automatic high/very-high risk.',
    clinicalManagementImplications:
      'Use SCORE2-OP alongside frailty, comorbidity, and risk modifiers (coronary artery calcium score, Lp(a), carotid/femoral plaque) for shared decision-making on primary prevention statin initiation in older adults.',
    examinationPearl:
      'SCORE2 (40–69 yr) & SCORE2-OP (>=70 yr): 10-year FATAL + NON-FATAL CVD using NON-HDL-C across 4 European regions, with competing-risk adjustment in SCORE2-OP! Very-high-risk cut-offs: <50 yr >=7.5%, 50–69 yr >=10%, >=70 yr >=15%!',
    commonExaminationTrap:
      'Thinking SCORE2 still predicts fatal CVD only or uses LDL-C instead of non-HDL-C, or applying SCORE2-OP to a patient who already has established ASCVD.',
    guidelineIds: [
      { id: 'esc-2021-cvd-prevention', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['calculators', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0334',
    batchId: 'phase-7a-batch-07',
    title: 'Homozygous familial hypercholesterolaemia (HoFH) — supravalvular aortic stenosis and LDLR-independent therapies',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Genetic dyslipidaemias — homozygous familial hypercholesterolaemia',
    learningObjective: 'Recognise homozygous familial hypercholesterolaemia (untreated LDL-C >10–13 mmol/L, cutaneous planar/tuberous xanthomas in childhood, supravalvular aortic stenosis) and select LDLR-independent therapies (evinacumab ANGPTL3 monoclonal antibody, lomitapide, lipoprotein apheresis) when bi-allelic null LDLR mutations blunt statin/PCSK9i response.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '19-year-old man with genetically confirmed bi-allelic null/null LDLR homozygous familial hypercholesterolaemia (HoFH).',
    medicalHistory: 'Childhood interdigital planar and Achilles tendon xanthomas; mild calcific supravalvular aortic stenosis (mean gradient 22 mmHg); already on rosuvastatin 40 mg, ezetimibe 10 mg, and evolocumab 420 mg monthly.',
    clinicalExamination: 'BP 118/72 mmHg, HR 68 bpm, prominent bilateral arcus cornealis, thickened Achilles tendons, grade 2/6 harsh systolic ejection murmur at right upper sternal border.',
    clinicalVignette:
      'A 19-year-old man with genetically confirmed bi-allelic LDLR-negative (null/null) homozygous familial hypercholesterolaemia (HoFH) and mild supravalvular aortic stenosis remains with an LDL-C of 11.4 mmol/L (441 mg/dL) despite maximally tolerated rosuvastatin 40 mg daily, ezetimibe 10 mg daily, and evolocumab 420 mg monthly (which yielded <5% additional LDL-C lowering). Why did evolocumab fail to lower his LDL-C meaningfully, and which LDLR-INDEPENDENT pharmacological therapy provides ~45–50% additional LDL-C reduction?',
    investigations: [
      { label: 'On-Treatment LDL-C', value: '11.4 mmol/L (441 mg/dL) despite rosuvastatin 40 + ezetimibe 10 + evolocumab', abnormal: true },
      { label: 'Genetics', value: 'Bi-allelic LDLR null/null pathogenic variants (<2% residual LDLR activity)', abnormal: true },
      { label: 'Echocardiogram', value: 'Calcific supravalvular aortic root narrowing (mean gradient 22 mmHg); preserved LVEF', abnormal: true },
    ],
    options: [
      'Evolocumab failed because of anti-drug antibodies; switch to alirocumab or inclisiran to restore >50% LDL-C lowering',
      'Add bempedoic acid monotherapy, which works independently of LDL receptors to reduce LDL-C by >50% in null/null HoFH',
      'Discontinue statin and ezetimibe and treat solely with icosapent ethyl 4 g daily',
      'Evolocumab (and statins/inclisiran) all require residual functional LDL receptors (LDLR) to clear circulating LDL; in bi-allelic LDLR-NULL HoFH, add an LDLR-INDEPENDENT therapy — specifically EVINACUMAB (anti-ANGPTL3 monoclonal antibody, ~47–49% LDL-C reduction in ELIPSE HoFH) and/or LOMITAPIDE (MTP inhibitor) alongside regular LIPOPROTEIN APHERESIS',
      'Initiate fenofibrate 160 mg daily to upregulate hepatic LDL receptor synthesis',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Homozygous familial hypercholesterolaemia (HoFH) causes extreme lifelong LDL-C elevation (untreated >10–13 mmol/L [>400–500 mg/dL]), childhood cutaneous/tendinous xanthomas, premature teenage/young-adult ASCVD, and classic calcific SUPRAVALVULAR AORTIC STENOSIS and ostial coronary disease! Statins, ezetimibe, bempedoic acid, and PCSK9 inhibitors (evolocumab, alirocumab, inclisiran) ALL ultimately clear plasma LDL by upregulating or preserving hepatic LDL receptors (LDLR). Therefore, in patients with bi-allelic LDLR-NULL (<2% activity) mutations, PCSK9 inhibitors produce virtually ZERO LDL-C lowering! Management requires LDLR-INDEPENDENT mechanisms: (1) EVINACUMAB (monoclonal antibody against ANGPTL3 — derepresses lipoprotein lipase and endothelial lipase, accelerating VLDL remnant clearance independently of LDLR, achieving ~47–49% LDL-C reduction even in LDLR-null HoFH in the ELIPSE HoFH RCT!); (2) LOMITAPIDE (microsomal triglyceride transfer protein [MTP] inhibitor blocking hepatic VLDL assembly — requires low-fat diet and hepatic steatosis/transaminase monitoring); and (3) Regular LIPOPROTEIN APHERESIS (weekly/biweekly).',
    incorrectOptionExplanations: {
      '0': 'Alirocumab and inclisiran target the exact same PCSK9-LDLR pathway as evolocumab and are equally ineffective in bi-allelic LDLR-null HoFH.',
      '1': 'Bempedoic acid inhibits hepatic ATP-citrate lyase upstream of HMG-CoA reductase and STILL relies on LDLR upregulation for LDL clearance; it cannot achieve ~50% lowering in LDLR-null HoFH.',
      '2': 'Icosapent ethyl lowers triglycerides and CV risk in hypertriglyceridaemia but does NOT lower LDL-C.',
      '4': 'Fibrates activate PPAR-alpha to lower triglycerides and raise HDL-C; they do not restore missing LDL receptors.',
    },
    pathophysiology:
      'In LDLR-null HoFH, complete absence of hepatic LDL receptors disables canonical receptor-mediated LDL endocytosis; inhibiting ANGPTL3 (evinacumab) unleashes endothelial lipase-mediated VLDL remodelling and LDLR-independent remnant clearance prior to LDL formation.',
    clinicalReasoning:
      'Match lipid-lowering mechanism to receptor status: Residual LDLR activity -> statin + ezetimibe + PCSK9i work; LDLR-NULL HoFH -> PCSK9i fails -> MUST use LDLR-independent agents: Evinacumab (anti-ANGPTL3) + Lomitapide (MTP inhibitor) + Lipoprotein Apheresis.',
    clinicalManagementImplications:
      'Screen HoFH patients regularly with TTE and CT coronary/aortic root angiography for progressive supravalvular aortic stenosis and ostial coronary stenosis, and initiate LDLR-independent therapy early.',
    examinationPearl:
      'HoFH board triad: Untreated LDL-C >10–13 mmol/L + childhood xanthomas + SUPRAVALVULAR AORTIC STENOSIS! When LDLR is NULL/NULL, PCSK9 inhibitors fail -> use LDLR-INDEPENDENT therapies: EVINACUMAB (anti-ANGPTL3), LOMITAPIDE (MTP inhibitor), and LIPOPROTEIN APHERESIS!',
    commonExaminationTrap:
      'Switching from evolocumab to inclisiran or alirocumab in LDLR-null HoFH, forgetting that all PCSK9-directed drugs require functional LDL receptors.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-2022-nonstatin-ecdp', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0335',
    batchId: 'phase-7a-batch-07',
    title: 'Initial dual single-pill combination antihypertensive therapy in newly confirmed hypertension (2024 ESC Guidelines)',
    category: 'Hypertension',
    subcategory: 'Pharmacological initiation — single-pill combination first-line therapy',
    learningObjective: 'Initiate low-dose dual single-pill combination (SPC) therapy (RAS blocker + dihydropyridine CCB or thiazide/thiazide-like diuretic) as Class I first-line treatment in most adults with confirmed hypertension (>=140/90 mmHg) under the 2024 ESC Hypertension Guidelines.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '56-year-old non-frail man with newly confirmed Grade 1–2 essential hypertension (mean home BP 152/94 mmHg).',
    medicalHistory: 'No diabetes, no prior MI/HF, no frailty, normal renal function and electrolytes.',
    clinicalExamination: 'Office BP 156/96 mmHg (confirmed on 7-day HBPM mean 152/94 mmHg), HR 72 bpm, BMI 28 kg/m^2, normal fundi and cardiac exam.',
    clinicalVignette:
      'A 56-year-old active, non-frail man has confirmed hypertension (mean 7-day home BP 152/94 mmHg, office BP 156/96 mmHg) with normal renal function, normal potassium (4.3 mmol/L), and no established cardiovascular disease. Alongside lifestyle modifications (sodium restriction, aerobic/resistance exercise, weight control), what is the Class I first-line pharmacological strategy under the 2024 ESC Hypertension Guidelines?',
    investigations: [
      { label: '7-Day Home BP Monitoring', value: 'Mean 152/94 mmHg (confirmed hypertension >=140/90 mmHg)', abnormal: true },
      { label: 'Labs & ECG', value: 'eGFR 84 mL/min/1.73 m^2, K+ 4.3 mmol/L, normal ECG', abnormal: false },
    ],
    options: [
      'Start atenolol monotherapy at maximum dose and review in 6 months before adding a second agent',
      'Start a combination of ramipril plus losartan in a single pill for dual renin-angiotensin blockade',
      'Defer all antihypertensive pharmacotherapy for 12 months of lifestyle measures alone because BP is <160/100 mmHg',
      'Start doxazosin (alpha-1 blocker) monotherapy as first-line treatment',
      'Initiate a low-dose DUAL SINGLE-PILL COMBINATION (SPC) comprising an ACE inhibitor (or ARB) PLUS either a dihydropyridine calcium-channel blocker (e.g. amlodipine) or a thiazide/thiazide-like diuretic (e.g. indapamide/chlorthalidone), aiming for a target systolic BP of 120–129 mmHg if well tolerated (2024 ESC Class I, Level B)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'A cornerstone paradigm shift in the 2024 ESC Hypertension Guidelines is that MONOTHERAPY is NO LONGER the default starting strategy for most adults with confirmed hypertension (>=140/90 mmHg)! Instead, initial LOW-DOSE DUAL COMBINATION therapy — preferably as a SINGLE-PILL COMBINATION (SPC) — is CLASS I (Level B) recommended for most patients with confirmed hypertension (combining an ACEi or ARB + a dihydropyridine CCB OR thiazide/thiazide-like diuretic). Why? Dual complementary mechanisms achieve faster BP control, fewer dose-dependent adverse effects (e.g. less CCB ankle oedema when paired with RAS blockade), lower therapeutic inertia, and markedly higher long-term adherence than step-up monotherapy! Exceptions where monotherapy is preferred include: elevated BP (120–139/70–89) with high CV risk, moderate-to-severe frailty, symptomatic orthostatic hypotension, or age >=85 years. Target treated SBP in 2024 ESC is 120–129 mmHg in most adults if tolerated (with ALARA — "as low as reasonably achievable" — if poorly tolerated).',
    incorrectOptionExplanations: {
      '0': 'Beta-blockers are NOT routine first-line antihypertensives in uncomplicated hypertension unless a specific compelling indication exists (angina, post-MI, HFrEF, AF rate control, pregnancy).',
      '1': 'Dual RAS blockade (ACEi + ARB, e.g. ramipril + losartan) is CLASS III (HARM — ONTARGET trial): increases hyperkalaemia, hypotension, and AKI without extra CV benefit!',
      '2': 'Under 2024 ESC Guidelines, confirmed hypertension >=140/90 mmHg merits IMMEDIATE pharmacological initiation alongside lifestyle changes (3 months lifestyle trial alone applies to elevated BP 130–139/80–89 with high CV risk, NOT >=140/90).',
      '3': 'Alpha-blockers (doxazosin) are fourth-line / resistant hypertension agents (associated with higher HF incidence than chlorthalidone in ALLHAT), never routine first-line.',
    },
    pathophysiology:
      'Hypertension reflects interacting pressor pathways (RAAS activation, arterial tone, sodium-volume retention); pairing low doses of two complementary classes produces synergistic BP lowering while blunting compensatory counter-regulation and side effects.',
    clinicalReasoning:
      '2024 ESC HTN core algorithm: Confirmed HTN (>=140/90) -> immediate low-dose DUAL SPC (ACEi/ARB + CCB or thiazide-like) -> if uncontrolled, TRIPLE SPC (ACEi/ARB + CCB + thiazide-like) -> if resistant, add spironolactone. Target SBP 120–129 mmHg if tolerated.',
    clinicalManagementImplications:
      'Reassess BP, renal function, and electrolytes within 1–3 months, escalating cleanly to a low-dose triple SPC if BP remains >=130/80 mmHg.',
    examinationPearl:
      '2024 ESC HTN first-line rule: Start LOW-DOSE DUAL SINGLE-PILL COMBINATION (ACEi/ARB + CCB or thiazide-like) immediately for confirmed HTN (>=140/90), targeting SBP 120–129 mmHg! Monotherapy is reserved for frailty, age >=85, orthostatic hypotension, or elevated BP (130–139). NEVER combine ACEi + ARB (Class III)!',
    commonExaminationTrap:
      'Starting single-agent monotherapy or delaying drugs for 6–12 months in a non-frail adult with confirmed BP 152/94 mmHg.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-sprint'],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0336',
    batchId: 'phase-7a-batch-07',
    title: 'Management of neurogenic orthostatic hypotension with supine hypertension in older frail adults (2024 ESC ALARA principle)',
    category: 'Hypertension',
    subcategory: 'Special populations — frailty, orthostatic hypotension, and supine hypertension',
    learningObjective: 'Manage coexisting symptomatic neurogenic orthostatic hypotension and supine hypertension by prioritising fall prevention, relaxing sitting BP targets (2024 ESC ALARA principle), discontinuing offending vasodilators/alpha-blockers/diuretics, applying non-pharmacological measures (head-of-bed elevation, compression, bolus water), and using daytime midodrine/droxidopa cautiously.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '83-year-old moderately frail man with Parkinson disease, recurrent presyncopal falls on standing, and coexisting supine hypertension.',
    medicalHistory: 'Parkinson disease with autonomic failure, benign prostatic hyperplasia (on tamsulosin), hypertension (on bendroflumethiazide, amlodipine 10 mg, and ramipril 10 mg); two recent falls when rising from bed.',
    clinicalExamination: 'Supine BP 172/92 mmHg (HR 68 bpm); after 3 minutes standing, BP drops to 96/58 mmHg (HR 72 bpm — blunted chronotropic response) with light-headedness.',
    clinicalVignette:
      'An 83-year-old moderately frail man with Parkinson disease and recurrent falls has a supine BP of 172/92 mmHg that plunges to 96/58 mmHg (HR 68 -> 72 bpm) within 3 minutes of standing, accompanied by dizziness. His medications include tamsulosin, bendroflumethiazide, amlodipine 10 mg, and ramipril 10 mg. Under the 2024 ESC Hypertension Guidelines, what is the most appropriate management strategy?',
    investigations: [
      { label: 'Orthostatic BP Test', value: 'Supine 172/92 (HR 68) -> Standing 3 min 96/58 mmHg (HR 72; delta SBP -76 mmHg with blunted HR rise)', abnormal: true },
      { label: 'Clinical Frailty Scale', value: 'CFS 6 (moderately frail; high fall and hip fracture risk)', abnormal: true },
    ],
    options: [
      'Deprescribe/withdraw exacerbating agents (alpha-blocker tamsulosin, thiazide diuretic, excess morning vasodilators), adopt an individualised relaxed sitting BP target per the 2024 ESC ALARA ("as low as reasonably achievable") principle, institute non-pharmacological measures (15–30° head-of-bed elevation at night to blunt supine HTN and nocturnal natriuresis, waist-high compression stockings, rapid 500 mL bolus water ingestion), and consider short-acting daytime midodrine (avoiding doses within 4 hours of bedtime) ± short-acting bedtime antihypertensive only if extreme supine HTN persists',
      'Escalate amlodipine and add spironolactone to force supine SBP strictly into the 120–129 mmHg target range',
      'Prescribe high-dose fludrocortisone 0.4 mg twice daily plus unrestricted supine rest without altering his antihypertensive regimen',
      'Implant a dual-chamber permanent pacemaker to treat his orthostatic hypotension',
      'Start intravenous nitroprusside infusion whenever supine SBP exceeds 160 mmHg',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Coexisting NEUROGENIC ORTHOSTATIC HYPOTENSION (classic delta SBP >=20 mmHg or DBP >=10 mmHg within 3 min of standing WITH blunted compensatory heart rate rise <15 bpm in Parkinson/autonomic failure) and SUPINE HYPERTENSION is one of the trickiest clinical challenges in geriatric cardiology! Short-term mortality and morbidity from syncopal hip fractures/head trauma FAR outweigh long-term cardiovascular risk of moderate supine hypertension. Under the 2024 ESC Hypertension Guidelines: (1) Always screen for orthostatic hypotension BEFORE intensifying BP therapy in older/frail adults; (2) Apply the ALARA principle ("As Low As Reasonably Achievable" — abandoning strict 120–129 mmHg targets in favour of an individualised symptom-free sitting/standing target, often <140–150 mmHg); (3) FIRST-LINE action is DEPRESCRIBING culprits (alpha-blockers like tamsulosin/doxazosin, diuretics, tricyclics, excessive vasodilators); (4) NON-PHARMACOLOGICAL measures: elevate head of bed 15–30° overnight (reduces supine renal perfusion pressure -> prevents pressure natriuresis and morning volume depletion!), abdominal binder/waist-high compression, physical counter-manoeuvres, rapid 500 mL cool water bolus; (5) If still symptomatic, add daytime short-acting MIDODRINE or DROXIDOPA (last dose >=4 h before sleep!) and reserve short-acting bedtime agents (e.g. transdermal GTN patch removed in morning, or losartan/captopril) ONLY for severe refractory supine HTN (>180/110 mmHg).',
    incorrectOptionExplanations: {
      '1': 'Forcing SBP to 120–129 mmHg in a moderately frail 83-year-old with a 76 mmHg orthostatic drop will cause devastating syncope and hip/intracranial fracture.',
      '2': 'High-dose fludrocortisone causes severe fluid overload, hypokalaemia, heart failure, and dramatic worsening of supine hypertension — and leaving tamsulosin/diuretics untouched ignores reversible culprits.',
      '3': 'Orthostatic hypotension is driven by failure of sympathetic splanchnic vasoconstriction (baroreflex efferent failure), NOT primary bradyarrhythmia; pacing does not correct venous pooling.',
      '4': 'IV nitroprusside is for hypertensive emergencies with acute end-organ damage, not chronic asymptomatic supine hypertension.',
    },
    pathophysiology:
      'Autonomic baroreflex failure impairs standing sympathetic vasoconstriction (orthostatic drop without tachycardia) while loss of baroreflex buffering plus residual vascular tone causes exaggerated supine hypertension and nocturnal pressure natriuresis.',
    clinicalReasoning:
      'Neurogenic OH + Supine HTN stepwise priority: (1) Deprescribe culprits (alpha-blockers, diuretics); (2) Relax BP goal (ALARA); (3) Elevate head of bed 15–30° + compression + bolus water; (4) Daytime midodrine/droxidopa (none within 4 h of bedtime).',
    clinicalManagementImplications:
      'Always document standing 1- and 3-minute BP in frail older adults and patients with Parkinson disease or diabetes before modifying antihypertensives.',
    examinationPearl:
      'Neurogenic OH (delta SBP >=20 mmHg with BLUNTED HR rise <15 bpm) + Supine HTN: (1) Stop alpha-blockers/diuretics; (2) Apply 2024 ESC ALARA relaxed target; (3) Elevate HEAD OF BED 15–30° at night (stops nocturnal pressure natriuresis!); (4) Daytime midodrine (no dose within 4 h of sleep)!',
    commonExaminationTrap:
      'Chasing strict 120–129 mmHg SBP targets in frail fall-prone patients or prescribing high-dose fludrocortisone before deprescribing tamsulosin and thiazides.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2018-syncope', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0337',
    batchId: 'phase-7a-batch-07',
    title: 'Annual PAH screening in systemic sclerosis (scleroderma) using DETECT, TTE, DLCO, and NT-proBNP',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1 PAH — connective tissue disease screening (systemic sclerosis)',
    learningObjective: 'Implement mandatory annual PAH screening in asymptomatic patients with systemic sclerosis using the evidence-based DETECT algorithm (FVC%/DLCO% ratio >1.6, NT-proBNP, urate, ECG right axis, telangiectasia, anti-centromere antibody) and echocardiography so PAH is diagnosed early in WHO FC I–II.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '55-year-old woman with limited cutaneous systemic sclerosis (CREST syndrome, anti-centromere positive) of 6 years duration attending her annual rheumatology-cardiology screening review.',
    medicalHistory: 'Raynaud phenomenon, sclerodactyly, facial telangiectasias, mild gastro-oesophageal reflux; reports only very subtle exertional dyspnoea on steep stairs (WHO FC I–II).',
    clinicalExamination: 'BP 116/72 mmHg, HR 76 bpm, SpO2 98% on room air, clear lungs (no Velcro crackles), normal JVP, subtly accentuated P2.',
    clinicalVignette:
      'A 55-year-old woman with limited cutaneous systemic sclerosis (anti-centromere antibody positive, disease duration 6 years) undergoes routine pulmonary function testing: FVC is 94% predicted, whereas diffusing capacity for carbon monoxide (DLCO) has fallen from 72% to 48% predicted (FVC%/DLCO% ratio = 1.96). NT-proBNP has risen to 460 pg/mL. High-resolution chest CT shows NO interstitial lung disease. Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines, what is the Class I recommendation?',
    investigations: [
      { label: 'Pulmonary Function Tests', value: 'FVC 94% predicted; DLCO 48% predicted (isolated severe DLCO drop; FVC%/DLCO% ratio = 1.96 >1.6)', abnormal: true },
      { label: 'Biomarkers', value: 'NT-proBNP 460 pg/mL (rising); anti-centromere antibody positive', abnormal: true },
      { label: 'HRCT Chest', value: 'Normal lung parenchyma; no pulmonary fibrosis or ILD', abnormal: false },
    ],
    options: [
      'Reassure and repeat pulmonary function tests in 3 years because she has no interstitial lung disease and near-normal functional capacity',
      'Perform immediate TRANSTHORACIC ECHOCARDIOGRAPHY (and apply the validated DETECT algorithm -> proceed to RIGHT HEART CATHETERISATION if DETECT Step 2 / echo threshold is met) because annual PAH screening is CLASS I in systemic sclerosis, and an isolated drop in DLCO (<60%, FVC%/DLCO% >1.6) with rising NT-proBNP is a classic early warning signature of Group 1 SSc-PAH',
      'Initiate empirical upfront bosentan plus sildenafil immediately without performing right heart catheterisation',
      'Start high-dose oral prednisolone and cyclophosphamide for presumed pulmonary vasculitis',
      'Order a coronary CT angiogram as the sole explanation for her falling DLCO',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Systemic sclerosis (SSc — especially limited cutaneous/anti-centromere-positive disease with >3 years duration) carries an 8–12% lifetime prevalence of Group 1 Pulmonary Arterial Hypertension (SSc-PAH), which is a leading cause of death in scleroderma! Critically, screening asymptomatic SSc patients catches PAH in WHO Functional Class I–II, where early dual combination therapy yields dramatically better survival than symptomatic diagnosis in WHO FC III–IV. Under the 2022 ESC/ERS PH Guidelines: (1) ANNUAL evaluation of PAH risk is CLASS I (Level B) in ALL patients with systemic sclerosis; (2) A disproportionate isolated reduction in DLCO (<60% predicted, with FVC%/DLCO% ratio >1.6 in the absence of ILD on HRCT) plus rising NT-proBNP is the hallmark physiological footprint of early pulmonary microvascular obliteration; (3) The validated DETECT two-step algorithm (Step 1: FVC%/DLCO%, telangiectasia, anti-centromere Ab, NT-proBNP, serum urate, ECG right-axis deviation -> Step 2: TTE RA area & TRV) achieves ~96% sensitivity for selecting patients for confirmatory RIGHT HEART CATHETERISATION (mPAP >20 mmHg, PAWP <=15 mmHg, PVR >2 WU). Never initiate PAH vasodilators without RHC confirmation!',
    incorrectOptionExplanations: {
      '0': 'Waiting until severe dyspnoea/RV failure develops misses the curative-window early-intervention benefit and violates the Class I annual SSc screening mandate.',
      '2': 'PAH-specific vasodilators must NEVER be started empirically without confirmatory right heart catheterisation (risk of catastrophic pulmonary oedema if occult Group 2 PH or PVOD is present).',
      '3': 'Unlike SLE or mixed connective tissue disease (MCTD)-associated PAH, systemic sclerosis-associated PAH does NOT respond to corticosteroids or immunosuppression (and high-dose steroids risk scleroderma renal crisis!).',
      '4': 'Coronary artery disease does not cause an isolated fall in pulmonary diffusing capacity (DLCO 48% with FVC 94%).',
    },
    pathophysiology:
      'Microvascular intimal proliferation and capillary bed obliteration in systemic sclerosis severely impair alveolar-capillary gas diffusion (falling DLCO) while preserving lung volumes (normal FVC -> FVC%/DLCO% >1.6) long before overt RV failure.',
    clinicalReasoning:
      'Isolated DLCO drop (FVC%/DLCO% >1.6) + clear HRCT + rising NT-proBNP in systemic sclerosis = classic early Group 1 SSc-PAH -> apply DETECT / TTE -> confirm with Right Heart Catheterisation.',
    clinicalManagementImplications:
      'Perform annual PAH screening in all SSc patients; confirm haemodynamic pre-capillary PAH (mPAP >20, PAWP <=15, PVR >2 WU) by RHC before starting initial dual ERA + PDE5i therapy.',
    examinationPearl:
      'Systemic sclerosis annual PAH screening is CLASS I (2022 ESC/ERS)! Hallmark early PFT signature = ISOLATED DLCO DROP (FVC%/DLCO% >1.6 with clear HRCT) + rising NT-proBNP -> DETECT algorithm -> TTE -> confirmatory RHC! (And NEVER give high-dose steroids in SSc — risk of scleroderma renal crisis!)',
    commonExaminationTrap:
      'Starting PAH drugs without RHC confirmation, or prescribing high-dose corticosteroids for SSc-PAH (ineffective and triggers scleroderma renal crisis!).',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0338',
    batchId: 'phase-7a-batch-07',
    title: 'Inoperable chronic thromboembolic pulmonary hypertension (CTEPH) — balloon pulmonary angioplasty, riociguat (CHEST-1), and VKA in antiphospholipid syndrome',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 4 CTEPH — multimodal therapy and antiphospholipid anticoagulation',
    learningObjective: 'Manage technically inoperable or residual distal CTEPH with targeted medical therapy (riociguat, CHEST-1) plus staged balloon pulmonary angioplasty (BPA) at an expert centre, and mandate lifelong vitamin K antagonist (warfarin) rather than a DOAC in patients with antiphospholipid syndrome (TRAPS).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '52-year-old man with confirmed Group 4 chronic thromboembolic pulmonary hypertension (CTEPH) and triple-positive antiphospholipid syndrome (APS).',
    medicalHistory: 'Recurrent pulmonary emboli 2 years ago; currently taking rivaroxaban 20 mg daily. Evaluated by a multidisciplinary CTEPH surgical team and deemed technically INOPERABLE due to predominantly distal subsegmental web lesions.',
    clinicalExamination: 'BP 118/74 mmHg, HR 84 bpm, SpO2 93% on air, WHO Functional Class III, mild ankle oedema, loud P2.',
    clinicalVignette:
      'A 52-year-old man with triple-positive antiphospholipid syndrome (APS) has confirmed Group 4 CTEPH (mPAP 46 mmHg, PAWP 10 mmHg, PVR 8.4 WU, mismatched segmental/subsegmental V/Q defects) despite 6 months on rivaroxaban 20 mg daily. An expert multidisciplinary CTEPH team concludes his organised fibrotic webs are predominantly distal subsegmental and technically INOPERABLE for pulmonary endarterectomy (PEA). Under the 2022 ESC/ERS PH Guidelines, what is the optimal multimodal management plan?',
    investigations: [
      { label: 'Right Heart Catheterisation', value: 'mPAP 46 mmHg, PAWP 10 mmHg, PVR 8.4 WU, CI 2.1 L/min/m^2', abnormal: true },
      { label: 'Pulmonary Angiography', value: 'Predominantly distal subsegmental rings/webs deemed technically inoperable for PEA', abnormal: true },
      { label: 'Thrombophilia Profile', value: 'Triple-positive antiphospholipid syndrome (lupus anticoagulant, anticardiolipin, anti-beta2-GPI positive)', abnormal: true },
    ],
    options: [
      'Continue rivaroxaban 20 mg daily and administer systemic intravenous alteplase thrombolysis to dissolve the organised webs',
      'Refer for immediate bilateral lung transplantation as first-line treatment without medical or interventional CTEPH therapy',
      'Switch anticoagulation from rivaroxaban to lifelong VITAMIN K ANTAGONIST (warfarin, target INR 2.0–3.0 — Class I in APS because DOACs increase recurrent thrombosis per TRAPS), initiate RIOCIGUAT (soluble guanylate cyclase stimulator, Class I per CHEST-1), and perform staged BALLOON PULMONARY ANGIOPLASTY (BPA, Class I) at an expert CTEPH centre',
      'Initiate upfront sildenafil plus epoprostenol while continuing rivaroxaban and avoiding balloon pulmonary angioplasty',
      'Discontinue anticoagulation after 12 months once pulmonary vascular resistance falls below 5 WU',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Chronic thromboembolic pulmonary hypertension (CTEPH, Group 4) is managed by a dedicated expert multidisciplinary team using three synergistic pillars: (1) LIFELONG THERAPEUTIC ANTICOAGULATION (Class I) — critically, in patients with ANTIPHOSPHOLIPID SYNDROME (especially triple-positive APS), DOACs (rivaroxaban/apixaban) are CONTRAINDICATED (Class III) because the TRAPS trial proved markedly higher arterial/venous thromboembolism vs warfarin -> MUST switch immediately to a VITAMIN K ANTAGONIST (warfarin, INR 2.0–3.0)! (2) PULMONARY ENDARTERECTOMY (PEA) is the Class I potentially curative treatment of choice for OPERABLE proximal disease; (3) When disease is technically INOPERABLE (distal subsegmental webs) or persistent/recurrent post-PEA, the 2022 ESC/ERS Guidelines give CLASS I recommendations to BOTH RIOCIGUAT (soluble guanylate cyclase stimulator, proven in CHEST-1 to improve 6MWD and lower PVR by ~31%, and pre-BPA riociguat reduces BPA complications in the RACE trial!) AND staged BALLOON PULMONARY ANGIOPLASTY (BPA) at an experienced centre (repeated sessions dilating distal webs to markedly lower mPAP/PVR and improve functional class)!',
    incorrectOptionExplanations: {
      '0': 'Chronic CTEPH lesions are organised fibrotic collagen webs (NOT fresh fibrin clots), so systemic thrombolysis is completely ineffective and hazardous; moreover, rivaroxaban is contraindicated in triple-positive APS!',
      '1': 'Riociguat + staged BPA achieve dramatic haemodynamic and survival improvements in inoperable distal CTEPH without the morbidity of lung transplantation.',
      '3': 'Riociguat (not sildenafil) is the Class I first-line oral drug for inoperable CTEPH (CHEST-1), BPA is Class I, and rivaroxaban must be replaced by warfarin in APS.',
      '4': 'Anticoagulation in CTEPH is strictly LIFELONG (Class I) regardless of haemodynamic improvement after PEA or BPA.',
    },
    pathophysiology:
      'Unresolved fibrotic thromboembolic webs obstruct distal pulmonary arteries and induce secondary small-vessel arteriopathy; riociguat stimulates sGC to restore cGMP-mediated vasodilatation while BPA mechanically opens fibrotic intraluminal webs.',
    clinicalReasoning:
      'CTEPH algorithm: Lifelong anticoagulation (WARFARIN if APS!) -> Expert MDT operability review -> Operable = PEA (Class I); Inoperable / residual = Riociguat (CHEST-1, Class I) + staged Balloon Pulmonary Angioplasty (BPA, Class I)!',
    clinicalManagementImplications:
      'Always screen every CTEPH patient for antiphospholipid syndrome (and switch off DOACs to VKA if positive), and pre-treat severe haemodynamic inoperable CTEPH with riociguat prior to staged BPA (RACE trial).',
    examinationPearl:
      'CTEPH exam triple pearl (2022 ESC/ERS): (1) Operable = Surgical PEA (Class I); (2) Inoperable/residual = RIOCIGUAT (CHEST-1, Class I) + staged BALLOON PULMONARY ANGIOPLASTY (BPA, Class I); (3) Antiphospholipid syndrome = LIFELONG WARFARIN (NO DOACs — TRAPS trial)!',
    commonExaminationTrap:
      'Leaving a triple-positive APS patient on a DOAC (rivaroxaban) or giving thrombolysis for chronic organised CTEPH webs.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-chest-1'],
    relatedModuleLinks: ['haemodynamics', 'guidelines', 'trials'],
  }),
];
