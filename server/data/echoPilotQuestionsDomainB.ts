import type { CardiologyEchoQuestionRecord } from '../../src/types/echoQuestions.ts';
import { buildEchoPilotQuestionRecord } from './echoPilotQuestionHelpers.ts';

/**
 * PHASE 4D — DOMAIN B: CONSTRUCTED HAEMODYNAMIC CALCULATION QUESTIONS (14 ITEMS)
 * IDs: cardio_echo_q_039 .. cardio_echo_q_052
 *
 * Strictly media-free constructed educational numerical scenarios.
 * Every numerical result is deterministically cross-checked against Phase 4C
 * calculation engines (echoCalculations.ts & echoDopplerCalculations.ts).
 * Difficulty breakdown: 2 Foundation, 7 Advanced, 5 Specialist / Board Examination.
 * Correct index balance across 14 items: 0(3), 1(3), 2(3), 3(3), 4(2).
 */
export const ECHO_PILOT_DOMAIN_B_QUESTIONS: CardiologyEchoQuestionRecord[] = [
  // 1. LVEF & ventricular volumes (Foundation, correctIndex: 0)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_039',
    learnerSafeCode: 'ECHO-Q-039',
    echoDomain: 'constructed_haemodynamic_calculation',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'LV End-Diastolic Volume Index & Biplane Ejection Fraction Classification',
    draftCompletenessStatus: 'complete_draft',
    category: 'Echocardiography principles',
    subcategory: 'LV systolic function and ventricular volumes',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '62-year-old male (BSA 2.00 m²)',
    medicalHistory: 'Prior anterior myocardial infarction 18 months ago; NYHA class II exertional dyspnoea.',
    clinicalExamination: 'BP 118/72 mmHg, HR 68 bpm, JVP not elevated, chest clear.',
    investigations: [
      { parameter: 'LV EDV (Biplane Simpson)', siValue: '190 mL', referenceRange: '62–150 mL (men)' },
      { parameter: 'LV ESV (Biplane Simpson)', siValue: '120 mL', referenceRange: '21–61 mL (men)' },
      { parameter: 'Body Surface Area (BSA)', siValue: '2.00 m²' },
    ],
    clinicalVignette:
      'A 62-year-old man with prior anterior myocardial infarction undergoes transthoracic echocardiography for heart failure phenotyping. Calibrated biplane Simpson tracing yields an LV end-diastolic volume (EDV) of 190 mL and an LV end-systolic volume (ESV) of 120 mL, with a body surface area (BSA) of 2.00 m². What are his calculated LVEF and indexed LV end-diastolic volume (LVEDVi), and how should his heart failure phenotype be classified?',
    options: [
      'LVEF 36.8%, LVEDVi 95.0 mL/m² — dilated LV with HFrEF (LVEF ≤40%)',
      'LVEF 63.2%, LVEDVi 95.0 mL/m² — dilated LV with HFpEF (LVEF ≥50%)',
      'LVEF 36.8%, LVEDVi 60.0 mL/m² — normal LV cavity size with HFrEF',
      'LVEF 42.1%, LVEDVi 95.0 mL/m² — dilated LV with HFmrEF (LVEF 41–49%)',
      'LVEF 58.3%, LVEDVi 190.0 mL/m² — severely dilated LV with preserved LVEF',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: SV = 190 − 120 = 70 mL; LVEF = (70 / 190) × 100 = 36.8% (≤40% = HFrEF); LVEDVi = 190 / 2.00 = 95.0 mL/m² (above the ASE/EACVI upper limit of 74 mL/m² for men).',
      'Incorrect: 63.2% is the end-systolic volume fraction (120 / 190 × 100), a classic inversion error confusing ESV/EDV with SV/EDV.',
      'Incorrect: 60.0 mL/m² is the indexed end-systolic volume (LVESVi = 120 / 2.00), not LVEDVi.',
      'Incorrect: LVEF 42.1% results from miscalculating SV as 80 mL instead of 70 mL; true LVEF is 36.8% (HFrEF, not HFmrEF).',
      'Incorrect: 58.3% divides SV by ESV (70 / 120 × 100), and 190.0 mL/m² fails to index EDV by BSA.',
    ],
    correctAnswerExplanation:
      'Stroke volume is EDV − ESV = 190 − 120 = 70 mL. LVEF = (SV / EDV) × 100 = (70 / 190) × 100 = 36.8%, which meets both ESC and AHA/ACC/HFSA criteria for heart failure with reduced ejection fraction (HFrEF, LVEF ≤40%). Indexing EDV to BSA gives LVEDVi = 190 / 2.00 = 95.0 mL/m², exceeding the ASE/EACVI male upper reference limit of 74 mL/m² and confirming adverse LV dilatation.',
    pathophysiology:
      'Post-infarction eccentric remodelling expands both end-diastolic and end-systolic volumes via Frank-Starling compensation, preserving resting stroke volume at the expense of elevated wall stress and depressed ejection fraction.',
    diagnosticReasoningPathway:
      'Step 1: Compute SV = EDV − ESV (70 mL). Step 2: Divide SV by EDV and multiply by 100 (36.8%). Step 3: Index EDV by BSA (95.0 mL/m²) and compare against sex-specific ASE/EACVI limits (men >74 mL/m²). Step 4: Classify HFrEF (≤40%).',
    clinicalManagementImplications:
      'LVEF 36.8% with symptomatic HFrEF triggers Class I foundational quadruple GDMT (ARNI/ACEi, beta-blocker, MRA, SGLT2 inhibitor) and reassessment for primary prevention ICD if LVEF remains ≤35% after ≥3 months of optimal medical therapy.',
    examinationPearl:
      'Always index ventricular volumes to BSA and apply sex-specific ASE/EACVI cutoffs (normal LVEDVi: men 34–74 mL/m², women 29–61 mL/m²).',
    commonExaminationTrap:
      'Dividing ESV by EDV (giving 63.2%) or dividing SV by ESV instead of EDV.',
    guidelineComparisonNotes:
      'Both 2023 ESC HF Update and 2022 AHA/ACC/HFSA HF guidelines define HFrEF as LVEF ≤40%, HFmrEF as 41–49%, and HFpEF as ≥50%.',
    limitationsOfSingleViewOrData:
      'Biplane Simpson volumes depend on accurate apical non-foreshortened endocardial definition; use ultrasound enhancing agents (contrast) whenever ≥2 contiguous segments are poorly visualised.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'esc-2023-hf-update', 'aha-acc-hfsa-2022-hf'],
    calculationSpec: {
      engineId: 'lv_ef_volumes',
      scenarioDataPanel: [
        { label: 'LV End-Diastolic Volume (EDV)', value: '190', unit: 'mL' },
        { label: 'LV End-Systolic Volume (ESV)', value: '120', unit: 'mL' },
        { label: 'Body Surface Area (BSA)', value: '2.00', unit: 'm²' },
        { label: 'Patient Sex', value: 'Male' },
      ],
      formulaUsed: 'LVEF (%) = [(EDV − ESV) / EDV] × 100;  LVEDVi = EDV / BSA',
      calculationSteps: [
        'Stroke Volume (SV) = 190 mL − 120 mL = 70.0 mL',
        'LVEF = (70.0 / 190) × 100 = 36.8%',
        'LVEDVi = 190 mL / 2.00 m² = 95.0 mL/m² (dilated; male normal 34–74 mL/m²)',
      ],
      calculatedReferenceResult: {
        metricLabel: 'LVEF',
        value: 36.84,
        unit: '%',
        precision: 1,
        formatted: '36.8%',
        secondaryMetricLabel: 'LVEDVi',
        secondaryValue: 95.0,
        secondaryUnit: 'mL/m²',
        secondaryFormatted: '95.0 mL/m²',
      },
      inputsForVerification: { edvMl: 190, esvMl: 120, bsaM2: 2.0, sex: 'male' },
      unitsVerified: true,
      assumptionsAndLimitations: [
        'Assumes non-foreshortened orthogonal A4C and A2C planes with accurate papillary-excluded endocardial tracing.',
      ],
      calculatorDomainLink: 'lv-systolic',
    },
  }),

  // 2. Simpson's biplane calculation principles (Advanced, correctIndex: 1)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_040',
    learnerSafeCode: 'ECHO-Q-040',
    echoDomain: 'constructed_haemodynamic_calculation',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'Biplane Modified Simpson Aggregation from Apical 4-Chamber and 2-Chamber Volumes',
    draftCompletenessStatus: 'complete_draft',
    category: 'Echocardiography principles',
    subcategory: "Simpson's biplane method of disks",
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '58-year-old female (BSA 1.70 m²)',
    medicalHistory: 'Inferior STEMI treated with primary PCI 3 months ago; undergoing LVEF reassessment.',
    clinicalExamination: 'BP 126/78 mmHg, HR 64 bpm, euvolaemic.',
    investigations: [
      { parameter: 'A4C EDV / ESV', siValue: '128 mL / 68 mL' },
      { parameter: 'A2C EDV / ESV', siValue: '152 mL / 92 mL' },
      { parameter: 'BSA', siValue: '1.70 m²' },
    ],
    clinicalVignette:
      'A 58-year-old woman with a prior inferior myocardial infarction undergoes echocardiography with marked inferior-wall hypokinesia seen best in the apical 2-chamber (A2C) view. Orthogonal Simpson method-of-disks tracings yield A4C EDV 128 mL / ESV 68 mL and A2C EDV 152 mL / ESV 92 mL. Using the mean biplane EDV and ESV volumes, what is her biplane LVEF and why is single-plane A4C tracing misleading here?',
    options: [
      'Biplane LVEF 46.9%; single-plane A4C underestimates global systolic function',
      'Biplane LVEF 42.9%; single-plane A4C (46.9%) overestimates LVEF by missing inferior-wall dysfunction',
      'Biplane LVEF 39.5%; single-plane A2C should replace biplane calculation in all post-MI patients',
      'Biplane LVEF 57.1%; biplane aggregation averages the two end-systolic volume fractions',
      'Biplane LVEF 44.1%; biplane volumes require summing A4C and A2C end-diastolic volumes without averaging',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: 46.9% is the single-plane A4C EF ((128 − 68) / 128), which omits the inferior wall and therefore overestimates true biplane EF.',
      'Correct: Mean biplane EDV = (128 + 152)/2 = 140 mL; mean biplane ESV = (68 + 92)/2 = 80 mL; SV = 60 mL; Biplane LVEF = (60 / 140) × 100 = 42.9%, whereas A4C alone gives 46.9% because the infarcted inferior wall lies in A2C.',
      'Incorrect: 39.5% is the single-plane A2C EF alone ((152 − 92) / 152); ASE/EACVI mandates biplane (or 3D) quantification rather than substituting a single abnormal plane.',
      'Incorrect: 57.1% is ESV/EDV (80 / 140 × 100), not ejection fraction.',
      'Incorrect: Summing volumes yields the same EF ratio only if both numerator and denominator are summed, and (120/280) is still 42.9%, not 44.1%.',
    ],
    correctAnswerExplanation:
      'Combining orthogonal A4C and A2C planes gives biplane EDV = (128 + 152) / 2 = 140.0 mL and biplane ESV = (68 + 92) / 2 = 80.0 mL. Biplane stroke volume = 60.0 mL and biplane LVEF = (60 / 140) × 100 = 42.9% (HFmrEF range). Because the A4C plane only samples inferoseptal and anterolateral walls, it misses inferior-wall akinesis/hypokinesis in the RCA territory and yields a spuriously higher single-plane EF of 46.9%.',
    pathophysiology:
      'Asymmetric regional wall motion abnormalities invalidate geometric symmetry assumptions (such as Teichholz linear formulas or single-plane Simpson tracings), requiring orthogonal biplane or 3D full-volume integration.',
    diagnosticReasoningPathway:
      'Step 1: Average orthogonal EDV = (128 + 152)/2 = 140 mL. Step 2: Average orthogonal ESV = (68 + 92)/2 = 80 mL. Step 3: Biplane LVEF = (140 − 80) / 140 × 100 = 42.9%. Step 4: Contrast with single-plane A4C EF (46.9%).',
    clinicalManagementImplications:
      'Accurate biplane LVEF (42.9% vs 46.9%) informs post-MI prognosis, HFmrEF therapy selection (SGLT2 inhibitor Class I), and serial remodelling surveillance.',
    examinationPearl:
      'Biplane Simpson uses elliptical disks derived from orthogonal A4C and A2C diameters at identical long-axis lengths; never rely on Teichholz M-mode EF when regional wall motion abnormalities exist.',
    commonExaminationTrap:
      'Reporting single-plane A4C LVEF when inferior or anterior regional wall motion abnormalities are confined to the A2C plane.',
    guidelineComparisonNotes:
      'ASE/EACVI 2015 Chamber Quantification recommends biplane method of disks (modified Simpson) or 3D echocardiography as the standard for LV volume and EF measurement, explicitly discouraging linear Teichholz EF.',
    limitationsOfSingleViewOrData:
      'Even biplane Simpson relies on geometric assumptions between the two orthogonal planes; 3D echocardiography (when acoustic windows allow) eliminates foreshortening and geometric assumptions.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'esc-2023-acs'],
    calculationSpec: {
      engineId: 'simpson_biplane_principles',
      scenarioDataPanel: [
        { label: 'Apical 4-Chamber EDV', value: '128', unit: 'mL' },
        { label: 'Apical 4-Chamber ESV', value: '68', unit: 'mL' },
        { label: 'Apical 2-Chamber EDV', value: '152', unit: 'mL' },
        { label: 'Apical 2-Chamber ESV', value: '92', unit: 'mL' },
        { label: 'BSA / Sex', value: '1.70 m² / Female' },
      ],
      formulaUsed: 'Biplane EDV = (EDV_A4C + EDV_A2C)/2;  Biplane ESV = (ESV_A4C + ESV_A2C)/2;  LVEF = [(EDV − ESV)/EDV] × 100',
      calculationSteps: [
        'Biplane EDV = (128 + 152) / 2 = 140.0 mL',
        'Biplane ESV = (68 + 92) / 2 = 80.0 mL',
        'Biplane SV = 140.0 − 80.0 = 60.0 mL',
        'Biplane LVEF = (60.0 / 140.0) × 100 = 42.9%',
      ],
      calculatedReferenceResult: {
        metricLabel: 'Biplane LVEF',
        value: 42.86,
        unit: '%',
        precision: 1,
        formatted: '42.9%',
        secondaryMetricLabel: 'Biplane LVEDVi',
        secondaryValue: 82.35,
        secondaryUnit: 'mL/m²',
        secondaryFormatted: '82.4 mL/m²',
      },
      inputsForVerification: {
        edvA4cMl: 128,
        esvA4cMl: 68,
        edvA2cMl: 152,
        esvA2cMl: 92,
        bsaM2: 1.7,
        sex: 'female',
      },
      unitsVerified: true,
      assumptionsAndLimitations: [
        'Requires matched LV long-axis lengths (<10% difference) between A4C and A2C views to prevent apical foreshortening.',
      ],
      calculatorDomainLink: 'lv-systolic',
    },
  }),

  // 3. LV mass & geometry (Advanced, correctIndex: 2)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_041',
    learnerSafeCode: 'ECHO-Q-041',
    echoDomain: 'constructed_haemodynamic_calculation',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'Devereux Cube LV Mass Index and Relative Wall Thickness Geometry',
    draftCompletenessStatus: 'complete_draft',
    category: 'Hypertension',
    subcategory: 'LV mass and concentric hypertrophy',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 110,
    patientDemographics: '64-year-old male (BSA 1.90 m²)',
    medicalHistory: 'Long-standing poorly controlled systemic hypertension.',
    clinicalExamination: 'BP 162/94 mmHg, forceful non-displaced apex beat.',
    investigations: [
      { parameter: 'LVIDd (PLAX end-diastole)', siValue: '48 mm (4.8 cm)' },
      { parameter: 'IVSd (PLAX end-diastole)', siValue: '13 mm (1.3 cm)' },
      { parameter: 'PWTd (PLAX end-diastole)', siValue: '13 mm (1.3 cm)' },
      { parameter: 'BSA', siValue: '1.90 m²' },
    ],
    clinicalVignette:
      'A 64-year-old man (BSA 1.90 m²) with long-standing hypertension undergoes TTE with symmetric basal wall thickening. Calibrated perpendicular PLAX end-diastolic measurements show LVIDd 48 mm, IVSd 13 mm, and PWTd 13 mm. Applying the ASE/EACVI Devereux cube formula and relative wall thickness (RWT = 2 × PWTd / LVIDd), what are his LV mass index (LVMI), RWT, and geometric pattern?',
    options: [
      'LVMI 104.2 g/m², RWT 0.54 — concentric remodelling (normal LVMI, elevated RWT)',
      'LVMI 129.3 g/m², RWT 0.36 — eccentric hypertrophy (elevated LVMI, normal RWT)',
      'LVMI 129.3 g/m², RWT 0.54 — concentric hypertrophy (elevated LVMI >115 g/m², RWT >0.42)',
      'LVMI 245.7 g/m², RWT 0.54 — severe concentric hypertrophy (unindexed mass mistaken for LVMI)',
      'LVMI 129.3 g/m², RWT 0.27 — eccentric hypertrophy (single wall thickness divided by LVIDd)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: 104.2 g/m² underestimates LVMI (e.g. from omitting the 1.04 myocardial density factor or mis-cubing); true LVMI is 129.3 g/m², which exceeds 115 g/m².',
      'Incorrect: RWT = (2 × 1.3) / 4.8 = 0.54, not 0.36; concentric geometry is present (RWT >0.42).',
      'Correct: Converting mm to cm: (4.8 + 1.3 + 1.3)³ − 4.8³ = 7.4³ − 4.8³ = 405.224 − 110.592 = 294.632; LV mass = 0.8 × 1.04 × 294.632 + 0.6 = 245.7 g; LVMI = 245.7 / 1.90 = 129.3 g/m² (>115 g/m² in men); RWT = (2 × 1.3)/4.8 = 0.54 (>0.42) → concentric hypertrophy.',
      'Incorrect: 245.7 g is total unindexed LV mass, not BSA-indexed LVMI.',
      'Incorrect: 0.27 omits the factor of 2 in RWT = (2 × PWTd) / LVIDd.',
    ],
    correctAnswerExplanation:
      'Converting linear measurements to centimetres before cubing (LVIDd 4.8 cm, IVSd 1.3 cm, PWTd 1.3 cm): outer diameter = 7.4 cm (7.4³ = 405.224), inner cube = 4.8³ = 110.592, shell volume = 294.632 cm³. Devereux LV mass = 0.8 × (1.04 × 294.632) + 0.6 = 245.7 g. Indexing by BSA 1.90 m² yields LVMI = 129.3 g/m², exceeding the male upper reference limit of 115 g/m². Relative wall thickness RWT = (2 × 1.3) / 4.8 = 0.54 (>0.42), defining concentric LV hypertrophy.',
    pathophysiology:
      'Chronic pressure overload from systemic hypertension stimulates parallel sarcomere addition, thickening the myocardial walls to normalise peak systolic wall stress per Laplace’s law, producing concentric LV hypertrophy.',
    diagnosticReasoningPathway:
      'Step 1: Convert mm → cm strictly before cubing. Step 2: Compute 0.8 × 1.04 × [(LVIDd+IVSd+PWTd)³ − LVIDd³] + 0.6 = 245.7 g. Step 3: Divide by BSA 1.90 = 129.3 g/m² (>115 g/m² male cutoff). Step 4: RWT = (2 × 1.3) / 4.8 = 0.54 (>0.42) → concentric LVH.',
    clinicalManagementImplications:
      'Concentric LVH represents hypertension-mediated organ damage (HMOD) carrying elevated cardiovascular mortality risk and warrants intensive antihypertensive therapy (RAS blocker + CCB/thiazide-like diuretic) and exclusion of mimics if wall thickness is disproportionate.',
    examinationPearl:
      'Four-quadrant LV geometry (ASE/EACVI): Normal (normal LVMI, RWT ≤0.42), Concentric remodelling (normal LVMI, RWT >0.42), Eccentric LVH (high LVMI, RWT ≤0.42), Concentric LVH (high LVMI, RWT >0.42). Cutoffs: LVMI >115 g/m² (men), >95 g/m² (women).',
    commonExaminationTrap:
      'Plugging millimetres directly into the Devereux cube formula (causing a 1,000-fold error) or forgetting the factor of 2 in RWT = 2 × PWTd / LVIDd.',
    guidelineComparisonNotes:
      'ASE/EACVI 2015 Chamber Quantification sets 2D linear LVMI upper limits at 115 g/m² (men) and 95 g/m² (women) with RWT threshold 0.42.',
    limitationsOfSingleViewOrData:
      'Because linear dimensions are cubed, even 1–2 mm measurement errors amplify markedly; Devereux cube mass is unreliable in asymmetric septal hypertrophy (HCM) or distorted post-MI ventricles.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification'],
    calculationSpec: {
      engineId: 'lv_mass_geometry',
      scenarioDataPanel: [
        { label: 'LVIDd (end-diastole)', value: '48', unit: 'mm (4.8 cm)' },
        { label: 'IVSd (end-diastole)', value: '13', unit: 'mm (1.3 cm)' },
        { label: 'PWTd (end-diastole)', value: '13', unit: 'mm (1.3 cm)' },
        { label: 'BSA / Sex', value: '1.90 m² / Male' },
      ],
      formulaUsed: 'LV Mass (g) = 0.8 × {1.04 × [(LVIDd + IVSd + PWTd)³ − LVIDd³]} + 0.6 (in cm);  RWT = (2 × PWTd) / LVIDd',
      calculationSteps: [
        'Convert to cm: LVIDd = 4.8 cm, IVSd = 1.3 cm, PWTd = 1.3 cm',
        '(4.8 + 1.3 + 1.3)³ − 4.8³ = 7.4³ − 4.8³ = 405.224 − 110.592 = 294.632 cm³',
        'LV Mass = 0.8 × (1.04 × 294.632) + 0.6 = 245.7 g',
        'LVMI = 245.7 / 1.90 = 129.3 g/m² (>115 g/m² men); RWT = (2 × 1.3) / 4.8 = 0.54 (>0.42) → Concentric LVH',
      ],
      calculatedReferenceResult: {
        metricLabel: 'LVMI',
        value: 129.33,
        unit: 'g/m²',
        precision: 1,
        formatted: '129.3 g/m²',
        secondaryMetricLabel: 'RWT',
        secondaryValue: 0.5417,
        secondaryUnit: 'ratio',
        secondaryFormatted: '0.54',
      },
      inputsForVerification: { lvidd: 48, ivsd: 13, pwtd: 13, unit: 'mm', bsaM2: 1.9, sex: 'male' },
      unitsVerified: true,
      assumptionsAndLimitations: [
        'Assumes symmetric LV geometry; unsuitable for HCM or focal septal bulge.',
      ],
      calculatorDomainLink: 'chamber-quantification',
    },
  }),

  // 4. LA volume indexing (Foundation, correctIndex: 3)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_042',
    learnerSafeCode: 'ECHO-Q-042',
    echoDomain: 'constructed_haemodynamic_calculation',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Biplane Area-Length Left Atrial Volume Index (LAVI) Quantification',
    draftCompletenessStatus: 'complete_draft',
    category: 'Echocardiography principles',
    subcategory: 'Left atrial volume indexing',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '67-year-old female (BSA 1.80 m²)',
    medicalHistory: 'Paroxysmal atrial fibrillation and exertional dyspnoea; evaluation for HFpEF.',
    clinicalExamination: 'BP 134/82 mmHg, HR 72 bpm regular, normal heart sounds.',
    investigations: [
      { parameter: 'LA Area A4C (end-systole)', siValue: '24.0 cm²' },
      { parameter: 'LA Area A2C (end-systole)', siValue: '22.0 cm²' },
      { parameter: 'LA Length A4C / A2C', siValue: '5.5 cm / 5.2 cm' },
      { parameter: 'BSA', siValue: '1.80 m²' },
    ],
    clinicalVignette:
      'A 67-year-old woman (BSA 1.80 m²) undergoes LA-focused apical echocardiography at ventricular end-systole (just prior to mitral valve opening). Calibrated tracings excluding the pulmonary veins and left atrial appendage yield A4C area 24.0 cm² (length 5.5 cm) and A2C area 22.0 cm² (length 5.2 cm). Using the ASE/EACVI biplane area-length formula [0.85 × A1 × A2 / L_shortest], what is her LAVI and severity grade?',
    options: [
      'LAVI 29.8 mL/m² — normal left atrial size (≤34 mL/m²)',
      'LAVI 39.2 mL/m² — mildly dilated left atrium (35–41 mL/m²)',
      'LAVI 45.3 mL/m² — moderately dilated left atrium (42–48 mL/m²)',
      'LAVI 47.9 mL/m² — moderately dilated left atrium (42–48 mL/m²; LA volume 86.3 mL)',
      'LAVI 86.3 mL/m² — severely dilated left atrium (>48 mL/m²)',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: 29.8 mL/m² underestimates LAVI and misses significant chronic LA remodelling.',
      'Incorrect: 39.2 mL/m² would arise from underestimating area product or dividing by an inflated length.',
      'Incorrect: 45.3 mL/m² uses the longer A4C length (5.5 cm) in the denominator instead of the shorter length (5.2 cm) specified by ASE/EACVI.',
      'Correct: LA Volume = (0.85 × 24.0 × 22.0) / 5.2 = 448.8 / 5.2 = 86.3 mL; LAVI = 86.3 / 1.80 = 47.9 mL/m², which falls in the moderately dilated range (42–48 mL/m²; normal ≤34 mL/m²).',
      'Incorrect: 86.3 mL is the unindexed total LA volume, not LAVI (mL/m²).',
    ],
    correctAnswerExplanation:
      'Per ASE/EACVI Chamber Quantification, the biplane area-length formula uses the shorter of the two orthogonal LA lengths: LA Volume = (0.85 × A4C Area × A2C Area) / L_min = (0.85 × 24.0 × 22.0) / 5.2 = 448.8 / 5.2 = 86.3 mL. Dividing by BSA 1.80 m² gives LAVI = 47.9 mL/m². Normal LAVI is ≤34 mL/m² (mild 35–41, moderate 42–48, severe >48 mL/m²), confirming moderate LA enlargement.',
    pathophysiology:
      'Left atrial volume acts as an integrated biomarker ("glycated haemoglobin") of chronic LV filling pressure elevation, mitral valve disease, or atrial fibrillation-related atrial cardiomyopathy.',
    diagnosticReasoningPathway:
      'Step 1: Select the shorter LA length (min(5.5, 5.2) = 5.2 cm). Step 2: Multiply 0.85 × 24.0 × 22.0 = 448.8. Step 3: Divide by 5.2 cm = 86.3 mL. Step 4: Index by BSA 1.80 m² = 47.9 mL/m² (moderate dilatation).',
    clinicalManagementImplications:
      'LAVI >34 mL/m² supports chronic elevated filling pressures in HFpEF evaluation and predicts AF recurrence after cardioversion or catheter ablation.',
    examinationPearl:
      'Always acquire dedicated LA-focused apical views at ventricular end-systole (largest LA dimension), excluding the LA appendage and pulmonary vein confluences, and use the shorter length in area-length calculations.',
    commonExaminationTrap:
      'Using the longer LA length in the denominator (giving 45.3 mL/m²) or reporting unindexed LA volume (86.3 mL) as LAVI.',
    guidelineComparisonNotes:
      'Both ASE/EACVI 2015 Chamber Quantification and ASE 2025 Diastolic Function retain LAVI >34 mL/m² as the universal abnormal cutoff for both sexes.',
    limitationsOfSingleViewOrData:
      'LA enlargement also occurs in athletes, high-output states, and persistent AF without elevated resting LV filling pressure.',
    guidelineIds: ['ase-eacvi-2015-chamber-quantification', 'ase-2025-diastolic-function'],
    calculationSpec: {
      engineId: 'la_volume_indexing',
      scenarioDataPanel: [
        { label: 'LA Area (A4C, end-systole)', value: '24.0', unit: 'cm²' },
        { label: 'LA Area (A2C, end-systole)', value: '22.0', unit: 'cm²' },
        { label: 'LA Length A4C / A2C', value: '5.5 / 5.2', unit: 'cm' },
        { label: 'Body Surface Area (BSA)', value: '1.80', unit: 'm²' },
      ],
      formulaUsed: 'LA Volume (mL) = (0.85 × Area_A4C × Area_A2C) / L_shortest;  LAVI = LA Volume / BSA',
      calculationSteps: [
        'Select shorter orthogonal LA length: L_shortest = min(5.5, 5.2) = 5.2 cm',
        'LA Volume = (0.85 × 24.0 × 22.0) / 5.2 = 448.8 / 5.2 = 86.3 mL',
        'LAVI = 86.3 mL / 1.80 m² = 47.9 mL/m² (Moderately dilated: 42–48 mL/m²)',
      ],
      calculatedReferenceResult: {
        metricLabel: 'LAVI',
        value: 47.95,
        unit: 'mL/m²',
        precision: 1,
        formatted: '47.9 mL/m²',
        secondaryMetricLabel: 'LA Volume',
        secondaryValue: 86.31,
        secondaryUnit: 'mL',
        secondaryFormatted: '86.3 mL',
      },
      inputsForVerification: {
        areaA4cCm2: 24.0,
        areaA2cCm2: 22.0,
        lengthA4cCm: 5.5,
        lengthA2cCm: 5.2,
        bsaM2: 1.8,
      },
      unitsVerified: true,
      assumptionsAndLimitations: [
        'Requires LA-focused views at end-systole; standard LV-focused views foreshorten the LA and underestimate LAVI.',
      ],
      calculatorDomainLink: 'chamber-quantification',
    },
  }),

  // 5. RV FAC & TAPSE / RV-PA coupling (Advanced, correctIndex: 4)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_043',
    learnerSafeCode: 'ECHO-Q-043',
    echoDomain: 'constructed_haemodynamic_calculation',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'RV Fractional Area Change (FAC) and TAPSE/PASP RV–PA Coupling Ratio',
    draftCompletenessStatus: 'complete_draft',
    category: 'Pulmonary hypertension',
    subcategory: 'RV systolic function and RV–PA coupling',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '54-year-old female',
    medicalHistory: 'Systemic sclerosis with progressive dyspnoea and suspected pulmonary arterial hypertension.',
    clinicalExamination: 'BP 112/70 mmHg, HR 86 bpm, loud P2, mild pedal oedema.',
    investigations: [
      { parameter: 'RV End-Diastolic Area (EDA)', siValue: '28.0 cm²' },
      { parameter: 'RV End-Systolic Area (ESA)', siValue: '20.0 cm²' },
      { parameter: 'TAPSE', siValue: '15.0 mm', referenceRange: '≥17 mm' },
      { parameter: 'Estimated PASP', siValue: '60 mmHg' },
    ],
    clinicalVignette:
      'A 54-year-old woman with systemic sclerosis undergoes an RV-focused apical 4-chamber echocardiogram. Calibrated tracings show RV end-diastolic area (EDA) 28.0 cm², RV end-systolic area (ESA) 20.0 cm², TAPSE 15.0 mm, and estimated PASP 60 mmHg. What are her RV fractional area change (FAC) and TAPSE/PASP coupling ratio, and what do they indicate?',
    options: [
      'RV FAC 40.0%, TAPSE/PASP 0.40 mm/mmHg — preserved RV systolic function and coupling',
      'RV FAC 71.4%, TAPSE/PASP 0.25 mm/mmHg — hyperdynamic RV with preserved coupling',
      'RV FAC 28.6%, TAPSE/PASP 4.00 mm/mmHg — impaired RV FAC with supranormal RV–PA coupling',
      'RV FAC 35.7%, TAPSE/PASP 0.25 mm/mmHg — borderline normal RV FAC with mild uncoupling',
      'RV FAC 28.6%, TAPSE/PASP 0.25 mm/mmHg — multiparametric RV systolic dysfunction with severe RV–PA uncoupling (<0.32)',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: 40.0% divides area change by ESA (8 / 20 × 100) rather than EDA, overestimating RV FAC.',
      'Incorrect: 71.4% is ESA / EDA (20 / 28 × 100), confusing end-systolic area fraction with fractional area change.',
      'Incorrect: 4.00 inverts the coupling ratio (PASP / TAPSE = 60 / 15) instead of TAPSE / PASP.',
      'Incorrect: True RV FAC is 8 / 28 = 28.6%, well below the 35% ASE abnormal cutoff.',
      'Correct: RV FAC = [(28.0 − 20.0) / 28.0] × 100 = 28.6% (<35% abnormal), TAPSE 15.0 mm (<17 mm abnormal), and TAPSE/PASP = 15.0 / 60 = 0.25 mm/mmHg (<0.32 high-risk RV–PA uncoupling per 2022 ESC/ERS PH and ASE 2025 Right Heart guidelines).',
    ],
    correctAnswerExplanation:
      'RV FAC = [(EDA − ESA) / EDA] × 100 = [(28.0 − 20.0) / 28.0] × 100 = 28.6%, which is abnormal (<35%). Combined with reduced TAPSE (15.0 mm, <17 mm), this satisfies multiparametric RV systolic dysfunction. The TAPSE/PASP ratio = 15.0 mm / 60 mmHg = 0.25 mm/mmHg, below both the general uncoupling threshold (<0.55 mm/mmHg) and the 2022 ESC/ERS PAH high-risk threshold (<0.32 mm/mmHg).',
    pathophysiology:
      'In progressive pulmonary vascular disease, right ventricular contractility fails to match elevated pulmonary arterial afterload (homeometric failure), causing RV dilatation, falling FAC/TAPSE, and RV–PA uncoupling.',
    diagnosticReasoningPathway:
      'Step 1: RV FAC = (28 − 20)/28 × 100 = 28.6% (<35%). Step 2: Check TAPSE (15 mm < 17 mm) → concordant multiparametric RV dysfunction. Step 3: TAPSE/PASP = 15 / 60 = 0.25 mm/mmHg (<0.32 high-risk uncoupling).',
    clinicalManagementImplications:
      'High-risk RV–PA uncoupling in suspected scleroderma-associated PAH mandates urgent referral to an expert PH centre for confirmatory right heart catheterisation and early combination vasodilator therapy.',
    examinationPearl:
      'Always express TAPSE/PASP with TAPSE in millimetres and PASP in mmHg (normal >0.55; 2022 ESC/ERS PAH risk strata: >0.32 low, 0.19–0.32 intermediate, <0.19 high risk; <0.32 flags significant uncoupling).',
    commonExaminationTrap:
      'Dividing area change by ESA (8 / 20 = 40%) or inverting TAPSE/PASP into PASP/TAPSE.',
    guidelineComparisonNotes:
      'Both 2022 ESC/ERS PH Guidelines and ASE 2025 Right Heart & PH Guidelines endorse multiparametric RV assessment (RV FAC, TAPSE, RV S′, RV FWS) plus TAPSE/PASP coupling.',
    limitationsOfSingleViewOrData:
      'TAPSE/PASP becomes unreliable if the TR CW envelope is incomplete or in torrential TR where rapid RA-RV pressure equalisation underestimates PASP.',
    guidelineIds: ['ase-2025-right-heart-ph', 'esc-ers-2022-ph', 'ase-eacvi-2015-chamber-quantification'],
    calculationSpec: {
      engineId: 'rv_fac_tapse',
      scenarioDataPanel: [
        { label: 'RV End-Diastolic Area (EDA)', value: '28.0', unit: 'cm²' },
        { label: 'RV End-Systolic Area (ESA)', value: '20.0', unit: 'cm²' },
        { label: 'TAPSE', value: '15.0', unit: 'mm' },
        { label: 'Estimated PASP', value: '60', unit: 'mmHg' },
      ],
      formulaUsed: 'RV FAC (%) = [(EDA − ESA) / EDA] × 100;  TAPSE/PASP = TAPSE (mm) / PASP (mmHg)',
      calculationSteps: [
        'RV FAC = [(28.0 − 20.0) / 28.0] × 100 = 28.6% (<35% abnormal)',
        'TAPSE = 15.0 mm (<17 mm abnormal)',
        'TAPSE / PASP = 15.0 / 60 = 0.25 mm/mmHg (<0.32 severe RV–PA uncoupling)',
      ],
      calculatedReferenceResult: {
        metricLabel: 'RV FAC',
        value: 28.57,
        unit: '%',
        precision: 1,
        formatted: '28.6%',
        secondaryMetricLabel: 'TAPSE/PASP',
        secondaryValue: 0.25,
        secondaryUnit: 'mm/mmHg',
        secondaryFormatted: '0.25 mm/mmHg',
      },
      inputsForVerification: { rvEdaCm2: 28.0, rvEsaCm2: 20.0, tapseMm: 15.0, paspMmHg: 60 },
      unitsVerified: true,
      assumptionsAndLimitations: [
        'Must be traced in an RV-focused A4C view including trabeculations within the cavity.',
      ],
      calculatorDomainLink: 'rv-function',
    },
  }),

  // 6. LVOT stroke volume & cardiac output (Advanced, correctIndex: 0)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_044',
    learnerSafeCode: 'ECHO-Q-044',
    echoDomain: 'constructed_haemodynamic_calculation',
    echoCurriculumCategory: 'LV systolic function and wall motion',
    title: 'LVOT Doppler Stroke Volume, Stroke Volume Index and Cardiac Index in Cardiogenic Shock',
    draftCompletenessStatus: 'complete_draft',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'LVOT Doppler stroke volume and cardiac output',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 110,
    patientDemographics: '69-year-old male (BSA 1.85 m²)',
    medicalHistory: 'Admitted to CCU with acute decompensated heart failure, cool peripheries, and rising lactate.',
    clinicalExamination: 'BP 92/64 mmHg, HR 100 bpm, oliguria.',
    investigations: [
      { parameter: 'LVOT Diameter (mid-systole PLAX)', siValue: '2.0 cm (20 mm)' },
      { parameter: 'LVOT PW Doppler VTI', siValue: '12.0 cm', referenceRange: '18–22 cm' },
      { parameter: 'Heart Rate', siValue: '100 bpm' },
      { parameter: 'BSA', siValue: '1.85 m²' },
    ],
    clinicalVignette:
      'A 69-year-old man (BSA 1.85 m²) in the coronary care unit has hypotension and rising lactate. Bedside Doppler echocardiography measures an LVOT diameter of 2.0 cm, LVOT PW Doppler VTI of 12.0 cm, and heart rate of 100 bpm. What are his calculated LVOT stroke volume (SV), cardiac output (CO), and cardiac index (CI)?',
    options: [
      'SV 37.7 mL, CO 3.77 L/min, CI 2.04 L/min/m² — low-output state (CI <2.2 L/min/m², SVI 20.4 mL/m²)',
      'SV 75.4 mL, CO 7.54 L/min, CI 4.08 L/min/m² — high-output distributive shock',
      'SV 150.8 mL, CO 15.08 L/min, CI 8.15 L/min/m² — hyperdynamic circulation',
      'SV 37.7 mL, CO 2.26 L/min, CI 1.22 L/min/m² — severe low-output shock',
      'SV 24.0 mL, CO 2.40 L/min, CI 1.30 L/min/m² — severe low-output state',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: CSA_LVOT = π × (2.0 / 2)² = 3.1416 cm²; SV = 3.1416 × 12.0 = 37.7 mL; SVI = 37.7 / 1.85 = 20.4 mL/m²; CO = (37.7 × 100) / 1000 = 3.77 L/min; CI = 3.77 / 1.85 = 2.04 L/min/m² (<2.2 L/min/m²).',
      'Incorrect: 75.4 mL results from using 2πr instead of πr² (multiplying by 2) or failing to halve diameter appropriately.',
      'Incorrect: 150.8 mL squares the full diameter (π × 2.0² = 12.57 cm²) instead of the radius (π × 1.0²), a classic 4-fold error!',
      'Incorrect: CO = SV × HR / 1000 = 3.77 L/min at HR 100 bpm (2.26 L/min would correspond to HR 60 bpm).',
      'Incorrect: 24.0 mL multiplies diameter × VTI without applying the circular area formula π × (D/2)².',
    ],
    correctAnswerExplanation:
      'LVOT cross-sectional area = 0.7854 × D² = π × (2.0 / 2)² = 3.1416 cm². Stroke volume = CSA × LVOT VTI = 3.1416 × 12.0 = 37.7 mL (SVI = 37.7 / 1.85 = 20.4 mL/m², severely reduced <35 mL/m²). Cardiac output = (37.7 mL × 100 bpm) / 1000 = 3.77 L/min. Cardiac index = 3.77 / 1.85 = 2.04 L/min/m², confirming low-output cardiogenic hypoperfusion (CI <2.2 L/min/m²) despite compensatory tachycardia.',
    pathophysiology:
      'Forward stroke volume equals the cylinder of blood ejected through the LVOT per beat (area × velocity-time integral). Tachycardia partially buffers cardiac output but cannot restore normal cardiac index when LVOT VTI falls to 12 cm.',
    diagnosticReasoningPathway:
      'Step 1: Radius = 2.0 / 2 = 1.0 cm; CSA = π × 1.0² = 3.1416 cm². Step 2: SV = 3.1416 × 12 = 37.7 mL. Step 3: CO = 37.7 × 100 / 1000 = 3.77 L/min. Step 4: CI = 3.77 / 1.85 = 2.04 L/min/m².',
    clinicalManagementImplications:
      'Non-invasive LVOT VTI and CI <2.2 L/min/m² rapidly differentiate cardiogenic from distributive shock and allow serial beat-by-beat titration of inotropes, diuretics, or mechanical circulatory support.',
    examinationPearl:
      'Because LVOT diameter is squared in CSA = 0.7854 × D², a 10% diameter error produces a 21% stroke volume error; once LVOT diameter is fixed in a patient, serial LVOT VTI alone tracks percentage changes in stroke volume.',
    commonExaminationTrap:
      'Using π × D² instead of π × (D/2)², which inflates CSA, SV, and CO by a factor of 4.',
    guidelineComparisonNotes:
      'ASE/EACVI chamber and haemodynamic guidelines recognise LVOT VTI <18 cm as low flow and SVI <35 mL/m² / CI <2.2 L/min/m² as clinically significant low-output haemodynamics.',
    limitationsOfSingleViewOrData:
      'PW Doppler assumes laminar flat velocity profile and parallel beam alignment (<20°); in atrial fibrillation, average at least 5 consecutive cardiac cycles.',
    guidelineIds: ['eae-ase-2009-valve-stenosis', 'esc-2023-hf-update'],
    calculationSpec: {
      engineId: 'lvot_sv_co',
      scenarioDataPanel: [
        { label: 'LVOT Diameter (PLAX)', value: '2.0', unit: 'cm' },
        { label: 'LVOT PW VTI', value: '12.0', unit: 'cm' },
        { label: 'Heart Rate', value: '100', unit: 'bpm' },
        { label: 'Body Surface Area (BSA)', value: '1.85', unit: 'm²' },
      ],
      formulaUsed: 'CSA = π·(D/2)²;  SV = CSA × VTI;  CO = (SV × HR)/1000;  CI = CO / BSA',
      calculationSteps: [
        'LVOT CSA = π × (2.0 / 2)² = 3.1416 cm²',
        'Stroke Volume = 3.1416 × 12.0 = 37.7 mL (SVI = 20.4 mL/m²)',
        'Cardiac Output = (37.7 × 100) / 1000 = 3.77 L/min',
        'Cardiac Index = 3.77 / 1.85 = 2.04 L/min/m² (<2.2 L/min/m²)',
      ],
      calculatedReferenceResult: {
        metricLabel: 'Stroke Volume',
        value: 37.7,
        unit: 'mL',
        precision: 1,
        formatted: '37.7 mL',
        secondaryMetricLabel: 'Cardiac Index',
        secondaryValue: 2.04,
        secondaryUnit: 'L/min/m²',
        secondaryFormatted: '2.04 L/min/m²',
      },
      inputsForVerification: {
        lvotDiameter: 2.0,
        lvotDiameterUnit: 'cm',
        lvotVtiCm: 12.0,
        heartRateBpm: 100,
        bsaM2: 1.85,
      },
      unitsVerified: true,
      assumptionsAndLimitations: [
        'Assumes circular LVOT cross-section and coaxial PW sample volume placement just proximal to flow acceleration.',
      ],
      calculatorDomainLink: 'doppler-haemodynamics',
    },
  }),

  // 7. AVA & dimensionless index (Advanced, correctIndex: 1)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_045',
    learnerSafeCode: 'ECHO-Q-045',
    echoDomain: 'constructed_haemodynamic_calculation',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Aortic Valve Area by Continuity Equation and Dimensionless Velocity Index (DVI)',
    draftCompletenessStatus: 'complete_draft',
    category: 'Valvular heart disease',
    subcategory: 'Aortic stenosis continuity equation and DVI',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 110,
    patientDemographics: '74-year-old male (BSA 1.90 m²)',
    medicalHistory: 'Exertional angina and presyncope with calcific aortic valve disease.',
    clinicalExamination: 'Slow-rising pulse, harsh late-peaking ejection systolic murmur radiating to carotids.',
    investigations: [
      { parameter: 'LVOT Diameter', siValue: '2.2 cm' },
      { parameter: 'LVOT PW VTI', siValue: '20.0 cm' },
      { parameter: 'Aortic Valve CW VTI', siValue: '100.0 cm' },
      { parameter: 'AV Peak Velocity / Mean Gradient', siValue: '4.4 m/s / 48 mmHg' },
    ],
    clinicalVignette:
      'A 74-year-old man (BSA 1.90 m²) with exertional presyncope undergoes echocardiography for calcific aortic stenosis. Calibrated measurements show LVOT diameter 2.2 cm, LVOT PW VTI 20.0 cm, aortic valve CW VTI 100.0 cm, AV peak velocity 4.4 m/s, and mean transvalvular gradient 48 mmHg. What are his continuity-equation AVA and dimensionless velocity index (DVI)?',
    options: [
      'AVA 0.95 cm², DVI 0.20 — concordant moderate-to-severe aortic stenosis',
      'AVA 0.76 cm², DVI 0.20 — concordant high-gradient severe aortic stenosis (AVA <1.0 cm², DVI <0.25)',
      'AVA 1.52 cm², DVI 0.20 — discordant findings suggesting LVOT diameter underestimation',
      'AVA 0.76 cm², DVI 5.00 — high-gradient severe aortic stenosis',
      'AVA 3.04 cm², DVI 0.20 — mild aortic stenosis',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: 0.95 cm² does not match CSA (3.801 cm²) × 20 / 100 = 0.76 cm².',
      'Correct: CSA_LVOT = π × (2.2/2)² = π × 1.21 = 3.801 cm²; AVA = (3.801 × 20.0) / 100.0 = 0.76 cm² (<1.0 cm²); DVI = VTI_LVOT / VTI_AV = 20 / 100 = 0.20 (<0.25); alongside Vmax 4.4 m/s (≥4.0) and mean gradient 48 mmHg (≥40), this is concordant high-gradient severe AS.',
      'Incorrect: 1.52 cm² doubles the true AVA (from omitting the radius halving factor of 2).',
      'Incorrect: 5.00 inverts the dimensionless index (VTI_AV / VTI_LVOT instead of VTI_LVOT / VTI_AV).',
      'Incorrect: 3.04 cm² uses π × D² instead of π × (D/2)² (4× error).',
    ],
    correctAnswerExplanation:
      'LVOT CSA = π × (1.1 cm)² = 3.801 cm². By continuity equation, AVA = (CSA_LVOT × VTI_LVOT) / VTI_AV = (3.801 × 20.0) / 100.0 = 0.76 cm² (indexed AVAi = 0.76 / 1.90 = 0.40 cm²/m²). The dimensionless index DVI = VTI_LVOT / VTI_AV = 20.0 / 100.0 = 0.20 (<0.25 indicates severe AS independent of LVOT diameter error). Combined with Vmax 4.4 m/s and mean gradient 48 mmHg, all metrics confirm high-gradient severe AS.',
    pathophysiology:
      'Conservation of mass requires systolic stroke volume exiting the LVOT to equal stroke volume crossing the narrowed aortic orifice, so high transvalvular velocity/VTI inversely reflects reduced effective orifice area.',
    diagnosticReasoningPathway:
      'Step 1: LVOT radius = 1.1 cm; CSA = 3.1416 × 1.21 = 3.801 cm². Step 2: AVA = (3.801 × 20) / 100 = 0.76 cm². Step 3: DVI = 20 / 100 = 0.20 (<0.25). Step 4: Verify concordance with Vmax ≥4.0 m/s and mean ΔP ≥40 mmHg.',
    clinicalManagementImplications:
      'Symptomatic high-gradient severe AS is a Class I indication for aortic valve intervention (Heart Team evaluation for TAVI vs SAVR; under 2025 ESC/EACTS VHD guidelines, age ≥70 years favours TAVI if transfemoral anatomy is suitable).',
    examinationPearl:
      'DVI (<0.25 severe AS) is immune to LVOT diameter measurement errors and serves as an immediate internal sanity check whenever AVA and gradients appear discordant.',
    commonExaminationTrap:
      'Squaring diameter instead of radius (producing AVA 3.04 cm²) or inverting DVI (>4 instead of <0.25).',
    guidelineComparisonNotes:
      'Both 2025 ESC/EACTS and 2020 ACC/AHA VHD guidelines define severe AS by AVA <1.0 cm², Vmax ≥4.0 m/s, mean gradient ≥40 mmHg, and DVI <0.25.',
    limitationsOfSingleViewOrData:
      'Always interrogate multiple acoustic windows (A5C, A3C, right parasternal, suprasternal) to capture the highest CW velocity and avoid underestimating stenosis severity.',
    guidelineIds: ['eae-ase-2009-valve-stenosis', 'esc-eacts-2025-vhd', 'acc-aha-2020-vhd'],
    calculationSpec: {
      engineId: 'ava_dvi',
      scenarioDataPanel: [
        { label: 'LVOT Diameter', value: '2.2', unit: 'cm' },
        { label: 'LVOT PW VTI', value: '20.0', unit: 'cm' },
        { label: 'Aortic Valve CW VTI', value: '100.0', unit: 'cm' },
        { label: 'AV Vmax / Mean Gradient', value: '4.4 m/s / 48 mmHg' },
        { label: 'BSA', value: '1.90', unit: 'm²' },
      ],
      formulaUsed: 'AVA = [π·(D/2)² × VTI_LVOT] / VTI_AV;  DVI = VTI_LVOT / VTI_AV',
      calculationSteps: [
        'LVOT CSA = π × (1.1)² = 3.801 cm²',
        'SV = 3.801 × 20.0 = 76.0 mL (SVI = 40.0 mL/m² — normal flow)',
        'AVA = 76.0 / 100.0 = 0.76 cm² (<1.0 cm² severe)',
        'DVI = 20.0 / 100.0 = 0.20 (<0.25 severe)',
      ],
      calculatedReferenceResult: {
        metricLabel: 'AVA',
        value: 0.76,
        unit: 'cm²',
        precision: 2,
        formatted: '0.76 cm²',
        secondaryMetricLabel: 'DVI',
        secondaryValue: 0.2,
        secondaryUnit: 'ratio',
        secondaryFormatted: '0.20',
      },
      inputsForVerification: {
        lvotDiameter: 2.2,
        lvotDiameterUnit: 'cm',
        lvotVtiCm: 20.0,
        avVtiCm: 100.0,
        avPeakVelocityMs: 4.4,
        avMeanGradientMmHg: 48,
        bsaM2: 1.9,
      },
      unitsVerified: true,
      assumptionsAndLimitations: [
        'Assumes laminar LVOT flow without subaortic dynamic obstruction and coaxial CW beam alignment.',
      ],
      calculatorDomainLink: 'aortic-stenosis',
    },
  }),

  // 8. Discordant low-flow low-gradient AS (Specialist, correctIndex: 2)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_046',
    learnerSafeCode: 'ECHO-Q-046',
    echoDomain: 'constructed_haemodynamic_calculation',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Classical Low-Flow Low-Gradient Aortic Stenosis: Continuity AVA, SVI & Dobutamine Pathway',
    draftCompletenessStatus: 'complete_draft',
    category: 'Valvular heart disease',
    subcategory: 'Low-flow low-gradient aortic stenosis',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    patientDemographics: '76-year-old male (BSA 1.80 m²)',
    medicalHistory: 'Ischaemic cardiomyopathy (LVEF 30%), NYHA III dyspnoea, calcific aortic valve.',
    clinicalExamination: 'BP 114/70 mmHg, HR 76 bpm, soft grade 2/6 ejection systolic murmur.',
    investigations: [
      { parameter: 'LVOT Diameter', siValue: '2.0 cm' },
      { parameter: 'LVOT PW VTI', siValue: '14.0 cm' },
      { parameter: 'Aortic Valve CW VTI', siValue: '60.0 cm' },
      { parameter: 'AV Vmax / Mean Gradient', siValue: '3.2 m/s / 26 mmHg' },
      { parameter: 'Biplane LVEF', siValue: '30%' },
    ],
    clinicalVignette:
      'A 76-year-old man (BSA 1.80 m²) with ischaemic HFrEF (LVEF 30%) and NYHA III dyspnoea has LVOT diameter 2.0 cm, LVOT PW VTI 14.0 cm, AV CW VTI 60.0 cm, AV Vmax 3.2 m/s, and mean gradient 26 mmHg (resting BP 114/70 mmHg). What are his AVA and stroke volume index (SVI), and what is the most appropriate next diagnostic step?',
    options: [
      'AVA 1.15 cm², SVI 36.2 mL/m² — moderate AS; clinical surveillance every 1–2 years',
      'AVA 0.73 cm², SVI 44.0 mL/m² — normal-flow low-gradient AS; exclude measurement error only',
      'AVA 0.73 cm², SVI 24.4 mL/m² — classical low-flow low-gradient AS (LVEF <50%); perform low-dose dobutamine stress echocardiography',
      'AVA 0.73 cm², SVI 24.4 mL/m² — paradoxical low-flow low-gradient AS; proceed directly to SAVR without further testing',
      'AVA 0.55 cm², SVI 24.4 mL/m² — high-gradient severe AS; proceed directly to urgent balloon valvuloplasty',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: AVA is 0.73 cm² (<1.0 cm²) and SVI is 24.4 mL/m² (<35 mL/m²), not moderate AS or normal flow.',
      'Incorrect: 44.0 mL is the unindexed stroke volume, not SVI; dividing by BSA 1.80 m² gives SVI 24.4 mL/m² (low flow).',
      'Correct: CSA = 3.1416 cm²; SV = 3.1416 × 14.0 = 44.0 mL; SVI = 44.0 / 1.80 = 24.4 mL/m² (<35 mL/m²); AVA = 44.0 / 60.0 = 0.73 cm² (<1.0 cm²) with mean ΔP 26 mmHg (<40) and LVEF 30% (<50%) = classical LF-LG AS. Low-dose dobutamine stress echo (up to 20 µg/kg/min) differentiates true-severe AS from pseudo-severe AS and evaluates contractile reserve.',
      'Incorrect: Paradoxical LF-LG AS occurs with preserved LVEF (≥50%), whereas this patient has reduced LVEF (30% = classical LF-LG AS), and confirmation of true-severe AS is required before valve intervention.',
      'Incorrect: AVA is 0.73 cm² (not 0.55) and mean gradient is 26 mmHg (low-gradient, not high-gradient).',
    ],
    correctAnswerExplanation:
      'CSA_LVOT = π × 1.0² = 3.1416 cm². SV = 3.1416 × 14.0 = 44.0 mL; SVI = 44.0 / 1.80 = 24.4 mL/m² (<35 mL/m² = low-flow state). Continuity AVA = 44.0 / 60.0 = 0.73 cm² (<1.0 cm²) with mean gradient 26 mmHg (<40 mmHg) and LVEF 30% (<50%) defines classical low-flow low-gradient AS. Low-dose dobutamine stress echocardiography (DSE) is indicated (Class I) to distinguish true-severe AS (mean ΔP rises ≥40 mmHg or Vmax ≥4.0 m/s with AVA remaining ≤1.0 cm²) from pseudo-severe AS (AVA increases >1.0 cm² with rising flow) and to assess flow reserve (>20% SV increase). If flow reserve is absent, non-contrast CT aortic valve calcium scoring (men ≥2000 AU, women ≥1200 AU) adjudicates severity.',
    pathophysiology:
      'In severe LV systolic dysfunction, reduced transvalvular flow generates a deceptively low pressure gradient (ΔP ∝ Q²/AVA²) and may fail to fully open a moderately diseased valve (pseudo-severe AS).',
    diagnosticReasoningPathway:
      'Step 1: SV = 3.1416 × 14 = 44.0 mL; SVI = 44.0 / 1.80 = 24.4 mL/m² (<35). Step 2: AVA = 44.0 / 60.0 = 0.73 cm² (<1.0) with ΔP 26 mmHg (<40) and LVEF 30%. Step 3: Classify classical LF-LG AS → low-dose DSE (and CT calcium score if no contractile reserve).',
    clinicalManagementImplications:
      'True-severe classical LF-LG AS benefits from AVR (TAVI or SAVR per Heart Team), whereas pseudo-severe AS is treated with optimal HFrEF GDMT rather than valve replacement.',
    examinationPearl:
      'Classical LF-LG AS (LVEF <50%) → low-dose dobutamine stress echo first; Paradoxical LF-LG AS (LVEF ≥50%) → verify blood pressure/LVOT geometry and obtain CT aortic valve calcium score.',
    commonExaminationTrap:
      'Confusing unindexed SV (44 mL) with SVI (24.4 mL/m²) or confusing classical LF-LG AS (LVEF <50%) with paradoxical LF-LG AS (LVEF ≥50%).',
    guidelineComparisonNotes:
      'Both 2025 ESC/EACTS and 2020 ACC/AHA VHD guidelines give Class I/IIa support for low-dose DSE in classical LF-LG AS and CT AVC scoring when flow reserve is absent or findings remain discordant.',
    limitationsOfSingleViewOrData:
      'Dobutamine stress echo can remain indeterminate if stroke volume fails to increase by ≥20% (no flow reserve); projected AVA at normal flow rate (250 mL/s) and CT calcium scoring resolve ambiguity.',
    guidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd', 'ase-2020-stress-echo'],
    calculationSpec: {
      engineId: 'discordant_lflg_as',
      scenarioDataPanel: [
        { label: 'LVOT Diameter', value: '2.0', unit: 'cm' },
        { label: 'LVOT PW VTI', value: '14.0', unit: 'cm' },
        { label: 'Aortic Valve CW VTI', value: '60.0', unit: 'cm' },
        { label: 'AV Vmax / Mean Gradient', value: '3.2 m/s / 26 mmHg' },
        { label: 'Biplane LVEF / BSA', value: '30% / 1.80 m²' },
      ],
      formulaUsed: 'SV = π·(D/2)² × VTI_LVOT;  SVI = SV / BSA;  AVA = SV / VTI_AV',
      calculationSteps: [
        'LVOT CSA = π × (1.0)² = 3.1416 cm²',
        'SV = 3.1416 × 14.0 = 44.0 mL → SVI = 44.0 / 1.80 = 24.4 mL/m² (<35 mL/m² low flow)',
        'AVA = 44.0 / 60.0 = 0.73 cm² (<1.0 cm²); Mean ΔP 26 mmHg (<40 mmHg); LVEF 30% (<50%)',
        'Phenotype: Classical low-flow, low-gradient AS → Low-dose dobutamine stress echo',
      ],
      calculatedReferenceResult: {
        metricLabel: 'AVA',
        value: 0.73,
        unit: 'cm²',
        precision: 2,
        formatted: '0.73 cm²',
        secondaryMetricLabel: 'DVI',
        secondaryValue: 0.2333,
        secondaryUnit: 'ratio',
        secondaryFormatted: '0.23',
      },
      inputsForVerification: {
        lvotDiameter: 2.0,
        lvotDiameterUnit: 'cm',
        lvotVtiCm: 14.0,
        avVtiCm: 60.0,
        avPeakVelocityMs: 3.2,
        avMeanGradientMmHg: 26,
        bsaM2: 1.8,
        lvefPercent: 30,
      },
      unitsVerified: true,
      assumptionsAndLimitations: [
        'Verify normotension (SBP <140 mmHg) and multi-window CW interrogation before diagnosing low-gradient AS.',
      ],
      calculatorDomainLink: 'aortic-stenosis',
    },
  }),

  // 9. MVA by PHT (Advanced, correctIndex: 3)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_047',
    learnerSafeCode: 'ECHO-Q-047',
    echoDomain: 'constructed_haemodynamic_calculation',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Rheumatic Mitral Valve Area by Pressure Half-Time (220 / PHT) and Haemodynamic Caveats',
    draftCompletenessStatus: 'complete_draft',
    category: 'Valvular heart disease',
    subcategory: 'Mitral stenosis pressure half-time and caveats',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '46-year-old female',
    medicalHistory: 'Childhood rheumatic fever; progressive exertional dyspnoea and orthopnoea.',
    clinicalExamination: 'BP 116/72 mmHg, HR 68 bpm sinus rhythm, opening snap and mid-diastolic rumbling murmur.',
    investigations: [
      { parameter: 'Mitral Inflow CW Pressure Half-Time (PHT)', siValue: '190 ms' },
      { parameter: 'Mean Transmitral Gradient (at HR 68 bpm)', siValue: '11 mmHg' },
      { parameter: 'Aortic Regurgitation', siValue: 'None' },
      { parameter: 'Valve Aetiology', siValue: 'Native rheumatic commissural fusion' },
    ],
    clinicalVignette:
      'A 46-year-old woman in sinus rhythm (HR 68 bpm) with rheumatic mitral stenosis and no aortic regurgitation has a mitral CW Doppler pressure half-time (PHT) of 190 ms and a mean transmitral gradient of 11 mmHg. What is her calculated mitral valve area (MVA) by PHT, how is it graded, and in which clinical scenario would this 220/PHT formula become unreliable?',
    options: [
      'MVA 1.86 cm² — mild MS; unreliable in isolated sinus bradycardia',
      'MVA 0.86 cm² — very severe MS; valid equally for prosthetic mitral valves and degenerative MAC',
      'MVA 1.16 cm² — progressive non-severe MS (>1.0 cm²); reliable immediately after balloon commissurotomy',
      'MVA 1.16 cm² — clinically significant/severe rheumatic MS (≤1.5 cm²); unreliable in significant AR, degenerative MAC, prosthetic mitral valves, or immediately post-PBMC',
      'MVA 1.45 cm² — moderate MS; reliable in severe aortic regurgitation because AR prolongs PHT',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: 220 / 190 = 1.16 cm², not 1.86 cm².',
      'Incorrect: 0.86 cm² inverts the ratio (190 / 220); moreover, 220/PHT must NOT be applied to prosthetic mitral valves or degenerative MAC.',
      'Incorrect: MVA ≤1.5 cm² defines clinically significant/severe rheumatic MS under both ESC/EACTS and ACC/AHA guidelines, and acute LA/LV compliance changes invalidate PHT immediately after PBMC.',
      'Correct: MVA = 220 / 190 ms = 1.16 cm² (≤1.5 cm² = clinically significant/severe rheumatic MS, corroborated by mean gradient 11 mmHg at HR 68 bpm). Significant AR rapidly raises LV diastolic pressure (shortening PHT and overestimating MVA), and MAC, prosthetic valves, and recent PBMC all violate the empirical 220 compliance constant.',
      'Incorrect: Significant AR shortens (not prolongs) PHT, causing false overestimation of MVA.',
    ],
    correctAnswerExplanation:
      'Using the Hatle empirical formula for native rheumatic mitral stenosis, MVA = 220 / PHT (ms) = 220 / 190 = 1.16 cm². Both 2025 ESC/EACTS and 2020 ACC/AHA VHD guidelines define clinically significant (severe) rheumatic MS as MVA ≤1.5 cm² (very severe ≤1.0 cm²), supported here by a mean gradient of 11 mmHg at a controlled heart rate of 68 bpm. Crucially, 220/PHT assumes normal net atrioventricular compliance and fails in significant AR (accelerated LV filling shortens PHT → overestimates MVA), degenerative MAC, prosthetic mitral valves, and immediately post-PBMC.',
    pathophysiology:
      'Narrowing of the rheumatic mitral orifice delays diastolic LA-to-LV pressure equilibration, prolonging the time for peak transmitral pressure gradient to halve (PHT = 0.29 × deceleration time).',
    diagnosticReasoningPathway:
      'Step 1: Confirm native rheumatic MS without AR, tachycardia, MAC, or prosthesis. Step 2: MVA = 220 / 190 = 1.16 cm². Step 3: Classify ≤1.5 cm² as clinically significant/severe MS alongside mean ΔP >10 mmHg at normal HR.',
    clinicalManagementImplications:
      'Symptomatic severe rheumatic MS (MVA ≤1.5 cm²) with favourable valve morphology (Wilkins score ≤8, no LA appendage thrombus, no >mild MR) is a Class I indication for percutaneous mitral commissurotomy (PMC/PBMC).',
    examinationPearl:
      'Direct 2D/3D short-axis planimetry strictly at the leaflet tips is the reference method for MVA whenever acoustic windows allow, especially when PHT assumptions are violated.',
    commonExaminationTrap:
      'Applying 220/PHT to degenerative calcific MAC or prosthetic mitral valves, or forgetting that coexistent AR shortens PHT and makes severe MS look less severe.',
    guidelineComparisonNotes:
      'Both 2025 ESC/EACTS and 2020 ACC/AHA VHD guidelines align on MVA ≤1.5 cm² as the threshold for clinically significant/severe rheumatic mitral stenosis.',
    limitationsOfSingleViewOrData:
      'Transmitral mean gradient is highly heart-rate and flow dependent; always report concurrent heart rate and cardiac rhythm (average ≥5 beats in atrial fibrillation).',
    guidelineIds: ['eae-ase-2009-valve-stenosis', 'esc-eacts-2025-vhd', 'ase-2024-prosthetic-valves'],
    calculationSpec: {
      engineId: 'mva_pht',
      scenarioDataPanel: [
        { label: 'Mitral Inflow CW PHT', value: '190', unit: 'ms' },
        { label: 'Mean Transmitral Gradient', value: '11', unit: 'mmHg' },
        { label: 'Heart Rate / Rhythm', value: '68 bpm / Sinus' },
        { label: 'Aetiology / Significant AR', value: 'Native rheumatic / Absent' },
      ],
      formulaUsed: 'MVA_PHT (cm²) = 220 / PHT (ms)',
      calculationSteps: [
        'Verify PHT assumptions: native rheumatic MS, HR 68 bpm, no significant AR, no MAC, no prosthesis',
        'MVA = 220 / 190 ms = 1.16 cm² (≤1.5 cm² = clinically significant/severe rheumatic MS)',
      ],
      calculatedReferenceResult: {
        metricLabel: 'MVA (PHT)',
        value: 1.16,
        unit: 'cm²',
        precision: 2,
        formatted: '1.16 cm²',
      },
      inputsForVerification: {
        phtMs: 190,
        meanTransmitralGradientMmHg: 11,
        heartRateBpm: 68,
        aetiology: 'native_rheumatic',
        significantArPresent: false,
      },
      unitsVerified: true,
      assumptionsAndLimitations: [
        'Invalid in significant AR, degenerative MAC, prosthetic mitral valves, tachycardia, or immediately post-PBMC.',
      ],
      calculatorDomainLink: 'mitral-stenosis',
    },
  }),

  // 10. PISA & EROA (Specialist, correctIndex: 4)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_048',
    learnerSafeCode: 'ECHO-Q-048',
    echoDomain: 'constructed_haemodynamic_calculation',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Primary Mitral Regurgitation PISA Flow Rate, EROA and Velocity Unit Conversion',
    draftCompletenessStatus: 'complete_draft',
    category: 'Valvular heart disease',
    subcategory: 'PISA and EROA quantification',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    patientDemographics: '61-year-old male',
    medicalHistory: 'Posterior mitral leaflet prolapse (P2 scallop) with holosystolic central-to-anteriorly directed MR.',
    clinicalExamination: 'BP 124/74 mmHg, HR 70 bpm, pansystolic apical murmur radiating to axilla.',
    investigations: [
      { parameter: 'PISA Radius (r)', siValue: '1.0 cm (10 mm)' },
      { parameter: 'Aliasing Velocity (Va, baseline shifted)', siValue: '40 cm/s' },
      { parameter: 'Peak MR CW Velocity (Vmax)', siValue: '5.0 m/s (500 cm/s)' },
      { parameter: 'MR CW VTI', siValue: '140 cm' },
    ],
    clinicalVignette:
      'A 61-year-old man with P2 mitral leaflet prolapse and holosystolic primary mitral regurgitation undergoes quantitative Doppler echocardiography. With the colour baseline shifted toward the jet direction to an aliasing velocity (Va) of 40 cm/s, the hemispheric PISA radius (r) is 1.0 cm. Continuous-wave Doppler records a peak MR velocity (Vmax) of 5.0 m/s and MR VTI of 140 cm. What are his PISA flow rate, EROA, and PISA regurgitant volume?',
    options: [
      'Flow rate 125.7 mL/s, EROA 0.25 cm², RVol 35.2 mL — moderate primary MR',
      'Flow rate 251.3 mL/s, EROA 50.3 cm², RVol 70.4 mL — severe primary MR (unit mismatch in Vmax)',
      'Flow rate 502.7 mL/s, EROA 1.01 cm², RVol 140.7 mL — severe primary MR (sphere area 4πr² used)',
      'Flow rate 251.3 mL/s, EROA 0.35 cm², RVol 49.0 mL — moderate primary MR',
      'Flow rate 251.3 mL/s, EROA 0.50 cm², RVol 70.4 mL — severe primary MR (EROA ≥0.40 cm², RVol ≥60 mL)',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: 125.7 mL/s uses πr²Va instead of hemispheric surface area 2πr²Va, halving flow rate and EROA.',
      'Incorrect: 50.3 cm² divides cm³/s by Vmax in m/s (5.0) without converting Vmax to cm/s (500 cm/s) — a 100-fold unit error!',
      'Incorrect: 502.7 mL/s uses full-sphere surface area (4πr²) instead of hemisphere surface area (2πr²).',
      'Incorrect: 251.3 / 500 = 0.503 cm², not 0.35 cm².',
      'Correct: PISA Flow Rate = 2 × π × (1.0)² × 40 = 251.3 mL/s; convert Vmax 5.0 m/s = 500 cm/s; EROA = 251.3 / 500 = 0.50 cm² (≥0.40 cm² severe primary MR); RVol = 0.5027 × 140 = 70.4 mL (≥60 mL severe primary MR).',
    ],
    correctAnswerExplanation:
      'The hemispheric proximal isovelocity surface area is 2πr² = 2 × π × (1.0 cm)² = 6.283 cm². Multiplying by aliasing velocity Va (40 cm/s) yields peak regurgitant flow rate = 251.3 mL/s. Converting peak MR velocity strictly into matching units (5.0 m/s = 500 cm/s) gives EROA = 251.3 / 500 = 0.50 cm². Multiplying EROA by MR VTI (140 cm) yields RVol = 70.4 mL. Both EROA ≥0.40 cm² and RVol ≥60 mL meet ASE 2017 and ESC/EACTS 2025 quantitative criteria for severe primary MR.',
    pathophysiology:
      'Blood accelerating radially toward a circular regurgitant orifice forms concentric hemispheric shells of equal velocity; by conservation of mass, flow across the aliasing hemisphere equals flow through the effective regurgitant orifice.',
    diagnosticReasoningPathway:
      'Step 1: Flow = 2π × (1.0)² × 40 = 251.3 mL/s. Step 2: Convert Vmax 5.0 m/s → 500 cm/s. Step 3: EROA = 251.3 / 500 = 0.50 cm². Step 4: RVol = 0.5027 × 140 = 70.4 mL → severe primary MR.',
    clinicalManagementImplications:
      'Severe primary MR (EROA ≥0.40 cm², RVol ≥60 mL) prompts assessment of symptoms, LVEF (≤60%), LVESD (≥40 mm), AF, and SPAP (>50 mmHg) to determine surgical mitral valve repair timing.',
    examinationPearl:
      'Never mix m/s and cm/s in PISA: always convert r to cm, Va to cm/s, and Vmax to cm/s (multiply m/s by 100) before computing EROA.',
    commonExaminationTrap:
      'Using πr² instead of 2πr², forgetting to convert Vmax from m/s to cm/s, or applying single-frame peak PISA to non-holosystolic late-systolic MVP (which overestimates RVol).',
    guidelineComparisonNotes:
      'ASE 2017 Native Valvular Regurgitation, 2025 ESC/EACTS VHD, and 2020 ACC/AHA VHD all define severe primary MR by EROA ≥0.40 cm², RVol ≥60 mL, and RF ≥50%.',
    limitationsOfSingleViewOrData:
      'Hemispheric 2D PISA is distorted by eccentric/wall-impinging jets, multiple jets, non-holosystolic regurgitation, and crescentic/elliptical orifices (typical in secondary MR and TR).',
    guidelineIds: ['ase-2017-native-regurgitation', 'esc-eacts-2025-vhd', 'acc-aha-2020-vhd'],
    calculationSpec: {
      engineId: 'pisa_eroa',
      scenarioDataPanel: [
        { label: 'PISA Radius (r)', value: '1.0', unit: 'cm' },
        { label: 'Aliasing Velocity (Va)', value: '40', unit: 'cm/s' },
        { label: 'Peak MR CW Velocity (Vmax)', value: '5.0', unit: 'm/s (500 cm/s)' },
        { label: 'MR CW VTI', value: '140', unit: 'cm' },
        { label: 'Mechanism / Timing', value: 'Primary MR (holosystolic)' },
      ],
      formulaUsed: 'Flow = 2π·r²·Va;  EROA = Flow / Vmax (cm/s);  RVol = EROA × VTI',
      calculationSteps: [
        'PISA Flow Rate = 2 × π × (1.0 cm)² × 40 cm/s = 251.3 mL/s',
        'Convert Vmax: 5.0 m/s = 500 cm/s',
        'EROA = 251.3 / 500 = 0.50 cm² (≥0.40 cm² severe primary MR)',
        'RVol = 0.5027 × 140 cm = 70.4 mL (≥60 mL severe primary MR)',
      ],
      calculatedReferenceResult: {
        metricLabel: 'EROA',
        value: 0.5027,
        unit: 'cm²',
        precision: 2,
        formatted: '0.50 cm²',
        secondaryMetricLabel: 'PISA Flow Rate',
        secondaryValue: 251.33,
        secondaryUnit: 'mL/s',
        secondaryFormatted: '251.3 mL/s',
      },
      inputsForVerification: {
        lesion: 'primary_mr',
        pisaRadiusCm: 1.0,
        pisaRadiusUnit: 'cm',
        aliasingVelocityCmS: 40,
        aliasingVelocityUnit: 'cm/s',
        peakRegurgVelocityMs: 5.0,
        regurgVtiCm: 140,
      },
      unitsVerified: true,
      assumptionsAndLimitations: [
        'Assumes circular planar orifice and holosystolic flow; verify against volumetric SV and pulmonary vein systolic flow reversal.',
      ],
      calculatorDomainLink: 'valvular-regurgitation',
    },
  }),

  // 11. Regurgitant volume & fraction (Specialist, correctIndex: 0)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_049',
    learnerSafeCode: 'ECHO-Q-049',
    echoDomain: 'constructed_haemodynamic_calculation',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Volumetric Regurgitant Volume and Regurgitant Fraction in Chronic Aortic Regurgitation',
    draftCompletenessStatus: 'complete_draft',
    category: 'Valvular heart disease',
    subcategory: 'Volumetric regurgitant volume and fraction',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 110,
    patientDemographics: '55-year-old male',
    medicalHistory: 'Bicuspid aortic valve with eccentric aortic regurgitation where 2D PISA is unreliable.',
    clinicalExamination: 'BP 148/56 mmHg (wide pulse pressure), early diastolic decrescendo murmur.',
    investigations: [
      { parameter: 'Total LV Stroke Volume (Biplane Simpson)', siValue: '130 mL' },
      { parameter: 'Forward Systemic Stroke Volume (Mitral inflow / RVOT)', siValue: '60 mL' },
      { parameter: 'Descending Aorta PW Doppler', siValue: 'Holodiastolic flow reversal' },
    ],
    clinicalVignette:
      'A 55-year-old man with a bicuspid aortic valve has an eccentric aortic regurgitation jet precluding reliable hemispheric PISA. Calibrated volumetric echocardiography (without concomitant mitral regurgitation) measures a total LV stroke volume of 130 mL and a forward systemic stroke volume of 60 mL. What are his volumetric regurgitant volume (RVol) and regurgitant fraction (RF), and how is AR severity graded?',
    options: [
      'RVol 70.0 mL, RF 53.8% — severe aortic regurgitation (RVol ≥60 mL, RF ≥50%)',
      'RVol 70.0 mL, RF 46.2% — moderate-to-severe aortic regurgitation (RF <50%)',
      'RVol 70.0 mL, RF 116.7% — impossible calculation indicating measurement error',
      'RVol 60.0 mL, RF 46.2% — moderate aortic regurgitation',
      'RVol 50.0 mL, RF 38.5% — moderate aortic regurgitation',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: RVol = Total SV − Forward SV = 130 − 60 = 70.0 mL (≥60 mL); RF = (70 / 130) × 100 = 53.8% (≥50%), concordant with wide pulse pressure and holodiastolic descending aortic flow reversal → severe AR.',
      'Incorrect: 46.2% divides Forward SV by Total SV (60 / 130), representing the forward fraction rather than the regurgitant fraction.',
      'Incorrect: 116.7% divides RVol by Forward SV (70 / 60 × 100) instead of Total SV (130 mL) — the denominator for RF is always total LV stroke volume.',
      'Incorrect: 60 mL is the forward stroke volume, not the regurgitant volume.',
      'Incorrect: 130 − 60 = 70 mL, not 50 mL.',
    ],
    correctAnswerExplanation:
      'In isolated aortic regurgitation (with no significant mitral regurgitation), Total LV Stroke Volume (130 mL) equals Forward Systemic SV (60 mL) plus Aortic Regurgitant Volume. Therefore RVol = 130 − 60 = 70.0 mL (severe AR ≥60 mL), and Regurgitant Fraction = (RVol / Total SV) × 100 = (70 / 130) × 100 = 53.8% (severe AR ≥50%). Together with wide pulse pressure and holodiastolic descending aortic flow reversal, this confirms severe AR.',
    pathophysiology:
      'In chronic severe AR, combined LV volume and pressure overload drives eccentric hypertrophy and massive total stroke volume to sustain adequate forward cardiac output despite >50% diastolic regurgitant backflow.',
    diagnosticReasoningPathway:
      'Step 1: RVol = Total SV − Forward SV = 130 − 60 = 70 mL. Step 2: RF = (70 / 130) × 100 = 53.8%. Step 3: Compare against ASE 2017 / ESC severe AR thresholds (RVol ≥60 mL, RF ≥50%).',
    clinicalManagementImplications:
      'Severe chronic AR warrants evaluation for symptoms, LVEF (≤50% ESC / ≤55% ACC/AHA), LVESD (>50 mm or >25 mm/m²), and ascending aortic root diameter (bicuspid aortopathy) for timely surgical intervention; cardiac MRI phase-contrast flow is the gold-standard arbiter if echo remains uncertain.',
    examinationPearl:
      'The denominator of Regurgitant Fraction is ALWAYS Total Stroke Volume (never Forward Stroke Volume), so RF can never validly exceed 100%.',
    commonExaminationTrap:
      'Dividing RVol by Forward SV (70 / 60 = 116.7%) or reporting Forward Fraction (60 / 130 = 46.2%) as RF.',
    guidelineComparisonNotes:
      'ASE 2017 Native Regurgitation and 2025 ESC/EACTS VHD align on severe AR volumetric thresholds: RVol ≥60 mL, RF ≥50%, and EROA ≥0.30 cm² (lower EROA cutoff than MR).',
    limitationsOfSingleViewOrData:
      'Volumetric subtraction compounds errors from two independent stroke volume methods and is invalid if concomitant moderate/severe MR is present (when CMR phase-contrast imaging is preferred).',
    guidelineIds: ['ase-2017-native-regurgitation', 'esc-eacts-2025-vhd', 'acc-aha-2020-vhd'],
    calculationSpec: {
      engineId: 'regurg_vol_fraction',
      scenarioDataPanel: [
        { label: 'Total LV Stroke Volume', value: '130', unit: 'mL' },
        { label: 'Forward Systemic Stroke Volume', value: '60', unit: 'mL' },
        { label: 'Lesion', value: 'Native Aortic Regurgitation (isolated)' },
        { label: 'Descending Aorta Doppler', value: 'Holodiastolic flow reversal' },
      ],
      formulaUsed: 'RVol = Total SV − Forward SV;  RF (%) = (RVol / Total SV) × 100',
      calculationSteps: [
        'Regurgitant Volume (RVol) = 130 mL − 60 mL = 70.0 mL (≥60 mL severe AR)',
        'Regurgitant Fraction (RF) = (70.0 / 130.0) × 100 = 53.8% (≥50% severe AR)',
      ],
      calculatedReferenceResult: {
        metricLabel: 'Regurgitant Fraction',
        value: 53.85,
        unit: '%',
        precision: 1,
        formatted: '53.8%',
        secondaryMetricLabel: 'Regurgitant Volume',
        secondaryValue: 70.0,
        secondaryUnit: 'mL',
        secondaryFormatted: '70.0 mL',
      },
      inputsForVerification: {
        lesion: 'aortic_regurgitation',
        totalStrokeVolumeMl: 130,
        forwardStrokeVolumeMl: 60,
      },
      unitsVerified: true,
      assumptionsAndLimitations: [
        'Valid only when no other significant valvular regurgitation or intracardiac shunt confounds the reference forward stroke volume site.',
      ],
      calculatorDomainLink: 'valvular-regurgitation',
    },
  }),

  // 12. RVSP & pulmonary pressure estimation (Advanced, correctIndex: 1)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_050',
    learnerSafeCode: 'ECHO-Q-050',
    echoDomain: 'constructed_haemodynamic_calculation',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'RVSP / PASP Estimation via Simplified Bernoulli Equation, IVC-Based RAP and PH Probability',
    draftCompletenessStatus: 'complete_draft',
    category: 'Pulmonary hypertension',
    subcategory: 'RVSP, PASP and IVC-based RAP estimation',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '60-year-old female',
    medicalHistory: 'Chronic thromboembolic disease after prior unprovoked pulmonary embolism; persistent exertional dyspnoea.',
    clinicalExamination: 'BP 120/76 mmHg, HR 78 bpm, SpO2 94% on room air, elevated JVP.',
    investigations: [
      { parameter: 'TR Peak CW Velocity (complete envelope)', siValue: '3.6 m/s' },
      { parameter: 'IVC Diameter (subcostal)', siValue: '24 mm' },
      { parameter: 'IVC Inspiratory Collapse', siValue: '<50% (non-collapsing)' },
      { parameter: 'Pulmonary Valve / RVOT Obstruction', siValue: 'Absent' },
    ],
    clinicalVignette:
      'A 60-year-old woman with prior pulmonary embolism undergoes TTE for persistent dyspnoea. Spontaneously breathing subcostal imaging shows a dilated IVC of 24 mm with <50% inspiratory sniff collapse. Apical/RV-inflow CW Doppler captures a complete tricuspid regurgitation envelope with peak velocity 3.6 m/s, and there is no RVOT or pulmonary valve stenosis. What are her estimated RAP, RVSP/PASP, and echocardiographic PH probability?',
    options: [
      'RAP 8 mmHg, RVSP 59.8 mmHg — intermediate echocardiographic probability of PH',
      'RAP 15 mmHg, RVSP/PASP 66.8 mmHg — high echocardiographic probability of PH (TRV >3.4 m/s)',
      'RAP 15 mmHg, RVSP/PASP 29.4 mmHg — low echocardiographic probability of PH',
      'RAP 3 mmHg, RVSP/PASP 54.8 mmHg — high echocardiographic probability of PH',
      'RAP 15 mmHg, RVSP/PASP 66.8 mmHg — definitive diagnosis of pulmonary hypertension without need for right heart catheterisation',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: IVC >21 mm WITH <50% inspiratory collapse maps to RAP 15 mmHg (8 mmHg applies when only one criterion is abnormal).',
      'Correct: TR gradient = 4 × (3.6)² = 4 × 12.96 = 51.84 mmHg; IVC 24 mm (>21 mm) with <50% collapse → estimated RAP = 15 mmHg; RVSP = PASP (no PV/RVOT obstruction) = 51.84 + 15 = 66.8 mmHg. TRV >3.4 m/s confers High echocardiographic probability of PH.',
      'Incorrect: 29.4 mmHg forgets to square TR velocity (4 × 3.6 + 15 = 29.4), a classic Bernoulli error.',
      'Incorrect: RAP 3 mmHg applies to IVC ≤21 mm with >50% collapse, not a plethoric 24 mm IVC.',
      'Incorrect: Echocardiography assigns PH *probability* (Low/Intermediate/High) and estimates PASP; definitive PH diagnosis (mPAP >20 mmHg) and haemodynamic phenotyping still require right heart catheterisation.',
    ],
    correctAnswerExplanation:
      'By the simplified Bernoulli equation, the peak RV-to-RA systolic pressure gradient = 4 × V_TR² = 4 × (3.6)² = 51.84 mmHg. In a spontaneously breathing patient, an IVC >21 mm (24 mm) with <50% inspiratory collapse corresponds to an estimated RAP of 15 mmHg. Therefore RVSP = 51.84 + 15 = 66.8 mmHg, which equals PASP because RVOT/pulmonary valve obstruction is excluded. Under both 2022 ESC/ERS PH and ASE 2025 Right Heart guidelines, TRV >3.4 m/s assigns High echocardiographic probability of PH.',
    pathophysiology:
      'Elevated pulmonary vascular resistance increases RV systolic pressure, driving a high-velocity regurgitant jet across the tricuspid valve and elevating right atrial filling pressure (manifesting as IVC plethora).',
    diagnosticReasoningPathway:
      'Step 1: ΔP_TR = 4 × 3.6² = 51.84 mmHg. Step 2: IVC 24 mm (>21) & collapse <50% → RAP 15 mmHg. Step 3: RVSP = PASP = 51.84 + 15 = 66.8 mmHg. Step 4: TRV >3.4 m/s → High PH probability (recommend V/Q scan & RHC).',
    clinicalManagementImplications:
      'High PH probability after prior PE mandates ventilation-perfusion (V/Q) scintigraphy to screen for CTEPH and referral to a PH centre for right heart catheterisation.',
    examinationPearl:
      '2022 ESC/ERS PH probability is anchored primarily on peak TR velocity (≤2.8, 2.9–3.4, >3.4 m/s) plus additional echo signs rather than estimated PASP alone, because IVC-based RAP estimation carries substantial scatter.',
    commonExaminationTrap:
      'Forgetting to square TRV (4 × V instead of 4 × V²), equating RVSP with PASP when pulmonary stenosis is present, or diagnosing PH definitively without RHC.',
    guidelineComparisonNotes:
      'Both 2022 ESC/ERS PH and ASE 2025 Right Heart & PH guidelines align on TRV >3.4 m/s as high PH probability and haemodynamic PH definition mPAP >20 mmHg on RHC.',
    limitationsOfSingleViewOrData:
      'Positive-pressure mechanical ventilation invalidates standard spontaneous-respiration IVC collapsibility RAP thresholds, and severe/torrential TR with laminar flow underestimates PASP.',
    guidelineIds: ['ase-2025-right-heart-ph', 'esc-ers-2022-ph'],
    calculationSpec: {
      engineId: 'rvsp_pulmonary_pressure',
      scenarioDataPanel: [
        { label: 'TR Peak CW Velocity', value: '3.6', unit: 'm/s' },
        { label: 'IVC Diameter (subcostal)', value: '24', unit: 'mm' },
        { label: 'IVC Inspiratory Collapse', value: '<50%', notes: 'Spontaneously breathing' },
        { label: 'RVOT / PV Obstruction', value: 'Absent' },
      ],
      formulaUsed: 'RVSP = 4·(V_TR)² + RAP;  PASP = RVSP (when RVOT/PV obstruction absent)',
      calculationSteps: [
        'TR Peak Gradient = 4 × (3.6)² = 51.84 mmHg',
        'IVC 24 mm (>21 mm) with <50% collapse → Estimated RAP = 15 mmHg',
        'RVSP = PASP = 51.84 + 15 = 66.8 mmHg',
        'TRV >3.4 m/s → High Echocardiographic Probability of PH',
      ],
      calculatedReferenceResult: {
        metricLabel: 'RVSP / PASP',
        value: 66.84,
        unit: 'mmHg',
        precision: 1,
        formatted: '66.8 mmHg',
        secondaryMetricLabel: 'TR Peak Gradient',
        secondaryValue: 51.84,
        secondaryUnit: 'mmHg',
        secondaryFormatted: '51.8 mmHg',
      },
      inputsForVerification: {
        trPeakVelocityMs: 3.6,
        ivcDiameterMm: 24,
        ivcInspiratoryCollapseOver50: false,
        rvotOrPvObstructionPresent: false,
        additionalPhEchoSignCategoriesCount: 2,
      },
      unitsVerified: true,
      assumptionsAndLimitations: [
        'Valid for spontaneously breathing patients with complete coaxial TR CW envelope and no pulmonary stenosis.',
      ],
      calculatorDomainLink: 'pulmonary-pressure',
    },
  }),

  // 13. Diastolic function & filling pressure assessment (Specialist, correctIndex: 2)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_051',
    learnerSafeCode: 'ECHO-Q-051',
    echoDomain: 'constructed_haemodynamic_calculation',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Multiparametric E/e′ Ratio and ASE 2025 Diastolic Filling Pressure Grading',
    draftCompletenessStatus: 'complete_draft',
    category: 'Heart failure',
    subcategory: 'Diastolic function and LV filling pressures',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 115,
    patientDemographics: '71-year-old female',
    medicalHistory: 'Hypertension, type 2 diabetes, exertional dyspnoea, preserved LVEF 60%, sinus rhythm.',
    clinicalExamination: 'BP 138/80 mmHg, HR 72 bpm, mild bibasal crackles.',
    investigations: [
      { parameter: 'Mitral E / A velocity', siValue: '105 cm/s / 70 cm/s' },
      { parameter: 'Septal e′ / Lateral e′ (TDI)', siValue: '5.0 cm/s / 7.0 cm/s' },
      { parameter: 'LAVI', siValue: '42 mL/m²', referenceRange: '≤34 mL/m²' },
      { parameter: 'TR Peak Velocity', siValue: '3.1 m/s', referenceRange: '≤2.8 m/s' },
      { parameter: 'LA Reservoir Strain (LARS)', siValue: '16%', referenceRange: '>18%' },
    ],
    clinicalVignette:
      'A 71-year-old woman with preserved LVEF (60%) in sinus rhythm presents with exertional dyspnoea. Doppler echocardiography shows mitral E 105 cm/s, A 70 cm/s, septal e′ 5.0 cm/s, lateral e′ 7.0 cm/s, LAVI 42 mL/m², TR peak velocity 3.1 m/s, and LA reservoir strain (LARS) 16%. What are her E/A ratio and average E/e′ ratio, and how are her LV filling pressures classified under the 2025 ASE Diastolic Function Update?',
    options: [
      'E/A 1.50, average E/e′ 15.0 — normal diastolic function for age',
      'E/A 0.67, average E/e′ 17.5 — Grade I diastolic dysfunction with normal resting LAP',
      'E/A 1.50, average E/e′ 17.5 — Grade II diastolic dysfunction (pseudonormal) with elevated LV filling pressures (LAP)',
      'E/A 1.50, average E/e′ 21.0 — Grade III restrictive filling pattern (E/A ≥2.0)',
      'E/A 1.50, average E/e′ 17.5 — indeterminate diastolic function requiring immediate right heart catheterisation',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Average e′ is (5.0 + 7.0)/2 = 6.0 cm/s, so average E/e′ = 105 / 6.0 = 17.5 (not 15.0, which uses lateral e′ 7.0 alone), and all indices are clearly abnormal.',
      'Incorrect: E/A = 105 / 70 = 1.50 (not 0.67 = A/E), and elevated E/e′, LAVI, TRV, and LARS ≤18% indicate elevated filling pressures (Grade II, not Grade I).',
      'Correct: E/A = 105 / 70 = 1.50 (0.8 < E/A < 2.0); average e′ = (5.0 + 7.0)/2 = 6.0 cm/s; average E/e′ = 105 / 6.0 = 17.5 (>14 abnormal). Alongside impaired relaxation (septal e′ <7, lateral e′ <10), elevated LAVI (>34 mL/m²), elevated TRV (>2.8 m/s), and reduced LARS (16% ≤18%), this establishes Grade II diastolic dysfunction with elevated resting LV filling pressures (HFpEF).',
      'Incorrect: 21.0 is septal E/e′ alone (105 / 5.0), and E/A 1.50 is below the Grade III restrictive threshold (E/A ≥2.0).',
      'Incorrect: Every primary and supplementary ASE 2025 marker is concordantly abnormal — filling pressure status is clearly elevated, not indeterminate.',
    ],
    correctAnswerExplanation:
      'Mitral E/A = 105 / 70 = 1.50 (falling in the intermediate 0.8–2.0 zone). Mean annular e′ = (5.0 + 7.0) / 2 = 6.0 cm/s, so average E/e′ = 105 / 6.0 = 17.5 (>14). Under the 2025 ASE Diastolic Function & HFpEF Update (superseding 2016 ASE/EACVI), impaired e′ (septal <7, lateral <10), elevated average E/e′ (>14), elevated TRV (>2.8 m/s), enlarged LAVI (>34 mL/m²), and reduced LA reservoir strain (LARS 16% ≤18%) concordantly establish Grade II diastolic dysfunction with elevated LV filling pressures.',
    pathophysiology:
      'As impaired LV relaxation progresses and LA pressure rises to maintain diastolic filling, the transmitral E/A ratio "pseudonormalises" (0.8–2.0), while tissue Doppler e′ remains depressed—causing E/e′ to climb above 14 and LA reservoir strain to fall.',
    diagnosticReasoningPathway:
      'Step 1: E/A = 105 / 70 = 1.50. Step 2: Average e′ = (5 + 7) / 2 = 6.0 cm/s; Average E/e′ = 105 / 6.0 = 17.5 (>14). Step 3: Verify concordant LAVI >34, TRV >2.8, LARS ≤18% → Grade II with elevated LAP.',
    clinicalManagementImplications:
      'Confirmed resting HFpEF with elevated filling pressures supports SGLT2 inhibitor therapy (Class I), targeted diuretic decongestion, and rigorous cardiometabolic/BP optimisation.',
    examinationPearl:
      'In the 2025 ASE Diastolic Function Update, LA reservoir strain (LARS ≤18%) serves as a key tie-breaker when standard parameters are missing or discordant, and average E/e′ >14 remains a cornerstone filling-pressure marker.',
    commonExaminationTrap:
      'Computing average E/e′ by averaging septal E/e′ (21.0) and lateral E/e′ (15.0) [= 18.0] instead of E / average e′ [= 17.5], or misinterpreting E/A 1.50 as normal without checking TDI e′.',
    guidelineComparisonNotes:
      'ASE 2025 Diastolic Function & HFpEF Update (Nagueh et al., JASE 2025) supersedes the 2016 ASE/EACVI recommendations by integrating LA reservoir strain (≤18%) and refined age-aware / HFpEF algorithms.',
    limitationsOfSingleViewOrData:
      'E/e′ is unreliable in mitral annular calcification (MAC), mitral stenosis, prosthetic mitral valves, LBBB/RV pacing, and constrictive pericarditis (annulus reversus).',
    guidelineIds: ['ase-2025-diastolic-function', 'esc-2023-hf-update', 'aha-acc-hfsa-2022-hf'],
    calculationSpec: {
      engineId: 'diastolic_filling_pressure',
      scenarioDataPanel: [
        { label: 'Mitral E / A Velocity', value: '105 / 70', unit: 'cm/s' },
        { label: 'Septal e′ / Lateral e′', value: '5.0 / 7.0', unit: 'cm/s' },
        { label: 'LAVI / TR Peak Velocity', value: '42 mL/m² / 3.1 m/s' },
        { label: 'LA Reservoir Strain (LARS)', value: '16', unit: '%' },
      ],
      formulaUsed: 'E/A = E / A;  Average e′ = (e′_sept + e′_lat)/2;  Average E/e′ = E / Average e′',
      calculationSteps: [
        'E/A ratio = 105 / 70 = 1.50 (intermediate zone 0.8–2.0)',
        'Average e′ = (5.0 + 7.0) / 2 = 6.0 cm/s (impaired relaxation)',
        'Average E/e′ = 105 / 6.0 = 17.5 (>14 abnormal)',
        'Concordant abnormal LAVI (42 >34), TRV (3.1 >2.8), LARS (16% ≤18%) → Grade II elevated LAP',
      ],
      calculatedReferenceResult: {
        metricLabel: 'Average E/e′',
        value: 17.5,
        unit: 'ratio',
        precision: 1,
        formatted: '17.5',
        secondaryMetricLabel: 'E/A Ratio',
        secondaryValue: 1.5,
        secondaryUnit: 'ratio',
        secondaryFormatted: '1.50',
      },
      inputsForVerification: {
        eVelocityCmS: 105,
        aVelocityCmS: 70,
        septalEPrimeCmS: 5.0,
        lateralEPrimeCmS: 7.0,
        trVelocityMs: 3.1,
        laviMlM2: 42,
        laReservoirStrainPercent: 16,
        rhythm: 'sinus',
        reducedLvefOrKnownMyocardialDisease: false,
      },
      unitsVerified: true,
      assumptionsAndLimitations: [
        'Applies in sinus rhythm without MAC, MS, mitral prosthesis, LBBB, or constrictive pericarditis.',
      ],
      calculatorDomainLink: 'diastolic-function',
    },
  }),

  // 14. GLS & relative strain change (Specialist, correctIndex: 3)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_052',
    learnerSafeCode: 'ECHO-Q-052',
    echoDomain: 'constructed_haemodynamic_calculation',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'Global Longitudinal Strain (GLS) Relative Reduction in Cardio-Oncology CTRCD Surveillance',
    draftCompletenessStatus: 'complete_draft',
    category: 'Cardio-oncology',
    subcategory: 'GLS relative drop and mild asymptomatic CTRCD',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '52-year-old female',
    medicalHistory: 'HER2-positive breast cancer receiving anthracycline followed by trastuzumab; asymptomatic.',
    clinicalExamination: 'BP 122/74 mmHg (unchanged from baseline), HR 72 bpm, normal cardiovascular exam.',
    investigations: [
      { parameter: 'Baseline GLS (same vendor)', siValue: '−21.0%' },
      { parameter: 'Current 6-month GLS (same vendor)', siValue: '−17.0%' },
      { parameter: 'Current 3D/Biplane LVEF', siValue: '58% (baseline 62%)' },
      { parameter: 'hs-cTnI / NT-proBNP', siValue: 'Normal' },
    ],
    clinicalVignette:
      'A 52-year-old asymptomatic woman undergoing anthracycline and trastuzumab therapy for HER2-positive breast cancer has serial echocardiography on the same vendor workstation at matched blood pressure. Her baseline GLS was −21.0% (LVEF 62%) and her current GLS is −17.0% (LVEF 58%, normal biomarkers). What is the relative percentage reduction in GLS from baseline, and how is this classified under the 2022 ESC Cardio-Oncology Guidelines?',
    options: [
      '4.0% relative reduction — below the 15% threshold; no CTRCD',
      '23.5% relative reduction — moderate asymptomatic CTRCD requiring immediate permanent trastuzumab discontinuation',
      '19.0% relative improvement — hyperdynamic compensation with normal LVEF',
      '19.0% relative reduction (>15%) — meets criteria for mild asymptomatic CTRCD (preserved LVEF ≥50% with >15% relative GLS drop)',
      '15.0% exact relative reduction — borderline normal; repeat imaging only at completion of chemotherapy',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: 4.0 percentage points is the *absolute* difference (21.0 − 17.0), NOT the relative percentage reduction (4.0 / 21.0 × 100 = 19.0%).',
      'Incorrect: 23.5% divides the 4.0% change by current GLS (17.0%) instead of baseline GLS (21.0%), and mild asymptomatic CTRCD does NOT mandate permanent cessation of curative HER2 therapy.',
      'Incorrect: Moving from −21.0% to −17.0% represents *less* longitudinal shortening (worsening deformation), not improvement.',
      'Correct: Relative GLS reduction = [(|−21.0| − |−17.0|) / |−21.0|] × 100 = (4.0 / 21.0) × 100 = 19.0% (>15% cutoff). With LVEF remaining ≥50% (58%), 2022 ESC Cardio-Oncology classifies this as mild asymptomatic CTRCD.',
      'Incorrect: True relative drop is 19.0%, clearly exceeding the >15% threshold and prompting cardioprotection evaluation and closer surveillance.',
    ],
    correctAnswerExplanation:
      'Longitudinal shortening is conventionally expressed as a negative percentage; moving from −21.0% to −17.0% is an absolute drop of 4.0 percentage points. The relative percentage reduction from baseline is [(21.0 − 17.0) / 21.0] × 100 = 19.0%. Under the 2022 ESC Cardio-Oncology Guidelines, a >15% relative reduction in GLS from baseline with preserved LVEF (≥50%) defines mild asymptomatic cancer therapy-related cardiac dysfunction (CTRCD), warranting consideration of cardioprotective therapy (ACEi/ARB and/or beta-blocker) and closer monitoring while continuing life-saving HER2-targeted cancer therapy.',
    pathophysiology:
      'Subendocardial longitudinal myocardial fibres are exquisitely vulnerable to anthracycline oxidative stress and HER2 signalling blockade, causing detectable GLS impairment before global radial/circumferential compensation fails and LVEF drops.',
    diagnosticReasoningPathway:
      'Step 1: Identify signed GLS baseline (−21.0%) and current (−17.0%). Step 2: Confirm worsening (less negative). Step 3: Relative drop = (21 − 17) / 21 × 100 = 19.0% (>15%). Step 4: LVEF ≥50% → mild asymptomatic CTRCD.',
    clinicalManagementImplications:
      'In mild asymptomatic CTRCD during trastuzumab therapy, continue cancer treatment without unnecessary interruption, consider starting ACEi/ARB and/or beta-blocker (Class IIa), and increase echocardiographic surveillance frequency.',
    examinationPearl:
      'Always distinguish *absolute* GLS drop (4 percentage points) from *relative* GLS drop [(Baseline − Current) / Baseline × 100 = 19.0%], and always use the same vendor software across serial studies.',
    commonExaminationTrap:
      'Confusing absolute percentage-point change (4%) with relative percentage change (19%), or dividing by current GLS (4/17 = 23.5%) instead of baseline GLS (4/21 = 19.0%).',
    guidelineComparisonNotes:
      '2022 ESC Cardio-Oncology Guidelines define mild asymptomatic CTRCD as LVEF ≥50% AND new relative GLS decline >15% from baseline and/or new rise in cardiac biomarkers.',
    limitationsOfSingleViewOrData:
      'GLS is load-dependent (acute hypertension reduces |GLS|), vendor-dependent, and requires adequate frame rate and endocardial tracking across all three apical views.',
    guidelineIds: ['esc-2022-cardio-oncology', 'eacvi-ase-2015-strain-standardization'],
    calculationSpec: {
      engineId: 'gls_relative_change',
      scenarioDataPanel: [
        { label: 'Baseline GLS (same vendor)', value: '−21.0', unit: '%' },
        { label: 'Current GLS (same vendor)', value: '−17.0', unit: '%' },
        { label: 'Current / Baseline LVEF', value: '58% / 62%' },
        { label: 'Blood Pressure', value: '122/74 mmHg (matched)' },
      ],
      formulaUsed: 'Relative GLS Reduction (%) = [(|GLS_baseline| − |GLS_current|) / |GLS_baseline|] × 100',
      calculationSteps: [
        'Absolute magnitude change: |−21.0%| − |−17.0%| = 4.0 percentage points (worsening shortening)',
        'Relative drop = (4.0 / 21.0) × 100 = 19.0% (>15% ESC Cardio-Oncology CTRCD threshold)',
        'With LVEF 58% (≥50%) → Mild asymptomatic CTRCD',
      ],
      calculatedReferenceResult: {
        metricLabel: 'Relative GLS Reduction',
        value: 19.05,
        unit: '%',
        precision: 1,
        formatted: '19.0%',
        secondaryMetricLabel: 'Signed GLS',
        secondaryValue: -17.0,
        secondaryUnit: '%',
        secondaryFormatted: '−17.0%',
      },
      inputsForVerification: {
        manualGlsPercent: -17.0,
        baselineGlsPercent: -21.0,
      },
      unitsVerified: true,
      assumptionsAndLimitations: [
        'Requires consistent vendor software, matched afterload (BP), and adequate apical image quality.',
      ],
      calculatorDomainLink: 'advanced-strain',
    },
  }),
];
