import type { CardiologyEcgQuestionRecord } from '../types/ecg.ts';
import { buildPilotEcgQuestion, type PilotRecordingLink } from './ecgPilotDraftsHelpers.ts';

const LINK_001: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_001',
  caseCode: 'ECG-P3B-001',
  opaqueAssetId: 'ecg_a7464c61b89c8',
  ecgCategory: 'Normal ECG',
  category: 'Preventive cardiology and dyslipidaemia',
  subcategory: 'Normal 12-Lead ECG & Physiological Variants',
};

const LINK_002: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_002',
  caseCode: 'ECG-P3B-002',
  opaqueAssetId: 'ecg_a3ecc532f57a9',
  ecgCategory: 'Normal ECG',
  category: 'Preventive cardiology and dyslipidaemia',
  subcategory: 'Frontal Axis Assessment & Pre-Operative ECG',
};

const LINK_003: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_003',
  caseCode: 'ECG-P3B-003',
  opaqueAssetId: 'ecg_a2715c8cc0e91',
  ecgCategory: 'Atrial fibrillation / atrial flutter',
  category: 'Arrhythmias',
  subcategory: 'Atrial Fibrillation — Diagnosis & Anticoagulation',
};

const LINK_004: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_004',
  caseCode: 'ECG-P3B-004',
  opaqueAssetId: 'ecg_a68d60e886542',
  ecgCategory: 'Atrial fibrillation / atrial flutter',
  category: 'Arrhythmias',
  subcategory: 'Atrial Fibrillation with Repolarisation Changes',
};

const LINK_005: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_005',
  caseCode: 'ECG-P3B-005',
  opaqueAssetId: 'ecg_ae5e7732f4895',
  ecgCategory: 'Atrial fibrillation / atrial flutter',
  category: 'Arrhythmias',
  subcategory: 'Typical Cavotricuspid Isthmus Atrial Flutter',
};

