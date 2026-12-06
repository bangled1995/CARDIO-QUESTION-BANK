import type { CardiologyEchoQuestionRecord } from '../../src/types/echoQuestions.ts';
import { buildEchoPilotQuestionRecord } from './echoPilotQuestionHelpers.ts';

/**
 * PHASE 4D — DOMAIN C: GUIDELINE-BASED CLINICAL REASONING QUESTIONS (8 ITEMS)
 * IDs: cardio_echo_q_053 .. cardio_echo_q_060
 *
 * Covers all 8 required Domain C clinical topics:
 * 1. Aortic stenosis intervention assessment (2025 ESC/EACTS vs 2020 ACC/AHA)
 * 2. Primary mitral regurgitation
 * 3. Secondary mitral regurgitation
 * 4. HFpEF & diastolic function (2025 ASE update)
 * 5. Pulmonary hypertension (2022 ESC/ERS + 2025 ASE)
 * 6. Cardiomyopathy assessment (2023 ESC + 2024 AHA/ACC HCM)
 * 7. Prosthetic valve dysfunction (2024 ASE)
 * 8. Selection of stress echocardiography or TOE (2020 ASE + ESC)
 *
 * Difficulty breakdown: 1 Foundation, 4 Advanced, 3 Specialist / Board Examination.
 * Correct index balance across 8 items: 0(1), 1(2), 2(2), 3(1), 4(2).
 */
