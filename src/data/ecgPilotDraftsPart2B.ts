import type { CardiologyEcgQuestionRecord } from '../types/ecg.ts';
import { buildPilotEcgQuestion, type PilotRecordingLink } from './ecgPilotDraftsHelpers.ts';

const LINK_016: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_016',
  caseCode: 'ECG-P3B-016',
  opaqueAssetId: 'ecg_a841308b61f6d',
  ecgCategory: 'Myocardial infarction / ischaemic abnormality',
  category: 'Acute coronary syndromes',
  subcategory: 'Inferior Myocardial Infarction & Right Ventricular Involvement',
};

const LINK_017: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_017',
  caseCode: 'ECG-P3B-017',
  opaqueAssetId: 'ecg_a2e72b3a8d6d0',
  ecgCategory: 'Myocardial infarction / ischaemic abnormality',
  category: 'Heart failure',
  subcategory: 'Multiterritory Prior MI, LV Aneurysm & Primary Prevention ICD',
};

const LINK_018: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_018',
  caseCode: 'ECG-P3B-018',
  opaqueAssetId: 'ecg_a08a652858417',
  ecgCategory: 'Myocardial infarction / ischaemic abnormality',
  category: 'Acute coronary syndromes',
  subcategory: 'Non-Specific ST-T Abnormalities & NSTE-ACS Risk Stratification',
};

const LINK_019: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_019',
  caseCode: 'ECG-P3B-019',
  opaqueAssetId: 'ecg_a9c7816d52f3c',
  ecgCategory: 'Ventricular hypertrophy or structural abnormality',
  category: 'Hypertension',
  subcategory: 'Left Ventricular Hypertrophy & Hypertension Target Organ Damage',
};

const LINK_020: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_020',
  caseCode: 'ECG-P3B-020',
  opaqueAssetId: 'ecg_ad7b529fe0de8',
  ecgCategory: 'Ventricular hypertrophy or structural abnormality',
  category: 'Pulmonary hypertension',
  subcategory: 'Right Ventricular Hypertrophy, Right Atrial Enlargement & PH Workup',
};

