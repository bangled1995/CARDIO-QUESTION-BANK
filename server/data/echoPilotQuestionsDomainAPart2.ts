import type { CardiologyEchoQuestionRecord } from '../../src/types/echoQuestions.ts';
import { buildEchoPilotQuestionRecord } from './echoPilotQuestionHelpers.ts';

/**
 * PHASE 4D — DOMAIN A (PART 2): AUTHENTIC CLINICAL VIDEO INTERPRETATION QUESTIONS
 * Cases 011–019 (18 items: cardio_echo_q_021 .. cardio_echo_q_038)
 */
export const ECHO_PILOT_DOMAIN_A_PART2_QUESTIONS: CardiologyEchoQuestionRecord[] = [
  // CASE 011 — A4C 2D TTE (Rosendahl 2010 post-MI distal septal/apical thinning & akinesia)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_021',
    learnerSafeCode: 'ECHO-Q-021',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'Apical 4-Chamber Regional Wall Motion: Distal Septal and Apical Akinesia Coronary Territory',
    linkedEchoCaseId: 'echo_case_pilot_011',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually confirm A4C distal interventricular septal and apical wall thinning/akinesia and absence of apical foreshortening before moving from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Acute coronary syndromes',
    subcategory: '17-segment LV wall motion and coronary territories',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '64-year-old male post-anterior myocardial infarction',
    medicalHistory: 'Late-presenting anterior STEMI 6 months ago; follow-up TTE for regional remodelling.',
    clinicalExamination: 'BP 118/72 mmHg, HR 68 bpm, mild dyskinetic apical impulse.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Apical 4-Chamber (A4C) 2D TTE cine loop' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop' },
    ],
    clinicalVignette:
      'Review this apical 4-chamber (A4C) cine loop from a 64-year-old man with prior myocardial infarction and distal septal/apical thinning and akinesia. In the ASE/EACVI 17-segment model, which coronary artery territory classically supplies the apical septum and LV apex visualised in this view?',
    options: [
      'Left anterior descending (LAD) coronary artery',
      'Proximal right coronary artery (RCA) exclusively',
      'First obtuse marginal branch of the left circumflex (LCx) artery exclusively',
      'Isolated right ventricular acute marginal branch',
      'Conus branch of the right coronary artery',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: In the ASE/EACVI 17-segment model, the LAD classically supplies the anterior wall, anteroseptum, apical septum (segment 14), and true apical cap (segment 17).',
      'Incorrect: The RCA typically supplies the basal and mid inferior/inferoseptal segments (and RV free wall), not isolated distal septal/apical anterior infarction.',
      'Incorrect: The LCx supplies the anterolateral and inferolateral walls (lateral segments in A4C and A3C).',
      'Incorrect: Acute marginal branches supply the RV free wall, not the LV apex.',
      'Incorrect: The conus branch supplies the RVOT.',
    ],
    correctAnswerExplanation:
      'In the ASE/EACVI 17-segment LV model, the apical 4-chamber view interrogates the basal/mid inferoseptum (RCA), apical septum and apex (LAD), and basal/mid/apical anterolateral wall (LCx/diagonal). Distal septal and apical wall thinning with systolic akinesia/dyskinesia is the classic echocardiographic signature of transmural LAD myocardial infarction.',
    pathophysiology:
      'Transmural LAD necrosis replaces contractile myocardium with thin, bright, non-thickening fibrous scar, which loses inward systolic thickening (akinesia = WMSI score 3) or bulges outward in systole (dyskinesia = score 4).',
    diagnosticReasoningPathway:
      'Step 1: Identify A4C walls (septum on left, lateral wall on right, apex at top). Step 2: Localise thinning/akinesia to apical septum and apex. Step 3: Map to LAD territory.',
    clinicalManagementImplications:
      'Thinning (<5–6 mm) and bright akinetic myocardium suggests non-viable transmural scar and raises risk of apical mural thrombus and ventricular arrhythmias.',
    examinationPearl:
      'In A4C: Basal/mid inferoseptum = RCA; Apical septum & apex = LAD; Basal/mid anterolateral = LCx. Always assess wall *thickening* (not just passive inward tethering motion).',
    commonExaminationTrap:
      'Confusing passive translational motion of a neighbouring healthy segment with true active systolic wall thickening.',
    guidelineComparisonNotes:
      'ASE/EACVI 2015 Chamber Quantification standardises the 17-segment coronary territory map used across TTE, stress echo, CMR, and nuclear cardiology.',
    limitationsOfSingleViewOrData:
      'A single A4C plane omits the anterior and inferior walls (A2C) and anteroseptal/inferolateral walls (A3C); full 17-segment WMSI requires all three apical views plus PSAX.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'esc-2023-acs'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_022',
    learnerSafeCode: 'ECHO-Q-022',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'Post-Anterior MI Apical Akinesia: Contrast Screening for LV Apical Thrombus and Anticoagulation',
    linkedEchoCaseId: 'echo_case_pilot_011',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Verify Case 011 A4C loop clarity prior to publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Acute coronary syndromes',
    subcategory: 'Post-MI LV thrombus detection and management',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old male with anterior STEMI and apical akinesia',
    medicalHistory: 'Late-presenting anterior MI 2 weeks ago; apical akinesia on A4C TTE with equivocal apical near-field echogenicity.',
    clinicalExamination: 'BP 116/72 mmHg, HR 72 bpm, neurologically intact.',
    investigations: [
      { parameter: 'Non-Contrast A4C TTE', siValue: 'Apical akinesia with equivocal apical echogenic shadow' },
      { parameter: 'Current Therapy', siValue: 'DAPT (aspirin + ticagrelor), high-intensity statin, ACEi, beta-blocker' },
    ],
    clinicalVignette:
      'Two weeks after a late-presenting anterior STEMI, a 64-year-old man has apical akinesia on non-contrast A4C TTE with an equivocal echogenic density near the apex that could represent either near-field clutter or an LV mural thrombus. What is the most appropriate immediate diagnostic step?',
    options: [
      'Assume the density is near-field artefact and continue DAPT alone without further imaging',
      'Perform contrast-enhanced TTE (ultrasound enhancing agent) immediately—and contrast-enhanced cardiac MRI (EGE/LGE) if still uncertain—to confirm or exclude LV apical thrombus',
      'Start lifelong triple therapy empirically without confirming whether thrombus exists',
      'Order transoesophageal echocardiography (TOE) to image the LV apex directly',
      'Perform exercise treadmill stress echocardiography to test apical viability',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Leaving an unconfirmed post-anterior MI LV thrombus untreated carries a high risk of disabling cardioembolic stroke.',
      'Correct: Non-contrast TTE misses nearly half of small/laminar post-MI LV thrombi; intravenous ultrasound enhancing agent (contrast TTE) dramatically improves sensitivity and specificity (distinguishing an avascular filling defect from near-field clutter or trabeculations), with contrast-enhanced CMR (EGE/LGE) as the gold standard if equivocal.',
      'Incorrect: Adding oral anticoagulation to antiplatelet therapy substantially increases major bleeding risk and should only follow objective confirmation of LV thrombus.',
      'Incorrect: The LV apex is in the far field on TOE, making TOE poor for LV apical thrombus detection.',
      'Incorrect: Exercise stress testing is inappropriate for ruling out a fresh apical thrombus 2 weeks post-MI.',
    ],
    correctAnswerExplanation:
      'Anterior MI with apical akinesia/dyskinesia satisfies Virchow’s triad (endothelial injury, apical blood stasis, hypercoagulability). Because non-contrast TTE has low sensitivity (~30–50%) for laminar apical thrombi and high false-positive rates from near-field reverberations, contrast-enhanced TTE (showing a discrete avascular filling defect adherent to an akinetic wall) or cardiac MRI with early/late gadolinium enhancement is recommended by the 2023 ESC ACS Guidelines. Confirmed LV thrombus warrants oral anticoagulation (VKA or DOAC per multidisciplinary bleeding/ischaemic balance) for 3–6 months with repeat imaging.',
    pathophysiology:
      'Akinetic thinned apical scar eliminates systolic washout, promoting laminated fibrin–platelet thrombus formation along the injured endocardium.',
    diagnosticReasoningPathway:
      'Step 1: Recognise high-risk anterior MI apical akinesia + equivocal apical density. Step 2: Order contrast TTE (and CMR if still equivocal; never TOE for LV apex). Step 3: Anticoagulate only upon confirmation, then re-image at 3–6 months.',
    clinicalManagementImplications:
      'Targeted contrast TTE avoids both missed cardioembolic strokes and unnecessary major bleeding from unconfirmed anticoagulation.',
    examinationPearl:
      'For suspected LV apical thrombus: Contrast TTE first → Cardiac MRI (EGE/LGE) is gold standard; NEVER rely on non-contrast TTE alone or TOE.',
    commonExaminationTrap:
      'Ordering TOE to evaluate an LV apical thrombus (TOE excels for LA appendage thrombus, NOT LV apex thrombus).',
    guidelineComparisonNotes:
      '2023 ESC ACS Guidelines and AHA scientific statements recommend contrast TTE or CMR when LV thrombus is suspected after anterior MI, with 3–6 months anticoagulation if confirmed.',
    limitationsOfSingleViewOrData:
      'Single-view non-contrast A4C cannot reliably distinguish laminar thrombus from false tendons, prominent trabeculations, or near-field clutter.',
    guidelineIds: ['esc-2023-acs', 'ase-eacvi-2015-chamber-quantification'],
  }),

  // CASE 012 — PSAX Papillary 2D TTE (Jaarsma 2013 subtle chronic inferior MI echo vs CMR)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_023',
    learnerSafeCode: 'ECHO-Q-023',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'PSAX Papillary Muscle Subtle Chronic Inferior Infarct: Limitations of Visual Wall Motion vs CMR LGE',
    linkedEchoCaseId: 'echo_case_pilot_012',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually assess PSAX mid-inferior wall thickening subtlety and confirm why small subendocardial infarcts may appear near-normal visually before promoting from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Advanced cardiac imaging',
    subcategory: 'Echo vs CMR sensitivity in subendocardial MI',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '61-year-old male with prior non-ST-elevation MI',
    medicalHistory: 'Previous RCA territory NSTEMI 1 year ago; undergoing multimodal ischaemic scar assessment.',
    clinicalExamination: 'BP 126/78 mmHg, HR 64 bpm, normal cardiac exam.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'PSAX — Papillary muscle (2D TTE cine loop)' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop' },
    ],
    clinicalVignette:
      'Review this parasternal short-axis (PSAX) papillary muscle cine loop from a 61-year-old man with a prior small inferior non-ST-elevation myocardial infarction where visual wall motion appears subtle or near-normal. Why can resting 2D echocardiography miss a subendocardial inferior myocardial infarction that is clearly detected by late gadolinium enhancement cardiac MRI (LGE-CMR)?',
    options: [
      '2D echocardiography cannot visualise the inferior myocardial wall from any acoustic window',
      'Subendocardial infarcts always cause hyperdynamic thickening on CMR but dyskinesia on TTE',
      'Preserved epicardial/mid-myocardial circumferential fibre thickening can visually mask limited subendocardial scar (<25–50% transmurality) on resting 2D echo, whereas LGE-CMR directly images myocardial scar at ~1–2 mm resolution',
      'Cardiac MRI detects myocardial scar exclusively by measuring mitral inflow E/A ratios',
      'Resting 2D echo has higher spatial resolution for subendocardial fibrosis than LGE-CMR',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Both PSAX and apical 2-chamber views visualise the inferior wall well.',
      'Incorrect: Subendocardial scar impairs longitudinal strain subtly while radial/epicardial thickening remains largely preserved.',
      'Correct: Visual 2D wall thickening relies mainly on radial/circumferential contraction driven by mid-wall and epicardial layers; therefore, small subendocardial infarcts (<25–50% wall thickness) often appear visually normokinetic at rest, whereas LGE-CMR directly highlights subendocardial fibrosis and 2D longitudinal strain (GLS/regional strain) can detect subtle impairment.',
      'Incorrect: LGE-CMR detects gadolinium retention in expanded extracellular fibrous scar space, not mitral inflow Doppler.',
      'Incorrect: LGE-CMR is the reference standard for detecting small subendocardial myocardial infarcts, far surpassing resting visual 2D echo.',
    ],
    correctAnswerExplanation:
      'Myocardial necrosis proceeds as a wavefront from subendocardium to epicardium. When infarction remains confined to the inner subendocardial layer (<25–50% transmurality), preserved mid-myocardial and epicardial fibres maintain near-normal visual radial thickening on resting 2D echocardiography. Consequently, subtle chronic inferior infarcts are frequently overlooked on visual PSAX assessment alone, whereas LGE-CMR directly visualises subendocardial scar and regional longitudinal strain reveals early longitudinal deformation loss.',
    pathophysiology:
      'Subendocardial longitudinal fibres are most susceptible to ischaemia, whereas outer circumferential/epicardial fibres sustain overall visual radial thickening until transmurality exceeds ~20–50%.',
    diagnosticReasoningPathway:
      'Step 1: Localise the mid-inferior segment at the bottom of the PSAX papillary plane (6 o’clock). Step 2: Recognise visual insensitivity of resting 2D TTE for small subendocardial scars. Step 3: Integrate regional longitudinal strain and LGE-CMR.',
    clinicalManagementImplications:
      'A visually "normal" resting TTE never rules out prior subendocardial MI or significant coronary artery disease; CMR LGE also quantifies transmurality (<50% = viable) when planning revascularisation.',
    examinationPearl:
      'Subendocardial MI (<25–50% transmurality) often has NORMAL resting visual wall motion on 2D TTE! Use regional longitudinal strain and LGE-CMR when prior NSTEMI or MINOCA is suspected.',
    commonExaminationTrap:
      'Excluding prior myocardial infarction or coronary disease solely because resting 2D PSAX wall motion looks normal.',
    guidelineComparisonNotes:
      '2024 ESC Chronic Coronary Syndromes and 2023 ESC ACS Guidelines recommend LGE-CMR (Class I in MINOCA / uncertain viability) to detect subtle subendocardial ischaemic scar missed by TTE.',
    limitationsOfSingleViewOrData:
      'A single mid-ventricular PSAX loop omits basal and apical inferior segments (which must be corroborated in A2C) and lacks strain or LGE tissue characterisation.',
    guidelineIds: ['esc-2024-ccs', 'esc-2023-acs'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_024',
    learnerSafeCode: 'ECHO-Q-024',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'Chronic Ischaemic Inferior Wall Assessment: Viability Criteria Across Echo, Dobutamine Stress and CMR',
    linkedEchoCaseId: 'echo_case_pilot_012',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm Case 012 PSAX loop quality before publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Chronic coronary syndromes',
    subcategory: 'Myocardial viability multimodal interpretation',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '61-year-old male with chronic inferior wall hypokinesia and RCA CTO',
    medicalHistory: 'Multivessel CAD with ischaemic LV dysfunction (LVEF 36%) evaluated for myocardial viability.',
    clinicalExamination: 'BP 120/74 mmHg, HR 64 bpm, mild exertional angina.',
    investigations: [
      { parameter: 'Resting TTE Wall Thickness (inferior)', siValue: '9 mm (preserved >6 mm)' },
      { parameter: 'Low-Dose Dobutamine (10 µg/kg/min)', siValue: 'Clear improvement in inferior wall thickening' },
      { parameter: 'High-Dose Dobutamine (40 µg/kg/min)', siValue: 'Deterioration to hypokinesis/akinesis (biphasic response)' },
    ],
    clinicalVignette:
      'A 61-year-old man with chronic right coronary artery disease and resting inferior hypokinesis (end-diastolic thickness 9 mm) undergoes dobutamine stress echocardiography. The inferior wall improves markedly at low-dose dobutamine (10 µg/kg/min) and then deteriorates at high-dose dobutamine (40 µg/kg/min). What does this biphasic response signify?',
    options: [
      'Transmural non-viable myocardial scar unlikely to recover function',
      'Non-ischaemic dilated cardiomyopathy unrelated to coronary disease',
      'Normal hyperdynamic stress response ruling out significant RCA stenosis',
      'Viable hibernating myocardium supplied by a haemodynamically significant flow-limiting coronary stenosis (highest positive predictive value for functional recovery after revascularisation)',
      'Dobutamine-induced dynamic LVOT obstruction invalidating the study',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Transmural scar shows *no* contractile improvement at any dobutamine dose (typically thinned <5–6 mm with >50% LGE on CMR).',
      'Incorrect: Non-ischaemic cardiomyopathy classically shows sustained improvement across doses without high-dose ischaemic worsening.',
      'Incorrect: High-dose deterioration confirms inducible demand ischaemia in a stenotic territory.',
      'Correct: A **biphasic response** (contractile augmentation at low-dose 5–10 µg/kg/min proving viability, followed by deterioration at high-dose 20–40 µg/kg/min proving flow-limiting stenosis) has the highest specificity and positive predictive value on dobutamine stress echo for regional recovery after revascularisation.',
      'Incorrect: Regional biphasic inferior-wall change reflects coronary ischaemia/viability, not LVOT obstruction.',
    ],
    correctAnswerExplanation:
      'Four responses occur on dobutamine stress echo in dysfunctional segments: (1) Biphasic (low-dose improvement → high-dose worsening) = viable hibernating myocardium with severe flow-limiting stenosis (highest predictor of recovery); (2) Sustained improvement = viable myocardium without critical residual stenosis (stunning or non-ischaemic); (3) Worsening without initial improvement = ischaemia with minimal reserve; (4) No change = non-viable scar (correlating with wall thickness <5–6 mm and >50% LGE on CMR). Note also that per REVIVED-BCIS2 and 2024 ESC CCS Guidelines, viability testing guides surgical/angina strategy rather than proving survival benefit from routine PCI in asymptomatic ischaemic HFrEF.',
    pathophysiology:
      'Hibernating myocytes retain intact beta-adrenergic contractile reserve at low-dose inotropic stimulation, but demand outstrips severely restricted coronary flow reserve at high doses, inducing recurrent ischaemic stunning.',
    diagnosticReasoningPathway:
      'Step 1: Note preserved resting wall thickness (9 mm >6 mm). Step 2: Identify classic biphasic pattern (low-dose recruitment + high-dose ischaemia). Step 3: Integrate with contemporary evidence (STICH / REVIVED-BCIS2).',
    clinicalManagementImplications:
      'Guides Heart Team revascularisation decisions alongside angina burden, anatomy (CABG vs PCI), and optimal GDMT.',
    examinationPearl:
      'Biphasic response on dobutamine stress echo = Viable + Flow-limiting stenosis (highest PPV for wall motion recovery); Sustained improvement = Viable without critical stenosis; No change + thinned <5–6 mm = Scar.',
    commonExaminationTrap:
      'Confusing sustained improvement (viable without critical ischaemia) with biphasic response, or overlooking that REVIVED-BCIS2 showed PCI did not improve mortality over OMT despite viability.',
    guidelineComparisonNotes:
      '2020 ASE Stress Echo Guidelines detail the 4 dobutamine viability responses; 2024 ESC CCS Guidelines contextualise viability testing within CABG vs OMT Heart Team decisions.',
    limitationsOfSingleViewOrData:
      'Beta-blockers attenuate dobutamine heart-rate/contractile response; CMR LGE (<25–50% transmurality) offers superior spatial precision for subendocardial viability.',
    guidelineIds: ['ase-2020-stress-echo', 'esc-2024-ccs'],
    trialReferenceIds: [],
  }),

  // CASE 013 — A4C Colour Doppler (Aggeli 2010 carcinoid severe TR)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_025',
    learnerSafeCode: 'ECHO-Q-025',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Apical 4-Chamber Colour Doppler in Carcinoid Heart Disease: Fixed Retracted Tricuspid Leaflets and Severe TR',
    linkedEchoCaseId: 'echo_case_pilot_013',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually inspect A4C tricuspid leaflet thickening/retraction, malcoaptation gap, and wide laminar-appearing colour TR jet before promoting from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Valvular heart disease',
    subcategory: 'Primary tricuspid regurgitation and carcinoid heart disease',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '58-year-old female with metastatic midgut neuroendocrine tumour',
    medicalHistory: 'Facial flushing, secretory diarrhoea, hepatic metastases, progressive ascites and pedal oedema.',
    clinicalExamination: 'BP 114/70 mmHg, HR 82 bpm, giant CV waves in JVP, pulsatile hepatomegaly.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Apical 4-Chamber (A4C) Colour Doppler cine loop' },
      { parameter: '24h Urine 5-HIAA', siValue: 'Markedly elevated' },
    ],
    clinicalVignette:
      'Review this apical 4-chamber Colour Doppler cine loop from a 58-year-old woman with metastatic neuroendocrine tumour (carcinoid syndrome) and severe right-sided heart failure. What is the hallmark echocardiographic valve appearance of carcinoid heart disease, and why are left-sided valves classically spared in the absence of a shunt or bronchial tumour?',
    options: [
      'Elongated hypermobile myxomatous mitral leaflets with prolapse; left-sided valves are spared by low systemic pressure',
      'Calcified aortic valve stenosis with mitral annular calcification; left-sided valves are spared by atrial natriuretic peptide',
      'Large mobile oscillating vegetations confined strictly to the left atrial appendage',
      'Isolated systolic anterior motion of the mitral valve without tricuspid involvement',
      'Thickened, fibrotic, immobile, retracted tricuspid (and pulmonary) leaflets fixed in a semi-open position causing severe malcoaptation TR/PR; left-sided valves are spared because pulmonary endothelium monoamine oxidase inactivates circulating serotonin before blood reaches the left heart',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: Myxomatous prolapse affects the mitral valve, whereas carcinoid plaques stiffen and retract right-sided valves.',
      'Incorrect: Calcific AS/MAC is degenerative, not carcinoid-mediated.',
      'Incorrect: Vegetations indicate infective or marantic endocarditis, not carcinoid fibrous endocardial plaques.',
      'Incorrect: SAM is a feature of HCM, not carcinoid heart disease.',
      'Correct: Circulating serotonin (5-HT) from hepatic metastases induces glistening white fibrous endocardial plaques on the tricuspid and pulmonary valves, fixing leaflets in a rigid semi-open position with wide malcoaptation TR and/or PS/PR. Pulmonary endothelial enzymes inactivate serotonin across the lung capillary bed, sparing left-sided valves unless a PFO/ASD (right-to-left shunt), bronchial carcinoid, or overwhelming serotonin load is present.',
    ],
    correctAnswerExplanation:
      'Carcinoid heart disease (Hedinger syndrome) is characterised by plaque-like endocardial fibrosis coating the tricuspid and pulmonary valves, rendering leaflets thickened, shortened, and frozen in a semi-open position ("dagger-like" low-velocity triangular CW TR envelope due to rapid RA–RV pressure equalisation). Because pulmonary vascular monoamine oxidase degrades serotonin as blood traverses the lungs, left-sided valves are spared unless a right-to-left shunt (PFO/ASD — screen with agitated saline bubble study!) or bronchial neuroendocrine tumour bypasses pulmonary clearance.',
    pathophysiology:
      'Serotonin-stimulated 5-HT2B receptors on cardiac myofibroblasts drive dense collagenous plaque deposition on right-sided valve surfaces and subvalvular chordae.',
    diagnosticReasoningPathway:
      'Step 1: Recognise carcinoid syndrome + severe TR on A4C colour Doppler. Step 2: Recall fixed, retracted, semi-open tricuspid/pulmonary leaflets. Step 3: Screen pulmonary valve AND perform agitated saline bubble contrast for PFO if left-sided valve thickening is noted.',
    clinicalManagementImplications:
      'In well-controlled metastatic NET with severe symptomatic carcinoid TR/PR, timely surgical bioprosthetic tricuspid (and pulmonary) valve replacement improves symptoms and survival; always screen for PFO and control carcinoid crisis with octreotide perioperatively.',
    examinationPearl:
      'If a patient with carcinoid heart disease has LEFT-sided valve involvement, immediately perform an agitated saline bubble study to look for a PFO/ASD (or check for a bronchial primary)!',
    commonExaminationTrap:
      'Underestimating severe/torrential TR because rapid RA–RV pressure equalisation produces a *low-velocity* laminar-appearing jet (and low estimated RVSP despite severe volume overload).',
    guidelineComparisonNotes:
      'ASE 2017 Native Regurgitation and 2025 ESC/EACTS VHD Guidelines emphasise multiparametric TR grading (VC ≥7 mm, dense triangular early-peaking CW jet, hepatic vein systolic flow reversal) and caution that PASP is systematically underestimated in free/torrential TR.',
    limitationsOfSingleViewOrData:
      'A4C alone omits the pulmonary valve (must interrogate PSAX/RVOT views) and subcostal hepatic vein PW Doppler (systolic flow reversal).',
    guidelineIds: ['ase-2017-native-regurgitation', 'esc-eacts-2025-vhd'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_026',
    learnerSafeCode: 'ECHO-Q-026',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Severe / Torrential Tricuspid Regurgitation: Why Simplified Bernoulli Underestimates PASP and Hepatic Vein Confirmation',
    linkedEchoCaseId: 'echo_case_pilot_013',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm Case 013 A4C colour Doppler clarity before publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Valvular heart disease',
    subcategory: 'Severe/torrential TR haemodynamic pitfalls',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '58-year-old female with severe wide-open primary TR',
    medicalHistory: 'Carcinoid heart disease with fixed retracted tricuspid leaflets and massive right atrial dilatation.',
    clinicalExamination: 'BP 110/68 mmHg, HR 80 bpm, giant V waves in JVP, pulsatile liver.',
    investigations: [
      { parameter: 'TR CW Envelope', siValue: 'Dense, triangular, early-peaking ("dagger-like"), peak velocity 2.2 m/s' },
      { parameter: 'Subcostal Hepatic Vein PW', siValue: 'Holosystolic flow reversal' },
      { parameter: 'Vena Contracta Width', siValue: '12 mm (massive/torrential range)' },
    ],
    clinicalVignette:
      'In a 58-year-old woman with wide-open carcinoid tricuspid regurgitation (vena contracta 12 mm, holosystolic hepatic vein flow reversal), CW Doppler shows a dense, triangular, early-peaking TR envelope with a peak velocity of only 2.2 m/s. How should this low peak TR velocity (2.2 m/s) be interpreted?',
    options: [
      'It reflects rapid systolic equalisation of right ventricular and right atrial pressures ("ventricularisation" of the RA) across a huge non-restrictive orifice—confirming severe/torrential TR and rendering simplified Bernoulli PASP estimation unreliable',
      'It confirms mild benign tricuspid regurgitation because TR velocity is <2.8 m/s',
      'It proves normal pulmonary arterial systolic pressure (<25 mmHg) and excludes pulmonary hypertension definitively',
      'It indicates concomitant severe tricuspid stenosis with high diastolic gradient',
      'It proves normal right atrial pressure of 3 mmHg',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: In wide-open severe/torrential TR, the huge regurgitant orifice eliminates the pressure barrier between RV and RA, causing a massive RA v-wave ("ventricularisation") and rapid pressure equalisation—producing a low-velocity, dense, triangular early-peaking CW envelope where 4V² + RAP severely underestimates true PASP!',
      'Incorrect: Peak TR velocity reflects the RV–RA pressure *gradient*, NOT regurgitant volume/severity; wide-open severe TR characteristically has a low velocity.',
      'Incorrect: Both 2022 ESC/ERS PH and ASE 2025 Right Heart Guidelines explicitly warn that severe/torrential TR invalidates Bernoulli PASP estimation and can mask underlying PH.',
      'Incorrect: Tricuspid stenosis produces a prolonged diastolic inflow gradient, not a low-velocity systolic TR jet.',
      'Incorrect: Giant CV waves and hepatic vein systolic reversal reflect severely *elevated* right atrial pressure, not 3 mmHg.',
    ],
    correctAnswerExplanation:
      'A classic board pitfall is equating low TR velocity with mild TR or normal pulmonary pressures. In wide-open severe or torrential TR (e.g. carcinoid, leaflet flail, advanced annular dilatation), the RV and RA act almost as a single chamber in systole: right atrial pressure surges rapidly (giant v-wave), collapsing the RV–RA pressure difference early in systole. This produces a dense, triangular, early-peaking ("V-wave cut-off") CW jet with low peak velocity (<2.5 m/s) while invalidating simplified Bernoulli PASP estimation.',
    pathophysiology:
      'By Bernoulli’s principle, ΔP = P_RV − P_RA; when massive regurgitant flow raises P_RA sharply toward P_RV, velocity drops despite huge regurgitant volume and elevated pulmonary pressure.',
    diagnosticReasoningPathway:
      'Step 1: Observe vena contracta 12 mm + hepatic vein systolic reversal + dense triangular CW jet → severe/torrential TR. Step 2: Recognise low TRV (2.2 m/s) = RA ventricularisation / V-wave cut-off. Step 3: Refuse to report Bernoulli PASP as reliable; perform RHC if exact PASP/PVR is needed.',
    clinicalManagementImplications:
      'If valve surgery or transcatheter tricuspid intervention is planned, right heart catheterisation is mandatory to measure true pulmonary artery pressures and pulmonary vascular resistance.',
    examinationPearl:
      'Dense, triangular, early-peaking CW TR jet ("V-wave cut-off sign") + hepatic vein systolic reversal = Severe/Torrential TR AND invalidates simplified Bernoulli PASP!',
    commonExaminationTrap:
      'Reporting "normal PASP ~24 mmHg, mild TR" solely because peak TR velocity is 2.2 m/s.',
    guidelineComparisonNotes:
      'ASE 2017 Native Regurgitation, ASE 2025 Right Heart Guidelines, and 2025 ESC/EACTS VHD Guidelines all emphasise the V-wave cut-off sign and warn against trusting Bernoulli PASP in severe/torrential TR.',
    limitationsOfSingleViewOrData:
      'Hepatic vein systolic reversal can also be influenced by atrial fibrillation or AV dissociation; integrate vena contracta, 3D VC area, RA/RV dilation, and clinical JVP waves.',
    guidelineIds: ['ase-2017-native-regurgitation', 'ase-2025-right-heart-ph', 'esc-eacts-2025-vhd'],
  }),

  // CASE 014 — PLAX Colour Doppler (Minardi 2011 Carpentier-Edwards aortic bioprosthesis)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_027',
    learnerSafeCode: 'ECHO-Q-027',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'PLAX Colour Doppler of an Aortic Bioprosthesis: Acoustic Shadowing and Paravalvular vs Transvalvular Jets',
    linkedEchoCaseId: 'echo_case_pilot_014',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually verify PLAX Carpentier-Edwards aortic bioprosthesis sewing-ring echo signature, acoustic shadowing cone, and colour flow alignment before promoting from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Valvular heart disease',
    subcategory: 'Aortic bioprosthesis TTE evaluation',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '73-year-old male post-surgical aortic bioprosthesis',
    medicalHistory: 'Stented pericardial aortic bioprosthesis implanted 3 years ago; routine surveillance echocardiography.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, soft grade 2/6 systolic flow murmur, no diastolic murmur.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Parasternal Long-Axis (PLAX) Colour Doppler cine loop' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop' },
    ],
    clinicalVignette:
      'Review this parasternal long-axis (PLAX) Colour Doppler cine loop of a stented aortic bioprosthesis. According to the 2024 ASE Prosthetic Valve Imaging Guidelines, which anatomic feature distinguishes a **paravalvular** aortic regurgitant leak from a **transvalvular** (intraprosthetic) regurgitant jet, and which complementary TTE plane is mandatory to map its circumferential extent?',
    options: [
      'Paravalvular leaks arise strictly at the central cusp coaptation point; subcostal IVC view maps circumferential extent',
      'Paravalvular leaks originate *outside* the prosthetic sewing ring (between the ring and native aortic annulus); parasternal short-axis (PSAX) aortic-level colour Doppler (plus TOE/3D when shadowed) is mandatory to define circumferential percentage (<10% mild, ≥30% severe)',
      'Bioprosthetic valves routinely exhibit large eccentric paravalvular washing jets as a normal design feature',
      'PLAX colour Doppler alone completely excludes posterior paravalvular regurgitation because acoustic shadowing never affects bioprostheses',
      'Paravalvular regurgitation is graded solely by measuring left ventricular wall thickness',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Central cusp coaptation jets are *transvalvular* (intraprosthetic), not paravalvular.',
      'Correct: Per ASE 2024 Prosthetic Valve Guidelines, paravalvular leaks arise outside the sewing ring along the native annular interface; PSAX at the aortic valve level maps the jet’s clock-face location and circumferential extent (<10% mild, 10–29% moderate, ≥30% severe), supplemented by TOE/3D or CMR whenever acoustic shadowing obscures the posterior ring.',
      'Incorrect: Physiologic trivial closing/washing jets are small, central, low-momentum *transvalvular* jets—never large paravalvular jets (which are always pathologic).',
      'Incorrect: Stented bioprosthetic sewing rings and struts cast posterior acoustic shadows that frequently mask posterior paravalvular leaks on PLAX TTE.',
      'Incorrect: LV wall thickness does not grade prosthetic regurgitation.',
    ],
    correctAnswerExplanation:
      'Differentiating transvalvular regurgitation (structural cusp tear, degeneration, prolapse) from paravalvular leak (dehiscence, suture-line gap, annular calcification, endocarditis) fundamentally changes therapy (valve-in-valve/redo replacement vs paravalvular plug closure or endocarditis surgery). Under ASE 2024 Prosthetic Valve Guidelines, colour Doppler across PLAX, PSAX (mapping circumferential extent: <10% mild, ≥30% severe), and apical views is essential, with low threshold for TOE or CMR phase-contrast imaging when prosthetic shadowing obscures jets.',
    pathophysiology:
      'Bioprosthetic stents and sewing rings strongly reflect ultrasound, casting distal acoustic shadows that hide posterior jets on TTE (whereas TOE interrogates from the posterior oesophagus, unmasking posterior prosthetic pathology).',
    diagnosticReasoningPathway:
      'Step 1: Identify stented aortic bioprosthesis in PLAX and recognise posterior shadowing zone. Step 2: Distinguish origin inside (transvalvular) vs outside (paravalvular) sewing ring. Step 3: Add PSAX circumferential mapping + holodiastolic descending aortic flow reversal + TOE/CMR if shadowed.',
    clinicalManagementImplications:
      'Moderate-to-severe paravalvular regurgitation carries high risk of heart failure and mechanical haemolytic anaemia and requires Heart Team assessment for percutaneous closure or surgical revision (after excluding infective endocarditis).',
    examinationPearl:
      'Prosthetic AR circumferential extent on PSAX (ASE 2024): <10% mild, 10–29% moderate, ≥30% severe; ALWAYS check descending thoracic aortic holodiastolic flow reversal as an unshadowed haemodynamic anchor!',
    commonExaminationTrap:
      'Missing a severe posterior paravalvular aortic leak on TTE due to sewing-ring acoustic shadowing because suprasternal descending aortic Doppler and TOE were omitted.',
    guidelineComparisonNotes:
      'ASE 2024 Prosthetic Valve Guidelines (Zoghbi et al., JASE 2024) provide updated multiparametric grading of both surgical and transcatheter (TAVI) paravalvular regurgitation.',
    limitationsOfSingleViewOrData:
      'Single-view PLAX colour Doppler cannot quantify circumferential leak extent, pressure half-time, or transvalvular mean gradient/DVI.',
    guidelineIds: ['ase-2024-prosthetic-valves', 'esc-eacts-2025-vhd'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_028',
    learnerSafeCode: 'ECHO-Q-028',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Aortic Bioprosthesis Surveillance Schedule and Postoperative Fingerprint Study',
    linkedEchoCaseId: 'echo_case_pilot_014',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm Case 014 PLAX bioprosthesis loop clarity before publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Valvular heart disease',
    subcategory: 'Bioprosthetic valve longitudinal surveillance',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '73-year-old male 4 weeks post-surgical aortic bioprosthesis',
    medicalHistory: 'Uncomplicated surgical Carpentier-Edwards aortic bioprosthesis implantation; asymptomatic and recovering well.',
    clinicalExamination: 'BP 124/76 mmHg, HR 68 bpm, clean sternotomy, normal heart sounds.',
    investigations: [
      { parameter: 'Timing', siValue: '30 days post-implantation (euvolaemic, haemoglobin normalised)' },
    ],
    clinicalVignette:
      'A 73-year-old man is 30 days post-uncomplicated surgical aortic bioprosthesis replacement and completely asymptomatic. Under the 2025 ESC/EACTS VHD Guidelines and 2024 ASE Prosthetic Valve Guidelines, what is the recommended timing for his baseline "fingerprint" TTE and subsequent routine echocardiographic surveillance if he remains asymptomatic?',
    options: [
      'No baseline TTE is required if intraoperative TOE was satisfactory; perform TTE only if symptoms develop',
      'Perform routine TOE every 6 months indefinitely in all asymptomatic bioprosthesis patients',
      'Perform a comprehensive baseline "fingerprint" TTE at ~30 days (1–3 months) post-implantation once haemodynamics stabilise, followed by annual clinical review and routine TTE annually (ESC) or at 5 years then annually (or earlier for high-risk/younger patients) and immediately for any new symptoms or murmur',
      'Perform weekly TTE for the first year and then discontinue follow-up after year 3',
      'Replace echocardiography with annual chest radiographs for bioprosthetic leaflet screening',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Intraoperative TOE under general anaesthesia/altered loading cannot replace a 30-day awake baseline TTE fingerprint study.',
      'Incorrect: Routine invasive serial TOE in asymptomatic patients is never indicated.',
      'Correct: Both 2025 ESC/EACTS VHD and ASE 2024 Prosthetic Valve Guidelines emphasise a mandatory baseline "fingerprint" TTE at ~30 days (1–3 months) post-implantation (after anaemia/hyperdynamic surgical state resolves) to record baseline mean gradient, Vmax, DVI, EOA, and AT; thereafter, ESC recommends annual TTE after bioprosthetic valve implantation (and ACC/AHA recommends 5y/10y then annually for surgical bioprostheses, or annually post-TAVI), plus immediate TTE for any new symptoms or murmur.',
      'Incorrect: Weekly TTE is unnecessary, and structural valve degeneration accelerates *after* years 5–10—so stopping follow-up at year 3 would miss SVD.',
      'Incorrect: Chest X-rays cannot assess bioprosthetic leaflet thickening, haemodynamic gradients, or regurgitation.',
    ],
    correctAnswerExplanation:
      'Because normal prosthetic Doppler profiles vary widely by valve model, size, and patient BSA, a comprehensive awake baseline "fingerprint" TTE at ~30 days (1–3 months) post-implantation is mandatory (Class I). Recording baseline mean gradient, Vmax, DVI, EOA, acceleration time, and any paravalvular jet enables detection of future structural valve degeneration (SVD) or valve thrombosis (Δmean gradient ≥10–20 mmHg). ESC/EACTS 2025 recommends yearly TTE surveillance for bioprostheses (with ACC/AHA 2020 recommending baseline, 5 years, 10 years, then annually for surgical bioprostheses and annually for TAVI).',
    pathophysiology:
      'Immediate postoperative anaemia and tachycardia elevate transprosthetic gradients transiently; waiting ~30 days establishes true euvolaemic baseline haemodynamics.',
    diagnosticReasoningPathway:
      'Step 1: Establish 30-day (1–3 month) awake baseline TTE fingerprint. Step 2: Contrast ESC annual bioprosthetic TTE surveillance vs ACC/AHA 5y/10y-then-annual SAVR (annual TAVI) schedule. Step 3: Trigger immediate TTE + 4D CT/TOE for any new murmur or dyspnoea.',
    clinicalManagementImplications:
      'Early detection of bioprosthetic SVD or subclinical valve thrombosis allows timely anticoagulation or elective valve-in-valve intervention before acute heart failure decompensation.',
    examinationPearl:
      'Always compare every follow-up prosthetic echocardiogram against the patient’s own 30-day postoperative "fingerprint" TTE (not just generic vendor reference charts).',
    commonExaminationTrap:
      'Treating the intraoperative anaesthetised TOE or day-2 anaemic postoperative TTE as the definitive long-term baseline gradient.',
    guidelineComparisonNotes:
      '2025 ESC/EACTS VHD: baseline ~30d TTE then annual TTE for bioprostheses. 2020 ACC/AHA VHD: baseline 1–3m TTE, then at 5y and 10y and annually thereafter for surgical bioprostheses (annually for TAVI).',
    limitationsOfSingleViewOrData:
      'Accurate serial prosthetic tracking requires matched heart rate, blood pressure, and identical LVOT diameter assumptions across studies.',
    guidelineIds: ['ase-2024-prosthetic-valves', 'esc-eacts-2025-vhd', 'acc-aha-2020-vhd'],
  }),

  // CASE 015 — PLAX 2D TTE (Nikolic 2012 accessory mitral valve tissue / congenital subvalvular anomaly)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_029',
    learnerSafeCode: 'ECHO-Q-029',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Congenital and aortic disease',
    title: 'PLAX Congenital Accessory Mitral Valve Tissue / Subvalvular Anomaly: LVOT Obstruction Differential',
    linkedEchoCaseId: 'echo_case_pilot_015',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually confirm PLAX mobile parachute-like/echogenic accessory subvalvular mitral tissue protruding into the LVOT during systole before promoting from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Adult congenital heart disease',
    subcategory: 'Accessory mitral valve tissue and subaortic LVOT obstruction',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 110,
    patientDemographics: '29-year-old adult with systolic murmur and exertional presyncope',
    medicalHistory: 'No fever, negative blood cultures, normal basal septal thickness (9 mm); systolic mobile subaortic structure noted on PLAX.',
    clinicalExamination: 'BP 118/74 mmHg, HR 68 bpm, grade 3/6 systolic ejection murmur at left sternal edge.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Parasternal Long-Axis (PLAX) 2D TTE cine loop' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop' },
    ],
    clinicalVignette:
      'Inspect this parasternal long-axis (PLAX) cine loop from a 29-year-old afebrile adult with negative blood cultures, normal septal thickness, and a mobile parachute-like tissue structure attached to the ventricular surface of the anterior mitral leaflet protruding into the LVOT in systole. Which congenital anomaly fits this exact anatomical attachment and systolic LVOT ballooning behaviour?',
    options: [
      'Aortic valve papillary fibroelastoma arising exclusively from the non-coronary sinus of Valsalva',
      'Right atrial Eustachian valve remnant protruding across the tricuspid annulus',
      'Calcific degenerative mitral annular calcification (MAC) of the posterior annulus',
      'Accessory mitral valve tissue (AMVT) — a rare congenital anomaly arising from incomplete endocardial cushion separation that balloons into the LVOT in systole and causes subaortic obstruction or embolic events',
      'Isolated bicuspid aortic valve doming without subvalvular tissue',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Aortic papillary fibroelastomas attach to the aortic valve cusps (typically downstream/aortic side) and do not tether to the anterior mitral subvalvular apparatus.',
      'Incorrect: The Eustachian valve is an embryologic right atrial remnant near the IVC, never in the LVOT.',
      'Incorrect: Posterior MAC is a dense calcific band at the posterior mitral annulus in older adults, not a mobile subaortic LVOT structure in a 29-year-old.',
      'Correct: Accessory mitral valve tissue (AMVT) is a rare congenital anomaly linked to the anterior mitral leaflet/chordae that characteristically balloons like a sail or parachute into the LVOT during systole, mimicking subaortic membrane, HCM SAM, vegetation, or tumour and potentially causing fixed/dynamic subaortic obstruction or cardioembolism.',
      'Incorrect: Bicuspid doming occurs at the aortic cusp level, not as mobile subvalvular mitral tissue.',
    ],
    correctAnswerExplanation:
      'Accessory mitral valve tissue (AMVT) results from incomplete embryologic separation of the mitral valve from the endocardial cushions. On PLAX TTE, it appears as a mobile sail-like or parachute-like echogenic structure tethered to the ventricular aspect of the anterior mitral leaflet or subvalvular chordae that balloons into the LVOT during systole. Key differentials include subaortic membrane, HCM SAM, infective vegetation, and papillary fibroelastoma; 3D TOE clearly defines chordal attachment points and guides surgical resection when LVOT obstruction (mean gradient ≥25 mmHg or peak ≥50 mmHg) or embolic symptoms occur.',
    pathophysiology:
      'Systolic LV ejection inflates the redundant accessory mitral leaflet tissue into the subaortic outflow tract, generating turbulent flow, secondary subaortic endothelial shear/fibrosis, and potential aortic regurgitation.',
    diagnosticReasoningPathway:
      'Step 1: Localise mobile structure in LVOT attached to anterior mitral leaflet/chordae in a young afebrile patient. Step 2: Differentiate AMVT from vegetation (clinical context), HCM SAM (normal septal thickness), and fibroelastoma (aortic cusp attachment). Step 3: Quantify LVOT gradient and perform 3D TOE.',
    clinicalManagementImplications:
      'Asymptomatic AMVT without significant LVOT gradient is monitored by serial TTE; significant LVOT obstruction, aortic valve damage, or embolic stroke warrants surgical excision (preserving native mitral competence).',
    examinationPearl:
      'In a young afebrile patient with unexplained subaortic LVOT gradient and normal septal thickness, consider subaortic membrane AND accessory mitral valve tissue (AMVT)—confirm attachment with 3D TOE!',
    commonExaminationTrap:
      'Misdiagnosing congenital accessory mitral valve tissue as infective endocarditis vegetation or cardiac tumour, leading to inappropriate antibiotics or unnecessary mitral valve replacement.',
    guidelineComparisonNotes:
      'ESC Adult Congenital Heart Disease and ASE/EACVI imaging standards recommend 3D TOE for precise pre-operative mapping of congenital subaortic LVOT anomalies.',
    limitationsOfSingleViewOrData:
      'Single-view uncalibrated PLAX cannot quantify the peak/mean LVOT Doppler gradient or confirm associated congenital defects (VSD, bicuspid AV, coarctation).',
    guidelineIds: ['esc-eacts-2025-vhd', 'ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_030',
    learnerSafeCode: 'ECHO-Q-030',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Congenital and aortic disease',
    title: 'Subaortic LVOT Obstruction Workup: Screening for Associated Congenital Lesions and Aortic Regurgitation',
    linkedEchoCaseId: 'echo_case_pilot_015',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm Case 015 PLAX loop clarity prior to publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Adult congenital heart disease',
    subcategory: 'Subaortic obstruction and secondary AR',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '29-year-old adult with congenital accessory mitral valve tissue',
    medicalHistory: 'Confirmed AMVT protruding into the LVOT with turbulent subaortic colour flow on TTE.',
    clinicalExamination: 'BP 120/70 mmHg, HR 66 bpm, systolic ejection murmur and faint early diastolic murmur.',
    investigations: [
      { parameter: 'PLAX TTE', siValue: 'Mobile subvalvular AMVT in LVOT; trace-to-mild aortic cusp thickening' },
    ],
    clinicalVignette:
      'A 29-year-old adult has congenital accessory mitral valve tissue protruding into the LVOT with turbulent colour flow on PLAX TTE and a faint early diastolic murmur. Before deciding between surveillance and surgical excision, which comprehensive echocardiographic evaluation is mandatory?',
    options: [
      'Isolated resting M-mode LV fractional shortening without Doppler',
      'Right heart catheterisation only without assessing the aortic or mitral valves',
      'High-dose dobutamine stress echocardiography to abolish the gradient',
      'Routine coronary angiography alone without transoesophageal imaging',
      'Multi-window CW/PW Doppler quantification of peak/mean subaortic LVOT gradient, evaluation for high-velocity jet-induced aortic regurgitation, screening for associated congenital defects (VSD, coarctation, bicuspid AV), and 3D TOE to map chordal attachments prior to any resection',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: M-mode shortening provides no Doppler gradient or valve attachment anatomy.',
      'Incorrect: Right heart catheterisation does not evaluate left-sided subaortic anatomy or aortic regurgitation.',
      'Incorrect: High-dose dobutamine is unnecessary and potentially provocative in subaortic obstruction.',
      'Incorrect: Coronary angiography does not define subvalvular chordal anatomy or subaortic gradients.',
      'Correct: Subaortic lesions (discrete subaortic membrane and AMVT) generate high-velocity turbulent jets that traumatise the adjacent aortic cusps—causing progressive aortic regurgitation—and frequently coexist with congenital anomalies (VSD, bicuspid AV, coarctation); full Doppler gradient quantification, AR grading, and 3D TOE anatomical mapping are mandatory.',
    ],
    correctAnswerExplanation:
      'Congenital subaortic LVOT obstruction (discrete subaortic ridge or accessory mitral valve tissue) carries two major haemodynamic consequences: progressive LVOT gradient/LV hypertrophy and high-velocity turbulent jet trauma to the aortic cusps causing progressive aortic regurgitation. Comprehensive evaluation requires A5C/A3C/right-parasternal CW Doppler gradient quantification, careful AR assessment, screening for associated congenital anomalies (VSD, bicuspid AV, Shone complex/coarctation via suprasternal notch), and 3D TOE to separate accessory chordae from native anterior mitral leaflet support before surgery.',
    pathophysiology:
      'High-velocity turbulent subaortic jets strike the ventricular surface of the aortic cusps every beat, inducing endothelial injury, cusp thickening, and secondary aortic regurgitation even before gradients become extreme.',
    diagnosticReasoningPathway:
      'Step 1: Quantify subaortic peak/mean gradient across multiple apical/non-apical windows. Step 2: Assess secondary AR severity (progressive AR is an independent surgical trigger!). Step 3: Screen congenital associations + 3D TOE chordal mapping.',
    clinicalManagementImplications:
      'Preventing irreversible aortic valve damage by timely resection when significant gradient or progressive AR develops avoids future aortic valve replacement.',
    examinationPearl:
      'Progressive aortic regurgitation caused by turbulent subaortic jet trauma is a key surgical trigger in congenital subaortic obstruction even when the patient is asymptomatic.',
    commonExaminationTrap:
      'Focusing solely on the subaortic gradient and overlooking progressive jet-induced aortic regurgitation or associated aortic coarctation.',
    guidelineComparisonNotes:
      'ESC ACHD and VHD frameworks emphasise multimodal 3D TOE mapping and early detection of secondary AR in congenital subaortic obstruction.',
    limitationsOfSingleViewOrData:
      'PLAX alone cannot align coaxially with the LVOT jet (requiring A5C/A3C) or interrogate the aortic arch (requiring suprasternal notch).',
    guidelineIds: ['esc-eacts-2025-vhd', 'ase-2017-native-regurgitation'],
  }),

  // CASE 016 — A4C 2D TTE (Seif 2013 right-sided infective endocarditis)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_031',
    learnerSafeCode: 'ECHO-Q-031',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Endocarditis and cardiac masses',
    title: 'Bedside Apical 4-Chamber Right-Sided Infective Endocarditis: Differentiating Tricuspid Vegetations from Normal Variants',
    linkedEchoCaseId: 'echo_case_pilot_016',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually confirm A4C mobile echogenic mass attached to the atrial aspect of the tricuspid valve and assess leaflet motion before promoting from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Infective endocarditis',
    subcategory: 'Right-sided tricuspid valve infective endocarditis',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '34-year-old male with fever, rigors and septic pulmonary emboli',
    medicalHistory: 'History of intravenous drug use; 7 days of high fever, pleuritic chest pain, and Staphylococcus aureus bacteraemia.',
    clinicalExamination: 'BP 102/62 mmHg, HR 114 bpm, temp 39.2°C, holosystolic murmur increasing with inspiration (Carvallo sign).',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Apical 4-Chamber (A4C) bedside 2D TTE cine loop' },
      { parameter: 'Blood Cultures', siValue: 'Positive for methicillin-sensitive Staphylococcus aureus' },
    ],
    clinicalVignette:
      'Review this bedside apical 4-chamber (A4C) cine loop from a 34-year-old febrile man with Staphylococcus aureus bacteraemia and septic pulmonary nodules. Which classic echocardiographic behaviour distinguishes an infective tricuspid valve vegetation from normal right-heart anatomical variants (such as a Eustachian valve, Chiari network, or RV moderator band)?',
    options: [
      'Vegetations are always calcified, immobile bands fixed strictly to the RV apical septum',
      'Vegetations attach exclusively to the inferior vena cava junction in the right atrium',
      'Vegetations move strictly in synchrony with the interatrial septum and never cause regurgitation',
      'Vegetations appear as irregular, oscillating masses attached typically to the low-pressure (atrial) upstream side of the tricuspid leaflets exhibiting chaotic motion *independent* of the valve leaflet, often accompanied by leaflet destruction and tricuspid regurgitation',
      'Normal variants such as the moderator band are always >25 mm mobile masses causing acute severe TR',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: The RV moderator band is a smooth muscular trabeculation crossing the RV apex, not a leaflet-attached oscillating vegetation.',
      'Incorrect: Structures at the IVC–RA junction are typically a Eustachian valve or Chiari network, NOT tricuspid leaflet vegetations.',
      'Incorrect: Vegetations characteristically display rapid, chaotic, *independent* oscillatory motion and frequently cause leaflet perforation/regurgitation.',
      'Correct: Infective vegetations form on the low-pressure (upstream) side of regurgitant valves (atrial aspect of tricuspid/mitral valves; ventricular aspect of aortic/pulmonary valves), oscillate chaotically independent of leaflet excursion, and often drive progressive regurgitation and septic emboli.',
      'Incorrect: The moderator band is a normal anatomical structure that never causes acute leaflet destruction.',
    ],
    correctAnswerExplanation:
      'Right-sided infective endocarditis predominantly involves the tricuspid valve (especially in people who inject drugs, CIED leads, or indwelling central catheters) and is most frequently caused by Staphylococcus aureus. On TTE, vegetations appear as shaggy, oscillating echodense masses anchored to the atrial (low-pressure) surface of the tricuspid leaflets with independent chaotic motion, frequently causing tricuspid regurgitation and recurrent septic pulmonary emboli.',
    pathophysiology:
      'Endothelial micro-trauma from particulate injections or catheters triggers platelet–fibrin deposition that is colonised by virulent Staphylococci, creating friable vegetations on the low-pressure atrial leaflet face.',
    diagnosticReasoningPathway:
      'Step 1: Integrate clinical sepsis + S. aureus + septic pulmonary emboli. Step 2: Identify independent oscillating mass on atrial surface of tricuspid leaflet (excluding Chiari network/Eustachian valve/moderator band). Step 3: Evaluate TR severity, RV function, and left-sided valves.',
    clinicalManagementImplications:
      'Immediate targeted IV bactericidal antibiotics, comprehensive TTE (plus TOE if CIED leads, left-sided involvement, or suboptimal windows are present), and Endocarditis Team review.',
    examinationPearl:
      'Vegetations sit on the LOW-PRESSURE side of valves: Atrial side of mitral/tricuspid valves; Ventricular side of aortic/pulmonary valves! Always inspect all 4 valves to exclude dual-sided IE.',
    commonExaminationTrap:
      'Mistaking a prominent Eustachian valve or Chiari network in the RA for a tricuspid vegetation—or stopping the exam without checking left-sided valves and CIED leads.',
    guidelineComparisonNotes:
      '2023 ESC Infective Endocarditis Guidelines detail echocardiographic Duke-ISCVID major criteria and Endocarditis Team management of right-sided IE.',
    limitationsOfSingleViewOrData:
      'Bedside A4C alone cannot exclude concomitant aortic/mitral vegetations, periannular abscess, or CIED lead vegetations (requiring full multi-view TTE and TOE when indicated).',
    guidelineIds: ['esc-2023-endocarditis'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_032',
    learnerSafeCode: 'ECHO-Q-032',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Endocarditis and cardiac masses',
    title: 'Right-Sided Tricuspid Valve Infective Endocarditis: Surgical Indications Under 2023 ESC Guidelines',
    linkedEchoCaseId: 'echo_case_pilot_016',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm Case 016 A4C right-sided IE loop clarity prior to publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Infective endocarditis',
    subcategory: 'Surgical indications in right-sided IE',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '34-year-old male with tricuspid valve S. aureus infective endocarditis',
    medicalHistory: 'Receiving targeted IV flucloxacillin for 10 days; persistent bacteraemia and recurrent septic pulmonary emboli.',
    clinicalExamination: 'BP 108/64 mmHg, HR 104 bpm, persistent fever 38.6°C, rising JVP and worsening peripheral oedema.',
    investigations: [
      { parameter: 'Repeat TTE (Day 10)', siValue: '24 mm mobile tricuspid vegetation with severe TR and worsening RV dilatation' },
      { parameter: 'Day 9 Blood Cultures', siValue: 'Persistently positive for MSSA despite appropriate IV antibiotics' },
    ],
    clinicalVignette:
      'A 34-year-old man with native tricuspid valve MSSA infective endocarditis remains bacteraemic on day 10 of appropriate intravenous antibiotics, with recurrent septic pulmonary emboli and a 24 mm mobile tricuspid vegetation causing severe TR and right heart failure. Under the 2023 ESC Infective Endocarditis Guidelines, what is the most appropriate management decision?',
    options: [
      'Continue intravenous antibiotics alone for 6 weeks because right-sided IE never requires surgical intervention',
      'Start systemic anticoagulation with warfarin to dissolve the 24 mm vegetation',
      'Administer systemic thrombolysis to shrink the tricuspid vegetation',
      'Discharge on oral amoxicillin because the patient is young with a native valve',
      'Endocarditis Team surgical referral (tricuspid valve repair preferred over replacement when feasible) — triggered by persistent bacteraemia >7 days, large >20 mm vegetation with recurrent septic pulmonary emboli, and severe TR causing refractory right heart failure',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: Although most uncomplicated right-sided IE responds to antibiotics, persistent bacteraemia >7 days, large (>20 mm) vegetations with recurrent septic pulmonary emboli, and severe TR with refractory RHF are established Class I/IIa surgical indications.',
      'Incorrect: Anticoagulation does NOT dissolve bacterial vegetations and increases haemorrhagic complications (e.g. mycotic aneurysm/embolic bleed).',
      'Incorrect: Systemic thrombolysis is contraindicated in infective endocarditis due to catastrophic embolisation and haemorrhage risk.',
      'Incorrect: Oral de-escalation (POET-like criteria) is strictly restricted to stabilised, afebrile, culture-negative patients without surgical complications.',
      'Correct: Under the 2023 ESC Infective Endocarditis Guidelines, right-sided IE surgery (favouring tricuspid repair/debridement over prosthetic replacement whenever feasible) is indicated for: (1) persistent bacteraemia >7 days despite appropriate antibiotics, (2) persistent large tricuspid vegetations >20 mm after recurrent septic pulmonary emboli, or (3) severe TR causing right heart failure poorly responsive to diuretics.',
    ],
    correctAnswerExplanation:
      'While medical therapy cures ~80–85% of isolated native right-sided IE, the 2023 ESC Infective Endocarditis Guidelines specify clear indications for Endocarditis Team surgical intervention (preferring valve repair over replacement to avoid prosthetic re-infection): persistent bacteraemia >7 days despite appropriate antimicrobials, large persistent vegetations >20 mm with recurrent septic pulmonary emboli, difficult-to-eradicate organisms (e.g. fungi), or severe TR causing refractory right heart failure.',
    pathophysiology:
      'Large (>20 mm) dense biofilm vegetations harbour high bacterial inocula impermeable to antibiotics and continually shed septic emboli into the pulmonary vasculature while destroying leaflet coaptation.',
    diagnosticReasoningPathway:
      'Step 1: Recognise triple surgical trigger (>20 mm vegetation + recurrent septic PE + >7d bacteraemia + severe TR/RHF). Step 2: Refer to Endocarditis Team for valve repair (preferred over replacement). Step 3: Avoid anticoagulation/thrombolysis.',
    clinicalManagementImplications:
      'Multidisciplinary Endocarditis Team care (including addiction support when relevant) significantly lowers in-hospital mortality and recurrent prosthetic endocarditis.',
    examinationPearl:
      'Vegetation size surgical thresholds (2023 ESC IE): Left-sided IE = >10 mm (with embolism or severe valve dysfunction); Right-sided tricuspid IE = >20 mm (with recurrent septic pulmonary emboli)!',
    commonExaminationTrap:
      'Applying the 10 mm left-sided vegetation threshold indiscriminately to uncomplicated right-sided IE, OR refusing surgery when >20 mm vegetation + >7d bacteraemia + RHF are all present.',
    guidelineComparisonNotes:
      '2023 ESC Infective Endocarditis Guidelines emphasise valve repair over replacement in right-sided IE and introduce transcatheter vegetation debulking only in highly selected prohibitive-risk cases.',
    limitationsOfSingleViewOrData:
      'Exact calibrated vegetation sizing (>20 mm) requires calibrated multi-plane TTE/TOE measurements rather than visual estimation from uncalibrated loops.',
    guidelineIds: ['esc-2023-endocarditis'],
  }),

  // CASE 017 — PSAX Papillary Stress Echo (Cotrim 2007 peak-exercise RV dilatation & D-shaped LV in CTEPH)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_033',
    learnerSafeCode: 'ECHO-Q-033',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'Peak-Exercise PSAX Septal D-Shaping and RV Dilatation in Exercise-Induced CTEPH',
    linkedEchoCaseId: 'echo_case_pilot_017',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually verify peak-exercise PSAX RV dilatation and systolic interventricular septal flattening (D-shaped LV) compared against resting Case 001 before promoting from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Pulmonary hypertension',
    subcategory: 'Exercise RV pressure overload and septal D-shaping',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '56-year-old female with chronic thromboembolic pulmonary hypertension',
    medicalHistory: 'Prior pulmonary embolism; normal resting PSAX LV geometry (Case 001) now imaged at peak bicycle exercise.',
    clinicalExamination: 'Peak exercise BP 142/84 mmHg, HR 136 bpm, exertional dyspnoea and SpO2 drop from 97% to 90%.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'PSAX — Papillary muscle (Exercise Stress Echo cine loop)' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loop' },
    ],
    clinicalVignette:
      'Review this peak-exercise parasternal short-axis (PSAX) cine loop from a 56-year-old woman with chronic thromboembolic pulmonary vascular disease showing acute exercise-induced RV dilatation and systolic flattening of the interventricular septum ("D-shaped" LV). What haemodynamic mechanism produces systolic D-shaping of the left ventricle during exercise?',
    options: [
      'Exercise-induced acute right ventricular systolic pressure overload exceeding normal trans-septal pressure balance, forcing the interventricular septum leftward into the LV during systole (ventricular interdependence) and impairing LV preload/stroke volume',
      'Isolated left ventricular anterior myocardial infarction causing outward septal bulging in diastole only',
      'Physiological athletic LV remodelling expected during normal submaximal exercise',
      'Benign pericardial fat pad compression of the lateral LV wall',
      'Acute severe mitral stenosis restricting left atrial emptying',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: When fixed pulmonary vascular obstruction (CTEPH) prevents pulmonary capillary recruitment during exercise cardiac output surge, RV systolic pressure spikes dramatically, shifting the interventricular septum leftward in systole (D-shaped LV, systolic eccentricity index >1.1), directly impairing LV diastolic filling and forward stroke volume via pericardial-constrained ventricular interdependence.',
      'Incorrect: Anterior MI causes regional wall thinning/akinesis, not acute global RV dilatation with systolic septal flattening.',
      'Incorrect: In healthy individuals, pulmonary vascular recruitment keeps PVR low during exercise and the LV remains circular (EI ≈ 1.0).',
      'Incorrect: Epicardial fat does not dynamically deform the interventricular septum during exercise.',
      'Incorrect: Mitral stenosis narrows the mitral orifice at the basal PSAX plane rather than creating isolated acute RV-driven D-shaping without mitral leaflet pathology.',
    ],
    correctAnswerExplanation:
      'In chronic thromboembolic pulmonary vascular disease, fixed luminal webs prevent normal exercise-mediated pulmonary vascular recruitment. As venous return rises during exercise, pulmonary arterial pressure and RV afterload surge steeply, dilating the RV and driving the interventricular septum leftward into the LV throughout systole (D-shaped LV). Through ventricular interdependence within the finite pericardial sac, leftward septal shift compromises LV filling and explains exertional dyspnoea and exertional presyncope.',
    pathophysiology:
      'Normally mPAP/CO slope during exercise is <3 mmHg/L/min; in CTEPH/exercise PH, steep mPAP/CO slope (>3 mmHg/L/min) causes acute RV–PA uncoupling, RV dilatation, and systolic septal flattening.',
    diagnosticReasoningPathway:
      'Step 1: Compare peak-exercise PSAX (RV enlarged + systolic D-shaped septum) against resting circular LV (Case 001). Step 2: Identify acute RV systolic pressure overload + ventricular interdependence. Step 3: Correlate with exercise TRV and refer for V/Q + invasive exercise RHC.',
    clinicalManagementImplications:
      'Confirms haemodynamically significant pulmonary vascular limitation explaining exertional dyspnoea and supports referral to an expert PH/CTEPH centre for RHC and PEA/BPA evaluation.',
    examinationPearl:
      '2022 ESC/ERS PH Guidelines formally reintroduced Exercise Pulmonary Hypertension, defined invasively as an mPAP/CO slope >3 mmHg/L/min between rest and exercise!',
    commonExaminationTrap:
      'Dismissing exercise-induced RV dilatation and D-shaping because resting PSAX geometry was normal.',
    guidelineComparisonNotes:
      '2022 ESC/ERS PH Guidelines and ASE 2025 Right Heart Guidelines recognise exercise stress echocardiography as a valuable non-invasive tool to unmask RV reserve impairment and exercise PH.',
    limitationsOfSingleViewOrData:
      'Qualitative PSAX D-shaping must be paired with exercise TR CW velocity, TAPSE/sPAP reserve, and confirmatory right heart catheterisation.',
    guidelineIds: ['esc-ers-2022-ph', 'ase-2025-right-heart-ph', 'ase-2020-stress-echo'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_034',
    learnerSafeCode: 'ECHO-Q-034',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'LV Eccentricity Index (Systolic vs Diastolic): Distinguishing RV Pressure vs Volume Overload',
    linkedEchoCaseId: 'echo_case_pilot_017',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm Case 017 peak-exercise PSAX loop clarity before publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Pulmonary hypertension',
    subcategory: 'LV eccentricity index and overload mechanics',
    difficulty: 'Advanced',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '56-year-old female with RV enlargement on PSAX',
    medicalHistory: 'Evaluated for RV dilatation; distinguishing pure RV volume overload (e.g. ASD) from RV pressure overload (e.g. CTEPH).',
    clinicalExamination: 'BP 122/76 mmHg, HR 78 bpm, loud P2.',
    investigations: [
      { parameter: 'End-Systolic LV Eccentricity Index (D2/D1)', siValue: '1.38 (>1.1 abnormal)' },
      { parameter: 'End-Diastolic LV Eccentricity Index (D2/D1)', siValue: '1.25 (>1.1 abnormal)' },
    ],
    clinicalVignette:
      'On a calibrated parasternal short-axis papillary-muscle plane, the LV eccentricity index (ratio of diameter parallel to the septum [D2] divided by diameter perpendicular to the septum [D1]) is elevated (>1.1) prominently at **end-systole** (1.38) as well as end-diastole (1.25). What haemodynamic overload state does prominent end-systolic eccentricity index elevation signify?',
    options: [
      'Pure isolated RV volume overload with completely normal pulmonary arterial pressures',
      'Normal circular LV cross-section because normal eccentricity index is 1.50',
      'Left ventricular systolic hypertension compressing the RV free wall',
      'Isolated left atrial volume overload from primary mitral regurgitation',
      'RV systolic pressure overload (such as pulmonary hypertension / CTEPH), because isolated RV volume overload flattens the septum predominantly in diastole and re-rounds toward circularity in systole',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: Pure RV volume overload (e.g. uncomplicated secundum ASD with normal PA pressure) causes *diastolic* septal flattening (end-diastolic EI >1.1) while high LV systolic pressure re-rounds the septum in systole (end-systolic EI ≈ 1.0).',
      'Incorrect: A perfectly circular LV has an eccentricity index of 1.0; >1.1 is abnormal.',
      'Incorrect: High LV systolic pressure pushes the septum *into the RV*, keeping the LV circular rather than flattened.',
      'Incorrect: LA volume overload does not produce systolic septal D-shaping.',
      'Correct: Elevated end-systolic LV eccentricity index (>1.1, here 1.38) is a hallmark echocardiographic indicator of **RV systolic pressure overload** (PH/CTEPH/acute PE/PS) and is explicitly included in Category A (Ventricles) of the 2022 ESC/ERS PH probability criteria.',
    ],
    correctAnswerExplanation:
      'The LV eccentricity index (EI = D2 / D1, where D2 is parallel and D1 is perpendicular to the interventricular septum at the PSAX papillary muscle level) quantifies septal flattening (normal = 1.0, abnormal >1.1). In pure RV volume overload (e.g. ASD without PH), septal flattening occurs in diastole and resolves in systole as LV pressure dominates. When RV systolic pressure is severely elevated (PH/CTEPH), flattening persists or intensifies at end-systole (end-systolic EI >1.1), a Category A sign of PH under 2022 ESC/ERS and ASE 2025 Right Heart guidelines.',
    pathophysiology:
      'End-systolic septal position directly reflects the instantaneous balance between LV and RV systolic pressures; elevated RVSP prolongs RV systole past LV systole, bowing the septum leftward at end-systole.',
    diagnosticReasoningPathway:
      'Step 1: Recall EI = D_parallel / D_perpendicular (normal ≈ 1.0; abnormal >1.1). Step 2: Contrast diastolic-only flattening (volume overload) vs systolic flattening (pressure overload). Step 3: Map to ESC/ERS Category A PH sign.',
    clinicalManagementImplications:
      'Differentiates uncomplicated left-to-right shunt volume overload from Eisenmenger/PH pressure overload, critically informing shunt closure safety.',
    examinationPearl:
      'Diastolic D-shape only = RV Volume overload (ASD, isolated TR/PR); Systolic D-shape (end-systolic EI >1.1) = RV Pressure overload (PH, CTEPH, acute PE)!',
    commonExaminationTrap:
      'Inverting the eccentricity index formula (D1/D2 <1.0) or measuring it on an obliquely sliced off-axis PSAX image.',
    guidelineComparisonNotes:
      'Both 2022 ESC/ERS PH Guidelines and ASE 2025 Right Heart Guidelines specify LV eccentricity index >1.1 in systole and/or diastole as a core ventricular sign of PH.',
    limitationsOfSingleViewOrData:
      'Constrictive pericarditis and LBBB/RV pacing also cause abnormal septal bounce/shift and must be distinguished clinically and by Doppler.',
    guidelineIds: ['esc-ers-2022-ph', 'ase-2025-right-heart-ph'],
  }),

  // CASE 018 — A4C 2D Strain (Schattke 2010 subclinical RV dysfunction in systemic sclerosis)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_035',
    learnerSafeCode: 'ECHO-Q-035',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'Subclinical RV Free-Wall Strain Impairment in Systemic Sclerosis Despite Normal Resting PASP',
    linkedEchoCaseId: 'echo_case_pilot_018',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually confirm A4C RV 2D speckle-tracking strain colour/tracking display in systemic sclerosis before promoting from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Pulmonary hypertension',
    subcategory: 'Systemic sclerosis early RV deformation screening',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '51-year-old female with limited cutaneous systemic sclerosis',
    medicalHistory: 'Raynaud phenomenon, anti-centromere positive, mild exertional fatigue; normal resting TAPSE (20 mm) and resting TRV 2.5 m/s.',
    clinicalExamination: 'BP 118/72 mmHg, HR 72 bpm, sclerodactyly, clear lungs.',
    investigations: [
      { parameter: 'View / Modality', siValue: 'Apical 4-Chamber (2D RV Speckle-Tracking Strain cine loop)' },
      { parameter: 'Resting TAPSE / TRV', siValue: '20 mm (normal) / 2.5 m/s (low resting PH probability)' },
    ],
    clinicalVignette:
      'Review this apical 4-chamber 2D speckle-tracking RV strain cine loop from a 51-year-old woman with systemic sclerosis whose conventional resting TAPSE (20 mm) and TR velocity (2.5 m/s) remain within normal limits. What clinical insight does impaired RV free-wall longitudinal strain (e.g. less negative than −20%) provide in systemic sclerosis?',
    options: [
      'It is a technical artefact whenever TAPSE is ≥17 mm and should be ignored',
      'It detects early subclinical primary myocardial/RV microvascular fibrosis or incipient pulmonary vascular stiffening before global RV failure or resting PH becomes manifest, warranting structured annual PAH screening (DETECT algorithm, DLCO, NT-proBNP, serial TTE)',
      'It immediately establishes Group 1 PAH without need for right heart catheterisation',
      'It indicates acute left anterior descending coronary artery occlusion',
      'It proves normal RV contractile reserve and allows stopping annual PAH surveillance permanently',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: RV free-wall longitudinal strain is more sensitive than basal-only TAPSE and legitimately detects early subclinical myocardial/vascular disease while TAPSE is still preserved.',
      'Correct: In systemic sclerosis (lifetime PAH prevalence ~8–12%), impaired RV free-wall strain reflects early subclinical RV myocardial fibrosis or incipient elevated pulmonary vascular load prior to resting PH—reinforcing annual structured PAH screening (2022 ESC/ERS PH Guidelines: DETECT algorithm, PFTs/FVC:DLCO ratio, NT-proBNP, and annual TTE).',
      'Incorrect: PAH diagnosis always requires invasive right heart catheterisation (mPAP >20 mmHg, PAWP ≤15 mmHg, PVR >2 WU).',
      'Incorrect: Isolated subclinical RV free-wall strain decline in systemic sclerosis does not signify acute LAD occlusion.',
      'Incorrect: Systemic sclerosis requires *lifelong annual* PAH screening (Class I), never cessation of surveillance.',
    ],
    correctAnswerExplanation:
      'Systemic sclerosis carries one of the highest risks of developing pulmonary arterial hypertension (PAH) and primary myocardial fibrosis. Conventional basal-only indices like TAPSE often remain preserved early on due to translational motion or preserved basal compensation, whereas 2D RV free-wall longitudinal strain detects early regional and global subclinical RV impairment. Under the 2022 ESC/ERS PH Guidelines, asymptomatic systemic sclerosis patients require annual structured screening (TTE, DLCO/FVC ratio, NT-proBNP, DETECT score) to catch PAH early when survival outcomes are vastly superior.',
    pathophysiology:
      'Microvascular obliterative vasculopathy and interstitial collagen deposition in systemic sclerosis stiffen both the pulmonary arteriolar bed and RV free-wall myocardium simultaneously.',
    diagnosticReasoningPathway:
      'Step 1: Recognise systemic sclerosis high-risk PAH cohort. Step 2: Appreciate superior sensitivity of RVFWLS over TAPSE alone. Step 3: Trigger structured annual ESC/ERS PAH screening (DETECT + PFTs + NT-proBNP + TTE).',
    clinicalManagementImplications:
      'Early detection of SSc-PAH via annual screening enables early upfront combination PAH therapy, dramatically improving 5-year survival compared with late symptomatic diagnosis.',
    examinationPearl:
      '2022 ESC/ERS PH Guidelines give a Class I recommendation for ANNUAL screening for PAH in all patients with systemic sclerosis (combining TTE, DLCO, NT-proBNP, and DETECT algorithm).',
    commonExaminationTrap:
      'Assuming a single normal resting TAPSE or low TRV excludes progressive pulmonary vascular disease in systemic sclerosis and discontinuing annual follow-up.',
    guidelineComparisonNotes:
      '2022 ESC/ERS PH Guidelines and ASE 2025 Right Heart Guidelines both endorse RV free-wall longitudinal strain as an early prognostic and subclinical dysfunction marker.',
    limitationsOfSingleViewOrData:
      'Browser cine loops cannot compute diagnostic speckle-tracking values; validated clinical workstation quantification and concurrent PFTs/biomarkers are required.',
    guidelineIds: ['esc-ers-2022-ph', 'ase-2025-right-heart-ph', 'eacvi-ase-2015-strain-standardization'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_036',
    learnerSafeCode: 'ECHO-Q-036',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: '2022 ESC/ERS Revised Haemodynamic Definition of Pre-Capillary PAH and Risk Stratification',
    linkedEchoCaseId: 'echo_case_pilot_018',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm Case 018 A4C RV strain loop clarity prior to publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Pulmonary hypertension',
    subcategory: 'Revised 2022 ESC/ERS RHC diagnostic cutoffs',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '51-year-old female with systemic sclerosis referred for RHC',
    medicalHistory: 'Abnormal DETECT score, FVC/DLCO ratio 1.9, impaired RV free-wall strain (−16%), and rising TRV (3.0 m/s).',
    clinicalExamination: 'BP 116/72 mmHg, HR 78 bpm, mild exertional dyspnoea.',
    investigations: [
      { parameter: 'Right Heart Catheterisation mPAP', siValue: '23 mmHg' },
      { parameter: 'PAWP (wedge pressure)', siValue: '11 mmHg' },
      { parameter: 'Pulmonary Vascular Resistance (PVR)', siValue: '2.6 Wood units' },
    ],
    clinicalVignette:
      'A 51-year-old woman with systemic sclerosis, impaired RV free-wall strain (−16%), and abnormal DETECT score undergoes confirmatory right heart catheterisation, showing mPAP 23 mmHg, PAWP 11 mmHg, and PVR 2.6 Wood units. Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines (and aligned 2025 ASE Right Heart Guidelines), how are these haemodynamics classified?',
    options: [
      'Normal pulmonary haemodynamics because mPAP is <25 mmHg and PVR is <3.0 Wood units',
      'Isolated post-capillary pulmonary hypertension (IpcPH) due to left heart HFpEF',
      'Borderline pulmonary hypertension requiring no diagnostic classification',
      'Pre-capillary pulmonary hypertension (meeting all three revised 2022 ESC/ERS criteria: mPAP >20 mmHg, PAWP ≤15 mmHg, and PVR >2.0 Wood units)',
      'Combined post- and pre-capillary PH (CpcPH) because PAWP is >10 mmHg',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: The 2022 ESC/ERS PH Guidelines lowered the diagnostic thresholds from the historical 2015 cutoffs (mPAP ≥25 mmHg, PVR >3 WU) down to mPAP >20 mmHg and PVR >2.0 WU!',
      'Incorrect: Post-capillary PH requires PAWP >15 mmHg; here PAWP is normal (11 mmHg ≤15 mmHg).',
      'Incorrect: The outdated "borderline PH" (21–24 mmHg) label was eliminated in 2022 because mPAP 21–24 mmHg with PVR >2 WU carries demonstrably increased mortality.',
      'Correct: All three revised 2022 ESC/ERS pre-capillary PH criteria are met: mPAP >20 mmHg (23 mmHg), PAWP ≤15 mmHg (11 mmHg), and PVR >2.0 Wood units (2.6 WU).',
      'Incorrect: CpcPH requires PAWP >15 mmHg AND PVR >2.0 WU.',
    ],
    correctAnswerExplanation:
      'A landmark change in the 2022 ESC/ERS Pulmonary Hypertension Guidelines (harmonised in the 2025 ASE Right Heart Guidelines) lowered the haemodynamic definition of PH to **mPAP >20 mmHg** and pre-capillary PH to **mPAP >20 mmHg, PAWP ≤15 mmHg, and PVR >2.0 Wood units** (replacing the 2015 cutoffs of ≥25 mmHg and >3.0 WU). This patient’s mPAP 23 mmHg, PAWP 11 mmHg, and PVR 2.6 WU definitively establish pre-capillary PH (early SSc-PAH).',
    pathophysiology:
      'Even mildly elevated pulmonary arterial pressure (21–24 mmHg) with PVR >2 WU imposes chronic afterload on the thin-walled RV, explaining early RV free-wall strain impairment in systemic sclerosis.',
    diagnosticReasoningPathway:
      'Step 1: Check mPAP (23 > 20 mmHg → PH confirmed). Step 2: Check PAWP (11 ≤ 15 mmHg → pre-capillary). Step 3: Check PVR (2.6 > 2.0 WU → pre-capillary PH / PAH).',
    clinicalManagementImplications:
      'Establishes early SSc-PAH at an expert PH centre, prompting close haemodynamic/risk follow-up and multidisciplinary discussion of targeted PAH therapy (note: RCTs historically enrolled mPAP ≥25/PVR ≥3, so expert centre individualisation applies in the 21–24 mmHg zone).',
    examinationPearl:
      'Memorise the 2022 ESC/ERS PH cutoffs: PH = mPAP >20 mmHg; Pre-capillary = PAWP ≤15 mmHg + PVR >2 WU; IpcPH = PAWP >15 + PVR ≤2 WU; CpcPH = PAWP >15 + PVR >2 WU!',
    commonExaminationTrap:
      'Using the superseded 2015 ESC/ERS thresholds (mPAP ≥25 mmHg and PVR >3 Wood units) and misclassifying mPAP 23 / PVR 2.6 as "normal".',
    guidelineComparisonNotes:
      'Both 2022 ESC/ERS PH Guidelines and ASE 2025 Right Heart & PH Guidelines adopt the mPAP >20 mmHg / PVR >2 WU framework.',
    limitationsOfSingleViewOrData:
      'RHC remains mandatory for exact mPAP, PAWP, and PVR determination; echocardiography alone cannot distinguish pre- vs post-capillary PH with sufficient precision.',
    guidelineIds: ['esc-ers-2022-ph', 'ase-2025-right-heart-ph'],
  }),

  // CASE 019 — PLAX + A4C Multi-View 2D TTE (Dencker & Missios 2009 hiatal hernia mimicking posterior LA/pericardial mass)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_037',
    learnerSafeCode: 'ECHO-Q-037',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Endocarditis and cardiac masses',
    title: 'Multi-View PLAX & A4C Posterior Left Atrial Extracardiac Mass: Hiatal Hernia Mimic & Carbonated Beverage Test',
    linkedEchoCaseId: 'echo_case_pilot_019',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Specialist must visually verify paired PLAX and A4C views showing an echogenic mass compressing the posterior left atrial wall (extracardiac hiatal hernia) before promoting from incomplete_template.',
    draftCompletenessStatus: 'incomplete_template',
    category: 'Echocardiography principles',
    subcategory: 'Extracardiac left atrial mass mimics (multi-view)',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '74-year-old female with gastro-oesophageal reflux and post-prandial dyspnoea',
    medicalHistory: 'Incidental echogenic mass indenting the posterior left atrium seen across both PLAX and A4C views.',
    clinicalExamination: 'BP 132/78 mmHg, HR 72 bpm, normal heart sounds, afebrile.',
    investigations: [
      { parameter: 'Views / Modality', siValue: 'Multi-View PLAX + A4C 2D TTE cine loops (confirmed same-patient pair)' },
      { parameter: 'Calibration Status', siValue: 'Uncalibrated qualitative cine loops' },
    ],
    clinicalVignette:
      'Inspect this matched multi-view (PLAX and A4C) echocardiographic study from a 74-year-old woman showing a large amorphous echogenic mass located immediately posterior to and indenting the left atrium. Which simple, non-invasive bedside echocardiography manoeuvre immediately confirms a **hiatal hernia** as the extracardiac mimic rather than an intracardiac LA myxoma or thrombus?',
    options: [
      'Administering intravenous adenosine to transiently arrest the left atrium',
      'Performing high-dose dobutamine infusion to test mass contractility',
      'Having the patient swallow a carbonated beverage (or agitated oral contrast/water) during live TTE imaging, demonstrating immediate swirling echogenic microbubbles inside the posterior mass outside the LA cavity',
      'Initiating empiric intravenous heparin and repeating TTE in 6 months',
      'Measuring the descending thoracic aorta pulse-wave velocity alone',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Adenosine does not distinguish an extracardiac gastrointestinal structure from an intracardiac tumour.',
      'Incorrect: Dobutamine plays no role in cardiac mass differentiation.',
      'Correct: A large hiatal hernia sits immediately posterior to the left atrium and frequently mimics an LA myxoma, thrombus, or posterior pericardial mass on TTE. Swallowing a carbonated beverage (or oral echo contrast) fills the herniated gastric fundus with swirling echogenic microbubbles in real time, immediately confirming its extracardiac gastrointestinal origin without radiation or invasive testing (corroborated by CT if needed).',
      'Incorrect: Empiric anticoagulation is inappropriate for an uncharacterised posterior extracardiac mass.',
      'Incorrect: Descending aortic velocity does not characterise a posterior retrocardiac mass.',
    ],
    correctAnswerExplanation:
      'Because the oesophagus and diaphragmatic hiatus lie directly posterior to the left atrium, a sliding or paraoesophageal hiatal hernia frequently appears on PLAX and A4C views as a large, heterogeneous, occasionally swirling mass indenting the posterior LA wall—mimicking LA myxoma, thrombus, abscess, or loculated pericardial effusion. Demonstrating respiratory/peristaltic motion, tracking continuity across the diaphragm, and observing immediate intraluminal swirling echogenicity after swallowing a carbonated beverage (followed by CT/CMR if equivocal) definitively identifies a hiatal hernia.',
    pathophysiology:
      'Gastric fundus herniation into the posterior mediastinum externally compresses the thin-walled left atrium, occasionally causing post-prandial dyspnoea or transient inflow obstruction.',
    diagnosticReasoningPathway:
      'Step 1: Correlate mass position across BOTH orthogonal views (PLAX + A4C) → posterior to LA wall. Step 2: Consider hiatal hernia mimic alongside LA tumour/thrombus/descending aortic aneurysm. Step 3: Confirm bedside with carbonated beverage swallow (or chest CT).',
    clinicalManagementImplications:
      'Recognising a hiatal hernia avoids unnecessary anticoagulation, invasive TOE (which carries elevated perforation/discomfort risk in large paraoesophageal hernias!), or inappropriate cardiac surgery.',
    examinationPearl:
      'Retrocardiac mass posterior to the LA on PLAX + A4C? Always think of Hiatal Hernia and confirm with the carbonated drink ("cola/soda") swallow test—before jumping to TOE or anticoagulation!',
    commonExaminationTrap:
      'Mistaking a hiatal hernia for a left atrial myxoma or thrombus and proceeding straight to anticoagulation or unnecessary invasive TOE.',
    guidelineComparisonNotes:
      'Multi-view orthogonal TTE correlation (PLAX + A4C) and multimodal CT/CMR confirmation are core ASE/EACVI cardiac mass evaluation principles.',
    limitationsOfSingleViewOrData:
      'Even with paired PLAX and A4C loops, CT chest or CMR provides definitive anatomic boundaries if surgical repair of a symptomatic giant hernia is considered.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'esc-2025-myo-peri'],
  }),

  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_038',
    learnerSafeCode: 'ECHO-Q-038',
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'PLAX Anatomical Landmark Differentiation: Pericardial Effusion vs Pleural Effusion vs Posterior Extracardiac Structures',
    linkedEchoCaseId: 'echo_case_pilot_019',
    requiresVisualFrameVerification: true,
    visualVerificationNotes:
      'Confirm Case 019 PLAX & A4C paired views clearly demonstrate the descending thoracic aorta / posterior pericardial interface prior to publication.',
    draftCompletenessStatus: 'complete_draft',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Pericardial vs pleural effusion PLAX landmarks',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '74-year-old female with retrocardiac echo-free/echogenic space on PLAX',
    medicalHistory: 'Evaluated for dyspnoea; distinguishing pericardial effusion from left pleural effusion and retrocardiac hiatal hernia.',
    clinicalExamination: 'BP 126/78 mmHg, HR 76 bpm, no pulsus paradoxus.',
    investigations: [
      { parameter: 'Key PLAX Landmark', siValue: 'Descending thoracic aorta in cross-section behind the atrioventricular groove' },
    ],
    clinicalVignette:
      'In the parasternal long-axis (PLAX) view, which key anatomical landmark reliably separates a true **pericardial effusion** from a **left pleural effusion** (and helps localise posterior extracardiac mimics such as a hiatal hernia)?',
    options: [
      'The aortic root sinotubular junction—pericardial effusions track strictly superior to the aortic arch',
      'The right ventricular moderator band—pleural effusions lie anterior to the RV free wall',
      'The interatrial septum—pericardial effusions dissect into the fossa ovalis',
      'The coronary sinus—pericardial effusions never extend inferior to the coronary sinus',
      'The descending thoracic aorta—a pericardial effusion tracks *anterior* to the descending thoracic aorta (between the aorta and posterior LA/LV) and rarely extends behind the LA, whereas a left pleural effusion tracks *posterior* to the descending thoracic aorta',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: The sinotubular junction is an anterior ascending aortic landmark, not the posterior effusion divider.',
      'Incorrect: An isolated anterior echo-free space in front of the RV without posterior fluid is classically an epicardial fat pad (which moves with the heart), not a pleural effusion.',
      'Incorrect: Pericardial effusions remain in the pericardial sac outside the interatrial septum.',
      'Incorrect: Pericardial fluid freely tracks along the posterior LV wall adjacent to the coronary sinus.',
      'Correct: In the PLAX view, the pericardial reflection ends at the pulmonary veins so pericardial fluid collects *anterior* to the descending thoracic aorta (and terminates near the AV groove), whereas a left pleural effusion collects *posterior* and lateral to the descending thoracic aorta.',
    ],
    correctAnswerExplanation:
      'Differentiating pericardial effusion, left pleural effusion, epicardial fat pad, and retrocardiac structures (such as hiatal hernia or descending aortic aneurysm) is a fundamental PLAX skill under the 2025 ESC Myocarditis and Pericardial Disease Guidelines. The cross-sectional **descending thoracic aorta** behind the AV groove is the decisive landmark: pericardial effusions track **anterior** to the descending aorta and taper at the AV groove, whereas left pleural effusions track **posterior** to the descending aorta. An anterior-only space moving in concert with the myocardium represents an epicardial fat pad.',
    pathophysiology:
      'Because the pericardium reflects around the pulmonary veins posteriorly, pericardial fluid cannot freely track behind the descending thoracic aorta, unlike fluid in the left pleural space.',
    diagnosticReasoningPathway:
      'Step 1: Locate the circular descending thoracic aorta behind the AV groove in PLAX. Step 2: Anterior to aorta = Pericardial effusion; Posterior to aorta = Left pleural effusion. Step 3: If tamponade suspected, immediately check subcostal IVC plethora, RA/RV diastolic collapse, and respirophasic mitral/tricuspid inflow variation.',
    clinicalManagementImplications:
      'Prevents catastrophic misdirected pericardiocentesis into a left pleural effusion, epicardial fat pad, or retrocardiac hiatal hernia.',
    examinationPearl:
      'PLAX rule of the descending aorta: Fluid ANTERIOR to the descending aorta = Pericardial effusion; Fluid POSTERIOR to the descending aorta = Left pleural effusion!',
    commonExaminationTrap:
      'Mistaking an anterior epicardial fat pad or a large left pleural effusion for a pericardial effusion and recommending urgent pericardiocentesis.',
    guidelineComparisonNotes:
      '2025 ESC Guidelines for Myocarditis and Pericardial Diseases (replacing 2015 ESC Pericardial Guidelines) emphasise multi-window TTE (PLAX + subcostal + apical) and echocardiographic guidance for every pericardiocentesis.',
    limitationsOfSingleViewOrData:
      'Always evaluate circumferential effusion distribution and tamponade physiology across PLAX, PSAX, A4C, and subcostal views rather than PLAX alone.',
    guidelineIds: ['esc-2025-myo-peri'],
  }),
];