export const ECHO_PILOT_DOMAIN_C_QUESTIONS: CardiologyEchoQuestionRecord[] = [
  // 1. Aortic stenosis intervention assessment (Advanced, correctIndex: 0)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_053',
    learnerSafeCode: 'ECHO-Q-053',
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Asymptomatic Severe Aortic Stenosis: Intervention Triggers and 2025 ESC/EACTS vs 2020 ACC/AHA Age Thresholds',
    draftCompletenessStatus: 'complete_draft',
    category: 'Valvular heart disease',
    subcategory: 'Aortic stenosis intervention criteria',
    difficulty: 'Advanced',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 110,
    patientDemographics: '73-year-old male',
    medicalHistory: 'Asymptomatic calcific tricuspid aortic stenosis; walks 3 miles daily without angina, dyspnoea, or syncope.',
    clinicalExamination: 'BP 128/76 mmHg, HR 66 bpm, loud late-peaking ESM, soft A2.',
    investigations: [
      { parameter: 'AV Vmax / Mean Gradient', siValue: '4.6 m/s / 52 mmHg' },
      { parameter: 'Continuity AVA', siValue: '0.78 cm²' },
      { parameter: 'Biplane LVEF (repeat confirmed)', siValue: '48% (down from 60% 1 year ago)' },
      { parameter: 'Coronary CT / Aortic Anatomy', siValue: 'No obstructive CAD; suitable transfemoral TAVI anatomy' },
    ],
    clinicalVignette:
      'A 73-year-old physically active man with asymptomatic tricuspid severe aortic stenosis (Vmax 4.6 m/s, mean gradient 52 mmHg, AVA 0.78 cm²) has a confirmed decline in biplane LVEF from 60% to 48% without coronary disease. CT angiography confirms suitable transfemoral anatomy and low surgical risk. Applying the 2025 ESC/EACTS Valvular Heart Disease Guidelines, what is the most appropriate management recommendation?',
    options: [
      'Proceed with aortic valve intervention (Class I for LVEF <50%); under 2025 ESC/EACTS guidelines, transfemoral TAVI is recommended in suitable tricuspid anatomy at age ≥70 years',
      'Defer intervention and repeat echocardiography in 6 months because the patient remains completely asymptomatic',
      'Perform exercise stress testing first before considering intervention despite LVEF 48%',
      'Recommend surgical AVR exclusively because ESC/EACTS guidelines restrict TAVI to patients aged ≥80 years',
      'Initiate high-intensity statin therapy to regress calcific stenosis and avoid valve intervention',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: Confirmed LVEF <50% due to severe AS is a Class I indication for aortic valve intervention even in the absence of symptoms. Under the 2025 ESC/EACTS VHD Guidelines, the age threshold for transfemoral TAVI in low-risk suitable tricuspid anatomy was lowered to ≥70 years (SAVR preferred <70 years).',
      'Incorrect: Waiting until symptoms develop after LV systolic dysfunction (LVEF <50%) has already occurred increases irreversible myocardial fibrosis and mortality.',
      'Incorrect: Exercise stress testing is used in asymptomatic severe AS with *preserved* LVEF to unmask occult symptoms or BP drop, and is unnecessary when LVEF <50% already establishes a Class I trigger.',
      'Incorrect: The 2025 ESC/EACTS VHD Guidelines lowered the TAVI age threshold from ≥75 years (2021) to ≥70 years in suitable tricuspid anatomy (and 2020 ACC/AHA supports shared TAVI/SAVR decision-making from 65–80 years).',
      'Incorrect: Statins do not slow or reverse calcific aortic stenosis progression (SEAS, SALTIRE, ASTRONOMER).',
    ],
    correctAnswerExplanation:
      'In asymptomatic severe AS, confirmed LV systolic dysfunction (LVEF <50%) without another cause is a Class I indication for aortic valve intervention across both ESC/EACTS and ACC/AHA guidelines (and LVEF <55% is a Class IIa trigger in ESC). Under the updated 2025 ESC/EACTS VHD Guidelines (superseding 2021), Heart Team lifetime management favours transfemoral TAVI in patients aged ≥70 years with suitable tricuspid valve anatomy, whereas SAVR is generally favoured below 70 years if low surgical risk.',
    pathophysiology:
      'Persistent extreme afterload in severe AS transitions from adaptive concentric hypertrophy to myocyte apoptosis and replacement fibrosis, manifesting as declining LVEF even before overt symptoms arise.',
    diagnosticReasoningPathway:
      'Step 1: Confirm high-gradient severe AS (Vmax 4.6 m/s, ΔP 52 mmHg, AVA 0.78 cm²). Step 2: Identify Class I asymptomatic trigger (LVEF 48% <50%). Step 3: Apply 2025 ESC/EACTS Heart Team modality threshold (age 73 ≥70 years, suitable TF tricuspid anatomy → TAVI).',
    clinicalManagementImplications:
      'Early Heart Team intervention reverses afterload mismatch and prevents irreversible HFrEF; lifetime valve durability and future coronary access must be planned before deployment.',
    examinationPearl:
      '2025 ESC/EACTS VHD lowered the TAVI age threshold for suitable tricuspid anatomy from ≥75 years (2021) to ≥70 years; remember 2020 ACC/AHA uses <65 SAVR, 65–80 shared SAVR/TAVI, >80 TAVI.',
    commonExaminationTrap:
      'Citing the superseded 2021 ESC threshold (≥75 years) or delaying AVR in an asymptomatic patient whose LVEF has already fallen below 50%.',
    guidelineComparisonNotes:
      '2025 ESC/EACTS VHD: SAVR <70y vs TF-TAVI ≥70y in suitable tricuspid anatomy (Class I). 2020 ACC/AHA VHD: SAVR <65y, shared decision-making 65–80y, TAVI >80y; both give Class I for AVR when LVEF <50%.',
    limitationsOfSingleViewOrData:
      'Bicuspid aortic valve anatomy, heavy LVOT calcification, concomitant aortopathy, or complex multivessel CAD can shift Heart Team preference toward SAVR even above age 70.',
    guidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd'],
    guidelineComparisonId: 'cmp-as-intervention',
    trialReferenceIds: ['trial-partner-3', 'trial-early-tavr'],
  }),

  // 2. Primary mitral regurgitation (Advanced, correctIndex: 1)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_054',
    learnerSafeCode: 'ECHO-Q-054',
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Asymptomatic Severe Primary Mitral Regurgitation: Surgical Repair Triggers',
    draftCompletenessStatus: 'complete_draft',
    category: 'Valvular heart disease',
    subcategory: 'Primary mitral regurgitation intervention timing',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '59-year-old female',
    medicalHistory: 'Asymptomatic posterior P2 flail mitral leaflet with severe primary MR; sinus rhythm.',
    clinicalExamination: 'BP 118/70 mmHg, HR 68 bpm, grade 4/6 apical pansystolic murmur.',
    investigations: [
      { parameter: 'EROA / RVol', siValue: '0.52 cm² / 74 mL (Severe primary MR)' },
      { parameter: 'Biplane LVEF', siValue: '58%' },
      { parameter: 'LV End-Systolic Diameter (LVESD)', siValue: '42 mm' },
      { parameter: 'LAVI / Estimated SPAP', siValue: '54 mL/m² / 36 mmHg' },
    ],
    clinicalVignette:
      'A 59-year-old asymptomatic woman with severe primary mitral regurgitation due to isolated P2 flail leaflet has biplane LVEF 58%, LV end-systolic diameter (LVESD) 42 mm, LAVI 54 mL/m², and resting SPAP 36 mmHg in sinus rhythm. She has low surgical risk at an experienced valve centre with >95% durable repair probability. What is the most appropriate next management step?',
    options: [
      'Continue watchful waiting every 6 months because LVEF is >50% and the patient is asymptomatic',
      'Refer for surgical mitral valve repair (Class I indication triggered by LVEF ≤60% and LVESD ≥40 mm)',
      'Perform transcatheter edge-to-edge repair (TEER) as first-line therapy ahead of surgical repair',
      'Initiate vasodilator therapy (ACE inhibitor) to reduce regurgitant volume and delay surgery',
      'Schedule mechanical mitral valve replacement to eliminate any risk of recurrent MR',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: In severe primary MR, unloading into the low-pressure left atrium masks systolic impairment — LVEF ≤60% and/or LVESD ≥40 mm already represent incipient LV dysfunction and a Class I surgical trigger.',
      'Correct: Both LVEF ≤60% (58%) and LVESD ≥40 mm (42 mm) independently trigger a Class I indication for mitral valve surgery in asymptomatic severe primary MR, and surgical repair is strongly preferred over replacement when durable repair is feasible.',
      'Incorrect: TEER in primary MR is reserved for symptomatic patients at high/prohibitive surgical risk with suitable anatomy, NOT low-risk young/middle-aged surgical candidates.',
      'Incorrect: Vasodilators have no proven benefit to delay surgery in normotensive asymptomatic chronic primary MR.',
      'Incorrect: Durable mitral valve repair preserves subvalvular apparatus, avoids lifelong anticoagulation, and yields superior survival compared with replacement.',
    ],
    correctAnswerExplanation:
      'Because the left ventricle ejects partly into the low-impedance left atrium in severe primary MR, a "normal-appearing" LVEF of 58% already reflects impaired intrinsic myocardial contractility. Both 2025 ESC/EACTS and 2020 ACC/AHA VHD guidelines designate LVEF ≤60% and/or LVESD ≥40 mm in asymptomatic severe primary MR as Class I indications for surgery, with durable surgical mitral valve repair preferred over replacement at a Heart Valve Centre.',
    pathophysiology:
      'Chronic regurgitant volume overload causes eccentric LV remodelling; waiting until LVEF drops below 50% risks irreversible postoperative LV dysfunction once the low-impedance regurgitant pop-off valve is closed.',
    diagnosticReasoningPathway:
      'Step 1: Confirm severe primary MR (P2 flail, EROA 0.52 cm², RVol 74 mL). Step 2: Check Class I LV thresholds (LVEF ≤60% and LVESD ≥40 mm — both exceeded!). Step 3: Low surgical risk + isolated P2 flail → surgical repair.',
    clinicalManagementImplications:
      'Timely surgical repair restores normal life expectancy and avoids postoperative HFrEF and permanent atrial fibrillation.',
    examinationPearl:
      'In severe primary MR, the Class I surgical cutoff for LVEF is ≤60% (NOT ≤50%) and LVESD is ≥40 mm; even with LVEF >60% and LVESD <40 mm, new AF, SPAP >50 mmHg, or LA dilatation with high repair likelihood supports early surgical repair.',
    commonExaminationTrap:
      'Applying the aortic stenosis LVEF threshold (<50%) to primary mitral regurgitation instead of ≤60%.',
    guidelineComparisonNotes:
      'Both 2025 ESC/EACTS and 2020 ACC/AHA VHD guidelines use LVEF ≤60% and LVESD ≥40 mm as Class I surgical thresholds in asymptomatic severe primary MR.',
    limitationsOfSingleViewOrData:
      '3D TOE pre- or intra-operatively confirms scallop anatomy and excludes complex bileaflet calcification before repair.',
    guidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd', 'ase-2017-native-regurgitation'],
  }),

  // 3. Secondary mitral regurgitation (Specialist, correctIndex: 2)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_055',
    learnerSafeCode: 'ECHO-Q-055',
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Ventricular Secondary Mitral Regurgitation: GDMT Optimisation, CRT and TEER Selection',
    draftCompletenessStatus: 'complete_draft',
    category: 'Valvular heart disease',
    subcategory: 'Secondary mitral regurgitation and TEER criteria',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    patientDemographics: '66-year-old male',
    medicalHistory: 'Non-ischaemic DCM, NYHA III dyspnoea despite 6 months of maximally tolerated ARNI, beta-blocker, MRA, and SGLT2i; QRS 104 ms (narrow).',
    clinicalExamination: 'BP 108/68 mmHg, HR 66 bpm, apical holosystolic murmur, mild oedema.',
    investigations: [
      { parameter: 'Biplane LVEF / LVESD', siValue: '32% / 58 mm' },
      { parameter: 'Secondary MR (3D VC area / EROA)', siValue: 'EROA 0.42 cm², RVol 56 mL, RF 52%' },
      { parameter: 'Estimated SPAP / RV Function', siValue: '48 mmHg / TAPSE 18 mm (preserved)' },
      { parameter: 'Coronary Angiography', siValue: 'Unobstructed coronary arteries' },
    ],
    clinicalVignette:
      'A 66-year-old man with non-ischaemic dilated cardiomyopathy and narrow QRS (104 ms) remains in NYHA class III despite 6 months of maximally tolerated quadruple HFrEF GDMT. Echocardiography confirms severe ventricular secondary MR (EROA 0.42 cm², RVol 56 mL, RF 52%) with LVEF 32%, LVESD 58 mm, SPAP 48 mmHg, preserved RV function, no CAD, and favourable coaptation anatomy on TOE. What is the most appropriate next intervention?',
    options: [
      'Implant a CRT-D device first despite narrow QRS duration of 104 ms',
      'Perform isolated surgical mitral valve replacement as first-line intervention',
      'Heart Team referral for transcatheter edge-to-edge repair (M-TEER) meeting COAPT-like eligibility criteria',
      'Withhold mitral intervention because EROA is less than 0.60 cm²',
      'Refer immediately for durable LVAD implantation without evaluating M-TEER',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: CRT is contraindicated in narrow QRS (<130 ms) per EchoCRT and ESC/AHA HF guidelines.',
      'Incorrect: Isolated surgical mitral valve intervention in ventricular secondary MR without CABG carries high operative risk and lacks proven survival benefit over M-TEER.',
      'Correct: After verifying maximally tolerated GDMT (and confirming CRT/revascularisation are not indicated), persistent symptomatic severe ventricular secondary MR with LVEF 20–50%, LVESD ≤70 mm, SPAP ≤70 mmHg, preserved RV function, and suitable TOE leaflet anatomy qualifies for M-TEER (COAPT / RESHAPE-HF2-aligned Heart Team criteria).',
      'Incorrect: Severe secondary MR thresholds are EROA ≥0.40 cm² (or ≥0.30 cm² in elliptical orifices) and RF ≥50%, NOT ≥0.60 cm².',
      'Incorrect: The patient is NYHA III with preserved RV function and BP 108/68 mmHg, far from refractory INTERMACS 1–3 advanced shock requiring immediate LVAD.',
    ],
    correctAnswerExplanation:
      'Management of ventricular secondary MR always begins with maximally tolerated quadruple HFrEF GDMT plus CRT (when QRS ≥130 ms) and revascularisation if indicated. When severe symptomatic MR persists with favourable haemodynamic and anatomical selection criteria (LVEF 20–50%, LVESD ≤70 mm, SPAP ≤70 mmHg, no severe RV failure, suitable leaflet coaptation on TOE), M-TEER reduces heart failure hospitalisations and mortality (COAPT; reinforced by RESHAPE-HF2 and upgraded in 2025 ESC/EACTS VHD guidelines).',
    pathophysiology:
      'LV dilatation displaces the papillary muscles apically and laterally, tethering structurally normal mitral leaflets and creating a crescentic/elliptical coaptation gap whose regurgitant load further drives adverse LV remodelling.',
    diagnosticReasoningPathway:
      'Step 1: Verify GDMT optimised & narrow QRS (no CRT) & no CAD (no CABG). Step 2: Confirm severe secondary MR (EROA 0.42 cm², RF 52%). Step 3: Verify COAPT-like criteria (LVEF 32%, LVESD 58 ≤70 mm, SPAP 48 ≤70 mmHg, preserved RV) → Heart Team M-TEER.',
    clinicalManagementImplications:
      'Careful patient selection distinguishes disproportionate secondary MR responders (COAPT profile) from end-stage dilated ventricles with severe RV dysfunction where M-TEER is futile.',
    examinationPearl:
      'In secondary MR, remember the sequential ladder: (1) Quadruple GDMT → (2) CRT if QRS ≥130 ms → (3) Heart Team M-TEER if COAPT-eligible (LVEF 20–50%, LVESD ≤70 mm, SPAP ≤70 mmHg, preserved RV).',
    commonExaminationTrap:
      'Recommending M-TEER *before* optimising GDMT/CRT, or sending a patient with narrow QRS (104 ms) for CRT.',
    guidelineComparisonNotes:
      '2025 ESC/EACTS VHD Guidelines strengthened recommendations for M-TEER in symptomatic severe ventricular secondary MR meeting clinical/echo selection criteria after GDMT (Class I/IIa depending on cohort alignment), aligned with 2020 ACC/AHA VHD Class IIa.',
    limitationsOfSingleViewOrData:
      '2D hemispheric PISA frequently underestimates crescentic secondary MR orifices; 3D TOE vena contracta area and volumetric regurgitant fraction strengthen severity grading.',
    guidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd', 'esc-2023-hf-update'],
    guidelineComparisonId: 'cmp-mr-intervention',
    trialReferenceIds: ['trial-coapt'],
  }),

  // 4. HFpEF & diastolic function (Advanced, correctIndex: 3)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_056',
    learnerSafeCode: 'ECHO-Q-056',
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Diastolic function',
    title: 'Suspected HFpEF with Indeterminate Resting Diastolic Findings: Diastolic Stress Echo & LARS',
    draftCompletenessStatus: 'complete_draft',
    category: 'Heart failure',
    subcategory: 'HFpEF diagnostic pathway and diastolic stress echo',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 105,
    patientDemographics: '68-year-old female',
    medicalHistory: 'Hypertension, obesity (BMI 33 kg/m²), exertional dyspnoea only when walking uphill; LVEF 62%.',
    clinicalExamination: 'BP 134/78 mmHg, HR 68 bpm, euvolaemic at rest, clear lungs.',
    investigations: [
      { parameter: 'Mitral E/A ratio (resting)', siValue: '0.9' },
      { parameter: 'Average E/e′ (resting)', siValue: '11.5 (borderline)' },
      { parameter: 'LAVI / TR Velocity', siValue: '36 mL/m² / Insufficient TR signal' },
      { parameter: 'NT-proBNP (resting)', siValue: '110 pg/mL (normal in obesity)' },
    ],
    clinicalVignette:
      'A 68-year-old obese woman with hypertension and preserved LVEF (62%) reports marked exertional dyspnoea on inclines despite being comfortable at rest. Resting echocardiography shows E/A 0.9, average E/e′ 11.5, LAVI 36 mL/m², and an incomplete TR Doppler envelope; resting NT-proBNP is 110 pg/mL. Under the 2025 ASE Diastolic Function & HFpEF Update and 2020 ASE Stress Echo Guidelines, what is the most appropriate next diagnostic evaluation?',
    options: [
      'Exclude HFpEF definitively because resting average E/e′ is <14 and NT-proBNP is normal',
      'Initiate intravenous loop diuretics immediately to confirm a volume-overload response',
      'Perform low-dose dobutamine stress echocardiography to assess contractile reserve',
      'Assess supplementary LA reservoir strain (LARS) and perform supine bicycle exercise diastolic stress echocardiography (or invasive exercise RHC if still indeterminate)',
      'Repeat resting echocardiography in 12 months without further testing',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Up to one-third of HFpEF patients—especially with obesity—have normal resting filling pressures and low/normal NT-proBNP, developing severe PCWP elevation only during exertion.',
      'Incorrect: Empiric IV diuretics in a euvolaemic resting outpatient do not diagnose exertional HFpEF and risk pre-renal hypovolaemia.',
      'Incorrect: Dobutamine alters preload/afterload unphysiologically and is NOT recommended for diastolic stress testing (supine bicycle or treadmill exercise is required).',
      'Correct: Under the 2025 ASE Diastolic Function Update and 2020 ASE Stress Echo Guidelines, when resting filling pressures are indeterminate/borderline in suspected HFpEF, evaluate supplementary indices (such as LARS ≤18%) and perform exercise diastolic stress echocardiography (positive if exercise average E/e′ >14, exercise TRV >2.8 m/s, and low septal/lateral e′), with exercise right heart catheterisation as the invasive reference standard.',
      'Incorrect: Deferring workup leaves symptomatic HFpEF undiagnosed and delays proven SGLT2 inhibitor therapy.',
    ],
    correctAnswerExplanation:
      'Many patients with early or obesity-related HFpEF exhibit normal resting filling pressures and artificially suppressed natriuretic peptides (due to enhanced adipocyte clearance and lower wall tension), yet experience steep rises in left atrial pressure on exertion. The 2025 ASE Diastolic Function Update integrates LA reservoir strain (≤18%) as an additional filling-pressure marker and recommends exercise diastolic stress echocardiography (recording E/e′ and TRV at peak/early recovery exercise) — or invasive exercise RHC — to unmask exertional HFpEF.',
    pathophysiology:
      'Stiff non-compliant ventricles fail to augment diastolic suction during exercise tachycardia, causing abrupt exercise-induced left atrial hypertension and pulmonary venous congestion despite normal resting haemodynamics.',
    diagnosticReasoningPathway:
      'Step 1: Recognise classic exertional HFpEF phenotype with obesity-suppressed NT-proBNP. Step 2: Note incomplete TRV and borderline resting E/e′ (11.5). Step 3: Apply 2025 ASE algorithm → LARS + exercise diastolic stress echo (never dobutamine for diastology).',
    clinicalManagementImplications:
      'Confirming exertional HFpEF enables targeted SGLT2 inhibitor therapy (EMPEROR-Preserved / DELIVER), weight/BP management, and structured exercise training.',
    examinationPearl:
      'Exercise diastolic stress echo uses bicycle/treadmill exercise (NEVER dobutamine); positive thresholds are exercise average E/e′ >14 (or septal >15) plus exercise TRV >2.8 m/s with abnormal baseline e′.',
    commonExaminationTrap:
      'Ruling out HFpEF because resting NT-proBNP is normal in an obese patient, or ordering dobutamine stress echo instead of physiological exercise stress echo for diastology.',
    guidelineComparisonNotes:
      '2025 ASE Diastolic Function Update, 2023 ESC HF Update, and 2022 AHA/ACC/HFSA HF Guidelines all emphasise exercise diastolic testing or exercise RHC when resting HFpEF indices are equivocal.',
    limitationsOfSingleViewOrData:
      'E and A wave fusion at high heart rates (>100–110 bpm) can obscure peak-exercise E/e′; capturing early-recovery beats as heart rate drops resolves fusion.',
    guidelineIds: ['ase-2025-diastolic-function', 'ase-2020-stress-echo', 'esc-2023-hf-update'],
    guidelineComparisonId: 'cmp-hf-pharmacotherapy',
    trialReferenceIds: ['trial-emperor-preserved', 'trial-deliver'],
  }),

  // 5. Pulmonary hypertension (Foundation, correctIndex: 4)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_057',
    learnerSafeCode: 'ECHO-Q-057',
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'Echocardiographic Pulmonary Hypertension Probability: Intermediate TRV with Additional Echo Signs',
    draftCompletenessStatus: 'complete_draft',
    category: 'Pulmonary hypertension',
    subcategory: '2022 ESC/ERS and ASE 2025 PH probability grading',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '57-year-old male',
    medicalHistory: 'Progressive dyspnoea on exertion for 9 months; normal spirometry.',
    clinicalExamination: 'BP 124/78 mmHg, HR 78 bpm, accentuated P2.',
    investigations: [
      { parameter: 'Peak TR CW Velocity', siValue: '3.1 m/s (intermediate band 2.9–3.4 m/s)' },
      { parameter: 'Ventricles (Category A)', siValue: 'RV/LV basal ratio 1.15; systolic septal flattening (EI 1.3)' },
      { parameter: 'Pulmonary Artery (Category B)', siValue: 'RVOT acceleration time 82 ms with mid-systolic notch; PA diameter 29 mm' },
      { parameter: 'IVC / RA (Category C)', siValue: 'RA end-systolic area 22 cm²; IVC 23 mm (<50% collapse)' },
    ],
    clinicalVignette:
      'A 57-year-old man with unexplained dyspnoea has a peak TR velocity of 3.1 m/s on TTE. Additional echocardiographic findings include an RV/LV basal diameter ratio of 1.15 with systolic septal flattening, RVOT Doppler acceleration time of 82 ms with mid-systolic notching, and an RA area of 22 cm². According to the 2022 ESC/ERS PH Guidelines and 2025 ASE Right Heart Guidelines, what is his echocardiographic PH probability?',
    options: [
      'Low probability because peak TR velocity is ≤3.4 m/s',
      'Intermediate probability because TR velocity is 2.9–3.4 m/s regardless of additional echo signs',
      'Indeterminate probability until mean pulmonary arterial pressure is calculated from TR velocity',
      'Confirmed Group 1 PAH without need for right heart catheterisation',
      'High echocardiographic probability of PH (TRV 2.9–3.4 m/s upgraded by additional PH signs from ≥2 anatomical categories)',
    ],
    correctIndex: 4,
    optionExplanations: [
      'Incorrect: Low probability requires TRV ≤2.8 m/s (or unmeasurable) AND absence of additional PH echo signs.',
      'Incorrect: TRV 2.9–3.4 m/s starts at Intermediate probability, but the presence of additional PH signs from at least 2 of the 3 categories (ventricles, pulmonary artery, IVC/RA) upgrades probability to HIGH.',
      'Incorrect: The 2022 ESC/ERS and 2025 ASE probability algorithm is fully defined here and clearly yields High probability.',
      'Incorrect: Echocardiography cannot definitively diagnose PH or differentiate pre-capillary PAH from post-capillary PH without right heart catheterisation.',
      'Correct: TRV 3.1 m/s (2.9–3.4 m/s) PLUS concordant additional PH signs across all three categories (ventricles: RV/LV >1.0 & EI >1.1; PA: RVOT AT <105 ms with mid-systolic notch & PA >25 mm; IVC/RA: RA area >18 cm² & IVC >21 mm) upgrades echocardiographic PH probability from Intermediate to High.',
    ],
    correctAnswerExplanation:
      'Under the 2022 ESC/ERS PH Guidelines (and aligned ASE 2025 Right Heart Guidelines), echocardiographic PH probability integrates peak TR velocity with additional signs from three distinct anatomical categories: (A) Ventricles (RV/LV basal ratio >1.0, LV eccentricity index >1.1, TAPSE/sPAP <0.55), (B) Pulmonary Artery (RVOT AT <105 ms and/or mid-systolic notching, early diastolic PR >2.2 m/s, PA diameter >25 mm), and (C) IVC/RA (IVC >21 mm with <50% collapse, RA area >18 cm²). A TRV of 2.9–3.4 m/s WITH signs from ≥2 categories upgrades probability from Intermediate to High.',
    pathophysiology:
      'Mid-systolic RVOT Doppler notching reflects premature reflected pressure waves from stiff, high-resistance proximal pulmonary arteries—a hallmark of pre-capillary pulmonary vascular disease.',
    diagnosticReasoningPathway:
      'Step 1: Locate TRV 3.1 m/s in the 2.9–3.4 m/s band. Step 2: Count abnormal additional sign categories (Ventricles ✓, PA ✓, IVC/RA ✓ = 3 categories ≥2). Step 3: Upgrade probability to High → refer for PH workup & RHC.',
    clinicalManagementImplications:
      'High echocardiographic PH probability in symptomatic unexplained dyspnoea warrants comprehensive aetiologic workup (left heart, lung disease, V/Q scan for CTEPH) and referral to an expert PH centre for diagnostic right heart catheterisation.',
    examinationPearl:
      'Memorise the upgrade rule: TRV ≤2.8 m/s + ≥2 sign categories → Intermediate; TRV 2.9–3.4 m/s + ≥2 sign categories → High; TRV >3.4 m/s → High regardless of additional signs.',
    commonExaminationTrap:
      'Ignoring RVOT systolic notching, septal D-shaping, and RA enlargement when TR velocity falls in the 2.9–3.4 m/s range.',
    guidelineComparisonNotes:
      'ASE 2025 Right Heart & PH Guidelines explicitly harmonised echocardiographic PH probability criteria with the 2022 ESC/ERS PH Guidelines (mPAP >20 mmHg on RHC).',
    limitationsOfSingleViewOrData:
      'Suboptimal TR Doppler alignment can under-read TRV, making indirect signs (RVOT notching, septal flattening, RA dilation) indispensable safeguards against missed PH.',
    guidelineIds: ['esc-ers-2022-ph', 'ase-2025-right-heart-ph'],
  }),

  // 6. Cardiomyopathy assessment (Advanced, correctIndex: 1)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_058',
    learnerSafeCode: 'ECHO-Q-058',
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'Hypertrophic Cardiomyopathy: Provocation of Latent LVOT Obstruction and Multimodal Workup',
    draftCompletenessStatus: 'complete_draft',
    category: 'Cardiomyopathies',
    subcategory: 'HCM dynamic LVOT obstruction provocation',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '44-year-old male',
    medicalHistory: 'Hypertrophic cardiomyopathy (asymmetric basal septal thickness 21 mm); exertional dyspnoea and post-prandial lightheadedness.',
    clinicalExamination: 'BP 126/74 mmHg, HR 64 bpm, soft systolic murmur at left sternal edge that intensifies on standing.',
    investigations: [
      { parameter: 'Maximal LV Wall Thickness', siValue: '21 mm (basal anteroseptum)' },
      { parameter: 'Resting Peak LVOT Gradient (supine)', siValue: '18 mmHg' },
      { parameter: 'Valsalva Peak LVOT Gradient', siValue: '28 mmHg' },
      { parameter: 'Biplane LVEF', siValue: '68%' },
    ],
    clinicalVignette:
      'A 44-year-old man with hypertrophic cardiomyopathy (basal septal thickness 21 mm, LVEF 68%) reports exertional dyspnoea and lightheadedness after meals. Resting supine LVOT gradient is 18 mmHg and bedside Valsalva manoeuvre provokes only 28 mmHg. According to both the 2023 ESC Cardiomyopathies Guidelines and 2024 AHA/ACC HCM Guidelines, what is the most appropriate next echocardiographic test?',
    options: [
      'Exclude obstructive HCM permanently because resting and Valsalva gradients are <30 mmHg',
      'Perform exercise stress echocardiography (treadmill or upright/semi-supine bicycle) to unmask latent dynamic LVOT obstruction (≥50 mmHg threshold for septal reduction/myosin inhibitor therapy)',
      'Perform high-dose dobutamine stress echocardiography to provoke maximal LVOT obstruction',
      'Refer immediately for surgical septal myectomy based on basal septal thickness >20 mm alone',
      'Start dihydropyridine calcium channel blocker (amlodipine) to improve LV compliance',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Up to 35% of symptomatic HCM patients with resting/Valsalva gradients <50 mmHg develop severe latent LVOT obstruction (≥50 mmHg) only during physiological upright exercise.',
      'Correct: Both 2023 ESC Cardiomyopathies and 2024 AHA/ACC HCM Guidelines give a Class I recommendation for exercise stress echocardiography in symptomatic HCM patients whose resting/Valsalva LVOT gradient is <50 mmHg.',
      'Incorrect: Dobutamine is NOT recommended for provoking LVOT obstruction in HCM (Class III Harm/Not Recommended) because it lacks physiological specificity and can induce false-positive intracavitary gradients even in normal hearts.',
      'Incorrect: Septal reduction therapy requires drug-refractory symptoms AND a confirmed resting or provoked LVOT gradient ≥50 mmHg, not wall thickness alone.',
      'Incorrect: Arterial vasodilators (like dihydropyridine CCBs or ACEi/ARBs) reduce afterload and *worsen* dynamic LVOT obstruction in HCM.',
    ],
    correctAnswerExplanation:
      'Dynamic LVOT obstruction in HCM is exquisitely sensitive to preload, afterload, and contractility. In symptomatic patients whose resting and Valsalva gradients remain <50 mmHg, both the 2023 ESC Cardiomyopathies Guidelines and 2024 AHA/ACC HCM Guidelines give a Class I recommendation for physiological exercise stress echocardiography to unmask latent obstruction (≥30 mmHg obstructive, ≥50 mmHg haemodynamically significant threshold for escalated therapy such as cardiac myosin inhibitors or septal reduction).',
    pathophysiology:
      'Exercise increases sympathetic contractility and venous pooling immediately post-exercise reduces preload, drawing the elongated anterior mitral leaflet into the narrowed LVOT (SAM) and generating a late-peaking "dagger-shaped" CW Doppler jet.',
    diagnosticReasoningPathway:
      'Step 1: Recognise classic dynamic symptoms (post-prandial/exertional lightheadedness, standing murmur accentuation). Step 2: Resting (18 mmHg) & Valsalva (28 mmHg) are <50 mmHg. Step 3: Order physiological exercise stress echo (NEVER dobutamine).',
    clinicalManagementImplications:
      'Unmasking provoked obstruction ≥50 mmHg shifts therapy toward first-line non-vasodilating beta-blockers or verapamil/diltiazem, and—if refractory—cardiac myosin inhibitors (mavacamten, requiring serial LVEF surveillance) or septal reduction therapy.',
    examinationPearl:
      'Exercise stress echo (NOT dobutamine) is the gold standard for latent LVOT obstruction in HCM; remember to differentiate the late-peaking dagger-shaped LVOT jet from a holosystolic higher-velocity MR jet.',
    commonExaminationTrap:
      'Ordering dobutamine stress echo to provoke an LVOT gradient in HCM, or ruling out obstructive HCM after a submaximal Valsalva effort.',
    guidelineComparisonNotes:
      '2023 ESC Cardiomyopathies and 2024 AHA/ACC HCM guidelines strongly agree on Class I exercise echo for symptomatic HCM with resting/Valsalva gradient <50 mmHg and Class III against dobutamine provocation.',
    limitationsOfSingleViewOrData:
      'Careful CW alignment in A5C/A3C is essential to avoid contaminating the LVOT gradient with eccentric SAM-related mitral regurgitation.',
    guidelineIds: ['esc-2023-cardiomyopathies', 'aha-acc-2024-hcm', 'ase-2020-stress-echo'],
  }),

  // 7. Prosthetic valve dysfunction (Specialist, correctIndex: 2)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_059',
    learnerSafeCode: 'ECHO-Q-059',
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Valvular heart disease',
    title: 'Bioprosthetic Aortic Valve High Gradient: Distinguishing Patient–Prosthesis Mismatch from Structural Degeneration or Thrombosis',
    draftCompletenessStatus: 'complete_draft',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic valve dysfunction (ASE 2024)',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 120,
    patientDemographics: '71-year-old male (BSA 2.05 m²)',
    medicalHistory: '21-mm surgical aortic bioprosthesis implanted 4 years ago; new exertional dyspnoea over 4 months.',
    clinicalExamination: 'BP 122/76 mmHg, HR 74 bpm, new harsh ejection systolic murmur.',
    investigations: [
      { parameter: 'Post-op Baseline Mean ΔP / DVI (4 years ago)', siValue: '16 mmHg / DVI 0.42 / AT 72 ms' },
      { parameter: 'Current Mean ΔP / AV Vmax', siValue: '42 mmHg / 4.1 m/s (↑26 mmHg from baseline)' },
      { parameter: 'Current DVI / Acceleration Time (AT)', siValue: 'DVI 0.21 / AT 118 ms (rounded jet contour)' },
      { parameter: 'Indexed EOA (EOAi)', siValue: '0.52 cm²/m² (down from 0.94 cm²/m²)' },
    ],
    clinicalVignette:
      'A 71-year-old man who received a 21-mm surgical aortic bioprosthesis 4 years ago develops progressive dyspnoea. Compared with his normal postoperative baseline (mean gradient 16 mmHg, DVI 0.42, acceleration time 72 ms), current TTE demonstrates mean gradient 42 mmHg (Δ +26 mmHg), DVI 0.21, acceleration time 118 ms with a rounded late-peaking CW jet contour, and EOAi 0.52 cm²/m². Applying the 2024 ASE Prosthetic Valve Imaging Guidelines, what is the most accurate interpretation and next diagnostic step?',
    options: [
      'Isolated severe patient–prosthesis mismatch (PPM) present since implantation; reassure and monitor annually',
      'High-flow state (e.g. anaemia or tachycardia) causing benign functional gradient elevation; check haemoglobin only',
      'Acquired significant prosthetic aortic valve obstruction (structural valve degeneration or valve thrombosis); perform 4D cardiac CT and/or TOE to evaluate leaflet thickening, calcification, and HALT/RELM',
      'Normal expected bioprosthetic Doppler profile for a 21-mm valve; no further imaging required',
      'Apply the 220/PHT formula to confirm prosthetic stenosis severity before further imaging',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: PPM is present immediately post-implantation with stable EOA/DVI and typically normal acceleration time (<100 ms) and triangular contour — NOT a +26 mmHg late rise in gradient with DVI dropping from 0.42 to 0.21 and AT prolonging to 118 ms.',
      'Incorrect: In a high-flow state, both LVOT and AV velocities rise proportionally so DVI remains normal (>0.35) and AT stays <100 ms; here DVI fell to 0.21 and AT prolonged to 118 ms.',
      'Correct: Per ASE 2024 Prosthetic Valve Guidelines, a serial mean gradient rise ≥10–20 mmHg, DVI <0.25 (0.21), prolonged acceleration time >100 ms (118 ms), and rounded jet contour signify acquired true prosthetic obstruction (SVD vs bioprosthetic valve thrombosis). 4D-gated cardiac CT and/or TOE is indicated to distinguish leaflet calcification/pannus (SVD) from hypoattenuating leaflet thickening / reduced leaflet motion (HALT/RELM thrombosis), which may respond to anticoagulation.',
      'Incorrect: A mean gradient of 42 mmHg with DVI 0.21 and AT 118 ms is markedly abnormal for any aortic prosthesis.',
      'Incorrect: 220/PHT applies strictly to native rheumatic mitral stenosis, never to aortic or prosthetic valves.',
    ],
    correctAnswerExplanation:
      'Comparing against the patient’s own postoperative fingerprint study is the cornerstone of the 2024 ASE Prosthetic Valve Imaging Guidelines (Zoghbi et al., JASE 2024). A serial mean gradient increase of +26 mmHg, plummeting DVI (0.42 → 0.21, <0.25), prolonged acceleration time (118 ms, >100 ms), and rounded symmetrical CW envelope establish acquired true prosthetic stenosis rather than PPM or high flow. Multimodal imaging with 4D cardiac CT (high spatial resolution for HALT/RELM and pannus vs calcification) and/or TOE is essential because bioprosthetic thrombosis is potentially reversible with oral anticoagulation, whereas calcific SVD requires Heart Team valve-in-valve TAVI or redo SAVR.',
    pathophysiology:
      'Progressive cusp thickening/calcification (SVD) or leaflet thrombosis (HALT/RELM) narrows the prosthetic effective orifice, delaying peak ejection velocity (prolonging acceleration time >100 ms) and lowering DVI <0.25.',
    diagnosticReasoningPathway:
      'Step 1: Compare with baseline fingerprint (Δmean gradient +26 mmHg, DVI dropped 0.42 → 0.21). Step 2: Check AT (118 ms >100 ms) & rounded contour → true acquired obstruction (rules out PPM and high flow). Step 3: Order 4D cardiac CT / TOE to differentiate thrombosis from SVD/pannus.',
    clinicalManagementImplications:
      'Distinguishing bioprosthetic valve thrombosis (treatable with VKA/anticoagulation per 2025 ESC/EACTS VHD) from structural valve degeneration (requiring ViV-TAVI or redo SAVR) fundamentally alters therapy.',
    examinationPearl:
      'In prosthetic aortic valves, Acceleration Time >100 ms + rounded CW contour + DVI <0.25 + serial gradient rise ≥10–20 mmHg = True Acquired Obstruction (order 4D CT / TOE); AT <100 ms + stable baseline gradient = PPM or High Flow.',
    commonExaminationTrap:
      'Misattributing a late-onset gradient increase to patient–prosthesis mismatch (which is fixed from day 1 post-op) or failing to exclude reversible leaflet thrombosis via 4D CT before redo valve replacement.',
    guidelineComparisonNotes:
      'ASE 2024 Prosthetic Valve Guidelines (replacing ASE 2009) and 2025 ESC/EACTS VHD Guidelines both integrate TTE, TOE, and 4D cardiac CT as a unified multimodal pathway for prosthetic valve dysfunction.',
    limitationsOfSingleViewOrData:
      'Acoustic shadowing from prosthetic sewing rings and struts frequently limits TTE visualisation of leaflet thickening, pannus, and paravalvular jets, making TOE and 4D CT indispensable.',
    guidelineIds: ['ase-2024-prosthetic-valves', 'esc-eacts-2025-vhd'],
  }),

  // 8. Selection of stress echo or TOE (Specialist, correctIndex: 0)
  buildEchoPilotQuestionRecord({
    id: 'cardio_echo_q_060',
    learnerSafeCode: 'ECHO-Q-060',
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'TOE, stress and structural imaging',
    title: 'Selection of Transoesophageal Echocardiography (TOE) vs TTE in Suspected Prosthetic Valve Endocarditis',
    draftCompletenessStatus: 'complete_draft',
    category: 'Infective endocarditis',
    subcategory: 'TOE escalation and periannular complications',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '64-year-old male',
    medicalHistory: 'Mechanical aortic valve replacement 6 years ago; 10 days of fever and new first-degree AV block (PR interval 260 ms).',
    clinicalExamination: 'BP 116/68 mmHg, HR 88 bpm, temperature 38.4°C, prosthetic click slightly muffled.',
    investigations: [
      { parameter: 'Blood Cultures (3/3 sets)', siValue: 'Positive for Staphylococcus aureus' },
      { parameter: 'Initial TTE', siValue: 'Heavy mechanical valve acoustic shadowing; no definite vegetation seen' },
      { parameter: '12-Lead ECG', siValue: 'New PR prolongation (260 ms, baseline 168 ms)' },
    ],
    clinicalVignette:
      'A 64-year-old man with a mechanical aortic valve presents with 10 days of fever, three sets of blood cultures growing Staphylococcus aureus, and a new PR interval prolongation from 168 ms to 260 ms. Initial transthoracic echocardiography shows marked acoustic shadowing around the mechanical prosthesis with no clear vegetation. Under the 2023 ESC Infective Endocarditis Guidelines, what is the most appropriate next imaging step?',
    options: [
      'Perform urgent transoesophageal echocardiography (TOE, Class I) to evaluate prosthetic vegetations, dehiscence, and periannular aortic root abscess, with cardiac CT/FDG-PET-CT if TOE remains equivocal',
      'Rule out prosthetic valve infective endocarditis because the initial TTE showed no vegetation',
      'Defer TOE for 14 days and repeat TTE after completion of intravenous antibiotics',
      'Order exercise stress echocardiography to assess prosthetic haemodynamic reserve',
      'Perform cardiac MRI as the first-line test to visualise mechanical valve leaflets',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct: Under the 2023 ESC Infective Endocarditis Guidelines, TOE is mandatory (Class I) in all patients with suspected prosthetic valve endocarditis (PVE), even after a negative or non-diagnostic TTE—especially with S. aureus bacteraemia and new AV conduction delay signalling potential aortic root abscess! Cardiac CT (for periannular pseudoaneurysm/abscess) and [18F]FDG-PET/CT complement TOE.',
      'Incorrect: TTE sensitivity in mechanical prosthetic valve endocarditis is poor (<40–50%) due to acoustic shadowing; a negative TTE NEVER excludes PVE.',
      'Incorrect: Delaying TOE risks catastrophic periannular abscess progression, complete heart block, valve dehiscence, or septic embolisation.',
      'Incorrect: Stress echocardiography is contraindicated in acute suspected infective endocarditis.',
      'Incorrect: Cardiac MRI suffers severe susceptibility artefact from mechanical valve prostheses and is not first-line for endocarditis vegetations.',
    ],
    correctAnswerExplanation:
      'New PR prolongation in a patient with a mechanical aortic valve and Staphylococcus aureus bacteraemia is a classic red flag for periannular extension (aortic root abscess invading the membranous septum and AV node/His bundle). Because mechanical struts cast dense acoustic shadows on TTE, the 2023 ESC Infective Endocarditis Guidelines mandate urgent TOE (Class I) in all suspected PVE and in any patient with high clinical suspicion after negative/suboptimal TTE, followed by gated cardiac CT (superior for paravalvular abscess/pseudoaneurysm surgical mapping) and/or [18F]FDG-PET/CT if needed.',
    pathophysiology:
      'Invasive Staphylococcus aureus infection of the aortic annulus spreads contiguously into the fibrous trigone and interventricular septum, disrupting AV nodal conduction (new PR prolongation or complete heart block) and undermining prosthetic fixation.',
    diagnosticReasoningPathway:
      'Step 1: Identify high-risk PVE triad (mechanical AVR + S. aureus + new PR 260 ms). Step 2: Recognise TTE shadowing limitation. Step 3: Urgent TOE (Class I) + cardiac CT for periannular abscess surgical planning.',
    clinicalManagementImplications:
      'Confirmation of periannular abscess or prosthetic dehiscence mandates urgent Endocarditis Team surgical intervention alongside targeted bactericidal IV antibiotics.',
    examinationPearl:
      'New AV block (PR prolongation, bundle branch block, or CHB) in aortic valve endocarditis = aortic root abscess until proven otherwise → urgent TOE + gated cardiac CT.',
    commonExaminationTrap:
      'Accepting a negative TTE in a mechanical valve patient, or forgetting to link new PR prolongation with periannular aortic root extension.',
    guidelineComparisonNotes:
      '2023 ESC Infective Endocarditis Guidelines and ASE 2024 Prosthetic Valve Guidelines both designate TOE as mandatory (Class I) in suspected prosthetic valve endocarditis, complemented by cardiac CT for paravalvular complications.',
    limitationsOfSingleViewOrData:
      'Even on TOE, anterior aortic root shadowing from a mechanical prosthesis can occasionally obscure small periannular cavities, making ECG-gated cardiac CT an essential adjunct.',
    guidelineIds: ['esc-2023-endocarditis', 'ase-2024-prosthetic-valves', 'esc-eacts-2025-vhd'],
  }),
];