export const ECG_PILOT_DRAFTS_PART2B: CardiologyEcgQuestionRecord[] = [
  // RECORDING 016 — INFERIOR MI
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_016_a',
    link: LINK_016,
    ecgDomain: 'diagnosis',
    title: 'Inferior Myocardial Infarction — Culprit Differentiation (RCA vs LCx) & Reciprocal Changes',
    scenarioBody:
      'A 65-year-old man presents with acute epigastric discomfort, nausea, and diaphoresis. Review leads II, III, aVF, and the high lateral leads (I, aVL) carefully. In acute inferior ST-elevation MI, which ECG combination most strongly localises the culprit lesion to the RIGHT coronary artery (RCA) rather than the left circumflex artery (LCx)?',
    patientDemographics: '65-year-old male presenting with inferior ischaemic symptoms (simulated vignette)',
    medicalHistory: 'Hypertension, type 2 diabetes; acute nausea and substernal/epigastric discomfort.',
    clinicalExamination: 'BP 98/64 mmHg, clear lungs, elevated JVP with Kussmaul sign.',
    investigations: [],
    options: [
      'ST elevation greater in lead III than lead II (STE III > II), reciprocal ST depression in lead I and aVL (aVL > I), and ST elevation in V1 or right-sided lead V4R',
      'ST elevation greater in lead II than lead III with concordant ST elevation in leads I and aVL',
      'Isolated ST elevation in leads V5–V6 with zero inferior lead changes',
      'Absence of any reciprocal ST depression in lead aVL',
      'Tall peaked upright T waves exclusively in lead aVR',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Because lead III (+120°) points rightward and inferiorly toward the right coronary artery territory whereas lead II (+60°) points leftward/inferiorly toward the LCx territory, STE III > STE II combined with reciprocal ST depression in lead aVL (>lead I) and V1/V4R elevation strongly predicts a proximal/mid RCA culprit (~90% specificity).',
    incorrectOptionExplanations: {
      '0': 'Correct: STE III > II + reciprocal STD in I/aVL + V1/V4R STE localises cleanly to the RCA.',
      '1': 'STE II ≥ III with isoelectric/elevated ST in I, aVL, V5–V6 favours left circumflex (LCx) occlusion.',
      '2': 'Isolated V5–V6 elevation indicates lateral wall involvement.',
      '3': 'Reciprocal ST depression in aVL is one of the earliest, most sensitive reciprocal hallmarks of acute inferior occlusion.',
      '4': 'aVR T-wave elevation does not differentiate RCA from LCx inferior occlusion.',
    },
    pathophysiology:
      'The injury vector in RCA occlusion points inferiorly and to the right (toward lead III and away from aVL), whereas LCx occlusion directs the vector inferiorly and leftward/posteriorly (toward lead II, V5–V6).',
    clinicalManagementImplications:
      'Anticipating a proximal RCA culprit immediately alerts the team to screen for right ventricular infarction (V3R–V4R) and transient vagal/AV nodal conduction block.',
    examinationPearl:
      'STE in III > II + reciprocal STD in aVL = RCA until proven otherwise; always record V3R–V4R and V7–V9 immediately.',
    commonExaminationTrap:
      'Missing reciprocal ST depression in lead aVL, which often appears BEFORE overt inferior ST elevation reaches 1 mm.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Inferior MI, RV and posterior leads' },
      { id: 'acc-aha-2025-acs', section: 'Culprit localisation in inferior STEMI' },
    ],
    structuredInterpretationOverrides: {
      stSegmentAbnormalities: 'Inferior MI pattern (II, III, aVF) with reciprocal/associated ST-T changes (verify on trace).',
      finalInterpretation: 'Inferior myocardial infarction pattern (check V3R–V4R and V7–V9 acutely).',
      differentialDiagnoses: 'Acute inferior MI (RCA vs LCx); prior inferior MI; pericarditis (lacks reciprocal STD in aVL).',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_016_b',
    link: LINK_016,
    ecgDomain: 'measurement',
    title: 'Inferior MI — Quantifying Inferior vs Reciprocal ST Deviation (Template)',
    scenarioBody:
      'Use the digital voltage calipers on this authentic inferior MI recording to measure J-point ST deviation in lead III (and compare against lead II and lead aVL). Why is recording supplementary leads V3R–V4R and V7–V9 clinically mandatory in inferior ACS, and what J-point elevation cutoff applies to those supplementary leads?',
    patientDemographics: '65-year-old male with inferior ACS (simulated vignette)',
    medicalHistory: 'Acute inferior MI evaluation.',
    clinicalExamination: 'Hypotensive with clear lungs and raised JVP.',
    investigations: [],
    options: [
      'Supplementary right-sided (V3R–V4R) and posterior (V7–V9) leads use a lower diagnostic J-point elevation cutoff of ≥0.05 mV (0.5 mm) — or ≥0.10 mV in men <40 years for V7–V9 — because chest-wall distance attenuates voltage',
      'Right-sided leads V3R–V4R require ≥0.40 mV (4.0 mm) ST elevation to diagnose RV infarction',
      'Posterior leads V7–V9 are unnecessary whenever V1–V3 show ST depression',
      'Lead III ST elevation must exceed 0.30 mV before inferior STEMI is considered',
      'Reciprocal ST depression in aVL invalidates an inferior STEMI diagnosis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Under the Universal Definition of MI and ESC 2023 / ACC-AHA 2025 ACS guidelines, V3R–V4R (RV infarction) and V7–V9 (posterior MI) use a diagnostic J-point cutoff of ≥0.5 mm (0.05 mV) (≥1.0 mm in men <40 years for V7–V9) due to greater distance from the epicardium and lower surface voltage.',
    incorrectOptionExplanations: {
      '0': 'Correct: ≥0.05 mV (0.5 mm) is the standard J-point cutoff in V3R–V4R and V7–V9.',
      '1': 'Waiting for 4 mm in V4R would miss virtually all acute RV infarctions.',
      '2': 'ST depression in V1–V3 is the exact trigger to record posterior leads V7–V9 to confirm posterior STEMI.',
      '3': 'Standard inferior limb leads use ≥0.10 mV (1.0 mm) in ≥2 contiguous leads.',
      '4': 'Reciprocal ST depression in aVL strongly CONFIRMS acute epicardial inferior coronary occlusion (helping exclude pericarditis).',
    },
    pathophysiology:
      'Thin right ventricular myocardium and posterior thoracic distance reduce recorded surface ST-segment voltage in V3R–V4R and V7–V9.',
    clinicalManagementImplications:
      'Obtain V3R–V4R early in inferior STEMI because RV ST elevation is often transient and resolves within hours.',
    examinationPearl:
      'Specialist caliper validation of exact inferior ST deviation on this authentic recording is required before automated numerical grading.',
    commonExaminationTrap:
      'Applying the 2.0 mm V2–V3 threshold to posterior leads V7–V9 or right-sided lead V4R.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [{ id: 'esc-2023-acs', section: 'Right ventricular and posterior lead cutoffs' }],
    structuredInterpretationOverrides: {
      stSegmentAbnormalities: 'Requires specialist J-point measurement (mV) in leads III, II, aVF, and aVL.',
      finalInterpretation: 'Inferior MI pattern — awaiting specialist ST deviation reference validation.',
    },
    measurementChallenge: {
      parameter: 'st_deviation',
      unit: 'mV',
      targetLead: 'III',
      referenceValue: null,
      toleranceAbs: 0.05,
      specialistReferenceValidated: false,
      instruction:
        'Measure J-point ST deviation in lead III relative to the TP/PR baseline using the digital calipers (mV, signed).',
      clinicalInterpretationGuidance:
        'Standard inferior limb lead threshold is ≥0.10 mV (1 mm) in ≥2 contiguous leads; V3R–V4R and V7–V9 use ≥0.05 mV (0.5 mm).',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_016_c',
    link: LINK_016,
    ecgDomain: 'management',
    title: 'Haemodynamic Management & Nitrate Contraindication in Acute Inferior + RV Infarction',
    scenarioBody:
      'A 65-year-old man with acute inferior STEMI has hypotension (BP 84/52 mmHg), elevated JVP (+10 cm H2O) with Kussmaul sign, clear lung fields on auscultation, and 1.2 mm ST elevation in lead V4R. Urgent primary PCI cath lab activation is underway. Which immediate pharmacologic/haemodynamic error MUST be avoided?',
    patientDemographics: '65-year-old male with acute inferior + RV STEMI (simulated vignette)',
    medicalHistory: 'Acute proximal RCA occlusion with RV involvement.',
    clinicalExamination: 'BP 84/52 mmHg, HR 62 bpm, raised JVP, clear lungs bilaterally.',
    investigations: [],
    options: [
      'Avoid sublingual/IV nitrates and aggressive loop diuretics (which catastrophically collapse RV preload); administer cautious isotonic fluid boluses while expediting primary PCI',
      'Administer high-dose IV glyceryl trinitrate and 80 mg IV furosemide immediately to lower the raised JVP',
      'Give immediate high-dose IV metoprolol to slow heart rate below 45 bpm',
      'Delay primary PCI for 24 hours until RV function recovers spontaneously',
      'Administer IV verapamil to improve right ventricular compliance',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The classic clinical triad of acute right ventricular infarction—hypotension, elevated JVP, and CLEAR lung fields—signifies a strictly preload-dependent right ventricle. Venodilators (nitrates, morphine) and loop diuretics slash RV filling pressures and precipitate severe cardiogenic shock. Management prioritises cautious IV crystalloid loading (if no pulmonary congestion), preserving AV synchrony/heart rate, inotropic support if needed, and urgent primary PCI.',
    incorrectOptionExplanations: {
      '0': 'Correct: nitrates and diuretics are contraindicated in RV infarction hypotension; maintain preload and perform urgent primary PCI.',
      '1': 'Both nitrates and furosemide reduce RV preload and cause profound circulatory collapse in RV infarction.',
      '2': 'IV beta-blockers worsen hypotension and risk high-grade AV block in acute inferior/RV MI.',
      '3': 'Urgent reperfusion of the proximal RCA is the definitive therapy that restores RV contractility.',
      '4': 'Non-DHP CCBs depress contractility and AV nodal conduction dangerously in acute RV STEMI.',
    },
    pathophysiology:
      'Ischaemic RV free wall akinesis depends on high right atrial filling pressure and intact atrial kick to push blood passively across the pulmonary vascular bed to the LV.',
    clinicalManagementImplications:
      'Always check V3R–V4R BEFORE giving nitrates or diuretics to any patient with acute inferior MI.',
    examinationPearl:
      'Inferior STEMI + hypotension + raised JVP + clear lungs = RV infarction → NO nitrates, NO diuretics, cautious fluid bolus + urgent PCI.',
    commonExaminationTrap:
      'Treating the elevated JVP in RV infarction with IV furosemide as if it were left ventricular pulmonary oedema.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Right ventricular myocardial infarction management' },
      { id: 'acc-aha-2025-acs', section: 'Complications of inferior STEMI / RV infarction' },
    ],
    guidelineComparisonId: 'cmp-acs-management',
    structuredInterpretationOverrides: {
      finalInterpretation: 'Inferior MI with acute RV involvement (per V4R).',
      nextManagementStep: 'Avoid nitrates/diuretics; give cautious IV fluid bolus, preserve sinus rhythm/AV synchrony, expedite primary PCI.',
    },
  }),

  // RECORDING 017 — ANTEROLATERAL + INFERIOR MI + LAFB + PVC (ANEUR:50)
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_017_a',
    link: LINK_017,
    ecgDomain: 'diagnosis',
    title: 'Multiterritory Prior MI with Persistent ST Elevation — LV Aneurysm vs Acute Re-Infarction',
    scenarioBody:
      'A 70-year-old man who sustained an extensive anterior MI 14 months ago attends heart failure clinic completely free of chest pain. Review the pathological Q waves, precordial ST-T morphology, axis, and ectopy across all 12 leads. Which bedside ECG and clinical approach best distinguishes chronic post-MI left ventricular aneurysm from acute recurrent STEMI?',
    patientDemographics: '70-year-old male with chronic ischaemic HFrEF (simulated vignette)',
    medicalHistory: 'Extensive anterior MI 14 months ago; no chest pain; baseline stable ECG.',
    clinicalExamination: 'BP 112/70 mmHg, displaced diffuse apical impulse, clear lungs.',
    investigations: [
      { parameter: 'High-Sensitivity Troponin I (0h / 2h)', siValue: '14 ng/L → 14 ng/L (flat)', referenceRange: '<19 ng/L', flag: 'Normal' },
    ],
    options: [
      'Compare with prior baseline ECGs: chronic LV aneurysm shows well-formed deep QS waves with persistent stable coving ST elevation, shallow/inverted T waves (T/QRS ratio typically low), absent dynamic evolution, and flat serial troponins',
      'Persistent ST elevation >2 weeks after anterior MI always mandates immediate thrombolysis regardless of symptoms',
      'Presence of pathological Q waves permanently rules out a left ventricular aneurysm',
      'Acute re-infarction is excluded solely by the presence of a single PVC',
      'Left ventricular aneurysm never coexists with left anterior fascicular block',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Chronic dyskinetic post-infarct LV aneurysm classically produces deep established QS waves across anterior/anterolateral leads with persistent, non-evolving ST-segment elevation and relatively low T-wave amplitude (Smith T/QRS rule: mean T-to-QRS ratio <0.36 favours chronic LV aneurysm over acute anterior STEMI). Comparing against prior ECGs, serial flat hs-cTn, and bedside TTE (showing thin dyskinetic scarred apex) confirms the diagnosis.',
    incorrectOptionExplanations: {
      '0': 'Correct: stable comparison ECG, deep QS waves, modest T/QRS amplitude ratio, absence of dynamic changes, and flat troponins differentiate LV aneurysm from acute re-infarction.',
      '1': 'Thrombolysing chronic scar/aneurysm exposes the patient to catastrophic bleeding with zero benefit.',
      '2': 'Deep transmural QS waves are a hallmark of post-MI scar and LV aneurysm.',
      '3': 'PVCs occur in both chronic scar and acute ischaemia.',
      '4': 'Extensive LAD infarction commonly damages the left anterior fascicle, causing coexisting LAFB.',
    },
    pathophysiology:
      'Transmural fibrotic scarring creates mechanical dyskinesis and persistent diastolic injury current gradients at the scar border, producing chronic fixed ST elevation.',
    clinicalManagementImplications:
      'Screen post-anterior-MI LV aneurysms with contrast TTE/CMR for LV apical thrombus (which warrants anticoagulation) and evaluate LV systolic function for ICD eligibility.',
    examinationPearl:
      'In anterior QS complexes with ST elevation: tall upright hyperacute T waves (sum T / sum QRS >0.36) favour acute STEMI, whereas stable low/inverted T waves matching prior ECGs favour chronic LV aneurysm.',
    commonExaminationTrap:
      'Triggering inappropriate emergency fibrinolysis for chronic unchanged LV aneurysm ST elevation without checking symptoms or prior ECGs.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 125,
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Differential diagnosis of persistent ST elevation' },
      { id: 'esc-2023-hf-update', section: 'Chronic ischaemic HFrEF assessment' },
    ],
    structuredInterpretationOverrides: {
      qrsMorphology: 'Multiterritory pathological Q waves (anterolateral + inferior) with LAFB and intermittent PVC.',
      finalInterpretation: 'Multiterritory myocardial infarction pattern with LAFB and PVC (correlate with prior ECG and TTE for LV aneurysm).',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_017_b',
    link: LINK_017,
    ecgDomain: 'measurement',
    title: 'Post-MI Scar & Repolarisation — Caliper QT Interval Assessment Before Antiarrhythmics (Template)',
    scenarioBody:
      'Before optimising pharmacotherapy in this patient with extensive prior multiterritory MI and PVCs, use the digital calipers to measure the uncorrected QT interval on this authentic recording. Why is baseline QT/QTc measurement essential in patients with ischaemic HFrEF?',
    patientDemographics: '70-year-old male with ischaemic cardiomyopathy (simulated vignette)',
    medicalHistory: 'Extensive prior MI, LVEF 30%, intermittent PVCs.',
    clinicalExamination: 'Stable outpatient.',
    investigations: [],
    options: [
      'Myocardial scar and heart failure downregulate repolarising K+ channels (reduced repolarisation reserve), amplifying torsades de pointes risk if QT-prolonging drugs (e.g., sotalol, dofetilide, amiodarone, macrolides) or hypokalaemia occur',
      'Prior myocardial infarction permanently protects against drug-induced torsades de pointes',
      'QT interval is measured from P-wave onset to the J-point',
      'Heart rate has zero effect on the uncorrected QT interval',
      'Uncorrected QT interval >600 ms is benign in ischaemic HFrEF',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Heart failure and healed infarct zones exhibit electrical remodelling with reduced IKr/IKs repolarisation reserve. Accurate baseline QT/QTc documentation and strict potassium/magnesium maintenance prevent drug-induced torsades de pointes when starting Class III agents or antibiotics.',
    incorrectOptionExplanations: {
      '0': 'Correct: impaired repolarisation reserve in ischaemic HFrEF heightens sensitivity to QT prolongation and TdP.',
      '1': 'Structural heart disease and HFrEF markedly INCREASE—not protect against—proarrhythmic TdP risk.',
      '2': 'QT is measured from earliest QRS onset to the end of the T wave (not P onset to J-point).',
      '3': 'Uncorrected QT varies inversely with heart rate (shortening at tachycardia, lengthening at bradycardia).',
      '4': 'QT/QTc ≥500 ms indicates high malignant ventricular arrhythmia risk.',
    },
    pathophysiology:
      'Downregulation of potassium currents and increased transmural dispersion of repolarisation in failing/scarred myocardium promote early afterdepolarisations and torsades de pointes.',
    clinicalManagementImplications:
      'Monitor serial QT/QTc after initiating amiodarone or sotalol and avoid unnecessary QT-prolonging co-medications.',
    examinationPearl:
      'Specialist caliper validation of exact QT interval on this authentic recording is required before automated numerical grading.',
    commonExaminationTrap:
      'Measuring QT inside a PVC beat rather than a conducted baseline sinus beat.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 120,
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'QT prolongation and repolarisation reserve in HFrEF' }],
    structuredInterpretationOverrides: {
      qtInterval: 'Requires specialist caliper measurement (ms) on conducted sinus beat.',
      finalInterpretation: 'Multiterritory MI + LAFB + PVC — awaiting specialist QT interval reference validation.',
    },
    measurementChallenge: {
      parameter: 'qt_interval',
      unit: 'ms',
      targetLead: 'V5',
      referenceValue: null,
      toleranceAbs: 20,
      specialistReferenceValidated: false,
      instruction:
        'Measure the uncorrected QT interval on a conducted baseline sinus beat (excluding PVCs) in lead V5 using the tangent method (ms).',
      clinicalInterpretationGuidance:
        'Avoid measuring QT on ectopic PVCs; combine with preceding RR interval to verify Fridericia/Bazett QTc.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_017_c',
    link: LINK_017,
    ecgDomain: 'management',
    title: 'Primary Prevention ICD Timing & Quadruple GDMT in Post-MI Ischaemic HFrEF',
    scenarioBody:
      'A 70-year-old man is 6 months post extensive anterior-lateral and inferior myocardial infarction (ECG shown, QRS 112 ms). Despite 4 months of maximally tolerated sacubitril/valsartan, bisoprolol, eplerenone, and empagliflozin, he remains NYHA Class II with persistent LVEF 29% on transthoracic echocardiography and expected good functional survival >1 year. What is the guideline-directed device recommendation?',
    patientDemographics: '70-year-old male 6 months post-MI with LVEF 29%, NYHA II, narrow QRS 112 ms (simulated vignette)',
    medicalHistory: 'MI 6 months ago, fully revascularised, 4 months optimised quadruple GDMT, LVEF 29%.',
    clinicalExamination: 'BP 114/70 mmHg, euvolaemic, NYHA Class II.',
    investigations: [
      { parameter: 'LVEF (TTE at 6 months)', siValue: '29%', referenceRange: '≥55%', flag: 'Low' },
    ],
    options: [
      'Recommend primary prevention ICD implantation (Class I Level A under both ESC 2022 VA/SCD and AHA/ACC/HRS 2017 VA/SCD guidelines) while continuing full quadruple GDMT',
      'Implant a CRT-D device despite narrow QRS 112 ms and no pacing indication',
      'Defer ICD implantation until he survives a sustained ventricular fibrillation cardiac arrest',
      'Implant a primary prevention ICD immediately at Day 5 post-MI before the 40-day waiting window',
      'Replace quadruple GDMT with digoxin and amiodarone instead of an ICD',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In ischaemic cardiomyopathy with persistent LVEF ≤35% and NYHA Class II–III symptoms despite ≥3 months of optimal GDMT and ≥40 days post-MI (or ≥90 days post-revascularisation in ACC/AHA), BOTH ESC 2022 VA/SCD and AHA/ACC/HRS 2017 VA/SCD guidelines assign Class I Level A to primary prevention ICD implantation (MADIT-II / SCD-HeFT). Because QRS is narrow (112 ms) without pacing need, CRT is NOT indicated (Class III Harm).',
    incorrectOptionExplanations: {
      '0': 'Correct: Class I Level A primary prevention ICD in chronic ischaemic HFrEF (LVEF ≤35%, ≥40 d post-MI, ≥3 mo GDMT, NYHA II–III) + continue quadruple GDMT.',
      '1': 'CRT in QRS <130 ms without bradycardia pacing indication increases mortality (EchoCRT — Class III Harm).',
      '2': 'Primary prevention ICD reduces all-cause mortality specifically before a fatal first arrest occurs.',
      '3': 'Routine ICD implantation <40 days post-MI showed no survival benefit (DINAMIT / IRIS — Class III).',
      '4': 'Amiodarone does not match ICD survival benefit in primary prevention (SCD-HeFT).',
    },
    pathophysiology:
      'Dense healed transmural infarct scar creates fixed re-entrant VT/VF circuits; an ICD terminates malignant ventricular arrhythmias rapidly while quadruple GDMT prevents progressive pump failure.',
    clinicalManagementImplications:
      'Verify both waiting intervals (≥40 days post-MI; ≥3 months optimised GDMT; ≥90 days post-CABG/PCI under ACC/AHA) and narrow vs wide QRS before selecting ICD vs CRT-D.',
    examinationPearl:
      'Primary prevention ICD in ischaemic HFrEF (LVEF ≤35%, NYHA II–III, ≥40 d post-MI, ≥3 mo GDMT) = Class I Level A in both ESC and ACC/AHA.',
    commonExaminationTrap:
      'Implanting an ICD within the first 40 days after acute MI or adding CRT when QRS is <130 ms.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 125,
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Primary prevention ICD in CAD (Class I)' },
      { id: 'aha-acc-hrs-2017-va-scd', section: 'Primary prevention ICD post-MI timing' },
      { id: 'esc-2023-hf-update', section: 'Quadruple GDMT in HFrEF' },
    ],
    guidelineComparisonId: 'cmp-icd-indications',
    trialReferenceIds: ['trial-dapa-hf', 'trial-paradigm-hf'],
    structuredInterpretationOverrides: {
      finalInterpretation: 'Multiterritory prior MI with persistent HFrEF (LVEF 29%) and narrow QRS.',
      nextManagementStep: 'Class I primary prevention ICD (non-CRT) alongside continued quadruple HFrEF GDMT.',
    },
  }),

  // RECORDING 018 — NON-SPECIFIC ST-T ABNORMALITY (NST_:100, SR:0)
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_018_a',
    link: LINK_018,
    ecgDomain: 'diagnosis',
    title: 'Non-Specific ST-T Wave Abnormalities in Suspected NSTE-ACS — Dynamic Serial ECG Strategy',
    scenarioBody:
      'A 63-year-old woman with diabetes and hypertension presents to the emergency department 2 hours after a 25-minute episode of exertional chest tightness that subsided at rest. Review the 12-lead ECG. It shows sinus rhythm with non-specific ST-T flattening/mild abnormalities and no STEMI criteria. What is the most appropriate diagnostic interpretation?',
    patientDemographics: '63-year-old female presenting with resolved chest tightness (simulated vignette)',
    medicalHistory: 'Type 2 diabetes, hypertension, hyperlipidaemia; chest tightness resolved 30 minutes ago.',
    clinicalExamination: 'BP 144/82 mmHg, pain-free on arrival, normal cardiopulmonary exam.',
    investigations: [],
    options: [
      'A single non-diagnostic / non-specific ST-T ECG does NOT exclude NSTE-ACS; perform serial 12-lead ECGs (especially if pain recurs) alongside a validated 0h/1h or 0h/2h high-sensitivity cardiac troponin algorithm',
      'Non-specific ST-T changes definitively exclude obstructive coronary artery disease and allow immediate discharge without troponin',
      'Non-specific ST-T changes meet immediate fibrinolysis criteria for acute anterior STEMI',
      'The tracing diagnoses pericardial tamponade via electrical alternans',
      'A normal or non-specific initial ECG proves the symptoms are non-cardiac musculoskeletal pain',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Up to 30–40% of patients with NSTE-ACS present with an initially normal or non-specific ST-T ECG. Both ESC 2023 ACS and ACC/AHA 2025 ACS emphasise serial 12-lead ECGs (at 15–30 min intervals if symptoms persist/recur) combined with a validated high-sensitivity troponin 0h/1h or 0h/2h protocol to detect evolving myocardial injury or dynamic Wellens/ischaemic T-wave inversions.',
    incorrectOptionExplanations: {
      '0': 'Correct: serial ECGs + validated hs-cTn 0h/1h or 0h/2h algorithm are mandatory because an initial non-specific ECG never rules out NSTE-ACS.',
      '1': 'Discharging a diabetic patient with ischaemic chest pain based on a single non-specific ECG misses high-risk NSTEMI.',
      '2': 'Fibrinolysis is strictly contraindicated in NSTE-ACS (Class III Harm).',
      '3': 'Electrical alternans (beat-to-beat QRS amplitude alternation) is absent.',
      '4': 'Diabetic and older patients frequently present with subtle ECGs despite critical coronary stenoses.',
    },
    pathophysiology:
      'Transient subendocardial ischaemia or subtotal plaque thrombosis often resolves dynamically between episodes, leaving subtle or non-specific ST-T changes at rest.',
    clinicalManagementImplications:
      'Always watch serial pain-free ECGs for evolving biphasic or deeply symmetric V2–V4 T-wave inversions (Wellens syndrome — critical proximal LAD stenosis).',
    examinationPearl:
      'Never let a single non-specific ECG falsely reassure you in a high-risk patient with classic ischaemic chest pain.',
    commonExaminationTrap:
      'Assuming "non-specific ST-T changes" means "benign" without completing serial ECGs and hs-cTn kinetics.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Serial ECGs and 0h/1h hs-cTn algorithm' },
      { id: 'acc-aha-2025-acs', section: 'Initial diagnostic evaluation of NSTE-ACS' },
    ],
    structuredInterpretationOverrides: {
      stSegmentAbnormalities: 'Non-specific ST-T abnormalities without regional STEMI elevation.',
      finalInterpretation: 'Sinus rhythm with non-specific ST-T changes — obtain serial ECGs and hs-cTn.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_018_b',
    link: LINK_018,
    ecgDomain: 'measurement',
    title: 'Repolarisation Abnormalities — QTc Assessment in Suspected NSTE-ACS & Electrolyte Screening (Template)',
    scenarioBody:
      'When evaluating non-specific ST-T wave flattening/inversion on this authentic recording, use the digital calipers to measure QT and RR intervals and compute QTc. Which metabolic abnormality classically produces ST-T flattening, prolonged QU/QTc appearance, and prominent U waves mimicking ischaemia?',
    patientDemographics: '63-year-old female in ED chest pain pathway (simulated vignette)',
    medicalHistory: 'Hypertension treated with thiazide diuretic.',
    clinicalExamination: 'Stable.',
    investigations: [],
    options: [
      'Hypokalaemia (flattening/inversion of T waves, ST depression, prominent U waves, apparent QT/QU prolongation)',
      'Hypercalcaemia (which characteristically shortens the QT interval)',
      'Hypernatraemia (which selectively widens the P wave only)',
      'Hyperkalaemia (which produces shortened QT and narrow tall peaked T waves rather than flattened T + U waves)',
      'Mild hypermagnesaemia (which shortens the PR interval to <80 ms)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Hypokalaemia (especially common on thiazide/loop diuretics) causes T-wave flattening/inversion, mild ST depression, prominent U waves, and apparent QU/QTc prolongation—closely mimicking non-specific ischaemic ST-T changes while predisposing to torsades de pointes.',
    incorrectOptionExplanations: {
      '0': 'Correct: hypokalaemia produces T-wave flattening, ST depression, U waves, and QT/QU prolongation.',
      '1': 'Hypercalcaemia SHORTENS the ST segment and QT interval (whereas hypocalcaemia prolongs the ST segment/QT).',
      '2': 'Hypernatraemia does not produce classic T-wave flattening + U waves.',
      '3': 'Hyperkalaemia produces peaked narrow T waves, PR prolongation, and QRS widening.',
      '4': 'Hypermagnesaemia slows conduction (prolonging PR/QRS), not shortening PR.',
    },
    pathophysiology:
      'Low extracellular K+ paradoxically inhibits IKr potassium channel conductance, delaying phase 3 ventricular repolarisation.',
    clinicalManagementImplications:
      'Always check serum K+, Mg2+, and Ca2+ alongside serial troponins when interpreting non-specific ST-T abnormalities.',
    examinationPearl:
      'Specialist caliper validation of exact QTc on this authentic recording is required before automated numerical grading.',
    commonExaminationTrap:
      'Mistaking hypokalaemic TU fusion for isolated myocardial ischaemia and missing impending torsades de pointes.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 115,
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'Electrolyte causes of QTc prolongation' }],
    structuredInterpretationOverrides: {
      qtAndQtc: 'Requires specialist caliper QT/RR measurement and QTc confirmation.',
      finalInterpretation: 'Non-specific ST-T abnormality — awaiting specialist QTc reference validation.',
    },
    measurementChallenge: {
      parameter: 'qtc_interval',
      unit: 'ms',
      targetLead: 'V5',
      referenceValue: null,
      toleranceAbs: 20,
      specialistReferenceValidated: false,
      instruction:
        'Measure QT and preceding RR interval in lead V5 with the digital calipers and report the Fridericia/Bazett QTc (ms).',
      clinicalInterpretationGuidance:
        'Exclude discrete U waves using the tangent method; verify serum K+, Mg2+, and Ca2+ whenever ST-T flattening is noted.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_018_c',
    link: LINK_018,
    ecgDomain: 'management',
    title: 'NSTE-ACS Invasive Timing Strategy — Early (<24 h) vs Immediate (<2 h) Angiography',
    scenarioBody:
      'A 63-year-old woman with diabetes and non-specific ST-T changes (ECG shown) has serial hs-cTnI rising from 18 ng/L to 146 ng/L at 1 hour (confirming NSTEMI). Her GRACE risk score is 148. She is pain-free on aspirin, fondaparinux, and atorvastatin, haemodynamically stable (BP 134/78 mmHg), with no acute heart failure or life-threatening arrhythmia. Under ESC 2023 ACS and ACC/AHA 2025 ACS guidelines, what is the recommended invasive angiography timing?',
    patientDemographics: '63-year-old female with high-risk NSTEMI (GRACE 148) (simulated vignette)',
    medicalHistory: 'Confirmed NSTEMI (rising hs-cTnI), pain-free, stable haemodynamics, GRACE score 148.',
    clinicalExamination: 'BP 134/78 mmHg, HR 72 bpm, Killip Class I, no ongoing angina.',
    investigations: [
      { parameter: 'High-Sensitivity Troponin I (0h → 1h)', siValue: '18 → 146 ng/L', referenceRange: '<19 ng/L', flag: 'Critical' },
      { parameter: 'GRACE Risk Score', siValue: '148', referenceRange: '>140 = High Risk', flag: 'High' },
    ],
    options: [
      'Early invasive coronary angiography strategy within 24 hours (Class IIa ESC 2023 / Class I–IIa ACC-AHA 2025 for high-risk NSTEMI with GRACE >140), avoiding routine P2Y12 pre-treatment before coronary anatomy is known if early angiography is planned',
      'Immediate fibrinolysis with tenecteplase in the emergency department',
      'Discharge home for outpatient exercise treadmill testing in 6 weeks',
      'Routine upstream prasugrel loading before knowing coronary anatomy',
      'Medical management only because the ECG lacks ST elevation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In confirmed high-risk NSTEMI (rising hs-cTn + GRACE >140) without very-high-risk instability criteria (shock, refractory angina, acute HF, malignant arrhythmia, mechanical complication — which demand immediate <2 h angiography), an early invasive strategy (<24 hours) is recommended. Under ESC 2023 ACS, routine P2Y12 pre-treatment is NOT recommended (Class III) when early (<24 h) invasive coronary angiography is planned, and prasugrel is strictly contraindicated prior to knowing coronary anatomy (ACCOAST).',
    incorrectOptionExplanations: {
      '0': 'Correct: early (<24 h) invasive strategy for high-risk stable NSTEMI (GRACE >140), deferring P2Y12 loading until angiography defines anatomy.',
      '1': 'Fibrinolysis is strictly contraindicated in NSTEMI (Class III Harm).',
      '2': 'Confirmed high-risk NSTEMI requires inpatient invasive stratification, never outpatient treadmill discharge.',
      '3': 'Upstream prasugrel before angiography increases major bleeding without ischaemic benefit (ACCOAST — Class III Harm).',
      '4': 'High-risk NSTEMI benefits significantly from inpatient invasive angiography and revascularisation.',
    },
    pathophysiology:
      'High-risk NSTEMI reflects active plaque disruption with non-occlusive thrombus; early invasive revascularisation prevents progression to complete occlusion and recurrent MI.',
    clinicalManagementImplications:
      'Remember the ESC 2023 NSTE-ACS 3 tiers: Very-high-risk → Immediate (<2 h, Class I); High-risk (confirmed NSTEMI / GRACE >140 / dynamic ST-T) → Early (<24 h, Class IIa; inpatient invasive Class I); Non-high-risk → Selective invasive.',
    examinationPearl:
      'ESC 2023 ACS downgraded early (<24 h) invasive angiography in high-risk NSTEMI from Class I to Class IIa (while keeping in-hospital invasive strategy Class I) and reinforced Class III against routine P2Y12 pre-treatment when <24 h angiography is planned.',
    commonExaminationTrap:
      'Loading prasugrel in the emergency department for NSTEMI before coronary angiography (ACCOAST harm).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 125,
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'NSTE-ACS invasive timing and P2Y12 pre-treatment' },
      { id: 'acc-aha-2025-acs', section: 'High-risk NSTEMI invasive strategy' },
    ],
    guidelineComparisonId: 'cmp-acs-management',
    structuredInterpretationOverrides: {
      finalInterpretation: 'NSTEMI with non-specific ST-T changes and GRACE score 148.',
      nextManagementStep: 'Inpatient early (<24 h) invasive angiography, aspirin + anticoagulation (fondaparinux/UFH), defer P2Y12 loading until anatomy defined.',
    },
  }),

  // RECORDING 019 — LEFT VENTRICULAR HYPERTROPHY (LVH:100, SR:0)
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_019_a',
    link: LINK_019,
    ecgDomain: 'diagnosis',
    title: 'Left Ventricular Hypertrophy — Voltage Criteria, Secondary "Strain" Pattern & HCM Differential',
    scenarioBody:
      'A 59-year-old man with poorly controlled hypertension for 15 years attends clinic for cardiovascular risk assessment. Inspect the precordial QRS amplitudes (V1–V6), limb lead aVL, and lateral ST-T segments carefully. Which interpretation best characterises LVH with secondary repolarisation abnormality ("LV strain")?',
    patientDemographics: '59-year-old male with chronic hypertension (simulated vignette)',
    medicalHistory: 'Long-standing poorly controlled hypertension; asymptomatic at rest.',
    clinicalExamination: 'BP 162/96 mmHg, sustained heaving apical impulse, S4 gallop.',
    investigations: [],
    options: [
      'Increased left ventricular QRS voltages (e.g., Sokolow-Lyon SV1 + RV5/6 ≥3.5 mV or Cornell RaVL + SV3 >2.8 mV men / >2.0 mV women) often accompanied by asymmetric downsloping ST depression and asymmetric T-wave inversion in lateral leads (I, aVL, V5–V6)',
      'Low limb-lead QRS voltage (<0.5 mV) with diffuse PR-segment depression',
      'Dominant R wave in V1 with right axis deviation and peaked P waves in lead II',
      'Normal QRS voltages with symmetric deep T-wave inversions exclusively in V1–V2',
      'QRS voltage criteria alone have >95% sensitivity so normal ECG voltage reliably rules out echocardiographic LVH',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'ECG LVH is diagnosed using validated voltage criteria—Sokolow-Lyon (SV1 + max[RV5, RV6] ≥35 mm / 3.5 mV), Cornell voltage (RaVL + SV3 >28 mm men / >20 mm women), or Romhilt-Estes—frequently paired with an asymmetric downsloping ST-segment depression and asymmetric T-wave inversion in lateral leads ("LV strain"), reflecting hypertrophy-mediated subendocardial repolarisation delay and strong hypertension-mediated organ damage (HMOD).',
    incorrectOptionExplanations: {
      '0': 'Correct: classic voltage criteria + asymmetric lateral ST-T repolarisation ("strain") pattern.',
      '1': 'Low QRS voltage suggests pericardial effusion, cardiac amyloidosis, obesity, or COPD—not hypertensive LVH.',
      '2': 'Dominant R in V1 + RAD + P pulmonale indicate RVH and right atrial enlargement.',
      '3': 'Isolated right precordial symmetric T-wave inversion suggests ARVC, RV strain/PE, or anterior ischaemia.',
      '4': 'ECG LVH has HIGH specificity (~85–95%) but LOW sensitivity (~20–50%), so a normal ECG never rules out anatomical LVH.',
    },
    pathophysiology:
      'Chronic pressure overload (hypertension or aortic stenosis) induces concentric LV myocardial hypertrophy, augmenting leftward/posterior electrical forces and reversing transmural repolarisation gradients.',
    clinicalManagementImplications:
      'ECG LVH represents established hypertension-mediated organ damage (HMOD), upgrades cardiovascular risk category, and warrants transthoracic echocardiography to quantify LV mass and exclude HCM or aortic stenosis.',
    examinationPearl:
      'Remember ECG vs Echo for LVH: ECG has LOW sensitivity but HIGH specificity — and presence of LVH with "strain" predicts markedly higher cardiovascular events and heart failure.',
    commonExaminationTrap:
      'Ruling out LVH (or HCM) because Sokolow-Lyon voltage is <35 mm, or failing to check echocardiography when massive precordial voltages/deep apical T inversions suggest apical HCM.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 110,
    guidelineIds: [
      { id: 'esc-2024-htn', section: 'ECG LVH as hypertension-mediated organ damage (HMOD)' },
      { id: 'aha-acc-2025-htn', section: 'Target organ damage assessment' },
    ],
    structuredInterpretationOverrides: {
      qrsMorphology: 'Left ventricular hypertrophy voltage pattern (verify Sokolow-Lyon & Cornell amplitudes on calibrated trace).',
      finalInterpretation: 'Sinus rhythm with left ventricular hypertrophy (correlate with TTE to exclude aortic stenosis/HCM).',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_019_b',
    link: LINK_019,
    ecgDomain: 'measurement',
    title: 'LVH Voltage Measurement — Sokolow-Lyon & Cornell Caliper Quantification (Template)',
    scenarioBody:
      'Use the digital voltage calipers on this authentic LVH recording to measure peak R-wave amplitude in V5/V6 (and S-wave depth in V1, or R in aVL + S in V3) at standard 10 mm/mV gain. Which exact Sokolow-Lyon and Cornell voltage thresholds define adult ECG LVH?',
    patientDemographics: '59-year-old male with hypertension (simulated vignette)',
    medicalHistory: 'Hypertension workup for target organ damage.',
    clinicalExamination: 'BP 158/94 mmHg, heaving apex.',
    investigations: [],
    options: [
      'Sokolow-Lyon: S(V1) + max[R(V5), R(V6)] ≥3.5 mV (35 mm); Cornell voltage: R(aVL) + S(V3) >2.8 mV (28 mm) in men or >2.0 mV (20 mm) in women',
      'Sokolow-Lyon: R(V1) + S(V6) ≥1.0 mV (10 mm)',
      'Cornell voltage: R(II) + R(III) ≥5.0 mV (50 mm)',
      'At standard 10 mm/mV calibration, 3.5 mV corresponds to 3.5 small squares',
      'Sokolow-Lyon criteria require half-standard 5 mm/mV gain to be valid without scaling',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'At standard 10 mm/mV gain (1.0 mV = 10 mm = 2 large squares), Sokolow-Lyon criteria are met when S(V1) + R(V5 or V6) ≥35 mm (3.5 mV), and Cornell sex-specific voltage criteria are met when R(aVL) + S(V3) >28 mm (2.8 mV) in men or >20 mm (2.0 mV) in women.',
    incorrectOptionExplanations: {
      '0': 'Correct: exact Sokolow-Lyon (≥3.5 mV) and sex-specific Cornell (>2.8 mV men / >2.0 mV women) criteria.',
      '1': 'Tall R(V1) + deep S(V6) is a RIGHT ventricular hypertrophy index (not LVH).',
      '2': 'Cornell uses R(aVL) + S(V3), not inferior limb leads.',
      '3': 'At 10 mm/mV, 3.5 mV equals 35 mm = 35 small squares (7 large squares).',
      '4': 'If half-standard 5 mm/mV gain is used, measured mm must be DOUBLED (or evaluated directly in calibrated mV).',
    },
    pathophysiology:
      'Increased left ventricular myocardial mass enlarges the leftward/posterior QRS dipole, magnifying R-wave voltage in V5–V6/aVL and S-wave depth in V1–V3.',
    clinicalManagementImplications:
      'Always verify gain calibration (10 mm/mV vs 5 mm/mV) before applying millimetre voltage cutoffs—calibrated mV calipers avoid gain errors automatically.',
    examinationPearl:
      'Specialist caliper validation of exact precordial R-wave voltage on this authentic recording is required before automated numerical grading.',
    commonExaminationTrap:
      'Forgetting to check for 5 mm/mV half-gain calibration on precordial leads when high LVH voltages overlap adjacent strips.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [{ id: 'esc-2024-htn', section: 'ECG LVH voltage thresholds' }],
    structuredInterpretationOverrides: {
      qrsMorphology: 'Requires specialist voltage caliper measurement (S in V1, R in V5/V6, R in aVL, S in V3 in mV).',
      finalInterpretation: 'LVH pattern — awaiting specialist wave amplitude reference validation.',
    },
    measurementChallenge: {
      parameter: 'wave_amplitude',
      unit: 'mV',
      targetLead: 'V5',
      referenceValue: null,
      toleranceAbs: 0.1,
      specialistReferenceValidated: false,
      instruction:
        'Measure the peak R-wave amplitude in lead V5 from the TP/PR isoelectric baseline using the vertical voltage calipers (mV).',
      clinicalInterpretationGuidance:
        '1.0 mV = 10 mm at standard 10 mm/mV gain. Combine with S(V1) for Sokolow-Lyon (≥3.5 mV) or check Cornell voltage R(aVL) + S(V3).',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_019_c',
    link: LINK_019,
    ecgDomain: 'management',
    title: 'Blood Pressure Targets & Drug Strategy in Hypertensive LVH — ESC 2024 vs AHA/ACC 2025',
    scenarioBody:
      'A 59-year-old man with hypertension (clinic BP 156/94 mmHg, confirmed on home monitoring) and ECG left ventricular hypertrophy (HMOD, ECG shown) has eGFR 78 mL/min/1.73m² and no diabetes or prior MI. Comparing ESC 2024 Hypertension and AHA/ACC 2025 Hypertension guidelines (informed by SPRINT), what is the optimal initial pharmacologic strategy and systolic BP target?',
    patientDemographics: '59-year-old male with Stage 2 hypertension and ECG LVH (simulated vignette)',
    medicalHistory: 'Confirmed hypertension with HMOD (LVH); currently untreated.',
    clinicalExamination: 'BP 156/94 mmHg, regular pulse 74 bpm, heaving apex.',
    investigations: [
      { parameter: 'eGFR', siValue: '78 mL/min/1.73m²', referenceRange: '>60 mL/min/1.73m²', flag: 'Normal' },
    ],
    options: [
      'Initiate low-dose dual combination therapy (preferably single-pill RAS blocker [ACEi/ARB] + dihydropyridine CCB or thiazide-like diuretic) targeting systolic BP 120–129 mmHg if tolerated (ESC 2024) / <130/80 mmHg with <120 mmHg encouraged in higher-risk adults (AHA/ACC 2025)',
      'Start lifestyle modification alone for 12 months before adding any antihypertensive drug despite BP 156/94 mmHg and LVH',
      'Target systolic BP strictly between 145 and 155 mmHg because lowering BP below 140 mmHg worsens LVH',
      'Start atenolol monotherapy as first-line treatment because beta-blockers regress LVH better than RAS blockers',
      'Combine an ACE inhibitor and an ARB together to accelerate LVH regression',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both ESC 2024 Hypertension and AHA/ACC 2025 Hypertension recommend prompt initiation of two-drug combination therapy (preferring single-pill combinations featuring an ACEi or ARB paired with a CCB or thiazide-like diuretic, which maximise LVH regression) for confirmed hypertension with HMOD. ESC 2024 shifted its Class I systolic target to 120–129 mmHg (as tolerated, ALARA principle), while AHA/ACC 2025 targets <130/80 mmHg with <120 mmHg encouraged in elevated cardiovascular risk (SPRINT).',
    incorrectOptionExplanations: {
      '0': 'Correct: upfront single-pill dual combination therapy (RAS blocker + CCB/diuretic) with intensive systolic BP target (120–129 mmHg ESC 2024; <130/80 / <120 mmHg AHA/ACC 2025).',
      '1': 'BP ≥140/90 mmHg with established HMOD (LVH) warrants immediate pharmacotherapy alongside lifestyle changes.',
      '2': 'Intensive BP lowering (SPRINT) reduces cardiovascular events, HF, and promotes LVH regression.',
      '3': 'Beta-blockers are inferior to RAS blockers/CCBs for LVH regression and stroke prevention unless a compelling indication exists (e.g., HFrEF, CAD, AF rate control).',
      '4': 'Dual RAS blockade (ACEi + ARB) is strictly contraindicated (Class III Harm; ONTARGET) due to hyperkalaemia and AKI.',
    },
    pathophysiology:
      'Sustained afterload reduction and renin-angiotensin blockade reverse concentric myocyte hypertrophy and interstitial myocardial fibrosis, lowering stroke, AF, and heart failure risk.',
    clinicalManagementImplications:
      'Obtain transthoracic echocardiography to assess LV mass, diastolic function, and aortic valve gradient, and verify antihypertensive adherence with single-pill combinations.',
    examinationPearl:
      'ESC 2024 HTN introduced "Elevated BP" (120–139/70–89 mmHg) and unified treated systolic BP target to 120–129 mmHg (Class I if tolerated).',
    commonExaminationTrap:
      'Using dual RAS blockade (ACEi + ARB) or monotherapy beta-blocker as first-line for uncomplicated hypertensive LVH.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 125,
    guidelineIds: [
      { id: 'esc-2024-htn', section: 'Single-pill combination therapy & 120–129 mmHg target' },
      { id: 'aha-acc-2025-htn', section: 'BP targets and Stage 2 combination therapy' },
    ],
    guidelineComparisonId: 'cmp-hypertension-targets',
    trialReferenceIds: ['trial-sprint'],
    structuredInterpretationOverrides: {
      finalInterpretation: 'Hypertensive left ventricular hypertrophy (HMOD).',
      nextManagementStep: 'Start single-pill RAS blocker + CCB/diuretic combination targeting SBP 120–129 mmHg (ESC 2024) / <130/80 mmHg (AHA/ACC 2025) and perform TTE.',
    },
  }),

  // RECORDING 020 — RVH + RAE + IRBBB (RVH:100, RAO/RAE:100, IRBBB:100, axis: ARAD)
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_020_a',
    link: LINK_020,
    ecgDomain: 'diagnosis',
    title: 'Right Ventricular Hypertrophy with Right Atrial Enlargement & Right Axis Deviation',
    scenarioBody:
      'A 48-year-old woman presents with 9 months of progressive exertional dyspnoea and one episode of exertional presyncope. Inspect lead V1, lead V6, the frontal limb axis, and the P-wave morphology in lead II carefully. Which combined ECG diagnosis is most strongly supported?',
    patientDemographics: '48-year-old female with progressive exertional dyspnoea (simulated vignette)',
    medicalHistory: 'No prior CAD or asthma; progressive exercise limitation (WHO Functional Class III).',
    clinicalExamination: 'BP 112/72 mmHg, loud P2, left parasternal heave, prominent V wave in JVP, mild hepatomegaly.',
    investigations: [],
    options: [
      'Right ventricular hypertrophy (RVH) with right axis deviation, right atrial enlargement (P pulmonale), and right ventricular strain/conduction delay',
      'Isolated left ventricular hypertrophy with left atrial enlargement',
      'Acute high lateral STEMI (leads I and aVL)',
      'Benign athletic early repolarisation',
      'Complete left bundle branch block with normal axis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The constellation of marked right axis deviation (>+90° / +110°), dominant R wave or rSR′ in V1 (R/S >1 in V1 with deep S in V5–V6), right precordial ST-T depression/inversion (RV strain), and tall peaked P waves in lead II (>2.5 mm, P pulmonale = right atrial enlargement) is classic for chronic right ventricular pressure overload / RVH (such as pulmonary arterial hypertension, CTEPH, or congenital heart disease).',
    incorrectOptionExplanations: {
      '0': 'Correct: RVH + right axis deviation + RAE (P pulmonale) strongly indicate chronic right heart pressure overload.',
      '1': 'LVH + LAE produces leftward axis, deep S in V1, tall R in V5–V6, and broad notched P waves (P mitrale).',
      '2': 'High lateral STEMI presents with acute ST elevation in I and aVL.',
      '3': 'Marked RAD, RAE, and RVH criteria are definitively pathological, never benign athletic adaptation.',
      '4': 'LBBB produces deep rS/QS in V1 and broad monophasic R in V6, opposite to RVH.',
    },
    pathophysiology:
      'Sustained pulmonary hypertension or severe pulmonic stenosis thickens the normally thin RV free wall until rightward/anterior depolarisation forces overcome leftward LV vectors, shifting axis rightward and elevating R-wave height in V1 while RA pressure overload peaks lead II P waves.',
    clinicalManagementImplications:
      'Although a normal ECG cannot exclude pulmonary hypertension, overt ECG RVH + RAE + RAD carries high specificity for severe haemodynamic right-heart overload and mandates prompt transthoracic echocardiography.',
    examinationPearl:
      'Differentiate tall R wave in V1 systematically: RVH (has RAD + RAE + RV strain), Posterior MI (normal axis + inferior MI + upright T in V1–V2), RBBB (QRS ≥120 ms), WPW Type A (short PR + delta wave), and dextrocardia/lead reversal.',
    commonExaminationTrap:
      'Missing underlying pulmonary hypertension or adult congenital heart disease (e.g., Eisenmenger / severe pulmonic stenosis) by dismissing RVH + RAD as "non-specific RBBB".',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 120,
    guidelineIds: [{ id: 'esc-ers-2022-ph', section: 'ECG markers of right ventricular hypertrophy and strain' }],
    structuredInterpretationOverrides: {
      cardiacAxis: 'Marked right axis deviation (requires specialist angle measurement).',
      pWaveMorphology: 'Right atrial enlargement (P pulmonale; verify lead II amplitude ≥0.25 mV).',
      qrsMorphology: 'Right ventricular hypertrophy with incomplete RBBB pattern (verify R in V1 and S in V5–V6).',
      finalInterpretation: 'Right ventricular hypertrophy, right atrial enlargement, right axis deviation, and right-sided conduction delay.',
      differentialDiagnoses: 'Pulmonary arterial hypertension; CTEPH; severe pulmonic stenosis; adult congenital heart disease.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_020_b',
    link: LINK_020,
    ecgDomain: 'measurement',
    title: 'RVH & Right Atrial Enlargement — Measuring Lead V1 R-Wave & Lead II P-Wave Amplitude (Template)',
    scenarioBody:
      'Use the vertical voltage calipers on this authentic RVH + RAE recording to measure peak R-wave amplitude in lead V1 (and P-wave amplitude in lead II). Which exact adult voltage cutoffs support right ventricular hypertrophy and right atrial enlargement?',
    patientDemographics: '48-year-old female with suspected pulmonary hypertension (simulated vignette)',
    medicalHistory: 'Progressive exertional dyspnoea and presyncope.',
    clinicalExamination: 'Parasternal heave, loud P2.',
    investigations: [],
    options: [
      'RVH voltage markers include R(V1) ≥0.7 mV (7 mm), R/S ratio in V1 >1, or R(V1) + S(V5/V6) ≥1.05–1.1 mV (10.5–11 mm); RAE (P pulmonale) is defined by P-wave amplitude ≥0.25 mV (2.5 mm) in inferior leads (II, III, aVF)',
      'RAE requires P-wave amplitude ≥1.5 mV (15 mm) in lead aVR',
      'RVH is defined by R/S ratio in V1 strictly <0.2',
      'Sokolow-Lyon RVH index sums S(V1) + R(V6) ≥3.5 mV',
      'P-wave amplitude in lead II is measured from the R-wave peak to the T-wave peak',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Established adult RVH criteria include R(V1) ≥7 mm (0.7 mV), R/S in V1 >1, R(V1) + S(V5 or V6) ≥10.5–11 mm (1.05–1.1 mV), and right axis deviation >+90°/+110°. Right atrial enlargement (P pulmonale) is diagnosed by peaked P waves ≥2.5 mm (0.25 mV) in leads II, III, or aVF (or initial positive P in V1 >1.5 mm).',
    incorrectOptionExplanations: {
      '0': 'Correct: exact RVH (R in V1 ≥0.7 mV, R/S >1, R[V1]+S[V5/6] ≥1.05–1.1 mV) and RAE (P ≥0.25 mV in II/III/aVF) criteria.',
      '1': 'P waves are normally inverted in aVR and never reach 15 mm.',
      '2': 'R/S <0.2 in V1 is normal (dominant S wave in V1); RVH shifts forces anteriorly so R/S >1.',
      '3': 'S(V1) + R(V5/6) ≥3.5 mV is the LEFT ventricular hypertrophy Sokolow-Lyon index.',
      '4': 'P-wave amplitude is measured vertically from the TP/PR baseline to the P-wave peak.',
    },
    pathophysiology:
      'Hypertrophied right atrial and right ventricular myocardium increases anterior/inferior P-wave voltage and anterior/rightward QRS voltage.',
    clinicalManagementImplications:
      'Documenting quantitative V1 R-wave and lead II P-wave voltages tracks right-heart remodelling alongside echocardiographic RV metrics.',
    examinationPearl:
      'Specialist caliper validation of exact V1 R-wave amplitude on this authentic recording is required before automated numerical grading.',
    commonExaminationTrap:
      'Confusing Sokolow-Lyon LVH [S(V1)+R(V5/6) ≥3.5 mV] with Sokolow-Lyon RVH [R(V1)+S(V5/6) ≥1.05–1.1 mV].',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 120,
    guidelineIds: [{ id: 'esc-ers-2022-ph', section: 'ECG voltage criteria in pulmonary hypertension' }],
    structuredInterpretationOverrides: {
      pWaveMorphology: 'Requires specialist vertical voltage measurement in lead II (RAE ≥0.25 mV).',
      qrsMorphology: 'Requires specialist vertical R-wave amplitude measurement in lead V1 (mV).',
      finalInterpretation: 'RVH + RAE + IRBBB — awaiting specialist wave amplitude reference validation.',
    },
    measurementChallenge: {
      parameter: 'wave_amplitude',
      unit: 'mV',
      targetLead: 'V1',
      referenceValue: null,
      toleranceAbs: 0.1,
      specialistReferenceValidated: false,
      instruction:
        'Measure the peak R-wave (or R′-wave) amplitude in lead V1 from the TP/PR baseline using the vertical calipers (mV).',
      clinicalInterpretationGuidance:
        'R(V1) ≥0.7 mV (7 mm), R/S >1, and R(V1) + S(V5/6) ≥1.05–1.1 mV support RVH; check lead II P wave ≥0.25 mV for RAE.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_020_c',
    link: LINK_020,
    ecgDomain: 'management',
    title: 'Diagnostic Pathway & Haemodynamic Definition of Pulmonary Hypertension (ESC/ERS 2022)',
    scenarioBody:
      'A 48-year-old woman with ECG RVH, right atrial enlargement, and right axis deviation (ECG shown) undergoes transthoracic echocardiography demonstrating peak tricuspid regurgitation velocity (TRV) 3.8 m/s, dilated right ventricle with D-shaped septum, and normal LV systolic/diastolic function. Under the ESC/ERS 2022 Pulmonary Hypertension guidelines, what is the required diagnostic sequence and haemodynamic threshold to confirm pre-capillary pulmonary hypertension?',
    patientDemographics: '48-year-old female with high echocardiographic probability of PH (simulated vignette)',
    medicalHistory: 'Progressive exertional dyspnoea and presyncope (WHO FC III); normal LV function; TRV 3.8 m/s.',
    clinicalExamination: 'BP 110/70 mmHg, loud P2, parasternal heave, clear lungs.',
    investigations: [
      { parameter: 'Peak TR Velocity (TTE)', siValue: '3.8 m/s', referenceRange: '>3.4 m/s = High PH probability', flag: 'Critical' },
      { parameter: 'LVEF (TTE)', siValue: '62%', referenceRange: '≥55%', flag: 'Normal' },
    ],
    options: [
      'Screen systematically for Group 2/3/4 causes (including ventilation/perfusion [V/Q] scan to exclude CTEPH) and refer to a specialist PH centre for right heart catheterisation confirming mPAP >20 mmHg, PAWP ≤15 mmHg, and PVR >2 Wood units',
      'Start empiric dual PAH vasodilator therapy immediately based on ECG and echocardiography alone without right heart catheterisation or V/Q scan',
      'Rule out pulmonary hypertension unless right heart catheterisation shows mPAP ≥35 mmHg and PVR ≥6 Wood units',
      'Perform routine exercise stress ECG in a patient with exertional presyncope and high-probability PH',
      'Treat empirically with high-dose beta-blockers and calcium channel blockers without vasoreactivity testing',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'ESC/ERS 2022 Pulmonary Hypertension guidelines lowered the haemodynamic definition of PH to mean PAP >20 mmHg at rest and defined pre-capillary PH as mPAP >20 mmHg, PAWP ≤15 mmHg, and PVR >2 Wood units (WU) — confirmed MANDATORILY by right heart catheterisation (Class I) at an expert PH centre. A V/Q scan is Class I mandatory to rule out potentially curable chronic thromboembolic pulmonary hypertension (CTEPH, Group 4).',
    incorrectOptionExplanations: {
      '0': 'Correct: exclude Group 2/3/4 (mandatory V/Q scan for CTEPH) and confirm pre-capillary PH via RHC (mPAP >20 mmHg, PAWP ≤15 mmHg, PVR >2 WU).',
      '1': 'PAH-targeted vasodilators must NEVER be initiated empirically without RHC confirmation and exclusion of Group 2 left-heart PH or CTEPH.',
      '2': 'ESC/ERS 2022 lowered the PH cutoff from ≥25 to >20 mmHg and PVR from >3 to >2 WU.',
      '3': 'Exertional presyncope in severe PH signals critical RV output limitation; provocative maximal stress testing carries syncope/arrest risk.',
      '4': 'High-dose CCBs are restricted strictly to the small subset of idiopathic/heritable/drug-induced PAH patients with a positive acute vasoreactivity test during RHC; non-selective beta-blockers are generally avoided in PAH.',
    },
    pathophysiology:
      'Remodelling or thromboembolic obstruction of precapillary pulmonary arterioles elevates PVR and RV afterload, causing progressive RV hypertrophy, dilatation, interventricular septal bowing (impairing LV filling), and right-heart failure.',
    clinicalManagementImplications:
      'Refer high-probability PH patients with exertional presyncope urgently ("fast-track") to an accredited PH centre, always performing a V/Q scan (higher sensitivity than CTPA alone for distal CTEPH).',
    examinationPearl:
      'ESC/ERS 2022 PH numbers to memorise cold: PH = mPAP >20 mmHg; Pre-capillary PH = mPAP >20 + PAWP ≤15 mmHg + PVR >2 WU; V/Q scan is Class I to screen for CTEPH.',
    commonExaminationTrap:
      'Using the outdated pre-2022 thresholds (mPAP ≥25 mmHg and PVR >3 WU) or skipping V/Q scanning because CTPA was negative.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 130,
    guidelineIds: [{ id: 'esc-ers-2022-ph', section: 'Diagnostic algorithm, V/Q scan & RHC haemodynamic thresholds' }],
    structuredInterpretationOverrides: {
      finalInterpretation: 'RVH + RAE + RAD with high echocardiographic PH probability (TRV 3.8 m/s).',
      nextManagementStep: 'Fast-track PH centre referral, V/Q scan (exclude CTEPH), PFTs/CT chest/autoimmune screen, and Class I right heart catheterisation (mPAP >20, PAWP ≤15, PVR >2 WU).',
    },
  }),
];
