import type { CardiologyEchoQuestionRecord } from '../../src/types/echoQuestions.ts';
import { buildEchoPilotQuestionRecord } from './echoPilotQuestionHelpers.ts';

/**
 * PHASE 4D — DOMAIN A (PART 1): AUTHENTIC CLINICAL VIDEO INTERPRETATION QUESTIONS
 * Cases 001–010 (20 items: cardio_echo_q_001 .. cardio_echo_q_020)
 *
 * HONESTY RULE:
 * - Visual-frame-dependent items (odd IDs) are marked `incomplete_template` pending
 *   specialist frame inspection because the authoring environment cannot visually
 *   inspect raw video frames and all 19 pilot videos lack verified calibration.
 * - Source-metadata / view-protocol / management items (even IDs) are marked
 *   `complete_draft` (still unpublished, still requiring specialist review &
 *   dual-publication of the linked echo case before learner release).
 */
export const ECHO_PILOT_DOMAIN_A_PART1_QUESTIONS: CardiologyEchoQuestionRecord[] = [
  // CASE 001 — PSAX Papillary Muscle (Cotrim 2007 resting baseline in CTEPH)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_001',
    learnerSafeCode: 'ECHO-Q-001',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: 'PSAX Papillary Muscle Level: Baseline Circular LV Geometry and Mid-Ventricular Landmarks',
    linkedEchoCaseId: 'echo_case_pilot_001',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually confirm parasternal short-axis papillary-muscle plane quality, circular resting LV septal curvature, and absence of resting D-shaping before moving from incomplete_template to complete_draft.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Echocardiography principles',
    subcategory: 'Parasternal short-axis papillary muscle anatomy',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '56-year-old female with prior pulmonary embolism',
    medicalHistory: 'Evaluated at rest for exertional dyspnoea before exercise stress echocardiography.',
    clinicalExamination: 'BP 122/76 mmHg, HR 70 bpm, resting SpO2 97% on room air.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'PSAX — Papillary muscle (2D TTE cine loop)' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop' },
    ],
    clinicalVignette:
      'Review this resting parasternal short-axis (PSAX) mid-ventricular cine loop acquired in a 56-year-old woman undergoing baseline echocardiography prior to stress evaluation for exertional dyspnoea. Which anatomical and geometric feature is specifically assessed at this exact short-axis plane to detect right ventricular pressure versus volume overload?',
    options: [
      'Mid-LV circular geometry, anterolateral and posteromedial papillary muscles, and interventricular septal curvature across systole and diastole',
      'Direct planimetry of the mitral valve leaflet-tip orifice area in diastole',
      'Tricuspid versus bicuspid aortic valve cusp opening morphology',
      'Inferior vena cava diameter and inspiratory sniff collapsibility',
      'Holodiastolic flow reversal in the proximal descending thoracic aorta',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: The PSAX papillary muscle plane displays the 6 mid-LV segments, both papillary muscles, and interventricular septal curvature—enabling assessment of circular LV geometry versus systolic (RV pressure overload) or diastolic (RV volume overload) D-shaped septal flattening.',
      'Incorrect: Direct mitral valve planimetry must be performed more basally at the PSAX mitral leaflet-tip level, not at the papillary muscle level.',
      'Incorrect: Aortic valve cusp morphology is assessed at the basal PSAX great vessels/aortic valve plane.',
      'Incorrect: IVC calibre and collapse require the subcostal IVC window.',
      'Incorrect: Descending thoracic aortic diastolic flow reversal is evaluated from the suprasternal notch window.',
    ],
    correctAnswerExplanation:
      'The parasternal short-axis papillary muscle view visualises the six mid-ventricular LV segments (anterior, anteroseptal, inferoseptal, inferior, inferolateral, anterolateral), both papillary muscles, and the crescentic right ventricle. Evaluating septal curvature across the cardiac cycle detects systolic D-shaping (RV pressure overload) versus predominantly diastolic D-shaping (RV volume overload) and provides the baseline comparator before exercise provocation.',
    pathophysiology:
      'Under normal resting trans-septal pressure gradients (LV pressure > RV pressure throughout the cycle), the interventricular septum bows convexly into the RV, preserving a circular LV cross-section (eccentricity index ≈ 1.0).',
    diagnosticReasoningPathway:
      'Step 1: Identify PSAX papillary muscle plane by paired anterolateral and posteromedial papillary muscles. Step 2: Assess resting septal curvature and regional thickening. Step 3: Compare resting circularity against stress/exercise images when evaluating latent PH.',
    clinicalManagementImplications:
      'Normal resting PSAX septal curvature does not exclude exercise-induced pulmonary hypertension or chronic thromboembolic pulmonary disease (CTEPD); provocation imaging is needed when exertional symptoms persist.',
    examinationPearl:
      'Systolic D-shaping = RV pressure overload (PH, acute PE, PS); isolated diastolic D-shaping with systolic re-rounding = RV volume overload (ASD, severe TR/PR).',
    commonExaminationTrap:
      'Mistaking an obliquely sliced oval PSAX plane for true septal flattening, or attempting mitral orifice planimetry at the papillary muscle level.',
    guidelineComparisonNotes:
      'ASE/EACVI 2015 Chamber Quantification and ASE 2025 Right Heart guidelines endorse the PSAX papillary muscle plane for LV eccentricity index measurement (EI >1.1 abnormal).',
    limitationsOfSingleViewOrData:
      'A single resting uncalibrated 2D PSAX loop cannot quantify pulmonary artery pressures, RV longitudinal function (TAPSE/S′), or exercise-provoked RV dilatation.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'ase-2025-right-heart-ph'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_002',
    learnerSafeCode: 'ECHO-Q-002',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'Normal Resting PSAX in Persistent Dyspnoea After Pulmonary Embolism: CTEPH Diagnostic Strategy',
    linkedEchoCaseId: 'echo_case_pilot_001',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm resting PSAX video visual clarity and suitability as the resting baseline counterpart to Case 017 prior to publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Pulmonary hypertension',
    subcategory: 'Post-PE dyspnoea and CTEPH screening',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '56-year-old female with prior pulmonary embolism',
    medicalHistory: 'Completed 6 months of anticoagulation after acute PE; persistent NYHA II–III exertional dyspnoea despite unremarkable resting PSAX LV morphology.',
    clinicalExamination: 'BP 120/74 mmHg, HR 72 bpm, resting SpO2 97%, clear lungs.',
    investigations: [
      { parameter: 'Resting TTE View', siValue: 'PSAX — Papillary muscle (unremarkable resting morphology)' },
      { parameter: 'Resting BNP', siValue: 'Mildly elevated' },
    ],
    clinicalVignette:
      'A 56-year-old woman with prior acute pulmonary embolism reports persistent exertional dyspnoea 6 months after anticoagulation despite an unremarkable resting PSAX mid-ventricular view. Alongside completing a full multiparametric resting right-heart TTE (TR velocity, RV-focused A4C, RVOT Doppler), which diagnostic investigation is the recommended first-line screening modality to exclude chronic thromboembolic pulmonary hypertension (CTEPH)?',
    options: [
      'Stop anticoagulation immediately because normal resting PSAX rules out chronic thromboembolic disease',
      'Ventilation–perfusion (V/Q) lung scintigraphy combined with complete resting/stress right-heart echocardiographic assessment and referral to a PH/CTEPH centre if mismatched defects are present',
      'High-dose dobutamine stress echocardiography to assess inferior wall viability',
      'Coronary artery calcium scoring alone',
      '24-hour Holter ECG monitoring as the sole follow-up test',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Normal resting mid-LV PSAX geometry never excludes early CTEPH or chronic thromboembolic pulmonary disease (CTEPD) without resting PH.',
      'Correct: Per 2022 ESC/ERS PH Guidelines, V/Q scintigraphy is the first-line screening test for CTEPH (sensitivity ~96–97%, superior to routine CTPA for distal segmental webs) and should be paired with full right-heart TTE and exercise haemodynamic evaluation when exertional dyspnoea persists.',
      'Incorrect: Dobutamine stress echo evaluates ischaemia/viability or classical LF-LG AS, not CTEPH screening.',
      'Incorrect: Coronary calcium scoring does not evaluate pulmonary vascular perfusion defects.',
      'Incorrect: Arrhythmia monitoring does not investigate persistent post-PE pulmonary vascular obstruction.',
    ],
    correctAnswerExplanation:
      'Persistent dyspnoea after acute PE warrants systematic screening for CTEPH/CTEPD even when resting mid-LV short-axis geometry looks unremarkable. The 2022 ESC/ERS PH Guidelines designate ventilation–perfusion (V/Q) scintigraphy as the imaging modality of choice to rule out CTEPH (Class I), alongside a full multiparametric TTE (TR peak velocity, RV/LV ratio, RVOT acceleration time/notching, TAPSE/sPAP) and referral to a multidisciplinary CTEPH team if mismatched perfusion defects are identified.',
    pathophysiology:
      'Organised fibrotic intravascular thrombi reduce pulmonary vascular compliance and recruitable capillary bed; early in the disease course, resting RV pressure may be near-normal while exercise cardiac output surge unmasks steep pulmonary pressure rise and RV dilatation.',
    diagnosticReasoningPathway:
      'Step 1: Recognise persistent post-PE exertional dyspnoea red flag. Step 2: Note limitation of resting PSAX alone. Step 3: Apply 2022 ESC/ERS PH pathway → complete TTE + V/Q scan (Class I) → PH/CTEPH centre.',
    clinicalManagementImplications:
      'Early detection of operable CTEPH enables potentially curative pulmonary endarterectomy (PEA) or balloon pulmonary angioplasty (BPA).',
    examinationPearl:
      'V/Q scintigraphy remains superior to routine CTPA for excluding distal CTEPH (negative predictive value >98% when normal).',
    commonExaminationTrap:
      'Relying on a normal resting PSAX view or a negative routine CTPA to rule out CTEPH in a persistently dyspnoeic post-PE patient.',
    guidelineComparisonNotes:
      'Both 2022 ESC/ERS PH Guidelines and ASE 2025 Right Heart Guidelines highlight exercise RV stress and V/Q screening in suspected post-PE pulmonary vascular disease.',
    limitationsOfSingleViewOrData:
      'Resting 2D PSAX alone omits apical TR Doppler, RV-focused longitudinal strain, and exercise haemodynamic reserve.',
    guidelineIds: ['esc-ers-2022-ph', 'ase-2025-right-heart-ph'],
  }),

  // CASE 002 — A4C 3D Echo (Pratali 2010 3D stress echo baseline A4C)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_003',
    learnerSafeCode: 'ECHO-Q-003',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Standard views and anatomy',
    title: 'Apical 4-Chamber 3D/Multi-Plane Acquisition: Eliminating Apical Foreshortening',
    linkedEchoCaseId: 'echo_case_pilot_002',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually confirm 3D apical 4-chamber full-volume display orientation, endocardial border definition, and absence of stitch artefact before converting to complete_draft.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Echocardiography principles',
    subcategory: '3D echocardiography and apical foreshortening',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '61-year-old male undergoing baseline stress imaging',
    medicalHistory: 'Evaluation for exertional chest discomfort; good apical acoustic window.',
    clinicalExamination: 'BP 128/78 mmHg, HR 66 bpm, sinus rhythm.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Apical 4-Chamber (3D Echo cine loop)' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop' },
    ],
    clinicalVignette:
      'Inspect this baseline apical 4-chamber 3D echocardiography cine loop acquired prior to stress evaluation. Compared with conventional 2D biplane Simpson tracing, what is the principal geometric advantage of real-time 3D full-volume LV quantification when acoustic image quality is adequate?',
    options: [
      'It replaces the need for ECG gating during multi-beat full-volume acquisition',
      'It achieves higher temporal frame rates (>150 Hz) than 2D greyscale imaging',
      'It avoids apical foreshortening and geometric symmetry assumptions by capturing the true 3D endocardial shell across the entire ventricle',
      'It eliminates the need for acoustic windows through the ribs or lung tissue',
      'It automatically calculates invasive left ventricular end-diastolic pressure without Doppler',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Multi-beat 3D acquisitions rely critically on regular ECG gating; arrhythmias cause stitch artefacts.',
      'Incorrect: 3D echocardiography typically has *lower* temporal and spatial resolution than focused 2D imaging.',
      'Correct: 3D full-volume echocardiography directly measures the true LV cavity without relying on prolate-ellipsoid geometric assumptions or suffering from 2D apical foreshortening, yielding superior accuracy and test–retest reproducibility compared with 2D Simpson volumes against cardiac MRI.',
      'Incorrect: 3D ultrasound still requires a good transthoracic acoustic window.',
      'Incorrect: 3D volumetric imaging assesses cavity volumes and systolic synchrony, not direct LVEDP.',
    ],
    correctAnswerExplanation:
      'Because 3D echocardiography acquires a pyramidal volume encompassing the entire left ventricle, post-acquisition plane alignment ensures the true anatomical apex is captured—eliminating 2D apical foreshortening and geometric assumptions required by biplane Simpson or Teichholz methods. ASE/EACVI 2015 Chamber Quantification recommends 3D LV volumes and LVEF in experienced laboratories with adequate acoustic windows, particularly for serial LVEF tracking (e.g. cardio-oncology).',
    pathophysiology:
      '2D apical foreshortening cuts tangentially through the anterior or inferior wall rather than the true apex, artificially underestimating LV end-diastolic volume and frequently overestimating LVEF.',
    diagnosticReasoningPathway:
      'Step 1: Recognise 3D apical acquisition. Step 2: Recall core strengths (no geometric assumption, avoids foreshortening, better reproducibility vs CMR) and trade-offs (lower temporal/spatial resolution, breath-hold/rhythm stitch artefacts).',
    clinicalManagementImplications:
      '3D LVEF reduces inter-observer variability for critical threshold decisions such as cardio-oncology CTRCD, ICD eligibility, and valvular intervention timing.',
    examinationPearl:
      '3D echo vs 2D echo: 3D wins on accuracy/reproducibility of volumes & LVEF (closest to CMR); 2D wins on temporal and spatial resolution.',
    commonExaminationTrap:
      'Assuming 3D echocardiography has higher frame rates than 2D or works reliably without ECG gating in irregular atrial fibrillation.',
    guidelineComparisonNotes:
      'ASE/EACVI 2015 Chamber Quantification and 2022 ESC Cardio-Oncology Guidelines both name 3D echocardiography as the preferred echocardiographic modality for serial LVEF quantification when feasible.',
    limitationsOfSingleViewOrData:
      'Poor acoustic windows, tachycardia, inability to breath-hold, or irregular rhythms degrade 3D volume rate and endocardial tracking.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'esc-2022-cardio-oncology'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_004',
    learnerSafeCode: 'ECHO-Q-004',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: '3D Stress Echocardiography Protocol: Temporal Resolution, Contrast Use and Ischaemia Detection',
    linkedEchoCaseId: 'echo_case_pilot_002',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm baseline 3D A4C loop quality before approving for learner practice.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Chronic coronary syndromes',
    subcategory: '3D stress echocardiography protocol',
    difficulty: 'Advanced',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '61-year-old male with exertional chest pain',
    medicalHistory: 'Intermediate pre-test likelihood of obstructive CAD; undergoing stress echocardiography.',
    clinicalExamination: 'BP 130/78 mmHg, HR 64 bpm, normal cardiac exam.',
    investigations: [
      { parameter: 'Baseline Modality', siValue: '3D Apical 4-Chamber Echo' },
      { parameter: 'Endocardial Visibility', siValue: '2 contiguous anterior/lateral segments suboptimal at peak HR' },
    ],
    clinicalVignette:
      'During a stress echocardiography study initiated with a 3D apical 4-chamber baseline loop, heart rate rises to 145 bpm at peak stress and endocardial border definition becomes suboptimal in two contiguous lateral segments. According to the 2020 ASE Stress Echocardiography Guidelines, what is the most appropriate technical optimisation?',
    options: [
      'Abort the stress test immediately and classify the result as negative for ischaemia',
      'Increase mechanical index (MI >1.2) during contrast administration to brighten the cavity',
      'Rely exclusively on single-lead ECG ST-segment shifts and ignore regional wall motion',
      'Administer an intravenous ultrasound enhancing agent (microbubble contrast) with low-MI imaging and/or switch to high-frame-rate 2D multi-plane views to preserve diagnostic endocardial delineation',
      'Switch to M-mode Teichholz shortening across the basal septum alone',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: A non-diagnostic study with unvisualised segments cannot be reported as negative for ischaemia.',
      'Incorrect: High mechanical index (>1.0) destroys microbubbles and causes swirling artefact; contrast imaging requires a low MI (typically 0.1–0.3).',
      'Incorrect: Wall motion abnormality detection is the cornerstone of stress echocardiography, with far higher sensitivity and specificity than exercise ECG alone.',
      'Correct: Per 2020 ASE Stress Echo Guidelines, whenever ≥2 contiguous LV segments are inadequately visualised at rest or stress, intravenous ultrasound enhancing agent (contrast) at low mechanical index is indicated (Class I), and high-frame-rate 2D imaging avoids 3D volume-rate drop at peak tachycardia.',
      'Incorrect: Basal M-mode samples only 2 segments and misses distal/apical and lateral ischaemia.',
    ],
    correctAnswerExplanation:
      'At peak stress heart rates, 3D full-volume temporal resolution (volumes per second) often drops below the frame rate needed to catch brief tardokinesis, and chest excursion degrades lateral endocardial borders. The 2020 ASE Stress Echocardiography Guidelines strongly recommend intravenous ultrasound enhancing agents (UEA/contrast) using contrast-specific low-MI presets whenever ≥2 contiguous LV segments are poorly defined, improving diagnostic accuracy and inter-reader agreement.',
    pathophysiology:
      'Demand ischaemia impairs subendocardial thickening early during peak tachycardia; inadequate frame rate or poor endocardial delineation masks subtle regional hypokinesis (false-negative stress echo).',
    diagnosticReasoningPathway:
      'Step 1: Identify ≥2 contiguous poorly visualised segments at peak stress. Step 2: Apply ASE Class I contrast/UEA rule with low MI. Step 3: Maintain adequate temporal resolution (>30–40 fps in 2D / optimised volume rate).',
    clinicalManagementImplications:
      'Optimising peak-stress endocardial visualisation prevents missed high-risk multivessel CAD and avoids unnecessary repeat radiation-based testing.',
    examinationPearl:
      'ASE threshold for ultrasound enhancing agent (contrast): ≥2 contiguous poorly visualised LV myocardial segments at rest or stress (use LOW mechanical index, ~0.1–0.3).',
    commonExaminationTrap:
      'Using high mechanical index with microbubble contrast (which bursts bubbles and causes apical swirling) or calling a suboptimal stress study "normal".',
    guidelineComparisonNotes:
      '2020 ASE Stress Echo Guidelines and 2024 ESC Chronic Coronary Syndromes Guidelines endorse stress echo with UEA enhancement as a high-accuracy, radiation-free functional test for obstructive CAD.',
    limitationsOfSingleViewOrData:
      'Single-view resting 3D acquisition cannot assess inducible ischaemia without matched stress-phase multi-view comparison.',
    guidelineIds: ['ase-2020-stress-echo', 'esc-2024-ccs'],
  }),

  // CASE 003 — A4C Colour TDI (Knebel 2008 Colour TDI septum)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_005',
    learnerSafeCode: 'ECHO-Q-005',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Colour Tissue Doppler Imaging (TDI) in Apical 4-Chamber: Colour vs Pulsed-Wave Velocity Differences',
    linkedEchoCaseId: 'echo_case_pilot_003',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually verify colour TDI septal overlay alignment, colour map polarity (red toward / blue away), and absence of aliasing before converting to complete_draft.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Echocardiography principles',
    subcategory: 'Tissue Doppler imaging physics and interpretation',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '59-year-old male undergoing diastolic evaluation',
    medicalHistory: 'Hypertension and exertional dyspnoea; evaluation of septal longitudinal motion.',
    clinicalExamination: 'BP 136/82 mmHg, HR 68 bpm, sinus rhythm.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Apical 4-Chamber (Colour Tissue Doppler cine loop)' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop' },
    ],
    clinicalVignette:
      'Review this apical 4-chamber Colour Tissue Doppler Imaging (TDI) cine loop focused on the interventricular septum. When comparing Colour TDI myocardial velocities against standard spectral Pulsed-Wave (PW) TDI velocities used in ASE/EACVI diastolic cutoffs (e.g., septal e′ <7 cm/s), which technical principle must be respected?',
    options: [
      'Colour TDI and PW TDI yield identical peak velocities and can be substituted interchangeably in E/e′ calculations',
      'Colour TDI systematically reads 20–30% higher than PW TDI because it captures outer modal envelope peaks',
      'Colour TDI is completely independent of ultrasound beam-to-motion Doppler insonation angle',
      'Colour TDI measures blood flow velocity across the mitral orifice rather than low-velocity myocardial tissue motion',
      'Colour TDI measures mean autocorrelation velocities (typically ~20% lower than spectral PW TDI peak modal velocities), so standard E/e′ cutoffs require spectral PW TDI and beam alignment <20°',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: Substituting Colour TDI e′ directly into standard PW TDI E/e′ formulas artificially inflates E/e′ by ~20–25%!',
      'Incorrect: Colour TDI reads *lower* (mean velocity), NOT higher, than spectral PW TDI (peak modal velocity).',
      'Incorrect: Like all Doppler techniques, TDI is strictly angle-dependent (cosine θ error underestimates velocity if angle >20°).',
      'Incorrect: TDI applies a low-pass / high-amplitude filter to display high-amplitude, low-velocity myocardium (<20 cm/s) while suppressing fast blood flow.',
      'Correct: Colour TDI computes mean myocardial velocity via autocorrelation (reading ~20% lower than spectral PW TDI peak modal velocity); ASE 2025 E/e′ and e′ thresholds (septal <7 cm/s, lateral <10 cm/s) are validated strictly for spectral PW TDI with angle <20°.',
    ],
    correctAnswerExplanation:
      'Tissue Doppler Imaging filters out high-velocity, low-amplitude blood flow to track low-velocity, high-amplitude myocardial motion. While Colour TDI enables simultaneous multi-segment offline velocity/dyssynchrony comparison, it reports *mean* velocities (~20% lower than spectral PW TDI peak velocities). Therefore, standard diastolic e′ and E/e′ cutoffs must ALWAYS be measured with spectral PW TDI aligned within <20° of longitudinal annular motion.',
    pathophysiology:
      'Early diastolic mitral annular lengthening velocity (e′) reflects active LV myocardial relaxation and restoring forces; as relaxation slows, septal and lateral e′ decline.',
    diagnosticReasoningPathway:
      'Step 1: Identify Colour TDI modality (myocardial colour encoding rather than cavity blood flow). Step 2: Recall Colour TDI = mean velocity (~20% lower than PW TDI). Step 3: Enforce PW TDI for clinical E/e′ cutoffs and angle <20°.',
    clinicalManagementImplications:
      'Mixing Colour TDI e′ values with PW TDI diagnostic thresholds leads to systematic false-positive diagnoses of elevated LV filling pressures and HFpEF.',
    examinationPearl:
      'Colour TDI = Mean velocity (~20% lower than PW TDI); PW TDI = Peak modal velocity (required for ASE e′ and E/e′ reference cutoffs). Both require <20° Doppler alignment.',
    commonExaminationTrap:
      'Plugging Colour TDI e′ velocities into the PW TDI E/e′ >14 formula, or assuming TDI is angle-independent like speckle-tracking strain.',
    guidelineComparisonNotes:
      'ASE 2025 Diastolic Function Update specifies spectral PW TDI at septal and lateral mitral annuli (scale ~20 cm/s, sweep speed 50–100 mm/s, minimal gain) for e′ quantification.',
    limitationsOfSingleViewOrData:
      'An uncalibrated qualitative Colour TDI loop demonstrates regional motion timing and polarity but cannot produce clinical cm/s diagnostic numbers.',
    guidelineIds: ['ase-2025-diastolic-function', 'ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_006',
    learnerSafeCode: 'ECHO-Q-006',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Septal vs Lateral Mitral Annular TDI e′: Recognising Annulus Reversus in Constrictive Pericarditis',
    linkedEchoCaseId: 'echo_case_pilot_003',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm colour TDI septal loop clarity prior to publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Annulus reversus and constrictive vs restrictive differentiation',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '62-year-old male with right-sided volume overload',
    medicalHistory: 'Prior cardiac surgery 4 years ago; progressive ascites, elevated JVP with Kussmaul sign, preserved LVEF.',
    clinicalExamination: 'BP 112/72 mmHg, HR 82 bpm, pericardial knock, peripheral oedema.',
    investigations: [
      { parameter: 'Septal PW TDI e′', siValue: '12.5 cm/s (preserved / exaggerated)' },
      { parameter: 'Lateral PW TDI e′', siValue: '7.5 cm/s (tethered)' },
      { parameter: 'Hepatic Vein PW Doppler', siValue: 'Prominent expiratory diastolic flow reversal' },
    ],
    clinicalVignette:
      'In a 62-year-old man with prior cardiac surgery and severe right-sided congestion, apical 4-chamber Tissue Doppler evaluation of the septum and lateral wall reveals a preserved/exaggerated septal e′ of 12.5 cm/s that exceeds the tethered lateral e′ of 7.5 cm/s (septal e′ > lateral e′), accompanied by ventricular septal bounce and expiratory hepatic vein diastolic flow reversal. What physiological sign is demonstrated and what diagnosis does it strongly favour?',
    options: [
      'Annulus reversus (and annulus paradoxus) — strongly favours constrictive pericarditis over restrictive cardiomyopathy',
      'Normal physiological septal-to-lateral velocity gradient seen in healthy adults',
      'Classic restrictive cardiac amyloidosis pattern characterised by universally elevated e′ velocities',
      'Severe lateral mitral annular calcification invalidating septal TDI assessment',
      'Acute anterior myocardial infarction causing compensatory lateral hyperkinesis',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: Normally lateral e′ exceeds septal e′; in constrictive pericarditis, rigid pericardial adherence tethers the lateral annulus while the untethered interventricular septum exhibits exaggerated longitudinal excursion (septal e′ ≥8–9 cm/s and > lateral e′ = "annulus reversus"), differentiating constriction from restrictive cardiomyopathy (where both septal and lateral e′ are severely depressed, <6–7 cm/s).',
      'Incorrect: In healthy adults, lateral e′ is *higher* than septal e′ (normal lateral ≥10 cm/s vs septal ≥7 cm/s).',
      'Incorrect: Cardiac amyloidosis / restrictive cardiomyopathy causes severely *depressed* septal and lateral e′ velocities (often <5 cm/s).',
      'Incorrect: Lateral MAC reduces lateral e′ but does not explain ventricular septal bounce and expiratory hepatic vein diastolic flow reversal.',
      'Incorrect: Anterior MI would depress (not exaggerate) septal e′.',
    ],
    correctAnswerExplanation:
      'Normally, lateral mitral annular e′ exceeds septal e′. In constrictive pericarditis, fibrous/calcific pericardial encasement tethers the lateral LV wall while leaving the interventricular septum free to move longitudinally—producing preserved or supernormal septal e′ (≥8–9 cm/s) that exceeds lateral e′ ("annulus reversus"), alongside an inverse relationship between E/e′ and filling pressure ("annulus paradoxus"). Together with respiration-related ventricular septal shift and expiratory hepatic vein diastolic flow reversal, this establishes constrictive pericarditis (Mayo Clinic criteria; 2025 ESC Myo-Pericardial Guidelines).',
    pathophysiology:
      'Rigid pericardial constraint prevents lateral expansion and isolates intracardiac chambers from intrathoracic pressure swings, driving ventricular interdependence and exaggerated longitudinal septal recoil.',
    diagnosticReasoningPathway:
      'Step 1: Compare septal e′ (12.5 cm/s) vs lateral e′ (7.5 cm/s) → reversed ratio (annulus reversus). Step 2: Confirm Mayo criteria (septal shift + septal e′ ≥9 cm/s + expiratory hepatic vein reversal). Step 3: Differentiate constriction from restriction.',
    clinicalManagementImplications:
      'Distinguishing constrictive pericarditis (potentially curable via anti-inflammatory therapy if transient/effusive-constrictive, or surgical pericardiectomy if chronic) from restrictive cardiomyopathy prevents misdirected therapy.',
    examinationPearl:
      'Mayo Clinic echocardiographic criteria for constrictive pericarditis: respirophasic ventricular septal shift PLUS EITHER preserved/elevated medial e′ (≥9 cm/s) OR hepatic vein expiratory diastolic reversal ratio ≥0.79.',
    commonExaminationTrap:
      'Using E/e′ to estimate left atrial pressure in constrictive pericarditis (invalid because of annulus paradoxus).',
    guidelineComparisonNotes:
      'Both 2025 ESC Myocarditis & Pericardial Disease Guidelines and ASE 2025 Diastolic Function Update highlight annulus reversus and warn against using E/e′ for filling pressures in constriction.',
    limitationsOfSingleViewOrData:
      'Full constriction workup requires respirometry-synchronised mitral/tricuspid inflow PW Doppler, subcostal hepatic vein Doppler, and cardiac MRI/CT to evaluate pericardial inflammation and calcification.',
    guidelineIds: ['esc-2025-myo-peri', 'ase-2025-diastolic-function'],
  }),

  // CASE 004 — A4C 2D Strain (Schattke 2010 control RV 2D strain)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_007',
    learnerSafeCode: 'ECHO-Q-007',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'RV-Focused Apical 4-Chamber 2D Speckle-Tracking Strain: Free-Wall vs Six-Segment Convention',
    linkedEchoCaseId: 'echo_case_pilot_004',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually verify apical 4-chamber RV speckle-tracking overlay, segment placement on RV free wall, and tracking fidelity before promoting from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Echocardiography principles',
    subcategory: 'Right ventricular 2D speckle-tracking strain',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '49-year-old healthy control subject',
    medicalHistory: 'Reference baseline RV deformation study using apical 4-chamber 2D speckle-tracking.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm, normal cardiovascular examination.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Apical 4-Chamber (2D Speckle-Tracking Strain cine loop)' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop (no automated speckle-tracking performed in browser)' },
    ],
    clinicalVignette:
      'Inspect this apical 4-chamber 2D speckle-tracking right ventricular strain cine loop. According to the EACVI/ASE Strain Standardization Task Force and 2025 ASE Right Heart Guidelines, which RV strain parameter is preferred for clinical reporting and what is its generally accepted lower limit of normal magnitude?',
    options: [
      'RV global 6-segment strain (including the interventricular septum), with normal magnitude ≥12%',
      'RV free-wall longitudinal strain (3-segment basal/mid/apical free wall, excluding the septum), with normal magnitude ≥20% (i.e. ≤ −20%)',
      'RV circumferential strain from the parasternal long-axis view, with normal magnitude ≥35%',
      'RV radial thickening strain from the subcostal IVC view, with normal magnitude ≥10%',
      'RV systolic lengthening strain expressed strictly as a positive value > +20%',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Including the interventricular septum dilutes RV-specific mechanics with LV septal contribution; RV free-wall longitudinal strain (RVFWLS) is preferred, and 12% is severely abnormal.',
      'Correct: EACVI/ASE Strain Standardization and ASE 2025 Right Heart Guidelines recommend reporting 3-segment RV free-wall longitudinal strain (RVFWLS) from an RV-focused A4C view, with values less negative than −20% (|RVFWLS| <20%) indicating impaired RV systolic function.',
      'Incorrect: RV longitudinal fibres dominate RV systolic ejection; circumferential PLAX strain is not a standard clinical RV metric.',
      'Incorrect: Subcostal IVC views do not image the RV myocardium for strain.',
      'Incorrect: Systolic longitudinal shortening is conventionally negative (normal ≤ −20%, i.e., magnitude ≥20%); positive strain represents passive systolic lengthening/dyskinesis.',
    ],
    correctAnswerExplanation:
      'Right ventricular longitudinal shortening accounts for ~75–80% of RV stroke volume. Because the interventricular septum is predominantly an LV structure, the EACVI/ASE Strain Standardization Task Force and ASE 2025 Right Heart Guidelines favour 3-segment RV free-wall longitudinal strain (RVFWLS) acquired from an RV-focused apical 4-chamber view (typically 50–80 fps). Values less negative than −20% (absolute magnitude <20%) signify impaired RV systolic deformation.',
    pathophysiology:
      'Longitudinal subendocardial RV free-wall fibres shorten from base to apex; speckle-tracking follows acoustic markers frame-by-frame without Doppler angle dependence.',
    diagnosticReasoningPathway:
      'Step 1: Identify RV apical 4-chamber speckle-tracking display. Step 2: Distinguish 3-segment RV free-wall strain (preferred) from 6-segment global RV strain. Step 3: Recall abnormal cutoff (<20% absolute magnitude, i.e., > −20%).',
    clinicalManagementImplications:
      'RV free-wall longitudinal strain detects early subclinical RV dysfunction in systemic sclerosis, pulmonary hypertension, and tricuspid regurgitation before TAPSE or RV FAC become abnormal.',
    examinationPearl:
      'RV Free-Wall Longitudinal Strain (RVFWLS) abnormal threshold: less negative than −20% (|RVFWLS| <20%); always specify whether 3-segment free-wall or 6-segment global RV strain was measured.',
    commonExaminationTrap:
      'Using 6-segment RV global strain cutoffs interchangeably with 3-segment RV free-wall strain (free-wall strain is typically ~3–4% more negative than 6-segment global strain).',
    guidelineComparisonNotes:
      'EACVI/ASE 2015 Strain Standardization and ASE 2025 Right Heart & PH Guidelines endorse RVFWLS as a high-sensitivity, angle-independent complement to TAPSE, RV S′, and RV FAC.',
    limitationsOfSingleViewOrData:
      'Compressed educational cine loops cannot be re-tracked accurately in a browser; diagnostic RV strain requires raw DICOM workstation data at ≥50 fps.',
    guidelineIds: ['eacvi-ase-2015-strain-standardization', 'ase-2025-right-heart-ph'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_008',
    learnerSafeCode: 'ECHO-Q-008',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: '2D Speckle-Tracking Acquisition Safeguards: Frame Rate, Vendor Consistency and Angle Independence',
    linkedEchoCaseId: 'echo_case_pilot_004',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Verify speckle-tracking display clarity in Case 004 before publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Echocardiography principles',
    subcategory: 'Speckle-tracking technical quality control',
    difficulty: 'Advanced',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '49-year-old adult undergoing serial deformation imaging',
    medicalHistory: 'Serial longitudinal strain surveillance requiring reproducible longitudinal follow-up.',
    clinicalExamination: 'BP 120/74 mmHg, HR 66 bpm, sinus rhythm.',
    investigations: [
      { parameter: 'Modality', siValue: '2D Speckle-Tracking Strain (Apical 4-Chamber)' },
      { parameter: 'Key Acquisition Requirement', siValue: 'Optimal greyscale frame rate 40–80 fps, same vendor' },
    ],
    clinicalVignette:
      'When performing serial 2D speckle-tracking longitudinal strain examinations in a cardiology department, which technical pitfall most commonly produces spurious apparent deterioration in myocardial strain between baseline and follow-up studies?',
    options: [
      'Acquiring images at a frame rate of 60 frames per second during normal sinus rhythm at 65 bpm',
      'Recording systolic blood pressure at the time of each echocardiogram',
      'Switching ultrasound vendor software platforms, allowing severe apical foreshortening, or acquiring under-sampled cine loops (<30–40 fps) with markedly higher blood pressure at follow-up',
      'Ensuring all three apical views have matched RR intervals within 10%',
      'Excluding pericardial reverberation artefacts from the region of interest (ROI)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: 40–80 fps (60 fps at HR 65 bpm) is the ideal frame rate window for 2D speckle-tracking.',
      'Incorrect: Documenting concurrent blood pressure is best practice because strain is afterload-dependent.',
      'Correct: Inter-vendor software variability, low frame rates (<30–40 fps causing speckle decorrelation and missed peak systole), apical foreshortening, and acute afterload surges (uncontrolled hypertension) all falsely alter measured strain.',
      'Incorrect: Matched RR intervals across apical views are recommended to ensure accurate end-systolic timing.',
      'Incorrect: Excluding the bright stationary pericardium from the ROI prevents artificial underestimation of strain.',
    ],
    correctAnswerExplanation:
      'Accurate serial 2D speckle-tracking strain requires strict methodological consistency: same ultrasound vendor/software package (EACVI/ASE Standardization Task Force), adequate greyscale frame rate (40–80 fps, or ≥40% of heart rate in tachycardia), non-foreshortened apical views, accurate ROI width excluding pericardium and LV cavity, and matched haemodynamic loading conditions (blood pressure).',
    pathophysiology:
      'Elevated systemic afterload acutely opposes myocardial fibre shortening, lowering |GLS| independently of intrinsic contractility, while low frame rates miss the true end-systolic peak.',
    diagnosticReasoningPathway:
      'Step 1: Audit strain reproducibility pillars (vendor, frame rate, ROI width, foreshortening, blood pressure). Step 2: Identify the combination of technical confounders that causes false strain decline.',
    clinicalManagementImplications:
      'Enforcing strict acquisition standards prevents premature chemotherapy interruption in cardio-oncology or misdiagnosis of subclinical cardiomyopathy.',
    examinationPearl:
      'Remember the 4 rules of serial strain: Same vendor, 40–80 fps, non-foreshortened views with pericardium excluded from ROI, and record concurrent blood pressure.',
    commonExaminationTrap:
      'Comparing baseline strain from Vendor A against follow-up strain from Vendor B and diagnosing cardiotoxicity from software drift.',
    guidelineComparisonNotes:
      'EACVI/ASE 2015 Strain Standardization and 2022 ESC Cardio-Oncology Guidelines mandate consistent vendor software across serial GLS evaluations.',
    limitationsOfSingleViewOrData:
      'Single-view strain cannot substitute for 3-view LV GLS (A4C, A2C, A3C) when evaluating global LV systolic deformation.',
    guidelineIds: ['eacvi-ase-2015-strain-standardization', 'esc-2022-cardio-oncology'],
  }),

  // CASE 005 — PLAX 2D TTE (Mine 2012 reversible LV systolic dysfunction in hypothermia)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_009',
    learnerSafeCode: 'ECHO-Q-009',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'PLAX Qualitative LV Systolic Function Assessment and Reversible Cardiomyopathy Recognition',
    linkedEchoCaseId: 'echo_case_pilot_005',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually inspect PLAX endocardial wall thickening, LV cavity size, and mitral E-point septal separation (EPSS) before moving from incomplete_template to complete_draft.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Bedside PLAX qualitative LV systolic assessment',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '68-year-old male admitted to ICU with severe hypothermia (core temp 29.8°C)',
    medicalHistory: 'Found outdoors in winter; bradycardic and hypotensive with Osborn J-waves on ECG.',
    clinicalExamination: 'BP 86/52 mmHg, HR 44 bpm, core temperature 29.8°C.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Parasternal Long-Axis (PLAX) 2D TTE cine loop' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop' },
    ],
    clinicalVignette:
      'Review this uncalibrated parasternal long-axis (PLAX) bedside cine loop from a critically ill hypothermic patient with shock. Without spatial calibration or apical biplane views, which qualitative PLAX visual cues appropriately support recognition of depressed LV systolic function?',
    options: [
      'Calculating an exact biplane Simpson LVEF to one decimal place from this single uncalibrated PLAX loop',
      'Measuring LVOT cross-sectional area in cm² using uncalibrated screen pixels',
      'Diagnosing severe aortic stenosis solely from subjective aortic leaflet brightness',
      'Reduced radial systolic wall thickening of the septum and inferolateral wall, minimal endocardial inward excursion, and wide separation between the anterior mitral leaflet tip and the septum in early diastole (qualitative EPSS)',
      'Confirming normal diastolic filling pressures from visual left atrial motion alone',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Biplane Simpson LVEF requires calibrated orthogonal apical 4- and 2-chamber views—never a single uncalibrated PLAX view.',
      'Incorrect: Uncalibrated screen pixels cannot yield valid metric (mm/cm) measurements.',
      'Incorrect: Leaflet calcification brightness alone cannot grade AS severity without multi-window Doppler haemodynamics.',
      'Correct: In an uncalibrated bedside PLAX loop, global systolic impairment is qualitatively recognised by poor systolic myocardial thickening, sluggish endocardial excursion, and wide early-diastolic separation between the anterior mitral leaflet tip and the interventricular septum (increased qualitative EPSS).',
      'Incorrect: Diastolic filling pressure grading requires spectral mitral inflow, tissue Doppler e′, LAVI, and TR velocity.',
    ],
    correctAnswerExplanation:
      'In acute critical care or uncalibrated PLAX imaging, valid qualitative assessment of LV systolic function integrates radial myocardial wall thickening (normally >30–40%), inward endocardial excursion, and visual E-point septal separation (EPSS — normally the anterior mitral leaflet closely approaches the septum in early diastole; wide separation indicates low forward stroke volume / reduced EF, provided mitral stenosis and severe AR are absent). Exact metric LVEF requires calibrated apical biplane views.',
    pathophysiology:
      'Severe accidental hypothermia depresses myocardial calcium handling and ATPase activity, inducing acute, frequently reversible global LV systolic dysfunction that recovers upon controlled rewarming.',
    diagnosticReasoningPathway:
      'Step 1: Recognise PLAX plane and absence of calibration. Step 2: Apply qualitative bedside systolic cues (wall thickening, inward excursion, anterior mitral leaflet-to-septum excursion). Step 3: Defer exact LVEF quantification until calibrated apical views are obtained.',
    clinicalManagementImplications:
      'Recognising reversible hypothermia-induced systolic dysfunction prevents unnecessary invasive procedures and guides cautious active rewarming with haemodynamic support and serial follow-up TTE after normothermia is restored.',
    examinationPearl:
      'Visual EPSS is a rapid PLAX cue for reduced LVEF, but remember two classic false positives: mitral stenosis (restricted leaflet opening) and severe aortic regurgitation (AR jet pushing the anterior mitral leaflet posteriorly).',
    commonExaminationTrap:
      'Attempting metric linear or volumetric LVEF calculations on uncalibrated single-plane PLAX videos, or using M-mode Teichholz EF.',
    guidelineComparisonNotes:
      'ASE/EACVI 2015 Chamber Quantification discourages linear PLAX EF formulas (Teichholz/Quinones) in favour of calibrated biplane Simpson or 3D volumetric quantification.',
    limitationsOfSingleViewOrData:
      'PLAX only visualises the basal/mid anteroseptal and inferolateral walls and cannot evaluate apical akinesis (e.g. Takotsubo or LAD infarction) without apical views.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'esc-2023-hf-update'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_010',
    learnerSafeCode: 'ECHO-Q-010',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'Reversible Acute LV Systolic Dysfunction: Serial Echocardiographic Reassessment Before Device Decisions',
    linkedEchoCaseId: 'echo_case_pilot_005',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm PLAX loop clarity and de-identification before publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Heart failure',
    subcategory: 'Reversible non-ischaemic systolic dysfunction',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '68-year-old male recovering from accidental hypothermia',
    medicalHistory: 'Presented with core temperature 29.8°C and acute global LV systolic dysfunction (LVEF 28% on ICU TTE); coronary angiography normal; no sustained ventricular arrhythmia after rewarming.',
    clinicalExamination: 'Normothermic (36.8°C), BP 118/72 mmHg, HR 68 bpm, euvolaemic.',
    investigations: [
      { parameter: 'Initial Hypothermic TTE', siValue: 'Global LV hypokinesis (LVEF 28%)' },
      { parameter: 'Coronary Angiography', siValue: 'Unobstructed epicardial coronary arteries' },
    ],
    clinicalVignette:
      'A 68-year-old man who presented with severe accidental hypothermia (29.8°C) and acute global LV systolic dysfunction (LVEF 28%, unobstructed coronaries) has been successfully rewarmed to 36.8°C without sustained ventricular arrhythmias. What is the most appropriate echocardiographic and clinical management strategy regarding primary-prevention ICD implantation?',
    options: [
      'Implant a primary-prevention ICD immediately prior to hospital discharge because initial LVEF was ≤35%',
      'Permanently withhold repeat echocardiography because acute hypothermia always causes irreversible myocardial necrosis',
      'List immediately for orthotopic heart transplantation',
      'Initiate permanent dual-chamber pacing at 90 bpm to normalise cardiac output',
      'Defer primary-prevention ICD implantation, treat any reversible precipitant with supportive/guideline therapy, and repeat calibrated biplane/3D TTE after recovery (and ≥3 months of OMT if dysfunction persists)',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: Primary-prevention ICD implantation is contraindicated in acute reversible causes of LV dysfunction (hypothermia, Takotsubo, sepsis, tachycardia-induced, acute myocarditis) prior to recovery reassessment.',
      'Incorrect: Hypothermia-induced myocardial depression is classically reversible upon rewarming; serial TTE is essential to document recovery.',
      'Incorrect: Heart transplantation is reserved for refractory end-stage heart failure, never acute reversible insults.',
      'Incorrect: Routine RV pacing is not indicated once normothermic sinus rhythm returns and may induce pacing dyssynchrony.',
      'Correct: Both ESC and AHA/ACC/HFSA guidelines require excluding reversible causes and reassessing LVEF after ≥3 months of optimal medical therapy before primary-prevention ICD implantation.',
    ],
    correctAnswerExplanation:
      'Acute LV systolic dysfunction triggered by severe hypothermia, sepsis, Takotsubo syndrome, or tachycardiomyopathy frequently normalises completely once the precipitating insult resolves. Both 2023 ESC HF Update and 2022 AHA/ACC/HFSA HF guidelines specify that primary-prevention ICD implantation must be deferred during acute reversible ventricular dysfunction, with repeat calibrated TTE to confirm whether LVEF recovers or persists ≤35% despite ≥3 months of optimal GDMT.',
    pathophysiology:
      'Reversible metabolic/thermal myocardial stunning impairs excitation–contraction coupling without transmural scar formation, allowing full functional recovery after normothermia.',
    diagnosticReasoningPathway:
      'Step 1: Identify reversible precipitant (hypothermia) and unobstructed coronaries. Step 2: Defer premature ICD. Step 3: Reassess biplane/3D LVEF after recovery/remodelling window.',
    clinicalManagementImplications:
      'Prevents unnecessary lifelong ICD hardware complications (lead failure, infection, inappropriate shocks) in patients whose LVEF normalises.',
    examinationPearl:
      'Never implant a primary-prevention ICD during an acute reversible cardiomyopathy (hypothermia, Takotsubo, sepsis, peripartum, tachycardia-induced, acute myocarditis, or <40 days post-MI).',
    commonExaminationTrap:
      'Reflexively recommending immediate ICD implantation based solely on an acute ICU LVEF <35%.',
    guidelineComparisonNotes:
      'ESC and ACC/AHA heart failure and sudden death guidelines concur on mandatory exclusion of reversible causes and a ≥3-month OMT waiting period before primary-prevention ICD.',
    limitationsOfSingleViewOrData:
      'Serial comparison must use consistent calibrated biplane Simpson or 3D LVEF (and CMR if myocarditis/fibrosis is suspected).',
    guidelineIds: ['esc-2023-hf-update', 'aha-acc-hfsa-2022-hf'],
  }),

  // CASE 006 — A4C Colour Doppler (Kim 2016 severe HF with LA enlargement & severe MR)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_011',
    learnerSafeCode: 'ECHO-Q-011',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Apical 4-Chamber Colour Doppler in Mitral Regurgitation: Why Colour Jet Area Alone Is Insufficient',
    linkedEchoCaseId: 'echo_case_pilot_006',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually verify A4C colour Doppler mitral regurgitant jet direction, LA enlargement, Nyquist limit display, and frame clarity before converting from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Valvular heart disease',
    subcategory: 'Mitral regurgitation colour Doppler pitfalls',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '65-year-old male with decompensated heart failure',
    medicalHistory: 'Dilated cardiomyopathy with exertional orthopnoea and loud apical pansystolic murmur.',
    clinicalExamination: 'BP 110/68 mmHg, HR 86 bpm, displaced apex beat, bibasal crackles.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Apical 4-Chamber Colour Doppler cine loop' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop' },
    ],
    clinicalVignette:
      'Inspect this apical 4-chamber Colour Doppler cine loop from a patient with heart failure and mitral regurgitation. According to the 2017 ASE Native Valvular Regurgitation Guidelines, why must clinicians NEVER grade mitral regurgitation severity from a single-frame colour Doppler jet area alone?',
    options: [
      'Colour jet area is heavily altered by technical settings (Nyquist limit, colour gain), haemodynamic driving pressure (BP/LA pressure), and the Coanda wall-hugging effect in eccentric jets, requiring multiparametric quantification (vena contracta, PISA/EROA, RVol, RF, CW density, pulmonary vein flow)',
      'Colour Doppler cannot detect systolic regurgitant jets in the apical 4-chamber view',
      'Eccentric wall-impinging jets appear artificially *larger* on colour Doppler than central jets of identical regurgitant volume',
      'Lowering the Nyquist limit shrinks the colour Doppler jet area and causes underestimation of MR',
      'Colour Doppler jet area is completely independent of systemic arterial blood pressure',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: ASE 2017 explicitly warns that colour jet area is strongly influenced by Nyquist limit (standard 50–60 cm/s), colour gain, blood pressure/LA compliance, and the Coanda effect (where eccentric wall-hugging jets look ~40% *smaller* than central jets of equal severity). Quantitative multiparametric grading is mandatory.',
      'Incorrect: Apical 4-chamber colour Doppler is a primary screening view for mitral regurgitation.',
      'Incorrect: The Coanda effect makes eccentric wall-hugging jets appear artificially *smaller* (underestimated), NOT larger!',
      'Incorrect: Lowering the Nyquist limit artificially *enlarges* (overestimates) colour jet area.',
      'Incorrect: Higher LV systolic pressure (hypertension) increases jet momentum and enlarges colour jet area for the same orifice size.',
    ],
    correctAnswerExplanation:
      'Colour Doppler jet area is a qualitative screening tool, never a standalone severity grade. Technical factors (lowering Nyquist limit below 50–60 cm/s or excessive colour gain expands jet size) and physical phenomena (the Coanda effect flattens eccentric wall-hugging jets against the LA wall, making severe MR appear deceptively small) render jet area unreliable. ASE 2017 mandates integrating vena contracta width, PISA EROA/RVol, volumetric RF, CW jet density/contour, mitral E-wave dominance, and pulmonary vein systolic flow reversal.',
    pathophysiology:
      'Regurgitant jet momentum (flow × velocity) determines colour Doppler entrainment of surrounding atrial blood; acute hypertension increases velocity and jet spread, whereas wall impingement suppresses entrainment.',
    diagnosticReasoningPathway:
      'Step 1: Screen MR jet presence and direction on A4C colour Doppler. Step 2: Check Nyquist limit (50–60 cm/s) and jet eccentricity (Coanda effect). Step 3: Proceed to multiparametric quantitative severity grading.',
    clinicalManagementImplications:
      'Underestimating eccentric severe MR by colour jet area delays life-saving mitral repair; overestimating MR due to low Nyquist limit or hypertension leads to inappropriate intervention.',
    examinationPearl:
      'Coanda effect = eccentric wall-hugging MR jet looks SMALLER than it really is; Low Nyquist limit = jet looks LARGER than it really is (always set colour scale to 50–60 cm/s for screening).',
    commonExaminationTrap:
      'Grading MR as "mild" because an eccentric wall-hugging jet occupies <20% of a massively dilated left atrium.',
    guidelineComparisonNotes:
      'ASE 2017 Native Regurgitation, 2025 ESC/EACTS VHD, and 2020 ACC/AHA VHD unanimously require multiparametric quantitative MR grading and explicitly reject jet-area-only grading.',
    limitationsOfSingleViewOrData:
      'A single uncalibrated A4C colour loop lacks spectral CW Doppler, baseline-shifted PISA, pulmonary vein PW Doppler, and orthogonal A2C/A3C planes.',
    guidelineIds: ['ase-2017-native-regurgitation', 'esc-eacts-2025-vhd'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_012',
    learnerSafeCode: 'ECHO-Q-012',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Severe Mitral Regurgitation with Dilated LA: Differentiating Primary vs Secondary Mechanism and Ancillary Severity Signs',
    linkedEchoCaseId: 'echo_case_pilot_006',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Verify A4C colour Doppler MR case clarity and attribution handling prior to publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Valvular heart disease',
    subcategory: 'Multiparametric severe MR verification',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '65-year-old male with severe heart failure and marked LA enlargement',
    medicalHistory: 'Exertional orthopnoea; TTE reveals severe MR and dilated left atrium.',
    clinicalExamination: 'BP 114/70 mmHg, HR 84 bpm, apical pansystolic murmur, S3 gallop.',
    investigations: [
      { parameter: 'TTE View', siValue: 'Apical 4-Chamber Colour Doppler' },
      { parameter: 'Key Doppler Confirmation Needed', siValue: 'Pulmonary vein PW Doppler, mitral E velocity, CW envelope' },
    ],
    clinicalVignette:
      'In a 65-year-old man with heart failure, marked left atrial dilatation, and suspected severe mitral regurgitation on apical 4-chamber colour Doppler, which combination of specific spectral Doppler signs provides the strongest corroborative evidence of truly severe MR (specificity >90%)?',
    options: [
      'A-wave dominant mitral inflow (E <0.6 m/s) with faint parabolic CW MR envelope',
      'Systolic flow reversal in ≥1 pulmonary vein on PW Doppler, dense triangular/early-peaking CW MR envelope, and E-wave dominant mitral inflow (E ≥1.2 m/s in absence of MS)',
      'Holodiastolic flow reversal in the descending thoracic aorta with PHT <200 ms',
      'Mid-systolic notching of the RVOT PW Doppler envelope alone',
      'Normal pulmonary vein S > D ratio with low-velocity MR VTI <40 cm',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: A-wave dominance (low E velocity) and a faint CW envelope argue *against* severe MR.',
      'Correct: Pulmonary vein systolic flow reversal (from a large systolic v-wave transmitted into the LA), a dense early-peaking triangular CW MR envelope (rapid LA-LV pressure equalisation), and high E-wave dominant transmitral inflow (≥1.2 m/s) are hallmark specific indicators of severe MR.',
      'Incorrect: Holodiastolic descending aortic flow reversal and PHT <200 ms are specific signs of severe *aortic* regurgitation, not mitral regurgitation.',
      'Incorrect: RVOT mid-systolic notching reflects pre-capillary pulmonary hypertension, not MR severity.',
      'Incorrect: Preserved S > D pulmonary vein systolic antegrade flow argues against severe MR (unless eccentric jet spares the sampled vein).',
    ],
    correctAnswerExplanation:
      'Per ASE 2017 Native Valvular Regurgitation Guidelines, specific ancillary Doppler indicators of severe MR include: (1) systolic flow reversal in the pulmonary veins (high specificity for severe MR when aligned outside an eccentric jet), (2) a dense, holosystolic or early-peaking triangular CW MR jet (signifying a huge LA v-wave), (3) dominant mitral E velocity ≥1.2 m/s (excluding mitral stenosis), and (4) TVI_mitral / TVI_LVOT >1.4. Distinguishing primary (organic leaflet flail/prolapse) from secondary (ventricular/atrial tethering) mechanism then dictates whether surgical repair or GDMT/M-TEER is first-line.',
    pathophysiology:
      'Massive systolic regurgitant volume into the left atrium creates a steep systolic v-wave that reverses pulmonary venous inflow and drives a brisk early-diastolic transmitral E-wave.',
    diagnosticReasoningPathway:
      'Step 1: Confirm mechanism (primary leaflet disease vs secondary tethering). Step 2: Corroborate colour jet with specific severe MR Doppler markers (PV systolic reversal, dense triangular CW jet, E ≥1.2 m/s). Step 3: Quantify EROA, RVol, and RF.',
    clinicalManagementImplications:
      'Accurate multiparametric severity confirmation ensures severe MR is neither undertreated nor subjected to premature intervention when regurgitation is only moderate.',
    examinationPearl:
      'A-wave dominance on mitral inflow almost excludes severe MR! Conversely, pulmonary vein systolic flow reversal + E ≥1.2 m/s + triangular CW envelope strongly confirm severe MR.',
    commonExaminationTrap:
      'Confusing pulmonary vein systolic flow reversal (severe MR) with descending aortic holodiastolic flow reversal (severe AR) or hepatic vein systolic reversal (severe TR).',
    guidelineComparisonNotes:
      'ASE 2017 Native Regurgitation and 2025 ESC/EACTS VHD rely on identical specific ancillary Doppler markers to corroborate quantitative EROA/RVol.',
    limitationsOfSingleViewOrData:
      'An eccentric MR jet directed straight into one pulmonary vein can cause localised reversal even in moderate MR; sample both left and right upper pulmonary veins (especially on TOE).',
    guidelineIds: ['ase-2017-native-regurgitation', 'esc-eacts-2025-vhd'],
  }),

  // CASE 007 — PLAX 2D TTE (Hanneman 2013 postpartum HCM asymmetric septal hypertrophy)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_013',
    learnerSafeCode: 'ECHO-Q-013',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'PLAX Asymmetric Septal Hypertrophy: Diagnostic Wall-Thickness Thresholds and Pitfalls in HCM',
    linkedEchoCaseId: 'echo_case_pilot_007',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually confirm PLAX asymmetric basal/mid interventricular septal hypertrophy relative to inferolateral wall and exclude RV trabeculation inclusion before promoting from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy diagnostic imaging',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '31-year-old female postpartum with exertional dyspnoea',
    medicalHistory: 'Presented with acute dyspnoea and pulmonary oedema postpartum; family history of sudden cardiac death.',
    clinicalExamination: 'BP 118/72 mmHg, HR 86 bpm, loud systolic murmur at left sternal border increasing with Valsalva.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Parasternal Long-Axis (PLAX) 2D TTE cine loop' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop' },
    ],
    clinicalVignette:
      'Review this parasternal long-axis (PLAX) cine loop from a 31-year-old postpartum woman evaluated for asymmetric septal hypertrophy and suspected hypertrophic cardiomyopathy (HCM). Under the 2023 ESC Cardiomyopathies Guidelines and 2024 AHA/ACC HCM Guidelines, what adult wall-thickness threshold establishes a clinical diagnosis of HCM (in the absence of explanatory loading conditions) and what key PLAX measurement pitfall must be avoided?',
    options: [
      'Maximal end-systolic wall thickness ≥12 mm in any segment; always include the RV moderator band in the septal thickness caliper',
      'Symmetric concentric wall thickness ≥11 mm exclusively; asymmetric hypertrophy excludes HCM',
      'Maximal end-diastolic LV wall thickness ≥15 mm in ≥1 segment (or ≥13 mm in first-degree relatives / genotype-positive individuals); avoid oblique cuts and strictly exclude RV trabeculations, moderator band, and false tendons from septal measurement',
      'Devereux cube LV mass index >115 g/m² alone, regardless of maximal wall thickness',
      'Interventricular septal thickness ≥25 mm is required before diagnosing HCM in adults',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Wall thickness must be measured at *end-diastole* (not end-systole), the adult proband cutoff is ≥15 mm, and RV trabeculations/moderator band must be strictly excluded.',
      'Incorrect: Asymmetric septal hypertrophy is the classic phenotype of HCM; ≥11 mm is far below diagnostic criteria.',
      'Correct: Both 2023 ESC Cardiomyopathies and 2024 AHA/ACC HCM Guidelines define adult HCM by unexplained maximal end-diastolic LV wall thickness ≥15 mm (≥13 mm in family screening / genotype-positive relatives), measured perpendicular to the wall while excluding RV moderator band, RV trabeculations, and LV false tendons.',
      'Incorrect: Devereux cube LV mass is invalid in asymmetric HCM and is never used to diagnose HCM.',
      'Incorrect: ≥30 mm is a *sudden cardiac death risk marker* (extreme hypertrophy), not the diagnostic threshold (≥15 mm).',
    ],
    correctAnswerExplanation:
      'In adults without explanatory loading conditions (severe hypertension, aortic stenosis), maximal end-diastolic wall thickness ≥15 mm in any myocardial segment—or ≥13 mm in first-degree relatives of an HCM proband or pathogenic sarcomere variant carriers—establishes HCM (2023 ESC Cardiomyopathies & 2024 AHA/ACC HCM Guidelines). Accurate PLAX/PSAX measurement strictly excludes right-sided septal trabeculations, the RV moderator band, and LV false tendons to avoid falsely inflating thickness or triggering unwarranted ICD decisions.',
    pathophysiology:
      'Sarcomeric mutations cause myocyte disarray, asymmetric hypertrophy, hypercontractility, and interstitial fibrosis; pregnancy/postpartum preload shifts can abruptly unmask dynamic LVOT obstruction and pulmonary oedema.',
    diagnosticReasoningPathway:
      'Step 1: Recognise asymmetric septal hypertrophy on PLAX. Step 2: Apply end-diastolic ≥15 mm (≥13 mm familial) diagnostic threshold. Step 3: Exclude RV trabeculations/moderator band and corroborate with CMR when acoustic windows are suboptimal.',
    clinicalManagementImplications:
      'Confirmed HCM triggers comprehensive SCD risk stratification (ESC HCM Risk-SCD / AHA-ACC risk markers), CMR LGE assessment, genetic counselling, and family cascade screening.',
    examinationPearl:
      'HCM diagnostic cutoff = ≥15 mm end-diastolic (≥13 mm in first-degree relatives); SCD extreme-hypertrophy risk cutoff = ≥30 mm. Always measure at END-DIASTOLE excluding RV trabeculations.',
    commonExaminationTrap:
      'Measuring septal thickness in systole or inadvertently including the RV moderator band/trabeculations, overestimating thickness by 5–8 mm.',
    guidelineComparisonNotes:
      '2023 ESC Cardiomyopathies and 2024 AHA/ACC HCM Guidelines align identically on the ≥15 mm (≥13 mm familial) diagnostic cutoff and Class I role of CMR when echo windows are incomplete or apical hypertrophy is suspected.',
    limitationsOfSingleViewOrData:
      'PLAX alone can miss focal anterolateral free-wall or apical hypertrophy; systematic short-axis sweeps and CMR are mandatory for maximal wall thickness.',
    guidelineIds: ['esc-2023-cardiomyopathies', 'aha-acc-2024-hcm'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_014',
    learnerSafeCode: 'ECHO-Q-014',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'Hypertrophic Cardiomyopathy in Pregnancy / Postpartum: Haemodynamic Management of Acute Pulmonary Oedema',
    linkedEchoCaseId: 'echo_case_pilot_007',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm Case 007 PLAX loop clarity and attribution handling prior to publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Obstructive HCM haemodynamic crisis management',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 110,
    patientDemographics: '31-year-old female postpartum with obstructive HCM',
    medicalHistory: 'Hypertrophic cardiomyopathy with dynamic LVOT obstruction (peak gradient 75 mmHg) and acute postpartum tachycardia and hypotension.',
    clinicalExamination: 'BP 84/54 mmHg, HR 122 bpm, harsh systolic murmur, acute hypoxia.',
    investigations: [
      { parameter: 'Bedside Echo', siValue: 'Asymmetric septal hypertrophy, hyperdynamic small LV cavity, SAM with dynamic LVOT gradient 75 mmHg' },
    ],
    clinicalVignette:
      'A 31-year-old woman with obstructive HCM develops acute hypotension (BP 84/54 mmHg) and tachycardia (HR 122 bpm) with dynamic LVOT obstruction (gradient 75 mmHg) shortly after delivery. Which immediate pharmacologic resuscitation strategy is physiologically indicated to reduce the dynamic LVOT gradient and restore blood pressure?',
    options: [
      'Intravenous dobutamine infusion to augment forward cardiac output',
      'High-dose intravenous nitroglycerin and aggressive loop diuresis to unload preload',
      'Intravenous norepinephrine/dobutamine combination with intra-aortic balloon pump (IABP) counterpulsation',
      'Cautious intravenous fluid bolus (to restore LV preload), intravenous beta-blocker (e.g. esmolol/metoprolol to slow HR and blunt hypercontractility), and pure alpha-1 vasoconstrictor (phenylephrine) if hypotension persists',
      'Sublingual nifedipine to lower LV systolic pressure',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Inotropes (dobutamine, dopamine, milrinone) increase contractility and tachycardia, catastrophically *worsening* SAM and dynamic LVOT obstruction.',
      'Incorrect: Venodilators (nitrates) and aggressive diuresis deplete LV preload, shrinking the cavity and worsening LVOT obstruction.',
      'Incorrect: An IABP reduces systolic afterload, which *worsens* dynamic LVOT obstruction in obstructive HCM!',
      'Correct: Dynamic LVOT obstruction improves when LV cavity volume (preload) rises, systemic afterload increases (pure alpha-agonist phenylephrine without beta-1 inotropy), and heart rate/contractility fall (IV beta-blocker).',
      'Incorrect: Dihydropyridine calcium channel blockers (nifedipine) cause arterial vasodilation and reflex tachycardia, worsening dynamic obstruction.',
    ],
    correctAnswerExplanation:
      'Acute haemodynamic collapse in obstructive HCM is a preload- and afterload-sensitive dynamic obstruction crisis, NOT pump failure. Resuscitation is the exact opposite of conventional cardiogenic shock: (1) restore preload cautiously with IV fluids, (2) slow heart rate and blunt hypercontractility with an IV beta-blocker (esmolol/metoprolol), and (3) support systemic afterload with a pure alpha-1 agonist (phenylephrine, avoiding beta-1 inotropes). Strictly avoid inotropes, arterial/venous vasodilators, aggressive diuresis, and IABP.',
    pathophysiology:
      'Postpartum blood loss and regional anaesthesia drop preload and systemic vascular resistance while sympathetic surge accelerates heart rate—pulling the anterior mitral leaflet firmly against the hypertrophied septum.',
    diagnosticReasoningPathway:
      'Step 1: Recognise obstructive HCM shock (small hyperdynamic LV + high LVOT gradient). Step 2: Apply haemodynamic triad: ↑Preload (fluid), ↑Afterload (phenylephrine), ↓HR/Contractility (beta-blocker). Step 3: Strictly avoid dobutamine/nitrates/IABP.',
    clinicalManagementImplications:
      'Bedside echocardiography rapidly differentiates obstructive HCM crisis (requiring beta-blockers + phenylephrine) from peripartum cardiomyopathy (dilated hypokinetic LV requiring inotropes/diuretics).',
    examinationPearl:
      'Obstructive HCM shock triad: Fluid + Phenylephrine (pure alpha-1) + Beta-blocker (esmolol). NEVER give dobutamine, nitrates, nifedipine, or IABP!',
    commonExaminationTrap:
      'Treating hypotension in obstructive HCM with dobutamine or an IABP, which precipitates refractory cardiovascular collapse.',
    guidelineComparisonNotes:
      'Both 2023 ESC Cardiomyopathies and 2024 AHA/ACC HCM Guidelines highlight phenylephrine, cautious volume loading, and IV beta-blockers for acute obstructive HCM shock.',
    limitationsOfSingleViewOrData:
      'In concomitant severe pulmonary oedema, fluid loading must be titrated carefully under serial bedside lung ultrasound and LVOT CW Doppler guidance.',
    guidelineIds: ['esc-2023-cardiomyopathies', 'aha-acc-2024-hcm'],
  }),

  // CASE 008 — A2C 2D TTE (Efthimiadis 2009 HCM mid-ventricular obstruction + apical aneurysm)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_015',
    learnerSafeCode: 'ECHO-Q-015',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'Apical 2-Chamber HCM with Mid-Ventricular Obstruction and LV Apical Aneurysm: High-Risk Phenotype',
    linkedEchoCaseId: 'echo_case_pilot_008',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually confirm apical 2-chamber mid-ventricular muscular obliteration and thin-walled dyskinetic/akinetic apical pouch before converting from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Cardiomyopathies',
    subcategory: 'HCM with LV apical aneurysm',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 110,
    patientDemographics: '52-year-old male with hypertrophic cardiomyopathy',
    medicalHistory: 'Mid-ventricular obstructive HCM with episodes of non-sustained ventricular tachycardia on Holter.',
    clinicalExamination: 'BP 124/76 mmHg, HR 64 bpm, unremarkable precordial exam.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Apical 2-Chamber (A2C) 2D TTE cine loop' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop' },
    ],
    clinicalVignette:
      'Inspect this apical 2-chamber (A2C) cine loop from a 52-year-old man with mid-ventricular obstructive hypertrophic cardiomyopathy and a discrete thin-walled LV apical aneurysm. Why is recognising an LV apical aneurysm in HCM critically important for clinical management under the 2023 ESC Cardiomyopathies and 2024 AHA/ACC HCM Guidelines?',
    options: [
      'LV apical aneurysms in HCM are benign congenital variants requiring no change in follow-up',
      'Apical aneurysms in HCM indicate concomitant left anterior descending coronary occlusion in >95% of cases',
      'They eliminate the risk of ventricular arrhythmias because the scarred apex is electrically silent',
      'Routine non-contrast TTE detects >98% of small HCM apical aneurysms without need for contrast or CMR',
      'An LV apical aneurysm in HCM is a major high-risk marker for malignant ventricular arrhythmias/SCD (prompting ICD evaluation) AND thromboembolic stroke (warranting contrast echo/CMR screening for apical thrombus and anticoagulation assessment)',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: HCM with LV apical aneurysm carries an annual adverse event rate (SCD/appropriate ICD shock + thromboembolism) of ~4–5%/year—one of the highest-risk HCM phenotypes.',
      'Incorrect: HCM apical aneurysms typically develop with *normal* epicardial coronary arteries due to severe mid-ventricular intracavitary pressure overload and microvascular ischaemia.',
      'Incorrect: The rim of transmural fibrosis at the aneurysm neck is an intensely arrhythmogenic re-entrant substrate for monomorphic VT/VF!',
      'Incorrect: Non-contrast TTE misses up to 40% of small HCM apical aneurysms; ultrasound enhancing agents (contrast) and cardiac MRI are essential.',
      'Correct: Both 2024 AHA/ACC HCM Guidelines (major SCD risk factor favouring primary-prevention ICD, Class IIa) and 2023 ESC Cardiomyopathies Guidelines highlight LV apical aneurysm as a major arrhythmogenic and thromboembolic risk marker requiring contrast TTE/CMR thrombus assessment and ICD consideration.',
    ],
    correctAnswerExplanation:
      'Mid-ventricular obstructive HCM generates extreme systolic intracavitary pressures distal to the mid-LV muscular constriction, causing chronic apical microvascular ischaemia, transmural scarring, and formation of a discrete thin-walled apical aneurysm—even with completely normal epicardial coronary arteries. This phenotype confers a markedly elevated risk of lethal monomorphic VT/SCD (2024 AHA/ACC Class IIa for primary-prevention ICD; 2023 ESC key SCD modifier) and stasis-related apical mural thrombus causing embolic stroke.',
    pathophysiology:
      'Hourglass mid-ventricular muscular apposition traps a high-pressure apical chamber, causing paradoxical early-diastolic apex-to-base jet flow, apical wall thinning/necrosis, scar-related re-entrant VT, and blood stasis.',
    diagnosticReasoningPathway:
      'Step 1: Inspect apex carefully in A2C/A4C (add contrast/UEA if endocardium obscured). Step 2: Recognise mid-LV hourglass narrowing + thin-walled apical pouch. Step 3: Trigger dual action: SCD/ICD evaluation + thrombus/anticoagulation evaluation (CMR + contrast TTE).',
    clinicalManagementImplications:
      'Detection mandates cardiac MRI (extent of LGE + aneurysm sizing + thrombus exclusion), multidisciplinary ICD counselling, and anticoagulation if thrombus is present (or considered for large aneurysms).',
    examinationPearl:
      'Standard non-contrast TTE misses ~40% of HCM apical aneurysms; always use ultrasound enhancing agents (contrast) or CMR whenever mid-ventricular hypertrophy or apical obliteration is seen!',
    commonExaminationTrap:
      'Assuming an HCM apical aneurysm is an old LAD myocardial infarction or overlooking near-field apical clutter without contrast/CMR.',
    guidelineComparisonNotes:
      '2024 AHA/ACC HCM Guidelines list LV apical aneurysm (independent of size) as a major SCD risk factor (Class IIa ICD); 2023 ESC Cardiomyopathies Guidelines incorporate apical aneurysm as an important clinical modifier alongside ESC HCM Risk-SCD.',
    limitationsOfSingleViewOrData:
      'Uncalibrated non-contrast A2C TTE cannot reliably exclude a small laminar apical thrombus without contrast/UEA or late-gadolinium-enhanced CMR.',
    guidelineIds: ['esc-2023-cardiomyopathies', 'aha-acc-2024-hcm'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_016',
    learnerSafeCode: 'ECHO-Q-016',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'Mid-Ventricular HCM Apical Aneurysm: Complementary Role of Contrast Echocardiography and Cardiac MRI',
    linkedEchoCaseId: 'echo_case_pilot_008',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm Case 008 A2C loop quality prior to publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Advanced cardiac imaging',
    subcategory: 'Contrast echo and CMR in HCM apical aneurysm',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '52-year-old male with suspected mid-ventricular HCM',
    medicalHistory: 'Deep T-wave inversions in V3–V6 on ECG; non-contrast TTE suggests mid-ventricular thickening with suboptimal apical endocardial visualisation.',
    clinicalExamination: 'BP 126/76 mmHg, HR 66 bpm, no focal neurological deficit.',
    investigations: [
      { parameter: 'Non-Contrast TTE', siValue: 'Mid-LV hypertrophy; apex obscured by near-field clutter' },
      { parameter: '12-Lead ECG', siValue: 'Giant inverted T waves in V3–V6 with ST elevation in V4–V5' },
    ],
    clinicalVignette:
      'A 52-year-old man with giant precordial T-wave inversions and subtle anterior ST elevation has mid-ventricular hypertrophy on non-contrast A2C TTE, but near-field acoustic clutter obscures the true apex. Which immediate echocardiographic and cross-sectional imaging strategy best defines apical morphology, fibrosis burden, and mural thrombus?',
    options: [
      'Intravenous ultrasound enhancing agent (contrast TTE) for immediate apical opacification followed by contrast-enhanced cardiac MRI (cine + early and late gadolinium enhancement)',
      'Transoesophageal echocardiography (TOE) because the LV apex sits directly adjacent to the oesophagus',
      'Non-contrast coronary CT calcium score alone',
      'Resting nuclear SPECT perfusion imaging without anatomical imaging',
      'Routine repeat non-contrast TTE in 2 years',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: Intravenous contrast TTE immediately opacifies the apical cavity to delineate an apical pouch/thrombus at bedside, and cardiac MRI (cine + early gadolinium enhancement for thrombus + LGE for replacement fibrosis ≥15% SCD risk) is the gold-standard Class I test in HCM.',
      'Incorrect: The LV apex lies *farthest* from the oesophageal probe (far-field on TOE) and is frequently foreshortened on TOE.',
      'Incorrect: Non-contrast CT calcium scoring does not image LV myocardium, apical aneurysms, or intracavitary thrombi.',
      'Incorrect: Nuclear SPECT has low spatial resolution and cannot delineate small apical aneurysms or mural thrombus.',
      'Incorrect: Deferring workup leaves a high-risk arrhythmogenic and thromboembolic phenotype undiagnosed.',
    ],
    correctAnswerExplanation:
      'When near-field clutter obscures the LV apex in suspected apical or mid-ventricular HCM, intravenous ultrasound enhancing agent (contrast TTE) immediately clarifies apical cavity geometry and apical pouch formation. Contrast-enhanced cardiac MRI (Class I in both 2023 ESC and 2024 AHA/ACC HCM Guidelines) then provides definitive maximal wall thickness, aneurysm dimensions, early gadolinium enhancement (EGE) for avascular mural thrombus, and late gadolinium enhancement (LGE ≥15% LV mass) for SCD risk stratification.',
    pathophysiology:
      'In HCM apical aneurysms, paradoxical diastolic flow jetting from the apex into the mid-LV cavity creates turbulent flow, while sluggish apical cavity washout predisposes to laminar mural thrombus.',
    diagnosticReasoningPathway:
      'Step 1: Recognise apical obscuration on non-contrast TTE. Step 2: Add bedside contrast/UEA (not TOE — apex is far-field on TOE!). Step 3: Order cardiac MRI with EGE + LGE.',
    clinicalManagementImplications:
      'Early detection of apical thrombus triggers immediate oral anticoagulation (Class I) to prevent catastrophic cardioembolic stroke, and LGE ≥15% refines ICD shared decision-making.',
    examinationPearl:
      'Never order TOE to look for an LV apical thrombus or apical HCM aneurysm — the LV apex is in the far field of TOE! Use contrast TTE + cardiac MRI (EGE/LGE).',
    commonExaminationTrap:
      'Ordering TOE instead of contrast TTE + CMR for suspected LV apical pathology.',
    guidelineComparisonNotes:
      '2023 ESC Cardiomyopathies and 2024 AHA/ACC HCM Guidelines both give Class I recommendations for CMR in HCM when TTE is inconclusive or for comprehensive structural/LGE phenotyping.',
    limitationsOfSingleViewOrData:
      'Non-contrast 2D TTE systematically under-detects apical thrombi and subendocardial/transmural apical scarring.',
    guidelineIds: ['esc-2023-cardiomyopathies', 'aha-acc-2024-hcm'],
  }),

  // CASE 009 — PLAX 2D TTE (CC BY-SA 3.0 HCM with SAM of mitral valve)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_017',
    learnerSafeCode: 'ECHO-Q-017',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'PLAX Hypertrophic Cardiomyopathy with Systolic Anterior Motion (SAM) of the Mitral Valve',
    linkedEchoCaseId: 'echo_case_pilot_009',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually verify PLAX anterior mitral leaflet systolic anterior motion toward the basal interventricular septum and note CC BY-SA 3.0 ShareAlike compliance before promoting from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Cardiomyopathies',
    subcategory: 'Systolic anterior motion (SAM) and dynamic LVOT obstruction',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '48-year-old male with exertional syncope',
    medicalHistory: 'Hypertrophic cardiomyopathy; crescendo-decrescendo systolic murmur louder on standing.',
    clinicalExamination: 'BP 122/76 mmHg, HR 68 bpm, bisferiens carotid pulse.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Parasternal Long-Axis (PLAX) 2D TTE cine loop (CC BY-SA 3.0)' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop' },
    ],
    clinicalVignette:
      'Review this parasternal long-axis (PLAX) cine loop from a 48-year-old man with hypertrophic cardiomyopathy and systolic anterior motion (SAM) of the mitral valve. In classic SAM-mediated dynamic LVOT obstruction, what is the characteristic direction of the accompanying mitral regurgitation jet, and what should an anteriorly directed MR jet alert the echocardiographer to suspect?',
    options: [
      'SAM-mediated MR is typically anteriorly directed; a posteriorly directed jet suggests intrinsic posterior leaflet prolapse',
      'SAM-mediated MR is typically laterally/posteriorly directed (into the posterior LA due to anterior leaflet interposition gap); an anteriorly directed MR jet strongly suggests coexistent intrinsic mitral valve pathology (such as posterior leaflet prolapse/flail or anomalous chordae)',
      'SAM never causes mitral regurgitation because systolic leaflet displacement improves coaptation',
      'SAM occurs strictly in mid-diastole during rapid ventricular filling',
      'SAM is exclusively caused by aortic valve cusp calcification',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: The direction is reversed—SAM pulls the anterior leaflet anteriorly away from the posterior leaflet, creating an interleaflet funnel that directs MR *posteriorly/laterally*!',
      'Correct: In classic HCM SAM, anterior systolic displacement of the elongated anterior mitral leaflet creates a posterior coaptation gap directing the MR jet *posteriorly and laterally*. Conversely, an *anteriorly* or centrally directed MR jet is a red flag for primary intrinsic mitral valve disease (e.g. P2 prolapse/flail, ruptured chordae, or papillary muscle anomaly) that requires dedicated mitral repair rather than isolated septal myectomy.',
      'Incorrect: Moderate-to-severe SAM-mediated MR is a hallmark consequence of SAM.',
      'Incorrect: SAM occurs during *systole* (hence Systolic Anterior Motion), peaking in mid-to-late systole.',
      'Incorrect: SAM arises from hydrodynamic drag forces acting on elongated mitral leaflets and anteriorly displaced papillary muscles in a narrowed LVOT.',
    ],
    correctAnswerExplanation:
      'During systolic anterior motion (SAM), hydrodynamic drag forces sweep the elongated anterior mitral leaflet anteriorly toward the hypertrophied basal septum, pulling it away from the posterior leaflet. This leaves an asymmetric coaptation gap that classically produces a **posteriorly and laterally directed** mitral regurgitation jet whose severity tracks the LVOT gradient (and resolves after septal myectomy or mavacamten). Crucially, if colour Doppler shows an **anteriorly or centrally directed** MR jet, suspect intrinsic primary mitral leaflet pathology (e.g. posterior leaflet prolapse) that will NOT resolve with isolated myectomy.',
    pathophysiology:
      'Anteriorly displaced papillary muscles, elongated mitral leaflets, and rapid LVOT flow generate hydrodynamic drag (dominant over Venturi effect) pushing the mitral leaflet tips into the septum in mid-to-late systole.',
    diagnosticReasoningPathway:
      'Step 1: Identify PLAX basal septal hypertrophy and mitral SAM. Step 2: Predict classic posterior/lateral MR jet direction. Step 3: Remember diagnostic red flag—anteriorly directed MR = look for intrinsic mitral valve disease (TOE/3D).',
    clinicalManagementImplications:
      'Identifying intrinsic mitral pathology pre-operatively is essential because isolated alcohol septal ablation or simple myectomy will fail to eliminate non-SAM primary MR.',
    examinationPearl:
      'Classic SAM MR jet = Posteriorly/laterally directed (resolves when LVOT obstruction is relieved). Anteriorly/centrally directed MR in HCM = suspect intrinsic mitral valve disease!',
    commonExaminationTrap:
      'Reversing the MR jet direction rule, or failing to check for intrinsic mitral leaflet pathology prior to alcohol septal ablation.',
    guidelineComparisonNotes:
      '2023 ESC Cardiomyopathies and 2024 AHA/ACC HCM Guidelines emphasize differentiating SAM-mediated MR from primary intrinsic mitral pathology before selecting alcohol septal ablation vs surgical myectomy + mitral repair.',
    limitationsOfSingleViewOrData:
      '2D PLAX shows SAM qualitatively but requires A5C/A3C colour Doppler (jet direction) and CW Doppler (dagger-shaped LVOT peak gradient vs holosystolic MR velocity) to quantify obstruction.',
    guidelineIds: ['esc-2023-cardiomyopathies', 'aha-acc-2024-hcm'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_018',
    learnerSafeCode: 'ECHO-Q-018',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'Obstructive HCM with SAM: Cardiac Myosin Inhibitor (Mavacamten) Echocardiographic Surveillance Rules',
    linkedEchoCaseId: 'echo_case_pilot_009',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Verify Case 009 PLAX SAM loop clarity and preserve CC BY-SA 3.0 ShareAlike notice before publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Cardiomyopathies',
    subcategory: 'Cardiac myosin inhibitor echo surveillance',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 110,
    patientDemographics: '48-year-old male with symptomatic obstructive HCM',
    medicalHistory: 'NYHA III dyspnoea despite maximally tolerated metoprolol; resting LVOT gradient 58 mmHg, Valsalva 88 mmHg, LVEF 68%. Started on mavacamten.',
    clinicalExamination: 'BP 120/74 mmHg, HR 58 bpm, softer murmur at 8-week follow-up.',
    investigations: [
      { parameter: 'Baseline Echo', siValue: 'SAM with Valsalva LVOT gradient 88 mmHg, LVEF 68%' },
      { parameter: 'Week 8 Surveillance Echo', siValue: 'Valsalva LVOT gradient 18 mmHg, Biplane LVEF 46%' },
    ],
    clinicalVignette:
      'A 48-year-old man with symptomatic obstructive HCM (SAM, baseline LVEF 68%, Valsalva gradient 88 mmHg) was initiated on the cardiac myosin inhibitor mavacamten after inadequate response to beta-blockers. On mandatory week-8 surveillance TTE, his Valsalva LVOT gradient has fallen to 18 mmHg, but his biplane LVEF has declined to 46% (asymptomatic). What is the mandatory immediate action under the 2023 ESC and 2024 AHA/ACC HCM Guidelines and REMS/surveillance protocol?',
    options: [
      'Continue the current dose of mavacamten unchanged because the patient is asymptomatic and the gradient improved',
      'Double the mavacamten dose to abolish the residual 18 mmHg Valsalva gradient completely',
      'Temporarily interrupt (hold) mavacamten immediately because LVEF is <50%, and repeat TTE in 4 weeks (restarting at a lower dose only if LVEF recovers to ≥50%)',
      'Add verapamil simultaneously to enhance negative inotropy',
      'Proceed immediately to emergent surgical septal myectomy',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Continuing mavacamten when LVEF drops below 50% risks progressive systolic heart failure; temporary interruption is mandatory at LVEF <50%.',
      'Incorrect: Escalating the dose with LVEF <50% is dangerous and contraindicated.',
      'Correct: Both 2023 ESC Cardiomyopathies and 2024 AHA/ACC HCM Guidelines (and mavacamten REMS monitoring protocols) mandate temporary interruption of mavacamten whenever LVEF falls below 50%, with repeat TTE in 4 weeks and dose reduction upon recovery to LVEF ≥50%.',
      'Incorrect: Adding another negative inotrope (verapamil) when LVEF is 46% would further depress systolic function.',
      'Incorrect: Myosin-inhibitor-induced LVEF reduction is typically reversible on drug interruption; emergent surgery is inappropriate.',
    ],
    correctAnswerExplanation:
      'Cardiac myosin inhibitors (mavacamten, aficamten) reduce actin–myosin cross-bridge hypercontractility and markedly relieve SAM and dynamic LVOT obstruction (EXPLORER-HCM, VALOR-HCM). Because excessive myosin inhibition can cause reversible systolic dysfunction, mandatory serial TTE surveillance of both Valsalva LVOT gradient and LVEF is required: initiation requires LVEF ≥55%, and any surveillance LVEF <50% mandates immediate temporary interruption with follow-up TTE at 4 weeks.',
    pathophysiology:
      'Allosteric inhibition of cardiac β-myosin ATPase shifts myosin heads into the super-relaxed off-state, lowering hypercontractility and SAM—but excessive inhibition depresses global LVEF below 50%.',
    diagnosticReasoningPathway:
      'Step 1: Check surveillance biplane LVEF (46% < 50% safety floor!). Step 2: Hold mavacamten immediately despite improved gradient. Step 3: Repeat TTE in 4 weeks before considering lower-dose re-initiation once LVEF ≥50%.',
    clinicalManagementImplications:
      'Strict echocardiographic LVEF surveillance is non-negotiable for safe myosin inhibitor therapy; echocardiography directly governs dosing every 4–12 weeks.',
    examinationPearl:
      'Mavacamten LVEF safety thresholds: Initiate only if LVEF ≥55%; HOLD immediately whenever surveillance LVEF drops <50%!',
    commonExaminationTrap:
      'Focusing solely on the improved LVOT gradient (88 → 18 mmHg) and missing the mandatory LVEF <50% hold trigger.',
    guidelineComparisonNotes:
      'Both 2023 ESC Cardiomyopathies (Class IIa) and 2024 AHA/ACC HCM Guidelines (Class I for persistent symptomatic oHCM on first-line therapy) mandate structured echocardiographic LVEF surveillance during cardiac myosin inhibitor therapy.',
    limitationsOfSingleViewOrData:
      'Surveillance requires high-quality calibrated biplane Simpson or 3D LVEF (using contrast/UEA if endocardial borders are suboptimal) plus standardised Valsalva LVOT CW Doppler.',
    guidelineIds: ['esc-2023-cardiomyopathies', 'aha-acc-2024-hcm'],
    trialReferenceIds: [],
  }),

  // CASE 010 — A5C Stress Echo (Cotrim 2008 exercise-induced dynamic intraventricular gradient)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_019',
    learnerSafeCode: 'ECHO-Q-019',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: 'Apical 5-Chamber Exercise Stress Echo: Dynamic Intraventricular Gradient vs Fixed Valvular AS',
    linkedEchoCaseId: 'echo_case_pilot_010',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually inspect A5C exercise stress cine loop for systolic cavity obliteration / LVOT turbulence and confirm frame clarity before promoting from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Echocardiography principles',
    subcategory: 'Apical 5-chamber dynamic LVOT obstruction',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '42-year-old athletic male with exertional presyncope',
    medicalHistory: 'Normal resting TTE and unobstructed coronary arteries; lightheadedness immediately upon stopping vigorous running.',
    clinicalExamination: 'BP 118/72 mmHg, HR 56 bpm at rest; loud systolic murmur immediately post-exercise.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Apical 5-Chamber (A5C) Exercise Stress Echo cine loop' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop' },
    ],
    clinicalVignette:
      'Inspect this apical 5-chamber (A5C) exercise stress echocardiography cine loop from a 42-year-old athlete with post-exertional presyncope and a normal resting echocardiogram. When continuous-wave Doppler is aligned through the LVOT in this A5C view during exercise, which spectral waveform profile specifically distinguishes a dynamic intraventricular/LVOT gradient from fixed valvular aortic stenosis and mitral regurgitation?',
    options: [
      'A symmetric dome-shaped mid-systolic envelope starting immediately after S1',
      'A holosystolic bell-shaped envelope beginning at mitral valve closure (prior to LVOT ejection) with peak velocity >5.5 m/s',
      'A diastolic decrescendo waveform beginning immediately after aortic valve closure',
      'A concave-to-the-left, late-peaking "dagger-shaped" systolic envelope peaking in late systole that amplifies with upright/post-exercise preload reduction',
      'A flat low-velocity biphasic E/A wave seen only during diastole',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: A symmetric dome-shaped/rounded mid-systolic envelope is characteristic of fixed valvular aortic stenosis, not dynamic obstruction.',
      'Incorrect: A holosystolic envelope starting earlier (during isovolumic contraction) with very high velocity (often 5–6 m/s) identifies *mitral regurgitation*, which commonly contaminates A5C CW beams.',
      'Incorrect: A diastolic decrescendo jet represents aortic regurgitation.',
      'Correct: Dynamic intraventricular/LVOT obstruction progressively narrows during systolic emptying, accelerating flow sharply in mid-to-late systole to produce a classic concave-upward, late-peaking "dagger-shaped" CW Doppler contour that peaks maximally immediately after upright exercise as venous return drops.',
      'Incorrect: E/A waves are diastolic transmitral inflow signals.',
    ],
    correctAnswerExplanation:
      'Dynamic intraventricular and LVOT obstruction can occur not only in HCM but also in athletes, hypertensive sigmoid septum, or volume-depleted hypercontractile ventricles during upright exercise—explaining post-exercise syncope. On A5C CW Doppler, dynamic obstruction produces a late-peaking, concave-to-the-left "dagger-shaped" systolic jet (contrasting with the symmetric mid-systolic parabola of fixed AS and the longer-duration holosystolic MR jet that begins during isovolumic contraction).',
    pathophysiology:
      'Abrupt cessation of leg muscle pumping immediately post-exercise reduces venous return (preload) while sympathetic tone remains high, provoking mid-ventricular/LVOT cavity obliteration and sudden drop in cerebral perfusion.',
    diagnosticReasoningPathway:
      'Step 1: Align CW beam through LVOT in A5C/A3C. Step 2: Distinguish three systolic CW jets: fixed AS (symmetric mid-systolic), dynamic LVOT (late-peaking dagger), MR (longer holosystolic starting earlier, higher peak velocity). Step 3: Verify absence of MR jet contamination using PW mapping.',
    clinicalManagementImplications:
      'Distinguishing physiological/exercise-induced dynamic intraventricular gradients guides hydration, cool-down conditioning, avoidance of vasodilators/diuretics, beta-blocker consideration if symptomatic, and careful exclusion of covert HCM.',
    examinationPearl:
      'On A5C CW Doppler, compare onset and shape: MR starts earliest (isovolumic contraction, holosystolic, ~5–6 m/s); Dynamic LVOT starts after IVCT and peaks LATE ("dagger"); Fixed AS peaks mid-systole (symmetric dome).',
    commonExaminationTrap:
      'Accidentally tracing the high-velocity mitral regurgitation CW jet in A5C and misreporting a massive false LVOT gradient of >120 mmHg!',
    guidelineComparisonNotes:
      '2020 ASE Stress Echocardiography Guidelines endorse upright/semi-supine exercise stress echo (imaging at peak AND immediately post-exercise standing/upright) to unmask dynamic intraventricular gradients.',
    limitationsOfSingleViewOrData:
      '2D A5C cine loops alone show turbulent anatomy qualitatively; pulsed-wave Doppler step-wise mapping from apex to LVOT is needed to localise the exact level of acceleration (mid-cavity vs subaortic LVOT).',
    guidelineIds: ['ase-2020-stress-echo', 'esc-2023-cardiomyopathies'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_020',
    learnerSafeCode: 'ECHO-Q-020',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: 'Differentiating Dynamic LVOT Obstruction from Mitral Regurgitation Contamination on A5C CW Doppler',
    linkedEchoCaseId: 'echo_case_pilot_010',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm Case 010 A5C stress echo loop quality before publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Echocardiography principles',
    subcategory: 'Spectral Doppler differentiation of LVOT vs MR jets',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 105,
    patientDemographics: '42-year-old male undergoing A5C exercise stress echocardiography',
    medicalHistory: 'Evaluated for exertional presyncope; two overlapping high-velocity systolic CW envelopes are noted in the A5C view.',
    clinicalExamination: 'BP 114/70 mmHg, HR 118 bpm immediately post-exercise.',
    investigations: [
      { parameter: 'Jet 1 (A5C CW)', siValue: 'Duration 340 ms, starts immediately at QRS/MV closure, peak velocity 5.4 m/s' },
      { parameter: 'Jet 2 (A5C CW)', siValue: 'Duration 250 ms, starts after 65 ms isovolumic contraction delay, late-peaking dagger 4.0 m/s' },
    ],
    clinicalVignette:
      'During post-exercise apical 5-chamber (A5C) CW Doppler interrogation in a patient with suspected dynamic LVOT obstruction, two overlapping negative systolic envelopes are recorded: Jet 1 lasts 340 ms (starting immediately at mitral closure, peak 5.4 m/s) and Jet 2 lasts 250 ms (starting after a 65 ms isovolumic contraction delay, late-peaking dagger contour, peak 4.0 m/s). Which jet represents the true dynamic LVOT gradient and what is the estimated peak instantaneous LVOT gradient?',
    options: [
      'Jet 1 is the true LVOT gradient (116.6 mmHg); Jet 2 is pulmonary valve ejection',
      'Both jets must be summed to calculate total outflow obstruction (180.6 mmHg)',
      'Jet 1 is tricuspid regurgitation (116.6 mmHg); Jet 2 is mitral stenosis',
      'Neither jet can be interpreted without calculating 220/PHT',
      'Jet 2 is the true dynamic LVOT obstruction (peak gradient 4 × 4.0² = 64.0 mmHg), whereas Jet 1 is holosystolic mitral regurgitation (5.4 m/s, ~117 mmHg LV-to-LA gradient) contaminating the A5C CW beam',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: Jet 1 begins immediately at mitral closure (including isovolumic contraction, total duration 340 ms) and reflects the LV-to-LA mitral regurgitation pressure difference (~117 mmHg), NOT the LVOT gradient!',
      'Incorrect: LVOT and MR jets occur across separate orifices and are NEVER summed.',
      'Incorrect: Tricuspid regurgitation is interrogable in RV views and rarely exceeds 5.4 m/s unless extreme systemic-level PH is present.',
      'Incorrect: 220/PHT applies strictly to native rheumatic mitral stenosis.',
      'Correct: Because mitral regurgitation begins during isovolumic contraction (immediately at mitral closure) and lasts through isovolumic relaxation, it is longer (340 ms) and typically higher velocity (5.4 m/s ≈ LV SBP − LAP). The true dynamic LVOT jet (Jet 2) begins only *after* isovolumic contraction (aortic valve opening), has a shorter ejection duration (250 ms), displays a late-peaking dagger shape, and yields a peak gradient of 4 × 4.0² = 64.0 mmHg.',
    ],
    correctAnswerExplanation:
      'Because the LVOT and mitral valve lie immediately adjacent in the apical 5-chamber and 3-chamber views, a CW Doppler beam frequently intersects BOTH jets simultaneously. Distinguishing them is a classic board-level skill: mitral regurgitation begins immediately upon mitral valve closure (before aortic valve opening), has a longer systolic duration (spanning IVCT + ejection + IVRT), and typically exhibits a higher peak velocity (~5–6 m/s, reflecting LV systolic pressure minus LA pressure). The true dynamic LVOT jet begins *after* the isovolumic contraction interval, has a late-peaking dagger contour, and here yields ΔP = 4 × (4.0)² = 64.0 mmHg.',
    pathophysiology:
      'LV pressure exceeds LA pressure throughout isovolumic contraction and relaxation, driving holosystolic MR, whereas LVOT ejection occurs only while LV pressure exceeds aortic diastolic/systolic pressure.',
    diagnosticReasoningPathway:
      'Step 1: Compare onset timing relative to QRS/ECG (Jet 1 immediate = MR; Jet 2 delayed by IVCT = LVOT). Step 2: Confirm dagger contour of Jet 2. Step 3: Compute 4 × 4.0² = 64.0 mmHg.',
    clinicalManagementImplications:
      'Mistaking a 5.4 m/s MR jet (117 mmHg) for an LVOT gradient could lead to unwarranted septal myectomy or myosin inhibitor overdose in a patient with a much smaller true outflow gradient.',
    examinationPearl:
      'Always verify timing against the simultaneous ECG trace and pulsed-wave colour-guided stepping: MR starts BEFORE LVOT ejection (during IVCT) and lasts LONGER than the LVOT jet.',
    commonExaminationTrap:
      'Automatically measuring the highest-velocity systolic envelope in A5C without checking whether it is MR contamination.',
    guidelineComparisonNotes:
      '2024 AHA/ACC HCM Guidelines and 2020 ASE Stress Echo Guidelines both specifically warn against CW Doppler MR contamination when grading LVOT obstruction.',
    limitationsOfSingleViewOrData:
      'Careful angle tilting between A5C and A3C with colour-guided CW placement is required to cleanly separate the two envelopes.',
    guidelineIds: ['aha-acc-2024-hcm', 'ase-2020-stress-echo'],
  }),
];