export const ECG_PILOT_DRAFTS_PART1A: CardiologyEcgQuestionRecord[] = [
  // RECORDING 001 — NORMAL ECG
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_001_a',
    link: LINK_001,
    ecgDomain: 'diagnosis',
    title: 'Normal Sinus Rhythm — Systematic Exclusion of Pathological ECG Markers',
    scenarioBody:
      'A 34-year-old endurance runner attends a cardiovascular screening clinic before a marathon. She is completely asymptomatic with no family history of premature sudden cardiac death or cardiomyopathy. Review the resting 12-lead ECG systematically. Which interpretation best describes this tracing?',
    patientDemographics: '34-year-old female recreational marathon runner (simulated vignette)',
    medicalHistory: 'No syncope, chest pain, or palpitations; no family history of inherited cardiomyopathy or channelopathy.',
    clinicalExamination: 'BP 116/72 mmHg, regular pulse, normal heart sounds without murmurs.',
    investigations: [],
    options: [
      'Normal sinus rhythm without pathological Q waves, bundle branch block, or ischaemic ST-T changes',
      'Type 1 Brugada pattern requiring urgent sodium-channel blocker provocation',
      'Hypertrophic cardiomyopathy pattern with deep lateral pathological T-wave inversion',
      'Pre-excitation (Wolff-Parkinson-White) with delta waves and shortened PR interval',
      'Arrhythmogenic right ventricular cardiomyopathy with epsilon waves in V1–V3',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A systematic 12-lead inspection confirms regular sinus rhythm with consistent P waves preceding every narrow QRS complex, physiological precordial R-wave progression, and absence of pathological Q waves, delta waves, coved V1–V2 ST elevation, or deep lateral T-wave inversions.',
    incorrectOptionExplanations: {
      '0': 'Correct: normal sinus rhythm without structural cardiomyopathy, channelopathy, or pre-excitation criteria.',
      '1': 'Type 1 Brugada requires ≥2 mm coved ST elevation followed by a negative T wave in ≥1 right precordial lead (V1–V2), absent here.',
      '2': 'HCM screening red flags include deep (>2 mm) lateral/inferolateral T-wave inversions and pathological Q waves, not present here.',
      '3': 'WPW requires a short PR interval (<120 ms) with slurred QRS upstroke (delta wave) and widened QRS, absent here.',
      '4': 'ARVC classically manifests with right precordial T-wave inversion beyond V1–V2 and terminal QRS notching (epsilon waves), absent here.',
    },
    pathophysiology:
      'Normal sinus depolarisation originates in the sinoatrial node, pauses physiologically in the AV node, and rapidly activates both ventricles via the His-Purkinje system.',
    clinicalManagementImplications:
      'In an asymptomatic individual with normal clinical examination, unremarkable family history, and normal 12-lead ECG, no routine further cardiac testing is indicated.',
    examinationPearl:
      'Recognising a genuinely normal 12-lead ECG under exam conditions prevents over-diagnosis and unnecessary cascade testing.',
    commonExaminationTrap:
      'Over-interpreting physiological baseline variation in healthy young adults as acute ischaemia or Brugada syndrome.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    guidelineIds: [{ id: 'esc-2023-cardiomyopathies', section: 'Baseline ECG screening' }],
    structuredInterpretationOverrides: {
      rhythm: 'Regular sinus rhythm (P wave preceding each QRS; requires specialist confirmation).',
      finalInterpretation: 'Normal 12-lead ECG without pathological conduction, ischaemic, or channelopathy markers.',
      differentialDiagnoses: 'Normal physiological variant; benign athlete adaptation.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_001_b',
    link: LINK_001,
    ecgDomain: 'measurement',
    title: 'Normal ECG — Caliper QTc Interval Measurement & Formula Selection (Template)',
    scenarioBody:
      'A 41-year-old woman is due to commence a macrolide antibiotic alongside a selective serotonin reuptake inhibitor. Before prescribing, use the calibrated 12-lead ECG digital calipers to measure the QT interval (lead II or V5) and preceding RR interval, then calculate QTc. Which statement best guides QTc interpretation on this baseline trace?',
    patientDemographics: '41-year-old female outpatient (simulated vignette)',
    medicalHistory: 'No syncope or family history of Long QT syndrome; normal serum potassium and magnesium.',
    clinicalExamination: 'Haemodynamically stable, normal cardiovascular examination.',
    investigations: [
      { parameter: 'Serum Potassium', siValue: '4.2 mmol/L', referenceRange: '3.5–5.0 mmol/L', flag: 'Normal' },
      { parameter: 'Serum Magnesium', siValue: '0.88 mmol/L', referenceRange: '0.70–1.00 mmol/L', flag: 'Normal' },
    ],
    options: [
      'Measure QT from earliest QRS onset to T-wave end using the tangent method and apply Fridericia correction if heart rate deviates from 60–100 bpm',
      'Always include any discrete U wave following the T wave in the QT measurement to avoid missing acquired LQTS',
      'Bazett formula is superior to Fridericia at heart rates >110 bpm and <50 bpm because it eliminates rate over-correction',
      'QTc should be measured exclusively in lead aVR where T-wave amplitude is smallest',
      'A single QTc of 435 ms in an asymptomatic woman mandates immediate implantable cardioverter-defibrillator implantation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Standardised QT measurement uses the tangent method in lead II or V5 from QRS onset to the intersection of the steepest T-wave downslope with the isoelectric baseline (excluding discrete U waves). Fridericia correction (QT / RR^(1/3)) is preferred over Bazett outside 60–100 bpm.',
    incorrectOptionExplanations: {
      '0': 'Correct: tangent method in lead II/V5 excluding discrete U waves, with Fridericia preferred at extremes of heart rate.',
      '1': 'Discrete U waves should be excluded from QT measurement.',
      '2': 'Bazett systematically over-corrects at tachycardia and under-corrects at bradycardia; Fridericia is more rate-independent.',
      '3': 'Lead II and V5/V6 typically display the clearest T-wave termination; lead aVR is not preferred.',
      '4': 'QTc 435 ms is well within normal female limits (<460 ms) and does not indicate ICD therapy.',
    },
    pathophysiology:
      'The QT interval reflects total ventricular depolarisation and repolarisation duration; accurate baseline QTc documentation is essential prior to hERG/IKr-blocking therapy.',
    clinicalManagementImplications:
      'Document baseline QTc, maintain K+ >4.0 mmol/L and normal Mg2+, and recheck ECG if combining QT-prolonging drugs or if QTc ≥500 ms.',
    examinationPearl:
      'Exact numerical QTc on this authentic recording requires specialist caliper validation before automated numerical grading is enabled.',
    commonExaminationTrap:
      'Relying solely on Bazett formula during sinus tachycardia or bradycardia, causing false-positive Long QT diagnoses.',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 120,
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'QTc measurement and acquired LQTS' }],
    structuredInterpretationOverrides: {
      qtInterval: 'Requires specialist measurement on calibrated trace (lead II or V5 tangent method).',
      qtAndQtc: 'Requires specialist measurement (Bazett and Fridericia QTc).',
      finalInterpretation: 'Baseline sinus ECG — awaiting specialist reference QTc confirmation.',
    },
    measurementChallenge: {
      parameter: 'qtc_interval',
      unit: 'ms',
      targetLead: 'II',
      referenceValue: null,
      toleranceAbs: 20,
      specialistReferenceValidated: false,
      instruction:
        'Measure QT interval and preceding RR interval in lead II using the digital calipers, then enter the calculated QTc (ms).',
      clinicalInterpretationGuidance:
        'Use the tangent method excluding discrete U waves; normal upper reference limits are typically 450 ms (men) and 460 ms (women), with ≥500 ms signalling high torsades risk.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_001_c',
    link: LINK_001,
    ecgDomain: 'management',
    title: 'Normal ECG in Uncomplicated Primary Prevention — Avoiding Low-Value Testing',
    scenarioBody:
      'A 52-year-old man with well-controlled dyslipidaemia and no chest pain or exertional dyspnoea undergoes a routine occupational health check, yielding this 12-lead ECG. He walks 5 km daily without symptoms. What is the most appropriate next management step?',
    patientDemographics: '52-year-old male executive (simulated vignette)',
    medicalHistory: 'Hyperlipidaemia on atorvastatin 20 mg; non-smoker; normotensive; no diabetes.',
    clinicalExamination: 'BP 124/76 mmHg, normal heart and chest examination.',
    investigations: [
      { parameter: 'LDL-Cholesterol', siValue: '2.1 mmol/L', conventionalValue: '81 mg/dL', referenceRange: '<2.6 mmol/L (moderate risk)', flag: 'Normal' },
    ],
    options: [
      'Reassure, continue guideline-directed cardiovascular risk factor optimisation, and avoid routine stress testing or coronary angiography',
      'Refer directly for invasive coronary angiography to exclude silent left main disease',
      'Perform immediate stress echocardiography followed by coronary CT angiography',
      'Commence dual antiplatelet therapy with aspirin and clopidogrel for primary prevention',
      'Insert an implantable loop recorder for 3 years of arrhythmia surveillance',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In an asymptomatic patient with good functional capacity, well-controlled risk factors, and a normal resting 12-lead ECG, neither routine non-invasive ischaemia testing nor invasive angiography improves clinical outcomes. Continue preventive lifestyle and lipid management.',
    incorrectOptionExplanations: {
      '0': 'Correct: guideline-concordant preventive care avoids unnecessary downstream cascade testing in asymptomatic low-to-moderate risk patients.',
      '1': 'Invasive angiography is not indicated in asymptomatic patients without high-risk non-invasive features or symptoms.',
      '2': 'Routine functional/anatomic coronary testing in asymptomatic individuals with normal ECG and good exercise capacity is not recommended.',
      '3': 'Dual antiplatelet therapy carries substantial bleeding risk and has no indication in primary prevention.',
      '4': 'Implantable loop recorders are reserved for unexplained syncope or selected cryptogenic stroke.',
    },
    pathophysiology:
      'In low-pretest-probability asymptomatic populations, routine stress testing generates predominantly false-positive results and avoidable procedural risk.',
    clinicalManagementImplications:
      'Apply systematic risk scoring (SCORE2 / PREVENT) and optimise LDL-C, BP, exercise, and diet rather than performing non-indicated diagnostic procedures.',
    examinationPearl:
      'Both ESC 2024 CCS and AHA/ACC 2023 CCD guidelines strongly discourage routine ischaemia testing in asymptomatic patients with good functional status.',
    commonExaminationTrap:
      'Ordering stress imaging or CTCA simply because an adult is over 50 years old despite zero symptoms and a normal resting ECG.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    guidelineIds: [
      { id: 'esc-2024-ccs', section: 'Pre-test probability and diagnostic strategy' },
      { id: 'aha-acc-2023-ccd', section: 'Asymptomatic risk assessment' },
    ],
    guidelineComparisonId: 'cmp-cv-prevention',
    structuredInterpretationOverrides: {
      finalInterpretation: 'Normal resting 12-lead ECG in an asymptomatic adult.',
      nextManagementStep: 'Continue cardiovascular risk factor optimisation; no routine ischaemia testing indicated.',
    },
  }),

  // RECORDING 002 — NORMAL ECG WITH MILD LEFT AXIS
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_002_a',
    link: LINK_002,
    ecgDomain: 'diagnosis',
    title: 'Sinus Rhythm with Leftward Frontal Axis — Differentiating Physiological Shift from LAFB',
    scenarioBody:
      'A 58-year-old asymptomatic man undergoes a pre-employment 12-lead ECG. Examine the limb leads (I, II, III, aVF) and QRS duration carefully. Which ECG principle best distinguishes physiological mild leftward axis (0° to −30°) from pathological left anterior fascicular block (LAFB)?',
    patientDemographics: '58-year-old male civil engineer (simulated vignette)',
    medicalHistory: 'Mild central obesity; no hypertension, diabetes, or cardiac symptoms.',
    clinicalExamination: 'BP 128/78 mmHg, regular pulse, normal heart sounds.',
    investigations: [],
    options: [
      'Pathological LAFB requires frontal QRS axis beyond −45° (net negative QRS in lead II) with qR in I/aVL and rS in II/III/aVF',
      'Any axis leftward of 0° automatically diagnoses left anterior fascicular block regardless of lead II polarity',
      'LAFB requires QRS duration ≥140 ms and notched R waves in V5–V6',
      'Lead aVR polarity alone determines pathological left axis deviation',
      'Mild leftward axis between 0° and −30° is diagnostic of prior inferior myocardial infarction',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Normal frontal QRS axis extends from −30° to +90°. When lead II remains net positive (R > S), the axis is rightward of −30° (normal/mild leftward). True LAFB requires marked left axis deviation (−45° to −90°, making lead II net negative) with small qR complexes in I/aVL, rS complexes in II/III/aVF, and QRS <120 ms.',
    incorrectOptionExplanations: {
      '0': 'Correct: lead II polarity is the rapid bedside arbiter at −30°, and LAFB requires axis ≤−45° plus characteristic qR/rS patterns.',
      '1': 'Axis between 0° and −30° is within normal adult reference limits and common with horizontal heart position.',
      '2': 'QRS ≥120 ms with lateral notched R waves indicates complete LBBB rather than isolated LAFB.',
      '3': 'Lead aVR sits at −150° and does not differentiate normal leftward axis from LAFB.',
      '4': 'Inferior MI produces pathological Q waves (≥40 ms or >25% R depth) in II/III/aVF, distinct from an rS pattern or mild axis shift.',
    },
    pathophysiology:
      'Elevation of the diaphragm (obesity, pregnancy) or mild age-related conduction shifts move the mean frontal QRS vector slightly leftward without disrupting left anterior fascicle activation.',
    clinicalManagementImplications:
      'Recognising the −30° normal boundary avoids misclassifying normal adults as having fascicular disease.',
    examinationPearl:
      'Check lead II whenever lead I is positive and aVF is negative: if lead II is net positive, the axis is between 0° and −30° (normal).',
    commonExaminationTrap:
      'Calling every "positive lead I, negative aVF" ECG pathological left axis deviation without checking lead II.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'Conduction disorder definitions' }],
    structuredInterpretationOverrides: {
      cardiacAxis: 'Leftward frontal axis — requires specialist angle measurement using leads I, II, and aVF.',
      finalInterpretation: 'Sinus rhythm with leftward axis; verify whether angle crosses −30°/−45° threshold.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_002_b',
    link: LINK_002,
    ecgDomain: 'measurement',
    title: 'Frontal-Plane QRS Axis Calculation via Lead I & aVF Net Voltage (Template)',
    scenarioBody:
      'Using the calibrated 12-lead ECG viewer and the Frontal Axis Calculator, determine the net QRS deflection (R minus Q/S amplitude in mV) in leads I and aVF to estimate the frontal-plane QRS axis in degrees. Which methodological approach gives the most reproducible calculation?',
    patientDemographics: '58-year-old male outpatient (simulated vignette)',
    medicalHistory: 'Routine cardiovascular assessment; no active cardiopulmonary symptoms.',
    clinicalExamination: 'Normal cardiovascular examination.',
    investigations: [],
    options: [
      'Measure net QRS amplitude (R minus deepest Q or S) in lead I and lead aVF from the PR/TP baseline, then compute atan2(aVF, I) in degrees',
      'Use only the peak R-wave height in leads V1 and V6 because precordial leads define the frontal plane',
      'Add the P-wave amplitude in lead II to the T-wave amplitude in lead III',
      'Measure the RR interval in milliseconds and divide by 300',
      'Assume the axis equals +60° whenever sinus rhythm is present',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Leads I (0°) and aVF (+90°) form an orthogonal frontal-plane coordinate pair. Measuring net QRS amplitude (positive R minus negative Q/S) in both leads allows trigonometric calculation via atan2(net_aVF, net_I) × 180/π, cross-checked against the most equiphasic limb lead.',
    incorrectOptionExplanations: {
      '0': 'Correct: orthogonal limb leads I and aVF accurately define the frontal-plane mean QRS vector.',
      '1': 'Leads V1–V6 lie in the horizontal (transverse) plane, not the frontal plane.',
      '2': 'P and T waves represent atrial depolarisation and ventricular repolarisation, not QRS axis.',
      '3': 'Dividing 300 by large squares estimates heart rate, not electrical axis.',
      '4': 'Sinus rhythm can coexist with normal, left, right, or extreme axis deviation.',
    },
    pathophysiology:
      'The hexaxial reference system projects the 3D ventricular depolarisation vector onto the frontal plane at 30° increments.',
    clinicalManagementImplications:
      'Accurate axis measurement distinguishes physiological leftward shift from pathological LAFB or LPFB.',
    examinationPearl:
      'Specialist reference axis measurement on this authentic recording is required before automated numerical grading is activated.',
    commonExaminationTrap:
      'Forgetting to subtract S-wave depth from R-wave height in lead aVF when calculating net deflection.',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 120,
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'Electrocardiographic axis evaluation' }],
    structuredInterpretationOverrides: {
      cardiacAxis: 'Requires specialist measurement (net QRS voltage in leads I and aVF).',
      finalInterpretation: 'Awaiting specialist frontal-plane QRS axis reference confirmation.',
    },
    measurementChallenge: {
      parameter: 'frontal_qrs_axis',
      unit: 'deg',
      targetLead: 'I+aVF',
      referenceValue: null,
      toleranceAbs: 10,
      specialistReferenceValidated: false,
      instruction:
        'Measure net QRS voltage (R minus S/Q) in leads I and aVF with the calipers and compute the frontal-plane QRS axis (degrees).',
      clinicalInterpretationGuidance:
        'Normal adult frontal QRS axis is −30° to +90°. Values between −30° and −45° represent mild LAD; ≤−45° with qR in I/aVL and rS in II/III/aVF suggests LAFB.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_002_c',
    link: LINK_002,
    ecgDomain: 'management',
    title: 'Pre-Operative Assessment with Normal QRS Duration & Mild Leftward Axis',
    scenarioBody:
      'A 63-year-old man with mild controlled hypertension is scheduled for elective laparoscopic cholecystectomy. He climbs three flights of stairs effortlessly (>4 METs) without angina or dyspnoea. This pre-operative 12-lead ECG shows sinus rhythm with a narrow QRS and leftward axis, unchanged from 2 years ago. What is the most appropriate pre-operative cardiac recommendation?',
    patientDemographics: '63-year-old male pre-operative patient (simulated vignette)',
    medicalHistory: 'Well-controlled hypertension on amlodipine 5 mg; no prior MI, HF, or stroke.',
    clinicalExamination: 'BP 126/78 mmHg, regular pulse, no murmurs, clear lungs.',
    investigations: [
      { parameter: 'eGFR', siValue: '84 mL/min/1.73m²', referenceRange: '>60 mL/min/1.73m²', flag: 'Normal' },
    ],
    options: [
      'Proceed with planned surgery without additional non-invasive stress imaging or delay',
      'Delay surgery for invasive coronary angiography to rule out three-vessel disease',
      'Initiate high-dose beta-blocker therapy on the morning of surgery for cardioprotection',
      'Insert a temporary prophylactic transvenous pacing wire prior to anaesthetic induction',
      'Cancel surgery permanently due to unacceptable perioperative arrhythmia risk',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In a patient undergoing low-to-intermediate risk elective non-cardiac surgery with good functional capacity (>4 METs), no active cardiac conditions, and a stable narrow-QRS ECG, proceeding directly to surgery without routine stress imaging or prophylactic pacing is recommended.',
    incorrectOptionExplanations: {
      '0': 'Correct: stable baseline ECG with good functional capacity requires no pre-operative cardiac delay or cascade testing.',
      '1': 'Pre-operative angiography is not indicated in asymptomatic patients with good functional capacity and no high-risk ischaemia.',
      '2': 'De novo high-dose beta-blocker initiation on the day of surgery increases perioperative stroke and mortality (POISE paradigm) and is contraindicated.',
      '3': 'Prophylactic pacing is never indicated for isolated mild leftward axis or even isolated asymptomatic LAFB.',
      '4': 'There is no contraindication to elective laparoscopic surgery here.',
    },
    pathophysiology:
      'Perioperative cardiac complications correlate with active unstable syndromes, poor functional capacity, severe valvular disease, and surgical stress—not stable mild leftward axis.',
    clinicalManagementImplications:
      'Avoid delaying elective surgery for non-specific or stable physiological ECG findings when functional capacity exceeds 4 METs.',
    examinationPearl:
      'Never start high-dose de novo beta-blockers immediately before non-cardiac surgery.',
    commonExaminationTrap:
      'Ordering unnecessary dobutamine stress echo or delaying surgery for a minor, stable axis deviation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 110,
    guidelineIds: [
      { id: 'esc-2024-ccs', section: 'Risk stratification in stable patients' },
      { id: 'esc-2024-htn', section: 'Perioperative blood pressure management' },
    ],
    structuredInterpretationOverrides: {
      finalInterpretation: 'Stable sinus rhythm with narrow QRS and mild leftward axis.',
      nextManagementStep: 'Clear for elective surgery without routine cardiac stress testing.',
    },
  }),

  // RECORDING 003 — ATRIAL FIBRILLATION
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_003_a',
    link: LINK_003,
    ecgDomain: 'diagnosis',
    title: 'Atrial Fibrillation — Confirming Irregularly Irregular Rhythm & Absence of P Waves',
    scenarioBody:
      'A 68-year-old man presents to clinic with 3 weeks of intermittent exertional dyspnoea and palpitations. Examine the rhythm strip and all 12 leads carefully. What is the primary rhythm diagnosis?',
    patientDemographics: '68-year-old male retired teacher (simulated vignette)',
    medicalHistory: 'Hypertension for 8 years; no prior documented arrhythmia or structural valve disease.',
    clinicalExamination: 'BP 138/84 mmHg, irregularly irregular radial pulse, JVP normal, no pulmonary crackles.',
    investigations: [
      { parameter: 'TSH', siValue: '1.8 mIU/L', referenceRange: '0.4–4.0 mIU/L', flag: 'Normal' },
    ],
    options: [
      'Atrial fibrillation',
      'Multifocal atrial tachycardia',
      'Sinus arrhythmia with frequent premature atrial complexes',
      'Typical atrial flutter with fixed 2:1 AV conduction',
      'Second-degree Mobitz type I (Wenckebach) AV block',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The tracing demonstrates an irregularly irregular ventricular rhythm with complete absence of distinct, organised P waves and an undulating fibrillatory baseline—diagnostic of atrial fibrillation.',
    incorrectOptionExplanations: {
      '0': 'Correct: irregularly irregular RR intervals without discrete repeating P waves define atrial fibrillation.',
      '1': 'Multifocal atrial tachycardia requires at least 3 distinct discrete P-wave morphologies separated by isoelectric baselines at rate >100 bpm.',
      '2': 'Sinus arrhythmia preserves consistent upright sinus P waves in lead II preceding each conducted QRS complex.',
      '3': 'Fixed 2:1 atrial flutter produces a regular ventricular rhythm (~150 bpm) with uniform sawtooth flutter waves.',
      '4': 'Mobitz I AV block exhibits regular sinus P waves with progressive PR prolongation culminating in a non-conducted P wave.',
    },
    pathophysiology:
      'Rapid, chaotic electrical activity originating commonly from pulmonary vein triggers and maintained by atrial remodelling bombards the AV node, producing variable refractory filtering and irregular ventricular activation.',
    clinicalManagementImplications:
      'Confirming clinical AF on a 12-lead ECG mandates structured AF-CARE management: comorbidity optimisation, stroke risk stratification and anticoagulation, symptom/rate-rhythm control, and longitudinal reassessment.',
    examinationPearl:
      'Always inspect lead V1 and lead II closely to distinguish coarse fibrillatory waves from organised atrial flutter or MAT.',
    commonExaminationTrap:
      'Mistaking coarse fibrillatory waves in V1 for discrete P waves or assuming irregular narrow-complex tachycardia is always sinus with ectopy.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    guidelineIds: [
      { id: 'esc-2024-af', section: 'Diagnosis and confirmation of clinical AF' },
      { id: 'acc-aha-2023-af', section: 'ECG confirmation of AF' },
    ],
    structuredInterpretationOverrides: {
      rhythm: 'Irregularly irregular rhythm without discrete P waves (atrial fibrillation).',
      pWaveMorphology: 'Absent discrete P waves; fibrillatory baseline.',
      prInterval: 'Not applicable (atrial fibrillation).',
      finalInterpretation: 'Atrial fibrillation (verify ventricular rate and axis directly on calibrated trace).',
      differentialDiagnoses: 'Atrial fibrillation; atrial flutter with variable AV conduction; multifocal atrial tachycardia.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_003_b',
    link: LINK_003,
    ecgDomain: 'measurement',
    title: 'Atrial Fibrillation — Average Ventricular Rate Measurement Across 10-Second Strip (Template)',
    scenarioBody:
      'A 68-year-old man with newly diagnosed atrial fibrillation is being evaluated for rate-control therapy. Use the continuous 10-second rhythm strip to determine his average ventricular rate. Which method is clinically most accurate for quantifying ventricular rate in atrial fibrillation?',
    patientDemographics: '68-year-old male with newly diagnosed AF (simulated vignette)',
    medicalHistory: 'Hypertension; starting rate control evaluation.',
    clinicalExamination: 'Irregularly irregular pulse, BP 136/82 mmHg, no heart failure signs.',
    investigations: [],
    options: [
      'Count all QRS complexes across the full 10-second rhythm strip and multiply by 6 (at standard 25 mm/s paper speed)',
      'Measure only the single shortest RR interval and report 60,000 / RR as the mean ventricular rate',
      'Measure only the single longest RR interval because it predicts symptomatic bradycardia',
      'Divide 300 by the number of large squares between the first two QRS complexes',
      'Count the fibrillatory wave frequency in lead V1 and divide by 2',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Because RR intervals vary continuously in atrial fibrillation, single-beat RR calculations either drastically overestimate or underestimate mean rate. Counting all QRS complexes over the standard 10-second strip (50 large squares at 25 mm/s) and multiplying by 6 yields the reliable mean ventricular rate in bpm.',
    incorrectOptionExplanations: {
      '0': 'Correct: 10-second beat count × 6 averages beat-to-beat irregularity accurately.',
      '1': 'Using only the shortest RR interval reports instantaneous peak rate, not average rate.',
      '2': 'Using only the longest RR interval underestimates true average ventricular rate.',
      '3': 'The "300 divided by large squares" shortcut is valid only for regular rhythms.',
      '4': 'Atrial fibrillatory frequency (350–600/min) does not determine ventricular rate due to variable AV nodal filtering.',
    },
    pathophysiology:
      'AV nodal decremental conduction and concealed conduction produce wide beat-to-beat RR dispersion in AF.',
    clinicalManagementImplications:
      'Accurate mean resting heart rate guides lenient (<110 bpm) versus strict (<80 bpm) rate-control targets based on symptoms and LV systolic function.',
    examinationPearl:
      'Verify paper speed is 25 mm/s before multiplying a 10-second rhythm strip count by 6.',
    commonExaminationTrap:
      'Applying the 300/large-squares rule to two closely spaced beats in AF and falsely diagnosing uncontrolled rapid ventricular response.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 120,
    guidelineIds: [{ id: 'esc-2024-af', section: 'Rate control targets in AF' }],
    structuredInterpretationOverrides: {
      heartRate: 'Requires specialist 10-second QRS count × 6 on calibrated trace.',
      rhythm: 'Atrial fibrillation (irregularly irregular RR intervals).',
      finalInterpretation: 'Atrial fibrillation — awaiting specialist ventricular rate confirmation.',
    },
    measurementChallenge: {
      parameter: 'heart_rate',
      unit: 'bpm',
      targetLead: 'II',
      referenceValue: null,
      toleranceAbs: 3,
      specialistReferenceValidated: false,
      instruction:
        'Count QRS complexes across the continuous 10-second rhythm strip (at 25 mm/s) × 6 to report mean ventricular heart rate (bpm).',
      clinicalInterpretationGuidance:
        'Lenient resting rate control (<110 bpm) is acceptable initially in asymptomatic AF with preserved LVEF; tighter control (<80 bpm) is warranted if symptomatic or if tachycardia-induced cardiomyopathy is suspected.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_003_c',
    link: LINK_003,
    ecgDomain: 'management',
    title: 'AF Stroke Prevention — ESC 2024 CHA2DS2-VA vs ACC/AHA 2023 & Early Rhythm Control',
    scenarioBody:
      'A 67-year-old woman with hypertension and type 2 diabetes mellitus presents with this newly diagnosed symptomatic atrial fibrillation (onset 4 months ago). Echocardiography shows normal LVEF (58%) and mild left atrial enlargement without mitral stenosis. Her eGFR is 72 mL/min/1.73m². Comparing contemporary ESC 2024 and ACC/AHA 2023 AF guidelines, which management plan is most appropriate?',
    patientDemographics: '67-year-old female with newly diagnosed symptomatic AF (simulated vignette)',
    medicalHistory: 'Hypertension, type 2 diabetes mellitus; no prior bleeding, mechanical valve, or moderate-to-severe mitral stenosis.',
    clinicalExamination: 'BP 134/80 mmHg, irregular pulse, euvolaemic.',
    investigations: [
      { parameter: 'LVEF (TTE)', siValue: '58%', referenceRange: '≥55%', flag: 'Normal' },
      { parameter: 'eGFR', siValue: '72 mL/min/1.73m²', referenceRange: '>60 mL/min/1.73m²', flag: 'Normal' },
    ],
    options: [
      'Initiate a DOAC (Class I under both ESC 2024 CHA2DS2-VA ≥2 and ACC/AHA 2023) and consider early rhythm-control strategy given recent-onset symptomatic AF',
      'Prescribe aspirin 75 mg daily alone because her CHA2DS2-VA score is only 3',
      'Withhold anticoagulation until she experiences a transient ischaemic attack because female sex was removed from ESC 2024 scoring',
      'Initiate warfarin targeting INR 3.0–4.0 because DOACs are inferior in diabetic patients',
      'Avoid rhythm control completely because EAST-AFNET 4 demonstrated higher mortality with early rhythm control',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Her CHA2DS2-VA score is 3 (Age 65–74 = 1, Hypertension = 1, Diabetes = 1; CHA2DS2-VASc = 4). Both ESC 2024 (CHA2DS2-VA ≥2) and ACC/AHA 2023 strongly recommend (Class I) oral anticoagulation preferring a DOAC over VKA in non-valvular AF. EAST-AFNET 4 also showed that early rhythm control within 1 year of AF diagnosis in patients with cardiovascular risk factors reduced composite CV death, stroke, and hospitalisation.',
    incorrectOptionExplanations: {
      '0': 'Correct: DOAC is Class I for stroke prevention and early rhythm control improves cardiovascular outcomes in recently diagnosed AF with risk factors.',
      '1': 'Antiplatelet therapy alone is ineffective and NOT recommended for stroke prevention in AF (Class III).',
      '2': 'ESC 2024 removed female sex as a standalone risk point (CHA2DS2-VA), yet she still scores 3 points (well above the ≥2 Class I threshold).',
      '3': 'DOACs are preferred over VKAs (Class I) in eligible patients without mechanical valves or moderate-to-severe rheumatic mitral stenosis.',
      '4': 'EAST-AFNET 4 demonstrated a significant reduction—not increase—in adverse cardiovascular outcomes with early rhythm control.',
    },
    pathophysiology:
      'Left atrial stasis, endothelial dysfunction, and hypercoagulability promote LAA thrombus formation; early restoration of sinus rhythm limits atrial structural remodelling.',
    clinicalManagementImplications:
      'ESC 2024 adopted sex-neutral CHA2DS2-VA (≥2 Class I, 1 Class IIa), whereas ACC/AHA 2023 uses CHA2DS2-VASc or validated scores with ≥2%/year annual thromboembolic risk threshold.',
    examinationPearl:
      'In ESC 2024 AF guidelines, sex category (Sc) was removed: CHA2DS2-VA ≥2 is a Class I indication for oral anticoagulation.',
    commonExaminationTrap:
      'Confusing removal of the female sex point in ESC 2024 with withholding anticoagulation in women who already have ≥2 non-sex risk factors.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 135,
    guidelineIds: [
      { id: 'esc-2024-af', section: 'CHA2DS2-VA and early rhythm control' },
      { id: 'acc-aha-2023-af', section: 'Anticoagulation and rhythm control' },
    ],
    guidelineComparisonId: 'cmp-cha2ds2-va-vs-vasc',
    trialReferenceIds: ['trial-east-afnet-4'],
    structuredInterpretationOverrides: {
      rhythm: 'Atrial fibrillation.',
      nextManagementStep: 'Initiate DOAC (Class I) and discuss early rhythm-control strategy alongside risk factor management.',
    },
  }),

  // RECORDING 004 — AF + NON-SPECIFIC ST-T CHANGES
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_004_a',
    link: LINK_004,
    ecgDomain: 'diagnosis',
    title: 'Atrial Fibrillation with Non-Specific ST-T Repolarisation Changes',
    scenarioBody:
      'A 73-year-old man with known persistent atrial fibrillation presents with mild fatigue and ankle swelling. He denies chest pain. Inspect both the rhythm and ventricular repolarisation across the 12 leads. Which interpretation is most accurate?',
    patientDemographics: '73-year-old male outpatient (simulated vignette)',
    medicalHistory: 'Persistent AF, hypertension; takes apixaban and bisoprolol.',
    clinicalExamination: 'BP 142/86 mmHg, irregular pulse, mild bilateral ankle oedema.',
    investigations: [
      { parameter: 'High-Sensitivity Troponin I (0h / 2h)', siValue: '9 ng/L → 10 ng/L', referenceRange: '<19 ng/L', flag: 'Normal' },
    ],
    options: [
      'Atrial fibrillation with non-specific ST-T repolarisation abnormalities requiring clinical correlation rather than immediate STEMI pathway activation',
      'Acute anterior ST-elevation myocardial infarction requiring immediate fibrinolysis',
      'Sinus bradycardia with hyperacute peaked T waves diagnostic of severe hyperkalaemia',
      'Polymorphic ventricular tachycardia (torsades de pointes)',
      'Complete heart block with regular junctional escape rhythm',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The tracing shows an irregularly irregular rhythm without discrete P waves (atrial fibrillation) accompanied by non-specific ST-T repolarisation changes, without regional convex ST-segment elevation meeting STEMI criteria.',
    incorrectOptionExplanations: {
      '0': 'Correct: AF with non-specific ST-T changes requires integration with symptoms, serial ECGs, and troponins rather than reflex STEMI activation.',
      '1': 'There is no regional contiguous ST elevation with reciprocal depression meeting STEMI criteria, and serial hs-cTnI is flat and normal.',
      '2': 'The rhythm is AF, not sinus bradycardia, and lacks diffuse tall tented hyperkalaemic T waves.',
      '3': 'The QRS complexes are not polymorphic undulating ventricular tachycardia.',
      '4': 'Complete heart block produces regular escape RR intervals with dissociated P waves.',
    },
    pathophysiology:
      'Non-specific ST-T changes in AF frequently reflect rate-related repolarisation heterogeneity, ventricular hypertrophy, digoxin effect, electrolyte shifts, or chronic subendocardial stress.',
    clinicalManagementImplications:
      'Always evaluate non-specific ST-T changes dynamically with prior ECG comparison, electrolyte check, medication review, and transthoracic echocardiography.',
    examinationPearl:
      'Mild non-specific ST-T changes during AF do not equate to acute epicardial coronary occlusion when symptoms are absent and serial hs-cTn is flat.',
    commonExaminationTrap:
      'Activating emergency cath-lab STEMI protocols for chronic non-specific ST-T flattening in AF without dynamic ischaemic features.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 110,
    guidelineIds: [
      { id: 'esc-2024-af', section: 'Diagnostic evaluation in AF' },
      { id: 'esc-2023-acs', section: 'Differential diagnosis of ST-T abnormalities' },
    ],
    structuredInterpretationOverrides: {
      rhythm: 'Atrial fibrillation.',
      stSegmentAbnormalities: 'Non-specific ST-T repolarisation abnormalities (verify exact J-point deviation on trace).',
      finalInterpretation: 'Atrial fibrillation with non-specific ST-T changes.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_004_b',
    link: LINK_004,
    ecgDomain: 'measurement',
    title: 'ST-Segment Deviation Measurement Relative to TP/PR Baseline in AF (Template)',
    scenarioBody:
      'When evaluating subtle ST-segment changes on this 12-lead ECG in atrial fibrillation, use the digital voltage calipers to quantify J-point / ST deviation. Which reference baseline and calibration convention is mandatory?',
    patientDemographics: '73-year-old male with AF (simulated vignette)',
    medicalHistory: 'Persistent AF undergoing baseline repolarisation documentation.',
    clinicalExamination: 'Stable haemodynamics, no chest pain.',
    investigations: [],
    options: [
      'Measure J-point (or J+60–80 ms) vertical voltage relative to the isoelectric TP segment (or end-QRS/PR junction when TP is obscured) where 0.10 mV = 1 mm at 10 mm/mV gain',
      'Measure ST deviation relative to the peak of the preceding R wave',
      'At 10 mm/mV gain, 0.10 mV corresponds to one 5 mm large square',
      'Always double the measured ST deviation whenever atrial fibrillation is present',
      'Use the T-wave peak as the zero-voltage baseline reference',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Standardised ST-segment amplitude measurement compares the J-point against the TP isoelectric baseline (falling back to the QRS-onset junction during fibrillatory baseline). At standard 10 mm/mV calibration, 1 small square (1 mm) equals 0.10 mV.',
    incorrectOptionExplanations: {
      '0': 'Correct: TP/QRS-onset isoelectric reference with 1 mm = 0.10 mV at 10 mm/mV standard gain.',
      '1': 'The R-wave peak is not an isoelectric baseline.',
      '2': 'One 5 mm large square equals 0.50 mV (not 0.10 mV) at 10 mm/mV calibration.',
      '3': 'AF does not alter standard millivolt calibration thresholds.',
      '4': 'The T wave represents active ventricular repolarisation, not electrical baseline.',
    },
    pathophysiology:
      'Because AF eliminates normal PR segments and introduces fibrillatory baseline oscillations, consistent baseline selection across multiple beats prevents artefactual ST error.',
    clinicalManagementImplications:
      'Confirm calibration gain (10 mm/mV) before applying ≥0.10 mV (1 mm) ischaemic criteria.',
    examinationPearl:
      'Automated grading of exact ST deviation on this authentic recording requires specialist caliper reference confirmation.',
    commonExaminationTrap:
      'Misreading 20 mm/mV doubled gain as significant ST elevation or depression.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 120,
    guidelineIds: [{ id: 'esc-2023-acs', section: 'ECG criteria and calibration' }],
    structuredInterpretationOverrides: {
      stSegmentAbnormalities: 'Requires specialist J-point measurement (mV) on calibrated trace.',
      finalInterpretation: 'AF with non-specific ST-T changes — awaiting specialist ST deviation reference.',
    },
    measurementChallenge: {
      parameter: 'st_deviation',
      unit: 'mV',
      targetLead: 'V5',
      referenceValue: null,
      toleranceAbs: 0.05,
      specialistReferenceValidated: false,
      instruction:
        'Measure ST-segment deviation at the J-point in lead V5 relative to the isoelectric baseline (mV, signed).',
      clinicalInterpretationGuidance:
        'At standard 10 mm/mV gain, 0.05 mV = 0.5 mm and 0.10 mV = 1.0 mm. Horizontal or downsloping depression ≥0.05 mV in two contiguous leads warrants ischaemic evaluation in the appropriate clinical setting.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_004_c',
    link: LINK_004,
    ecgDomain: 'management',
    title: 'Antiarrhythmic Drug Safety in AF with Suspected Structural / Ischaemic Heart Disease',
    scenarioBody:
      'A 71-year-old man with symptomatic paroxysmal atrial fibrillation (ECG shown) also has prior NSTEMI with mild inferolateral hypokinesia (LVEF 44%). He remains symptomatic despite bisoprolol 5 mg daily and is fully anticoagulated on apixaban. Which antiarrhythmic drug is CONTRAINDICATED for rhythm control in this patient?',
    patientDemographics: '71-year-old male with AF and ischaemic heart disease (simulated vignette)',
    medicalHistory: 'Prior NSTEMI 18 months ago, LVEF 44%, persistent exertional palpitations.',
    clinicalExamination: 'BP 126/76 mmHg, irregular pulse, no pulmonary congestion.',
    investigations: [
      { parameter: 'LVEF (TTE)', siValue: '44%', referenceRange: '≥55%', flag: 'Low' },
    ],
    options: [
      'Flecainide (Class IC sodium-channel blocker)',
      'Amiodarone (Class III antiarrhythmic)',
      'Bisoprolol (beta-blocker for rate control)',
      'Apixaban (Factor Xa inhibitor)',
      'Catheter ablation (pulmonary vein isolation) after shared decision-making',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Class IC antiarrhythmic agents (flecainide and propafenone) are strictly contraindicated (Class III Harm) in patients with ischaemic heart disease, prior myocardial infarction, or significant structural/LV systolic dysfunction due to proarrhythmic mortality risk demonstrated in CAST.',
    incorrectOptionExplanations: {
      '0': 'Correct: flecainide is contraindicated in ischaemic heart disease and LV systolic dysfunction.',
      '1': 'Amiodarone is the safest pharmacological rhythm-control agent in structural heart disease / HFmrEF.',
      '2': 'Beta-blockers are first-line rate-control and post-MI/HF therapy.',
      '3': 'DOAC anticoagulation is strongly indicated for stroke prevention.',
      '4': 'Catheter ablation is a guideline-supported option for symptomatic AF refractory to drug therapy or in HF.',
    },
    pathophysiology:
      'In scarred or ischaemic myocardium, slow-offset sodium channel blockade slows conduction further and facilitates stable re-entrant VT/VF.',
    clinicalManagementImplications:
      'Always exclude coronary artery disease and LV structural disease before initiating flecainide or propafenone.',
    examinationPearl:
      'Remember the AF antiarrhythmic safety rule: Class IC (flecainide/propafenone) = structurally normal hearts ONLY.',
    commonExaminationTrap:
      'Selecting flecainide "pill-in-the-pocket" for a patient with prior MI or LVEF <50%.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [
      { id: 'esc-2024-af', section: 'Long-term antiarrhythmic drug selection' },
      { id: 'acc-aha-2023-af', section: 'Class IC contraindications in structural heart disease' },
    ],
    guidelineComparisonId: 'cmp-af-anticoagulation',
    structuredInterpretationOverrides: {
      rhythm: 'Atrial fibrillation with non-specific repolarisation changes.',
      nextManagementStep: 'Avoid Class IC antiarrhythmics; consider catheter ablation or amiodarone alongside GDMT.',
    },
  }),

  // RECORDING 005 — ATRIAL FLUTTER
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_005_a',
    link: LINK_005,
    ecgDomain: 'diagnosis',
    title: 'Typical Atrial Flutter — Sawtooth Atrial Activity & Conduction Ratio Recognition',
    scenarioBody:
      'A 66-year-old man with COPD presents with persistent rapid palpitations and reduced exercise tolerance. Review the inferior leads (II, III, aVF) and lead V1 carefully. What is the most likely rhythm diagnosis?',
    patientDemographics: '66-year-old male with COPD (simulated vignette)',
    medicalHistory: 'Moderate COPD, hypertension; no prior catheter ablation.',
    clinicalExamination: 'BP 132/80 mmHg, mild wheeze, no chest pain.',
    investigations: [],
    options: [
      'Typical cavotricuspid isthmus-dependent atrial flutter',
      'Sinus tachycardia with right atrial enlargement',
      'Atrial fibrillation with complete AV block',
      'Accelerated idioventricular rhythm',
      'Sinoatrial exit block type II',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The tracing shows continuous, organised sawtooth atrial flutter waves without an isoelectric baseline in the inferior leads (typically negative in II/III/aVF and upright in V1 for counterclockwise CTI-dependent flutter), characteristic of typical atrial flutter.',
    incorrectOptionExplanations: {
      '0': 'Correct: organised macro-re-entrant sawtooth flutter waves across inferior leads define typical atrial flutter.',
      '1': 'Sinus tachycardia displays discrete upright P waves separated by a flat isoelectric baseline.',
      '2': 'AF lacks organised uniform flutter waves, and complete AV block produces a slow regular escape rhythm.',
      '3': 'AIVR is a wide-complex ventricular rhythm at 50–110 bpm with AV dissociation.',
      '4': 'Sinoatrial exit block causes pauses that are multiples of the sinus PP interval.',
    },
    pathophysiology:
      'Typical atrial flutter is a macro-re-entrant circuit in the right atrium revolving around the tricuspid annulus, obligatorily traversing the cavotricuspid isthmus at ~250–300 bpm.',
    clinicalManagementImplications:
      'Always suspect 2:1 atrial flutter in any regular narrow-complex tachycardia near 150 bpm; vagal manoeuvres or adenosine transiently unmask flutter waves.',
    examinationPearl:
      'Counterclockwise CTI-dependent flutter = negative sawtooth in II/III/aVF and positive flutter waves in V1.',
    commonExaminationTrap:
      'Misdiagnosing 2:1 atrial flutter as sinus tachycardia because alternate flutter waves are buried in the QRS or T wave.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Macro-re-entrant atrial arrhythmias / CTI flutter' },
      { id: 'acc-aha-hrs-2015-svt', section: 'Atrial flutter diagnosis' },
    ],
    structuredInterpretationOverrides: {
      rhythm: 'Atrial flutter (organised flutter waves; verify AV conduction ratio on trace).',
      pWaveMorphology: 'Sawtooth flutter waves replacing normal sinus P waves.',
      prInterval: 'Not applicable (atrial flutter).',
      finalInterpretation: 'Typical atrial flutter (verify ventricular rate and occasional ectopy on trace).',
      differentialDiagnoses: 'Typical CTI-dependent atrial flutter; atypical left atrial flutter; focal atrial tachycardia.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_005_b',
    link: LINK_005,
    ecgDomain: 'measurement',
    title: 'Atrial Flutter — RR Interval & Conduction Ratio Caliper Assessment (Template)',
    scenarioBody:
      'Use the digital calipers on the rhythm strip to measure consecutive RR intervals and inspect the flutter-to-QRS relationship on this authentic recording. Why is assessing both atrial cycle length (F–F) and ventricular RR interval clinically critical in atrial flutter?',
    patientDemographics: '66-year-old male with atrial flutter (simulated vignette)',
    medicalHistory: 'Recurrent symptomatic atrial flutter; considering Class IC vs ablation.',
    clinicalExamination: 'BP 128/78 mmHg, stable.',
    investigations: [],
    options: [
      'Slowing the atrial flutter rate (prolonging F–F) with a Class IC drug without AV nodal blockade can precipitate dangerous 1:1 AV conduction (~200–240 bpm)',
      'Measuring RR interval alone guarantees exclusion of 1:1 flutter risk during flecainide monotherapy',
      'Atrial flutter always conducts strictly 4:1 regardless of sympathetic tone',
      'RR interval in atrial flutter is unrelated to AV nodal refractoriness',
      'A flutter cycle length of 200 ms corresponds to an atrial rate of 150 bpm',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Typical atrial flutter has an atrial cycle length near 200 ms (~300 bpm), normally filtered 2:1 or 3:1 by the AV node. Administering a Class IC agent without concurrent AV nodal blockade slows the atrial rate to ~200–220 bpm (F–F ~270–300 ms), permitting rapid 1:1 AV conduction with haemodynamic collapse.',
    incorrectOptionExplanations: {
      '0': 'Correct: Class IC monotherapy can paradoxically accelerate ventricular rate via 1:1 flutter conduction.',
      '1': 'Baseline RR interval does not protect against drug-induced 1:1 flutter conduction.',
      '2': 'Conduction ratio varies dynamically with autonomic tone (2:1, 3:1, 4:1, or variable).',
      '3': 'AV nodal refractory period directly governs the ventricular RR interval in atrial flutter.',
      '4': 'Cycle length 200 ms equals 60,000 / 200 = 300 bpm (not 150 bpm).',
    },
    pathophysiology:
      'AV nodal Wenckebach cycle length is typically ~300 ms; slowing atrial flutter into that conduction window unlocks 1:1 ventricular capture.',
    clinicalManagementImplications:
      'Always co-prescribe an AV nodal blocker if Class IC therapy is used in structurally normal AF, and prefer CTI ablation for typical flutter.',
    examinationPearl:
      'Atrial cycle length 200 ms = 300 bpm; specialist reference RR measurement is required before numerical grading is enabled.',
    commonExaminationTrap:
      'Prescribing flecainide alone for atrial flutter and provoking wide-complex 1:1 flutter mimicking VT.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 120,
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Pharmacological pitfalls in atrial flutter' }],
    structuredInterpretationOverrides: {
      heartRate: 'Requires specialist RR interval and conduction ratio measurement on calibrated trace.',
      finalInterpretation: 'Atrial flutter — awaiting specialist reference RR measurement.',
    },
    measurementChallenge: {
      parameter: 'rr_interval',
      unit: 'ms',
      targetLead: 'II',
      referenceValue: null,
      toleranceAbs: 20,
      specialistReferenceValidated: false,
      instruction:
        'Measure a dominant conducted RR interval on the lead II rhythm strip using the digital calipers (ms).',
      clinicalInterpretationGuidance:
        'Compare ventricular RR interval against the flutter F–F cycle length (~200 ms for 300 bpm typical flutter) to determine conduction ratio.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_005_c',
    link: LINK_005,
    ecgDomain: 'management',
    title: 'Definitive Management & Anticoagulation of Typical Cavotricuspid Isthmus Atrial Flutter',
    scenarioBody:
      'A 67-year-old man with hypertension and diabetes (CHA2DS2-VA = 3) has symptomatic recurrent typical cavotricuspid isthmus-dependent atrial flutter (ECG shown). Rate control with metoprolol has been inadequate. What is the most appropriate definitive long-term management strategy?',
    patientDemographics: '67-year-old male with recurrent symptomatic typical atrial flutter (simulated vignette)',
    medicalHistory: 'Hypertension, type 2 diabetes; LVEF 55%; recurrent hospitalisations for symptomatic flutter.',
    clinicalExamination: 'BP 134/82 mmHg, stable, euvolaemic.',
    investigations: [
      { parameter: 'LVEF (TTE)', siValue: '55%', referenceRange: '≥55%', flag: 'Normal' },
    ],
    options: [
      'Offer cavotricuspid isthmus catheter ablation (Class I) AND maintain long-term oral anticoagulation based on stroke risk score',
      'Perform CTI catheter ablation and discontinue all anticoagulation immediately post-procedure because flutter is cured',
      'Prescribe flecainide monotherapy without AV nodal blockade as first-line rhythm control',
      'Withhold anticoagulation because atrial flutter carries zero thromboembolic risk compared with atrial fibrillation',
      'Implant a dual-chamber permanent pacemaker as first-line therapy for atrial flutter',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both ESC 2019 SVT and ACC/AHA/HRS 2015 SVT guidelines give a Class I recommendation for CTI catheter ablation in symptomatic recurrent typical atrial flutter (>90–95% acute success). Stroke prevention anticoagulation follows the SAME risk-score thresholds as AF—and continues post-ablation in elevated-risk patients because subsequent AF occurs frequently.',
    incorrectOptionExplanations: {
      '0': 'Correct: CTI ablation is first-line definitive rhythm therapy (Class I), while long-term anticoagulation remains guided by CHA2DS2-VA/VASc.',
      '1': 'Stopping anticoagulation solely due to successful CTI ablation is unsafe in high stroke-risk patients due to high incidence of coexisting/incident AF.',
      '2': 'Class IC monotherapy risks dangerous 1:1 AV conduction in atrial flutter.',
      '3': 'Atrial flutter carries significant thromboembolic risk and uses the identical anticoagulation threshold as AF.',
      '4': 'Pacing does not treat atrial flutter unless symptomatic bradycardia or AV node ablation is required.',
    },
    pathophysiology:
      'Linear bidirectional block across the cavotricuspid isthmus interrupts typical flutter permanently, but underlying atrial myopathy still predisposes to AF and LAA thromboembolism.',
    clinicalManagementImplications:
      'Counsel patients undergoing CTI ablation that anticoagulation is governed by thromboembolic risk profile rather than apparent freedom from flutter.',
    examinationPearl:
      'Typical CTI atrial flutter: Class I for catheter ablation; identical anticoagulation rules as AF.',
    commonExaminationTrap:
      'Stopping DOAC therapy immediately after successful atrial flutter ablation in a patient with CHA2DS2-VA ≥2.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'CTI ablation and anticoagulation in atrial flutter' },
      { id: 'acc-aha-hrs-2015-svt', section: 'Catheter ablation of typical atrial flutter' },
      { id: 'esc-2024-af', section: 'Thromboembolic risk in flutter and AF' },
    ],
    guidelineComparisonId: 'cmp-svt-ablation',
    structuredInterpretationOverrides: {
      rhythm: 'Typical cavotricuspid isthmus-dependent atrial flutter.',
      nextManagementStep: 'CTI catheter ablation (Class I) plus guideline-directed DOAC anticoagulation.',
    },
  }),
];
