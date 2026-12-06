import type { CardiologyEcgQuestionRecord } from '../types/ecg.ts';
import { buildPilotEcgQuestion, type PilotRecordingLink } from './ecgPilotDraftsHelpers.ts';

const LINK_011: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_011',
  caseCode: 'ECG-P3B-011',
  opaqueAssetId: 'ecg_a4edbae1de9ba',
  ecgCategory: 'AV conduction abnormality',
  category: 'Electrophysiology and cardiac devices',
  subcategory: 'Third-Degree (Complete) AV Block & Pacing Indications',
};

const LINK_012: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_012',
  caseCode: 'ECG-P3B-012',
  opaqueAssetId: 'ecg_a1f57c480e58b',
  ecgCategory: 'Bundle branch block or intraventricular conduction delay',
  category: 'Heart failure',
  subcategory: 'Complete Left Bundle Branch Block & CRT Selection',
};

const LINK_013: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_013',
  caseCode: 'ECG-P3B-013',
  opaqueAssetId: 'ecg_a19526504051f',
  ecgCategory: 'Bundle branch block or intraventricular conduction delay',
  category: 'Electrophysiology and cardiac devices',
  subcategory: 'Bifascicular Block (CRBBB + LAFB) & Syncope Evaluation',
};

const LINK_014: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_014',
  caseCode: 'ECG-P3B-014',
  opaqueAssetId: 'ecg_a8eaec5062477',
  ecgCategory: 'Bundle branch block or intraventricular conduction delay',
  category: 'Electrophysiology and cardiac devices',
  subcategory: 'Left Anterior Fascicular Block (LAFB)',
};

const LINK_015: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_015',
  caseCode: 'ECG-P3B-015',
  opaqueAssetId: 'ecg_a95567278ca1e',
  ecgCategory: 'Myocardial infarction / ischaemic abnormality',
  category: 'Acute coronary syndromes',
  subcategory: 'Anteroseptal Myocardial Infarction & LAD Reperfusion',
};

