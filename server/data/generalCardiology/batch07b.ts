/**
 * Phase 7A General Cardiology Question Bank — Batch 7B (GC-0314 to GC-0325)
 * Categories: Arrhythmias (4), Electrophysiology and Cardiac Devices (3),
 * Valvular Heart Disease (5).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_07B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0314',
    batchId: 'phase-7a-batch-07',
    title: 'Risk stratification and ablation of asymptomatic Wolff-Parkinson-White pre-excitation',
    category: 'Arrhythmias',
    subcategory: 'Ventricular pre-excitation — asymptomatic WPW SCD risk stratification',
    learningObjective: 'Risk-stratify asymptomatic ventricular pre-excitation via non-invasive abrupt loss of delta wave on exercise testing and invasive EP study (SPERRI <=250 ms, multiple pathways, inducible AVRT -> Class I catheter ablation).',
    difficulty: 'Foundation',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '24-year-old commercial airline pilot found to have an asymptomatic ventricular pre-excitation (WPW) ECG pattern on his annual aviation medical examination.',
    medicalHistory: 'Completely asymptomatic; zero history of palpitations, syncope, or structural heart disease.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 24-year-old completely asymptomatic commercial airline pilot has an incidental Wolff-Parkinson-White pattern (PR 104 ms, prominent delta waves) on his routine medical ECG. During exercise treadmill testing, the delta wave PERSISTS at peak heart rate of 188 bpm without abrupt disappearance. He proceeds to an invasive electrophysiology study, which demonstrates a shortest pre-excited R-R interval (SPERRI) during induced atrial fibrillation of 220 ms (<=250 ms) and an accessory pathway effective refractory period (APERP) of 230 ms. Under the 2019 ESC SVT Guidelines, what is the Class I recommendation?',
    investigations: [
      { label: 'Exercise ECG', value: 'Persistent delta wave at peak HR 188 bpm (fails to show abrupt benign loss of pre-excitation)', abnormal: true },
      { label: 'Invasive EP Study', value: 'SPERRI during induced AF = 220 ms (<=250 ms high-risk cut-off); APERP = 230 ms', abnormal: true },
    ],
    options: [
      'Reassure and observe indefinitely without treatment because he has never experienced palpitations',
      'Prescribe daily oral verapamil to slow accessory pathway conduction and clear him to fly',
      'Implant a subcutaneous ICD for primary prevention of sudden cardiac death',
      'Perform CATHETER ABLATION of the high-risk accessory pathway (Class I, Level B in 2019 ESC SVT Guidelines — indicated in asymptomatic pre-excitation with high-risk EP features SPERRI <=250 ms, APERP <=250 ms, multiple pathways, or inducible AVRT, AND in high-risk occupations such as pilots/competitive athletes)',
      'Prescribe daily digoxin to lengthen the accessory pathway refractory period',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Although sudden cardiac death (SCD) in asymptomatic WPW pre-excitation is uncommon (~0.1–0.2% per year), VF triggered by rapid anterograde accessory-pathway conduction of atrial fibrillation can be the VERY FIRST clinical manifestation! Under the 2019 ESC SVT Guidelines: (1) Risk stratification is CLASS I recommended in asymptomatic pre-excitation in high-risk occupations (airline pilots, commercial drivers) and competitive athletes (and Class IIa in others); (2) Non-invasive LOW-RISK markers are intermittent pre-excitation on resting ECG/Holter OR ABRUPT, COMPLETE DISAPPEARANCE of the delta wave during exercise testing (indicating a long refractory period incapable of conducting rapid AF); (3) Because his delta wave PERSISTED at 188 bpm, an invasive EP study is indicated -> HIGH-RISK EP PROPERTIES are SPERRI <=250 ms (shortest pre-excited R-R interval in AF), APERP <=250 ms, multiple accessory pathways, or inducible AVRT -> ALL are CLASS I (Level B) indications for curative CATHETER ABLATION (>95% success)!',
    incorrectOptionExplanations: {
      '0': 'SPERRI 220 ms (<=250 ms) proves the accessory pathway can conduct AF at >270 bpm into ventricular fibrillation — observation leaves a 24-year-old pilot exposed to sudden death.',
      '1': 'Verapamil (and digoxin!) SHORTENS accessory pathway refractoriness / blocks the competing AV node and INCREASES ventricular fibrillation risk in pre-excited AF (Class III contraindicated!).',
      '2': 'Catheter ablation permanently cures the accessory pathway (>95%); an ICD is completely unnecessary.',
      '4': 'Digoxin shortens accessory pathway ERP and can precipitate fatal VF during AF (Class III contraindicated in WPW!).',
    },
    pathophysiology:
      'An accessory pathway with a short anterograde effective refractory period (<=250 ms) lacks the decremental conduction properties of the AV node, conducting chaotic AF impulses >250–300/min directly into the ventricles and degenerating into VF.',
    clinicalReasoning:
      'Asymptomatic WPW triage: (1) Abrupt complete disappearance of delta wave on exercise or intermittent resting pre-excitation = LOW risk; (2) Persistent delta wave OR high-risk occupation (pilot/athlete) -> Invasive EP study -> SPERRI <=250 ms or APERP <=250 ms or multiple pathways = HIGH risk -> Class I Catheter Ablation!',
    clinicalManagementImplications:
      'Perform curative radiofrequency catheter ablation of the accessory pathway during the EP procedure, confirm complete abolition of pre-excitation, and clear for aviation certification after standard post-ablation review.',
    examinationPearl:
      'Asymptomatic WPW high-risk EP markers (Class I ablation): SPERRI <=250 ms, APERP <=250 ms, multiple pathways, inducible AVRT, or high-risk occupation (pilot/athlete). Low-risk marker = ABRUPT loss of delta wave on exercise. NEVER give digoxin or verapamil in WPW!',
    commonExaminationTrap:
      'Withholding ablation purely because the patient is asymptomatic despite SPERRI 220 ms, or prescribing verapamil/digoxin.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0315',
    batchId: 'phase-7a-batch-07',
    title: 'Class IC antiarrhythmic (flecainide) safety rules and structural contraindications (CAST)',
    category: 'Arrhythmias',
    subcategory: 'Antiarrhythmic drug safety — Vaughan Williams Class IC contraindications',
    learningObjective: 'Enforce strict structural heart disease exclusions (CAD/prior MI, LVEF dysfunction, severe LVH) based on CAST before prescribing Class IC antiarrhythmics (flecainide/propafenone) and pair them with an AV nodal blocker.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man with symptomatic paroxysmal atrial fibrillation asking to start "pill-in-the-pocket" oral flecainide.',
    medicalHistory: 'Prior non-ST-elevation myocardial infarction 3 years ago with proximal LAD stenting (LVEF 48%, small anterior scar on echo); taking aspirin, atorvastatin, ramipril, and apixaban.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, clear lungs.',
    clinicalVignette:
      'A 64-year-old man with a prior NSTEMI 3 years ago (LAD stent, LVEF 48%, localised anterior wall hypokinesis) develops recurrent symptomatic paroxysmal atrial fibrillation. He requests oral flecainide (either daily or "pill-in-the-pocket") to avoid beta-blocker fatigue. Why is flecainide (and propafenone) STRICTLY CONTRAINDICATED in this patient?',
    investigations: [
      { label: 'Cardiac history & TTE', value: 'Prior NSTEMI (LAD DES), LVEF 48%, localised anterior myocardial scar', abnormal: true },
    ],
    options: [
      'Flecainide is contraindicated solely because his CHA2DS2-VA score requires apixaban',
      'Flecainide is safe in coronary artery disease whenever LVEF exceeds 40%',
      'Flecainide causes severe irreversible pulmonary fibrosis within 3 months',
      'Flecainide causes severe bradycardia in all patients with normal sinus node function',
      'Class IC antiarrhythmics (flecainide and propafenone) are STRICTLY CONTRAINDICATED (Class III, Level A — CAST trial) in patients with ischaemic heart disease / coronary artery disease, prior myocardial infarction, or significant structural heart disease / LV systolic dysfunction because use-dependent sodium-channel slowing in scarred myocardium causes lethal incessant ventricular tachycardia and 2.5-fold excess sudden cardiac death',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In the landmark Cardiac Arrhythmia Suppression Trial (CAST, NEJM 1989), Class IC sodium-channel blockers (flecainide and encainide) successfully suppressed PVCs after myocardial infarction YET CAUSED A 2.5- TO 3.6-FOLD INCREASE IN ARRHYTHMIC AND ALL-CAUSE MORTALITY! Consequently, both the 2024 ESC AF Guidelines and 2023 ACC/AHA AF Guidelines issue an ironclad CLASS III (HARM / CONTRAINDICATED, Level A) warning against Class IC agents (flecainide, propafenone) in ANY patient with: (1) Coronary artery disease / prior myocardial infarction (EVEN IF LVEF is preserved >45–50%!); (2) Reduced LVEF / heart failure; or (3) Significant structural heart disease / severe LV hypertrophy (wall thickness >=14–15 mm). Furthermore, even in eligible patients with structurally NORMAL hearts, Class IC agents MUST be paired with an AV nodal blocker (beta-blocker or verapamil/diltiazem) to prevent rapid 1:1 atrial flutter conduction (and first pill-in-the-pocket dose must be observed in hospital!), and ECG QRS widening >25% mandates dose reduction/cessation!',
    incorrectOptionExplanations: {
      '0': 'Apixaban does not contraindicate flecainide; his prior myocardial infarction / CAD is the absolute Class III contraindication.',
      '1': 'CAD / prior myocardial infarction contraindicates Class IC agents EVEN WHEN LVEF is mildly reduced (48%) or preserved!',
      '2': 'Pulmonary fibrosis is a classic toxicity of amiodarone (Class III), NOT flecainide.',
      '3': 'Flecainide slows intraventricular conduction (QRS widening) and risks proarrhythmia in scar/ischaemia, not routine sinus bradycardia in healthy nodes.',
    },
    pathophysiology:
      'Class IC agents exhibit slow dissociation kinetics from Nav1.5 sodium channels ("use-dependence"), markedly slowing conduction velocity inside ischaemic/scarred border zones without equivalently lengthening refractoriness -> promoting unidirectional block and fatal incessant monomorphic VT/VF.',
    clinicalReasoning:
      'AF rhythm-control AAD selection tree (2024 ESC): (1) Structurally normal heart -> Flecainide/Propafenone (+ AV nodal blocker!), Dronedarone, Sotalol, OR Catheter Ablation (Class I); (2) Coronary artery disease / preserved-mildly reduced LVEF -> Dronedarone, Sotalol (watch QTc/renal), Amiodarone, OR Catheter Ablation (NO Flecainide/Propafenone — CAST Class III!); (3) HFrEF -> Amiodarone OR Catheter Ablation (NO Flecainide, NO Dronedarone [ANDROMEDA/PALLAS harm!], NO Sotalol!).',
    clinicalManagementImplications:
      'Avoid flecainide and propafenone completely; discuss first-line pulmonary vein isolation catheter ablation (Class I) or dronedarone / sotalol (with strict QTc monitoring) / amiodarone depending on LVEF and comorbidities.',
    examinationPearl:
      'CAST trial (Class III contraindication): NEVER give Class IC agents (flecainide/propafenone) in CAD/prior MI (even if LVEF >40%!), HFrEF, or severe LVH! And NEVER give dronedarone in HFrEF/permanent AF (ANDROMEDA/PALLAS harm)!',
    commonExaminationTrap:
      'Prescribing flecainide to a patient with prior MI just because LVEF is 48% (>40%).',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0316',
    batchId: 'phase-7a-batch-07',
    title: 'Congenital Long QT Syndrome Type 2 postpartum/auditory triggers and nadolol superiority',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies — LQT2 genotype-specific risk and pharmacotherapy',
    learningObjective: 'Recognise congenital LQT2 (KCNH2/HERG loss-of-function) by notched low-amplitude T waves, auditory startle triggers, and extreme 9-month postpartum arrhythmic vulnerability, and prescribe non-selective beta-blockers (nadolol preferred over metoprolol).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '29-year-old woman 6 weeks postpartum who suffers a sudden syncopal episode triggered by her bedside alarm clock ringing at 4 AM.',
    medicalHistory: 'Confirmed pathogenic KCNH2 (HERG) potassium channel mutation (congenital Long QT Syndrome Type 2); stopped her beta-blocker shortly after delivery to breastfeed.',
    clinicalExamination: 'BP 112/70 mmHg, HR 68 bpm, normal physical exam.',
    clinicalVignette:
      'Six weeks after an uncomplicated vaginal delivery, a 29-year-old woman with confirmed congenital Long QT Syndrome Type 2 (KCNH2 mutation) collapses suddenly when startled awake by her bedside alarm clock. Her 12-lead ECG reveals a prolonged QTc of 515 ms with classic low-amplitude, bifid ("notched") T waves in the precordial leads. She had stopped her beta-blocker right after delivery. Under the 2022 ESC Ventricular Arrhythmias/SCD and 2025 ESC Pregnancy CVD Guidelines, what is the CRITICAL postpartum risk and preferred beta-blocker choice?',
    investigations: [
      { label: '12-lead ECG', value: 'QTc 515 ms with low-amplitude bifid ("notched") precordial T waves', abnormal: true },
      { label: 'Genotype & Trigger', value: 'KCNH2 (LQT2) mutation; syncope triggered by sudden auditory startle at 6 weeks postpartum', abnormal: true },
    ],
    options: [
      'Recognise that women with LQT2 face a DRAMATICALLY ELEVATED risk of Torsades de Pointes and sudden death during the FIRST 9 MONTHS POSTPARTUM (especially with auditory startle/sleep deprivation); immediately restart a NON-SELECTIVE BETA-BLOCKER — specifically NADOLOL (or propranolol; Class I, Level B — markedly superior to beta-1 selective metoprolol, which has high breakthrough event rates in LQT2!) — keep serum K+ >4.0 mmol/L, avoid all QT-prolonging drugs, and evaluate for ICD/left cardiac sympathetic denervation if syncope recurs on beta-blocker',
      'Prescribe low-dose metoprolol tartrate because beta-1 selective agents are superior to nadolol in LQT2',
      'Reassure her that postpartum arrhythmic risk drops to zero immediately after placental delivery',
      'Start mexiletine monotherapy and avoid beta-blockers because LQT2 is caused by gain-of-function Nav1.5 sodium channels',
      'Implant a dual-chamber pacemaker set to 45 bpm to prolong ventricular repolarisation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Genotype-specific management of congenital Long QT Syndrome is a premier postgraduate cardiology topic! Compare the three major subtypes: (1) LQT1 (KCNQ1, IKs loss): Broad-based tall T waves; triggered by EXERCISE / SWIMMING; (2) LQT2 (KCNH2/HERG, IKr loss): Low-amplitude BIFID/NOTCHED T waves; triggered by SUDDEN AUDITORY STARTLE (alarm clocks, telephones) AND carries an EXTREME 4- TO 5-FOLD SPIKE IN LETHAL ARRHYTHMIC EVENTS DURING THE FIRST 9 MONTHS POSTPARTUM (driven by abrupt oestrogen drop, sleep disruption, and crying baby auditory startles!); (3) LQT3 (SCN5A, INa gain-of-function): Long isoelectric ST segment with late narrow T wave; events occur during SLEEP/REST -> uniquely benefits from MEXILETINE (Class I in 2022 ESC VA/SCD!). Crucially, in LQT1 and LQT2, NON-SELECTIVE BETA-BLOCKERS — specifically NADOLOL (or propranolol) — carry a CLASS I (Level B) recommendation in the 2022 ESC VA/SCD Guidelines because beta-1 selective METOPROLOL (and atenolol) is significantly LESS EFFECTIVE with much higher breakthrough sudden death/syncope rates in LQT2! Continue nadolol/propranolol UNINTERRUPTED throughout pregnancy and the critical 9-month postpartum window (propranolol/nadolol are compatible with monitored breastfeeding; avoid alarm clocks/loud phone ringers!).',
    incorrectOptionExplanations: {
      '1': 'Metoprolol is significantly inferior to non-selective nadolol/propranolol in congenital LQT2 and has substantially higher breakthrough arrhythmic events.',
      '2': 'The first 9 months POSTPARTUM is actually the SINGLE HIGHEST-RISK PERIOD in the entire lifespan of a woman with LQT2!',
      '3': 'Mexiletine targets SCN5A late sodium current gain-of-function in LQT3 (not KCNH2 LQT2, though beta-blockers remain foundational in LQT2).',
      '4': 'Slow pacing at 45 bpm lengthens QT intervals and provokes pause-dependent Torsades de Pointes!',
    },
    pathophysiology:
      'Loss-of-function KCNH2 mutations impair the rapid delayed rectifier potassium current (IKr), prolonging action potential duration and heightening sensitivity to abrupt sympathetic surges (startle) and postpartum hormonal shifts.',
    clinicalReasoning:
      'LQTS Genotype Triad: LQT1 (KCNQ1) = Broad T + Swimming/Exercise -> Nadolol/Propranolol; LQT2 (KCNH2) = Notched/Bifid T + Alarm clock + 9-mo POSTPARTUM spike -> NADOLOL/Propranolol (NOT metoprolol!); LQT3 (SCN5A) = Long flat ST + Sleep/Rest -> MEXILETINE (+ beta-blocker)!',
    clinicalManagementImplications:
      'Immediately initiate nadolol (or propranolol), remove loud alarm clocks/phone ringers from the bedroom, maintain K+ >4.0 mmol/L, provide the CredibleMeds QT-drug avoidance list, and monitor closely throughout the entire 9-month postpartum high-risk window.',
    examinationPearl:
      'LQT2 (KCNH2): Notched/bifid T waves + auditory startle (alarm clock) + EXTREME 9-month POSTPARTUM SCD spike -> Treat with NON-SELECTIVE beta-blocker NADOLOL or propranolol (Class I — superior to metoprolol!).',
    commonExaminationTrap:
      'Prescribing metoprolol for LQT2 or stopping beta-blockers right after delivery during the peak 9-month postpartum danger zone.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0317',
    batchId: 'phase-7a-batch-07',
    title: 'Idiopathic verapamil-sensitive left posterior fascicular VT (Belhassen VT)',
    category: 'Arrhythmias',
    subcategory: 'Idiopathic ventricular tachycardia — Belhassen fascicular VT',
    learningObjective: 'Recognise idiopathic left posterior fascicular ventricular tachycardia (RBBB morphology + left/superior axis, relatively narrow QRS 120–140 ms in a young structurally normal heart) and treat acutely with intravenous verapamil followed by curative catheter ablation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '28-year-old athletic man with a structurally normal heart presenting haemodynamically stable with sudden-onset palpitations at 176 bpm.',
    medicalHistory: 'Completely healthy, normal baseline 12-lead ECG and normal cardiac MRI (LVEF 62%, zero LGE).',
    clinicalExamination: 'Alert and comfortable, BP 118/74 mmHg, HR 176 bpm regular, clear chest.',
    clinicalVignette:
      'A 28-year-old previously healthy man with a completely normal echocardiogram and normal cardiac MRI (LVEF 62%, zero scar) presents comfortably (BP 118/74 mmHg) with sudden-onset regular palpitations at 176 bpm. His 12-lead ECG demonstrates a relatively narrow wide-complex tachycardia (QRS duration 132 ms) with a RIGHT BUNDLE BRANCH BLOCK (RBBB) morphology in V1, a LEFT/SUPERIOR frontal QRS axis (-60°), and subtle AV dissociation. Intravenous adenosine 12 mg fails to terminate the tachycardia. What is this specific idiopathic ventricular tachycardia, and what is its unique first-line acute pharmacological termination agent and definitive Class I cure?',
    investigations: [
      { label: '12-lead ECG (tachycardia)', value: 'Regular VT at 176 bpm, QRS 132 ms, RBBB morphology + Left/Superior axis (-60°), AV dissociation; adenosine-unresponsive', abnormal: true },
      { label: 'Cardiac MRI', value: 'Structurally normal heart, LVEF 62%, ZERO late gadolinium enhancement', abnormal: false },
    ],
    options: [
      'Scar-related ischaemic VT; avoid verapamil strictly and implant a secondary-prevention ICD immediately',
      'Idiopathic left posterior fascicular VT (Belhassen VT — classic RBBB + left/superior axis in a structurally normal heart); uniquely sensitive to slow INTRAVENOUS VERAPAMIL (Class I acute termination in 2022 ESC VA/SCD Guidelines!), with CATHETER ABLATION as Class I definitive curative therapy (>90% cure; ICD NOT indicated)',
      'Right ventricular outflow tract (RVOT) VT; characteristically shows RBBB + left superior axis and terminates with adenosine',
      'Pre-excited antidromic AVRT; treat with intravenous digoxin',
      'Brugada electrical storm; treat immediately with intravenous flecainide',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Idiopathic left posterior fascicular VT (BELHASSEN VT — accounting for >90% of fascicular VTs) is the ONE classic board exception to the "never give verapamil in VT" rule! Recognise its unmistakable clinical and ECG signature: (1) Young patient (15–40 years) with a STRUCTURALLY NORMAL HEART (normal TTE/CMR, zero scar); (2) Relatively narrow QRS (110–140 ms, because the macro-re-entrant circuit engages the native His-Purkinje left posterior fascicle!); (3) RBBB morphology (originates in LV -> right-sided delay) + LEFT/SUPERIOR AXIS (originates in the inferoposterior LV septum -> activates superiorly/leftward!); (4) Unresponsive to adenosine (unlike cyclic-AMP-mediated RVOT VT, which has LBBB + INFERIOR axis and DOES terminate with adenosine!). Because the slow-conducting Verapamil-sensitive Purkinje tissue in the re-entrant zone depends on slow L-type calcium channels, SLOW INTRAVENOUS VERAPAMIL terminates >90% of acute episodes (CLASS I, Level C in 2022 ESC VA/SCD Guidelines — ONLY when structural heart disease is excluded and Belhassen VT is confidently recognised!). Curative CATHETER ABLATION carries a CLASS I (Level B) recommendation (>90% cure), and an ICD is NOT indicated!',
    incorrectOptionExplanations: {
      '0': 'His heart is completely structurally normal on CMR (zero scar) — this is benign idiopathic Belhassen VT, NOT scar-related VT requiring an ICD.',
      '2': 'RVOT VT exhibits LBBB morphology + INFERIOR axis (positive in II/III/aVF) and typically responds to adenosine/vagal manoeuvres — the exact mirror image of Belhassen VT (RBBB + left superior axis)!',
      '3': 'AV dissociation excludes AVRT (which requires 1:1 AV conduction), and digoxin is contraindicated in pre-excited arrhythmias.',
      '4': 'Flecainide provokes/worsens Brugada VT (quinidine/isoprenaline treat Brugada storm), and this ECG has Belhassen fascicular morphology.',
    },
    pathophysiology:
      'Macro-re-entry involving abnormal calcium-channel-dependent Purkinje fibres adjacent to the left posterior fascicle generates rapid ventricular activation exiting from the inferoposterior LV septum (RBBB + left superior axis, QRS 120–140 ms).',
    clinicalReasoning:
      'Contrast the two classic Idiopathic VTs (normal heart, no ICD needed, Class I ablation cure!): (1) RVOT VT = LBBB + INFERIOR axis -> triggered activity -> ADENOSINE/beta-blocker sensitive; (2) Belhassen Left Posterior Fascicular VT = RBBB + LEFT/SUPERIOR axis (QRS 120–140 ms) -> calcium-dependent Purkinje re-entry -> VERAPAMIL sensitive (Class I)!',
    clinicalManagementImplications:
      'Terminate acutely with slow IV verapamil (confirming normal LV function and stable BP), then refer for curative catheter ablation (Class I) without ICD implantation.',
    examinationPearl:
      'Young structurally normal heart + RBBB + Left/Superior axis + QRS 120–140 ms + AV dissociation = Belhassen (Left Posterior Fascicular) VT -> Acute IV VERAPAMIL (Class I) + Curative Catheter Ablation (Class I; NO ICD)!',
    commonExaminationTrap:
      'Confusing Belhassen VT (RBBB + left superior axis -> verapamil) with RVOT VT (LBBB + inferior axis -> adenosine), or implanting an ICD in benign idiopathic VT.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0318',
    batchId: 'phase-7a-batch-07',
    title: 'Pacemaker syndrome pathophysiology and definitive upgrade from VVI to DDD pacing',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Pacemaker complications — AV dyssynchrony and pacemaker syndrome',
    learningObjective: 'Diagnose pacemaker syndrome in a patient with single-chamber VVI pacing and intact retrograde ventriculoatrial conduction (fatigue, presyncope, neck pulsations/cannon A waves) and definitively cure it by upgrading to an AV-synchronous dual-chamber DDD system.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old woman who received a single-chamber VVI pacemaker 4 months ago for symptomatic sick sinus syndrome, now presenting with progressive fatigue, orthostatic dizziness, and uncomfortable throbbing neck pulsations.',
    medicalHistory: 'Sinus node dysfunction (no permanent atrial fibrillation), normal LVEF 60%, normal coronary arteries; pacemaker interrogated with normal thresholds and 92% ventricular pacing at 70 bpm.',
    clinicalExamination: 'BP 104/66 mmHg (drops to 82/52 mmHg during VVI pacing), HR 70 bpm paced, prominent rhythmic cannon A waves visible in the internal jugular veins with every paced beat.',
    clinicalVignette:
      'Four months after receiving a single-chamber VVI pacemaker for sinus node dysfunction, a 74-year-old woman (LVEF 60%, no AF) develops marked fatigue, presyncope, dyspnoea, and throbbing neck pulsations. Device interrogation confirms normal sensing and capture thresholds with 92% VVI pacing at 70 bpm. Her 12-lead ECG reveals ventricular-paced beats at 70 bpm followed consistently 160 ms later by an inverted retrograde P wave buried in the ST segment (1:1 retrograde ventriculoatrial conduction), accompanied by visible jugular cannon A waves and a 22 mmHg drop in systolic blood pressure during VVI pacing. What is the diagnosis and definitive treatment?',
    investigations: [
      { label: '12-lead ECG & Interrogation', value: 'VVI pacing at 70 bpm (92% paced) with consistent inverted retrograde P wave in every ST segment (1:1 VA conduction)', abnormal: true },
      { label: 'Haemodynamics', value: '22 mmHg systolic BP drop during VVI pacing + prominent rhythmic jugular cannon A waves', abnormal: true },
    ],
    options: [
      'Pacemaker-mediated endless-loop tachycardia; apply a magnet and prolong PVARP',
      'Right ventricular pacing-induced cardiomyopathy; start oral furosemide only',
      'Pacemaker syndrome (loss of AV synchrony + 1:1 retrograde VA conduction causing atrial contraction against closed mitral and tricuspid valves, losing atrial kick, triggering cannon A waves and atrial stretch-mediated reflex vasodilation/hypotension); definitively treat by upgrading to a dual-chamber AV-synchronous pacing system (DDD with atrial-based pacing / minimal ventricular pacing algorithms — Class I, Level B)',
      'Ventricular lead perforation with cardiac tamponade; perform emergency pericardiocentesis',
      'Lead fracture with failure to capture; increase ventricular pacing output to 7.5 V',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Pacemaker syndrome occurs in up to 15–20% of patients in sinus rhythm who are inappropriately paced in single-chamber VVI mode (or lose atrial capture in DDD mode), especially when intact 1:1 RETROGRADE VENTRICULOATRIAL (VA) CONDUCTION is present! Each ventricular-paced beat conducts backwards up the AV node to depolarise the atria DURING VENTRICULAR SYSTOLE — forcing both atria to contract violently against CLOSED mitral and tricuspid valves! This produces: (1) Loss of the ~20–25% late-diastolic atrial kick (dropping cardiac output); (2) Towering jugular CANNON A WAVES (uncomfortable neck/head pulsations); and (3) Intense atrial stretch triggering atrial natriuretic peptide (ANP) release and paradoxical reflex peripheral VASODILATION/HYPOTENSION (fatigue, presyncope, dyspnoea)! Under the 2021 ESC Pacing Guidelines, upgrading from VVI to an AV-synchronous dual-chamber (DDD) pacing system (with algorithms to minimise unnecessary RV pacing in sinus node dysfunction!) is a CLASS I (Level B) definitive cure (preventing pacemaker syndrome in the first place is why DDD — NOT VVI — is Class I for sick sinus syndrome in patients without permanent AF!).',
    incorrectOptionExplanations: {
      '0': 'Pacemaker-mediated tachycardia occurs ONLY in dual-chamber atrial-tracking modes (DDD) at the upper tracking rate (~130 bpm), NOT in single-chamber VVI pacing at 70 bpm.',
      '1': 'Her LVEF is completely preserved at 60% — symptoms stem from acute AV dyssynchrony and retrograde VA contraction against closed AV valves, not HFrEF.',
      '3': 'Normal lead impedances/thresholds and rhythmic cannon A waves with retrograde P waves point squarely to pacemaker syndrome, not tamponade.',
      '4': 'Interrogation confirms normal pacing capture and sensing thresholds.',
    },
    pathophysiology:
      'Retrograde 1:1 VA conduction during VVI pacing causes systolic atrial contraction against closed AV valves, elevating atrial pressure, abolishing diastolic atrial filling contribution, and triggering vagal/ANP-mediated reflex vasodilation.',
    clinicalReasoning:
      'Distinguish the two classic retrograde VA conduction pacemaker complications: (1) Single-chamber VVI at 60–70 bpm + fatigue + cannon A waves + BP drop = Pacemaker Syndrome -> Upgrade to DDD (Class I); (2) Dual-chamber DDD locked at upper tracking rate (130 bpm) = Pacemaker-Mediated Tachycardia (PMT) -> Magnet + prolong PVARP!',
    clinicalManagementImplications:
      'Upgrade the single-chamber VVI device to a dual-chamber DDD pacemaker (programming AV hysteresis / AAI-DDD mode switching to prioritise native atrial pacing and intrinsic AV conduction in sinus node dysfunction).',
    examinationPearl:
      'Single-chamber VVI pacing in sinus rhythm + retrograde P waves in ST segment + cannon A waves + hypotension/fatigue = Pacemaker Syndrome -> Class I definitive cure is upgrading to dual-chamber DDD pacing!',
    commonExaminationTrap:
      'Confusing pacemaker syndrome (slow VVI pacing at 70 bpm with AV dyssynchrony) with pacemaker-mediated tachycardia (fast DDD tracking at 130 bpm).',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-hrs-2018-bradycardia', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0319',
    batchId: 'phase-7a-batch-07',
    title: 'Pacemaker oversensing of pectoral myopotentials causing inappropriate pacing inhibition',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Pacemaker ECG troubleshooting — oversensing versus undersensing',
    learningObjective: 'Diagnose unipolar pacemaker myopotential oversensing (complete absence of pacing spikes during isometric pectoral arm exertion causing syncope) and correct it by reprogramming to bipolar sensing or reducing sensitivity (increasing millivolt sensing threshold).',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '76-year-old pacemaker-dependent man with an older unipolar VVI pacemaker presenting with recurrent light-headedness specifically whenever he lifts heavy grocery bags or pushes open heavy doors.',
    medicalHistory: 'Complete heart block with an older unipolar single-chamber pacemaker programmed to VVI 60 bpm.',
    clinicalExamination: 'BP 132/76 mmHg, HR 60 bpm paced at rest; isometric pressing of both palms together in front of his chest reproduces dizziness immediately.',
    clinicalVignette:
      'A 76-year-old pacemaker-dependent man with an older unipolar VVI pacemaker (programmed lower rate 60 bpm) develops recurrent presyncope whenever he lifts heavy shopping bags or pushes open heavy doors. During continuous ECG monitoring in clinic, asking him to press his palms forcefully together in front of his chest (isometric pectoral contraction) causes a 4.2-second VENTRICULAR ASYSTOLIC PAUSE with ZERO pacing spikes visible on the ECG, accompanied by high-frequency baseline muscle noise; pacing resumes immediately at 60 bpm the instant he relaxes his arms. What pacemaker malfunction is occurring and how is it definitively corrected?',
    investigations: [
      { label: 'Provocative telemetry', value: '4.2-second asystolic pause with NO pacing spikes during isometric pectoral contraction; instant return of normal capture upon arm relaxation', abnormal: true },
    ],
    options: [
      'Ventricular undersensing; increase sensitivity (lower mV threshold) so the pacemaker detects smaller signals',
      'Failure to capture (exit block); double the ventricular pacing voltage output immediately',
      'Battery end-of-life runaway pacemaker; administer intravenous atropine',
      'Myopotential OVERSENSING (the unipolar lead mistakes pectoral skeletal muscle electrical activity for intrinsic R waves and inappropriately INHIBITS pacing output -> causing asystole!); acutely restore pacing with a magnet (asynchronous VOO) if needed, and definitively correct by reprogramming sensing from UNIPOLAR to BIPOLAR configuration (or reducing sensitivity — i.e., INCREASING the mV sensing threshold — / replacing a unipolar lead if bipolar is unavailable)',
      'Normal hysteresis programming; reassure the patient that 4.2-second pauses during lifting are expected',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Pacemaker ECG troubleshooting hinges on distinguishing THREE classic malfunctions cleanly: (1) OVERSENSING = TOO FEW PACING SPIKES (pauses without spikes!) because the pacemaker falsely mistakes non-QRS electrical noise (pectoral myopotentials on a wide-antenna unipolar circuit, T waves, lead fracture noise, or surgical electrocautery EMI) for intrinsic heartbeats and INHIBITS pacing! Fix: switch sensing to BIPOLAR (tiny tip-to-ring antenna rejects far-field pectoral muscle noise!) and/or DECREASE sensitivity (= RAISE the mV number, e.g., from 1.0 mV to 2.5 mV, making the pacemaker "less sensitive" to tiny noise!); (2) UNDERSENSING = TOO MANY PACING SPIKES (inappropriate pacing spikes marching blindly onto native QRS/T waves — risking R-on-T VF!) -> Fix: INCREASE sensitivity (= LOWER the mV number!); (3) FAILURE TO CAPTURE = Pacing spikes ARE visible on time, WITHOUT a following QRS complex -> Fix: increase pacing output voltage/pulse width or revise dislodged/elevated-threshold lead!',
    incorrectOptionExplanations: {
      '0': 'Undersensing produces TOO MANY inappropriate pacing spikes (not absent spikes!), and lowering the mV number makes oversensing MUCH WORSE!',
      '1': 'Failure to capture shows visible pacing spikes that fail to depolarise the myocardium; here ZERO pacing spikes appear during the 4.2-second pause.',
      '2': 'Complete absence of spikes specifically triggered by isometric pectoral contraction is classic unipolar myopotential oversensing, not runaway pacemaker.',
      '4': 'A 4.2-second symptomatic asystolic pause is dangerous oversensing, never normal hysteresis.',
    },
    pathophysiology:
      'A unipolar pacing circuit senses across the wide physical vector between the RV lead tip and the pectoral generator can, picking up large skeletal pectoral myopotentials during arm exertion and misinterpreting them as native ventricular depolarisation.',
    clinicalReasoning:
      'Master the 3-line Pacemaker Malfunction Matrix: (1) NO spikes / pauses = OVERSENSING -> Switch to BIPOLAR or DECREASE sensitivity (HIGHER mV number); (2) EXTRA spikes on native beats = UNDERSENSING -> INCREASE sensitivity (LOWER mV number); (3) Spikes on time with NO QRS = FAILURE TO CAPTURE -> Increase output / check lead dislodgement or hyperkalaemia!',
    clinicalManagementImplications:
      'Interrogate the device to exclude lead fracture/insulation breach (check lead impedance!), reprogram sensing to bipolar (or higher mV threshold if strictly unipolar, considering generator/bipolar lead revision), and repeat isometric provocation to verify zero inhibition.',
    examinationPearl:
      'Pauses with NO pacing spikes during pectoral arm exertion = Myopotential OVERSENSING (classic in unipolar leads) -> Switch to BIPOLAR sensing or DECREASE sensitivity (HIGHER mV number)! (Remember: Lower mV = MORE sensitive; Higher mV = LESS sensitive!).',
    commonExaminationTrap:
      'Confusing sensitivity direction (lowering mV makes the pacemaker MORE sensitive and WORSENS oversensing!) or mistaking oversensing for failure to capture.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-hrs-2018-bradycardia', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0320',
    batchId: 'phase-7a-batch-07',
    title: 'Wearable cardioverter-defibrillator evidence after acute MI (VEST trial) and CIED infection bridge',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Temporary sudden death protection — wearable cardioverter-defibrillator (WCD)',
    learningObjective: 'Interpret the VEST randomised trial (no significant reduction in primary arrhythmic death with routine post-MI WCD due to wear-time non-adherence) and apply 2022 ESC Class IIa/IIb WCD recommendations accurately.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '62-year-old man who underwent complete transvenous ICD extraction 3 days ago for Staphylococcus aureus endocarditis and pocket infection, originally implanted for secondary prevention after sustained VF arrest.',
    medicalHistory: 'Prior aborted VF cardiac arrest 2 years ago (secondary prevention ICD), now completely extracted for MSSA bacteraemia; requires 4 weeks of intravenous flucloxacillin before safe contralateral ICD re-implantation.',
    clinicalExamination: 'Afebrile on day 3 of IV antibiotics, haemodynamically stable, planned for outpatient parenteral antibiotic therapy (OPAT) discharge once blood cultures clear.',
    clinicalVignette:
      'Compare two patients being evaluated for a wearable cardioverter-defibrillator (WCD / LifeVest) under the 2022 ESC Ventricular Arrhythmias/SCD Guidelines: Patient A is a 62-year-old man who just had his SECONDARY-PREVENTION ICD extracted for Staph. aureus endocarditis and needs 4 weeks of IV antibiotics before safe re-implantation; Patient B is an asymptomatic 64-year-old man discharged 4 days after uncomplicated primary PCI for anterior STEMI with LVEF 32% (within the 40-day post-MI waiting window, no sustained VT/VF >48 h). Which statement accurately reflects the VEST trial and 2022 ESC WCD recommendation classes?',
    investigations: [
      { label: 'Patient A', value: 'Secondary-prevention ICD extracted for infection; needs 4-week bridge before re-implantation', abnormal: true },
      { label: 'Patient B', value: 'Day 4 post-uncomplicated anterior STEMI, LVEF 32%, no late VT/VF (within 40-day window)', abnormal: true },
    ],
    options: [
      'A WCD is Class I mandatory for ALL post-MI patients with LVEF <=35% (Patient B) because the VEST trial reduced arrhythmic death by 50% on intention-to-treat analysis',
      'A WCD is Class III contraindicated in Patient A (extracted secondary-prevention ICD) because WCDs cannot defibrillate ventricular fibrillation',
      'Patient B should receive a permanent transvenous ICD immediately on day 4 post-STEMI instead of waiting 40 days',
      'Neither patient can ever receive a WCD because WCDs are only approved for congenital Long QT Syndrome',
      'In Patient A (temporary bridge after infected secondary-prevention ICD extraction), a WCD carries a stronger CLASS IIa recommendation (Level C) during antibiotic clearance prior to re-implantation; whereas in Patient B (routine early post-MI LVEF <=35%), the VEST trial did NOT meet its primary intention-to-treat arrhythmic death endpoint (largely due to ~14 h/day wear-time adherence), so routine post-MI WCD carries only a selective CLASS IIb recommendation (Level B) in 2022 ESC Guidelines',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Two pivotal evidence points govern wearable cardioverter-defibrillator (WCD) guidelines! First, permanent primary-prevention ICD implantation within 40 days of acute MI (DINAMIT, IRIS) is CLASS III (NO MORTALITY BENEFIT — early arrhythmic reductions are offset by non-arrhythmic death/reinfarction). Second, to bridge that 40-day post-MI gap, the VEST randomised trial (NEJM 2018, 2,302 post-MI patients with LVEF <=35%) tested routine WCD vs GDMT alone: on primary INTENTION-TO-TREAT analysis, WCD did NOT significantly reduce arrhythmic death (1.6% vs 2.4%, p=0.18 — although nominal all-cause mortality was lower 3.1% vs 4.9%, and per-protocol analysis suggested benefit when actually worn, median wear time fell to ~14 h/day!). Consequently, the 2022 ESC VA/SCD Guidelines draw a sharp class distinction: (1) CLASS IIa (Level C): WCD should be considered in adult patients with a SECONDARY-PREVENTION ICD indication who are temporarily NOT candidates for ICD implantation (classically Patient A: infected ICD extraction requiring 2–6 weeks of IV antibiotics before re-implantation!); (2) CLASS IIb (Level B): WCD may be considered selectively in the early phase (<40 days) after MI in high-risk patients (Patient B — NOT a routine Class I mandate!).',
    incorrectOptionExplanations: {
      '0': 'VEST did NOT meet its primary intention-to-treat arrhythmic death endpoint (p=0.18), so early post-MI WCD is only Class IIb (NOT Class I).',
      '1': 'Infected secondary-prevention ICD extraction awaiting antibiotic clearance is the SINGLE STRONGEST Class IIa WCD bridge indication!',
      '2': 'DINAMIT and IRIS proved permanent primary-prevention ICD within 40 days of acute MI provides ZERO survival benefit (Class III — wait >=40 days on GDMT!).',
      '3': 'WCDs are specifically designed as temporary bridges (infected ICD extraction, selected early post-MI, selected peripartum/acute myocarditis/bridge-to-transplant).',
    },
    pathophysiology:
      'External garment electrodes monitor continuous rhythm and deliver automated 150 J biphasic defibrillation shocks for sustained VT/VF during a temporary window when permanent transvenous hardware is contraindicated by active bacteraemia or myocardial recovery uncertainty.',
    clinicalReasoning:
      '2022 ESC WCD Hierarchy: Class IIa = Temporary bridge for SECONDARY-PREVENTION ICD patients (e.g., extracted infected ICD awaiting IV antibiotics); Class IIb = Selected early post-MI (<40 days, LVEF <=35% — VEST neutral ITT primary endpoint!). Permanent primary-prevention ICD <40 days post-MI = Class III (DINAMIT/IRIS)!',
    clinicalManagementImplications:
      'Fit Patient A with a WCD (Class IIa) upon discharge for OPAT antibiotics until contralateral ICD re-implantation; optimise quadruple GDMT for Patient B, reassess LVEF after >=40 days (and >=90 days post-revascularisation), and reserve WCD only selectively (Class IIb) if high-risk features persist.',
    examinationPearl:
      'VEST trial missed its primary ITT arrhythmic death endpoint (adherence limited) -> Early post-MI WCD is only Class IIb (ESC 2022), whereas WCD bridge after infected SECONDARY-PREVENTION ICD extraction is Class IIa! Never implant a permanent primary-prevention ICD <40 days post-MI (DINAMIT/IRIS).',
    commonExaminationTrap:
      'Claiming VEST made post-MI WCD a Class I mandate, or implanting a permanent ICD on day 4 post-STEMI.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0321',
    batchId: 'phase-7a-batch-07',
    title: 'Dynamic bedside auscultation of mitral valve prolapse (standing/Valsalva vs squatting)',
    category: 'Valvular heart disease',
    subcategory: 'Mitral valve prolapse — dynamic physical examination physiology',
    learningObjective: 'Predict how preload and afterload manoeuvres shift the timing of the mid-systolic click and late-systolic murmur in mitral valve prolapse (earlier/longer with smaller LV volume on standing/Valsalva; later/shorter with larger LV volume on squatting).',
    difficulty: 'Foundation',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 75,
    patientDemographics: '32-year-old tall slender woman evaluated for an incidental apical systolic click and murmur noted during a routine physical examination.',
    medicalHistory: 'Healthy, occasional benign palpitations, no exertional limitation.',
    clinicalExamination: 'BP 114/70 mmHg, HR 72 bpm; at rest supine, a crisp non-ejection mid-systolic click followed by a soft late-systolic crescendo murmur is heard at the cardiac apex.',
    clinicalVignette:
      'A 32-year-old woman has a crisp apical mid-systolic non-ejection click followed by a late-systolic murmur while lying supine. When you ask her to STAND UP ABRUPTLY (or perform the strain phase of the Valsalva manoeuvre), how do the click and murmur change, and what occurs when she SQUATS DOWN?',
    investigations: [
      { label: 'Supine auscultation', value: 'Crisp apical mid-systolic click followed by late-systolic murmur', abnormal: true },
    ],
    options: [
      'Standing/Valsalva REDUCES LV preload and cavity volume, causing redundant mitral leaflets to prolapse EARLIER in systole (click moves closer to S1 and the murmur becomes LONGER); squatting INCREASES venous return/LV volume and afterload, delaying prolapse (click moves LATER toward S2 and the murmur becomes SHORTER)',
      'Standing/Valsalva INCREASES LV preload, pushing the click closer to S2 and shortening the murmur',
      'Squatting causes the click to move closer to S1 and makes the murmur holosystolic',
      'Both standing and squatting completely abolish all murmurs except tricuspid regurgitation',
      'Handgrip decreases LV afterload and eliminates the mid-systolic click immediately',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Mitral valve prolapse (MVP) — just like dynamic obstructive HCM — exhibits a PARADOXICAL response to LV volume! Think of the redundant, elongated mitral valve leaflets and chordae as a slack parachute: when the LV cavity is SMALLER (reduced venous return/preload during ABRUPT STANDING or VALSALVA STRAIN), the chordae become slack MUCH EARLIER during ventricular ejection, so the leaflets billow into the left atrium SOONER -> the mid-systolic click moves EARLIER (closer to S1) and the late-systolic murmur becomes LONGER! Conversely, when the LV cavity is LARGER (increased venous return/preload + increased afterload during SQUATTING, PASSIVE LEG RAISE, or HANDGRIP), the stretched LV holds the chordae taut longer into systole -> the click moves LATER (closer to S2) and the murmur becomes SHORTER (or disappears)!',
    incorrectOptionExplanations: {
      '1': 'Standing and Valsalva strain DECREASE venous return and shrink LV volume (moving the click EARLIER toward S1, not later).',
      '2': 'Squatting INCREASES venous return and LV volume, delaying prolapse (moving the click LATER toward S2 and shortening the murmur).',
      '3': 'Carvallo inspiratory augmentation (not standing/squatting abolition) characterises right-sided tricuspid murmurs.',
      '4': 'Isometric handgrip INCREASES systemic vascular resistance (afterload) and slightly enlarges LV volume (moving the click later, though intensifying the regurgitant jet velocity once open).',
    },
    pathophysiology:
      'Myxomatous leaflet redundancy creates valve-ventricle disproportion; prolapse occurs whenever LV cavity volume shrinks below a critical systolic threshold — reached earlier when initial end-diastolic volume is small (standing/Valsalva) and later when end-diastolic volume is large (squatting).',
    clinicalReasoning:
      'Dynamic auscultation golden pair (both worsen with SMALL LV volume = Standing / Valsalva strain): (1) HOCM murmur gets LOUDER; (2) MVP click moves EARLIER (closer to S1) and murmur gets LONGER! Every other standard murmur (AS, MR, AR, VSD) gets SOFTER on Valsalva/Standing and LOUDER on Squatting!',
    clinicalManagementImplications:
      'Confirm myxomatous mitral valve prolapse and quantify mitral regurgitation severity on transthoracic echocardiography; reassure if mild/no high-risk arrhythmic features.',
    examinationPearl:
      'MVP dynamic auscultation: SMALLER LV (Standing / Valsalva strain) = click moves EARLIER (closer to S1) & murmur LONGER; LARGER LV (Squatting / leg raise) = click moves LATER (closer to S2) & murmur SHORTER!',
    commonExaminationTrap:
      'Reversing the direction of click shift on standing versus squatting.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0322',
    batchId: 'phase-7a-batch-07',
    title: 'Arrhythmic mitral valve prolapse (AMVP), mitral annular disjunction, and CMR scar',
    category: 'Valvular heart disease',
    subcategory: 'Mitral valve prolapse — malignant arrhythmic MVP risk phenotype',
    learningObjective: 'Identify high-risk phenotypic markers of arrhythmic mitral valve prolapse (bileaflet Barlow prolapse, mitral annular disjunction, inferior T-wave inversions, polymorphic PVCs, Pickelhaube sign, and papillary muscle/inferobasal LGE on CMR).',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '34-year-old woman with bileaflet myxomatous mitral valve prolapse (only MILD mitral regurgitation!) presenting with unexplained exertional presyncope and frequent polymorphic PVCs.',
    medicalHistory: 'No coronary disease, no family history of Long QT or Brugada; normal LVEF 60%.',
    clinicalExamination: 'BP 114/70 mmHg, HR 74 bpm with frequent ectopy, mid-systolic click.',
    clinicalVignette:
      'A 34-year-old woman with bileaflet myxomatous mitral valve prolapse and ONLY MILD mitral regurgitation (LVEF 60%) presents with unexplained syncope. Her 12-lead ECG demonstrates biphasic/inverted T waves in the inferior leads (II, III, aVF). Echocardiography reveals 9 mm systolic separation between the posterior mitral leaflet hinge point and the inferolateral ventricular myocardium (mitral annular disjunction — MAD) plus a spiked lateral mitral annular systolic tissue Doppler velocity of 21 cm/s ("Pickelhaube sign"). A 7-day Holter monitor captures frequent polymorphic PVCs (RBBB morphology arising from the papillary muscles) and a 9-beat run of rapid polymorphic NSVT at 195 bpm. What is the essential next imaging test to complete arrhythmic sudden death risk stratification?',
    investigations: [
      { label: 'ECG & Echo', value: 'Inferior T-wave inversions (II/III/aVF); bileaflet MVP, mild MR, 9 mm mitral annular disjunction (MAD), Pickelhaube sign (S’ 21 cm/s)', abnormal: true },
      { label: '7-day Holter', value: 'Polymorphic papillary-muscle PVCs + rapid 9-beat NSVT (195 bpm) with unexplained syncope', abnormal: true },
    ],
    options: [
      'Reassure completely and discharge with zero follow-up because sudden cardiac death only occurs in severe mitral regurgitation',
      'Perform cardiac MRI with late gadolinium enhancement (LGE) to evaluate for focal replacement fibrosis of the papillary muscles and inferobasal LV wall (the hallmark arrhythmogenic substrate of Arrhythmic Mitral Valve Prolapse [AMVP] — guiding specialist EP evaluation, ILR/ICD decision-making in syncope + rapid NSVT, and antiarrhythmic/beta-blocker therapy)',
      'Perform immediate urgent surgical mitral valve replacement solely for mild regurgitation without EP or CMR assessment',
      'Prescribe daily flecainide monotherapy without further workup because MAD is always benign',
      'Order a coronary artery calcium score to diagnose premature atherosclerosis',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Arrhythmic mitral valve prolapse (AMVP — EHRA 2022 Consensus & 2023–2025 ESC updates) causes sudden arrhythmic death in young adults (predominantly women) EVEN WHEN MITRAL REGURGITATION IS ONLY MILD OR TRIVIAL! Recognise the classic HIGH-RISK AMVP PHENOTYPE: (1) BILEAFLET myxomatous (Barlow) prolapse; (2) MITRAL ANNULAR DISJUNCTION (MAD — systolic detachment of the posterior mitral annulus from the LV inferobasal crest, creating hypermobile curling motion); (3) Lateral mitral annular spiked tissue Doppler S’ >=16 cm/s ("PICKELHAUBE SIGN"); (4) INFERIOR/INFEROLATERAL T-WAVE INVERSIONS on resting ECG (II, III, aVF); (5) Complex polymorphic/RBBB-morphology ventricular ectopy or rapid NSVT (>=180 bpm) originating from the papillary muscles/fascicles; and (6) FOCAL LATE GADOLINIUM ENHANCEMENT (LGE) FIBROSIS in the posteromedial papillary muscle and inferobasal LV wall on CARDIAC MRI! CMR with LGE is mandatory in suspected AMVP with syncope, inferior TWI, or complex ventricular arrhythmias to quantify myocardial scar and guide multidisciplinary EP/ICD risk stratification (primary prevention ICD is considered when unexplained syncope + high-risk features such as rapid NSVT/LGE/MAD coexist!).',
    incorrectOptionExplanations: {
      '0': 'Malignant arrhythmic MVP causes sudden cardiac arrest independently of MR severity (often with only mild MR!).',
      '2': 'Surgical valve repair/replacement is NOT performed solely for mild MR without severe regurgitation, and surgery does not reliably abolish established papillary-muscle fibrosis arrhythmias.',
      '3': 'MAD with syncope, inferior TWI, and rapid 195 bpm NSVT is a high-risk malignant AMVP presentation, never benign.',
      '4': 'The presentation is classic non-ischaemic AMVP with MAD and Pickelhaube sign, not coronary atherosclerosis.',
    },
    pathophysiology:
      'Systolic curling of a disjointed hypermobile mitral annulus (MAD) exerts excessive mechanical traction on the posteromedial papillary muscle and inferobasal LV wall, inducing localised replacement fibrosis (CMR LGE) and stretch-activated Purkinje/papillary triggered VF.',
    clinicalReasoning:
      'AMVP Red-Flag Checklist (can occur with MILD MR!): (1) Bileaflet MVP + MAD + Pickelhaube sign (lateral S’ >=16 cm/s); (2) Inferior TWI (II/III/aVF); (3) Complex papillary-muscle PVCs / rapid NSVT / unexplained syncope -> MANDATORY Cardiac MRI with LGE + EP evaluation!',
    clinicalManagementImplications:
      'Order cardiac MRI with LGE immediately, initiate beta-blocker therapy, refer to electrophysiology for multidisciplinary primary-prevention ICD vs ILR/ablation decision (strong ICD consideration given unexplained syncope + rapid 195 bpm NSVT + high-risk AMVP markers), and restrict competitive sport until fully risk-stratified.',
    examinationPearl:
      'Arrhythmic MVP (even with MILD MR!): Bileaflet MVP + Mitral Annular Disjunction (MAD) + Pickelhaube sign (S’ >=16 cm/s) + Inferior TWI + Papillary-muscle PVCs/NSVT -> Order Cardiac MRI (LGE in papillary muscles/inferobasal wall) + EP evaluation!',
    commonExaminationTrap:
      'Reassuring a young woman with syncope, MAD, inferior TWI, and rapid NSVT simply because her mitral regurgitation is only mild.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'echo', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0323',
    batchId: 'phase-7a-batch-07',
    title: 'Indexed LVESD surgical threshold in asymptomatic severe chronic aortic regurgitation',
    category: 'Valvular heart disease',
    subcategory: 'Chronic aortic regurgitation — asymptomatic LV remodelling surgical triggers',
    learningObjective: 'Apply indexed left ventricular end-systolic diameter (LVESDi >25 mm/m2 Class I; >20 mm/m2 Class IIb/IIa in ESC 2025) to avoid delaying aortic valve surgery in small-statured asymptomatic patients with severe chronic AR.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '46-year-old petite woman (height 152 cm, weight 48 kg, BSA 1.42 m2) with completely asymptomatic severe chronic bicuspid aortic regurgitation.',
    medicalHistory: 'Congenital bicuspid aortic valve with severe AR (vena contracta 8 mm, holodiastolic descending aortic flow reversal); ascending aorta diameter 41 mm; completely asymptomatic on regular jogging.',
    clinicalExamination: 'BP 138/52 mmHg, HR 64 bpm, brisk collapsing pulse, long decrescendo early diastolic murmur.',
    clinicalVignette:
      'A 46-year-old small-statured woman (BSA 1.42 m2) with asymptomatic severe chronic bicuspid aortic regurgitation undergoes annual echocardiography. Her LVEF is 57% (preserved >55%), her absolute LV end-diastolic diameter (LVEDD) is 61 mm, and her absolute LV end-systolic diameter (LVESD) is 42 mm (below the unindexed 50 mm cut-off). However, when indexed to her body surface area of 1.42 m2, her LVESDi is 29.6 mm/m2! Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, what is the correct surgical decision?',
    investigations: [
      { label: 'Transthoracic echo', value: 'Severe AR (VC 8 mm, holodiastolic reversal), LVEF 57%, absolute LVESD 42 mm, BSA 1.42 m2 -> LVESDi = 29.6 mm/m2 (>25 mm/m2!)', abnormal: true },
      { label: 'Ascending aorta', value: '41 mm (normal/mildly dilated)', abnormal: false },
    ],
    options: [
      'Continue annual surveillance until absolute LVESD exceeds 50 mm because indexed dimensions are never used in aortic regurgitation',
      'Start high-dose beta-blockers to slow the heart rate and shrink the LVESD',
      'Refer for SURGICAL AORTIC VALVE INTERVENTION (Class I, Level B — because indexed LVESDi >25 mm/m2 is a Class I trigger in BOTH ESC/EACTS and ACC/AHA guidelines, preventing irreversible LV dysfunction in small-statured patients whose absolute LVESD remains <50 mm!)',
      'Perform transfemoral TAVI with a standard balloon-expandable valve as Class I first-line therapy in a 46-year-old with non-calcific bicuspid AR',
      'Wait until LVEF drops below 40% before considering cardiac surgery',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A classic fatal pitfall in asymptomatic severe chronic aortic regurgitation (especially in petite women with small BSA!) is waiting for the absolute unindexed LVESD to reach >50 mm — by the time a 1.42 m2 woman reaches LVESD 50 mm (LVESDi = 35.2 mm/m2!), she has already suffered irreversible eccentric LV fibrosis and severe postoperative mortality! Both the 2025 ESC/EACTS VHD Guidelines and 2020 ACC/AHA VHD Guidelines issue a CLASS I (Level B) recommendation for surgical aortic valve intervention in ASYMPTOMATIC severe chronic AR when EITHER: (1) LVEF <=50% (ESC Class I; ACC/AHA Class I <=55%!), OR (2) Absolute LVESD >50 mm, OR (3) INDEXED LVESDi >25 mm/m2 (with ESC also offering Class IIb/IIa consideration at LVESDi >20 mm/m2 or LVEF <=55% in low surgical risk!). At age 46 with non-calcific bicuspid AR and low surgical risk, SURGERY (AVR or expert valve-sparing repair if anatomically suitable) is mandatory — standard TAVI is unsuitable for non-calcific native AR due to lack of anchoring calcium and high embolisation/PVL risk!',
    incorrectOptionExplanations: {
      '0': 'Ignoring BSA indexing misses severe relative LV dilatation (LVESDi 29.6 mm/m2 >> 25 mm/m2) in petite patients and leads to irreversible systolic failure.',
      '1': 'Beta-blockers slow heart rate, lengthening diastole and INCREASING regurgitant volume per beat in severe AR (avoid unless Marfan/aortopathy or independent indication).',
      '3': 'Non-calcific native bicuspid AR in a 46-year-old requires surgical intervention, NOT off-label balloon-expandable TAVI.',
      '4': 'Waiting until LVEF <40% causes permanent postoperative LV dysfunction and markedly reduced long-term survival.',
    },
    pathophysiology:
      'Chronic severe AR imposes combined volume and systolic pressure overload; indexing LVESD to BSA normalises systolic wall stress and chamber enlargement across body sizes, identifying early contractile decompensation before LVEF falls.',
    clinicalReasoning:
      'Asymptomatic Severe Chronic AR Surgical Triggers (ESC 2025 / ACC-AHA 2020): Class I = LVEF <=50% (<=55% ACC/AHA) OR LVESD >50 mm OR INDEXED LVESDi >25 mm/m2! (Plus ESC Class IIb/IIa if LVESDi >20 mm/m2 or LVEF <=55% at low risk). ALWAYS divide LVESD by BSA in small patients!',
    clinicalManagementImplications:
      'Confirm LV dimensions by CMR/3D TTE if needed, discuss mechanical vs bioprosthetic AVR or Ross/valve repair options at an expert Heart Valve Centre, and proceed with timely elective surgery.',
    examinationPearl:
      'ALWAYS index LVESD to BSA in severe chronic AR! Even if absolute LVESD is 42 mm (<50 mm) and LVEF is 57%, an indexed LVESDi >25 mm/m2 (here 29.6 mm/m2) is a CLASS I indication for aortic valve surgery!',
    commonExaminationTrap:
      'Deferring surgery in a petite woman because absolute LVESD is 42 mm (<50 mm), forgetting to divide by BSA (42 / 1.42 = 29.6 mm/m2 > 25 mm/m2!).',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['echo', 'calculators', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0324',
    batchId: 'phase-7a-batch-07',
    title: 'Prosthetic paravalvular leak haemolytic anaemia workup and transcatheter closure',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic valve complications — paravalvular leak and mechanical haemolysis',
    learningObjective: 'Diagnose clinically significant prosthetic paravalvular leak presenting with transfusion-dependent mechanical haemolytic anaemia (high LDH, undetectable haptoglobin, schistocytes), confirm with TOE (ruling out endocarditis), and select surgical vs transcatheter PVL closure.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '71-year-old man who underwent mechanical mitral valve replacement 2 years ago presenting with worsening fatigue, dark urine, anaemia requiring repeated blood transfusions, and mild dyspnoea.',
    medicalHistory: 'Mechanical MVR 2 years ago (on warfarin, INR 2.8), afebrile, high surgical redo risk (prior 2 sternotomies, STS 9.5%), negative serial blood cultures and normal CRP.',
    clinicalExamination: 'Pale, mild scleral icterus, BP 118/72 mmHg, HR 86 bpm, crisp mechanical click with a high-pitched apical holosystolic murmur.',
    clinicalVignette:
      'Two years after mechanical mitral valve replacement (second prior sternotomy, redo STS risk 9.5%), a 71-year-old afebrile man presents with recurrent transfusion-dependent anaemia (Hb 7.9 g/dL) and dark urine. Laboratory tests show markedly elevated serum LDH (1,480 U/L), undetectable haptoglobin (<0.05 g/L), elevated indirect bilirubin, reticulocytosis (9.5%), negative direct Coombs test, and numerous fragmented red blood cells (schistocytes) on peripheral smear. Blood cultures (3 sets) and CRP are negative. Transthoracic echocardiography is limited by prosthetic acoustic shadowing. What is the mandatory next diagnostic test and preferred intervention if confirmed?',
    investigations: [
      { label: 'Haemolysis panel', value: 'Hb 7.9 g/dL, LDH 1,480 U/L, undetectable haptoglobin, reticulocytes 9.5%, Coombs negative, schistocytes ++', abnormal: true },
      { label: 'Infection screen', value: 'Afebrile, normal CRP, 3x negative blood cultures', abnormal: false },
    ],
    options: [
      'Perform bone marrow biopsy for suspected myelodysplastic syndrome and stop warfarin',
      'Treat empirically for autoimmune haemolytic anaemia with high-dose intravenous methylprednisolone',
      'Start lifelong intravenous antibiotics for culture-negative endocarditis without performing TOE',
      'Perform 3D TRANSOESOPHAGEAL ECHOCARDIOGRAPHY (TOE) to exclude active endocarditis/valve dehiscence and precisely localise/size a prosthetic PARAVALVULAR LEAK (PVL); because he has intractable transfusion-dependent haemolysis AND high surgical redo risk (STS 9.5%) with negative infection workup, refer to the Heart Team for PERCUTANEOUS TRANSCATHETER PVL OCCLUDER CLOSURE (Class IIa) or redo surgery if anatomy is unsuitable/rocking',
      'Reassure that mild haemolysis is expected with all mechanical mitral valves and give iron supplements alone forever',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'High-velocity turbulent regurgitant jets squeezing through a small crescentic PARAVALVULAR LEAK (PVL) beside a surgical prosthetic sewing ring generate extreme hydrodynamic shear stress that mechanically shears red blood cells — causing classic intravascular non-immune (Coombs-negative) HAEMOLYTIC ANAEMIA (soaring LDH, undetectable haptoglobin, high reticulocytes, schistocytes, dark haemosiderinuria)! Because TTE suffers severe metallic acoustic shadowing behind a mechanical mitral valve, 3D TRANSOESOPHAGEAL ECHOCARDIOGRAPHY (TOE) is MANDATORY (Class I) to: (1) Exclude active infective endocarditis or extensive rocking valve dehiscence (>25–30% circumference -> requires surgery!); and (2) Map the exact clock-face location and dimensions of the PVL tract! Under both the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, clinically significant PVL causing intractable transfusion-dependent haemolysis or NYHA III–IV heart failure is a CLASS I indication for intervention: redo surgery is standard in low-risk/endocarditis/rocking valves, while PERCUTANEOUS TRANSCATHETER PVL CLOSURE (Class IIa) is recommended at experienced Heart Valve Centres in patients at HIGH OR PROHIBITIVE SURGICAL RISK (like this redo-sternotomy patient with STS 9.5%) with suitable non-rocking anatomy!',
    incorrectOptionExplanations: {
      '0': 'Schistocytes, undetectable haptoglobin, and LDH 1,480 U/L prove mechanical intravascular haemolysis (NOT marrow failure), and stopping warfarin on a mechanical mitral valve causes fatal valve thrombosis!',
      '1': 'Direct Coombs test is negative, excluding autoimmune haemolytic anaemia.',
      '2': '3D TOE is essential both to rule out endocarditis and to anatomically characterise the paravalvular leak.',
      '4': 'While mild subclinical haemolysis (mild LDH rise, normal Hb) can occur with mechanical valves, transfusion-dependent anaemia (Hb 7.9, LDH 1,480) ALWAYS signals a pathological paravalvular leak or prosthesis dysfunction requiring intervention!',
    },
    pathophysiology:
      'Even a small-orifice paravalvular tract accelerates regurgitant blood under full LV-to-LA systolic pressure (~110 mmHg), generating extreme turbulent shear forces (>3,000 dynes/cm2) that fragment erythrocytes mechanically.',
    clinicalReasoning:
      'Mechanical valve + transfusion-dependent Coombs-negative haemolysis (↑↑LDH, ↓haptoglobin, schistocytes) = PARAVALVULAR LEAK until proven otherwise! Always do 3D TOE (and rule out IE!) -> Low surgical risk or rocking valve/IE = Redo Surgery (Class I); High surgical risk + suitable anatomy + no IE = Percutaneous Transcatheter PVL Closure (Class IIa)!',
    clinicalManagementImplications:
      'Perform 3D TOE urgently, exclude infective endocarditis completely, provide iron/folate/erythropoietin/transfusion support acutely, and proceed with Heart Team transcatheter mitral PVL plug closure if anatomy is non-rocking and suitable.',
    examinationPearl:
      'Mechanical prosthesis + transfusion-dependent Coombs-negative haemolysis (↑↑LDH, zero haptoglobin, schistocytes) -> 3D TOE for Paravalvular Leak (PVL) & rule out IE! High surgical risk + non-rocking PVL -> Percutaneous transcatheter PVL closure (Class IIa)!',
    commonExaminationTrap:
      'Dismissing transfusion-dependent haemolysis as "normal mechanical valve wear" or relying on TTE alone despite mitral prosthetic acoustic shadowing.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['echo', 'angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0325',
    batchId: 'phase-7a-batch-07',
    title: 'Mixed moderate aortic stenosis and moderate aortic regurgitation intervention threshold',
    category: 'Valvular heart disease',
    subcategory: 'Mixed valvular heart disease — combined moderate AS and moderate AR',
    learningObjective: 'Recognise that combined moderate AS plus moderate AR imposes a synergistic pressure-and-volume LV overload whose prognosis mirrors isolated severe AS, warranting aortic valve intervention when peak aortic velocity reaches >=4.0 m/s with symptoms or LV dysfunction.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '62-year-old man with a calcified bicuspid aortic valve causing BOTH moderate aortic stenosis AND moderate aortic regurgitation, now presenting with limiting NYHA class III exertional dyspnoea.',
    medicalHistory: 'Congenital bicuspid aortic valve, no coronary artery disease on angiography, normal pulmonary function, low surgical risk (STS 1.3%).',
    clinicalExamination: 'BP 142/64 mmHg, HR 72 bpm, harsh systolic ejection murmur PLUS decrescendo early diastolic murmur, bibasal crackles.',
    clinicalVignette:
      'A 62-year-old man with a calcified bicuspid aortic valve presents with limiting NYHA class III exertional dyspnoea (normal coronary arteries, normal lungs). Transthoracic echocardiography reveals MIXED AORTIC VALVE DISEASE: calculated aortic valve area is 1.25 cm2 (moderate AS), AR vena contracta is 5.0 mm with EROA 0.22 cm2 (moderate AR), LVEF is 54%, AND because increased regurgitant stroke volume flows across the narrowed orifice, his peak aortic jet velocity (Vmax) is 4.3 m/s with a mean transvalvular gradient of 44 mmHg! Neither individual lesion strictly meets isolated severe criteria (AVA >1.0 cm2; AR EROA <0.30 cm2). Under the 2025 ESC/EACTS VHD Guidelines, what is the correct management?',
    investigations: [
      { label: 'Transthoracic echo', value: 'Mixed moderate AS (AVA 1.25 cm2) + moderate AR (EROA 0.22 cm2), YET Vmax = 4.3 m/s and mean gradient = 44 mmHg; LVEF 54%', abnormal: true },
      { label: 'Clinical status', value: 'Limiting NYHA class III exertional dyspnoea; normal coronary arteries', abnormal: true },
    ],
    options: [
      'Defer intervention permanently because neither AVA (1.25 cm2) nor AR EROA (0.22 cm2) individually reaches the cut-off for isolated severe valve disease',
      'Perform isolated balloon aortic valvuloplasty to enlarge AVA from 1.25 to 1.6 cm2',
      'Treat with oral diuretics alone until AVA shrinks below 0.8 cm2',
      'Prescribe high-dose beta-blockers to reduce peak aortic velocity below 3.5 m/s',
      'Refer for SURGICAL AORTIC VALVE REPLACEMENT (Class I/IIa in ESC/EACTS VHD Guidelines for mixed moderate AS + moderate AR) — because combined pressure and volume overload produces a severe total haemodynamic load (reflected by Vmax >=4.0 m/s / mean gradient >=40 mmHg!) with natural history and adverse event rates equivalent to isolated severe AS',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Mixed moderate aortic stenosis + moderate aortic regurgitation (MAVD) is a classic postgraduate clinical trap! Because AR adds a large regurgitant volume on top of forward stroke volume, total transvalvular systolic flow across a moderately stenotic orifice (AVA 1.1–1.5 cm2) surges — generating severe LV pressure-and-volume overload (concentric hypertrophy + impaired diastolic compliance + elevated wall stress) that drives symptoms, heart failure, and death at rates IDENTICAL to isolated severe aortic stenosis! Crucially, peak aortic velocity (Vmax) and mean gradient capture the INTEGRATED TOTAL HAEMODYNAMIC LOAD of BOTH lesions simultaneously! Therefore, the ESC/EACTS VHD Guidelines explicitly recommend aortic valve intervention (SAVR preferred at age 62 with bicuspid valve and low surgical risk) in symptomatic patients with mixed moderate AS + moderate AR whenever peak jet velocity Vmax >=4.0 m/s or mean gradient >=40 mmHg (or in asymptomatic patients if LVEF <50%!), WITHOUT waiting for AVA to drop below 1.0 cm2!',
    incorrectOptionExplanations: {
      '0': 'Evaluating each lesion in isolation ignores the synergistic pressure-volume overload; Vmax 4.3 m/s and mean gradient 44 mmHg with NYHA III dyspnoea mandate valve replacement!',
      '1': 'Balloon aortic valvuloplasty in mixed AS + moderate AR risks ripping the calcified cusps and precipitating fatal acute torrential AR!',
      '2': 'Waiting for AVA <0.8 cm2 in symptomatic MAVD with mean gradient 44 mmHg causes preventable heart failure and sudden death.',
      '3': 'Beta-blockers lengthen diastole and WORSEN aortic regurgitation volume overload in mixed aortic valve disease.',
    },
    pathophysiology:
      'Aortic regurgitation elevates diastolic LV preload and total systolic stroke volume passing through a narrowed stenotic aortic orifice, multiplying systolic wall stress (ΔP ∝ Flow^2 / AVA^2) while eccentric volume load prevents adequate compensatory hypertrophy.',
    clinicalReasoning:
      'Mixed Moderate AS + Moderate AR rule: Do NOT wait for isolated AVA <=1.0 cm2 or AR EROA >=0.30 cm2! Look at integrated Vmax (>=4.0 m/s) and mean gradient (>=40 mmHg) -> Symptomatic (or LVEF <50%) = Aortic Valve Replacement (SAVR in young/bicuspid low-risk)!',
    clinicalManagementImplications:
      'Present to the Heart Team for elective surgical aortic valve replacement (SAVR preferred at age 62 with bicuspid anatomy), assessing concomitant ascending aortic diameter on preoperative CT aortogram.',
    examinationPearl:
      'Mixed moderate AS (AVA >1.0) + moderate AR -> Peak velocity Vmax >=4.0 m/s or mean gradient >=40 mmHg reflects severe total haemodynamic load equivalent to severe AS -> Refer for AVR when symptomatic or LVEF <50%!',
    commonExaminationTrap:
      'Withholding surgery in a symptomatic patient with Vmax 4.3 m/s and mean gradient 44 mmHg because AVA is 1.25 cm2 and AR is "only moderate."',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),
];
