/**
 * Protected Server-Side General Cardiology Question Bank — Batch 1B (GC-0014 to GC-0025)
 * Categories: Arrhythmias (3), EP & Cardiac Devices (3), Valvular Heart Disease (4),
 * Echocardiography Principles (2).
 * Strictly server-only unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_01B: CardiologyQuestion[] = [
  // GC-0014 | Arrhythmias | Advanced | correctIndex 3
  buildGeneralCardiologyQuestion({
    id: 'GC-0014',
    batchId: 'phase-7a-batch-01',
    title: 'Emergency Cardioversion in Haemodynamically Unstable Pre-Excited AF',
    category: 'Arrhythmias',
    subcategory: 'Pre-excited AF / Wolff-Parkinson-White syndrome',
    learningObjective:
      'Recognise pre-excited atrial fibrillation on ECG and deliver immediate synchronised cardioversion while avoiding AV nodal blockers.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '29-year-old man presenting with palpitations, dizziness, and diaphoresis',
    medicalHistory: 'Intermittent palpitations since adolescence; no structural heart disease.',
    clinicalExamination:
      'Pale and anxious. BP 82/50 mmHg, HR 215 bpm irregularly irregular, cool extremities, SpO2 97% on air.',
    clinicalVignette:
      'A 29-year-old man presents with acute palpitations and presyncope. His blood pressure is 82/50 mmHg. The 12-lead ECG shows a very rapid, irregularly irregular wide-complex tachycardia with varying QRS morphologies and shortest R–R intervals of 230 ms (ventricular rate 190–250 bpm). Which immediate intervention is most appropriate?',
    investigations: [
      { parameter: '12-lead ECG', siValue: 'Irregularly irregular broad-complex tachycardia, beat-to-beat QRS variation, shortest R–R 230 ms', flag: 'Critical' },
      { parameter: 'Blood pressure', siValue: '82/50 mmHg', referenceRange: '90–139/60–89 mmHg', flag: 'Critical' },
      { parameter: 'Serum potassium', siValue: '4.1 mmol/L', conventionalValue: '4.1 mEq/L', referenceRange: '3.5–5.0 mmol/L', flag: 'Normal' },
    ],
    options: [
      'Intravenous adenosine 6 mg rapid bolus followed by 12 mg',
      'Intravenous verapamil 5 mg over 2 minutes',
      'Intravenous digoxin 500 µg loading infusion',
      'Immediate synchronised direct-current cardioversion',
      'Intravenous amiodarone 300 mg bolus followed by metoprolol 5 mg IV',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Fast, broad, irregular tachycardia with varying QRS widths and shortest pre-excited R–R <250 ms is pre-excited atrial fibrillation across a manifest accessory pathway (WPW). With hypotension (BP 82/50 mmHg), immediate synchronised DC cardioversion is Class I, Level B. AV nodal blockers (adenosine, verapamil, diltiazem, digoxin, beta-blockers, IV amiodarone) are Class III contraindicated because they facilitate unopposed conduction down the accessory pathway and precipitate VF.',
    incorrectOptionExplanations: {
      '0': 'Adenosine blocks the AV node and shortens atrial refractoriness, risking acceleration down the accessory pathway into VF.',
      '1': 'Verapamil blocks the AV node and induces reflex sympathetic surge, precipitating VF.',
      '2': 'Digoxin shortens accessory pathway anterograde refractoriness while blocking the AV node (Class III harm).',
      '4': 'Both IV amiodarone and metoprolol carry Class III harm warnings in pre-excited AF; in haemodynamically STABLE pre-excited AF, IV procainamide or ibutilide (or DC cardioversion) is preferred.',
    },
    pathophysiology:
      'Accessory pathways with short anterograde effective refractory periods (<250 ms) lack decremental conduction, permitting rapid atrial fibrillatory wavefronts to directly excite ventricles and degenerate into VF.',
    clinicalReasoning:
      'Recognise "FBI" (Fast, Broad, Irregular) tachycardia -> pre-excited AF -> haemodynamically unstable -> immediate synchronised cardioversion + inpatient EP ablation.',
    clinicalManagementImplications:
      'Perform synchronised biphasic cardioversion under brief sedation with defibrillator backup, inspect baseline ECG for delta waves, and refer for definitive catheter ablation (Class I).',
    examinationPearl:
      'Avoid ABCD drugs in pre-excited AF: Adenosine, Beta-blockers, Calcium channel blockers, Digoxin (and IV amiodarone).',
    commonExaminationTrap:
      'Administering IV amiodarone reflexively to any wide-complex tachycardia without recognising irregular pre-excited AF.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'Class 1', levelOfEvidence: 'LOE B-NR' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  // GC-0015 | Arrhythmias | Advanced | correctIndex 4
  buildGeneralCardiologyQuestion({
    id: 'GC-0015',
    batchId: 'phase-7a-batch-01',
    title: 'Early Rhythm Control Outcomes in Recent-Onset AF (EAST-AFNET 4)',
    category: 'Arrhythmias',
    subcategory: 'Early rhythm control and catheter ablation',
    learningObjective:
      'Apply EAST-AFNET 4 results to recommend early rhythm control alongside uninterrupted oral anticoagulation in recent-onset AF with cardiovascular comorbidities.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '71-year-old man with AF diagnosed 3 months ago, hypertension, and prior TIA',
    medicalHistory: 'Paroxysmal AF (2 symptomatic episodes), hypertension, T2DM, prior TIA 2 years ago; takes apixaban 5 mg BD, bisoprolol 5 mg, ramipril 10 mg, empagliflozin 10 mg.',
    clinicalExamination:
      'BP 126/74 mmHg, HR 66 bpm regular (currently sinus rhythm), normal heart sounds, clear lungs.',
    clinicalVignette:
      'A 71-year-old man with hypertension, type 2 diabetes, and prior TIA (CHA2DS2-VA 5) was diagnosed with paroxysmal atrial fibrillation 3 months ago. He takes apixaban 5 mg twice daily and bisoprolol 5 mg (resting HR 66 bpm). Echocardiography shows LVEF 56% and LAVI 36 mL/m². Based on the EAST-AFNET 4 trial, what is the prognostic effect of initiating early rhythm control (antiarrhythmic drug or catheter ablation) alongside continued anticoagulation?',
    investigations: [
      { parameter: 'LVEF / LAVI', siValue: '56% / 36 mL/m²', referenceRange: '≥55% / <34 mL/m²', flag: 'High' },
      { parameter: 'CHA2DS2-VA score', siValue: '5', flag: 'High' },
      { parameter: 'QTc (Fridericia)', siValue: '422 ms', referenceRange: '<450 ms', flag: 'Normal' },
    ],
    options: [
      'No cardiovascular benefit; early rhythm control raises mortality compared with rate control as in AFFIRM',
      'Allows safe withdrawal of apixaban once sinus rhythm is sustained for 3 months',
      'Improves outcomes exclusively in patients with LVEF <35%',
      'Mandates amiodarone first-line because flecainide is universally contraindicated in hypertension',
      'Significantly reduces CV death, stroke, or hospitalisation for worsening HF or ACS when started within 12 months of AF diagnosis alongside continued anticoagulation',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'EAST-AFNET 4 (n=2,789; AF ≤12 months with age >75, prior stroke/TIA, or ≥2 CV comorbidities) showed that early rhythm control reduced CV death, stroke, or HF/ACS hospitalisation by 21% (HR 0.79, p=0.005) while maintaining strict oral anticoagulation.',
    incorrectOptionExplanations: {
      '0': 'Unlike 2002 AFFIRM (where anticoagulation was frequently discontinued and ablation was unavailable), EAST-AFNET 4 maintained OAC and improved hard cardiovascular outcomes.',
      '1': 'Anticoagulation must continue indefinitely based on CHA2DS2-VA score (5), regardless of sinus rhythm maintenance.',
      '2': 'Most EAST-AFNET 4 participants had preserved LVEF; benefit was consistent across LVEF strata.',
      '3': 'Catheter ablation is a Class I first-line option in paroxysmal AF, and flecainide is contraindicated in structural heart disease/CAD/severe LVH rather than mild hypertension without LVH.',
    },
    pathophysiology:
      'Early rhythm restoration halts progressive atrial electrical and fibrotic remodelling while preserving atrial booster pump function.',
    clinicalReasoning:
      'Match patient eligibility to EAST-AFNET 4 (AF ≤12 months + high CV risk) and keep apixaban uninterrupted.',
    clinicalManagementImplications:
      'Offer first-line pulmonary vein isolation ablation or appropriate antiarrhythmic drug therapy while maintaining apixaban 5 mg twice daily.',
    examinationPearl:
      'EAST-AFNET 4 proved early rhythm control (<12 months) reduces hard CV endpoints ONLY when paired with continued oral anticoagulation.',
    commonExaminationTrap:
      'Citing 2002 AFFIRM to argue rhythm control never improves hard clinical outcomes.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class 2a', levelOfEvidence: 'LOE B-R' },
    ],
    trialIds: ['trial-east-afnet-4', 'trial-affirm'],
    relatedModuleLinks: ['ecg', 'evidence-masterclass'],
  }),

  // GC-0016 | Arrhythmias | Specialist | correctIndex 0
  buildGeneralCardiologyQuestion({
    id: 'GC-0016',
    batchId: 'phase-7a-batch-01',
    title: 'Congenital Long QT Syndrome Type 1 Genotype-Guided Beta-Blocker Selection',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies: Long QT syndrome',
    learningObjective:
      'Choose nadolol/propranolol over metoprolol in LQT1 (KCNQ1) and distinguish genotype-specific triggers and therapies.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    patientDemographics: '19-year-old male competitive swimmer with exercise-induced syncope',
    medicalHistory: 'Syncope while swimming laps; maternal uncle died suddenly at age 28 while jogging.',
    clinicalExamination:
      'Normal structural cardiovascular examination. BP 114/68 mmHg, HR 62 bpm regular.',
    clinicalVignette:
      'A 19-year-old competitive swimmer suffers syncope while swimming. Resting 12-lead ECG reveals sinus rhythm at 62 bpm with broad-based T waves and QTc (Fridericia) 492 ms. Echocardiography and CMR are normal. Genetic testing confirms a pathogenic loss-of-function KCNQ1 variant (LQT1). He has no history of cardiac arrest. Alongside strict QT-prolonging drug avoidance and electrolyte protection, what is the most appropriate first-line pharmacological therapy?',
    investigations: [
      { parameter: 'QTc (Fridericia)', siValue: '492 ms', referenceRange: '<450 ms (male)', flag: 'Critical' },
      { parameter: 'Serum K+ / Mg2+', siValue: '4.3 / 0.88 mmol/L', referenceRange: '3.5–5.0 / 0.7–1.0 mmol/L', flag: 'Normal' },
      { parameter: 'Genetic panel', siValue: 'Pathogenic KCNQ1 loss-of-function variant (LQT1)', flag: 'Critical' },
    ],
    options: [
      'Non-selective beta-blocker (nadolol, or propranolol) titrated to target dose',
      'Metoprolol succinate (cardioselective beta-1 blocker) as preferred first-line over nadolol',
      'Mexiletine monotherapy without beta-blockade',
      'Immediate primary-prevention ICD implantation without trialling beta-blocker therapy',
      'Flecainide 100 mg twice daily to shorten the action potential',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In LQT1 (KCNQ1, impaired IKs current), adrenergic surges during swimming/exercise trigger torsades de pointes. Under 2022 ESC VA/SCD Guidelines (Class I, Level B), non-selective beta-blockers — specifically nadolol or propranolol — are strongly recommended over beta-1-selective agents (metoprolol) due to far lower breakthrough arrhythmic event rates.',
    incorrectOptionExplanations: {
      '1': 'Metoprolol carries markedly higher breakthrough syncope/cardiac arrest rates in LQTS than nadolol or propranolol.',
      '2': 'Mexiletine targets late sodium current (INaL) specifically in LQT3 (SCN5A gain-of-function), not LQT1 monotherapy.',
      '3': 'Beta-blocker-naive LQT1 without cardiac arrest responds remarkably well to nadolol (>80–90% event reduction); primary ICD is reserved for events recurring despite beta-blocker or post-arrest.',
      '4': 'Flecainide is not indicated in LQT1 and risks proarrhythmia.',
    },
    pathophysiology:
      'Loss of IKs prevents physiological QT shortening during sympathetic tachycardia, predisposing to early afterdepolarisations and torsades de pointes.',
    clinicalReasoning:
      'Swimming syncope + broad-based T wave + KCNQ1 -> LQT1 -> nadolol/propranolol (Class I B) + CredibleMeds drug avoidance + cascade family screening.',
    clinicalManagementImplications:
      'Start nadolol 1–1.5 mg/kg/day, counsel against unsupervised swimming, provide written QT-drug avoidance list, and screen first-degree relatives.',
    examinationPearl:
      'LQTS triggers: LQT1 (KCNQ1) = swimming/exercise; LQT2 (KCNH2) = auditory startle/postpartum; LQT3 (SCN5A) = rest/sleep (mexiletine).',
    commonExaminationTrap:
      'Prescribing metoprolol instead of nadolol or propranolol in congenital LQTS.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class 1', levelOfEvidence: 'LOE B-NR' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  // GC-0017 | EP & Devices | Advanced | correctIndex 1
  buildGeneralCardiologyQuestion({
    id: 'GC-0017',
    batchId: 'phase-7a-batch-01',
    title: 'Class I CRT Indication in Non-Ischaemic DCM with LBBB ≥150 ms',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Cardiac resynchronisation therapy thresholds',
    learningObjective:
      'Identify Class I, Level A CRT criteria (LVEF ≤35%, NYHA II–III, ≥3 months GDMT, sinus rhythm, LBBB, QRS ≥150 ms).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '64-year-old woman with non-ischaemic DCM on 6 months of optimal GDMT',
    medicalHistory: 'Non-ischaemic DCM on target four-pillar GDMT for 6 months; persistent NYHA class II–III.',
    clinicalExamination:
      'Euvolaemic, BP 112/70 mmHg, HR 60 bpm regular, displaced apex beat.',
    clinicalVignette:
      'A 64-year-old woman with non-ischaemic dilated cardiomyopathy remains in NYHA class II–III after 6 months of maximally tolerated four-pillar GDMT. Cardiac MRI confirms LVEF 28% with basal septal mid-wall LGE. Her 12-lead ECG shows sinus rhythm at 60 bpm with typical LBBB and QRS duration 164 ms. Which device strategy carries a Class I, Level A guideline recommendation?',
    investigations: [
      { parameter: 'LVEF (CMR post-GDMT)', siValue: '28%', referenceRange: '≥55%', flag: 'Low' },
      { parameter: '12-lead ECG', siValue: 'Sinus rhythm 60 bpm; typical LBBB; QRS 164 ms', referenceRange: '<120 ms', flag: 'High' },
      { parameter: 'CMR LGE', siValue: 'Basal septal mid-wall fibrosis', flag: 'High' },
    ],
    options: [
      'Dual-chamber (DDD) right ventricular apical pacemaker',
      'Cardiac resynchronisation therapy (CRT-D, given mid-wall LGE and good life expectancy, or CRT-P after shared decision-making)',
      'Single-chamber subcutaneous ICD (S-ICD) alone',
      'Defer all device therapy unless sustained VT or syncope occurs',
      'Atrioventricular node ablation with right ventricular septal pacing',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Symptomatic HFrEF with LVEF ≤35% despite ≥3 months GDMT, sinus rhythm, typical LBBB, and QRS ≥150 ms is a Class I, Level A CRT indication across both 2021 ESC Pacing/CRT and 2022 AHA/ACC/HFSA guidelines (COMPANION, CARE-HF, MADIT-CRT). Given age 64 and mid-wall septal LGE (high SCD risk marker), CRT-D is strongly favoured.',
    incorrectOptionExplanations: {
      '0': 'Standard RV apical pacing induces mechanical dyssynchrony and worsens HFrEF.',
      '2': 'An S-ICD cannot deliver biventricular resynchronisation pacing, forfeiting CRT survival and remodelling benefit.',
      '3': 'Waiting for sustained VT forfeits both primary SCD prevention and CRT reverse remodelling.',
      '4': 'AV node ablation is inappropriate in sinus rhythm at 60 bpm.',
    },
    pathophysiology:
      'LBBB causes delayed lateral LV wall activation and septal flash; biventricular pacing resynchronises contraction, increasing stroke volume and reversing remodelling.',
    clinicalReasoning:
      'Verify all five Class I A CRT criteria: symptomatic NYHA II–III + LVEF ≤35% + ≥3 mo GDMT + sinus rhythm + LBBB ≥150 ms.',
    clinicalManagementImplications:
      'Implant CRT-D targeting >98% biventricular pacing and reassess LV function and NYHA class at 3–6 months.',
    examinationPearl:
      'CRT is Class I A for LBBB ≥150 ms in sinus rhythm (LVEF ≤35%), Class IIa for LBBB 130–149 ms or non-LBBB ≥150 ms, and Class III (contraindicated) if QRS <130 ms without pacing need.',
    commonExaminationTrap:
      'Selecting an S-ICD in a patient meeting Class I A CRT criteria.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class 1', levelOfEvidence: 'LOE A' },
    ],
    trialIds: ['trial-companion', 'trial-care-hf', 'trial-madit-crt', 'trial-danish'],
    relatedModuleLinks: ['ecg', 'cmr'],
  }),

  // GC-0018 | EP & Devices | Advanced | correctIndex 2
  buildGeneralCardiologyQuestion({
    id: 'GC-0018',
    batchId: 'phase-7a-batch-01',
    title: 'Post-MI Primary Prevention ICD Waiting Period and Acute Peri-MI VF',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Primary prevention ICD indications and waiting periods',
    learningObjective:
      'Distinguish reversible <48-hour peri-MI VF from secondary prevention ICD indications and enforce the ≥40-day/≥90-day reassessment window.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '62-year-old man 10 days after primary PCI for anterior STEMI',
    medicalHistory: 'Proximal LAD occlusion treated with primary PCI (door-to-balloon 55 min). Single episode of VF 20 minutes after arrival BEFORE reperfusion; defibrillated once; none since.',
    clinicalExamination:
      'Stable on ward. BP 114/70 mmHg, HR 64 bpm regular, clear chest.',
    clinicalVignette:
      'A 62-year-old man is ready for discharge 10 days after primary PCI for an anterior STEMI. He had one episode of VF 20 minutes after arrival prior to LAD reperfusion, with no subsequent arrhythmias on telemetry. Predischarge TTE shows LVEF 30% with anterior akinesia. He is initiated on DAPT, atorvastatin 80 mg, and four-pillar HFrEF GDMT. What is the most appropriate ICD plan?',
    investigations: [
      { parameter: 'Predischarge LVEF (day 8)', siValue: '30%', referenceRange: '≥55%', flag: 'Low' },
      { parameter: 'Telemetry (days 2–10)', siValue: 'Sinus rhythm 60–72 bpm, no NSVT/VA', flag: 'Normal' },
    ],
    options: [
      'Implant a dual-chamber ICD before discharge because he had VF during acute STEMI',
      'Implant a single-chamber ICD immediately because predischarge LVEF is 30%',
      'Defer ICD implantation, optimise four-pillar GDMT, and reassess LVEF after ≥6 weeks (≥40 days post-MI; ≥90 days post-revascularisation)',
      'Perform routine EP study on day 10 and implant ICD if monomorphic VT is non-inducible',
      'Prescribe lifelong oral amiodarone 200 mg daily as an equivalent survival substitute for ICD',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'VF occurring within 48 hours of acute STEMI prior to reperfusion is a reversible ischaemic trigger and does NOT mandate a secondary prevention ICD. DINAMIT and IRIS proved early (<40 days) primary prevention ICD after MI does not improve all-cause survival. Both 2022 ESC VA/SCD and ACC/AHA guidelines mandate optimising GDMT and reassessing LVEF at ≥6–12 weeks (≥40 days post-MI / ≥90 days post-revascularisation).',
    incorrectOptionExplanations: {
      '0': 'Peri-MI VF (<48 h) attributable to acute ischaemia before reperfusion does not qualify for immediate secondary prevention ICD.',
      '1': 'Early (<40 days post-MI) primary ICD implantation is Class III (no survival benefit in DINAMIT/IRIS).',
      '3': 'EP testing does not override early post-MI waiting periods, and non-inducibility would not trigger ICD placement.',
      '4': 'SCD-HeFT proved amiodarone does not reduce all-cause mortality compared with placebo in HFrEF.',
    },
    pathophysiology:
      'Myocardial stunning frequently recovers over 6–12 weeks after prompt reperfusion and GDMT, rendering early post-MI LVEF unreliable for permanent ICD candidacy.',
    clinicalReasoning:
      'Reversible <48 h ischaemic VF -> no immediate ICD; predischarge LVEF 30% -> wait ≥40 days post-MI (≥90 days post-PCI under ACC/AHA) on GDMT and re-image.',
    clinicalManagementImplications:
      'Titrate four-pillar GDMT, arrange cardiac rehabilitation, repeat TTE at 6–12 weeks, and implant primary ICD if LVEF remains ≤35% (NYHA II–III) or ≤30% (NYHA I).',
    examinationPearl:
      'VF <48 hours from STEMI onset = reversible trigger (NOT secondary prevention ICD).',
    commonExaminationTrap:
      'Implanting a predischarge ICD because of pre-reperfusion VF during acute STEMI.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class 1', levelOfEvidence: 'LOE A' },
    ],
    trialIds: ['trial-madit-ii', 'trial-scd-heft'],
    relatedModuleLinks: ['ecg', 'echo'],
  }),

  // GC-0019 | EP & Devices | Specialist | correctIndex 3
  buildGeneralCardiologyQuestion({
    id: 'GC-0019',
    batchId: 'phase-7a-batch-01',
    title: 'Permanent Pacing in Asymptomatic Infranodal Mobitz Type II AV Block',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'AV block and permanent pacing indications',
    learningObjective:
      'Distinguish infranodal Mobitz type II AV block from benign Mobitz type I block and apply the Class I pacing indication regardless of symptoms.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '73-year-old man referred after preoperative ECG',
    medicalHistory: 'Elective cataract surgery workup; takes amlodipine 5 mg and atorvastatin 20 mg only. Completely asymptomatic.',
    clinicalExamination:
      'BP 134/76 mmHg, HR 52 bpm with intermittent pauses, normal heart sounds.',
    clinicalVignette:
      'An asymptomatic 73-year-old man taking only amlodipine and atorvastatin has a preoperative ECG showing sinus rhythm at 74 bpm with constant PR intervals of 170 ms before and after abrupt non-conducted P waves (3:2 and 4:3 conduction), plus RBBB and left anterior fascicular block (QRS 146 ms). Electrolytes, TSH, and TTE (LVEF 60%) are normal. What is the most appropriate management?',
    investigations: [
      { parameter: '12-lead ECG', siValue: 'Constant PR 170 ms with abrupt dropped QRS (Mobitz II); RBBB + LAFB, QRS 146 ms', flag: 'Critical' },
      { parameter: 'Serum K+ / TSH', siValue: '4.4 mmol/L / 2.1 mIU/L', flag: 'Normal' },
      { parameter: 'LVEF (TTE)', siValue: '60%', referenceRange: '≥55%', flag: 'Normal' },
    ],
    options: [
      'Reassurance and annual ECG surveillance because the patient is completely asymptomatic',
      'Atropine challenge in clinic and discharge if conduction transiently improves',
      'Stop amlodipine and repeat Holter monitoring in 6 months',
      'Permanent dual-chamber pacemaker implantation (or conduction system pacing) irrespective of symptoms',
      'Implantable loop recorder to await documented syncope before pacing',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Constant PR intervals flanking dropped P waves with a wide QRS (RBBB + LAFB) confirm infranodal Mobitz type II second-degree AV block in the His-Purkinje system. Because progression to complete heart block and sudden asystole is unpredictable and escape rhythms are unreliable, both 2021 ESC Pacing (Class I, Level C) and 2018 ACC/AHA/HRS Bradycardia (Class 1, Level B-NR) guidelines mandate permanent pacing even when completely asymptomatic.',
    incorrectOptionExplanations: {
      '0': 'Observation without pacing is appropriate only for asymptomatic nodal Mobitz type I (Wenckebach) block.',
      '1': 'Atropine accelerates sinus rate and can paradoxically WORSEN infranodal Mobitz type II block.',
      '2': 'Amlodipine is a dihydropyridine CCB with negligible AV or His-Purkinje conduction effects.',
      '4': 'Delaying pacing with an ILR risks sudden Stokes-Adams syncope or death when a Class I indication already exists.',
    },
    pathophysiology:
      'His-Purkinje fibrodegeneration causes abrupt all-or-nothing conduction failure without decremental PR prolongation and carries high risk of sudden complete AV block.',
    clinicalReasoning:
      'Constant PR before/after dropped beat + wide QRS + no reversible drugs/electrolytes -> infranodal Mobitz II -> Class I permanent pacemaker regardless of symptoms.',
    clinicalManagementImplications:
      'Arrange prompt dual-chamber or physiologic (left bundle branch area) pacemaker implantation before elective surgery.',
    examinationPearl:
      'Mobitz type II AV block ALWAYS requires permanent pacing once reversible causes are excluded — never wait for syncope.',
    commonExaminationTrap:
      'Deferring pacing because the patient is asymptomatic, confusing Mobitz II with benign nodal Mobitz I.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-hrs-2018-bradycardia', recommendationClass: 'Class 1', levelOfEvidence: 'LOE B-NR' },
      { id: 'hrs-2023-physiologic-pacing' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  // GC-0020 | Valvular Heart Disease | Advanced | correctIndex 4
  buildGeneralCardiologyQuestion({
    id: 'GC-0020',
    batchId: 'phase-7a-batch-01',
    title: 'TAVI vs SAVR Age Thresholds (2025 ESC/EACTS vs 2020 ACC/AHA)',
    category: 'Valvular heart disease',
    subcategory: 'TAVI vs SAVR Heart Team thresholds',
    learningObjective:
      'Compare the 2025 ESC/EACTS VHD transfemoral TAVI age threshold (≥70 years for tricuspid AS) with 2020 ACC/AHA VHD age zones (65–80 shared decision-making).',
    difficulty: 'Advanced',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '73-year-old man with severe symptomatic tricuspid aortic stenosis',
    medicalHistory: 'Hypertension, hyperlipidaemia, STS-PROM 2.1% (low surgical risk), >10-year life expectancy.',
    clinicalExamination:
      'BP 132/76 mmHg, HR 70 bpm, slow-rising carotid pulse, harsh ejection systolic murmur radiating to carotids.',
    clinicalVignette:
      'A 73-year-old man presents with NYHA class II dyspnoea from severe tricuspid aortic stenosis (AVA 0.78 cm², mean gradient 48 mmHg, Vmax 4.4 m/s, LVEF 62%). Cardiac CT confirms ideal transfemoral anatomy (iliofemoral diameter 8.4 mm), low coronary obstruction risk, no significant CAD, and normal aorta (36 mm). STS-PROM is 2.1%. How do the 2025 ESC/EACTS VHD Guidelines guide intervention compared with the 2020 ACC/AHA VHD Guideline?',
    investigations: [
      { parameter: 'AVA / Mean gradient / Vmax', siValue: '0.78 cm² / 48 mmHg / 4.4 m/s', flag: 'Critical' },
      { parameter: 'Valve CT anatomy', siValue: 'Tricuspid AV; favourable TF access; ascending aorta 36 mm', flag: 'Normal' },
      { parameter: 'STS-PROM', siValue: '2.1% (low risk)', flag: 'Normal' },
    ],
    options: [
      '2025 ESC/EACTS mandates SAVR until age ≥80 years regardless of anatomy',
      'Both 2025 ESC/EACTS and 2020 ACC/AHA contraindicate TAVI in low surgical risk patients',
      'Balloon aortic valvuloplasty is recommended as definitive destination therapy',
      'Watchful waiting is advised until LVEF falls below 50% despite NYHA II dyspnoea',
      '2025 ESC/EACTS recommends TAVI (Class I, Level A) for patients aged ≥70 years with tricuspid AS and suitable transfemoral anatomy, whereas 2020 ACC/AHA places ages 65–80 in a shared Heart Team zone for SAVR or TAVI',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The 2025 ESC/EACTS VHD Guidelines lowered the default transfemoral TAVI age threshold from ≥75 to ≥70 years (Class I, Level A) for tricuspid AS with suitable anatomy (backed by PARTNER 3 and Evolut Low Risk durability data), whereas 2020 ACC/AHA places ages 65–80 in a shared Heart Team SAVR-or-TAVI decision zone (<65 SAVR; >80 TAVI).',
    incorrectOptionExplanations: {
      '0': '2025 ESC/EACTS lowered (not raised) the default TF TAVI threshold to ≥70 years.',
      '1': 'Low-risk trials (PARTNER 3, Evolut Low Risk) established TAVI as Class I/1 in appropriately selected low-risk older adults.',
      '2': 'Balloon valvuloplasty has ~50% 6-month restenosis and is only a palliative bridge.',
      '3': 'Symptomatic severe AS carries ~50% 2-year mortality untreated and demands prompt AVR.',
    },
    pathophysiology:
      'Chronic severe LV pressure overload causes concentric remodelling and subendocardial ischaemia; once symptoms appear, survival drops sharply without AVR.',
    clinicalReasoning:
      'Apply 2025 ESC/EACTS updated age threshold (≥70 tricuspid AS with suitable TF anatomy -> Class I A TAVI) and contrast directly with 2020 ACC/AHA (65–80 shared Heart Team zone).',
    clinicalManagementImplications:
      'Review lifetime management (coronary access, future valve-in-valve) at the Heart Team and proceed with transfemoral TAVI.',
    examinationPearl:
      '2025 ESC/EACTS VHD lowered the default transfemoral TAVI age threshold for tricuspid AS from 75 to 70 years (Class I A).',
    commonExaminationTrap:
      'Applying the superseded 2021 ESC threshold of 75 years and forcing SAVR in a 73-year-old with ideal transfemoral tricuspid anatomy.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class 1', levelOfEvidence: 'LOE A' },
    ],
    trialIds: ['trial-partner-3', 'trial-evolut-low-risk'],
    relatedModuleLinks: ['echo', 'ct', 'evidence-masterclass'],
  }),

  // GC-0021 | Valvular Heart Disease | Advanced | correctIndex 0
  buildGeneralCardiologyQuestion({
    id: 'GC-0021',
    batchId: 'phase-7a-batch-01',
    title: 'EARLY TAVR Primary Outcome Interpretation in Asymptomatic Severe AS',
    category: 'Valvular heart disease',
    subcategory: 'Asymptomatic severe aortic stenosis',
    learningObjective:
      'Accurately interpret the EARLY TAVR composite endpoint and its primary driver (unplanned cardiovascular hospitalisations) in asymptomatic severe AS.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '76-year-old active woman with asymptomatic severe aortic stenosis',
    medicalHistory: 'Hypertension; walks 3 km daily without symptoms; negative supervised treadmill test.',
    clinicalExamination:
      'BP 134/78 mmHg, HR 68 bpm, late-peaking ejection systolic murmur at RUSB, clear chest.',
    clinicalVignette:
      'A 76-year-old active woman has asymptomatic severe aortic stenosis (AVA 0.76 cm², mean gradient 46 mmHg, Vmax 4.3 m/s, LVEF 64%) with a completely negative supervised exercise test and ideal transfemoral TAVI anatomy. Her family asks what the EARLY TAVR randomised trial demonstrated regarding early transfemoral TAVI versus clinical surveillance. Which statement accurately reflects the trial outcome?',
    investigations: [
      { parameter: 'AVA / Vmax / Mean gradient', siValue: '0.76 cm² / 4.3 m/s / 46 mmHg', flag: 'Critical' },
      { parameter: 'LVEF', siValue: '64%', referenceRange: '≥55%', flag: 'Normal' },
      { parameter: 'Exercise treadmill test', siValue: 'Negative (no symptoms, +20 mmHg SBP rise)', flag: 'Normal' },
    ],
    options: [
      'Early TAVI significantly reduced the primary composite of death, stroke, or unplanned cardiovascular hospitalisation (26.8% vs 45.3%), driven predominantly by reduced unplanned cardiovascular hospitalisations',
      'Early TAVI reduced all-cause mortality by 50% at 1 year with zero crossovers in the surveillance arm',
      'Clinical surveillance was superior because TAVI caused a 12% procedural stroke rate',
      'Early TAVI only enrolled patients with Vmax >5.5 m/s and LVEF <50%',
      'Over 90% of clinical surveillance patients remained free from AVR at 2 years',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In EARLY TAVR (n=901; asymptomatic severe AS aged ≥65 with suitable TF anatomy), early TAVI significantly reduced the composite of death, stroke, or unplanned CV hospitalisation (26.8% vs 45.3%; HR 0.50, p<0.001), driven primarily by reduced unplanned CV hospitalisations (20.9% vs 41.7%), while 71% of surveillance patients required AVR within 2 years and all-cause mortality alone did not differ significantly.',
    incorrectOptionExplanations: {
      '1': 'All-cause mortality was not significantly reduced by 50% (8.4% vs 9.2%), and 71% of surveillance patients crossed over to AVR by 2 years.',
      '2': 'Early TAVI was superior on the primary endpoint with lower stroke incidence (4.2% vs 6.7%).',
      '3': 'EARLY TAVR enrolled standard asymptomatic severe AS (AVA ≤1.0 cm², Vmax ≥4.0 m/s or MG ≥40 mmHg) with LVEF ≥50%.',
      '4': 'Over 70% of surveillance patients crossed over to AVR within 2 years.',
    },
    pathophysiology:
      'Asymptomatic severe AS causes progressive subclinical LV fibrosis and abrupt clinical decompensation frequently precipitating unplanned hospital admission.',
    clinicalReasoning:
      'Identify the exact composite endpoint and primary driver (unplanned CV hospitalisation) of EARLY TAVR without overclaiming isolated mortality reduction.',
    clinicalManagementImplications:
      'Conduct shared Heart Team counselling on early TF TAVI versus close 6-monthly clinical/echo surveillance.',
    examinationPearl:
      'EARLY TAVR: HR 0.50 for death/stroke/unplanned CV hospitalisation, driven mainly by unplanned CV hospitalisation; 71% of surveillance patients crossed over to AVR by 2 years.',
    commonExaminationTrap:
      'Claiming EARLY TAVR proved a statistically significant all-cause mortality reduction on its own.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class 2a', levelOfEvidence: 'LOE B-NR' },
    ],
    trialIds: ['trial-early-tavr', 'trial-recovery', 'trial-avatar'],
    relatedModuleLinks: ['echo', 'evidence-masterclass'],
  }),

  // GC-0022 | Valvular Heart Disease | Specialist | correctIndex 1
  buildGeneralCardiologyQuestion({
    id: 'GC-0022',
    batchId: 'phase-7a-batch-01',
    title: 'COAPT Selection Criteria for M-TEER in Disproportionate Secondary MR',
    category: 'Valvular heart disease',
    subcategory: 'Secondary mitral regurgitation and TEER (COAPT vs MITRA-FR)',
    learningObjective:
      'Apply COAPT anatomical and haemodynamic criteria after GDMT + CRT optimisation to select patients benefiting from M-TEER.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '68-year-old man with ischaemic HFrEF and persistent severe secondary MR',
    medicalHistory: 'Prior inferior MI, CRT-D implanted 9 months ago (99% biventricular pacing), maximal four-pillar GDMT; remains NYHA class III.',
    clinicalExamination:
      'BP 108/68 mmHg, HR 64 bpm, soft apical holosystolic murmur, mild basal crackles.',
    clinicalVignette:
      'A 68-year-old man with ischaemic HFrEF remains in NYHA class III with two HF hospitalisations in the past year despite maximally tolerated four-pillar GDMT and CRT-D. Echocardiography shows LVEF 32%, LVESD 56 mm, LVEDVi 94 mL/m², severe secondary MR (EROA 0.42 cm², regurgitant volume 58 mL), central A2/P2 coaptation anatomy, PASP 48 mmHg, and preserved RV function (TAPSE 18 mm). No revascularisable coronary targets exist. What is the most appropriate next intervention?',
    investigations: [
      { parameter: 'LVEF / LVESD / LVEDVi', siValue: '32% / 56 mm / 94 mL/m²', flag: 'High' },
      { parameter: 'MR EROA / Regurgitant volume', siValue: '0.42 cm² / 58 mL', flag: 'Critical' },
      { parameter: 'PASP / TAPSE', siValue: '48 mmHg / 18 mm', flag: 'High' },
    ],
    options: [
      'Isolated surgical mechanical mitral valve replacement',
      'Mitral transcatheter edge-to-edge repair (M-TEER)',
      'Continue medical therapy unchanged because secondary MR never improves with leaflet repair',
      'Immediate LVAD implantation without addressing mitral regurgitation',
      'Transcatheter aortic valve implantation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'He fulfils COAPT eligibility: persistent NYHA II–IVa symptoms despite optimal GDMT + CRT, LVEF 20–50% (32%), LVESD ≤70 mm (56 mm), severe disproportionate secondary MR (EROA 0.42 cm² with moderate LVEDVi 94 mL/m²), PASP <70 mmHg, preserved RV function, and favourable A2/P2 anatomy. COAPT (reinforced by RESHAPE-HF2) demonstrated substantial reductions in HF hospitalisation (HR 0.53) and mortality (HR 0.62).',
    incorrectOptionExplanations: {
      '0': 'Isolated surgical MVR for secondary MR without CABG carries high risk and lacks survival superiority over M-TEER.',
      '2': 'MITRA-FR enrolled patients with larger LV volumes (LVEDVi 135 mL/m²), smaller EROA (0.31 cm²), and suboptimal GDMT; COAPT proved survival benefit in disproportionate secondary MR.',
      '3': 'He has stable BP and preserved RV function with a treatable structural lesion; LVAD is reserved for refractory Stage D shock/dependence.',
      '4': 'No aortic valve pathology is present.',
    },
    pathophysiology:
      'Disproportionate ventricular secondary MR amplifies LV volume overload and wall stress; transcatheter leaflet approximation interrupts this vicious cycle.',
    clinicalReasoning:
      'Confirm GDMT + CRT already optimised -> verify COAPT cut-offs (LVEF 20–50%, LVESD ≤70 mm, PASP ≤70 mmHg, severe MR, suitable A2/P2) -> M-TEER.',
    clinicalManagementImplications:
      'Perform 3D TOE anatomical confirmation and proceed with Heart Team M-TEER while continuing all four GDMT pillars.',
    examinationPearl:
      'COAPT vs MITRA-FR: COAPT had higher EROA (0.41 vs 0.31 cm²), smaller LVEDVi (101 vs 135 mL/m²), and strict pre-randomisation GDMT.',
    commonExaminationTrap:
      'Sending patients for M-TEER prior to optimising GDMT and CRT.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class 2a', levelOfEvidence: 'LOE B-R' },
    ],
    trialIds: ['trial-coapt', 'trial-mitra-fr', 'trial-reshape-hf2'],
    relatedModuleLinks: ['echo', 'evidence-masterclass'],
  }),

  // GC-0023 | Valvular Heart Disease | Specialist | correctIndex 2
  buildGeneralCardiologyQuestion({
    id: 'GC-0023',
    batchId: 'phase-7a-batch-01',
    title: 'Lifelong VKA Mandate and DOAC Contraindication in Mechanical Mitral Prosthesis',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic valve antithrombotic therapy',
    learningObjective:
      'Enforce lifelong VKA with INR target 3.0 (2.5–3.5) for mechanical mitral prostheses and explain why all DOACs are Class III contraindicated.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '52-year-old man with a mechanical bileaflet mitral valve prosthesis',
    medicalHistory: 'Mechanical mitral valve replacement 4 years ago for rheumatic MS; persistent AF; dislikes clinic INR draws.',
    clinicalExamination:
      'BP 122/74 mmHg, HR 72 bpm irregularly irregular, crisp metallic S1 closure click, no murmur.',
    clinicalVignette:
      'A 52-year-old man with a mechanical bileaflet mitral valve prosthesis implanted 4 years ago requests switching from warfarin to apixaban because monthly INR testing interferes with work travel. Echocardiography confirms normal prosthetic leaflet motion (mean transmitral gradient 4 mmHg, LVEF 58%). What is the most appropriate antithrombotic recommendation?',
    investigations: [
      { parameter: 'Prosthetic MV mean gradient', siValue: '4 mmHg', referenceRange: '<6 mmHg', flag: 'Normal' },
      { parameter: 'Current INR', siValue: '3.0', referenceRange: 'Target 2.5–3.5', flag: 'Normal' },
    ],
    options: [
      'Switch to apixaban 5 mg twice daily because it is a modern bileaflet prosthesis',
      'Switch to dabigatran 150 mg twice daily plus low-dose aspirin',
      'Continue lifelong VKA (warfarin) targeting INR 3.0 (range 2.5–3.5) and offer home INR self-monitoring; all DOACs are strictly contraindicated (Class III)',
      'Switch to warfarin targeting INR 1.5–2.0 plus aspirin 75 mg daily',
      'Switch to dual antiplatelet therapy (aspirin + clopidogrel)',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'All DOACs (dabigatran in RE-ALIGN, apixaban in PROACT Xa) are strictly Class III contraindicated in ALL mechanical prosthetic valves due to excess valve thrombosis and stroke. Mechanical mitral valves carry high thrombogenicity and require lifelong VKA targeting INR 3.0 (2.5–3.5); home point-of-care INR self-monitoring (Class I) addresses travel convenience safely.',
    incorrectOptionExplanations: {
      '0': 'PROACT Xa halted early because apixaban caused excess thromboembolism even in On-X mechanical aortic valves.',
      '1': 'RE-ALIGN halted early due to excess thrombosis, stroke, and bleeding on dabigatran.',
      '3': 'INR 1.5–2.0 + aspirin applies ONLY to select On-X mechanical AORTIC valves ≥3 months post-implant, never mechanical mitral valves.',
      '4': 'DAPT alone carries catastrophic mechanical valve thrombosis risk.',
    },
    pathophysiology:
      'Prosthetic metallic leaflets trigger contact-pathway Factor XII/XI activation producing high local thrombin generation that single-factor DOACs cannot suppress.',
    clinicalReasoning:
      'Mechanical valve = VKA ONLY (no DOACs ever); mitral position = INR 3.0 (2.5–3.5); offer home INR self-monitoring for convenience.',
    clinicalManagementImplications:
      'Maintain warfarin (INR 2.5–3.5), enrol in validated home INR self-testing, and warn against any DOAC substitution.',
    examinationPearl:
      'DOACs are Class III contraindicated in ANY mechanical heart valve AND moderate-to-severe rheumatic mitral stenosis (INVICTUS).',
    commonExaminationTrap:
      'Extrapolating the low-INR On-X aortic protocol (1.5–2.0) to a mechanical mitral prosthesis.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class 3: Harm', levelOfEvidence: 'LOE B-R' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  // GC-0024 | Echocardiography Principles | Foundation | correctIndex 3
  buildGeneralCardiologyQuestion({
    id: 'GC-0024',
    batchId: 'phase-7a-batch-01',
    title: 'Continuity Equation Aortic Valve Area and Dimensionless Index Calculation',
    category: 'Echocardiography principles',
    subcategory: 'Continuity equation AVA and Doppler measurement physics',
    learningObjective:
      'Calculate AVA via the Doppler continuity equation and cross-check with the dimensionless velocity index.',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    patientDemographics: '75-year-old man undergoing TTE for calcific aortic stenosis',
    medicalHistory: 'Hypertension, exertional dyspnoea, sinus rhythm.',
    clinicalExamination:
      'BP 134/78 mmHg, HR 66 bpm, ejection systolic murmur at right second intercostal space.',
    clinicalVignette:
      'During transthoracic echocardiography in a 75-year-old man with calcific aortic stenosis in sinus rhythm, LVOT diameter is 2.0 cm, LVOT PW Doppler VTI is 20 cm, and aortic valve CW Doppler VTI is 80 cm (Vmax 4.2 m/s, mean gradient 44 mmHg). Using the Doppler continuity equation, what are the calculated aortic valve area (AVA) and dimensionless velocity index (DVI)?',
    investigations: [
      { parameter: 'LVOT diameter', siValue: '2.0 cm', referenceRange: '1.8–2.4 cm', flag: 'Normal' },
      { parameter: 'LVOT VTI (PW)', siValue: '20 cm', referenceRange: '18–24 cm', flag: 'Normal' },
      { parameter: 'AV VTI (CW)', siValue: '80 cm', flag: 'High' },
    ],
    options: [
      'AVA = 1.57 cm²; DVI = 0.40',
      'AVA = 1.25 cm²; DVI = 0.35',
      'AVA = 0.50 cm²; DVI = 0.16',
      'AVA = 0.79 cm²; DVI = 0.25',
      'AVA = 1.05 cm²; DVI = 0.30',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'CSA_LVOT = π × (D/2)² = 3.1416 × (1.0)² = 3.14 cm². Stroke volume = 3.14 × 20 = 62.8 mL. AVA = (3.14 × 20) / 80 = 0.785 ≈ 0.79 cm² (severe AS <1.0 cm²). Dimensionless index DVI = VTI_LVOT / VTI_AV = 20 / 80 = 0.25 (severe AS ≤0.25).',
    incorrectOptionExplanations: {
      '0': '1.57 cm² and DVI 0.40 reflect arithmetic error (forgetting to square radius or miscomputing 20/80).',
      '1': '1.25 cm² erroneously classifies severe AS as moderate.',
      '2': '0.50 cm² underestimates AVA given LVOT diameter 2.0 cm and VTI ratio 1:4.',
      '4': '1.05 cm² overestimates AVA above the 1.0 cm² severe cut-off.',
    },
    pathophysiology:
      'Conservation of mass dictates that volumetric flow through the LVOT equals volumetric flow across the narrowed aortic orifice, forcing proportional velocity acceleration.',
    clinicalReasoning:
      'CSA = 0.785 × 2.0² = 3.14 cm²; AVA = 3.14 × (20/80) = 0.79 cm²; DVI = 20/80 = 0.25.',
    clinicalManagementImplications:
      'Always corroborate AVA with DVI (≤0.25) to eliminate squared LVOT diameter error and interrogate from multiple windows with a Pedoff probe.',
    examinationPearl:
      'Because LVOT diameter is squared in CSA = 0.785 × D², a 10% measurement error causes ~19% AVA error — always verify with DVI = VTI_LVOT / VTI_AV.',
    commonExaminationTrap:
      'Plugging diameter instead of radius into πr², inflating AVA fourfold.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis' },
      { id: 'ase-eacvi-2015-chamber-quantification' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  // GC-0025 | Echocardiography Principles | Advanced | correctIndex 4
  buildGeneralCardiologyQuestion({
    id: 'GC-0025',
    batchId: 'phase-7a-batch-01',
    title: 'Grade III Restrictive Diastolic Dysfunction Recognition on TTE',
    category: 'Echocardiography principles',
    subcategory: 'Diastolic function grading (ASE/EACVI)',
    learningObjective:
      'Grade LV diastolic dysfunction using mitral inflow E/A, deceleration time, tissue Doppler e′, E/e′, LAVI, and TR velocity.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    patientDemographics: '69-year-old woman with hypertensive heart disease and exertional dyspnoea',
    medicalHistory: 'Longstanding hypertension, concentric LVH, sinus rhythm, no mitral stenosis.',
    clinicalExamination:
      'BP 142/82 mmHg, HR 72 bpm regular, loud S4 and soft S3, bibasal crackles.',
    clinicalVignette:
      'A 69-year-old woman with hypertensive heart disease undergoes TTE in sinus rhythm showing LVEF 58% and concentric LVH (IVSd 13 mm). Doppler reveals mitral E 1.15 m/s, A 0.50 m/s (E/A 2.3), E-wave deceleration time 135 ms, septal e′ 4.5 cm/s, lateral e′ 6.5 cm/s (average E/e′ 20.9), LAVI 46 mL/m², and TR Vmax 3.2 m/s. How should her diastolic function be classified?',
    investigations: [
      { parameter: 'Mitral E/A (DT)', siValue: '2.3 (DT 135 ms)', referenceRange: '0.8–1.5 (160–220 ms)', flag: 'High' },
      { parameter: 'Average E/e′', siValue: '20.9 (septal e′ 4.5, lateral e′ 6.5 cm/s)', referenceRange: '<14', flag: 'Critical' },
      { parameter: 'LAVI / TR Vmax', siValue: '46 mL/m² / 3.2 m/s', referenceRange: '<34 mL/m² / <2.8 m/s', flag: 'High' },
    ],
    options: [
      'Normal diastolic function (supranormal filling pattern)',
      'Grade I diastolic dysfunction (impaired relaxation) with normal LA pressure',
      'Indeterminate diastolic function requiring invasive confirmation',
      'Constrictive pericarditis (annulus reversus physiology)',
      'Grade III diastolic dysfunction (restrictive filling pattern) with elevated LV filling pressures',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In myocardial disease with markedly reduced tissue Doppler e′ (septal 4.5, lateral 6.5 cm/s), E/A ≥2.0 (2.3) with short DT (135 ms), E/e′ >14 (20.9), LAVI >34 mL/m² (46), and TR Vmax >2.8 m/s (3.2) definitively identifies Grade III (restrictive) diastolic dysfunction with markedly elevated left atrial pressure.',
    incorrectOptionExplanations: {
      '0': 'Young supranormal filling exhibits high normal e′ (>10–12 cm/s), normal LAVI, and E/e′ <8.',
      '1': 'Grade I shows E/A ≤0.8 and normal LA pressure.',
      '2': 'All parameters are concordantly abnormal, eliminating indeterminacy.',
      '3': 'Annulus reversus requires preserved/augmented septal e′ exceeding lateral e′; here septal e′ (4.5) is lower than lateral e′ (6.5) and both are severely reduced.',
    },
    pathophysiology:
      'High LA pressure forces rapid early diastolic filling (tall E) into a stiff LV with abrupt pressure equalisation (short DT) and minimal late atrial filling.',
    clinicalReasoning:
      'Reduced e′ excludes normal supranormal filling -> E/A ≥2.0 + short DT + high E/e′ + dilated LA + high TR Vmax = Grade III restrictive filling.',
    clinicalManagementImplications:
      'Decongest with loop diuretics, initiate HFpEF SGLT2 inhibitor therapy, control blood pressure, and consider infiltrative disease screen if clinically indicated.',
    examinationPearl:
      'Never interpret E/A ≥2.0 without checking e′: high e′ = normal young heart; low e′ = Grade III restrictive filling with high LA pressure.',
    commonExaminationTrap:
      'Labeling E/A >2.0 as "normal" without inspecting tissue Doppler e′ and LAVI.',
    guidelineIds: [
      { id: 'ase-2025-diastolic-function' },
      { id: 'ase-eacvi-2015-chamber-quantification' },
    ],
    relatedModuleLinks: ['echo'],
  }),
];
