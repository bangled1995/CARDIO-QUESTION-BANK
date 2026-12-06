import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_38B_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1864',
    batchId: 'phase-7a-batch-38',
    title: 'Apixaban dose-reduction criteria in non-valvular atrial fibrillation with stage 3b CKD',
    category: 'Arrhythmias',
    subcategory: 'Oral anticoagulation and renal dosing',
    learningObjective: 'Apply the exact two-of-three apixaban dose-reduction rule to prevent inappropriate underdosing in atrial fibrillation.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old man',
    medicalHistory: 'Paroxysmal atrial fibrillation, hypertension, and type 2 diabetes mellitus. No history of major bleeding.',
    clinicalExamination: 'Weight 78 kg. Pulse 72 bpm regular, blood pressure 132/78 mmHg. Cardiorespiratory examination unremarkable.',
    clinicalVignette: 'A 74-year-old man with paroxysmal atrial fibrillation attends clinic to initiate oral anticoagulation. His weight is 78 kg and his serum creatinine is 148 umol/L (estimated CrCl 42 mL/min by Cockcroft-Gault). What is the most appropriate apixaban regimen?',
    investigations: [
      { label: 'Serum creatinine', value: '148 umol/L (1.67 mg/dL)', abnormal: true },
      { label: 'Cockcroft-Gault CrCl', value: '42 mL/min', abnormal: true },
      { label: 'Body weight', value: '78 kg', abnormal: false },
      { label: 'Haemoglobin', value: '136 g/L', abnormal: false }
    ],
    options: [
      'Apixaban 2.5 mg twice daily because serum creatinine exceeds 133 umol/L',
      'Apixaban 2.5 mg twice daily because CrCl is below 50 mL/min',
      'Warfarin targeting INR 2.0-3.0 because all DOACs are contraindicated below CrCl 45 mL/min',
      'Apixaban 5 mg twice daily because he meets only one of the three dose-reduction criteria',
      'Aspirin 75 mg daily plus clopidogrel 75 mg daily to minimise renal bleeding risk'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Apixaban dose reduction from 5 mg twice daily to 2.5 mg twice daily requires at least TWO of the following three criteria (or CrCl 15-29 mL/min under European labelling): age >=80 years, body weight <=60 kg, or serum creatinine >=133 umol/L (1.5 mg/dL). This 74-year-old man weighing 78 kg with creatinine 148 umol/L and CrCl 42 mL/min satisfies only ONE criterion (elevated creatinine) and therefore must receive full-dose apixaban 5 mg twice daily. Off-label underdosing increases ischaemic stroke without reducing major bleeding.',
    incorrectOptionExplanations: {
      '0': 'Elevated creatinine >=133 umol/L alone does not qualify for apixaban 2.5 mg twice daily unless accompanied by age >=80 years or weight <=60 kg (or CrCl 15-29 mL/min).',
      '1': 'CrCl <50 mL/min is the dose-reduction threshold for rivaroxaban (15 mg OD) and edoxaban (30 mg OD), not for apixaban.',
      '2': 'Factor Xa inhibitors remain safe and effective down to CrCl 15 mL/min with appropriate label-guided dosing; warfarin is not mandatory at CrCl 42 mL/min.',
      '4': 'Antiplatelet therapy is explicitly contraindicated as stroke-prevention monotherapy in atrial fibrillation (Class III) because it is markedly inferior to anticoagulation with similar bleeding risk.'
    },
    pathophysiology: 'Apixaban has the lowest renal clearance (~27%) among direct oral anticoagulants. Subtherapeutic plasma exposure from unwarranted dose reduction fails to suppress left atrial appendage fibrin thrombus formation.',
    clinicalReasoning: 'Verify all three apixaban ABC criteria (Age >=80, Body weight <=60 kg, Creatinine >=133 umol/L) plus Cockcroft-Gault CrCl before reducing the dose.',
    clinicalManagementImplications: 'Prescribe apixaban 5 mg twice daily and monitor renal function at least every 4-6 months (CrCl divided by 10 in months) to detect progression toward CrCl <30 mL/min.',
    examinationPearl: 'Apixaban 2.5 mg BD requires >=2 of: Age >=80, Weight <=60 kg, Creatinine >=133 umol/L (or CrCl 15-29 mL/min in Europe). One criterion = full 5 mg BD.',
    commonExaminationTrap: 'Applying rivaroxaban CrCl <50 mL/min cut-offs or reducing apixaban for a single elevated creatinine value, causing preventable cardioembolic stroke.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'acc-aha-2023-af', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines', 'calculators']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1865',
    batchId: 'phase-7a-batch-38',
    title: 'Acute management of haemodynamically stable pre-excited atrial fibrillation',
    category: 'Arrhythmias',
    subcategory: 'Wolff-Parkinson-White syndrome and pre-excited AF',
    learningObjective: 'Identify pre-excited atrial fibrillation and select safe rhythm/accessory-pathway blockade while avoiding dangerous AV nodal blocking drugs.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '29-year-old man',
    medicalHistory: 'Known asymptomatic delta wave noted on a pre-employment ECG 2 years earlier. No structural heart disease.',
    clinicalExamination: 'Alert and conversing comfortably. Pulse 196 bpm irregularly irregular, blood pressure 116/72 mmHg, SpO2 99% on room air, clear lung fields.',
    clinicalVignette: 'A 29-year-old man with known ventricular pre-excitation presents with sudden palpitations. His 12-lead ECG shows an irregularly irregular wide-complex tachycardia at 195 bpm with beat-to-beat variation in QRS width and morphology and a shortest pre-excited R-R interval of 220 ms. Blood pressure is 116/72 mmHg. What is the most appropriate immediate pharmacologic or electrical intervention?',
    investigations: [
      { label: '12-lead ECG', value: 'Irregularly irregular wide QRS (140-180 ms), changing morphology, rate 195 bpm, SPERRI 220 ms', abnormal: true },
      { label: 'Blood pressure', value: '116/72 mmHg, no chest pain or pulmonary oedema', abnormal: false },
      { label: 'Serum potassium', value: '4.3 mmol/L', abnormal: false }
    ],
    options: [
      'Intravenous verapamil 5 mg over 2 minutes',
      'Intravenous adenosine 6 mg rapid bolus followed by 12 mg',
      'Intravenous amiodarone 300 mg infusion over 20 minutes',
      'Intravenous digoxin 500 mcg loading infusion',
      'Synchronised DC cardioversion (or intravenous procainamide/ibutilide)'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Irregularly irregular wide-complex tachycardia with varying QRS morphologies and shortest pre-excited R-R interval (SPERRI) <=250 ms is classic pre-excited atrial fibrillation conducting rapidly down an anterograde accessory pathway. Synchronised DC cardioversion is always safe and effective (and mandatory if unstable), while intravenous procainamide or ibutilide (Class IIa) slows accessory-pathway conduction and terminates AF in stable patients. All AV nodal blockers (verapamil, diltiazem, beta-blockers, digoxin, adenosine) and IV amiodarone are contraindicated (Class III) because they block competing AV nodal conduction or shorten accessory pathway refractoriness, precipitating ventricular fibrillation.',
    incorrectOptionExplanations: {
      '0': 'Verapamil blocks the AV node and causes reflex sympathetic surge, accelerating anterograde accessory-pathway conduction and risking ventricular fibrillation (Class III harm).',
      '1': 'Adenosine blocks the AV node, shortens atrial refractoriness, and promotes unopposed accessory-pathway conduction into ventricular fibrillation.',
      '2': 'Intravenous amiodarone is Class III (harm) in pre-excited AF under ESC 2019 SVT guidelines due to acute AV nodal blockade and case reports of ventricular fibrillation.',
      '3': 'Digoxin shortens the effective refractory period of the accessory pathway and is strictly contraindicated (Class III) in pre-excited AF.'
    },
    pathophysiology: 'Unlike the AV node, overt accessory pathways lack decremental conduction. Blocking the AV node removes concealed retrograde penetration into the pathway and reflexively increases catecholamines, enabling 1:1 atrial fibrillatory transmission >250-300 bpm into ventricular fibrillation.',
    clinicalReasoning: 'Recognise the triad of irregularly irregular rhythm + wide polymorphic-appearing QRS + very rapid rate -> pre-excited AF -> avoid all AV nodal blockers and choose DCCV or IV procainamide/ibutilide, followed by catheter ablation.',
    clinicalManagementImplications: 'After acute restoration of sinus rhythm, arrange urgent electrophysiology study and catheter ablation of the accessory pathway (Class I), especially given high-risk SPERRI <=250 ms.',
    examinationPearl: 'Pre-excited AF = irregularly irregular wide QRS of variable width. NEVER give ABCD (Adenosine, Beta-blockers, Calcium-channel blockers, Digoxin) or IV amiodarone; use DCCV or IV procainamide/ibutilide.',
    commonExaminationTrap: 'Reaching for IV amiodarone as a universal wide-complex tachycardia drug when ESC SVT guidelines assign IV amiodarone Class III harm in pre-excited AF.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1866',
    batchId: 'phase-7a-batch-38',
    title: 'Beta-blocker selection in congenital long QT syndrome type 1',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies',
    learningObjective: 'Select non-selective beta-blocker therapy (nadolol or propranolol) as first-line treatment in LQT1 and recognise the inferior protection of metoprolol.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '19-year-old woman',
    medicalHistory: 'Two episodes of exertional syncope while swimming in a pool. Maternal uncle died suddenly aged 28.',
    clinicalExamination: 'Heart rate 68 bpm regular, blood pressure 108/66 mmHg, normal cardiac auscultation.',
    clinicalVignette: 'A 19-year-old competitive swimmer experienced two episodes of sudden syncope in the water. Resting ECG shows sinus rhythm with a broad-based T wave and QTc 505 ms. Genetic testing confirms a pathogenic loss-of-function KCNQ1 variant (LQT1). Echocardiography is structurally normal. Which first-line pharmacological agent provides the strongest protection against arrhythmic events?',
    investigations: [
      { label: '12-lead ECG', value: 'Sinus rhythm 68 bpm, broad-based T waves, QTc 505 ms (Bazett)', abnormal: true },
      { label: 'Genetic panel', value: 'Pathogenic heterozygous KCNQ1 missense variant (LQT1)', abnormal: true },
      { label: 'Transthoracic echocardiogram', value: 'Structurally normal heart, LVEF 62%', abnormal: false }
    ],
    options: [
      'Nadolol (or propranolol) with strict avoidance of QT-prolonging drugs and electrolyte depletion',
      'Metoprolol succinate because beta-1 selectivity improves exercise tolerance',
      'Mexiletine monotherapy as primary genotype-specific sodium channel blockade',
      'Immediate primary-prevention transvenous ICD implantation without beta-blocker trial',
      'Oral amiodarone to suppress adrenergic ectopy'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'ESC 2022 VA/SCD guidelines issue a Class I recommendation for non-selective beta-blockers — specifically nadolol or propranolol — in patients with congenital long QT syndrome (especially LQT1 and LQT2) to reduce arrhythmic events and sudden cardiac death. Observational cohort data show metoprolol has significantly higher breakthrough cardiac event rates than nadolol or propranolol. All patients must also avoid QT-prolonging medications (CredibleMeds) and promptly correct hypokalaemia or hypomagnesaemia.',
    incorrectOptionExplanations: {
      '1': 'Metoprolol is associated with substantially higher breakthrough syncope and cardiac arrest rates in LQTS compared with nadolol or propranolol and should be avoided.',
      '2': 'Mexiletine is genotype-specific Class I therapy for LQT3 (SCN5A gain-of-function late sodium current), not first-line monotherapy for LQT1 (KCNQ1 IKs deficiency).',
      '3': 'Primary-prevention ICD is reserved for LQTS patients with prior cardiac arrest or recurrent syncope/VT despite adequate beta-blocker therapy (and/or LCSD), not as first-line before starting nadolol.',
      '4': 'Amiodarone markedly prolongs the QT interval and can provoke lethal torsades de pointes in LQTS.'
    },
    pathophysiology: 'LQT1 results from loss-of-function mutations in KCNQ1 encoding the slow delayed-rectifier potassium channel (IKs), preventing physiological QT shortening during adrenergic surges such as swimming or vigorous exertion.',
    clinicalReasoning: 'Swimming-triggered syncope + broad-based T wave + KCNQ1 mutation = LQT1 -> initiate nadolol or propranolol (never metoprolol), advise QT-drug avoidance, and perform cascade family screening.',
    clinicalManagementImplications: 'If recurrent syncope occurs despite maximally tolerated nadolol, consider left cardiac sympathetic denervation (LCSD) and/or ICD implantation.',
    examinationPearl: 'LQT1 (KCNQ1, swimming/exercise, broad T wave) -> nadolol or propranolol (Class I). Avoid metoprolol in LQTS; reserve mexiletine for LQT3.',
    commonExaminationTrap: 'Prescribing metoprolol assuming all beta-blockers offer identical class protection in congenital LQTS.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1867',
    batchId: 'phase-7a-batch-38',
    title: 'Risk stratification and management of Brugada syndrome with arrhythmic syncope',
    category: 'Arrhythmias',
    subcategory: 'Brugada syndrome',
    learningObjective: 'Distinguish management of spontaneous type 1 Brugada ECG with suspected arrhythmic syncope from asymptomatic drug-induced Brugada pattern.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '41-year-old man',
    medicalHistory: 'Collapsed abruptly from a seated position at rest without prodrome, sustaining a facial laceration. No chest pain or palpitations.',
    clinicalExamination: 'Afebrile, pulse 64 bpm regular, BP 122/74 mmHg, normal cardiovascular and neurological examinations.',
    clinicalVignette: 'A 41-year-old man presents after an unheralded syncopal episode while watching television, resulting in facial trauma. Resting 12-lead ECG demonstrates spontaneous coved ST-segment elevation of 3 mm in leads V1 and V2 followed by negative T waves (type 1 Brugada pattern). Transthoracic echocardiography and cardiac MRI show no structural abnormality. What is the most appropriate management?',
    investigations: [
      { label: '12-lead ECG (V1-V2)', value: 'Spontaneous coved ST elevation 3.0 mm with negative T wave (Type 1 Brugada)', abnormal: true },
      { label: 'Cardiac MRI', value: 'Normal biventricular size and function, no LGE', abnormal: false },
      { label: 'Serum electrolytes', value: 'Potassium 4.2 mmol/L, magnesium 0.88 mmol/L', abnormal: false }
    ],
    options: [
      'Reassurance and an implantable loop recorder only because he has not had documented VF',
      'ICD implantation plus lifestyle counselling (prompt antipyretics for fever, avoidance of Brugada-triggering drugs and excessive alcohol)',
      'Oral flecainide prophylaxis to stabilise epicardial RVOT conduction',
      'Routine empirical beta-blocker therapy to prevent nocturnal vagal arrhythmias',
      'Immediate right ventricular endocardial biopsy before considering device therapy'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In patients with a spontaneous type 1 Brugada ECG pattern and a history of presumed arrhythmic syncope (abrupt onset without vasovagal prodrome, injury at rest), ESC 2022 VA/SCD guidelines recommend ICD implantation (Class IIa) alongside universal Class I preventive measures: immediate aggressive antipyretic treatment of fever, strict avoidance of contraindicated sodium-channel-blocking drugs (BrugadaDrugs.org), and avoidance of excessive alcohol or large meals. By contrast, an asymptomatic individual with only a drug-induced type 1 pattern does NOT warrant prophylactic ICD.',
    incorrectOptionExplanations: {
      '0': 'An implantable loop recorder is reserved for unexplained syncope when the presentation is equivocal or likely non-arrhythmic; abrupt injurious syncope at rest with spontaneous type 1 ECG warrants ICD consideration (Class IIa).',
      '2': 'Flecainide is a Class IC sodium-channel blocker that provokes type 1 Brugada elevation and ventricular fibrillation and is strictly contraindicated.',
      '3': 'Unlike LQTS and CPVT, beta-blockers are not protective in Brugada syndrome because VF typically occurs during high vagal tone/sleep; quinidine (Ito blocker) is the antiarrhythmic of choice for electrical storm or ICD refusal.',
      '4': 'Endomyocardial biopsy is unnecessary when CMR excludes structural cardiomyopathy such as ARVC.'
    },
    pathophysiology: 'Loss-of-function SCN5A mutations (present in ~20% of cases) or polygenic variants reduce inward sodium current (INa) in the RVOT epicardium, creating transmural dispersion of repolarisation and phase-2 re-entry triggered by fever or vagal predominance.',
    clinicalReasoning: 'Spontaneous type 1 Brugada ECG + cardiac-type unheralded syncope -> high annual SCD risk -> ICD implantation (Class IIa) + fever/drug avoidance (Class I). Reserve quinidine for recurrent ICD shocks/storm or patients declining/unsuitable for ICD.',
    clinicalManagementImplications: 'Educate the patient on BrugadaDrugs.org, aggressive paracetamol treatment for any fever >38 C, and screen first-degree relatives with standard and high-intercostal-space (2nd/3rd ICS) ECGs.',
    examinationPearl: 'Spontaneous Type 1 Brugada + arrhythmic syncope -> ICD (Class IIa). Electrical storm in Brugada -> IV isoprenaline acutely, oral quinidine chronically, or epicardial RVOT ablation.',
    commonExaminationTrap: 'Prescribing beta-blockers or Class IC agents in Brugada syndrome, or failing to distinguish spontaneous symptomatic type 1 (ICD indicated) from asymptomatic drug-induced type 1 (conservative management).',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'IIa', levelOfEvidence: 'C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1868',
    batchId: 'phase-7a-batch-38',
    title: 'Indication for permanent pacing in Mobitz type II second-degree AV block',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Bradyarrhythmias and pacemaker indications',
    learningObjective: 'Recognise infranodal Mobitz type II second-degree AV block as a Class I pacemaker indication even in asymptomatic patients.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '71-year-old man',
    medicalHistory: 'Hypertension treated with amlodipine 5 mg daily. Not taking beta-blockers, digoxin, or non-dihydropyridine calcium-channel blockers.',
    clinicalExamination: 'Pulse 48 bpm intermittently dropping beats, BP 138/76 mmHg, warm peripheries, clear chest.',
    clinicalVignette: 'A 71-year-old man undergoes a routine preoperative ECG before elective knee replacement. He reports mild fatigue but no syncope. His ECG shows sinus rhythm at 76 bpm with a constant PR interval of 180 ms, right bundle branch block (QRS 144 ms), and sudden non-conducted P waves occurring every fourth beat without preceding PR prolongation. Electrolytes and thyroid function are normal. What is the most appropriate next step?',
    investigations: [
      { label: '12-lead ECG', value: 'Constant PR 180 ms, QRS 144 ms (RBBB), intermittent sudden non-conducted P waves (4:3 Mobitz II)', abnormal: true },
      { label: 'Serum potassium', value: '4.4 mmol/L', abnormal: false },
      { label: 'High-sensitivity troponin T', value: '10 ng/L (normal)', abnormal: false }
    ],
    options: [
      'Reassurance and proceed directly to knee replacement because he has never fainted',
      'Arrange a 24-hour Holter monitor and pace only if pauses exceed 3 seconds',
      'Implant a permanent pacemaker (Class I) regardless of symptom status',
      'Perform carotid sinus massage to evaluate vagal tone',
      'Administer intravenous atropine 1 mg and observe as an outpatient'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Mobitz type II second-degree AV block — characterised by a constant PR interval before and after sudden dropped P waves, typically accompanied by a wide QRS reflecting His-Purkinje disease — carries a high and unpredictable risk of abrupt progression to complete heart block and Stokes-Adams syncope or asystole. Both ESC 2021 Pacing and ACC/AHA/HRS 2018 Bradycardia guidelines mandate permanent pacemaker implantation (Class I) in acquired Mobitz II AV block irrespective of symptoms once reversible causes are excluded.',
    incorrectOptionExplanations: {
      '0': 'Proceeding to surgery without pacing exposes the patient to catastrophic perioperative complete heart block and asystole.',
      '1': 'Waiting for 3-second pauses applies to sinus node dysfunction assessment, not infranodal Mobitz type II AV block which already meets a Class I pacing indication.',
      '3': 'Carotid sinus massage evaluates carotid sinus hypersensitivity and is irrelevant (and potentially hazardous) in established infranodal AV block.',
      '4': 'Atropine acts on the AV node and paradoxically WORSENS infranodal Mobitz type II block by accelerating the sinus rate into a diseased His-Purkinje system.'
    },
    pathophysiology: 'Mobitz type II block almost always localises below the AV node (infra-Hisian / bilateral bundle branch disease), where conduction fails in an all-or-none fashion with unreliable slow ventricular escape pacemakers.',
    clinicalReasoning: 'Constant PR + sudden dropped P wave + wide QRS + no reversible drugs/ischaemia = Mobitz II infranodal block -> Class I permanent pacemaker before elective surgery.',
    clinicalManagementImplications: 'Evaluate baseline LVEF to select between dual-chamber DDD pacing, conduction system pacing, or CRT if LVEF is reduced and high ventricular pacing burden is anticipated.',
    examinationPearl: 'Mobitz II (constant PR, sudden dropped beat, usually wide QRS) = infra-Hisian = Class I permanent pacemaker EVEN IF ASYMPTOMATIC; atropine can worsen it.',
    commonExaminationTrap: 'Deferring pacing in Mobitz type II because the patient denies syncope, or confusing Mobitz II with benign nocturnal Mobitz I (Wenckebach).',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'acc-aha-hrs-2018-bradycardia', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1869',
    batchId: 'phase-7a-batch-38',
    title: 'Cardiac resynchronisation therapy eligibility in HFrEF with LBBB vs narrow QRS',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Cardiac resynchronisation therapy',
    learningObjective: 'Identify Class I Level A CRT criteria (LVEF <=35%, sinus rhythm, LBBB with QRS >=150 ms on GDMT) and recognise Class III harm in QRS <130 ms.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '64-year-old woman',
    medicalHistory: 'Non-ischaemic dilated cardiomyopathy diagnosed 9 months ago. Taking sacubitril/valsartan 97/103 mg BD, bisoprolol 10 mg OD, eplerenone 50 mg OD, and dapagliflozin 10 mg OD for 6 months.',
    clinicalExamination: 'NYHA class II-III exertional dyspnoea. Pulse 64 bpm regular, BP 108/68 mmHg, JVP not elevated, lungs clear.',
    clinicalVignette: 'A 64-year-old woman with non-ischaemic dilated cardiomyopathy remains in NYHA class II-III after 6 months of maximally tolerated quadruple heart failure therapy. Echocardiography shows LVEF 28% with severe LV dilatation. Her 12-lead ECG shows sinus rhythm at 64 bpm with typical left bundle branch block and a QRS duration of 162 ms. Which device strategy carries a Class I Level A guideline recommendation?',
    investigations: [
      { label: '12-lead ECG', value: 'Sinus rhythm 64 bpm, complete LBBB, QRS duration 162 ms', abnormal: true },
      { label: 'Transthoracic echocardiogram', value: 'LVEF 28%, LVEDD 66 mm, moderate functional MR', abnormal: true },
      { label: 'Coronary angiography', value: 'Unobstructed epicardial coronary arteries', abnormal: false }
    ],
    options: [
      'Single-chamber transvenous ICD alone because NYHA class II patients do not qualify for CRT',
      'Continue medical therapy alone for another 12 months before considering any device',
      'Dual-chamber right ventricular apical pacemaker to regularise contraction',
      'Cardiac resynchronisation therapy (CRT-P or CRT-D) to reduce mortality and heart failure hospitalisations',
      'Subcutaneous ICD (S-ICD) to avoid transvenous leads while providing resynchronisation'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Both ESC 2021 Pacing/CRT and AHA/ACC/HFSA 2022 Heart Failure guidelines assign a Class I Level A recommendation for CRT in symptomatic HFrEF patients (NYHA II, III, or ambulatory IV) with LVEF <=35% despite >=3 months of optimal medical therapy who are in sinus rhythm with LBBB and QRS >=150 ms. CRT improves LV reverse remodelling, functional MR, quality of life, HF hospitalisations, and all-cause survival. Note that CRT is contraindicated (Class III harm) when QRS <130 ms without a pacing indication (EchoCRT).',
    incorrectOptionExplanations: {
      '0': 'MADIT-CRT and RAFT proved substantial mortality and HF reduction with CRT in NYHA class II patients with LBBB >=150 ms; an ICD alone misses the mechanical resynchronisation benefit.',
      '1': 'She has already completed 6 months of maximally tolerated quadruple GDMT (minimum guideline waiting period is 3 months); delaying CRT prolongs preventable morbidity and mortality.',
      '2': 'Right ventricular apical pacing worsens electrical and mechanical dyssynchrony and degrades LV systolic function.',
      '4': 'Subcutaneous ICDs cannot deliver biventricular pacing or anti-tachycardia pacing and therefore cannot provide CRT.'
    },
    pathophysiology: 'Complete LBBB delays lateral LV wall activation relative to the septum, creating inefficient septal flash, prolonged isovolumic contraction, shortened diastolic filling, and papillary muscle dyssynchrony worsening mitral regurgitation.',
    clinicalReasoning: 'Symptomatic HFrEF (NYHA II-IV) + LVEF <=35% after >=3 months GDMT + sinus rhythm + LBBB >=150 ms = strongest Class I Level A CRT indication. Choice of CRT-D vs CRT-P in non-ischaemic cardiomyopathy considers age, scar burden (CMR LGE), and comorbidities (DANISH).',
    clinicalManagementImplications: 'Target a lateral or posterolateral coronary sinus branch with >=98% biventricular pacing capture, and avoid CRT in patients with narrow QRS <130 ms.',
    examinationPearl: 'Class I Level A CRT = LVEF <=35% + optimal GDMT + Sinus Rhythm + LBBB + QRS >=150 ms. QRS <130 ms without pacing need = Class III HARM (EchoCRT).',
    commonExaminationTrap: 'Withholding CRT in NYHA class II patients or thinking an S-ICD can deliver resynchronisation pacing.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    trialIds: ['trial-danish'],
    relatedModuleLinks: ['qbank', 'guidelines', 'trials']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1870',
    batchId: 'phase-7a-batch-38',
    title: 'Management of definite CIED pocket infection with Staphylococcus aureus bacteraemia',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'CIED infection and lead extraction',
    learningObjective: 'Mandate complete transvenous CIED system extraction alongside targeted antimicrobials for definite pocket infection or S. aureus CIED bacteraemia.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '73-year-old man',
    medicalHistory: 'Dual-chamber pacemaker implanted 4 years ago for complete heart block; generator change performed 8 weeks ago.',
    clinicalExamination: 'Temperature 38.4 C, pulse 70 bpm paced, BP 118/70 mmHg. Left pre-pectoral pacemaker pocket is erythematous, fluctuant, tender, and discharging seropurulent fluid with exposed generator corner.',
    clinicalVignette: 'A 73-year-old man who underwent pacemaker generator replacement 8 weeks ago presents with fever and purulent erosion of his left pre-pectoral device pocket. Two sets of blood cultures grow methicillin-susceptible Staphylococcus aureus (MSSA). Transoesophageal echocardiography shows a 12 mm mobile vegetation on the right ventricular lead without native valve involvement. He is pacemaker-dependent. What is the definitive management?',
    investigations: [
      { label: 'Blood cultures (x2)', value: 'Methicillin-susceptible Staphylococcus aureus (MSSA)', abnormal: true },
      { label: 'Transoesophageal echocardiogram', value: '12 mm mobile vegetation on RV pacing lead; native valves intact', abnormal: true },
      { label: 'Device interrogation', value: 'Underlying escape rhythm 32 bpm (pacemaker-dependent)', abnormal: true }
    ],
    options: [
      'Six weeks of intravenous flucloxacillin with retention of the entire pacing system',
      'Local pocket debridement, generator removal, and capping of the existing transvenous leads',
      'Switch to oral linezolid suppression indefinitely because pacemaker dependence prohibits extraction',
      'Immediate contralateral permanent pacemaker implantation before removing the infected leads',
      'Complete transvenous CIED system extraction (generator and all leads) with targeted IV antibiotics and temporary pacing bridge until bacteraemia clears'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Definite CIED pocket infection (erosion, purulence) and/or lead-related infective endocarditis mandates complete removal of the entire hardware system (generator AND all transvenous leads) in addition to targeted intravenous antimicrobial therapy (ESC 2023 Infective Endocarditis Class I Level B). Retaining leads or performing pocket debridement alone carries nearly 100% relapse and markedly increased mortality because bacterial biofilms cannot be eradicated from intravascular hardware. For pacemaker-dependent patients, an active-fixation temporary pacing lead connected to an externalised generator bridges pacing until blood cultures are negative for >=72 hours before contralateral re-implantation.',
    incorrectOptionExplanations: {
      '0': 'Antibiotics alone fail to penetrate bacterial biofilm on pacing leads and carry unacceptably high mortality and recurrence rates.',
      '1': 'Leaving capped infected leads inside the vasculature perpetuates bacteraemia, septic pulmonary emboli, and recurrent endocarditis.',
      '2': 'Pacemaker dependence is NOT a contraindication to extraction; temporary externalised active-fixation pacing safely bridges dependent patients.',
      '3': 'Implanting a new permanent device while blood cultures remain positive seeds the new hardware immediately; re-implantation should wait until blood cultures are negative for >=72 hours (or >=2 weeks if vegetations present).'
    },
    pathophysiology: 'Staphylococcus aureus forms an extracellular polysaccharide biofilm along the silicone/polyurethane insulation and metallic electrodes of transvenous leads, shielding organisms from host immunity and bactericidal antibiotics.',
    clinicalReasoning: 'Purulent eroded pocket + MSSA bacteraemia + lead vegetation = definite CIED-IE -> Class I complete hardware extraction (ideally within 3 days) + IV anti-staphylococcal therapy + externalised active-fixation temporary bridge -> delayed contralateral (or leadless/epicardial) re-implantation after bloodstream clearance.',
    clinicalManagementImplications: 'Perform extraction at a high-volume centre with immediate cardiothoracic surgical backup; reassess ongoing pacing indication and consider a leadless pacemaker if anatomically suitable after infection clearance.',
    examinationPearl: 'CIED pocket erosion or lead endocarditis = Class I COMPLETE extraction of generator + ALL leads. Never cap infected leads; bridge dependent patients with an externalised active-fixation temporary lead.',
    commonExaminationTrap: 'Attempting hardware salvage with prolonged IV antibiotics or implanting the contralateral permanent device before clearing bacteraemia.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines', 'echo']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1871',
    batchId: 'phase-7a-batch-38',
    title: 'Evaluation of classical low-flow, low-gradient severe aortic stenosis with reduced LVEF',
    category: 'Valvular heart disease',
    subcategory: 'Aortic stenosis',
    learningObjective: 'Use low-dose dobutamine stress echocardiography (and CT calcium scoring when contractile reserve is absent) to distinguish true-severe from pseudo-severe LFLG aortic stenosis.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '76-year-old man',
    medicalHistory: 'Prior anterior myocardial infarction, HFrEF on optimal GDMT, NYHA class III dyspnoea.',
    clinicalExamination: 'Pulse 76 bpm regular, BP 108/70 mmHg. Soft grade 2/6 systolic ejection murmur at right upper sternal border, diminished S2, bibasal crackles.',
    clinicalVignette: 'A 76-year-old man with ischaemic HFrEF has progressive exertional dyspnoea. Transthoracic echocardiography demonstrates LVEF 30%, stroke volume index 28 mL/m2, calcified aortic valve with continuity-equation AVA 0.78 cm2, peak aortic velocity 3.2 m/s, and mean transvalvular gradient 25 mmHg. What is the most appropriate next diagnostic test to confirm whether his aortic stenosis is true-severe?',
    investigations: [
      { label: 'LVEF & Stroke volume index', value: 'LVEF 30%, SVI 28 mL/m2', abnormal: true },
      { label: 'Aortic valve area (continuity)', value: '0.78 cm2', abnormal: true },
      { label: 'Aortic valve mean gradient / Vmax', value: '25 mmHg / 3.2 m/s', abnormal: true }
    ],
    options: [
      'Low-dose dobutamine stress echocardiography (up to 20 mcg/kg/min) to assess flow reserve and true-severe vs pseudo-severe AS',
      'Standard Bruce protocol treadmill exercise ECG to unmask symptoms',
      'Immediate diuresis followed by repeat resting echocardiogram in 6 months',
      'Cardiac MRI with adenosine stress perfusion as first-line valve area grading',
      'Direct referral for valve replacement without confirming true-severe stenosis'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'This patient has classical low-flow, low-gradient aortic stenosis with reduced LVEF (AVA <=1.0 cm2, mean gradient <40 mmHg, LVEF <50%, SVI <=35 mL/m2). Low-dose dobutamine stress echocardiography (5 to 20 mcg/kg/min) is the Class I/IIa guideline-recommended test to differentiate true-severe AS (mean gradient rises >=40 mmHg or Vmax >=4.0 m/s while AVA remains <=1.0 cm2) from pseudo-severe AS (AVA increases >1.0 cm2 as flow normalises, managed medically). If contractile reserve is absent (<20% stroke volume increase), non-contrast cardiac CT aortic valve calcium scoring (men >=2000 AU, women >=1200 AU) confirms true-severe AS.',
    incorrectOptionExplanations: {
      '1': 'Treadmill exercise testing is contraindicated in symptomatic severe aortic stenosis and cannot differentiate true- from pseudo-severe LFLG AS.',
      '2': 'Deferring evaluation for 6 months in symptomatic LFLG true-severe AS carries very high mortality without valve intervention.',
      '3': 'Adenosine stress CMR assesses myocardial ischaemia rather than augmenting transvalvular stroke volume to distinguish true- from pseudo-severe AS.',
      '4': 'Operating on pseudo-severe AS (where primary cardiomyopathy limits leaflet opening) confers procedural risk without haemodynamic benefit.'
    },
    pathophysiology: 'Transvalvular pressure gradient is proportional to flow squared (Gorlin principle). When low LV stroke volume fails to generate enough force to fully open a moderately stenotic valve, resting continuity AVA appears <=1.0 cm2 (pseudo-severe AS) until flow is augmented.',
    clinicalReasoning: 'LVEF <50% + AVA <=1.0 cm2 + mean gradient <40 mmHg = classical LFLG AS -> low-dose dobutamine echo -> true-severe (AVA stays <=1.0, MG >=40) warrants AVR/TAVI (Class I); pseudo-severe (AVA >1.0) receives HF GDMT; no flow reserve (<20% SV rise) -> CT AVC score.',
    clinicalManagementImplications: 'If true-severe AS is confirmed (by DSE or high CT calcium score), aortic valve intervention (TAVI or SAVR per Heart Team) improves both LVEF and survival.',
    examinationPearl: 'Classical LFLG AS (LVEF <50%, AVA <=1.0, MG <40) -> Low-dose dobutamine echo! If no flow reserve (<20% SV rise) -> CT calcium score (>=2000 AU men, >=1200 AU women).',
    commonExaminationTrap: 'Ordering high-dose ischaemia-protocol dobutamine (40 mcg/kg/min + atropine) or treadmill testing instead of low-dose (<=20 mcg/kg/min) DSE.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'ct', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1872',
    batchId: 'phase-7a-batch-38',
    title: 'Surgical timing triggers in asymptomatic severe primary mitral regurgitation',
    category: 'Valvular heart disease',
    subcategory: 'Primary mitral regurgitation',
    learningObjective: 'Identify Class I LV systolic dysfunction and dilatation thresholds (LVEF <=60% or LVESD >=40 mm) triggering surgery in asymptomatic severe primary MR.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '58-year-old woman',
    medicalHistory: 'Known posterior mitral leaflet prolapse (P2 flail segment) followed annually. Completely asymptomatic, cycles 20 km weekly.',
    clinicalExamination: 'Pulse 68 bpm regular, BP 124/72 mmHg. Grade 4/6 apical pansystolic murmur radiating to the axilla, laterally displaced apex beat.',
    clinicalVignette: 'An asymptomatic 58-year-old woman with a P2 flail leaflet and severe primary mitral regurgitation (EROA 0.52 cm2, regurgitant volume 74 mL) undergoes surveillance echocardiography. Compared with 12 months ago, her LVEF has declined from 68% to 57% and her LV end-systolic diameter has increased from 36 mm to 42 mm. She is in sinus rhythm with estimated PASP 34 mmHg. What is the most appropriate management?',
    investigations: [
      { label: 'Mitral regurgitation severity', value: 'P2 flail, EROA 0.52 cm2, RVol 74 mL (severe primary MR)', abnormal: true },
      { label: 'LV systolic parameters', value: 'LVEF 57% (down from 68%), LVESD 42 mm (up from 36 mm)', abnormal: true },
      { label: 'Rhythm & PASP', value: 'Sinus rhythm, estimated PASP 34 mmHg', abnormal: false }
    ],
    options: [
      'Continue 6-monthly surveillance until LVEF falls below 50% or symptoms emerge',
      'Refer for surgical mitral valve repair now (Class I indication based on LVEF <=60% and LVESD >=40 mm)',
      'Initiate ACE inhibitor and carvedilol to delay surgery indefinitely',
      'Refer for transcatheter edge-to-edge repair (TEER) as first-line over surgery in a low-risk 58-year-old',
      'Repeat echocardiography after 12 months because LVEF 57% is within the normal reference range'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In severe primary mitral regurgitation, the low-impedance left atrium unloads LV systole and masks early myocardial dysfunction; therefore, an LVEF <=60% or LVESD >=40 mm already represents significant incipient LV impairment. Both ESC/EACTS 2025 and ACC/AHA 2020 VHD guidelines assign a Class I recommendation for mitral valve surgery (strongly preferring repair over replacement when durable repair is feasible, such as isolated P2 flail) once LVEF <=60% OR LVESD >=40 mm, even in completely asymptomatic patients.',
    incorrectOptionExplanations: {
      '0': 'Waiting until LVEF <50% leads to irreversible postoperative LV dysfunction and reduced long-term survival in primary MR.',
      '2': 'Vasodilators and beta-blockers have no proven role in preventing LV remodelling or delaying surgery in normotensive primary MR.',
      '3': 'Transcatheter edge-to-edge repair (TEER) in primary MR is reserved for symptomatic patients at high or prohibitive surgical risk, whereas surgical repair is gold standard in low-risk operable patients.',
      '4': 'While LVEF 57% is normal in a healthy individual, in severe primary MR an LVEF <=60% is abnormal and triggers Class I intervention.'
    },
    pathophysiology: 'Chronic volume overload from severe primary MR causes eccentric LV hypertrophy and eccentric unloading into the compliant left atrium; by the time LVEF dips to 60% or LVESD reaches 40 mm, sarcomeric contractile reserve is already declining.',
    clinicalReasoning: 'Asymptomatic severe primary MR (P2 flail) + LVEF 57% (<=60%) + LVESD 42 mm (>=40 mm) -> Class I surgical mitral valve repair at an experienced Heart Valve Centre.',
    clinicalManagementImplications: 'Refer to a high-volume mitral repair surgeon (expected repair durability >95% for isolated P2 flail, operative mortality <1%) before irreversible ventricular failure develops.',
    examinationPearl: 'Asymptomatic severe primary MR Class I surgical triggers: LVEF <=60% OR LVESD >=40 mm (Rule of 60/40). Repair is strongly preferred over replacement.',
    commonExaminationTrap: 'Using the aortic stenosis/regurgitation LVEF threshold of 50% instead of the primary MR threshold of <=60%.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1873',
    batchId: 'phase-7a-batch-38',
    title: 'Patient selection for transcatheter edge-to-edge repair in secondary mitral regurgitation',
    category: 'Valvular heart disease',
    subcategory: 'Secondary mitral regurgitation',
    learningObjective: 'Apply COAPT eligibility criteria to distinguish HFrEF patients with severe secondary MR who benefit from mitral TEER from those who do not (MITRA-FR profile).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '69-year-old man',
    medicalHistory: 'Ischaemic HFrEF (prior circumflex PCI 3 years ago), NYHA class III despite 6 months of maximally tolerated sacubitril/valsartan, carvedilol, spironolactone, empagliflozin, and CRT-D.',
    clinicalExamination: 'Pulse 68 bpm biventricular-paced, BP 112/68 mmHg, grade 3/6 apical pansystolic murmur, mild peripheral oedema.',
    clinicalVignette: 'A 69-year-old man with ischaemic HFrEF remains in NYHA class III with two heart failure hospitalisations in the past year despite maximally tolerated quadruple GDMT and a functioning CRT-D. Echocardiography shows LVEF 32%, LVESD 58 mm (LVEDD 64 mm), severe secondary mitral regurgitation (EROA 0.42 cm2, regurgitant volume 62 mL), PASP 48 mmHg, and preserved RV systolic function (TAPSE 18 mm). Coronary angiography shows no new obstructive lesions. What is the most appropriate next intervention?',
    investigations: [
      { label: 'LVEF & LV dimensions', value: 'LVEF 32%, LVESD 58 mm, LVEDD 64 mm', abnormal: true },
      { label: 'Secondary MR severity', value: 'EROA 0.42 cm2, RVol 62 mL (severe), anatomically suitable for leaflet grasping', abnormal: true },
      { label: 'RV function & PASP', value: 'TAPSE 18 mm (preserved), PASP 48 mmHg (<70 mmHg)', abnormal: false }
    ],
    options: [
      'Isolated surgical mechanical mitral valve replacement as first-line over TEER',
      'Defer all valve intervention because MITRA-FR showed zero benefit from mitral TEER in secondary MR',
      'Transcatheter edge-to-edge repair (TEER) because he meets COAPT criteria after optimal GDMT and CRT',
      'Discontinue CRT-D and refer directly for heart transplantation without trying TEER',
      'Initiate intravenous milrinone infusion as outpatient destination therapy'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'This patient closely matches the COAPT trial profile: persistent NYHA class II-IVa symptoms despite maximally tolerated GDMT and CRT, LVEF 20-50%, LVESD <=70 mm, severe secondary MR (EROA >=0.30 cm2 / disproportionate MR relative to LV size), PASP <=70 mmHg, and absence of severe RV dysfunction or severe TR. In COAPT (and confirmed at 5-year follow-up), mitral TEER reduced heart failure hospitalisations by 47% and all-cause mortality by 38% (NNT ~6 for mortality at 2 years). Guideline recommendations endorse TEER (Class IIa ACC/AHA 2020; upgraded in ESC/EACTS 2025) after GDMT/CRT optimisation.',
    incorrectOptionExplanations: {
      '0': 'Isolated mitral valve surgery for secondary MR has not shown survival benefit and carries high perioperative risk in HFrEF unless concomitant CABG is required.',
      '1': 'MITRA-FR enrolled patients with larger LVs, less severe MR (mean EROA 0.31 vs 0.41 cm2), and less rigorous baseline GDMT optimisation; COAPT demonstrated dramatic survival and HF benefits in properly selected patients.',
      '3': 'He has good RV function, ambulatory NYHA III status, and an actionable COAPT-eligible valve lesion — TEER should precede advanced heart failure therapies.',
      '4': 'Palliative home inotropes are reserved for refractory stage D end-stage cardiogenic shock/low-output HF, not COAPT-eligible NYHA III patients.'
    },
    pathophysiology: 'In disproportionate secondary MR, papillary muscle tethering generates a large regurgitant volume relative to moderate LV dilatation, imposing a major haemodynamic burden that drives progressive remodelling and responds dramatically to leaflet approximation.',
    clinicalReasoning: 'Always optimise quadruple GDMT + CRT (if indicated) + revascularisation FIRST -> reassess MR -> if severe secondary MR persists and fulfils COAPT criteria (LVEF 20-50%, LVESD <=70 mm, PASP <=70 mmHg, preserved RV) -> Heart Team mitral TEER.',
    clinicalManagementImplications: 'Verify transoesophageal echocardiographic leaflet morphology (coaptation depth, leaflet length, absence of severe commissural calcification) before TEER and maintain full quadruple GDMT afterward.',
    examinationPearl: 'COAPT criteria for secondary MR TEER: maximally tolerated GDMT (+ CRT) first, LVEF 20-50%, LVESD <=70 mm, severe MR (EROA >=0.30 cm2), PASP <=70 mmHg, no severe RV failure/severe TR.',
    commonExaminationTrap: 'Conflating MITRA-FR and COAPT or referring for TEER before establishing maximally tolerated quadruple GDMT and CRT.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    trialIds: ['trial-coapt'],
    relatedModuleLinks: ['echo', 'qbank', 'trials', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1874',
    batchId: 'phase-7a-batch-38',
    title: 'Percutaneous mitral commissurotomy vs surgery in rheumatic mitral stenosis',
    category: 'Valvular heart disease',
    subcategory: 'Mitral stenosis',
    learningObjective: 'Identify favourable anatomic criteria and contraindications for percutaneous mitral commissurotomy (PMC) in severe rheumatic mitral stenosis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '38-year-old woman',
    medicalHistory: 'Childhood rheumatic fever. Progressive NYHA class III dyspnoea and reduced exercise tolerance over 8 months.',
    clinicalExamination: 'Pulse 76 bpm regular, BP 114/70 mmHg. Loud S1, opening snap closely following S2, and low-pitched apical mid-diastolic rumbling murmur.',
    clinicalVignette: 'A 38-year-old woman with rheumatic mitral stenosis presents with NYHA class III dyspnoea. Echocardiography demonstrates a mitral valve area of 1.0 cm2 by planimetry, mean transmitral gradient 12 mmHg, estimated PASP 52 mmHg, pliable non-calcified leaflets with commissural fusion (Wilkins score 6), and trace mitral regurgitation. Transoesophageal echocardiography excludes left atrial appendage thrombus. What is the treatment of choice?',
    investigations: [
      { label: 'Mitral valve area (3D planimetry)', value: '1.0 cm2 (severe <=1.5 cm2)', abnormal: true },
      { label: 'Mean transmitral gradient / PASP', value: '12 mmHg / PASP 52 mmHg', abnormal: true },
      { label: 'Valve morphology & TOE', value: 'Wilkins score 6 (pliable, non-calcified), trace MR, no LAA thrombus', abnormal: false }
    ],
    options: [
      'Mechanical mitral valve replacement with lifelong warfarin',
      'Bioprosthetic mitral valve replacement to avoid anticoagulation during childbearing years',
      'Rate control with beta-blockers and diuretics alone without valve intervention',
      'Percutaneous mitral commissurotomy (PMC / balloon mitral valvuloplasty)',
      'Transcatheter mitral valve-in-MAC implantation'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Percutaneous mitral commissurotomy (PMC) using the Inoue balloon technique is the Class I Level A/B treatment of choice for symptomatic severe rheumatic mitral stenosis (MVA <=1.5 cm2) with favourable valve morphology (Wilkins score <=8, pliable non-calcified leaflets, minimal subvalvular fusion) and no contraindications. Key contraindications to PMC are left atrial thrombus on TOE, more than mild (>1+/moderate) mitral regurgitation, severe bicommissural calcification, or concomitant severe other-valve/coronary disease requiring surgery.',
    incorrectOptionExplanations: {
      '0': 'Surgical mitral valve replacement is reserved for severely calcified/unfavourable anatomy, moderate-or-greater MR, or failed PMC, as it carries prosthetic valve morbidity and anticoagulation risks in a young woman.',
      '1': 'Bioprosthetic mitral valves degenerate rapidly in young adults and are unnecessary when PMC achieves durable commissural splitting of the native valve.',
      '2': 'Medical rate control and diuretics palliate symptoms transiently but do not relieve severe mechanical obstruction (MVA 1.0 cm2) or prevent progressive pulmonary hypertension and AF.',
      '4': 'Valve-in-MAC is a high-risk salvage procedure for elderly patients with degenerative severe mitral annular calcification, not young patients with pliable rheumatic commissural fusion.'
    },
    pathophysiology: 'Rheumatic carditis causes fusion of the mitral commissures with relative preservation of leaflet pliability early in the disease course, allowing controlled transseptal balloon inflation to split fused commissures and double the orifice area.',
    clinicalReasoning: 'Symptomatic severe rheumatic MS (MVA <=1.5 cm2) + favourable Wilkins score (<=8) + no LAA thrombus + <=mild MR -> Class I percutaneous mitral commissurotomy (PMC). Note that if AF develops in moderate-to-severe rheumatic MS, warfarin (NOT a DOAC) is mandatory (INVICTUS).',
    clinicalManagementImplications: 'Perform pre-procedural TOE to confirm absence of left atrial thrombus and monitor post-PMC echocardiography for adequate MVA gain (>1.5 cm2) without severe iatrogenic MR.',
    examinationPearl: 'Symptomatic severe rheumatic MS (MVA <=1.5 cm2) + Wilkins <=8 + no LA thrombus + <=mild MR -> Percutaneous mitral commissurotomy (Class I). Remember: DOACs are contraindicated in moderate-to-severe rheumatic MS (use warfarin).',
    commonExaminationTrap: 'Recommending surgical valve replacement prematurely in a young woman with pliable non-calcified rheumatic leaflets, or overlooking TOE exclusion of LAA thrombus before PMC.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'eae-ase-2009-valve-stenosis', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1875',
    batchId: 'phase-7a-batch-38',
    title: 'Haemodynamics and contraindicated mechanical support in acute severe aortic regurgitation',
    category: 'Valvular heart disease',
    subcategory: 'Acute aortic regurgitation',
    learningObjective: 'Recognise the acute severe AR haemodynamic profile (short PHT, premature mitral closure, narrow pulse pressure) and identify intra-aortic balloon pump (IABP) as strictly contraindicated.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '54-year-old man',
    medicalHistory: 'Streptococcus mitis native aortic valve infective endocarditis treated with IV antibiotics for 4 days.',
    clinicalExamination: 'Acutely distressed, tachypnoeic, cold peripheries. Pulse 124 bpm regular, BP 92/64 mmHg (narrow pulse pressure), soft short early diastolic murmur, quiet S1, pulmonary oedema.',
    clinicalVignette: 'A 54-year-old man with native aortic valve infective endocarditis suddenly develops flash pulmonary oedema and hypotension (BP 92/64 mmHg, HR 124 bpm). Urgent bedside echocardiography demonstrates flail non-coronary aortic cusp with severe acute aortic regurgitation, pressure half-time 145 ms, holodiastolic flow reversal in the descending thoracic aorta, and premature closure of the mitral valve in mid-diastole. While preparing for emergency aortic valve surgery, which intervention is strictly CONTRAINDICATED?',
    investigations: [
      { label: 'Transthoracic echocardiogram', value: 'Flail aortic cusp, severe AR, PHT 145 ms, premature mitral valve closure', abnormal: true },
      { label: 'Descending aorta Doppler', value: 'Holodiastolic flow reversal', abnormal: true },
      { label: 'Vital signs', value: 'HR 124 bpm, BP 92/64 mmHg, SpO2 87% on 10 L/min O2', abnormal: true }
    ],
    options: [
      'Emergency surgical aortic valve replacement',
      'Intravenous nitroprusside or cautious afterload reduction if blood pressure tolerates',
      'Intravenous dobutamine to augment forward stroke volume and maintain compensatory tachycardia',
      'Urgent endotracheal intubation and positive-pressure ventilation for refractory pulmonary oedema',
      'Insertion of an intra-aortic balloon pump (IABP) for haemodynamic stabilisation'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'An intra-aortic balloon pump (IABP) inflates during diastole to augment diastolic aortic root pressure — in moderate-to-severe or acute aortic regurgitation, diastolic augmentation massively increases the regurgitant volume flooding back into the non-compliant left ventricle, precipitously raising LVEDP and worsening cardiogenic shock and pulmonary oedema. IABP is therefore strictly contraindicated in severe AR. Beta-blockers are likewise avoided in acute AR because slowing the heart rate lengthens diastole and abolishes compensatory tachycardia. Emergency surgical valve replacement is the definitive life-saving therapy.',
    incorrectOptionExplanations: {
      '0': 'Emergency aortic valve surgery is the definitive Class I life-saving intervention for acute severe AR with cardiogenic shock or refractory pulmonary oedema.',
      '1': 'Intravenous vasodilators (e.g. nitroprusside) reduce systemic vascular resistance and regurgitant fraction as a brief bridge to the operating theatre when blood pressure permits.',
      '2': 'Inotropes such as dobutamine support forward cardiac output and maintain compensatory tachycardia (shortening diastolic regurgitation time) en route to emergency surgery.',
      '3': 'Mechanical ventilation relieves work of breathing and reduces LV preload/afterload during acute pulmonary oedema while preparing for immediate surgery.'
    },
    pathophysiology: 'In acute severe AR, an unprepared, normal-sized, non-compliant left ventricle cannot dilate acutely. Rapid diastolic reflux causes LVEDP to surge above LA pressure in mid-diastole, producing premature mitral valve closure (soft S1), short AR PHT (<200 ms), and flash pulmonary oedema without the wide pulse pressure of chronic AR.',
    clinicalReasoning: 'Acute endocarditis cusp rupture + pulmonary oedema + PHT <200 ms + premature MV closure = surgical emergency -> bridge briefly with inotropes/vasodilators if needed, NEVER insert an IABP and NEVER give beta-blockers.',
    clinicalManagementImplications: 'Expedite immediate transfer to the operating theatre for emergency aortic valve replacement without waiting for completion of the antibiotic course.',
    examinationPearl: 'Acute severe AR: quiet S1 (premature MV closure), short PHT <200 ms, narrow pulse pressure (unlike chronic AR). NEVER use IABP (diastolic inflation worsens AR) or beta-blockers (lengthen diastole).',
    commonExaminationTrap: 'Inserting an IABP for cardiogenic shock without checking for severe aortic regurgitation on bedside echo, or giving IV beta-blockers to treat the compensatory sinus tachycardia.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'qbank', 'guidelines']
  })
];
