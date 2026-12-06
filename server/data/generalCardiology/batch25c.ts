import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';
import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';

export const GENERAL_CARDIOLOGY_BATCH_25C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1226',
    batchId: 'phase-7a-batch-25',
    title: 'Pulsed-Wave Versus Continuous-Wave Doppler Physics and Nyquist Aliasing',
    category: 'Echocardiography principles',
    subcategory: 'Doppler ultrasound physics and instrumentation',
    learningObjective: 'Apply pulsed-wave and continuous-wave Doppler physics to avoid aliasing errors and select the correct modality for measuring high-velocity transvalvular jets.',
    difficulty: 'Foundation',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '75-year-old man',
    medicalHistory: 'Evaluated for suspected severe calcific aortic stenosis with a loud crescendo-decrescendo systolic murmur radiating to the carotids.',
    clinicalExamination: 'BP 128/74 mmHg, HR 68 bpm. Slow-rising pulse, grade 4/6 harsh aortic systolic murmur.',
    clinicalVignette: 'During transthoracic echocardiography of a 75-year-old man with calcific aortic stenosis, a trainee places a pulsed-wave (PW) Doppler sample volume just distal to the aortic valve leaflets in the apical 5-chamber view to measure peak aortic jet velocity. The spectral waveform wraps around the top and bottom edges of the display (severe aliasing) above 1.8 m/s, preventing peak velocity measurement. Why does this occur and which Doppler adjustment is required to accurately measure the true peak aortic stenosis velocity?',
    investigations: [
      { label: 'PW Doppler (LVOT)', value: 'Clean non-aliased laminar systolic velocity 1.0 m/s, LVOT VTI 21 cm', abnormal: false },
      { label: 'PW Doppler (Across AV)', value: 'Severe spectral wrap-around aliasing exceeding Nyquist limit (1.8 m/s)', abnormal: true }
    ],
    options: [
      'PW Doppler uses a single alternating transmit-receive crystal constrained by the Nyquist limit (PRF/2) so velocities above ~1.5-2.0 m/s alias; switch to continuous-wave (CW) Doppler (dedicated simultaneous transmit and receive crystals) aligned parallel (<20 degrees) with the jet across multiple windows (apical, right parasternal, suprasternal) to measure unlimited peak velocities without aliasing',
      'Increase the ultrasound transducer frequency from 2.5 MHz to 10 MHz to double the Nyquist limit',
      'Increase the scanning depth to 24 cm so pulse repetition frequency rises and eliminates aliasing',
      'Angle the Doppler beam at 60 degrees to the aortic jet so the cosine factor increases the measured peak velocity',
      'Report the Nyquist limit (1.8 m/s) as the true peak aortic valve velocity and exclude aortic stenosis'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Pulsed-wave (PW) Doppler emits intermittent pulses and listens for returning echoes from a specific depth, granting precise RANGE RESOLUTION (ideal for measuring focal LVOT velocity at 1.0 m/s) at the cost of a maximum measurable velocity defined by the Nyquist limit (half the pulse repetition frequency, PRF/2). High-velocity stenotic or regurgitant jets (>2 m/s) exceed the Nyquist limit and alias. Continuous-wave (CW) Doppler uses separate continuously transmitting and receiving crystals—sacrificing depth localisation (range ambiguity) in exchange for measuring UNLIMITED peak velocities without aliasing! Always interrogate severe AS from multiple windows (especially right parasternal with a non-imaging Pedoff probe) aligned <20 degrees to flow.',
    incorrectOptionExplanations: {
      '1': 'Lowering (NOT raising!) transducer frequency increases the maximum unambiguous velocity before aliasing because Doppler frequency shift is directly proportional to transmitted frequency.',
      '2': 'Increasing scanning depth REDUCES pulse repetition frequency (ultrasound must wait longer for deep echoes to return), which LOWERS the Nyquist limit and WORSENS aliasing!',
      '3': 'The Doppler equation multiplies true velocity by cos(theta); angling at 60 degrees (cos 60 = 0.5) UNDERESTIMATES true velocity by 50% (producing a 75% underestimation of pressure gradient since Delta-P = 4V^2)!',
      '4': 'Reporting an aliased PW Nyquist velocity as true aortic jet velocity catastrophically misses severe aortic stenosis.'
    },
    pathophysiology: 'Because the modified Bernoulli pressure gradient scales with the square of velocity (4V^2), even a modest angular misalignment (>20 degrees) or aliasing truncation causes severe underestimation of transvalvular gradient.',
    clinicalReasoning: 'Memorise the four ways to reduce PW aliasing when needed: (1) Shift baseline; (2) Decrease imaging depth (raises PRF); (3) Use a LOWER frequency transducer; (4) Switch to High-PRF PW or Continuous-Wave (CW) Doppler! Remember: PW = exact depth (LVOT VTI, mitral inflow E/A, tissue Doppler e\'), CW = peak velocity (AS jet, MR/TR peak velocity, dynamic LVOT obstruction).',
    clinicalManagementImplications: 'Always interrogate the aortic stenosis CW jet from apical 5-chamber, apical 3-chamber, right parasternal (often yielding the highest velocity!), and suprasternal windows using the highest clean envelope for continuity equation AVA calculation.',
    examinationPearl: 'PW Doppler = exact depth but aliases at Nyquist limit (PRF/2); CW Doppler = NO aliasing (measures unlimited peak velocity) but has range ambiguity! Reducing depth or lowering probe frequency raises Nyquist limit; never angle >20 degrees (cos theta always underestimates Vmax)!',
    commonExaminationTrap: 'Increasing imaging depth or increasing probe frequency to fix PW aliasing (both make aliasing WORSE!) or omitting the right parasternal Pedoff CW window in aortic stenosis.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'eae-ase-2009-valve-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1227',
    batchId: 'phase-7a-batch-25',
    title: 'Mitral Valve Area Pressure Half-Time Formula and Physiological Pitfalls',
    category: 'Echocardiography principles',
    subcategory: 'Mitral stenosis Doppler quantification and pitfalls',
    learningObjective: 'Calculate mitral valve area from diastolic pressure half-time and identify physiological conditions—particularly severe aortic regurgitation—that invalidate pressure half-time estimates.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '54-year-old woman',
    medicalHistory: 'Rheumatic mixed heart valve disease with symptomatic exertional dyspnoea (NYHA Class III). Known both rheumatic mitral stenosis and concomitant severe aortic regurgitation.',
    clinicalExamination: 'BP 146/54 mmHg, HR 76 bpm. Loud S1, opening snap, apical mid-diastolic rumble, plus a grade 3/6 early diastolic decrescendo murmur along the left sternal border.',
    clinicalVignette: 'A 54-year-old woman with rheumatic heart disease has BOTH rheumatic mitral stenosis and concomitant severe aortic regurgitation. On continuous-wave Doppler across the mitral valve, the transmitral mean gradient is 12 mmHg (HR 74 bpm), and the mitral diastolic pressure half-time (PHT) measures 110 ms (yielding an estimated PHT MVA = 220 / 110 = 2.0 cm2). However, direct 3D transoesophageal echocardiography planimetry at the mitral leaflet tips measures a true anatomical mitral valve area of 0.95 cm2. Why did the pressure half-time formula severely overestimate her mitral valve area?',
    investigations: [
      { label: 'Mitral CW Doppler', value: 'Mean transmitral gradient 12 mmHg at HR 74 bpm; pressure half-time (PHT) = 110 ms (calculated MVA = 2.0 cm2)', abnormal: true },
      { label: '3D TOE Planimetry', value: 'True anatomical mitral valve area at leaflet tips = 0.95 cm2 (severe rheumatic MS)', abnormal: true },
      { label: 'Aortic Valve Doppler', value: 'Concomitant severe aortic regurgitation (holodiastolic descending aortic flow reversal)', abnormal: true }
    ],
    options: [
      'Severe aortic regurgitation slows left ventricular diastolic filling, artificially prolonging PHT and underestimating MVA',
      'Severe aortic regurgitation rapidly fills the left ventricle during diastole, accelerating the rise in LV diastolic pressure and shortening the LA-to-LV transmitral pressure half-time—which artificially OVERESTIMATES calculated MVA (220 / PHT); 3D planimetry (0.95 cm2) is the gold-standard reference here',
      'The empirical Hatle constant should be 440 instead of 220 whenever aortic regurgitation is present',
      'Transmitral mean gradient of 12 mmHg proves her mitral stenosis is only mild regardless of 3D planimetry',
      'Pressure half-time is completely unaffected by left ventricular compliance or concomitant aortic regurgitation'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'By Hatle\'s empirical formula, MVA (cm2) = 220 / PHT (ms), where PHT is the time required for the peak diastolic transmitral pressure gradient to fall by half (equivalent to peak velocity falling by sqrt(2)). However, PHT depends not only on mitral orifice area, but ALSO on net atrioventricular compliance and the rate of LV diastolic pressure rise! Concomitant SEVERE AORTIC REGURGITATION floods the LV during diastole, driving LV diastolic pressure up rapidly, collapsing the LA-LV pressure gradient prematurely, SHORTENING PHT (110 ms), and causing 220 / PHT to severely OVERESTIMATE mitral valve area (2.0 cm2 instead of true 0.95 cm2)! In severe AR, immediately after percutaneous balloon mitral commissurotomy (rapidly changing LA/LV compliance), or in stiff non-compliant LV/ASD, direct 2D/3D planimetry is the reference gold standard.',
    incorrectOptionExplanations: {
      '0': 'The exact opposite happens: severe AR fills the LV rapidly from the aorta, raising LVEDP faster -> SHORTER PHT -> OVERESTIMATED (falsely larger) MVA!',
      '2': 'There is no 440 constant; when PHT assumptions are violated (severe AR, immediate post-PMC, stiff LV), rely on direct 3D/2D planimetry or PISA/continuity equation (if no significant MR/AR).',
      '3': 'A transmitral mean gradient >10 mmHg at normal resting heart rate (74 bpm) specifically indicates SEVERE mitral stenosis (matching 3D planimetry 0.95 cm2!).',
      '4': 'PHT is strongly influenced by LV compliance, LA compliance, severe AR, large ASD (decompressing LA -> shorter PHT -> overestimates MVA!), and acute post-PMC compliance shifts.'
    },
    pathophysiology: 'Transmitral pressure decay reflects the interplay of mitral orifice resistance and net chamber compliance (C_n = [C_LA * C_LV] / [C_LA + C_LV]); regurgitant aortic inflow rapidly raises LVEDP independently of transmitral flow, truncating the diastolic pressure gradient decay curve.',
    clinicalReasoning: 'Remember ALL FOUR classic exam conditions that invalidate mitral PHT (MVA = 220 / PHT): (1) Severe Aortic Regurgitation (fills LV -> shorter PHT -> overestimates MVA); (2) Immediately post-PMC (abrupt LA/LV compliance shift -> wait 48-72 h or use 3D planimetry); (3) Stiff/non-compliant LV (hypertrophy/ischaemia -> rapid LVEDP rise -> shorter PHT -> overestimates MVA); (4) Large ASD (Lutembacher syndrome: decompresses LA -> shorter PHT -> overestimates MVA)! And note: impaired LV relaxation (elderly/mild diastolic dysfunction) does the opposite (prolongs PHT -> underestimates MVA)!',
    clinicalManagementImplications: 'Rely on direct 3D planimetry (0.95 cm2) and transmitral mean gradient (12 mmHg) to diagnose severe MS; because she has concomitant SEVERE aortic regurgitation, combined surgical double-valve replacement/intervention (rather than isolated PMC) is required under Heart Team guidance.',
    examinationPearl: 'MVA = 220 / PHT (ms): Severe AR, stiff LV, large ASD, and immediate post-PMC ALL shorten PHT and FALSELY OVERESTIMATE mitral valve area -> Always verify with direct 2D/3D planimetry!',
    commonExaminationTrap: 'Excluding severe mitral stenosis because PHT-derived MVA is 2.0 cm2 in a patient with concomitant severe aortic regurgitation.',
    guidelineIds: [
      { id: 'eae-ase-2009-valve-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'calculators', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1228',
    batchId: 'phase-7a-batch-25',
    title: 'Non-Invasive CT-Derived Fractional Flow Reserve (CT-FFR) in Intermediate Stenosis',
    category: 'Advanced cardiac imaging',
    subcategory: 'Coronary CT angiography and CT-FFR (PLATFORM / ADVANCE / NXT)',
    learningObjective: 'Integrate CT-derived fractional flow reserve (CT-FFR) into CAD-RADS 2.0 reporting to safely defer unnecessary invasive coronary angiography in anatomically intermediate coronary stenoses.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '62-year-old woman',
    medicalHistory: 'Stable atypical exertional chest pain over 4 months. Hypertension and hyperlipidaemia. Underwent coronary CT angiography as initial diagnostic test.',
    clinicalExamination: 'BP 130/78 mmHg, HR 64 bpm. Normal physical exam.',
    clinicalVignette: 'A 62-year-old woman with stable chest pain undergoes high-quality coronary CT angiography revealing an intermediate 55-60% calcified/mixed stenosis in the mid-LAD (CAD-RADS 3, no left main or three-vessel disease). Computational fluid dynamics CT-derived fractional flow reserve (CT-FFR) is calculated from the existing CCTA dataset without additional radiation or contrast: CT-FFR measured 2 cm distal to the mid-LAD lesion is 0.86 (normal >0.80). Based on NXT, PLATFORM, the ADVANCE Registry, and SCCT/ACC/AHA CAD-RADS 2.0 guidance, what is the most appropriate next step?',
    investigations: [
      { label: 'Coronary CT Angiography', value: 'Intermediate 55-60% mid-LAD stenosis (CAD-RADS 3), normal LM, LCx, and RCA', abnormal: true },
      { label: 'CT-FFR Analysis', value: 'CT-FFR 2 cm distal to mid-LAD lesion = 0.86 (ischaemia-negative >0.80; CAD-RADS 3 / I-)', abnormal: false }
    ],
    options: [
      'Proceed directly to invasive coronary angiography and empirical mid-LAD stenting because CCTA shows >=50% stenosis',
      'Repeat CCTA with intravenous adenosine infusion to measure CT-FFR because CT-FFR requires pharmacological stress',
      'Defer invasive coronary angiography safely (CT-FFR >0.80 carries very low 1-year MACE and avoided ~60% of unnecessary invasive angiograms in PLATFORM and ADVANCE) and initiate optimal preventive and antianginal medical therapy (statin, BP/risk factor control)',
      'Stop all preventive statin therapy because CT-FFR >0.80 indicates complete absence of coronary atherosclerosis',
      'Refer directly for surgical LIMA-to-LAD bypass grafting'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Anatomic 50-69% stenoses (CAD-RADS 3) on CCTA frequently overestimate functional ischaemia—fewer than half are flow-limiting on invasive FFR! Computational fluid dynamics CT-FFR (validated against invasive FFR in the NXT trial with AUC ~0.90) derives vessel-specific physiology from the EXISTING resting CCTA dataset with ZERO extra contrast, radiation, or adenosine! In PLATFORM (61% cancellation of planned invasive angiography with dramatically lower rates of non-obstructive ICA) and the >5,000-patient ADVANCE Registry (extremely low 1-year death/MI rate <0.5% when CT-FFR >0.80), a negative CT-FFR (>0.80, CAD-RADS modifier I-) safely defers invasive angiography while guiding intensive preventive medical therapy for the documented coronary atherosclerosis.',
    incorrectOptionExplanations: {
      '0': 'Performing invasive angiography and stenting for a functionally non-ischaemic 55% lesion (CT-FFR 0.86) exposes the patient to procedural risk with zero prognostic or symptomatic benefit.',
      '1': 'CT-FFR simulates hyperaemia mathematically via computational fluid dynamics from the standard RESTING CCTA images—no adenosine infusion, extra contrast, or repeat scan is needed!',
      '3': 'A negative CT-FFR (>0.80) excludes flow-limiting ischaemia ONLY—it does NOT negate the presence of 55-60% coronary plaque, which still requires intensive statin and preventive medical therapy (SCOT-HEART)!',
      '4': 'CABG is completely inappropriate for an isolated, non-flow-limiting mid-LAD lesion.'
    },
    pathophysiology: 'CT-FFR solves 3D Navier-Stokes fluid-dynamics equations across the patient-specific segmented coronary tree under modelled maximal hyperaemic microvascular resistance, quantifying translesional pressure drop non-invasively.',
    clinicalReasoning: 'Remember three crucial CT-FFR clinical pearls from CAD-RADS 2.0 (2022): (1) Best applied to intermediate 40-90% lesions (CAD-RADS 3 / 4A) on high-quality motion-free CCTA; (2) Always read the lesion-specific CT-FFR value ~2 cm DISTAL to the stenosis (not the extreme distal apical tip, where diffuse atherosclerosis gradually lowers CT-FFR without focal drop!); (3) Cut-offs: >0.80 = ischaemia-negative (defer ICA + OMT), <=0.75 = ischaemia-positive (consider ICA if refractory symptoms/high-risk), 0.76-0.80 = borderline grey zone (integrate clinical symptoms/plaque/delta-CT-FFR)!',
    clinicalManagementImplications: 'Report as CAD-RADS 3 / P2 / I- (ischaemia-negative), initiate high-intensity statin and antianginal/lifestyle management, and reserve invasive angiography only if angina remains refractory to optimal medical therapy.',
    examinationPearl: 'CT-FFR (NXT / PLATFORM / ADVANCE / CAD-RADS 2.0): requires NO extra radiation, contrast, or adenosine; lesion-specific CT-FFR >0.80 (2 cm distal to stenosis) safely defers invasive angiography (~60% ICA reduction) while still treating the underlying plaque with statin/OMT!',
    commonExaminationTrap: 'Reading the lowest CT-FFR number at the very distal vessel tip instead of 2 cm distal to the focal stenosis, or stopping statin therapy because CT-FFR is >0.80.',
    guidelineIds: [
      { id: 'scct-acc-aha-2022-cadrads2', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-nxt-2014', 'study-platform-2015', 'study-advance-registry-2019'],
    relatedModuleLinks: ['qbank', 'ct', 'trials', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1229',
    batchId: 'phase-7a-batch-25',
    title: 'ALARA Radiation Dose Optimisation Protocols in Coronary CT Angiography',
    category: 'Advanced cardiac imaging',
    subcategory: 'Cardiac CT radiation physics and dose reduction (SCCT 2018/2021)',
    learningObjective: 'Apply SCCT radiation optimisation principles—heart rate control, prospective ECG triggering, tube voltage lowering, and scan-length minimisation—to achieve diagnostic CCTA at minimal radiation exposure.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '46-year-old woman',
    medicalHistory: 'Non-obese (BMI 22 kg/m2, weight 61 kg) woman referred for coronary CT angiography to exclude anomalous coronary artery origin and obstructive CAD. Baseline resting heart rate 78 bpm in regular sinus rhythm.',
    clinicalExamination: 'BP 118/72 mmHg, HR 78 bpm regular.',
    clinicalVignette: 'A 46-year-old non-obese woman (BMI 22 kg/m2, resting sinus HR 78 bpm) is scheduled for diagnostic coronary CT angiography (pure coronary evaluation—no valve motion or 4D functional imaging needed). According to the SCCT 2018 Radiation Optimization and SCCT 2021 CCTA Performance guidelines, which combination of acquisition techniques achieves the greatest radiation dose reduction while maintaining high diagnostic image quality?',
    investigations: [
      { label: 'Patient Habitus', value: 'BMI 22 kg/m2 (non-obese), regular sinus rhythm 78 bpm', abnormal: false },
      { label: 'Clinical Indication', value: 'Coronary anatomy and stenosis evaluation only (no 4D valve motion needed)', abnormal: false }
    ],
    options: [
      'Unmodulated retrospective ECG-gated helical acquisition across 0-100% of the R-R cycle at 140 kVp without heart rate control',
      'Skip beta-blocker premedication and use full-chest scan length from lung apices to iliac bifurcation',
      'Omit sublingual nitroglycerin to prevent coronary dilatation artefacts',
      'Control heart rate to <60 bpm (oral/IV beta-blocker or ivabradine) plus sublingual nitroglycerin, use prospective ECG-triggered axial (or high-pitch helical) mid-diastolic acquisition, lower tube potential to 80-100 kVp (for BMI <30), apply iterative reconstruction, and tightly restrict craniocaudal z-axis scan length from carina to just below the cardiac apex',
      'Increase tube current (mAs) by 300% and switch to 140 kVp specifically to minimise radiation dose in thin patients'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Radiation dose in cardiac CT scales proportionally with tube current (mAs), scan length (z-axis), and approximately with the SQUARE of tube voltage (kVp^2)! Per SCCT 2018 Radiation Optimization and SCCT 2021 CCTA Performance guidelines: (1) Slowing heart rate to <60 bpm in sinus rhythm enables ultra-low-dose PROSPECTIVE ECG-triggered axial ("step-and-shoot") or single-beat high-pitch helical acquisition restricted strictly to quiescent mid-diastole (~70-75% R-R), slashing dose by 70-80% compared with retrospective helical gating; (2) Lowering tube potential from 120 kVp to 100 kVp (or 80 kVp in thin BMI <25 patients) cuts dose by ~35-65% while ACTUALLY INCREASING iodine intravascular contrast attenuation (closer to iodine\'s 33 keV k-edge!); (3) Tightly limiting scan length (carina to cardiac base) and applying iterative reconstruction routinely delivers diagnostic CCTA at ~1-3 mSv (versus 12-18 mSv unoptimised)!',
    incorrectOptionExplanations: {
      '0': 'Unmodulated retrospective helical scanning at 140 kVp delivers maximal radiation (15-25+ mSv) and is completely unnecessary for routine coronary anatomy in a thin woman with sinus rhythm (reserve retrospective gating for 4D prosthetic valve HALT/RELM or refractory irregular arrhythmias, ALWAYS with ECG-based tube current modulation!).',
      '1': 'Extending z-axis scan coverage across the entire chest/abdomen multiplies Dose-Length Product (DLP) and unnecessary breast/lung radiation exposure in a 46-year-old woman.',
      '2': 'Sublingual nitroglycerin (0.4-0.8 mg, unless contraindicated by severe AS, hypotension, or PDE-5 inhibitors) is Class I recommended right before CCTA to dilate coronary arteries by ~15-20% and markedly improve distal/side-branch evaluability.',
      '4': 'Radiation dose rises linearly with mAs and with kVp^2—raising both mAs and kVp massively INCREASES radiation exposure!'
    },
    pathophysiology: 'Lowering tube potential (80-100 kVp) increases photoelectric absorption near iodine\'s k-edge (33.2 keV), simultaneously boosting luminal Hounsfield-unit contrast-to-noise ratio and slashing patient effective dose (mSv = DLP * k-factor, cardiac k ~0.014-0.026 mSv/mGy-cm).',
    clinicalReasoning: 'Remember all five ALARA pillars in cardiac CT: (1) HR <60 bpm (beta-blocker/ivabradine); (2) Prospective ECG-triggered acquisition (or high-pitch spiral if HR <60 regular); (3) Reduced kVp (80-100 kVp in non-obese BMI <30); (4) Tight z-axis scan length (carina to apex); (5) Iterative/deep-learning reconstruction! And NEVER forget sublingual NTG to dilate coronaries unless PDE-5i/severe AS/hypotension!',
    clinicalManagementImplications: 'Verify absence of PDE-5 inhibitor use in the prior 24-48 hours before giving sublingual GTN, confirm bronchospasm/AV block status before metoprolol (use ivabradine if severe asthma), and audit institutional median CCTA DLP/mSv regularly per SCCT benchmarks.',
    examinationPearl: 'CCTA ALARA radiation reduction: HR <60 bpm + Prospective ECG-triggering (mid-diastole) + Lower kVp (80-100 kVp in thin patients -> cuts dose by kVp^2 AND boosts iodine brightness!) + tight carina-to-apex scan length -> routinely 1-3 mSv!',
    commonExaminationTrap: 'Using unmodulated retrospective helical gating at 120-140 kVp in a young thin patient with sinus rhythm, or thinking higher kVp improves iodine contrast (lower kVp improves iodine contrast!).',
    guidelineIds: [
      { id: 'scct-2018-radiation-optimization', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scct-2021-ccta-performance', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'ct', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1230',
    batchId: 'phase-7a-batch-25',
    title: 'Evidence-Based Prevention of Contrast-Associated Acute Kidney Injury in Coronary Angiography',
    category: 'Interventional cardiology',
    subcategory: 'Contrast safety and nephroprotection (PRESERVE / ACR 2024)',
    learningObjective: 'Implement evidence-based contrast-associated acute kidney injury prophylaxis in patients with chronic kidney disease undergoing invasive coronary angiography while discarding disproven interventions.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '71-year-old man',
    medicalHistory: 'Type 2 diabetes mellitus, Stage 3b CKD (baseline eGFR 34 mL/min/1.73m2, creatinine 176 umol/L), LVEF 55%, euvolaemic, referred for invasive coronary angiography and likely PCI for high-risk NSTEMI.',
    clinicalExamination: 'BP 134/78 mmHg, HR 68 bpm. Clinically euvolaemic, clear lungs, no peripheral oedema.',
    clinicalVignette: 'A 71-year-old euvolaemic man with diabetes and Stage 3b CKD (eGFR 34 mL/min/1.73m2, LVEF 55%) is scheduled for invasive coronary angiography for NSTEMI tomorrow morning. Based on the PRESERVE randomised trial, ACR 2024 Contrast Media Safety guidelines, and ESC/ACC-AHA revascularisation guidelines, which prophylactic strategy is proven to reduce contrast-associated acute kidney injury?',
    investigations: [
      { label: 'Renal Function', value: 'Creatinine 176 umol/L, eGFR 34 mL/min/1.73m2 (Stage 3b CKD)', abnormal: true },
      { label: 'Volume Status & Echo', value: 'Clinically euvolaemic, LVEF 55%', abnormal: false }
    ],
    options: [
      'Oral N-acetylcysteine (NAC) 1,200 mg twice daily plus intravenous sodium bicarbonate infusion as superior therapy over normal saline',
      'Routine prophylactic post-procedural haemodialysis immediately after coronary angiography to clear iodinated contrast',
      'Administer intravenous furosemide and mannitol immediately before contrast injection to force osmotic diuresis',
      'Withhold invasive coronary angiography permanently because eGFR <45 mL/min/1.73m2 is an absolute contraindication to iodinated contrast',
      'Periprocedural intravenous isotonic crystalloid (0.9% sodium chloride) hydration guided by volume status/LVEDP, strict minimisation of low- or iso-osmolar contrast volume (targeting contrast volume / eGFR ratio <2-3), and holding nephrotoxic NSAIDs'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In the landmark 5,177-patient PRESERVE randomised trial, neither intravenous sodium bicarbonate (versus 0.9% NaCl) nor oral N-acetylcysteine (versus placebo) reduced death, need for dialysis, persistent renal decline, or contrast-associated AKI! Accordingly, ACR 2024, ESC, and ACC/AHA/SCAI guidelines establish two Class I pillars for CA-AKI prevention in CKD (eGFR <45-60): (1) Isotonic crystalloid hydration (0.9% NaCl, tailored to LVEDP/volume status as in POSEIDON to avoid pulmonary oedema); and (2) Aggressive minimisation of low-osmolar or iso-osmolar iodinated contrast volume (avoiding routine left ventriculography, using biplane/IVUS/ultra-low-contrast techniques, targeting total contrast volume <3x eGFR—ideally <100 mL here!), alongside holding nephrotoxins (NSAIDs) and continuing high-intensity statin.',
    incorrectOptionExplanations: {
      '0': 'PRESERVE definitively disproved any superiority of IV sodium bicarbonate over 0.9% normal saline and disproved any benefit of oral N-acetylcysteine (Class III: No Benefit!).',
      '1': 'Prophylactic haemodialysis or haemofiltration does NOT prevent CA-AKI and carries higher renal/vascular complications (Class III).',
      '2': 'Empirical furosemide/mannitol without matched volume replacement causes intravascular volume depletion and WORSENS contrast nephropathy.',
      '3': 'CKD (eGFR 34) is NEVER an absolute contraindication to indicated invasive coronary angiography in high-risk NSTEMI; careful hydration and ultra-low contrast strategies allow safe revascularisation.'
    },
    pathophysiology: 'High contrast load triggers renal medullary vasoconstriction and direct proximal tubular epithelial oxidative/osmotic injury; isotonic volume expansion maintains tubular urine flow and dilutes intratubular contrast concentration while minimising contrast volume directly lowers toxic burden.',
    clinicalReasoning: 'Also remember the METFORMIN nuance in ACR 2024 / ESC guidelines: in eGFR >=30 undergoing intravenous CT contrast, metformin does not even need holding unless AKI/eGFR <30; for INTRA-ARTERIAL coronary angiography with risk of AKI/atheroembolism in eGFR 34, temporarily holding metformin at the time of procedure and restarting at 48 hours once renal function is confirmed stable avoids rare metformin-associated lactic acidosis.',
    clinicalManagementImplications: 'Administer 0.9% NaCl hydration (e.g., 1 mL/kg/h for 3-12 h pre- and post-procedure, or LVEDP-guided rate per POSEIDON), skip routine LV ventriculography, use radial access (reduces atheroembolic renal injury compared with femoral!), target contrast <100 mL (<3x eGFR), and recheck serum creatinine at 48-72 hours.',
    examinationPearl: 'CA-AKI prevention (PRESERVE / ACR 2024): Isotonic 0.9% NaCl hydration (volume/LVEDP-guided) + minimise low/iso-osmolar contrast (<3x eGFR) + radial access + hold NSAIDs; NO benefit from N-acetylcysteine, IV sodium bicarbonate, or prophylactic dialysis!',
    commonExaminationTrap: 'Prescribing oral N-acetylcysteine or IV sodium bicarbonate as preferred CA-AKI prophylaxis despite the landmark PRESERVE trial showing zero benefit.',
    guidelineIds: [
      { id: 'acr-2024-contrast-media-safety', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-eacts-2018-myocardial-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['qbank', 'angiography', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1231',
    batchId: 'phase-7a-batch-25',
    title: 'Clinical Indications and Randomised Evidence for Chronic Total Occlusion (CTO) PCI',
    category: 'Interventional cardiology',
    subcategory: 'Chronic total occlusion PCI (EURO-CTO / DECISION-CTO)',
    learningObjective: 'Apply EURO-CTO, DECISION-CTO, and contemporary revascularisation guidelines to select patients who benefit from percutaneous recanalisation of a coronary chronic total occlusion.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '63-year-old man',
    medicalHistory: 'Hypertension, hyperlipidaemia, and 2-year history of severe lifestyle-limiting CCS Class III exertional angina despite maximal tolerated triple antianginal therapy (bisoprolol 10 mg, amlodipine 10 mg, isosorbide mononitrate 60 mg, and ranolazine 500 mg BD). Normal LVEF 58%.',
    clinicalExamination: 'BP 122/74 mmHg, HR 58 bpm. Normal physical exam.',
    clinicalVignette: 'A 63-year-old man with severe refractory CCS Class III angina despite four antianginal medications undergoes invasive coronary angiography and stress cardiac MRI. Angiography shows a completely occluded proximal right coronary artery (chronic total occlusion >3 months, J-CTO score 2) filled via Rentrop Grade 3 septal collaterals from a normal LAD and LCx. Stress CMR confirms 14% reversible inferior wall ischaemia with fully viable myocardium (0% inferior LGE) and normal LVEF (58%). What is the primary evidence-based indication and expected benefit of dedicated CTO PCI here?',
    investigations: [
      { label: 'Coronary Angiography', value: 'Proximal RCA chronic total occlusion (TIMI 0, >3 months) with Rentrop 3 collaterals from LAD; unobstructed LAD/LCx', abnormal: true },
      { label: 'Stress Perfusion CMR', value: '14% inducible inferior ischaemia, 100% viable inferior myocardium (no LGE), LVEF 58%', abnormal: true }
    ],
    options: [
      'Symptom relief and significant improvement in angina frequency and quality of life (proven in the EURO-CTO trial; Class IIa ESC / Class IIb ACC-AHA-SCAI) in a patient with refractory limiting angina and viable ischaemic myocardium despite optimal antianginal pharmacotherapy',
      'Guaranteed reduction in all-cause mortality proven across DECISION-CTO and EXPLORE trials even in completely asymptomatic patients',
      'Mandatory LVEF normalisation because CTO PCI increases normal baseline LVEF from 58% to >75%',
      'CTO PCI is strictly Class III contraindicated whenever Rentrop Grade 3 collaterals are present because collaterals prevent all ischaemia',
      'Immediate systemic thrombolysis is preferred over CTO PCI to dissolve chronic organised fibrous occlusions'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'In contemporary randomised trials, CTO PCI has NOT demonstrated a reduction in all-cause mortality or myocardial infarction compared with optimal medical therapy (DECISION-CTO neutral; EXPLORE neutral for post-STEMI LVEF), whereas the EURO-CTO randomised trial (and IMPACTOR-CTO) demonstrated a clear, sustained improvement in angina frequency, physical limitation, and Seattle Angina Questionnaire quality of life! Accordingly, ESC 2024 CCS and ACC/AHA/SCAI 2021 guidelines establish REFRACTORY LIMITING ANGINA (or angina-equivalent dyspnoea) despite maximally tolerated antianginal therapy—with documented ischaemia/viability in the CTO territory—as the primary indication for CTO PCI performed by an experienced hybrid-algorithm CTO operator.',
    incorrectOptionExplanations: {
      '1': 'Neither DECISION-CTO nor EURO-CTO proved a mortality reduction from routine CTO PCI; asymptomatic patients with normal LVEF should NOT undergo high-risk CTO PCI solely for "open-artery" prognostic assumptions.',
      '2': 'His LVEF is already normal (58%), and EXPLORE/REVASC showed no significant LVEF gain from routine CTO PCI.',
      '3': 'Even angiographically "well-developed" Rentrop Grade 3 collaterals rarely provide more than ~30-40% of normal maximal coronary flow reserve (collateral FFR typically ~0.35-0.45!), which is why >90% of CTO territories remain severely ischaemic during exertion despite visible collaterals!',
      '4': 'Thrombolysis cannot dissolve mature collagenous/calcified chronic total occlusions (>3 months old) and carries serious haemorrhage risk.'
    },
    pathophysiology: 'Chronic total occlusions (>3 months TIMI 0 flow) are composed of dense fibrous caps and calcified plaque; even maximal Grade 3 collateral networks supply sufficient resting perfusion to preserve viability yet fail completely to meet hyperaemic exertional myocardial oxygen demand.',
    clinicalReasoning: 'Remember two board-exam myths about CTOs: (1) Myth 1: "Good collaterals mean no ischaemia" -> FALSE! Nearly all viable CTOs have severe exertional ischaemia despite Rentrop 3 collaterals! (2) Myth 2: "Open every CTO to save lives" -> FALSE! Randomised trials (DECISION-CTO, EURO-CTO) prove SYMPTOM & QUALITY-OF-LIFE improvement (NOT proven survival gain!) is the cardinal indication for CTO PCI!',
    clinicalManagementImplications: 'Refer to an experienced CTO centre capable of hybrid dual-injection antegrade/retrograde dissection-reentry techniques, use IVUS to optimise stent sizing and landing zones across long CTO segments, and monitor radiation/contrast limits closely.',
    examinationPearl: 'Primary evidence-based indication for CTO PCI (EURO-CTO): Refractory limiting angina/QoL impairment despite optimal antianginal therapy in a viable ischaemic territory (even if Rentrop 3 collaterals are visible—collaterals do NOT prevent exertional ischaemia!).',
    commonExaminationTrap: 'Claiming Rentrop Grade 3 collaterals eliminate ischaemia, or recommending CTO PCI in a completely asymptomatic patient claiming proven randomised mortality benefit.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' }
    ],
    relatedModuleLinks: ['qbank', 'angiography', 'cmr', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1232',
    batchId: 'phase-7a-batch-25',
    title: 'ARC-HBR High Bleeding Risk Criteria and Post-PCI Antiplatelet Duration',
    category: 'Interventional cardiology',
    subcategory: 'High bleeding risk stratification (ARC-HBR 2019)',
    learningObjective: 'Apply the Academic Research Consortium for High Bleeding Risk (ARC-HBR) major and minor criteria to identify high-bleeding-risk PCI patients requiring shortened DAPT.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '78-year-old man',
    medicalHistory: 'Underwent uncomplicated elective DES PCI to a focal mid-LCx stenosis for CCS Class III angina. History of moderate Stage 3a CKD (eGFR 48 mL/min/1.73m2) and mild chronic anaemia (Hb 118 g/L; normal GI workup). No oral anticoagulation, no prior major bleeding, normal platelets (210 x10^9/L), no malignancy, no cirrhosis.',
    clinicalExamination: 'BP 128/74 mmHg, HR 66 bpm. Normal examination, uncomplicated radial access.',
    clinicalVignette: 'A 78-year-old man (eGFR 48 mL/min/1.73m2, haemoglobin 118 g/L) undergoes uncomplicated elective DES PCI for stable chronic coronary syndrome. He has no oral anticoagulant use, no recent spontaneous bleed, and normal platelet count. Applying the Academic Research Consortium for High Bleeding Risk (ARC-HBR 2019) consensus criteria, does he qualify as High Bleeding Risk (HBR), and how does this alter his post-PCI DAPT duration?',
    investigations: [
      { label: 'Age & Renal Function', value: 'Age 78 years (>=75 yr = 1 minor criterion); eGFR 48 mL/min/1.73m2 (30-59 = 1 minor criterion)', abnormal: true },
      { label: 'Full Blood Count', value: 'Haemoglobin 118 g/L (110-129 g/L in men = 1 minor criterion); platelets 210 x10^9/L', abnormal: true }
    ],
    options: [
      'No—he is NOT High Bleeding Risk because he meets zero ARC-HBR major criteria; prescribe 12 months of aspirin plus ticagrelor',
      'Yes—he DOES meet ARC-HBR criteria (requires >=1 major OR >=2 minor criteria; here he meets 3 minor criteria: age >=75, eGFR 30-59, and male Hb 110-129 g/L), predicting >=4% 1-year BARC 3/5 bleeding risk and justifying shortened DAPT (1-3 months, then SAPT) with proton-pump inhibitor protection',
      'Yes—he qualifies as HBR solely because any radial-access PCI automatically confers high bleeding risk',
      'No—chronic anaemia only counts toward ARC-HBR when haemoglobin falls below 70 g/L',
      'Yes—stop ALL antiplatelet therapy immediately the day after drug-eluting stent implantation'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Under the standardised ARC-HBR 2019 consensus definition (adopted universally by ESC 2023 ACS, ESC 2024 CCS, and ACC/AHA guidelines), a PCI patient is classified as High Bleeding Risk (>=4% 1-year BARC type 3 or 5 major bleeding or >=1% intracranial haemorrhage) if they meet AT LEAST 1 MAJOR criterion (e.g., long-term OAC, severe CKD eGFR <30, Hb <110 g/L, spontaneous bleed <6 mo, platelets <100, active cancer, cirrhosis with portal HTN, prior spontaneous ICH, non-deferrable major surgery) OR AT LEAST 2 MINOR criteria (age >=75 yr, moderate CKD eGFR 30-59, mild anaemia Hb 110-129 g/L in men / 110-119 g/L in women, spontaneous bleed 6-12 mo, chronic NSAID/steroid use, ischaemic stroke >6 mo). This patient has THREE minor criteria -> clearly ARC-HBR -> warrants shortened DAPT (1-3 months of aspirin + clopidogrel after elective CCS PCI per ESC 2024 CCS / MASTER DAPT, then single antiplatelet therapy + PPI)!',
    incorrectOptionExplanations: {
      '0': 'ARC-HBR requires >=1 major OR >=2 minor criteria; cumulative minor criteria (here 3!) confer the exact same >=4% major bleeding risk as a single major criterion, and ticagrelor is not even first-line in elective CCS PCI.',
      '2': 'Radial access actually REDUCES bleeding compared with femoral access and is not an ARC-HBR criterion.',
      '3': 'Hb <110 g/L is a MAJOR criterion, and Hb 110-129 g/L (men) or 110-119 g/L (women) is a MINOR criterion.',
      '4': 'Stopping all antiplatelet therapy on day 1 post-DES causes catastrophic acute stent thrombosis; HBR patients receive at least 1 month of DAPT followed by SAPT.'
    },
    pathophysiology: 'Age-related vascular fragility, uraemic platelet dysfunction in moderate CKD, and baseline anaemia act additively to multiply major gastrointestinal and intracranial haemorrhage rates during prolonged dual antiplatelet therapy.',
    clinicalReasoning: 'Memorise the exact ARC-HBR rule (>=1 Major OR >=2 Minor) and the three easiest-to-miss MINOR criteria that frequently stack up in everyday elderly PCI patients: (1) Age >=75; (2) eGFR 30-59; (3) Mild anaemia (Hb 110-129 M / 110-119 F). Recognizing HBR upfront triggers radial access, second-generation DES with 1-month DAPT evidence (MASTER DAPT), PPI co-prescription, and avoiding prasugrel/ticagrelor in CCS!',
    clinicalManagementImplications: 'Prescribe 1-3 months of aspirin plus clopidogrel with mandatory proton-pump inhibitor, then transition to single antiplatelet therapy (clopidogrel or aspirin), and monitor haemoglobin.',
    examinationPearl: 'ARC-HBR definition = >=1 Major criterion (OAC, eGFR <30, Hb <110, platelets <100, recent bleed, active cancer, cirrhosis, ICH) OR >=2 Minor criteria (age >=75, eGFR 30-59, Hb 110-129 M / 110-119 F, NSAIDs/steroids) -> shorten DAPT to 1-3 months + PPI!',
    commonExaminationTrap: 'Missing HBR status because the patient has zero major criteria despite stacking 2-3 minor criteria (age >=75 + moderate CKD + mild anaemia).',
    guidelineIds: [
      { id: 'arc-hbr-2019-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-master-dapt'],
    relatedModuleLinks: ['qbank', 'angiography', 'trials', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1233',
    batchId: 'phase-7a-batch-25',
    title: 'Diagnosis, Targets, and Cascade Screening in Heterozygous Familial Hypercholesterolaemia',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Familial hypercholesterolaemia (DLCN criteria and management)',
    learningObjective: 'Diagnose heterozygous familial hypercholesterolaemia using Dutch Lipid Clinic Network criteria, set ESC/EAS LDL-C targets, and mandate cascade family screening.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '36-year-old man',
    medicalHistory: 'No personal history of myocardial infarction, diabetes, or hypertension; non-smoker. His father had a nonfatal myocardial infarction at age 44. Routine lipid check shows untreated total cholesterol 9.4 mmol/L and LDL-C 7.1 mmol/L (275 mg/dL), with normal TSH, liver, and renal function.',
    clinicalExamination: 'BP 118/74 mmHg, HR 66 bpm. Bilateral thickened nodular Achilles tendon xanthomas and a prominent corneal arcus (age 36).',
    clinicalVignette: 'A 36-year-old asymptomatic man with bilateral Achilles tendon xanthomas, premature corneal arcus, and a father who had an MI at age 44 has an untreated fasting LDL-C of 7.1 mmol/L (275 mg/dL). Secondary causes of hyperlipidaemia (hypothyroidism, nephrotic syndrome, cholestasis) are excluded. He has no other cardiovascular risk factors and no established ASCVD yet. According to the ESC/EAS Dyslipidaemias guidelines, what is the diagnosis, LDL-C treatment goal, and mandatory family intervention?',
    investigations: [
      { label: 'Fasting Lipid Panel', value: 'Total cholesterol 9.4 mmol/L, LDL-C 7.1 mmol/L (275 mg/dL), HDL-C 1.4 mmol/L, TG 1.1 mmol/L', abnormal: true },
      { label: 'Dutch Lipid Clinic Network Score', value: 'Family history premature CAD (+1) + Tendon xanthomas (+6) + Premature corneal arcus <45 yr (+4) + LDL-C 6.5-8.4 mmol/L (+5) = 16 points (Definite FH >8 points)', abnormal: true }
    ],
    options: [
      'Calculate his 10-year SCORE2 risk score and withhold statins until age 50 because SCORE2 is low at age 36',
      'Diet modification alone for 12 months before considering low-dose pravastatin targeting LDL-C <3.0 mmol/L',
      'Definite heterozygous Familial Hypercholesterolaemia (DLCN >8; high CV risk -> target >=50% LDL-C reduction AND LDL-C <1.8 mmol/L [<70 mg/dL], or <1.4 mmol/L if ASCVD/major RF develops); initiate immediate high-intensity statin plus ezetimibe (escalating to PCSK9i if needed), offer genetic testing (LDLR/APOB/PCSK9), and perform cascade screening of all first-degree relatives including children',
      'Prescribe high-dose omega-3 fatty acids and fenofibrate as first-line therapy for tendon xanthomas',
      'Defer screening his 9-year-old daughter until she reaches age 30 because FH is never treated in childhood'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'This patient scores 16 points on the Dutch Lipid Clinic Network (DLCN) criteria (Definite FH >8 points—Achilles tendon xanthomas alone score 6 points and premature corneal arcus <45 yr scores 4 points!). FH patients are AUTOMATICALLY classified as High Risk (without ASCVD/other major RF -> target >=50% reduction AND LDL-C <1.8 mmol/L [<70 mg/dL]) or Very High Risk (with ASCVD or another major RF -> LDL-C <1.4 mmol/L [<55 mg/dL])—standard 10-year risk calculators (SCORE2/Framingham) MUST NEVER be used because they drastically underestimate lifelong cumulative cholesterol burden! Immediate high-intensity statin + ezetimibe (adding a PCSK9i if goal is unmet), genetic testing (LDLR, APOB, PCSK9), and Class I cascade screening of all first-degree relatives (including children from age 5-8 years, starting statins at age 8-10 years in confirmed HeFH!) are mandatory.',
    incorrectOptionExplanations: {
      '0': 'Standard 10-year population risk calculators (SCORE2, Pooled Cohort Equations) are INVALID in Familial Hypercholesterolaemia because young FH patients have extreme lifelong cumulative LDL-C exposure and >10-fold premature CAD risk despite young age.',
      '1': 'Lifestyle alone lowers LDL-C by only ~10-15%—completely inadequate for baseline LDL-C 7.1 mmol/L; immediate combination high-intensity statin + ezetimibe is essential.',
      '3': 'Fibrates and omega-3s target triglycerides and have negligible effect on LDL-receptor-mediated severe hypercholesterolaemia.',
      '4': 'ESC/EAS guidelines explicitly recommend cascade testing of children of HeFH parents from age 5 years (earlier if homozygous FH suspected) and initiating statin therapy from age 8-10 years to virtually eliminate premature adult MI!'
    },
    pathophysiology: 'Autosomal dominant loss-of-function mutations in LDLR (~85-90%), ligand-defective APOB (~5-10%), or gain-of-function PCSK9 (~1-2%) impair hepatic LDL uptake from birth, accelerating childhood subclinical atherosclerosis and cholesterol deposition in extensor tendons and corneal limbus.',
    clinicalReasoning: 'Remember all four FH exam rules: (1) NEVER use SCORE2/PCE in FH; (2) Tendon xanthomas (Achilles/extensor knuckles) + premature corneal arcus (<45 yr) + LDL-C >4.9 mmol/L = classic HeFH; (3) Targets: High-risk FH (no ASCVD/other RF) -> LDL-C <1.8 mmol/L & >=50% drop; Very-high-risk FH (ASCVD or another major RF) -> LDL-C <1.4 mmol/L & >=50% drop (almost always needs statin + ezetimibe +/- PCSK9i!); (4) Screen children at age >=5 yr and treat HeFH from age 8-10 yr!',
    clinicalManagementImplications: 'Initiate rosuvastatin 40 mg (or atorvastatin 80 mg) + ezetimibe 10 mg immediately, recheck fasting lipids in 4-6 weeks (add evolocumab/alirocumab/inclisiran if LDL-C remains >=1.8 mmol/L), measure Lp(a) once, and coordinate genetic counselling and family cascade testing.',
    examinationPearl: 'Heterozygous FH (DLCN >8: tendon xanthomas + premature arcus <45 yr + LDL-C >4.9): NEVER use 10-year risk scores! Target LDL-C <1.8 mmol/L (<1.4 if ASCVD/major RF) with high-intensity statin + ezetimibe (+/- PCSK9i), and cascade-screen children from age 5 (treat from age 8-10)!',
    commonExaminationTrap: 'Applying SCORE2 to a 36-year-old with FH and withholding statins, or waiting until adulthood to screen children of an affected parent.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1234',
    batchId: 'phase-7a-batch-25',
    title: 'Purified Icosapent Ethyl Versus Mixed Omega-3 Fatty Acids in Hypertriglyceridaemia (REDUCE-IT vs STRENGTH)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Residual triglyceride risk and omega-3 trials',
    learningObjective: 'Distinguish the clinical trial evidence and adverse effect profile of high-dose purified icosapent ethyl (REDUCE-IT) from mixed EPA/DHA omega-3 formulations (STRENGTH) and fibrates (PROMINENT).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Established coronary artery disease (prior NSTEMI 2 years ago) and Type 2 diabetes mellitus. Adherent to atorvastatin 80 mg daily plus ezetimibe 10 mg daily, diet, and alcohol moderation; HbA1c 51 mmol/mol. No atrial fibrillation or bleeding history.',
    clinicalExamination: 'BP 124/74 mmHg, HR 66 bpm regular. BMI 29 kg/m2, normal physical exam.',
    clinicalVignette: 'A 64-year-old man with prior NSTEMI and diabetes on atorvastatin 80 mg plus ezetimibe 10 mg has well-controlled LDL-C at 1.3 mmol/L (50 mg/dL), but fasting triglycerides remain persistently elevated at 2.9 mmol/L (257 mg/dL) despite optimised glycaemic control and lifestyle changes. Which lipid-modifying add-on has randomised cardiovascular outcomes trial evidence (REDUCE-IT) for reducing major adverse cardiovascular events in this exact setting, and what adverse effect requires monitoring?',
    investigations: [
      { label: 'Fasting Lipid Panel', value: 'LDL-C 1.3 mmol/L (at goal), triglycerides 2.9 mmol/L (257 mg/dL), HDL-C 0.98 mmol/L', abnormal: true },
      { label: 'Glycaemic Control', value: 'HbA1c 51 mmol/mol (6.8%), normal TSH', abnormal: false }
    ],
    options: [
      'Over-the-counter mixed EPA/DHA fish oil capsules 1 g daily, which cut MACE by 40% in STRENGTH and VITAL',
      'Pemafibrate or fenofibrate, which significantly reduced MACE in the PROMINENT and ACCORD-Lipid trials',
      'Oral niacin 2 g daily to simultaneously raise HDL-C and lower triglycerides',
      'High-dose purified icosapent ethyl (pure EPA 2 g twice daily; total 4 g/day), which reduced 5-point MACE by 25% in REDUCE-IT (ESC/EAS Class IIa)—monitoring for a modest increase in atrial fibrillation (~1-2% absolute excess) and minor bleeding',
      'Gemfibrozil 600 mg twice daily added directly on top of atorvastatin 80 mg daily'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In the landmark REDUCE-IT trial (8,179 statin-treated patients with established ASCVD or diabetes + >=1 risk factor, controlled LDL-C 1.0-2.6 mmol/L, and fasting triglycerides 1.5-5.6 mmol/L [135-499 mg/dL]), high-dose purified eicosapentaenoic acid (icosapent ethyl 2 g twice daily = 4 g/day) significantly reduced the primary 5-point MACE composite (CV death, nonfatal MI, nonfatal stroke, coronary revascularisation, or unstable angina) by 25% (HR 0.75, NNT 21 over 4.9 years) and CV death by 20%! Key safety signals to monitor are an increased risk of hospitalisation for atrial fibrillation/flutter (3.1% vs 2.1%) and mild increase in non-fatal bleeding. In sharp contrast, mixed EPA+DHA omega-3 carboxylic acids (STRENGTH) and low-dose 1 g mixed fish oil (ASCEND/VITAL) were COMPLETELY NEUTRAL, and fibrates (ACCORD-Lipid, PROMINENT with pemafibrate) failed to reduce MACE on top of statins!',
    incorrectOptionExplanations: {
      '0': 'STRENGTH (high-dose mixed EPA/DHA 4 g/day) was stopped early for futility (HR 0.99) and also increased atrial fibrillation—mixed EPA/DHA supplements do NOT replicate REDUCE-IT!',
      '1': 'Both ACCORD-Lipid (fenofibrate) and PROMINENT (pemafibrate, 2022) were completely neutral for MACE on top of statins (fibrates remain reserved primarily for pancreatitis prevention when TG >=5.6-10 mmol/L!).',
      '2': 'Niacin failed in AIM-HIGH and HPS2-THRIVE while increasing serious adverse events (Class III).',
      '4': 'Combining gemfibrozil with a high-dose statin is strictly contraindicated due to potent OATP1B1/glucuronidation inhibition causing severe rhabdomyolysis.'
    },
    pathophysiology: 'Achieving high circulating EPA levels via purified icosapent ethyl (without DHA, which can raise LDL-C and alter membrane lipid rafts differently) exerts pleiotropic anti-inflammatory, antithrombotic, endothelial-stabilising, and membrane-stabilising effects beyond triglyceride lowering alone.',
    clinicalReasoning: 'Remember the clean triglyceride-trial scoreboard for exams: (1) REDUCE-IT (pure EPA icosapent ethyl 4 g/day) = POSITIVE (-25% MACE; watch AF & minor bleeding; Class IIa ESC/EAS); (2) STRENGTH (mixed EPA+DHA 4 g/day) = NEUTRAL (more AF); (3) PROMINENT (pemafibrate) & ACCORD-Lipid (fenofibrate) = NEUTRAL for MACE (use fenofibrate for TG >=10 mmol/L pancreatitis prevention, NEVER gemfibrozil + statin!).',
    clinicalManagementImplications: 'Prescribe prescription-grade icosapent ethyl 2 g twice daily with meals (NOT OTC mixed fish oil), maintain high-intensity statin + ezetimibe backbone, and counsel on palpitation/AF awareness.',
    examinationPearl: 'Statin-treated ASCVD/diabetes with controlled LDL-C and TG 1.5-5.6 mmol/L -> Purified ICOSAPENT ETHYL (pure EPA 2 g BD, REDUCE-IT: -25% MACE; watch AF & minor bleeding); mixed EPA/DHA (STRENGTH) and fibrates (PROMINENT/ACCORD) were NEUTRAL for MACE!',
    commonExaminationTrap: 'Recommending over-the-counter mixed EPA/DHA fish oil capsules as equivalent to icosapent ethyl, or prescribing gemfibrozil with a high-dose statin.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1235',
    batchId: 'phase-7a-batch-25',
    title: 'Fourth-Line Spironolactone Therapy in True Resistant Hypertension (PATHWAY-2)',
    category: 'Hypertension',
    subcategory: 'Resistant hypertension pharmacotherapy',
    learningObjective: 'Confirm true resistant hypertension and select spironolactone as the evidence-based superior fourth-line agent based on PATHWAY-2 and ESC 2024 / AHA-ACC 2025 guidelines.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Hypertension persistently uncontrolled despite witnessed full adherence to maximally tolerated triple therapy: perindopril 8 mg, amlodipine 10 mg, and indapamide 2.5 mg daily. Secondary causes (primary aldosteronism, phaeochromocytoma, renal artery stenosis, OSA) have been systematically excluded. Good renal function (eGFR 68 mL/min/1.73m2, K+ 4.1 mmol/L).',
    clinicalExamination: 'BP 154/92 mmHg (confirmed by 24-hour ABPM daytime mean 150/88 mmHg), HR 72 bpm. Normal cardiac exam.',
    clinicalVignette: 'A 62-year-old man has confirmed true resistant hypertension (24-hour ABPM daytime mean 150/88 mmHg, verified medication adherence, secondary causes excluded) on maximal triple therapy with perindopril 8 mg, amlodipine 10 mg, and indapamide 2.5 mg daily. His eGFR is 68 mL/min/1.73m2 and serum potassium is 4.1 mmol/L. Based on the PATHWAY-2 crossover trial and 2024 ESC / 2025 AHA-ACC Hypertension guidelines, what is the single most effective fourth-line oral antihypertensive agent?',
    investigations: [
      { label: '24-Hour ABPM', value: 'Daytime mean 150/88 mmHg, nighttime mean 138/80 mmHg (true resistant HTN; white-coat excluded)', abnormal: true },
      { label: 'Renal & Electrolytes', value: 'eGFR 68 mL/min/1.73m2, serum K+ 4.1 mmol/L', abnormal: false }
    ],
    options: [
      'Add losartan 100 mg daily to perindopril for dual RAAS blockade',
      'Add hydralazine 25 mg three times daily as preferred fourth-line agent',
      'Add oral minoxidil 10 mg daily as first-choice fourth-line therapy',
      'Switch indapamide to low-dose loop diuretic furosemide 20 mg once daily despite eGFR 68 mL/min/1.73m2',
      'Add low-dose spironolactone 25 mg once daily (titrating to 50 mg if needed), monitoring serum potassium and creatinine within 2-4 weeks'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Before diagnosing true resistant hypertension, clinicians must always exclude pseudo-resistance (non-adherence—the #1 cause!—white-coat effect via ABPM/HBPM, improper cuff size, and interfering drugs like NSAIDs/decongestants/liquorice) and screen for secondary causes. Once true resistant hypertension is confirmed on maximal ACEi/ARB + CCB + thiazide/thiazide-like diuretic, the landmark PATHWAY-2 randomised crossover trial proved that low-dose SPIRONOLACTONE (25-50 mg daily) was overwhelmingly superior to doxazosin (alpha-blocker), bisoprolol (beta-blocker), and placebo—lowering home systolic BP by nearly 9 mmHg more than placebo and twice as effectively as doxazosin or bisoprolol! Both ESC 2024 HTN (Class IIa/I) and AHA/ACC 2025 HTN recommend spironolactone as the premier 4th-line agent when eGFR >=30-45 mL/min/1.73m2 and K+ <=4.5 mmol/L (using eplerenone or amiloride if gynaecomastia occurs, or chlorthalidone/loop diuretic + beta-blocker/alpha-blocker/clonidine if severe CKD prevents MRA!).',
    incorrectOptionExplanations: {
      '0': 'Dual RAAS blockade (ACEi + ARB) is strictly CONTRAINDICATED (Class III: Harm, ONTARGET) due to hyperkalaemia, hypotension, and acute kidney injury without cardiovascular benefit.',
      '1': 'Hydralazine causes reflex tachycardia, fluid retention, and drug-induced lupus and is strictly a late last-resort option after MRA, beta-blocker, and alpha-blocker.',
      '2': 'Minoxidil causes severe fluid retention, pericardial effusion, reflex tachycardia, and hirsutism and is reserved exclusively for extreme refractory hypertension alongside a beta-blocker and loop diuretic.',
      '3': 'Thiazide-like diuretics (indapamide, chlorthalidone) are markedly more effective for blood pressure lowering than short-acting once-daily furosemide when eGFR is >30 mL/min/1.73m2 (note: CLICK trial even showed chlorthalidone works down to Stage 4 CKD eGFR 15-30!).'
    },
    pathophysiology: 'True resistant hypertension is predominantly a salt-retaining, low-renin, occult aldosterone-excess volume-expanded state, explaining why mineralocorticoid receptor blockade (spironolactone) achieves dramatically greater BP reduction than sympathetic alpha- or beta-blockade.',
    clinicalReasoning: 'Always verify the exact sequence in resistant hypertension: (1) Confirm ABPM/HBPM + adherence + stop NSAIDs; (2) Confirm optimal triple drug classes (ACEi/ARB + CCB + thiazide-like diuretic [chlorthalidone/indapamide], ideally in a single-pill combo); (3) Exclude secondary HTN (PA, OSA, RAS, phaeo); (4) Add SPIRONOLACTONE 25-50 mg daily (PATHWAY-2 winner! Check K+ and eGFR at 2-4 weeks; substitute eplerenone/amiloride if gynaecomastia; if K+ >4.5 or eGFR <30 -> bisoprolol/doxazosin/clonidine or chlorthalidone)!',
    clinicalManagementImplications: 'Start spironolactone 25 mg once daily, recheck serum K+ and creatinine in 2-4 weeks, warn about rare reversible gynaecomastia/breast tenderness (switch to eplerenone 50-100 mg if it occurs), and reinforce <5 g/day dietary sodium restriction.',
    examinationPearl: 'True Resistant HTN (confirmed by ABPM + adherence on max ACEi/ARB + CCB + thiazide-like diuretic) -> 4th-line drug of choice is SPIRONOLACTONE 25-50 mg daily (PATHWAY-2 crushed bisoprolol & doxazosin!), provided eGFR >=30 and K+ <=4.5!',
    commonExaminationTrap: 'Combining an ACE inhibitor with an ARB (Class III Harm!) or switching a thiazide-like diuretic to once-daily furosemide in a patient with normal renal function (eGFR 68).',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1236',
    batchId: 'phase-7a-batch-25',
    title: 'Fibromuscular Dysplasia Versus Atherosclerotic Renal Artery Stenosis Revascularisation',
    category: 'Hypertension',
    subcategory: 'Renovascular hypertension (FMD vs CORAL/ASTRAL)',
    learningObjective: 'Contrast the procedural management of fibromuscular dysplasia renal artery stenosis (balloon angioplasty without stenting) with atherosclerotic renal artery stenosis (medical therapy first per CORAL/ASTRAL).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '34-year-old woman',
    medicalHistory: 'New-onset severe hypertension (BP 174/106 mmHg) over 8 months poorly controlled on three antihypertensives, plus episodic pulsatile tinnitus and migraine headaches. Non-smoker, normal lipids, normal BMI.',
    clinicalExamination: 'BP 168/102 mmHg, HR 74 bpm. Continuous high-pitched epigastric/right-flank systolic-diastolic abdominal bruit.',
    clinicalVignette: 'A 34-year-old non-smoking woman with recent-onset severe hypertension and a continuous right upper abdominal bruit undergoes CT angiography and catheter renal angiography. Imaging demonstrates classic multifocal alternating stenoses and aneurysmal dilatations ("string-of-beads" appearance) involving the mid-to-distal right main renal artery, with a significant translesional resting pressure gradient (24 mmHg) and normal ostium, diagnostic of medial fibroplasia fibromuscular dysplasia (FMD). What is the most appropriate definitive renal vascular intervention and additional vascular screening?',
    investigations: [
      { label: 'Renal Angiography', value: 'Classic "string-of-beads" multifocal stenosis of mid-to-distal right renal artery (medial FMD), translesional systolic gradient 24 mmHg; normal renal ostium', abnormal: true },
      { label: 'Renal Function', value: 'eGFR 92 mL/min/1.73m2, symmetrical kidney lengths (11.2 cm / 10.9 cm)', abnormal: false }
    ],
    options: [
      'Percutaneous transluminal renal balloon angioplasty (PTRA) WITHOUT routine stenting (reserving bailout stenting ONLY for flow-limiting dissection or aneurysm/rupture), PLUS one-time head-to-pelvis cross-sectional imaging (CTA/MRA) to screen for occult carotid/cerebral FMD aneurysms and dissections',
      'Mandatory primary drug-eluting stent implantation across the mid-to-distal FMD renal artery as first-line treatment',
      'Withhold revascularisation completely because the CORAL trial proved angioplasty has zero benefit in fibromuscular dysplasia',
      'Immediate open surgical nephrectomy of the right kidney to cure renin-mediated hypertension',
      'Empirical bilateral renal artery stenting combined with lifelong warfarin'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Multifocal renal fibromuscular dysplasia (FMD—"string-of-beads" medial fibroplasia affecting the MID-TO-DISTAL renal artery in young-to-middle-aged women) responds dramatically to PERCUTANEOUS TRANSLUMINAL RENAL BALLOON ANGIOPLASTY (PTRA) ALONE, curing or substantially improving hypertension in >70-85% of patients! Routine STENTING IS AVOIDED in FMD (ESC 2024 PAAD / ESC 2024 HTN) because the mobile mid-distal renal artery causes high rates of stent kinking, fracture, and in-stent restenosis—stents are used ONLY as bailout for flow-limiting dissection or rupture! Furthermore, because FMD is a systemic non-atherosclerotic arteriopathy involving cerebrovascular (carotid/vertebral/intracranial aneurysms) and mesenteric/iliac beds in >50% of patients, EVERY FMD patient requires ONE-TIME HEAD-TO-PELVIS CTA or MRA screening (and note her pulsatile tinnitus—classic sign of carotid/vertebral FMD!).',
    incorrectOptionExplanations: {
      '1': 'Primary stenting is AVOIDED in FMD (balloon angioplasty alone is Class IIa/I; stenting is strictly bailout only for dissection/perforation!).',
      '2': 'CORAL and ASTRAL enrolled older patients with ATHEROSCLEROTIC ostial renal artery stenosis (where routine stenting showed no benefit over OMT)—they explicitly EXCLUDED fibromuscular dysplasia!',
      '3': 'Removing a healthy viable kidney (normal 11.2 cm size, eGFR 92) for curable FMD stenosis is grossly inappropriate.',
      '4': 'Stenting is avoided in FMD, the left renal artery is normal, and warfarin is unindicated (low-dose aspirin is typically given for antiplatelet prophylaxis).'
    },
    pathophysiology: 'Non-inflammatory, non-atherosclerotic medial collagen hyperplasia creates alternating fibrous webs and microaneurysms in the mid-distal renal artery, activating juxtaglomerular renin release; simple balloon inflation disrupts the fibrous webs cleanly without leaving rigid metal inside a mobile vessel.',
    clinicalReasoning: 'Always contrast the two renal artery stenosis diseases cleanly on board exams: (1) FMD (young woman, mid-distal artery "string of beads", normal ostium) -> BALLOON ANGIOPLASTY WITHOUT STENTING (high cure rate!) + head-to-pelvis CTA/MRA screen for brain aneurysms/carotid FMD (and remember FMD link to SCAD!); (2) ATHEROSCLEROTIC RAS (older smoker/vascular patient, proximal OSTIAL plaque) -> OPTIMAL MEDICAL THERAPY first (CORAL/ASTRAL neutral!); reserve stenting ONLY for recurrent "flash" pulmonary oedema (Pickering syndrome), truly refractory HTN, or rapidly declining renal function in bilateral/solitary-kidney stenosis!',
    clinicalManagementImplications: 'Perform pressure-wire-guided renal balloon angioplasty without stenting, arrange head-to-pelvis CTA/MRA (especially given pulsatile tinnitus -> screen intracranial aneurysms and cervical FMD!), prescribe low-dose aspirin (75-100 mg daily), and monitor BP closely post-procedure.',
    examinationPearl: 'Renal Fibromuscular Dysplasia ("string-of-beads" mid-distal artery in young woman): treat with BALLOON ANGIOPLASTY WITHOUT ROUTINE STENTING + mandatory one-time head-to-pelvis CTA/MRA (screen brain aneurysms & carotid FMD); CORAL/ASTRAL applied ONLY to atherosclerotic ostial RAS!',
    commonExaminationTrap: 'Stenting a fibromuscular dysplasia renal lesion routinely, forgetting head-to-pelvis vascular screening, or applying the CORAL trial (atherosclerotic RAS) to FMD.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'ct', 'angiography', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1237',
    batchId: 'phase-7a-batch-25',
    title: 'Ventilation-Perfusion Scintigraphy Screening and Surgical Endarterectomy in CTEPH',
    category: 'Pulmonary hypertension',
    subcategory: 'Chronic thromboembolic pulmonary hypertension (CTEPH) diagnosis',
    learningObjective: 'Select ventilation-perfusion (V/Q) lung scintigraphy as the mandatory high-sensitivity screening test for CTEPH and refer operable patients for curative pulmonary endarterectomy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '57-year-old man',
    medicalHistory: 'Unprovoked acute pulmonary embolism 14 months ago treated with 6 months of apixaban. Now presents with progressive exertional dyspnoea (WHO FC III) and mild ankle oedema. A standard CT pulmonary angiogram performed at a peripheral hospital was reported as "no acute saddle or lobar pulmonary embolism".',
    clinicalExamination: 'BP 124/76 mmHg, HR 86 bpm, SpO2 94% on room air. Loud P2, mild pedal oedema, faint systolic-diastolic bruit over the right posterior lung field.',
    clinicalVignette: 'A 57-year-old man with persistent dyspnoea 14 months after an acute PE has an echocardiogram showing high probability of pulmonary hypertension (TRV 3.8 m/s, RV dilatation, flattened interventricular septum) with normal left ventricular function and normal spirometry. A community-hospital CT pulmonary angiogram reported "no acute PE". Before labelling him with idiopathic PAH, what is the single most sensitive Class I screening investigation required to exclude chronic thromboembolic pulmonary hypertension (CTEPH)?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'TRV 3.8 m/s (estimated PASP ~66 mmHg), dilated RV, normal LVEF 62% and normal LA size', abnormal: true },
      { label: 'Community CTPA Report', value: 'No acute central pulmonary embolism; subtle eccentric wall thickening/webs not commented upon', abnormal: false }
    ],
    options: [
      'Accept the normal community CTPA report as definitive exclusion of CTEPH and start empirical sildenafil for idiopathic PAH',
      'Ventilation-perfusion (V/Q) lung scintigraphy (planar or SPECT)—the Class I gold-standard screening test with 96-97% sensitivity to detect mismatched segmental/subsegmental perfusion defects—followed by expert CTEPH team evaluation (RHC + digital subtraction pulmonary angiography) for potentially CURATIVE surgical pulmonary endarterectomy (PEA) and lifelong anticoagulation',
      'Repeat D-dimer testing to rule out chronic thromboembolic disease',
      'Perform open surgical lung biopsy to diagnose organised intravascular thrombus',
      'Initiate systemic intravenous alteplase thrombolysis for 14-month-old organised thrombus'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Chronic thromboembolic pulmonary hypertension (CTEPH, Group 4 PH) is the ONLY potentially CURABLE form of pulmonary hypertension via surgical pulmonary endarterectomy (PEA)! Standard CT pulmonary angiography read outside expert PH centres misses ~30-50% of chronic organised webs, bands, and distal subsegmental occlusions (sensitivity only ~51-70%). In contrast, a Ventilation-Perfusion (V/Q) lung scan has 96-97% sensitivity (a completely NORMAL V/Q scan virtually excludes CTEPH!), making V/Q scintigraphy a mandatory Class I, Level C screening test in EVERY patient with unexplained pulmonary hypertension under ESC/ERS 2022 PH and 2024 WSPH guidelines! Once mismatched perfusion defects are identified, lifelong therapeutic anticoagulation and referral to an expert multidisciplinary CTEPH centre (for RHC, CTPA/DSA, and operability assessment for PEA vs balloon pulmonary angioplasty + riociguat) are Class I mandatory.',
    incorrectOptionExplanations: {
      '0': 'A negative standard CTPA NEVER excludes CTEPH—missing operable CTEPH and treating with PAH pills deprives the patient of curative surgical PEA (and up to 25-30% of CTEPH patients have NO recalled prior acute PE history!).',
      '2': 'D-dimer is frequently normal in chronic organised fibrotic thromboembolic webs and cannot exclude CTEPH.',
      '3': 'Open lung biopsy is unnecessary and carries high mortality in severe pulmonary hypertension.',
      '4': 'Chronic fibrotic CTEPH webs/scars are organised endothelialised connective tissue (NOT fresh fibrin clot) and do NOT respond to thrombolysis.'
    },
    pathophysiology: 'Incomplete fibrinolysis of pulmonary emboli leaves fibrotic intravascular webs, bands, and stenoses obstructing proximal/distal pulmonary arteries, triggering secondary small-vessel hypertensive arteriopathy in unobstructed lung regions and progressive RV failure.',
    clinicalReasoning: 'Memorise the exact CTEPH clinical pathway: (1) Screen ALL unexplained PH with V/Q scan (Class I; 96-97% sensitivity—normal V/Q rules out CTEPH!); (2) Lifelong anticoagulation (Class I; note VKA traditionally preferred especially in antiphospholipid syndrome, where DOACs are contraindicated!); (3) Refer ALL CTEPH patients to an expert CTEPH MDT: Operable proximal/segmental disease -> CURATIVE SURGICAL PULMONARY ENDARTERECTOMY (PEA, Class I!); Inoperable distal or persistent post-PEA PH -> RIOCIGUAT (Class I) + staged BALLOON PULMONARY ANGIOPLASTY (BPA, Class I)!',
    clinicalManagementImplications: 'Screen for antiphospholipid syndrome (aPL/lupus anticoagulant—present in ~10-20% of CTEPH and mandates VKA rather than DOAC!), restart lifelong therapeutic anticoagulation immediately upon confirming CTEPH, and refer to a national CTEPH surgical centre.',
    examinationPearl: 'Mandatory Class I screening test for CTEPH in ALL unexplained PH = Ventilation-Perfusion (V/Q) scan (96-97% sensitivity; standard CTPA misses distal chronic webs!) -> Operable CTEPH is CURABLE by surgical Pulmonary Endarterectomy (PEA)!',
    commonExaminationTrap: 'Accepting a "no acute PE" community CTPA report to rule out CTEPH instead of ordering a V/Q scan, or using DOACs in CTEPH with antiphospholipid syndrome.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['qbank', 'haemodynamics', 'ct', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1238',
    batchId: 'phase-7a-batch-25',
    title: 'Screening and Anticoagulation Pitfalls in Systemic Sclerosis-Associated PAH',
    category: 'Pulmonary hypertension',
    subcategory: 'Connective tissue disease-associated PAH (SSc-PAH)',
    learningObjective: 'Apply annual screening (DETECT algorithm) in systemic sclerosis and recognise key therapeutic distinctions of SSc-PAH including upfront dual therapy, no CCB vasoreactivity testing, and avoidance of routine warfarin.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '59-year-old woman',
    medicalHistory: '8-year history of limited cutaneous systemic sclerosis (anti-centromere positive, Raynaud phenomenon, telangiectasias, oesophageal dysmotility, and prior gastric antral vascular ectasia [GAVE]). Annual pulmonary function tests show preserved FVC (92% predicted) with a progressive drop in DLCO from 74% to 52% predicted (FVC%/DLCO% ratio = 1.77) and rising NT-proBNP (680 ng/L).',
    clinicalExamination: 'BP 118/72 mmHg, HR 82 bpm, SpO2 96% on air. Sclerodactyly, facial telangiectasias, accentuated P2.',
    clinicalVignette: 'A 59-year-old woman with limited cutaneous systemic sclerosis (anti-centromere positive, FVC/DLCO ratio 1.77, elevated NT-proBNP) is flagged by the DETECT algorithm for right heart catheterisation, which confirms newly diagnosed SSc-associated PAH (mPAP 36 mmHg, PAWP 9 mmHg, PVR 6.2 Wood units, cardiac index 2.4 L/min/m2, WHO Functional Class II-III, intermediate risk). High-resolution chest CT shows NO significant interstitial lung disease. Which management plan is most consistent with ESC/ERS 2022 PH and 2024 WSPH guidelines?',
    investigations: [
      { label: 'PFTs & HRCT', value: 'FVC 92%, DLCO 52% (FVC%/DLCO% ratio = 1.77 >1.6); HRCT shows no significant ILD', abnormal: true },
      { label: 'Right Heart Catheterisation', value: 'mPAP 36 mmHg, PAWP 9 mmHg, PVR 6.2 Wood units, CI 2.4 L/min/m2 (confirmed Group 1 SSc-PAH)', abnormal: true }
    ],
    options: [
      'Perform acute nitric oxide vasoreactivity testing and start high-dose nifedipine monotherapy',
      'Initiate empirical lifelong warfarin targeting INR 2.5-3.5 as Class I mortality-reducing therapy in SSc-PAH',
      'Initiate upfront dual oral PAH combination therapy (endothelin receptor antagonist plus PDE-5 inhibitor, e.g., macitentan/ambrisentan plus tadalafil/sildenafil), AVOID routine empirical anticoagulation (higher GI bleeding and worse survival in SSc-PAH), and monitor closely with 3-4 month multiparametric risk reassessment',
      'Start high-dose oral cyclophosphamide and prednisolone 1 mg/kg/day because SSc-PAH responds dramatically to immunosuppression like lupus PAH',
      'Defer all PAH-targeted therapy until mPAP exceeds 50 mmHg and RV failure develops'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Systemic sclerosis carries a ~10-12% lifetime risk of PAH—the leading cause of death in SSc—making annual systematic screening (echocardiography, PFTs tracking disproportionate DLCO fall [FVC%/DLCO% >1.6], NT-proBNP, and the two-step DETECT algorithm) a Class I recommendation! Once RHC confirms SSc-PAH (intermediate/low-risk without cardiopulmonary comorbidities), upfront DUAL ORAL COMBINATION therapy (ERA + PDE-5i, per AMBITION SSc subgroup!) is Class I recommended. Crucially, unlike IPAH or SLE-PAH, remember three classic SSc-PAH exam distinctions: (1) Routine anticoagulation (warfarin) is AVOIDED (Class III / not recommended in ESC/ERS 2022) because registry data (COMPERA/REVEAL) showed NO benefit and WORSE survival + high GI haemorrhage risk from scleroderma GAVE/telangiectasias!; (2) Vasoreactivity testing for CCBs is NOT indicated (<1% long-term responders); (3) Immunosuppression does NOT reverse fibrotic SSc-PAH (unlike inflammatory SLE-PAH or MCTD-PAH!) AND high-dose steroids risk scleroderma renal crisis!',
    incorrectOptionExplanations: {
      '0': 'Long-term CCB responsiveness occurs in <1% of SSc-PAH patients; acute vasoreactivity testing for CCB selection is NOT recommended in connective tissue disease PAH.',
      '1': 'In both COMPERA and REVEAL registries, warfarin anticoagulation in SSc-PAH was associated with HIGHER bleeding (especially GI GAVE bleeding) and WORSE survival compared with no anticoagulation (ESC/ERS 2022 advises AGAINST routine anticoagulation in SSc-PAH!).',
      '3': 'Immunosuppression improves inflammatory SLE-PAH and MCTD-PAH, NOT fibrotic SSc-PAH—and high-dose prednisolone (>15 mg/day) is notorious for precipitating life-threatening SCLERODERMA RENAL CRISIS!',
      '4': 'SSc-PAH progresses rapidly with poorer RV adaptation than IPAH; early detection (DETECT) and immediate upfront dual oral combination therapy significantly improve survival.'
    },
    pathophysiology: 'Microvascular endothelial injury and obliterative intimal fibrosis in limited cutaneous SSc (especially anti-centromere positive with long disease duration) selectively drop pulmonary capillary diffusing capacity (isolated DLCO decline with preserved FVC -> FVC%/DLCO% >1.6) well before overt RV failure.',
    clinicalReasoning: 'Keep the two CTD-PAH twins clearly separated for specialist boards: (1) SSc-PAH = fibrotic arteriopathy -> Annual DETECT screening (FVC/DLCO >1.6), upfront ERA + PDE-5i, NO routine warfarin (GI GAVE bleed/worse survival!), NO CCB vasoreactivity testing, NO high-dose steroids (scleroderma renal crisis!); (2) SLE / MCTD-PAH = inflammatory vasculitis -> responds to IMMUNOSUPPRESSION (cyclophosphamide + steroids) IN ADDITION to PAH vasodilators!',
    clinicalManagementImplications: 'Initiate upfront dual oral ERA + PDE-5i (e.g., ambrisentan + tadalafil or macitentan + tadalafil), maintain close 3-4 month ESC/ERS 4-strata risk follow-up (escalating to prostacyclin/sotatercept if low-risk status is not achieved), and screen carefully for occult HFpEF/diastolic dysfunction or early ILD.',
    examinationPearl: 'SSc-PAH: Annual DETECT screening (isolated falling DLCO -> FVC%/DLCO% >1.6) -> Upfront dual oral ERA + PDE-5i; AVOID routine warfarin (worse survival + GAVE bleeding!), AVOID high-dose steroids (scleroderma renal crisis!), and NO CCB vasoreactivity testing!',
    commonExaminationTrap: 'Prescribing routine warfarin or high-dose corticosteroids in systemic sclerosis PAH (confusing SSc-PAH with SLE-PAH or outdated IPAH anticoagulation habits).',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'haemodynamics', 'echo', 'guidelines']
  })
];