export const ECG_PILOT_DRAFTS_PART2A: CardiologyEcgQuestionRecord[] = [
  // RECORDING 011 — THIRD-DEGREE (COMPLETE) AV BLOCK + IRBBB
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_011_a',
    link: LINK_011,
    ecgDomain: 'diagnosis',
    title: 'Third-Degree (Complete) AV Block — Independent P–P and R–R AV Dissociation',
    scenarioBody:
      'A 76-year-old woman presents with two episodes of unheralded syncope and marked exertional fatigue over the past 48 hours. Carefully march out the atrial P waves and the ventricular QRS complexes on the rhythm strip. What is the primary diagnosis?',
    patientDemographics: '76-year-old female presenting with syncope (simulated vignette)',
    medicalHistory: 'Hypertension on amlodipine (no beta-blocker or digoxin); no prior pacing.',
    clinicalExamination: 'BP 110/58 mmHg, slow regular pulse, intermittent cannon A waves in the JVP, variable intensity S1.',
    investigations: [
      { parameter: 'Serum Potassium', siValue: '4.4 mmol/L', referenceRange: '3.5–5.0 mmol/L', flag: 'Normal' },
    ],
    options: [
      'Third-degree (complete) atrioventricular block with AV dissociation',
      'Sinus bradycardia with physiological 1:1 AV conduction',
      'Atrial fibrillation with slow controlled ventricular response',
      'Second-degree Mobitz type I (Wenckebach) AV block with fixed 3:2 conduction',
      'Multifocal atrial tachycardia with aberrancy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Regular sinus P waves march out independently at a faster atrial rate than the regular slower escape QRS complexes, with continuously varying PR intervals and zero conducted atrial impulses—confirming complete (third-degree) AV block with AV dissociation.',
    incorrectOptionExplanations: {
      '0': 'Correct: complete dissociation between independent regular P–P and slower regular R–R intervals confirms third-degree AV block.',
      '1': 'Sinus bradycardia preserves a fixed physiological 1:1 P-to-QRS relationship.',
      '2': 'AF lacks regular marching sinus P waves and displays irregular RR intervals.',
      '3': 'Mobitz I shows repeating progressive PR lengthening with conducted beats rather than total AV dissociation.',
      '4': 'MAT is a rapid irregular atrial tachycardia >100 bpm.',
    },
    pathophysiology:
      'Degenerative Lev–Lenègre fibrosis, ischaemia, infiltrative disease (sarcoidosis/amyloidosis), or aortic valve endocarditis/TAVI injury interrupts conduction through the AV node or His-Purkinje system, forcing a subsidiary junctional or ventricular escape pacemaker to sustain cardiac output.',
    clinicalManagementImplications:
      'Always exclude reversible causes (hyperkalaemia, Lyme carditis, acute inferior MI, AV nodal-blocking drugs) while maintaining transcutaneous pacing pads and preparing for permanent pacing.',
    examinationPearl:
      'Variable intensity S1 ("bruit de canon") and intermittent cannon A waves on physical exam are classic bedside correlates of complete AV block.',
    commonExaminationTrap:
      'Mistaking isorhythmic or near-multiple P and R rates for 2:1 AV block without marching out PR intervals across the entire 10-second strip.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Acquired third-degree AV block' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Complete AV block diagnosis' },
    ],
    structuredInterpretationOverrides: {
      rhythm: 'Third-degree (complete) AV block with AV dissociation.',
      prInterval: 'Completely variable (AV dissociation — no conducted P waves).',
      finalInterpretation: 'Third-degree (complete) AV block (verify atrial rate, escape rate, and escape QRS morphology).',
      differentialDiagnoses: 'Complete AV block; high-grade 2:1 AV block; isorhythmic AV dissociation.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_011_b',
    link: LINK_011,
    ecgDomain: 'measurement',
    title: 'Complete AV Block — Escape RR Interval & Escape Focus Localisation (Template)',
    scenarioBody:
      'Using the digital calipers on the continuous rhythm strip of this authentic recording, measure the ventricular escape RR interval (ms) and inspect the escape QRS width. How do escape rate and QRS morphology localise the level of block?',
    patientDemographics: '76-year-old female with complete AV block (simulated vignette)',
    medicalHistory: 'Symptomatic bradycardia under telemetry monitoring.',
    clinicalExamination: 'Slow regular pulse, intermittent cannon A waves.',
    investigations: [],
    options: [
      'A faster (40–60 bpm) narrow-QRS escape suggests an AV-nodal/junctional focus, whereas a slower (<40 bpm) wide-QRS escape indicates an unreliable infranodal/ventricular focus',
      'A slower wide-QRS escape (<35 bpm) is more stable and safer than a junctional escape',
      'Escape RR interval <600 ms is expected in typical complete heart block',
      'Atropine reliably accelerates infranodal His-Purkinje ventricular escape rhythms',
      'Escape QRS width is determined exclusively by the atrial P–P interval',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Junctional escape foci typically fire at 40–60 bpm (RR 1,000–1,500 ms) with narrow QRS (unless coexisting BBB is present) and may respond transiently to atropine. Infranodal/ventricular escape rhythms fire slower (20–40 bpm, RR >1,500 ms) with wide QRS, respond poorly to atropine, and carry high risk of abrupt asystole.',
    incorrectOptionExplanations: {
      '0': 'Correct: escape rate and QRS duration help differentiate higher junctional vs unstable infranodal ventricular escape.',
      '1': 'Slow infranodal ventricular escapes are notoriously unreliable and prone to sudden Stokes-Adams asystole.',
      '2': 'RR <600 ms corresponds to >100 bpm (tachycardia), incompatible with a bradycardic escape rhythm.',
      '3': 'Atropine acts via vagal withdrawal at the SA/AV node and is ineffective (and can paradoxically worsen block by raising sinus rate) in infranodal His-Purkinje block.',
      '4': 'In complete AV block, atrial and ventricular depolarisation are completely independent.',
    },
    pathophysiology:
      'Intrinsic automaticity decreases progressively distally along the conduction system (SA node → AV junction → His-Purkinje → ventricular myocardium).',
    clinicalManagementImplications:
      'Place transcutaneous pacing pads immediately for infranodal/unstable complete AV block rather than relying solely on atropine.',
    examinationPearl:
      'Specialist caliper validation of the exact escape RR interval on this authentic recording is required before automated numerical grading.',
    commonExaminationTrap:
      'Giving repeated atropine doses in wide-QRS infranodal complete heart block while delaying transcutaneous/transvenous pacing.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [{ id: 'esc-2021-pacing-crt', section: 'Acute management of complete AV block' }],
    structuredInterpretationOverrides: {
      heartRate: 'Requires specialist measurement of escape ventricular RR interval and atrial PP interval.',
      finalInterpretation: 'Complete AV block — awaiting specialist escape RR interval reference validation.',
    },
    measurementChallenge: {
      parameter: 'rr_interval',
      unit: 'ms',
      targetLead: 'II',
      referenceValue: null,
      toleranceAbs: 20,
      specialistReferenceValidated: false,
      instruction:
        'Measure the ventricular escape RR interval between two consecutive escape QRS complexes on the lead II strip (ms).',
      clinicalInterpretationGuidance:
        'Convert RR to bpm (60,000 / RR). Escape rate 40–60 bpm suggests junctional focus; <40 bpm suggests unstable infranodal/ventricular escape.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_011_c',
    link: LINK_011,
    ecgDomain: 'management',
    title: 'Permanent Pacemaker Indication in Acquired Third-Degree AV Block',
    scenarioBody:
      'A 76-year-old woman has persistent acquired complete AV block (ECG shown). Serum potassium, thyroid function, and troponins are normal; she takes no AV-nodal blocking medications, and Lyme serology is negative. Echocardiography shows normal LVEF (58%). Even if her syncope had not yet occurred, what is the guideline recommendation for permanent pacing?',
    patientDemographics: '76-year-old female with irreversible acquired complete AV block (simulated vignette)',
    medicalHistory: 'No reversible drug, metabolic, or acute ischaemic cause; normal LVEF 58%.',
    clinicalExamination: 'BP 118/62 mmHg on telemetry with pacing pads applied.',
    investigations: [
      { parameter: 'LVEF (TTE)', siValue: '58%', referenceRange: '≥55%', flag: 'Normal' },
      { parameter: 'High-Sensitivity Troponin I', siValue: '6 ng/L', referenceRange: '<19 ng/L', flag: 'Normal' },
    ],
    options: [
      'Permanent pacemaker implantation (Class I) irrespective of symptoms, preferring dual-chamber (DDD) or conduction-system pacing to preserve AV synchrony',
      'Observation only unless she suffers a third syncopal event',
      'Single-chamber atrial pacing (AAI) because sinus node function is intact',
      'Long-term oral theophylline and outpatient Holter in 6 months',
      'Primary prevention subcutaneous ICD (S-ICD) which provides full dual-chamber bradycardia pacing',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both ESC 2021 Pacing and ACC/AHA/HRS 2018 Bradycardia guidelines assign a Class I recommendation for permanent pacemaker implantation in irreversible acquired third-degree (or Mobitz II / high-grade) AV block REGARDLESS of symptoms, because of high risk of sudden asystole and improved survival. Dual-chamber (DDD) or physiological conduction-system pacing preserves AV synchrony.',
    incorrectOptionExplanations: {
      '0': 'Correct: acquired irreversible third-degree AV block is a Class I indication for permanent pacing regardless of symptoms.',
      '1': 'Watchful waiting carries unacceptable sudden death risk in acquired complete heart block.',
      '2': 'AAI pacing is strictly contraindicated in AV block because paced atrial impulses cannot conduct to the ventricles.',
      '3': 'Oral chronotropes are never an acceptable substitute for permanent pacing in irreversible complete AV block.',
      '4': 'Subcutaneous ICDs do NOT provide chronic anti-bradycardia pacing.',
    },
    pathophysiology:
      'Permanent pacing guarantees reliable ventricular depolarisation, restores physiological AV synchrony (preventing pacemaker syndrome), and eliminates Stokes-Adams asystole.',
    clinicalManagementImplications:
      'Note the nuanced ESC vs ACC/AHA LVEF threshold for physiologic/CRT pacing when high RV pacing burden (>40%) is anticipated: ESC 2021 recommends CRT at LVEF <40% (Class I), whereas ACC/AHA/HRS 2018 recommends physiologic/CRT pacing at LVEF 36–50% (Class IIa).',
    examinationPearl:
      'Irreversible acquired Mobitz II, high-grade, or third-degree AV block = Class I permanent pacemaker EVEN IF ASYMPTOMATIC.',
    commonExaminationTrap:
      'Selecting AAI pacing or an S-ICD in a patient with complete AV block.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Pacing in acquired AV block (Class I)' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Permanent pacing for third-degree AV block' },
    ],
    guidelineComparisonId: 'cmp-bradycardia-pacing',
    structuredInterpretationOverrides: {
      rhythm: 'Acquired complete AV block.',
      nextManagementStep: 'Class I permanent dual-chamber (or conduction-system) pacemaker implantation after excluding reversible causes.',
    },
  }),

  // RECORDING 012 — COMPLETE LBBB + PVC
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_012_a',
    link: LINK_012,
    ecgDomain: 'diagnosis',
    title: 'Complete LBBB Criteria, Appropriate Discordance & Smith-Modified Sgarbossa Rule',
    scenarioBody:
      'A 69-year-old man with non-ischaemic dilated cardiomyopathy presents with stable chronic exertional dyspnoea and zero chest pain. Inspect the 12-lead ECG morphology carefully (especially V1, I, aVL, V5–V6). Which finding defines complete LBBB and distinguishes expected secondary repolarisation from acute coronary occlusion?',
    patientDemographics: '69-year-old male with chronic HFrEF (simulated vignette)',
    medicalHistory: 'Non-ischaemic cardiomyopathy, NYHA Class III, baseline conduction abnormality unchanged for 18 months.',
    clinicalExamination: 'BP 114/70 mmHg, mild bibasal crackles, no chest pain.',
    investigations: [],
    options: [
      'QRS ≥120 ms with broad notched/slurred R waves in I, aVL, V5–V6, absent septal Q waves in lateral leads, deep rS/QS in V1, and appropriately discordant ST-T segments; concordant ST elevation ≥1 mm or discordant ST/S ratio ≤−0.25 raises concern for acute occlusion',
      'Any ST-segment elevation in leads V1–V3 during LBBB proves acute LAD occlusion regardless of QRS polarity or amplitude',
      'Complete LBBB requires prominent septal Q waves in V5–V6 and tall rSR′ in V1',
      'LBBB can be diagnosed with a QRS duration of 90 ms as long as T waves are inverted in aVL',
      'Presence of a single PVC invalidates the diagnosis of underlying LBBB',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Complete LBBB requires QRS ≥120 ms, broad monophasic/notched R waves in I, aVL, V5–V6 without septal Q waves, and dominant negative rS/QS in V1. Normally, ST-T segments are DISCORDANT (opposite) to the terminal QRS. Acute coronary occlusion in LBBB is signalled by Sgarbossa / Smith-modified criteria: concordant STE ≥1 mm (5 pts), concordant STD ≥1 mm in V1–V3 (3 pts), or excessively discordant STE/S ratio ≤−0.25.',
    incorrectOptionExplanations: {
      '0': 'Correct: accurately states LBBB diagnostic criteria, appropriate discordance, and Smith-modified Sgarbossa ischaemia triggers.',
      '1': 'Discordant ST elevation in V1–V3 is normal and expected in uncomplicated LBBB when proportionate to deep S waves.',
      '2': 'Tall rSR′ in V1 with lateral S waves defines RBBB, not LBBB.',
      '3': 'Complete LBBB strictly requires QRS ≥120 ms (≥130 ms women / ≥140 ms men under strict Strauss criteria for true dyssynchrony).',
      '4': 'Underlying conducted sinus beats clearly demonstrate LBBB independent of occasional PVCs.',
    },
    pathophysiology:
      'Loss of left bundle conduction forces right-to-left transseptal depolarisation followed by delayed epicardial LV activation, reversing septal vectors and causing secondary discordant repolarisation.',
    clinicalManagementImplications:
      'In acute chest pain with LBBB, apply Sgarbossa / Smith-modified criteria and bedside echocardiography/serial hs-cTn rather than assuming every LBBB is an automatic STEMI.',
    examinationPearl:
      'Smith-modified Sgarbossa replaces the rigid ≥5 mm discordant STE cutoff with a proportional ST/S amplitude ratio ≤−0.25, improving sensitivity and specificity.',
    commonExaminationTrap:
      'Calling normal discordant ST elevation in V1–V3 during chronic LBBB an acute anteroseptal STEMI.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'ACS diagnosis in presence of LBBB' },
      { id: 'esc-2021-pacing-crt', section: 'Strict LBBB morphology criteria' },
    ],
    structuredInterpretationOverrides: {
      qrsMorphology: 'Complete LBBB pattern (broad lateral R waves, deep V1 rS/QS, discordant ST-T) with intermittent PVC.',
      finalInterpretation: 'Sinus rhythm with complete left bundle branch block and ventricular ectopy.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_012_b',
    link: LINK_012,
    ecgDomain: 'measurement',
    title: 'Complete LBBB — Caliper QRS Duration Measurement for CRT Thresholds (Template)',
    scenarioBody:
      'Measure the conducted sinus QRS duration across the widest precordial/limb lead on this authentic complete LBBB recording using the digital calipers. Why does distinguishing QRS 130–149 ms from QRS ≥150 ms directly alter CRT recommendation class?',
    patientDemographics: '69-year-old male with HFrEF and LBBB (simulated vignette)',
    medicalHistory: 'LVEF 30%, NYHA Class III despite 4 months of optimal GDMT.',
    clinicalExamination: 'Euvolaemic, BP 112/68 mmHg.',
    investigations: [],
    options: [
      'In sinus rhythm HFrEF (LVEF ≤35%) with LBBB, QRS ≥150 ms carries a Class I recommendation for CRT, whereas QRS 130–149 ms carries a Class IIa recommendation',
      'CRT is Class I only when QRS duration is <120 ms',
      'QRS duration has no impact on CRT benefit as long as LVEF is <45%',
      'QRS duration is measured strictly in lead aVR to obtain the narrowest value',
      'QRS ≥150 ms corresponds to 1.5 small squares at 25 mm/s paper speed',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both ESC 2021 Pacing/CRT and AHA/ACC/HFSA 2022 HF guidelines assign Class I to CRT in symptomatic HFrEF (LVEF ≤35%, sinus rhythm) with LBBB and QRS ≥150 ms, and Class IIa for LBBB with QRS 130–149 ms (while QRS <130 ms is Class III Harm in narrow-QRS HF without pacing indication).',
    incorrectOptionExplanations: {
      '0': 'Correct: 150 ms is the pivotal Class I vs Class IIa guideline threshold for CRT in LBBB HFrEF.',
      '1': 'CRT in QRS <130 ms without bradycardia pacing need is Class III (Harm; EchoCRT).',
      '2': 'Electrical dyssynchrony magnitude (QRS duration and LBBB morphology) is the strongest predictor of CRT super-response.',
      '3': 'Always measure the WIDEST QRS duration across simultaneous 12-lead alignment.',
      '4': 'At 25 mm/s, 150 ms = 3.75 small squares (nearly 4 small squares).',
    },
    pathophysiology:
      'Greater interventricular and intraventricular electrical delay (QRS ≥150 ms with true LBBB) yields larger mechanical resynchronisation and reverse LV remodelling with biventricular pacing.',
    clinicalManagementImplications:
      'Measure widest QRS duration precisely with calibrated digital calipers prior to device multidisciplinary team (MDT) review.',
    examinationPearl:
      'Specialist caliper validation of exact QRS duration on this authentic recording is required before automated numerical grading.',
    commonExaminationTrap:
      'Under-measuring LBBB QRS width by selecting a lead with an isoelectric initial/terminal segment, misclassifying a 156 ms Class I CRT candidate as <150 ms.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'CRT QRS duration thresholds' },
      { id: 'aha-acc-hfsa-2022-hf', section: 'CRT recommendations' },
    ],
    guidelineComparisonId: 'cmp-crt-indications',
    structuredInterpretationOverrides: {
      qrsDuration: 'Requires specialist caliper measurement (ms) to determine 130–149 ms vs ≥150 ms CRT tier.',
      finalInterpretation: 'Complete LBBB — awaiting specialist reference QRS duration validation.',
    },
    measurementChallenge: {
      parameter: 'qrs_duration',
      unit: 'ms',
      targetLead: 'V5',
      referenceValue: null,
      toleranceAbs: 12,
      specialistReferenceValidated: false,
      instruction:
        'Measure the widest conducted LBBB QRS duration from earliest onset to J-point using the digital calipers (ms).',
      clinicalInterpretationGuidance:
        'QRS ≥120 ms confirms complete LBBB; ≥150 ms in sinus rhythm HFrEF (LVEF ≤35%) meets Class I CRT indication.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_012_c',
    link: LINK_012,
    ecgDomain: 'management',
    title: 'Cardiac Resynchronisation Therapy (CRT) Selection in Symptomatic HFrEF with LBBB',
    scenarioBody:
      'A 69-year-old man with non-ischaemic dilated cardiomyopathy (LVEF 28%) remains in NYHA Class III despite 4 months of maximally tolerated sacubitril/valsartan, bisoprolol, eplerenone, and dapagliflozin. His ECG demonstrates sinus rhythm with complete LBBB (QRS 162 ms). Comparing ESC 2021 Pacing/CRT and AHA/ACC/HFSA 2022 HF guidelines, what is the strongest device recommendation?',
    patientDemographics: '69-year-old male with NYHA III HFrEF and LBBB 162 ms (simulated vignette)',
    medicalHistory: 'Non-ischaemic cardiomyopathy, LVEF 28% after >3 months quadruple GDMT, sinus rhythm.',
    clinicalExamination: 'BP 110/68 mmHg, regular pulse 64 bpm, mild exertional dyspnoea.',
    investigations: [
      { parameter: 'LVEF (TTE)', siValue: '28%', referenceRange: '≥55%', flag: 'Low' },
      { parameter: 'NT-proBNP', siValue: '1,840 pg/mL', referenceRange: '<125 pg/mL', flag: 'High' },
    ],
    options: [
      'Cardiac resynchronisation therapy (CRT; Class I in both ESC and ACC/AHA guidelines), with shared decision-making regarding CRT-P vs CRT-D given non-ischaemic aetiology and age (DANISH trial)',
      'Single-chamber VVI pacemaker without LV lead because sinus rhythm is present',
      'Defer CRT indefinitely because non-ischaemic cardiomyopathy does not respond to resynchronisation',
      'Discontinue beta-blocker and SGLT2 inhibitor once CRT is implanted',
      'Implant a subcutaneous ICD alone without resynchronisation pacing',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both ESC 2021 Pacing/CRT and AHA/ACC/HFSA 2022 HF assign Class I Level A to CRT for symptomatic HFrEF (LVEF ≤35%) in sinus rhythm with LBBB and QRS ≥150 ms despite ≥3 months of GDMT. Because his aetiology is non-ischaemic at age 69 (where DANISH showed smaller ICD survival benefit in older non-ischaemic patients receiving CRT), individualised CRT-P vs CRT-D discussion (considering CMR LGE scar and comorbidities) is appropriate.',
    incorrectOptionExplanations: {
      '0': 'Correct: Class I CRT indication, plus nuanced CRT-P vs CRT-D decision-making aligned with ESC 2021/2022 and DANISH.',
      '1': 'Single-chamber RV apical pacing worsens LV dyssynchrony and heart failure mortality.',
      '2': 'Non-ischaemic LBBB HFrEF patients actually show some of the highest rates of CRT super-response.',
      '3': 'Quadruple GDMT must be continued and often up-titrated further after CRT.',
      '4': 'S-ICD provides no cardiac resynchronisation pacing and omits the Class I mortality/morbidity benefit of CRT.',
    },
    pathophysiology:
      'Biventricular pacing restores synchronous septal-to-lateral LV contraction, reducing functional mitral regurgitation, lowering wall stress, and improving LVEF and survival.',
    clinicalManagementImplications:
      'Always verify ≥3 months of optimised quadruple GDMT (ARNI/ACEi, BB, MRA, SGLT2i) before finalising primary prevention device choice.',
    examinationPearl:
      'ESC 2022 VA/SCD and DANISH highlight individualised CRT-D vs CRT-P in older non-ischaemic HFrEF patients (especially factoring CMR scar/LGE), whereas ACC/AHA keeps primary ICD Class I for NICM LVEF ≤35%.',
    commonExaminationTrap:
      'Selecting an ICD-only device without CRT for a patient with LVEF 28% and LBBB QRS 162 ms.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 130,
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'CRT in HFrEF with LBBB ≥150 ms' },
      { id: 'aha-acc-hfsa-2022-hf', section: 'Device therapy in HFrEF' },
      { id: 'esc-2023-hf-update', section: 'Quadruple GDMT prior to device therapy' },
    ],
    guidelineComparisonId: 'cmp-crt-indications',
    trialReferenceIds: ['trial-danish', 'trial-dapa-hf', 'trial-paradigm-hf'],
    structuredInterpretationOverrides: {
      qrsMorphology: 'Complete LBBB.',
      nextManagementStep: 'Class I CRT implantation alongside continued quadruple HFrEF GDMT; individualise CRT-D vs CRT-P.',
    },
  }),

  // RECORDING 013 — COMPLETE RBBB + LAFB (BIFASCICULAR BLOCK)
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_013_a',
    link: LINK_013,
    ecgDomain: 'diagnosis',
    title: 'Bifascicular Block (Complete RBBB + LAFB) — Precision in Conduction Terminology',
    scenarioBody:
      'A 74-year-old man presents after a single brief syncopal episode while standing in a queue. Examine leads V1, V6, I, II, III, and aVF carefully. What is the exact conduction diagnosis?',
    patientDemographics: '74-year-old male presenting after syncope (simulated vignette)',
    medicalHistory: 'Hypertension, hyperlipidaemia; sudden syncope with rapid recovery and minor forehead bruise.',
    clinicalExamination: 'BP 134/78 mmHg, regular pulse, no aortic stenosis murmur.',
    investigations: [],
    options: [
      'Bifascicular block: complete right bundle branch block (RBBB) combined with left anterior fascicular block (LAFB)',
      'Isolated complete left bundle branch block (LBBB)',
      'Complete RBBB combined with left posterior fascicular block (LPFB)',
      'Pre-excitation syndrome (WPW) with left-sided accessory pathway',
      'Normal variant incomplete RBBB with normal axis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The tracing shows complete RBBB (wide QRS ≥120 ms, rSR′/R′ in V1, wide slurred S waves in I and V6) paired with marked left axis deviation (−45° to −90°, rS in II/III/aVF, qR in I/aVL) diagnostic of left anterior fascicular block (LAFB)—together constituting bifascicular block.',
    incorrectOptionExplanations: {
      '0': 'Correct: complete RBBB + LAFB is the commonest form of bifascicular block.',
      '1': 'LBBB lacks an rSR′ in V1 and wide terminal S wave in V6.',
      '2': 'RBBB + LPFB produces right axis deviation (+90° to +180°), not marked left axis deviation.',
      '3': 'WPW displays a short PR interval and initial QRS slurring (delta wave), whereas RBBB delays terminal QRS activation.',
      '4': 'Marked left axis deviation and wide complete RBBB QRS ≥120 ms exclude benign isolated IRBBB.',
    },
    pathophysiology:
      'Conduction is blocked in both the right bundle branch and the anterior fascicle of the left bundle, leaving ventricular activation dependent solely on the left posterior fascicle.',
    clinicalManagementImplications:
      'Syncope in a patient with bifascicular block is a red-flag presentation for intermittent complete infranodal AV block requiring structured risk stratification (EP study / ILR / pacing).',
    examinationPearl:
      'Note that RBBB + LAFB + first-degree AV block is often informally called "trifascicular block", though PR prolongation may still lie in the AV node rather than the remaining posterior fascicle—making EP HV-interval testing decisive.',
    commonExaminationTrap:
      'Calling isolated RBBB + LAFB "LBBB" because of the marked left axis deviation, overlooking the diagnostic rSR′ in V1.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Bifascicular block evaluation' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Bundle branch and fascicular blocks' },
    ],
    structuredInterpretationOverrides: {
      cardiacAxis: 'Marked left axis deviation (requires specialist angle measurement to confirm ≤−45°).',
      qrsMorphology: 'Complete RBBB (V1 rSR′, lateral wide S waves) + LAFB (rS in II/III/aVF, qR in I/aVL).',
      finalInterpretation: 'Sinus rhythm with bifascicular block (CRBBB + LAFB).',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_013_b',
    link: LINK_013,
    ecgDomain: 'measurement',
    title: 'Bifascicular Block — Measuring Initial/Mean Frontal QRS Axis in RBBB + LAFB (Template)',
    scenarioBody:
      'When determining whether a patient with complete RBBB also has coexisting LAFB, measure the frontal-plane QRS axis using the limb leads (I, II, aVF) on this authentic recording. Which measurement pitfall must be avoided when assessing axis in RBBB?',
    patientDemographics: '74-year-old male with bifascicular block (simulated vignette)',
    medicalHistory: 'Syncope evaluation.',
    clinicalExamination: 'Stable.',
    investigations: [],
    options: [
      'Evaluate the initial 60–80 ms (LV activation) and net deflection across I, II, and aVF (confirming axis ≤−45° with net-negative lead II), rather than letting the delayed terminal RV S wave in lead I mislead you',
      'Ignore leads II, III, and aVF whenever RBBB is present',
      'An axis of +45° confirms left anterior fascicular block in the presence of RBBB',
      'Measure frontal axis exclusively from lead V1',
      'LAFB can only be diagnosed when QRS duration is <80 ms',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In RBBB, the late terminal QRS represents delayed right ventricular activation (producing a wide S wave in lead I), whereas the first 60–80 ms reflects left ventricular depolarisation via the left fascicles. Coexisting LAFB shifts the LV/mean frontal axis sharply leftward (≤−45°), producing deep S waves (rS) in II, III, and aVF.',
    incorrectOptionExplanations: {
      '0': 'Correct: inspecting early LV forces and confirming deep rS (net negative) in II/III/aVF reliably identifies LAFB alongside RBBB.',
      '1': 'Inferior limb leads (II, III, aVF) are essential for diagnosing LAFB.',
      '2': '+45° is a normal axis, not LAFB (which requires ≤−45°).',
      '3': 'V1 is a horizontal precordial lead and does not measure frontal-plane axis.',
      '4': 'When combined with complete RBBB, total QRS duration is ≥120 ms due to the right bundle delay.',
    },
    pathophysiology:
      'Because RBBB spares initial septal and LV activation, LAFB remains fully recognisable on the 12-lead ECG.',
    clinicalManagementImplications:
      'Identifying LAFB on top of RBBB upgrades the finding from isolated RBBB to bifascicular block, altering syncope management substantially.',
    examinationPearl:
      'Specialist caliper validation of exact frontal QRS axis on this authentic recording is required before automated numerical grading.',
    commonExaminationTrap:
      'Being misled by the broad terminal RBBB S wave in lead I into calling the axis "rightward" despite deep rS waves in II, III, and aVF.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 120,
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'ECG criteria for bifascicular block' }],
    structuredInterpretationOverrides: {
      cardiacAxis: 'Requires specialist measurement (leads I, II, aVF) to confirm marked LAD ≤−45°.',
      finalInterpretation: 'Bifascicular block (CRBBB + LAFB) — awaiting specialist frontal axis reference validation.',
    },
    measurementChallenge: {
      parameter: 'frontal_qrs_axis',
      unit: 'deg',
      targetLead: 'I+aVF',
      referenceValue: null,
      toleranceAbs: 10,
      specialistReferenceValidated: false,
      instruction:
        'Measure net QRS voltage in leads I and aVF (checking lead II polarity) to report the frontal-plane QRS axis (degrees).',
      clinicalInterpretationGuidance:
        'Marked left axis deviation (≤−45° with rS in II/III/aVF and qR in I/aVL) alongside complete RBBB defines bifascicular block.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_013_c',
    link: LINK_013,
    ecgDomain: 'management',
    title: 'Syncope with Bifascicular Block — EP Study (HV ≥70 ms), Empirical Pacing & ILR',
    scenarioBody:
      'A 74-year-old man with bifascicular block (CRBBB + LAFB, ECG shown) has unexplained recurrent syncope with injury. Echocardiography shows normal LVEF (60%) and no structural valve disease; inpatient telemetry shows no spontaneous AV block. Under ESC 2021 Pacing and ACC/AHA/HRS 2018 Bradycardia guidelines, what is the most appropriate next management approach?',
    patientDemographics: '74-year-old male with unexplained syncope and bifascicular block (simulated vignette)',
    medicalHistory: 'Two abrupt syncopal episodes with facial injury; LVEF 60%; no orthostatic hypotension or arrhythmia captured on 48-h telemetry.',
    clinicalExamination: 'Normal cardiovascular and neurological examination.',
    investigations: [
      { parameter: 'LVEF (TTE)', siValue: '60%', referenceRange: '≥55%', flag: 'Normal' },
    ],
    options: [
      'Perform an electrophysiology study (implanting a permanent pacemaker Class I if baseline HV interval ≥70 ms or His-Purkinje block on pacing) — or consider empirical pacing (Class IIb) / implantable loop recorder if EP study is negative or deferred',
      'Discharge with reassurance only because normal LVEF excludes cardiac syncope',
      'Initiate flecainide to prevent reflex syncope',
      'Implant a primary prevention ICD immediately despite LVEF 60% and no structural scar',
      'Withhold all device evaluation unless asymptomatic bifascicular block also qualifies for Class I pacing',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In unexplained syncope with bifascicular block and preserved LVEF, both ESC 2021 Pacing and ACC/AHA/HRS 2018 Bradycardia guidelines support an electrophysiology study (Class IIa): finding a prolonged HV interval ≥70 ms or pacing-induced infra-Hisian block is a Class I indication for permanent pacing. If EP study is negative, an implantable loop recorder (ILR, Class I in ESC) is recommended; in selected elderly/frail patients with recurrent injurious syncope, empirical pacing is Class IIb. (Note: ASYMPTOMATIC isolated bifascicular block is Class III—no pacing.)',
    incorrectOptionExplanations: {
      '0': 'Correct: accurately captures the ESC 2021 & ACC/AHA/HRS 2018 pathway for syncope + bifascicular block (EP study HV ≥70 ms → Class I pacing; negative EP → ILR; selected empirical pacing IIb).',
      '1': 'Unexplained syncope with bifascicular block carries substantial risk of intermittent complete AV block despite normal LVEF.',
      '2': 'Class IC drugs prolong His-Purkinje conduction (HV interval) and can precipitate complete heart block!',
      '3': 'ICD is not indicated for isolated conduction disease with LVEF 60% and no ventricular arrhythmia or high-risk cardiomyopathy.',
      '4': 'Asymptomatic bifascicular block does NOT warrant pacing (Class III), whereas unexplained syncope requires active workup.',
    },
    pathophysiology:
      'Prolonged HV interval (≥70 ms) demonstrates critical infranodal His-Purkinje disease in the sole remaining fascicle, predicting high rate of progression to complete heart block.',
    clinicalManagementImplications:
      'Contrast carefully: (1) Asymptomatic bifascicular block → NO pacing (Class III); (2) Alternating BBB → Class I pacing even if asymptomatic; (3) Syncope + bifascicular block → EP study (HV ≥70 ms → Class I pacing) or ILR/empirical pacing.',
    examinationPearl:
      'HV interval ≥70 ms (or ≥100 ms / infra-His block) during EP study in syncope + bifascicular block = Class I permanent pacemaker.',
    commonExaminationTrap:
      'Confusing asymptomatic bifascicular block (Class III, no pacing) with alternating bundle branch block (Class I pacing even without symptoms).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 130,
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Syncope and bifascicular block (HV ≥70 ms)' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Evaluation of syncope with bundle branch block' },
    ],
    guidelineComparisonId: 'cmp-bradycardia-pacing',
    structuredInterpretationOverrides: {
      qrsMorphology: 'Bifascicular block (CRBBB + LAFB).',
      nextManagementStep: 'EP study (Class I pacing if HV ≥70 ms / infra-His block); ILR if negative; consider empirical pacing in recurrent injurious syncope.',
    },
  }),

  // RECORDING 014 — ISOLATED LAFB
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_014_a',
    link: LINK_014,
    ecgDomain: 'diagnosis',
    title: 'Left Anterior Fascicular Block — Diagnostic Limb-Lead Criteria & Exclusion of Inferior MI',
    scenarioBody:
      'A 61-year-old man with long-standing hypertension undergoes a routine 12-lead ECG. Examine the limb leads (I, II, III, aVL, aVF) and QRS duration carefully. Which combination of findings confirms isolated left anterior fascicular block (LAFB) rather than prior inferior myocardial infarction?',
    patientDemographics: '61-year-old male with hypertension (simulated vignette)',
    medicalHistory: 'Hypertension for 12 years; no prior chest pain or myocardial infarction.',
    clinicalExamination: 'BP 138/84 mmHg, regular pulse, normal heart sounds.',
    investigations: [],
    options: [
      'Marked left axis deviation (−45° to −90°) with qR in I/aVL, rS (initial positive r wave) in II/III/aVF, and QRS duration <120 ms',
      'Deep pathological Q waves (QS complexes without initial r waves) in II, III, and aVF with normal axis +60°',
      'Right axis deviation (+110°) with rS in I/aVL and qR in II/III/aVF',
      'QRS duration 155 ms with broad monophasic R waves in V5–V6',
      'Short PR interval <100 ms with delta waves in all inferior leads',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Isolated LAFB is defined by frontal QRS axis between −45° and −90°, small q with tall R (qR) in I and aVL, small initial r with deep S (rS) in II, III, and aVF (often with SIII > SII), delayed intrinsicoid deflection in aVL (≥45 ms), and QRS duration <120 ms. The preserved initial positive r wave in II/III/aVF differentiates LAFB from inferior MI QS waves.',
    incorrectOptionExplanations: {
      '0': 'Correct: exact diagnostic triad of LAFB (axis ≤−45°, qR in I/aVL, rS in II/III/aVF, QRS <120 ms).',
      '1': 'Inferior QS complexes without initial r waves suggest prior inferior MI rather than pure LAFB.',
      '2': 'Right axis deviation with rS in I/aVL and qR in II/III/aVF defines left POSTERIOR fascicular block (LPFB), a diagnosis of exclusion.',
      '3': 'QRS 155 ms with broad lateral R waves represents complete LBBB.',
      '4': 'Short PR + delta waves represent WPW pre-excitation.',
    },
    pathophysiology:
      'Block in the thin, single-blood-supply (LAD septal perforator) left anterior fascicle forces initial depolarisation inferiorly/rightward via the posterior fascicle (initial q in I/aVL, initial r in II/III/aVF) followed by delayed unopposed superior-leftward activation (tall R in I/aVL, deep S in II/III/aVF).',
    clinicalManagementImplications:
      'LAFB can mimic or mask inferior MI and artificially inflate R-wave amplitude in aVL (affecting Cornell/aVL LVH voltage criteria).',
    examinationPearl:
      'Remember the vector sequence of LAFB: initial downward-rightward activation (r in II/III/aVF, q in I/aVL) → late upward-leftward activation (deep S in II/III/aVF, tall R in I/aVL).',
    commonExaminationTrap:
      'Over-diagnosing LVH by lead aVL voltage alone when marked LAFB is present (LAFB shifts electrical forces toward aVL).',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 105,
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'Fascicular block ECG criteria' }],
    structuredInterpretationOverrides: {
      cardiacAxis: 'Marked left axis deviation (≤−45°; requires specialist angle measurement).',
      qrsMorphology: 'qR in I/aVL and rS in II/III/aVF with QRS <120 ms (isolated LAFB).',
      finalInterpretation: 'Sinus rhythm with left anterior fascicular block (LAFB).',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_014_b',
    link: LINK_014,
    ecgDomain: 'measurement',
    title: 'LAFB — Frontal-Plane Axis Measurement Beyond −45° (Template)',
    scenarioBody:
      'Use the digital calipers in leads I and aVF on this authentic LAFB tracing to measure net QRS amplitude and calculate the frontal-plane QRS axis. Which axis range confirms marked left axis deviation consistent with LAFB?',
    patientDemographics: '61-year-old male with hypertension (simulated vignette)',
    medicalHistory: 'Routine clinic ECG.',
    clinicalExamination: 'Normal cardiovascular examination.',
    investigations: [],
    options: [
      'Frontal QRS axis between −45° and −90° (with lead II clearly net negative, S > R)',
      'Frontal QRS axis between 0° and +90°',
      'Frontal QRS axis between +90° and +180°',
      'Frontal QRS axis strictly between −5° and −25°',
      'Frontal QRS axis between +180° and −90° (northwest extreme axis)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'AHA/ACCF/HRS and ESC criteria require frontal QRS axis between −45° and −90° (making lead II distinctly net negative) alongside qR in I/aVL and rS in II/III/aVF for formal diagnosis of LAFB.',
    incorrectOptionExplanations: {
      '0': 'Correct: −45° to −90° is the standard diagnostic frontal axis window for LAFB.',
      '1': '0° to +90° is normal frontal axis.',
      '2': '+90° to +180° represents right axis deviation (RVH, LPFB, lateral MI).',
      '3': '−5° to −25° is within the normal adult axis range (−30° to +90°).',
      '4': 'Extreme northwest axis (−90° to ±180°) suggests VT, severe RVH, hyperkalaemia, or lead reversal.',
    },
    pathophysiology:
      'Unopposed late superior-leftward activation of the anterolateral LV wall drives the mean frontal vector past −45°.',
    clinicalManagementImplications:
      'Confirming axis ≤−45° distinguishes true LAFB from mild physiological leftward axis shift.',
    examinationPearl:
      'Specialist caliper validation of exact frontal axis on this authentic recording is required before automated numerical grading.',
    commonExaminationTrap:
      'Calling an axis of −20° "LAFB" simply because lead aVF is slightly negative.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 115,
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'LAFB frontal axis threshold' }],
    structuredInterpretationOverrides: {
      cardiacAxis: 'Requires specialist measurement (leads I and aVF) to confirm −45° to −90°.',
      finalInterpretation: 'LAFB — awaiting specialist frontal QRS axis reference validation.',
    },
    measurementChallenge: {
      parameter: 'frontal_qrs_axis',
      unit: 'deg',
      targetLead: 'I+aVF',
      referenceValue: null,
      toleranceAbs: 10,
      specialistReferenceValidated: false,
      instruction:
        'Measure net QRS voltage (R minus S/Q) in leads I and aVF with digital calipers and calculate the frontal QRS axis (degrees).',
      clinicalInterpretationGuidance:
        'LAFB requires marked left axis deviation (−45° to −90°), qR in I/aVL, rS in II/III/aVF, and QRS <120 ms.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_014_c',
    link: LINK_014,
    ecgDomain: 'management',
    title: 'Clinical Management of Isolated Asymptomatic Left Anterior Fascicular Block',
    scenarioBody:
      'A 61-year-old asymptomatic man with controlled hypertension is found to have isolated left anterior fascicular block (ECG shown, normal PR interval, narrow QRS <120 ms). He has no syncope, presyncope, or chest pain. What is the most appropriate management strategy?',
    patientDemographics: '61-year-old male with isolated LAFB (simulated vignette)',
    medicalHistory: 'Hypertension controlled on perindopril 4 mg; walks briskly without symptoms.',
    clinicalExamination: 'BP 126/78 mmHg, regular pulse 68 bpm, normal exam.',
    investigations: [],
    options: [
      'Reassure that isolated asymptomatic LAFB does not warrant permanent pacing or EP study; optimise blood pressure and evaluate clinically for underlying structural heart disease if indicated',
      'Implant a prophylactic dual-chamber pacemaker to prevent progression to complete AV block',
      'Refer immediately for invasive electrophysiology study and HV-interval measurement',
      'Discontinue ACE inhibitor therapy because perindopril causes fascicular block',
      'Restrict all moderate aerobic exercise indefinitely',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Isolated asymptomatic LAFB is a common finding in older adults and hypertensive patients with low annual risk of progressing to high-grade AV block. Permanent pacing (Class III) and routine EP studies are NOT indicated. Focus on hypertension control and clinical screening for underlying structural heart disease where appropriate.',
    incorrectOptionExplanations: {
      '0': 'Correct: isolated asymptomatic LAFB requires no pacing or EP study; manage underlying hypertension/CV risk factors.',
      '1': 'Permanent pacing is Class III (no benefit/harm) in isolated asymptomatic fascicular or bundle branch block.',
      '2': 'EP study is reserved for unexplained syncope or suspected infranodal conduction disease, not asymptomatic isolated LAFB.',
      '3': 'ACE inhibitors do not cause fascicular block and are first-line therapy for hypertension.',
      '4': 'Asymptomatic isolated LAFB requires no exercise restriction.',
    },
    pathophysiology:
      'Because both the right bundle and the large, dual-blood-supply left posterior fascicle remain intact, isolated LAFB rarely causes bradyarrhythmic syncope on its own.',
    clinicalManagementImplications:
      'Document baseline LAFB clearly in the patient record so future clinicians can detect progression to bifascicular block or AV delay.',
    examinationPearl:
      'Isolated LAFB is common and benign; isolated LPFB is rare and usually implies more extensive myocardial disease or ischaemia.',
    commonExaminationTrap:
      'Ordering unnecessary Holter monitors or EP studies in completely asymptomatic patients with isolated LAFB.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Asymptomatic fascicular/bundle branch block' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Isolated fascicular block management' },
    ],
    structuredInterpretationOverrides: {
      finalInterpretation: 'Isolated left anterior fascicular block.',
      nextManagementStep: 'Reassure; no pacing or EP study indicated; continue hypertension optimisation.',
    },
  }),

  // RECORDING 015 — ANTEROSEPTAL MI (ASMI:100, SR:0)
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_015_a',
    link: LINK_015,
    ecgDomain: 'diagnosis',
    title: 'Anteroseptal Myocardial Infarction Pattern — Precordial V1–V3 Localisation & LAD Territory',
    scenarioBody:
      'A 60-year-old male smoker presents with severe central crushing chest pain radiating to the left arm and diaphoresis for 75 minutes. Inspect the precordial leads (V1–V6) and limb leads systematically. Which anatomical territory and culprit coronary artery best correspond to precordial V1–V3 infarction/ischaemia patterns?',
    patientDemographics: '60-year-old male presenting with acute chest pain (simulated vignette)',
    medicalHistory: '35-pack-year smoking history, hyperlipidaemia; no prior MI.',
    clinicalExamination: 'BP 134/84 mmHg, diaphoretic, S4 gallop, clear lung fields (Killip Class I).',
    investigations: [],
    options: [
      'Anteroseptal left ventricular territory — left anterior descending (LAD) coronary artery',
      'Isolated right ventricular free wall — distal right coronary artery marginal branch',
      'Inferior diaphragmatic wall — dominant right coronary artery distal to RV branch',
      'Isolated high lateral wall — first obtuse marginal branch of left circumflex artery',
      'Isolated posterior basal wall — posterolateral branch without precordial V1–V3 QS/anterior injury',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Pathological QS complexes, poor/absent R-wave progression, and ST-T injury changes localised to leads V1–V3 (extending into V4) localise to the anteroseptal myocardium supplied by the left anterior descending (LAD) coronary artery and its septal perforators.',
    incorrectOptionExplanations: {
      '0': 'Correct: V1–V3(–V4) localises to the anteroseptal territory supplied by the LAD.',
      '1': 'Isolated RV infarction is assessed via right-sided precordial leads V3R–V4R alongside inferior MI.',
      '2': 'Inferior wall infarction manifests primarily in leads II, III, and aVF.',
      '3': 'High lateral infarction localises to leads I and aVL (often with reciprocal inferior depression).',
      '4': 'Isolated posterior MI produces tall broad R waves and ST depression in V1–V3 (mirror image) with STE in V7–V9, not anterior QS complexes.',
    },
    pathophysiology:
      'Acute plaque rupture and occlusive thrombosis in the LAD interrupts perfusion to the anterior interventricular septum and anterior LV wall, abolishing initial septal/anterior R-wave forces and creating epicardial injury currents.',
    clinicalManagementImplications:
      'Proximal LAD occlusion carries the highest risk of anterior cardiogenic shock, acute heart failure, LV apical thrombus, and late ventricular arrhythmias; rapid primary PCI is paramount.',
    examinationPearl:
      'In acute anterior STEMI, ST elevation in aVR + V1 (>V2) and right bundle branch block / LAFB strongly suggest proximal LAD occlusion BEFORE the first septal perforator.',
    commonExaminationTrap:
      'Waiting for high-sensitivity troponin results before activating the primary PCI cath lab when acute clinical presentation and ECG already confirm acute transmural coronary occlusion.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 115,
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'STEMI ECG localisation and immediate activation' },
      { id: 'acc-aha-2025-acs', section: 'Acute anterior MI recognition' },
    ],
    structuredInterpretationOverrides: {
      rWaveProgression: 'Abnormal precordial V1–V3 R-wave progression / anteroseptal infarction pattern.',
      finalInterpretation: 'Anteroseptal myocardial infarction pattern (LAD territory; correlate acutely vs chronic on trace).',
      differentialDiagnoses: 'Acute/recent anteroseptal MI; prior anteroseptal scar; LVH/LBBB pseudo-infarction.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_015_b',
    link: LINK_015,
    ecgDomain: 'measurement',
    title: 'Anterior Precordial ST-Segment Thresholds — Sex & Age-Specific V2–V3 Cutoffs (Template)',
    scenarioBody:
      'Use the digital voltage calipers on leads V2 and V3 of this authentic anteroseptal MI recording to measure J-point ST deviation relative to the TP/PR baseline. What exact sex- and age-specific J-point elevation cutoffs define STEMI criteria in leads V2–V3 under Universal MI / ESC 2023 / ACC-AHA 2025 guidelines?',
    patientDemographics: '60-year-old male with suspected anterior ACS (simulated vignette)',
    medicalHistory: 'Acute ischaemic chest pain presentation.',
    clinicalExamination: 'Diaphoretic, Killip Class I.',
    investigations: [],
    options: [
      'In leads V2–V3: ≥0.20 mV (2.0 mm) in men ≥40 years, ≥0.25 mV (2.5 mm) in men <40 years, and ≥0.15 mV (1.5 mm) in women; ≥0.10 mV (1.0 mm) in all other contiguous leads',
      'Uniform ≥0.50 mV (5.0 mm) in V2–V3 regardless of age or sex',
      'Uniform ≥0.05 mV (0.5 mm) in V2–V3 in all adults',
      'ST elevation is measured at the peak of the T wave rather than the J-point',
      'Women require higher V2–V3 ST elevation thresholds (≥0.30 mV) than young men',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Because healthy young men exhibit physiological J-point elevation in V2–V3, the Fourth Universal Definition of MI, ESC 2023 ACS, and ACC/AHA 2025 ACS specify lead V2–V3 J-point cutoffs of ≥2.0 mm (0.20 mV) in men ≥40 years, ≥2.5 mm (0.25 mV) in men <40 years, and ≥1.5 mm (0.15 mV) in women of any age (and ≥1.0 mm / 0.10 mV in all other standard leads).',
    incorrectOptionExplanations: {
      '0': 'Correct: exact Universal MI / ESC / ACC-AHA J-point elevation thresholds for V2–V3.',
      '1': 'Requiring 5 mm would miss the vast majority of acute anterior STEMIs.',
      '2': '0.5 mm (0.05 mV) is the threshold for posterior leads V7–V9 (and V3R–V4R), not V2–V3.',
      '3': 'ST elevation is measured strictly at the J-point (end of QRS).',
      '4': 'Women have a LOWER (not higher) V2–V3 threshold: ≥1.5 mm (0.15 mV).',
    },
    pathophysiology:
      'Normal early repolarisation in young adult males elevates baseline V2–V3 J-points, necessitating sex- and age-adjusted diagnostic cutoffs to preserve specificity without losing sensitivity in women.',
    clinicalManagementImplications:
      'Always integrate caliper J-point measurements with dynamic serial ECGs, hyperacute T-wave morphology, and reciprocal changes—borderline ST shifts with ongoing ischaemic pain still warrant urgent angiography.',
    examinationPearl:
      'Specialist caliper validation of exact V2 ST deviation on this authentic recording is required before automated numerical grading.',
    commonExaminationTrap:
      'Applying the 2.0 mm male threshold to a 62-year-old woman with 1.6 mm V2–V3 ST elevation and delaying primary PCI.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'STEMI J-point elevation thresholds' },
      { id: 'acc-aha-2025-acs', section: 'Universal MI ECG criteria' },
    ],
    structuredInterpretationOverrides: {
      stSegmentAbnormalities: 'Requires specialist J-point voltage measurement (mV) in V2–V3 on calibrated trace.',
      finalInterpretation: 'Anteroseptal MI pattern — awaiting specialist ST deviation reference validation.',
    },
    measurementChallenge: {
      parameter: 'st_deviation',
      unit: 'mV',
      targetLead: 'V2',
      referenceValue: null,
      toleranceAbs: 0.05,
      specialistReferenceValidated: false,
      instruction:
        'Measure J-point ST deviation in lead V2 relative to the TP/PR baseline using the digital voltage calipers (mV, signed).',
      clinicalInterpretationGuidance:
        'V2–V3 STEMI cutoffs: ≥0.20 mV (men ≥40 y), ≥0.25 mV (men <40 y), ≥0.15 mV (women). Remember 0.10 mV = 1 mm at 10 mm/mV gain.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_015_c',
    link: LINK_015,
    ecgDomain: 'management',
    title: 'Primary PCI Timelines, Radial Access & Complete Revascularisation in Anterior STEMI',
    scenarioBody:
      'A 60-year-old man presents to a PCI-capable centre 75 minutes after onset of acute anterior STEMI (LAD territory). He is haemodynamically stable (BP 132/80 mmHg, Killip I). Emergency radial angiography confirms thrombotic proximal LAD occlusion (successfully stented) plus an 85% mid-right coronary artery stenosis without cardiogenic shock. Under ESC 2023 ACS and ACC/AHA 2025 ACS guidelines (informed by COMPLETE), what is the optimal management strategy?',
    patientDemographics: '60-year-old male post-primary PCI for anterior STEMI with multivessel CAD (simulated vignette)',
    medicalHistory: 'Successful proximal LAD primary PCI, non-culprit 85% mid-RCA stenosis, no cardiogenic shock.',
    clinicalExamination: 'Pain-free post-PCI, BP 124/76 mmHg, Killip I.',
    investigations: [],
    options: [
      'Perform primary PCI via radial access within guideline timelines (≤60 min at PCI centre / ≤120 min FMC-to-wire overall), initiate potent P2Y12 + aspirin DAPT and high-intensity statin, and perform staged or index complete revascularisation of the severe non-culprit RCA lesion (Class I, COMPLETE trial)',
      'Withhold PCI of the non-culprit 85% RCA stenosis permanently unless cardiogenic shock develops',
      'Administer full-dose fibrinolysis at a PCI-capable hospital before angiography',
      'Prefer femoral over radial access routinely to reduce vascular bleeding',
      'Routinely prescribe ticagrelor monotherapy without aspirin from hour 1 of STEMI',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both ESC 2023 ACS and ACC/AHA 2025 ACS guidelines assign Class I to primary PCI via radial access (over femoral) within ≤60 min (PCI-capable hospital) / ≤120 min (transfer FMC-to-wire), potent P2Y12 inhibitor (prasugrel or ticagrelor) + aspirin, and COMPLETE revascularisation of significant non-culprit stenoses during the index procedure or within 45 days in haemodynamically stable STEMI (COMPLETE trial).',
    incorrectOptionExplanations: {
      '0': 'Correct: radial primary PCI within timeline + potent DAPT + complete revascularisation of non-culprit multivessel disease in stable STEMI (Class I).',
      '1': 'In stable STEMI WITHOUT cardiogenic shock, complete revascularisation reduces CV death and MI (COMPLETE); it is ONLY in cardiogenic shock (CULPRIT-SHOCK) where immediate culprit-only PCI is preferred.',
      '2': 'Primary PCI is strictly superior to fibrinolysis when deliverable within 120 minutes (Class I).',
      '3': 'Radial access is Class I over femoral access because it reduces major bleeding and mortality.',
      '4': 'Initial DAPT (aspirin + potent P2Y12) is mandatory in acute STEMI.',
    },
    pathophysiology:
      'Early epicardial recanalisation salvages jeopardised anterior myocardium, while staged/index treatment of vulnerable non-culprit plaques reduces recurrent MI and ischaemia-driven revascularisation.',
    clinicalManagementImplications:
      'Contrast carefully: Stable multivessel STEMI → Complete revascularisation (Class I, COMPLETE); Cardiogenic shock multivessel STEMI → Culprit-only index PCI (Class I, CULPRIT-SHOCK).',
    examinationPearl:
      'COMPLETE trial (NEJM 2019) cemented Class I complete revascularisation in stable multivessel STEMI (index or within 45 days).',
    commonExaminationTrap:
      'Confusing CULPRIT-SHOCK (culprit-only in cardiogenic shock) with stable multivessel STEMI (where COMPLETE supports complete revascularisation).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 125,
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Primary PCI timelines and multivessel revascularisation' },
      { id: 'acc-aha-2025-acs', section: 'STEMI reperfusion and complete revascularisation' },
    ],
    guidelineComparisonId: 'cmp-acs-management',
    trialReferenceIds: ['trial-complete'],
    structuredInterpretationOverrides: {
      finalInterpretation: 'Anteroseptal MI (LAD territory).',
      nextManagementStep: 'Radial primary PCI within ≤60/120 min, potent DAPT, high-intensity statin, and Class I complete revascularisation of severe non-culprit CAD (stable STEMI).',
    },
  }),
];
