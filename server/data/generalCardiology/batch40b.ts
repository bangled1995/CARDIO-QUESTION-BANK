import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_40B_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1964',
    batchId: 'phase-7a-batch-40',
    title: 'Stroke prevention and curative ablation in typical cavotricuspid isthmus-dependent atrial flutter',
    category: 'Arrhythmias',
    subcategory: 'Atrial flutter',
    learningObjective: 'Recognise typical counterclockwise atrial flutter (2:1 conduction at 150 bpm, inferior sawtooth F waves), apply identical AF anticoagulation rules, and recommend first-line CTI catheter ablation.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '66-year-old man',
    medicalHistory: 'Hypertension and type 2 diabetes mellitus (CHA2DS2-VA score 3). Three hospital presentations in 4 months with rapid palpitations and dyspnoea.',
    clinicalExamination: 'BP 126/78 mmHg, pulse 150 bpm regular, clear lungs.',
    clinicalVignette: 'A 66-year-old man with hypertension and diabetes presents for the third time in 4 months with rapid regular palpitations at 150 bpm. His 12-lead ECG reveals a regular narrow-complex tachycardia at 150 bpm with negative sawtooth flutter waves at 300/min in leads II, III, and aVF and positive deflections in lead V1 (typical counterclockwise cavotricuspid isthmus-dependent atrial flutter with 2:1 AV conduction). Echocardiography shows normal LVEF 60%. What is the optimal long-term rhythm and stroke-prevention strategy?',
    investigations: [
      { label: '12-lead ECG', value: 'Regular narrow-complex tachycardia 150 bpm; negative sawtooth flutter waves (300/min) in II, III, aVF; positive in V1', abnormal: true },
      { label: 'Stroke risk score', value: 'CHA2DS2-VA score 3 (age >=65, hypertension, diabetes)', abnormal: true }
    ],
    options: [
      'No oral anticoagulation is needed because atrial flutter carries negligible stroke risk compared with atrial fibrillation',
      'Prescribe flecainide monotherapy without an AV nodal blocker because flecainide cannot accelerate flutter conduction',
      'Lifelong rate control with oral digoxin monotherapy alone without ablation',
      'Initiate lifelong oral anticoagulation according to identical AF stroke-risk criteria (CHA2DS2-VA) AND offer curative cavotricuspid isthmus (CTI) radiofrequency catheter ablation (Class I, >95% procedural success)',
      'Implant a permanent pacemaker followed by AV node ablation as first-line therapy'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Typical atrial flutter is a macro-re-entrant right atrial circuit revolving counterclockwise around the tricuspid annulus through a narrow anatomical bottleneck — the cavotricuspid isthmus (CTI, between the tricuspid valve and IVC) — producing classic negative inferior sawtooth waves at ~300 bpm (typically 2:1 conduction -> regular ventricular rate 150 bpm!). First, atrial flutter carries substantial cardioembolic stroke risk AND frequently coexists with atrial fibrillation; therefore, oral anticoagulation follows the EXACT SAME CHA2DS2-VA / CHA2DS2-VASc rules as AF (Class I), and must continue even after successful flutter ablation due to high future incident AF (~30-50%). Second, because flutter is notoriously difficult to rate-control pharmacologically and CTI radiofrequency catheter ablation achieves >95% cure with <1% risk, ESC 2019 SVT and ACC/AHA/HRS guidelines grant CTI catheter ablation a Class I Level A/B recommendation for recurrent symptomatic typical atrial flutter.',
    incorrectOptionExplanations: {
      '0': 'Atrial flutter carries significant thromboembolic risk and high coexistence with silent AF; anticoagulation guidelines are identical to AF.',
      '1': 'NEVER give Class IC agents (flecainide/propafenone) alone in atrial flutter without an AV nodal blocker — they slow the atrial flutter cycle (e.g. from 300 to 210 bpm), permitting dangerous 1:1 AV nodal conduction at 210 bpm with wide aberrant QRS ("flecainide flutter")!',
      '2': 'Digoxin poorly controls exertional ventricular rates in atrial flutter and leaves recurrent symptoms untreated.',
      '4': 'Pace-and-ablate (AV node ablation) makes the patient permanently pacemaker-dependent and is completely unnecessary when CTI ablation cures typical flutter directly.'
    },
    pathophysiology: 'Counterclockwise macro-re-entry around the tricuspid valve annulus traverses the slow-conducting cavotricuspid isthmus; creating a linear bidirectional conduction block across the CTI permanently interrupts the circuit.',
    clinicalReasoning: 'Regular narrow tachycardia at 150 bpm -> ALWAYS look for hidden 2:1 atrial flutter waves (300/min sawtooth negative in II/III/aVF, positive V1) -> anticoagulate identically to AF (continue OAC long-term!) + Class I curative CTI ablation (NEVER give lone Class IC flecainide!).',
    clinicalManagementImplications: 'Ensure >=3 weeks therapeutic anticoagulation (or TOE exclusion of LAA thrombus) before cardioversion/CTI ablation, and counsel the patient that ongoing OAC remains indicated post-ablation because of elevated risk of subsequent atrial fibrillation.',
    examinationPearl: 'Regular narrow tachycardia at 150 bpm = think 2:1 Atrial Flutter! Anticoagulate using IDENTICAL AF criteria (and continue OAC post-ablation). First-line cure = CTI ablation (Class I, >95% success). NEVER give Class IC (flecainide) without an AV nodal blocker -> 1:1 conduction at 210 bpm!',
    commonExaminationTrap: 'Stopping oral anticoagulation after successful CTI flutter ablation in a patient with CHA2DS2-VA >=2, or giving lone flecainide in atrial flutter.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'esc-2024-af', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1965',
    batchId: 'phase-7a-batch-40',
    title: 'Immediate emergency therapy for drug-induced pause-dependent torsades de pointes',
    category: 'Arrhythmias',
    subcategory: 'Acquired long QT and torsades de pointes',
    learningObjective: 'Administer immediate intravenous magnesium sulfate regardless of serum magnesium, correct hypokalaemia aggressively, and accelerate heart rate (isoprenaline/overdrive pacing) for recurrent pause-dependent torsades de pointes.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '71-year-old woman',
    medicalHistory: 'Hypertension treated with indapamide, paroxysmal AF on sotalol 160 mg twice daily, recently started on intravenous erythromycin for pneumonia.',
    clinicalExamination: 'Recurrent brief episodes of syncope/presyncope on the ward, pulse 48 bpm between runs, BP 114/68 mmHg.',
    clinicalVignette: 'A 71-year-old woman taking sotalol and indapamide who was started on IV erythromycin 48 hours ago has recurrent self-terminating runs of polymorphic ventricular tachycardia twisting around the isoelectric baseline (torsades de pointes), each triggered by a long-short R-R pause. Her baseline ECG between runs shows sinus bradycardia at 48 bpm with QTc 575 ms. Serum potassium is 2.9 mmol/L and serum magnesium is normal at 0.85 mmol/L. Which immediate therapeutic bundle is MOST appropriate?',
    investigations: [
      { label: 'Telemetry & 12-lead ECG', value: 'Sinus bradycardia 48 bpm, QTc 575 ms, recurrent long-short pause-dependent torsades de pointes', abnormal: true },
      { label: 'Serum electrolytes', value: 'Potassium 2.9 mmol/L (low), magnesium 0.85 mmol/L (normal)', abnormal: true }
    ],
    options: [
      'Administer intravenous amiodarone 300 mg bolus immediately because it is first-line for all ventricular tachycardias',
      'Withhold intravenous magnesium because her serum magnesium concentration is already normal at 0.85 mmol/L',
      'Administer intravenous procainamide 10 mg/kg to suppress ventricular ectopy',
      'Administer intravenous metoprolol 5 mg to slow the heart rate further',
      'Stop sotalol and erythromycin immediately, administer IV magnesium sulfate 2 g bolus IMMEDIATELY (even with normal serum Mg), aggressively replete serum potassium to 4.5-5.0 mmol/L, and increase heart rate via temporary transvenous overdrive pacing (90-110 bpm) or IV isoprenaline if pause-dependent runs recur'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Acquired drug-induced torsades de pointes (TdP — triggered here by the lethal triple hit of sotalol + erythromycin + indapamide-induced hypokalaemia + bradycardia) is driven by early afterdepolarisations (EADs) during prolonged phase 2/3 repolarisation, accentuated by bradycardia and post-ectopic pauses ("short-long-short" initiation). Immediate Class I management (ESC 2022 VA/SCD & AHA/ACC/HRS 2017 VA/SCD) consists of: (1) immediate defibrillation if sustained/pulseless; (2) IV magnesium sulfate 2 g over 1-2 minutes (repeatable) REGARDLESS of baseline serum magnesium level (Mg2+ directly suppresses L-type Ca2+ inward currents causing EADs without shortening QTc); (3) immediate cessation of ALL QT-prolonging drugs (sotalol, erythromycin); (4) aggressive IV potassium repletion targeting high-normal 4.5-5.0 mmol/L; and (5) if recurrent pause-dependent TdP persists despite Mg/K+, accelerate heart rate to 90-110 bpm via temporary transvenous overdrive pacing (or IV isoprenaline bridge in acquired LQTS — never in congenital LQTS!) to shorten QT and abolish pauses.',
    incorrectOptionExplanations: {
      '0': 'Amiodarone is a Class III potassium-channel blocker that FURTHER prolongs the QT interval and can worsen torsades de pointes (Class III harm).',
      '1': 'IV magnesium sulfate is effective and Class I mandatory for torsades de pointes EVEN WHEN serum magnesium is completely normal.',
      '2': 'Procainamide (Class IA) prolongs action potential duration and QT interval, aggravating torsades de pointes.',
      '3': 'Beta-blockers slow heart rate further, prolonging QT and precipitating even more pause-dependent torsades de pointes in acquired drug-induced LQTS (contrast with congenital LQT1/2!).'
    },
    pathophysiology: 'Blockade of the rapid delayed-rectifier potassium channel (IKr / hERG) by sotalol and macrolides, compounded by hypokalaemia and bradycardia, prolongs ventricular action potential duration and permits L-type Ca2+ window-current reactivation (early afterdepolarisations), launching twisting polymorphic VT.',
    clinicalReasoning: 'Prolonged QTc 575 ms + short-long-short pause-dependent polymorphic VT = acquired TdP -> STOP sotalol/erythromycin + IV MgSO4 2 g NOW (even if Mg normal!) + IV K+ to 4.5-5.0 + overdrive pace (or IV isoprenaline) to HR 90-110 bpm. NEVER give amiodarone, procainamide, or beta-blockers!',
    clinicalManagementImplications: 'If haemodynamically unstable/sustained TdP occurs, deliver immediate unsynchronised defibrillation, document the offending QT drugs in the allergy/alert record, and monitor telemetry until QTc normalises (<460 ms).',
    examinationPearl: 'Acquired Torsades de Pointes bundle: (1) IV MgSO4 2 g EVEN IF SERUM Mg IS NORMAL (blocks EADs), (2) K+ to 4.5-5.0 mmol/L, (3) Stop QT drugs, (4) Speed up HR to 90-110 bpm (overdrive pacing or IV isoprenaline — acquired LQTS ONLY!). NEVER give amiodarone or procainamide!',
    commonExaminationTrap: 'Administering IV amiodarone for polymorphic VT without noticing the QTc is 575 ms, or skipping IV magnesium because serum Mg is normal.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1966',
    batchId: 'phase-7a-batch-40',
    title: 'Guideline-concordant indication for percutaneous left atrial appendage occlusion (LAAO)',
    category: 'Arrhythmias',
    subcategory: 'Left atrial appendage occlusion',
    learningObjective: 'Restrict percutaneous left atrial appendage occlusion (LAAO) to high-stroke-risk AF patients with genuine long-term contraindications to oral anticoagulation rather than routine DOAC replacement.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '77-year-old man',
    medicalHistory: 'Permanent atrial fibrillation (CHA2DS2-VA score 5: age 77, hypertension, diabetes, prior ischaemic stroke). Recently survived a spontaneous lobar intracerebral haemorrhage; brain MRI confirms probable cerebral amyloid angiopathy with multiple cortical microbleeds.',
    clinicalExamination: 'Good neurological recovery, BP 124/72 mmHg, HR 72 bpm irregularly irregular.',
    clinicalVignette: 'A 77-year-old man with permanent atrial fibrillation (CHA2DS2-VA score 5) suffered a spontaneous lobar intracerebral haemorrhage while on apixaban. Brain MRI with susceptibility-weighted imaging confirms cerebral amyloid angiopathy with >20 lobar microbleeds and cortical superficial siderosis, rendering lifelong oral anticoagulation strictly contraindicated by neurology. What is the most appropriate evidence-based stroke-prevention option?',
    investigations: [
      { label: 'Brain MRI (SWI)', value: 'Prior lobar ICH + >20 lobar microbleeds + cortical superficial siderosis (cerebral amyloid angiopathy -> absolute long-term OAC contraindication)', abnormal: true },
      { label: 'Stroke risk', value: 'Permanent AF, CHA2DS2-VA score 5 (very high cardioembolic risk)', abnormal: true }
    ],
    options: [
      'Percutaneous left atrial appendage occlusion (LAAO) as a Class IIb (ESC 2024 AF) / Class IIa (ACC/AHA 2023 AF) alternative for high-stroke-risk AF patients with genuine long-term contraindications to oral anticoagulation',
      'Restart full-dose apixaban 5 mg twice daily immediately because CHA2DS2-VA 5 overrides cerebral amyloid angiopathy',
      'Prescribe aspirin 75 mg plus clopidogrel 75 mg lifelong because DAPT has zero intracranial bleeding risk',
      'Switch from apixaban to warfarin targeting INR 2.5-3.5 to lower intracranial haemorrhage risk',
      'Perform pulmonary vein isolation ablation alone specifically to eliminate his need for any stroke prevention'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Over 90% of cardioembolic thrombi in non-valvular atrial fibrillation originate in the left atrial appendage (LAA). While oral anticoagulation (DOAC) remains the undisputed Class I first-line stroke-prevention standard for all eligible AF patients, percutaneous LAA occlusion (e.g. Watchman FLX or Amplatzer Amulet) is specifically recommended for patients with AF at elevated stroke risk who have a TRUE, non-reversible long-term contraindication to oral anticoagulation — prototypically cerebral amyloid angiopathy (lobar ICH + cortical superficial siderosis/microbleeds) or recurrent life-threatening uncorrectable GI/intracranial bleeding (ESC 2024 AF Class IIb Level C; ACC/AHA 2023 AF upgraded to Class IIa Level B). Note that surgical LAA exclusion IS Class I recommended when AF patients undergo concomitant cardiac surgery (LAAOS III).',
    incorrectOptionExplanations: {
      '1': 'Cerebral amyloid angiopathy with cortical superficial siderosis carries an extraordinarily high recurrent fatal lobar haemorrhage rate on systemic anticoagulation.',
      '2': 'Dual antiplatelet therapy carries intracranial bleeding risk comparable to apixaban while being dramatically inferior for AF stroke prevention (ACTIVE W).',
      '3': 'Warfarin carries roughly TWICE the risk of intracranial haemorrhage compared with DOACs and is even more dangerous in cerebral amyloid angiopathy.',
      '4': 'AF catheter ablation does NOT eliminate stroke risk or substitute for stroke-prevention therapy in patients with CHA2DS2-VA 5.'
    },
    pathophysiology: 'Mechanical sealing of the trabeculated left atrial appendage eliminates the principal stasis chamber for fibrin thrombus generation without requiring lifelong systemic anticoagulation (requiring only brief post-implant antiplatelet/antithrombotic therapy during device endothelialisation).',
    clinicalReasoning: 'AF + very high stroke risk (CHA2DS2-VA 5) + true non-reversible absolute OAC contraindication (cerebral amyloid angiopathy with lobar ICH & siderosis) -> percutaneous LAAO (ESC Class IIb / ACC-AHA Class IIa) + strict BP control. Remember: concomitant SURGICAL LAA exclusion during cardiac surgery = Class I (LAAOS III)!',
    clinicalManagementImplications: 'Perform pre-procedural TOE or cardiac CT to size the LAA ostium and exclude LAA thrombus, maintain meticulous blood pressure control (<120-130 mmHg to prevent recurrent CAA haemorrhage), and follow post-LAAO imaging at 45-90 days to exclude device-related thrombus or major peri-device leak.',
    examinationPearl: 'Percutaneous LAAO = reserved for high-stroke-risk AF with TRUE long-term OAC contraindication (e.g. cerebral amyloid angiopathy lobar ICH, ESC Class IIb / ACC-AHA Class IIa) — NOT a convenience replacement for DOACs. Surgical LAA closure during cardiac surgery = Class I (LAAOS III).',
    commonExaminationTrap: 'Prescribing warfarin or lifelong DAPT after a lobar cerebral amyloid angiopathy bleed, or recommending LAAO for a patient who simply prefers not to take a daily pill.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'IIb', levelOfEvidence: 'C' },
      { id: 'acc-aha-2023-af', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1967',
    batchId: 'phase-7a-batch-40',
    title: 'Multimodal emergency management of ischaemic scar-related ventricular tachycardia storm',
    category: 'Arrhythmias',
    subcategory: 'Electrical storm and ventricular tachycardia',
    learningObjective: 'Institute comprehensive VT storm therapy combining deep sedation/sympathetic blockade (non-selective propranolol), IV antiarrhythmics, ICD reprogramming, and early catheter ablation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '68-year-old man',
    medicalHistory: 'Prior anterior myocardial infarction 6 years ago (LVEF 28%) with a transvenous ICD. Taking metoprolol succinate 50 mg daily, sacubitril/valsartan, eplerenone, and dapagliflozin.',
    clinicalExamination: 'Agitated and terrified after receiving 6 appropriate ICD shocks in 4 hours for monomorphic VT at 185 bpm. BP 102/64 mmHg between episodes, serum K+ 3.6 mmol/L, Mg 0.68 mmol/L.',
    clinicalVignette: 'A 68-year-old man with ischaemic cardiomyopathy (LVEF 28%) presents in electrical storm having received six appropriate ICD shocks over 4 hours for recurrent scar-related monomorphic ventricular tachycardia at 185 bpm. Urgent angiography shows no new acute coronary occlusion. His serum potassium is 3.6 mmol/L and magnesium is 0.68 mmol/L. He is acutely distressed from repeated shocks. Which comprehensive acute management strategy is recommended by ESC 2022 VA/SCD guidelines?',
    investigations: [
      { label: 'ICD interrogation', value: '6 appropriate ICD shocks in 4 hours for identical scar-related monomorphic VT (cycle length 325 ms)', abnormal: true },
      { label: 'Electrolytes & Angiography', value: 'K+ 3.6 mmol/L, Mg 0.68 mmol/L; patent stents, no acute ischaemia', abnormal: true }
    ],
    options: [
      'Disable all ICD antitachycardia pacing (ATP) and lower the VF shock zone to 150 bpm so shocks fire faster',
      'Provide immediate anxiolysis/sedation (intubation/deep sedation if refractory), aggressively replete K+ (>4.0-4.5) and Mg, switch to a NON-SELECTIVE beta-blocker (propranolol, superior to metoprolol in VT storm) PLUS IV amiodarone, reprogramme the ICD (prioritise ATP and longer detection to minimise painful shocks), and arrange early catheter ablation (with stellate ganglion block if refractory)',
      'Administer intravenous verapamil 10 mg bolus to suppress scar-related monomorphic VT',
      'Administer oral flecainide 300 mg loading dose to slow conduction inside the infarct scar',
      'Observe without sedation or antiarrhythmics because the ICD is functioning normally'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Electrical storm is defined as >=3 separate sustained VT/VF episodes or appropriate ICD therapies within 24 hours (or incessant VT) and is a life-threatening emergency driven by a vicious positive-feedback loop in which each painful ICD shock triggers a massive catecholamine surge provoking yet another VT episode. ESC 2022 VA/SCD guidelines mandate a multimodal Class I bundle: (1) immediate anxiolysis/sedation (escalating to deep sedation/general anaesthesia or percutaneous left stellate ganglion block if refractory) to break sympathetic drive; (2) intravenous/oral NON-SELECTIVE beta-blockade (propranolol outperformed beta-1-selective metoprolol in a randomised VT storm trial by blocking both beta-1 and beta-2 adrenergic receptors!) combined with IV amiodarone (Class I); (3) aggressive K+ (>4.0-4.5) and Mg2+ correction; (4) urgent ICD reprogramming to favour painless antitachycardia pacing (ATP) and longer detection windows (reducing unnecessary shocks); and (5) urgent/early catheter ablation of the infarct scar substrate (Class I Level B in incessant VT or recurrent storm refractory to AADs, supported by VANISH/PARTITA).',
    incorrectOptionExplanations: {
      '0': 'Lowering shock zones and removing ATP causes EVEN MORE painful shocks, intensifying the catecholamine storm and myocardial stunning.',
      '2': 'Verapamil is Class III HARM in structural scar-related VT (causes profound hypotension/cardiogenic shock and cardiac arrest; verapamil is ONLY for idiopathic fascicular Belhassen VT in structurally normal hearts!).',
      '3': 'Class IC drugs (flecainide/propafenone) are strictly Class III HARM in prior MI / ischaemic scar (CAST trial increased sudden cardiac death).',
      '4': 'Leaving a patient to suffer repeated ICD shocks without breaking the adrenergic storm carries ~30-40% acute mortality.'
    },
    pathophysiology: 'Ischaemic infarct border zones contain surviving myocyte bundles interwoven with fibrosis creating slow-conduction macro-re-entrant circuits; acute sympathetic surges shorten refractoriness and trigger incessant re-entry.',
    clinicalReasoning: '>=3 VT episodes/shocks in 24h = Electrical storm -> break sympathetic loop (sedation + NON-SELECTIVE beta-blocker PROPRANOLOL + IV amiodarone + stellate ganglion block if refractory) + correct K+/Mg + reprogramme ICD (ATP/longer detection) + urgent scar catheter ablation (Class I). NEVER verapamil or flecainide!',
    clinicalManagementImplications: 'In refractory storm despite sedation, propranolol, and IV amiodarone, perform bedside ultrasound-guided left stellate ganglion block and urgent haemodynamically supported VT catheter ablation.',
    examinationPearl: 'Electrical storm (>=3 VT/VF or shocks in 24h): Sedation + NON-SELECTIVE beta-blocker (PROPRANOLOL beats metoprolol!) + IV Amiodarone + K+/Mg + ICD reprogramming (ATP) + Early Catheter Ablation (Class I; stellate ganglion block if refractory). NEVER flecainide or verapamil in ischaemic VT!',
    commonExaminationTrap: 'Continuing beta-1-selective metoprolol without sedation or administering verapamil/flecainide in scar-related ischaemic VT.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1968',
    batchId: 'phase-7a-batch-40',
    title: 'Mandatory 40-day post-MI waiting period before primary-prevention ICD implantation (DINAMIT / IRIS)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Primary-prevention ICD timing post-MI',
    learningObjective: 'Enforce the >=40-day post-MI (and >=90-day post-revascularisation) waiting period on optimal GDMT before primary-prevention ICD implantation, grounded in DINAMIT and IRIS.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Anterior STEMI treated with primary PCI 5 days ago. No sustained ventricular arrhythmias occurred after the first 48 hours. Initiated on full quadruple GDMT.',
    clinicalExamination: 'Asymptomatic on the ward, BP 116/70 mmHg, HR 66 bpm, ready for discharge.',
    clinicalVignette: 'Five days after primary PCI of the proximal LAD for an acute anterior STEMI, a 62-year-old man undergoes pre-discharge echocardiography showing an LVEF of 31%. He has had no sustained ventricular tachycardia or fibrillation beyond the initial reperfusion period and has been started on quadruple heart failure GDMT. What is the guideline-recommended timing for primary-prevention ICD evaluation?',
    investigations: [
      { label: 'Pre-discharge TTE (Day 5 post-STEMI)', value: 'LVEF 31%, anterior hypokinesis', abnormal: true },
      { label: 'Telemetry (Days 2-5)', value: 'Sinus rhythm, no sustained VT/VF', abnormal: false }
    ],
    options: [
      'Implant a permanent transvenous ICD immediately before hospital discharge on day 5',
      'Implant a subcutaneous ICD on day 7 because S-ICDs bypass the post-MI waiting period',
      'Defer permanent primary-prevention ICD implantation — optimise quadruple GDMT and reassess LVEF after at least 40 days post-MI (and >=90 days post-revascularisation under ACC/AHA guidelines) before implanting an ICD if LVEF remains <=35% (ESC Class III against routine ICD <40 days post-MI)',
      'Never consider an ICD because he underwent primary PCI',
      'Implant a CRT-D on day 5 regardless of QRS width'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Two landmark randomised trials — DINAMIT and IRIS — directly tested early prophylactic ICD implantation within 40 days of acute myocardial infarction in patients with LVEF <=35-40% and proved ZERO reduction in all-cause mortality: although sudden arrhythmic death fell, non-arrhythmic death (pump failure, re-infarction, myocardial rupture) rose correspondingly, AND many patients recover LVEF >35% after myocardial stunning resolves on quadruple GDMT! Therefore, both ESC 2022 VA/SCD and AHA/ACC/HRS 2017 VA/SCD guidelines assign a Class III (NO BENEFIT) rating to routine primary-prevention ICD within 40 days of MI (and ACC/AHA additionally requires >=90 days after coronary revascularisation). Optimise quadruple GDMT, reassess LVEF at >=6-12 weeks (or >=90 days), and implant a primary-prevention ICD (Class I Level A) if LVEF remains <=35% with NYHA II-III (or <=30% with NYHA I). Note that secondary-prevention ICD IS indicated if sustained VT/VF occurs >48 hours post-MI without reversible ischaemia.',
    incorrectOptionExplanations: {
      '0': 'Routine primary-prevention ICD <40 days post-MI failed to improve survival in DINAMIT and IRIS (Class III).',
      '1': 'The 40-day post-MI waiting rule applies identically to transvenous and subcutaneous ICDs.',
      '3': 'If LVEF remains <=35% after >=40-90 days of GDMT post-PCI, primary-prevention ICD is a strong Class I Level A survival-improving therapy (MADIT-II / SCD-HeFT).',
      '4': 'CRT-D is contraindicated in narrow QRS and premature at day 5 before myocardial stunning recovers.'
    },
    pathophysiology: 'Acute reperfused anterior myocardium exhibits reversible post-ischaemic stunning that frequently recovers substantial LVEF over 6-12 weeks of quadruple GDMT, while early post-MI mortality is dominated by mechanical/pump-failure events unpreventable by ICD shocks.',
    clinicalReasoning: 'Day 5 post-STEMI + LVEF 31% + NO sustained VT/VF >48h -> DO NOT implant primary-prevention ICD now (DINAMIT/IRIS, Class III <40 days) -> optimise quadruple GDMT -> repeat echo at >=40-90 days -> if LVEF still <=35% -> Class I Level A primary-prevention ICD.',
    clinicalManagementImplications: 'Schedule repeat echocardiography at 6-12 weeks post-MI while rapidly uptitrating quadruple GDMT (and note that a wearable cardioverter-defibrillator may be considered only in selected high-risk cases per Class IIb, though VEST was neutral on its primary arrhythmic-death endpoint).',
    examinationPearl: 'Post-MI Primary-Prevention ICD waiting rule: WAIT >=40 days post-MI (and >=90 days post-PCI/CABG per ACC/AHA) on GDMT before implanting (DINAMIT & IRIS showed ZERO survival benefit <40 days -> Class III). Exception: Sustained VT/VF >48 hours post-MI without reversible cause = Secondary-Prevention ICD!',
    commonExaminationTrap: 'Implanting a primary-prevention ICD before hospital discharge on day 5 after an anterior STEMI.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'III', levelOfEvidence: 'A' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    relatedModuleLinks: ['echo', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1969',
    batchId: 'phase-7a-batch-40',
    title: 'Management of right ventricular pacing-induced cardiomyopathy (BUDAPEST-CRT Upgrade)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Pacing-induced cardiomyopathy and CRT upgrade',
    learningObjective: 'Diagnose RV pacing-induced cardiomyopathy in patients with >20% RV pacing burden and falling LVEF <=35% and recommend Class I CRT upgrade (BUDAPEST-CRT Upgrade).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '72-year-old man',
    medicalHistory: 'Dual-chamber right ventricular apical pacemaker implanted 4 years ago for complete heart block (baseline LVEF was 58%). Now presenting with NYHA class III dyspnoea despite quadruple HFrEF GDMT.',
    clinicalExamination: 'BP 112/68 mmHg, HR 68 bpm ventricular-paced, mild basal crackles.',
    clinicalVignette: 'A 72-year-old man with a dual-chamber right ventricular apical pacemaker implanted 4 years ago for complete heart block (baseline LVEF 58%) has developed progressive heart failure (NYHA class III) despite 4 months of optimal quadruple GDMT. Device interrogation confirms 99% right ventricular apical pacing with a paced QRS duration of 176 ms (LBBB-like morphology). Echocardiography shows LVEF has declined to 31%, and coronary angiography excludes obstructive coronary disease. What is the Class I / Class IIa evidence-based device intervention proven to reduce mortality and HF hospitalisations in BUDAPEST-CRT Upgrade?',
    investigations: [
      { label: 'Device interrogation & ECG', value: '99% RV apical pacing, paced QRS duration 176 ms (LBBB morphology)', abnormal: true },
      { label: 'TTE & Coronary angiography', value: 'LVEF fell from 58% to 31%; normal coronary arteries', abnormal: true }
    ],
    options: [
      'Lower the pacemaker base rate to 30 bpm despite complete heart block',
      'Reprogramme to VVI 60 bpm single-chamber RV apical pacing',
      'Add oral digoxin alone and leave the RV apical pacemaker unchanged',
      'Upgrade the existing RV pacemaker to biventricular cardiac resynchronisation therapy (CRT-D or CRT-P; or physiological conduction system pacing where appropriate), which BUDAPEST-CRT Upgrade proved dramatically reduces death, HF hospitalisations, and reverses LV remodelling',
      'Extract the pacemaker completely and rely on his native junctional escape rhythm'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Chronic high-burden right ventricular apical pacing (>20-40% RV pacing) creates an artificial LBBB-like electrical and mechanical dyssynchrony that causes pacing-induced cardiomyopathy (PICM) in ~10-20% of paced patients. In the landmark BUDAPEST-CRT Upgrade randomised trial (EHJ 2023; 360 patients with existing pacemaker/ICD, >=20% RV pacing burden, paced QRS >=150 ms, LVEF <=35%, NYHA II-IV on GDMT), upgrading to CRT-D reduced the primary composite of all-cause mortality, heart failure hospitalisation, or <15% LVESV reduction by 89% (OR 0.11, p < 0.001) and reduced death or HF hospitalisation alone by 73% (HR 0.27)! ESC 2021 Pacing/CRT guidelines recommend upgrading to CRT (Class IIa Level B, reinforced strongly by BUDAPEST-CRT Upgrade to near-universal Class I practice; conduction system pacing / LBBAP is an emerging physiological alternative). Also remember BLOCK-HF: when implanting a DE NOVO pacemaker for AV block in a patient who ALREADY has LVEF <40%, implant CRT (or CSP) upfront (Class I Level A) rather than standard RV apical pacing!',
    incorrectOptionExplanations: {
      '0': 'Lowering the rate to 30 bpm in complete heart block causes severe symptomatic bradycardia, syncope, and pause-dependent torsades de pointes.',
      '1': 'Switching from DDD to VVI sacrifices AV synchrony (causing pacemaker syndrome) while preserving harmful RV apical dyssynchrony.',
      '2': 'Digoxin does not correct electrical/mechanical RV-apical dyssynchrony driving his LVEF decline.',
      '4': 'Extracting a pacemaker in complete heart block without replacement is fatal.'
    },
    pathophysiology: 'RV apical pacing forces slow cell-to-cell myocardial spread from apex to base and right to left instead of rapid His-Purkinje conduction, creating septal-to-lateral mechanical delay, eccentric lateral wall hypertrophy, functional MR, and progressive systolic failure.',
    clinicalReasoning: 'Prior normal LVEF -> high RV apical pacing (99%, QRS 176 ms) -> LVEF drops to 31% + clean coronaries = RV pacing-induced cardiomyopathy -> UPGRADE to CRT-D/CRT-P (BUDAPEST-CRT Upgrade: 73% reduction in death/HFH!). Bonus: De novo AV block + LVEF <40% -> upfront CRT (BLOCK-HF, Class I Level A)!',
    clinicalManagementImplications: 'Check ipsilateral subclavian/innominate vein patency by venography prior to CRT upgrade (in case of chronic lead-related venous occlusion) and confirm >=98% biventricular pacing post-upgrade.',
    examinationPearl: 'RV pacing-induced cardiomyopathy (>=20% RV pacing + LVEF <=35% + wide paced QRS >=150 ms) -> Upgrade to CRT (BUDAPEST-CRT Upgrade: 73% reduction in death/HFH!). Prevention (BLOCK-HF): If LVEF <40% + expected high RV pacing for AV block -> implant CRT upfront (Class I Level A).',
    commonExaminationTrap: 'Failing to recognise 99% RV apical pacing as the reversible mechanical cause of progressive HFrEF and delaying CRT upgrade.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1970',
    batchId: 'phase-7a-batch-40',
    title: 'Diagnosis and first-line catheter ablation of idiopathic PVC-induced cardiomyopathy',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Premature ventricular complexes and reversible cardiomyopathy',
    learningObjective: 'Recognise high-burden (>10-20%) monomorphic RVOT PVCs as a reversible cause of LV dysfunction and select Class I catheter ablation to normalise LVEF.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '46-year-old woman',
    medicalHistory: 'Progressive exertional fatigue and frequent skipped-beat sensations over 10 months. No coronary risk factors or family history of cardiomyopathy.',
    clinicalExamination: 'BP 118/72 mmHg, pulse 72 bpm with frequent regular ectopic pauses (ventricular bigeminy/trigeminy), clear lungs.',
    clinicalVignette: 'A 46-year-old woman with fatigue is found to have a newly reduced LVEF of 38% with mild LV dilatation. Coronary CT angiography is completely normal and cardiac MRI demonstrates ZERO late gadolinium enhancement (no scar). A 14-day ambulatory patch monitor reveals a 26% daily burden of strictly MONOMORPHIC premature ventricular complexes displaying LBBB morphology (negative in V1), tall R waves in inferior leads II, III, and aVF (inferior axis), and precordial transition at lead V4 — classic right ventricular outflow tract (RVOT) origin. What is the Class I ESC 2022 VA/SCD treatment of choice?',
    investigations: [
      { label: 'Ambulatory ECG patch (14 days)', value: '26% daily monomorphic PVC burden; LBBB pattern, inferior axis, transition V4 (RVOT origin)', abnormal: true },
      { label: 'Cardiac MRI & CCTA', value: 'LVEF 38%, normal coronary arteries, ZERO late gadolinium enhancement (no scar)', abnormal: true }
    ],
    options: [
      'Implant a primary-prevention transvenous ICD immediately without suppressing the PVCs',
      'Initiate oral flecainide 150 mg twice daily as first-line monotherapy despite LVEF 38%',
      'Reassure her that RVOT PVCs are always benign regardless of daily burden or LVEF',
      'Perform surgical left ventricular aneurysmectomy',
      'Perform catheter ablation of the focal RVOT PVC origin (Class I Level B in PVC-induced cardiomyopathy) alongside guideline heart failure therapy to eradicate ectopy and reverse LV systolic dysfunction'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Although occasional RVOT PVCs in a structurally normal heart are benign, a sustained high daily PVC burden — typically >10% and especially >15-24% (here 26%) — induces reversible dyssynchronous cardiomyopathy (PVC-induced cardiomyopathy), classically signalled by strictly monomorphic PVCs (RVOT origin = LBBB + inferior axis + late transition >=V3/V4), unobstructed coronaries, and ABSENT scar on CMR. ESC 2022 VA/SCD guidelines assign a Class I Level B recommendation to CATHETER ABLATION as first-line therapy for suspected PVC-induced cardiomyopathy (outperforming antiarrhythmic drugs with >85-90% durable elimination and LVEF normalisation in ~80% of patients within 3-6 months). Note that Class IC agents (flecainide/propafenone) are avoided in reduced LVEF (especially if scar is present; amiodarone or beta-blockers are alternatives only if ablation is declined/unsuccessful).',
    incorrectOptionExplanations: {
      '0': 'Primary-prevention ICD is inappropriate here because LVEF is 38% (>35%), there is no scar, and eliminating the 26% PVC burden by ablation reverses the cardiomyopathy completely.',
      '1': 'Flecainide is generally contraindicated/avoided in structural LV systolic dysfunction (LVEF 38%), whereas RVOT catheter ablation is curative and drug-free.',
      '2': 'While low-burden (<5%) RVOT PVCs with normal LVEF are benign, a 26% burden causing LVEF 38% requires definitive elimination.',
      '3': 'There is no LV aneurysm or scar on CMR.'
    },
    pathophysiology: 'Frequent ectopic ventricular depolarisations create chronic electromechanical dyssynchrony, abnormal post-extrasystolic calcium handling, and tachycardia-like remodelling that reverses once sinus activation is restored by focal ablation.',
    clinicalReasoning: 'Unexplained LVEF 38% + zero CMR scar + 26% strictly monomorphic RVOT PVCs (LBBB + inferior axis + transition V4) = PVC-induced cardiomyopathy -> Class I Level B catheter ablation (plus GDMT) -> repeat echo at 3-6 months to confirm LVEF normalisation.',
    clinicalManagementImplications: 'Repeat echocardiography and Holter monitoring 3-6 months post-ablation to document PVC burden <1-5% and LVEF recovery.',
    examinationPearl: 'High PVC burden (>10-20%) + unexplained reduced LVEF + zero CMR scar = PVC-induced cardiomyopathy! Classic RVOT PVC = LBBB (negative V1) + Inferior axis (tall R in II/III/aVF) + transition >=V3-V4. Treatment of choice = Catheter Ablation (ESC 2022 Class I Level B).',
    commonExaminationTrap: 'Dismissing a 26% RVOT PVC burden as "benign idiopathic ectopy" despite LVEF falling to 38%, or prescribing flecainide ahead of Class I curative ablation.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'cmr', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1971',
    batchId: 'phase-7a-batch-40',
    title: 'Diagnostic workup of paradoxical low-flow, low-gradient severe aortic stenosis with preserved LVEF',
    category: 'Valvular heart disease',
    subcategory: 'Paradoxical low-flow low-gradient AS',
    learningObjective: 'Verify normotension and LVOT measurement accuracy, then apply sex-specific non-contrast CT aortic valve calcium score thresholds to confirm true-severe paradoxical LFLG aortic stenosis.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '78-year-old woman',
    medicalHistory: 'Long-standing hypertension, small hypertrophied LV cavity, progressive exertional dyspnoea and presyncope.',
    clinicalExamination: 'BP well controlled at 122/72 mmHg, HR 68 bpm regular, systolic ejection murmur at right upper sternal border.',
    clinicalVignette: 'A 78-year-old woman with controlled blood pressure (122/72 mmHg) and NYHA class III exertional dyspnoea undergoes echocardiography demonstrating a small concentrically hypertrophied left ventricle with PRESERVED LVEF (64%), stroke volume index 29 mL/m2 (<35 mL/m2), calcified aortic cusps, verified continuity-equation AVA 0.76 cm2, peak aortic velocity 3.4 m/s, and mean gradient 28 mmHg. Having already confirmed normotension and accurate LVOT diameter measurement, what is the guideline-recommended next diagnostic test to confirm TRUE-SEVERE paradoxical low-flow, low-gradient aortic stenosis?',
    investigations: [
      { label: 'LV geometry & Flow', value: 'Preserved LVEF 64%, small concentric LV, SVI 29 mL/m2 (<35 mL/m2)', abnormal: true },
      { label: 'Aortic valve Doppler', value: 'Verified AVA 0.76 cm2 (<=1.0), Vmax 3.4 m/s, mean gradient 28 mmHg (<40 mmHg)', abnormal: true },
      { label: 'Blood pressure at echo', value: '122/72 mmHg (normotensive)', abnormal: false }
    ],
    options: [
      'Non-contrast ECG-gated cardiac CT aortic valve calcium (Agatston) score — applying sex-specific thresholds (women >=1,200 AU [>=1,600 AU very likely]; men >=2,000 AU [>=3,000 AU very likely]) to confirm true-severe calcific AS',
      'High-dose dobutamine stress echocardiography at 40 mcg/kg/min in a small hyperdynamic concentric LV',
      'Dismiss aortic stenosis as moderate solely because the mean gradient is 28 mmHg',
      'Bruce protocol maximal treadmill stress test in a patient with exertional presyncope',
      'Routine right heart catheterisation with inhaled nitric oxide challenge'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Paradoxical low-flow, low-gradient severe aortic stenosis (preserved LVEF >=50%, low SVI <=35 mL/m2, AVA <=1.0 cm2, mean gradient <40 mmHg) occurs typically in elderly hypertensive women with small, thick-walled, stiff concentric LVs (or coexisting AF/MR/amyloidosis — always keep concomitant ATTR-CM in mind!). After rigorously excluding (1) LVOT diameter under-measurement and (2) severe hypertension at the time of echo (high afterload artificially lowers gradient!), the cornerstone flow-independent confirmatory test in both ESC/EACTS 2025 and ACC/AHA 2020 VHD guidelines is non-contrast ECG-gated cardiac CT AORTIC VALVE CALCIUM SCORING (Class IIa/I). Because women develop severe stenosis with less calcium than men, sex-specific Agatston cut-offs are mandatory: severe AS is likely at >=1,200 AU in women (>=2,000 AU in men) and very likely at >=1,600 AU in women (>=3,000 AU in men)!',
    incorrectOptionExplanations: {
      '1': 'Dobutamine stress echocardiography is for CLASSICAL LFLG AS (LVEF <50%), NOT paradoxical LFLG AS with preserved LVEF 64% and a small concentric cavity (where dobutamine triggers dynamic intracavitary obstruction and hypotension).',
      '2': 'A mean gradient of 28 mmHg reflects low transvalvular stroke volume (SVI 29 mL/m2), NOT benign moderate stenosis — symptomatic true-severe paradoxical LFLG AS has poor prognosis without AVR/TAVI.',
      '3': 'Exercise treadmill testing is strictly contraindicated in patients with exertional presyncope and suspected severe AS.',
      '4': 'Inhaled nitric oxide vasoreactivity testing evaluates idiopathic Group 1 PAH, not aortic valve stenosis severity.'
    },
    pathophysiology: 'Severe concentric LV hypertrophy and impaired diastolic filling shrink LV stroke volume despite preserved ejection fraction ("paradoxical low flow"), lowering transvalvular gradient below 40 mmHg even across a critically calcified orifice.',
    clinicalReasoning: 'Preserved LVEF (>=50%) + SVI <=35 mL/m2 + AVA <=1.0 + MG <40 = Paradoxical LFLG AS -> Step 1: check BP normotensive & verify LVOTd -> Step 2: non-contrast CT Aortic Valve Calcium score (Women >=1,200 AU; Men >=2,000 AU) -> if severe & symptomatic -> AVR/TAVI (Class IIa/I). (Remember: Classical LFLG LVEF <50% = low-dose DSE; Paradoxical LFLG LVEF >=50% = CT AVC score!)',
    clinicalManagementImplications: 'If CT AVC confirms >=1,200 AU (likely severe) in this symptomatic 78-year-old woman, proceed to Heart Team evaluation for transfemoral TAVI — and also screen for red flags of concomitant ATTR cardiac amyloidosis (~10-15% prevalence in elderly LFLG AS!).',
    examinationPearl: 'LFLG AS testing split: Classical (LVEF <50%) -> Low-dose Dobutamine Echo. Paradoxical (LVEF >=50%, SVI <=35) -> Confirm normotension & LVOTd, then Non-contrast CT Aortic Valve Calcium Score (Women >=1,200 AU; Men >=2,000 AU). Bonus: check for ATTR amyloidosis in elderly LFLG AS!',
    commonExaminationTrap: 'Ordering dobutamine stress echo instead of CT aortic valve calcium scoring for paradoxical LFLG AS with a small LVEF 64% cavity, or applying the male 2,000 AU cut-off to a woman.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'ct', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1972',
    batchId: 'phase-7a-batch-40',
    title: 'Diagnosis and anticoagulation of symptomatic bioprosthetic valve leaflet thrombosis (HALT / RELM)',
    category: 'Valvular heart disease',
    subcategory: 'Bioprosthetic valve thrombosis and HALT',
    learningObjective: 'Diagnose clinically significant bioprosthetic/TAVI leaflet thrombosis (rising mean gradient >10 mmHg + HALT/RELM on 4D CT) and initiate therapeutic oral anticoagulation while avoiding routine prophylactic OAC post-TAVI (GALILEO).',
    difficulty: 'Advanced',
    questionType: 'Complication recognition',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '79-year-old man',
    medicalHistory: 'Uncomplicated transfemoral TAVI 5 months ago for severe AS (discharge mean aortic gradient was 9 mmHg). In sinus rhythm, taking aspirin 75 mg daily alone (per POPular TAVI).',
    clinicalExamination: 'New progressive exertional dyspnoea over 3 weeks, BP 128/74 mmHg, HR 72 bpm, new grade 3/6 systolic ejection murmur.',
    clinicalVignette: 'Five months after transfemoral TAVI (discharge mean gradient 9 mmHg, DVI 0.44), a 79-year-old man in sinus rhythm on aspirin 75 mg daily develops recurrent dyspnoea. Repeat echocardiography shows his transprosthetic mean aortic gradient has jumped from 9 mmHg to 32 mmHg with DVI dropping to 0.23 and thickened, poorly mobile cusps. Four-dimensional ECG-gated cardiac CT confirms hypo-attenuated leaflet thickening (HALT) with >50% reduced leaflet motion (RELM) on two cusps. He is haemodynamically stable without signs of endocarditis. What is the first-line treatment?',
    investigations: [
      { label: 'Serial echocardiography', value: 'Mean AV gradient surged 9 -> 32 mmHg (>10 mmHg rise), DVI dropped 0.44 -> 0.23', abnormal: true },
      { label: '4D ECG-gated cardiac CT', value: 'Hypo-attenuated leaflet thickening (HALT) with >50% reduced leaflet motion (RELM) on 2 cusps', abnormal: true }
    ],
    options: [
      'Continue aspirin 75 mg daily alone because HALT never responds to anticoagulation',
      'Initiate therapeutic oral anticoagulation (VKA or DOAC, Class I/IIa) and repeat echocardiography/CT in 4-12 weeks to verify gradient normalisation and leaflet mobility restoration',
      'Perform emergency open surgical valve explantation immediately as first-line over anticoagulation',
      'Administer intravenous tenecteplase fibrinolysis immediately in a stable patient',
      'Perform immediate high-pressure balloon post-dilatation inside the thrombosed TAVI valve'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Clinically manifest bioprosthetic / TAVI valve thrombosis presents months to years post-implant with recurrent dyspnoea, an abrupt >10 mmHg rise in transprosthetic mean gradient (or >50% rise from baseline), falling DVI (<0.25), and classic 4D CT findings of hypo-attenuated leaflet thickening (HALT) with reduced leaflet motion (RELM). In haemodynamically stable patients, therapeutic oral anticoagulation (VKA INR 2.0-3.0 or DOAC; ESC/EACTS 2025 & ACC/AHA 2020 VHD Class I/IIa) resolves leaflet thrombus and normalises transprosthetic gradients in >80-90% of cases within 1-3 months! Note the crucial distinction: while therapeutic OAC IS mandatory to TREAT confirmed clinical valve thrombosis, routine prophylactic OAC in sinus-rhythm post-TAVI patients WITHOUT an OAC indication is CONTRAINDICATED (Class III harm, GALILEO trial showed higher death/bleeding with rivaroxaban 10 mg vs antiplatelet; POPular TAVI established single antiplatelet aspirin monotherapy as default in sinus-rhythm TAVI!).',
    incorrectOptionExplanations: {
      '0': 'Antiplatelet monotherapy fails to dissolve fibrin-rich leaflet thrombus (HALT), allowing progressive severe stenosis and embolic stroke.',
      '2': 'Open surgery is reserved only for failed anticoagulation, obstructive cardiogenic shock, or concomitant structural degeneration/endocarditis.',
      '3': 'Systemic fibrinolysis carries major haemorrhagic stroke risk and is unnecessary in a haemodynamically stable bioprosthetic thrombosis that responds reliably to oral anticoagulation.',
      '4': 'Balloon dilatation of fresh prosthetic leaflet thrombus risks catastrophic cerebral thromboembolisation and stroke.'
    },
    pathophysiology: 'Low-flow neo-sinus stasis between the displaced native aortic leaflets and the metallic TAVI frame promotes fibrin-rich leaflet thrombosis (HALT), restricting cusp opening and elevating transprosthetic gradients.',
    clinicalReasoning: 'Post-TAVI/bioprosthesis gradient jump (>10 mmHg) + falling DVI + 4D CT HALT/RELM + stable -> therapeutic OAC (VKA or DOAC, Class I/IIa) -> repeat echo/CT in 4-12 weeks. Contrast with routine post-TAVI in sinus rhythm: SAPT (aspirin, POPular TAVI) is Class I, routine OAC is Class III harm (GALILEO)!',
    clinicalManagementImplications: 'Exclude infective endocarditis if febrile, start therapeutic VKA/DOAC, and reassess transprosthetic gradient and leaflet motion by echo/4D CT at 1-3 months.',
    examinationPearl: 'Bioprosthetic/TAVI valve thrombosis (gradient rise >10 mmHg + 4D CT HALT/RELM) in stable patient -> Therapeutic OAC (VKA or DOAC, >80% resolution)! Contrast: Routine sinus-rhythm post-TAVI = Aspirin monotherapy (POPular TAVI); routine prophylactic OAC = Class III HARM (GALILEO).',
    commonExaminationTrap: 'Performing balloon valvuloplasty on a thrombosed TAVI valve (causing massive embolic stroke) or giving routine prophylactic DOAC to all post-TAVI patients in sinus rhythm.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'scct-2019-tavi-ct-consensus', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'ct', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1973',
    batchId: 'phase-7a-batch-40',
    title: 'Emergency management of obstructive left-sided mechanical mitral valve thrombosis',
    category: 'Valvular heart disease',
    subcategory: 'Mechanical prosthetic valve thrombosis',
    learningObjective: 'Recognise obstructive left-sided mechanical valve thrombosis with large thrombus (>0.8 cm2) and cardiogenic shock/NYHA IV symptoms and prioritise emergency surgery (or ultra-slow fibrinolysis if surgery unavailable/prohibitive).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '52-year-old woman',
    medicalHistory: 'Mechanical bileaflet mitral valve replacement 5 years ago. Stopped taking warfarin 3 weeks ago due to dental work and failed to restart.',
    clinicalExamination: 'Orthopnoeic in acute pulmonary oedema, BP 88/56 mmHg, HR 118 bpm, muffled prosthetic mitral click, INR 1.1.',
    clinicalVignette: 'A 52-year-old woman with a mechanical bileaflet mitral valve presents in acute pulmonary oedema and hypotension (BP 88/56 mmHg) after interrupting warfarin for 3 weeks (INR 1.1). Urgent cinefluoroscopy and transoesophageal echocardiography reveal one completely immobile mechanical mitral leaflet, a mean transmitral gradient of 24 mmHg (baseline 4 mmHg), and a mobile 1.3 cm2 left-sided prosthetic thrombus. She is at a tertiary cardiothoracic centre with immediate surgical availability and acceptable operative candidacy. What is the Class I treatment of choice?',
    investigations: [
      { label: 'INR & Clinical status', value: 'INR 1.1 (subtherapeutic); NYHA class IV pulmonary oedema, BP 88/56 mmHg', abnormal: true },
      { label: 'Cinefluoroscopy & TOE', value: 'Immobile mechanical mitral disc, mean gradient 24 mmHg, large 1.3 cm2 mobile thrombus (>0.8 cm2)', abnormal: true }
    ],
    options: [
      'Restart oral warfarin 5 mg daily and discharge with clinic INR check in 1 week',
      'Perform percutaneous Inoue balloon mitral commissurotomy across the mechanical valve',
      'Start immediate intravenous unfractionated heparin and proceed to EMERGENCY surgical valve replacement/thrombectomy (Class I for critically ill left-sided obstructive mechanical valve thrombosis with large mobile thrombus >0.8 cm2)',
      'Switch to oral apixaban 5 mg twice daily immediately',
      'Administer intravenous beta-blockers alone to lower the transmitral gradient'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Obstructive left-sided mechanical valve thrombosis is a surgical emergency carrying high mortality from acute pulmonary oedema, low cardiac output, and catastrophic systemic embolism. Cinefluoroscopy (showing frozen leaflet excursion) paired with TOE (distinguishing thrombus from pannus and sizing thrombus area) establishes the diagnosis. Under ESC/EACTS 2025 VHD guidelines, EMERGENCY SURGERY (Class I Level B) is the treatment of choice for critically ill patients (NYHA III-IV, cardiogenic shock) and/or large mobile left-sided thrombus (>0.8 cm2 / >=10 mm) when immediate surgery is available and surgical risk is acceptable — alongside immediate IV unfractionated heparin. Slow, low-dose intravenous fibrinolysis (PROMETEE ultra-slow tPA protocol: 25 mg over 25 hours without bolus) is reserved for right-sided prosthetic thrombosis, small non-critical thromboses (NYHA I-II, <0.8 cm2) under ACC/AHA 2020 Class I, or critically ill left-sided patients when surgery is NOT available or surgical risk is prohibitive (Class IIa).',
    incorrectOptionExplanations: {
      '0': 'Oral warfarin takes days to achieve anticoagulation and cannot relieve acute obstructive shock from a frozen mechanical disc.',
      '1': 'Balloon dilatation across a mechanical mitral prosthesis shatters/dislodges the prosthetic hinge and embolises massive thrombus.',
      '3': 'All DOACs are strictly Class III HARM in mechanical heart valves.',
      '4': 'Beta-blockers cannot open a frozen thrombosed mechanical leaflet and will worsen hypotension (BP 88/56 mmHg).'
    },
    pathophysiology: 'Subtherapeutic INR (1.1) triggers rapid fibrin-platelet thrombus formation inside mechanical valve hinge pivots, immobilising one or both leaflets and causing acute critical mitral orifice obstruction.',
    clinicalReasoning: 'Mechanical MVR + subtherapeutic INR (1.1) + muffled click + NYHA IV shock + frozen disc + large thrombus (1.3 cm2 >0.8 cm2) -> IV UFH + EMERGENCY SURGERY (Class I). Reserve ultra-slow low-dose tPA (25 mg/25h) for right-sided valves, prohibitive surgical risk, or unavailable surgery.',
    clinicalManagementImplications: 'Start IV unfractionated heparin immediately, transfer directly to the cardiothoracic operating room, and reinforce strict postoperative VKA adherence with home INR self-monitoring.',
    examinationPearl: 'Obstructive left-sided mechanical valve thrombosis (muffled click + frozen disc on cinefluoroscopy + high gradient): Critically ill (NYHA III-IV) or large thrombus (>0.8 cm2) -> EMERGENCY SURGERY (Class I). Prohibitive surgical risk / unavailable surgery / right-sided valve -> ultra-slow low-dose IV tPA (25 mg over 25h, PROMETEE).',
    commonExaminationTrap: 'Giving bolus full-dose 100 mg thrombolysis as first-line when emergency surgery is immediately available for a large 1.3 cm2 left-sided mobile thrombus, or relying on warfarin alone.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1974',
    batchId: 'phase-7a-batch-40',
    title: 'Transfemoral TAVI preference in radiation-induced severe aortic stenosis with porcelain aorta',
    category: 'Valvular heart disease',
    subcategory: 'Radiation-induced heart disease and porcelain aorta',
    learningObjective: 'Identify porcelain aorta and hostile chest wall after mediastinal radiotherapy as strong anatomical indications favouring transfemoral TAVI over open surgical AVR even in younger patients.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '64-year-old woman',
    medicalHistory: 'Curative mantle-field mediastinal radiotherapy for Hodgkin lymphoma 28 years ago. Progressive NYHA class III dyspnoea from severe calcific aortic stenosis. Normal coronary arteries.',
    clinicalExamination: 'Radiation skin fibrosis over sternum, BP 124/72 mmHg, HR 72 bpm, harsh grade 4/6 aortic stenosis murmur.',
    clinicalVignette: 'A 64-year-old woman who received high-dose mediastinal mantle radiotherapy 28 years ago presents with symptomatic severe calcific aortic stenosis (AVA 0.68 cm2, mean gradient 52 mmHg, LVEF 58%). Her standard STS surgical risk score is low at 2.1%, yet pre-procedural CT reveals dense circumferential full-thickness calcification of the entire ascending aorta ("porcelain aorta") and severe anterior mediastinal fibrosis/adhesions. Iliofemoral arteries are 7.5 mm and completely non-calcified. What is the preferred Heart Team intervention despite her age of 64 and low STS score?',
    investigations: [
      { label: 'Chest CT & Angiography', value: 'Circumferential full-thickness ascending aortic calcification ("porcelain aorta") + anterior mediastinal radiation fibrosis; suitable 7.5 mm femoral arteries', abnormal: true },
      { label: 'Echocardiogram & STS score', value: 'Severe AS (AVA 0.68 cm2, MG 52 mmHg, LVEF 58%); calculated STS 2.1% (does NOT capture porcelain aorta!)', abnormal: true }
    ],
    options: [
      'Standard median sternotomy SAVR with ascending aortic cross-clamping because her age is 64 and STS score is 2.1%',
      'Palliative medical therapy alone because porcelain aorta contraindicates all valve intervention',
      'Transaortic TAVI via direct puncture of the calcified ascending aorta',
      'Transfemoral TAVI (Class I preference in porcelain aorta and hostile irradiated chest — anatomical high-risk features NOT captured by standard STS/EuroSCORE calculators)',
      'Standalone balloon aortic valvuloplasty repeated every 6 months'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Standard surgical risk scores (STS-PROM and EuroSCORE II) famously DO NOT CAPTURE critical anatomical hazards including porcelain aorta (circumferential calcification of the ascending aorta making surgical cross-clamping impossible without catastrophic atheroembolic stroke or aortic rupture), hostile chest wall from prior mediastinal radiotherapy (severe pericardial/mediastinal adhesions, impaired sternal wound healing, higher surgical mortality), severe frailty, or patent LIMA graft adherent to the sternum. Therefore, both ESC/EACTS 2025 and ACC/AHA 2020 VHD guidelines explicitly designate porcelain aorta and prior chest radiation ("hostile thorax") as strong Class I anatomical factors favouring TRANSFEMORAL TAVI over open surgical AVR EVEN in younger patients with a numerically low STS score!',
    incorrectOptionExplanations: {
      '0': 'Cross-clamping a circumferential porcelain ascending aorta carries prohibitive risk of fatal intraoperative stroke and aortic rupture; STS 2.1% fails to capture porcelain aorta and radiation fibrosis.',
      '1': 'Transfemoral TAVI completely avoids sternotomy and ascending aortic cross-clamping and delivers excellent survival in porcelain aorta patients.',
      '2': 'Direct transaortic access punctures the heavily calcified porcelain ascending aorta and is strictly contraindicated when clean 7.5 mm femoral arteries exist.',
      '4': 'Repeated balloon valvuloplasty has poor durability and high restenosis/AR risk compared with definitive transfemoral TAVI.'
    },
    pathophysiology: 'Mediastinal ionising radiation triggers late microvascular endothelial injury and accelerated dystrophic calcification of the aortic valve, aorto-mitral curtain, ostial coronaries, pericardium, and ascending aortic wall ("porcelain aorta") 15-30 years after exposure.',
    clinicalReasoning: 'Severe AS + age 64 + low STS 2.1% BUT prior chest radiation + porcelain aorta -> STS misses hostile anatomical risk -> TRANSFEMORAL TAVI is strongly preferred over SAVR (avoids sternotomy & aortic cross-clamping!).',
    clinicalManagementImplications: 'Also screen survivors of chest radiotherapy for coexisting radiation-induced ostial coronary disease, mitral/aorto-mitral curtain calcification, constrictive pericarditis, and conduction block.',
    examinationPearl: 'Factors NOT captured by STS/EuroSCORE that strongly favour Transfemoral TAVI over SAVR even in younger patients: Porcelain aorta, prior chest radiation ("hostile chest"), patent LIMA adherent to sternum, severe frailty, severe liver cirrhosis.',
    commonExaminationTrap: 'Selecting SAVR solely because the patient is 64 years old with an STS score of 2.1%, overlooking the porcelain aorta and hostile irradiated mediastinum.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['ct', 'echo', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1975',
    batchId: 'phase-7a-batch-40',
    title: 'Patient selection for transcatheter tricuspid edge-to-edge repair (TRILUMINATE Pivotal)',
    category: 'Valvular heart disease',
    subcategory: 'Transcatheter tricuspid valve intervention',
    learningObjective: 'Identify high-surgical-risk symptomatic severe secondary TR patients suitable for T-TEER (preserved RV-PA coupling, absence of severe pre-capillary PH, suitable leaflet coaptation gap) and summarise TRILUMINATE Pivotal outcomes.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '77-year-old woman',
    medicalHistory: 'Long-standing atrial fibrillation with severe atrial functional tricuspid regurgitation causing recurrent ascites, fatigue, and NYHA class III dyspnoea despite high-dose loop diuretic + spironolactone. High isolated surgical mortality risk (TRI-SCORE 6).',
    clinicalExamination: 'Markedly elevated JVP with giant c-v waves, peripheral oedema, BP 122/72 mmHg, HR 72 bpm.',
    clinicalVignette: 'A 77-year-old woman with permanent atrial fibrillation and severe symptomatic atrial functional tricuspid regurgitation remains in NYHA class III with recurrent oedema despite maximally tolerated torsemide and spironolactone. Transoesophageal echocardiography shows massive tricuspid regurgitation (vena contracta 11 mm) with a small central coaptation gap (6 mm), no pacemaker lead impingement, preserved RV systolic function (TAPSE 19 mm), normal LVEF (60%), and NO severe left-sided valve disease. Right heart catheterisation confirms normal pulmonary vascular resistance (1.8 Wood units) and mPAP 24 mmHg. Isolated surgical risk is high. Based on TRILUMINATE Pivotal and ESC/EACTS 2025 VHD guidelines, what is the most appropriate intervention?',
    investigations: [
      { label: 'TOE & Valve anatomy', value: 'Massive atrial functional TR, 6 mm central coaptation gap, no CIED lead, TAPSE 19 mm, LVEF 60%', abnormal: true },
      { label: 'Right heart catheterisation', value: 'mPAP 24 mmHg, PVR 1.8 WU (NO severe pre-capillary PH — preserved RV-PA coupling)', abnormal: false }
    ],
    options: [
      'Isolated surgical mechanical tricuspid valve replacement as lowest-risk option in a 77-year-old with TRI-SCORE 6',
      'Start intravenous epoprostenol because all severe TR patients have severe Group 1 PAH',
      'Perform mitral TEER even though mitral regurgitation is trivial',
      'Exclude transcatheter therapy because TRILUMINATE Pivotal showed high procedural mortality (>15%)',
      'Transcatheter tricuspid edge-to-edge repair (T-TEER) at an experienced Heart Valve Centre, which TRILUMINATE Pivotal proved is extremely safe (<1% 30-day mortality), durably reduces TR to <=moderate in ~87%, and significantly improves KCCQ quality of life'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Isolated surgical tricuspid valve intervention in older comorbid patients carries ~8-12% in-hospital mortality (especially at high TRI-SCORE). In the landmark TRILUMINATE Pivotal randomised trial (NEJM 2023; 350 patients with severe symptomatic TR on optimal medical therapy, excluding severe pre-capillary PH/PVR >5 WU and severe untreated left-sided disease), transcatheter tricuspid edge-to-edge repair (T-TEER with TriClip) demonstrated remarkable procedural safety (98.3% freedom from major adverse events at 30 days), reduced TR to moderate-or-less in 87% of patients (vs 4.8% control), and met its hierarchical primary endpoint driven by a dramatic, sustained improvement in Kansas City Cardiomyopathy Questionnaire (KCCQ) quality-of-life score correlating tightly with the magnitude of TR reduction (while 1-year mortality and HF hospitalisations were similar to medical therapy). Under ESC/EACTS 2025 VHD guidelines, Heart Team T-TEER (or transcatheter TV replacement when coaptation gaps are very wide >8-10 mm or anatomy unsuitable for grasping) is recommended (Class IIa) for symptomatic severe secondary TR at increased surgical risk WITHOUT severe RV failure or severe pre-capillary pulmonary hypertension.',
    incorrectOptionExplanations: {
      '0': 'Isolated tricuspid surgery in an elderly patient with elevated TRI-SCORE carries high perioperative morbidity/mortality (~10%), and mechanical tricuspid prostheses have high thrombosis risk.',
      '1': 'RHC cleanly ruled out pulmonary arterial hypertension (mPAP 24 mmHg, PVR 1.8 WU).',
      '2': 'There is no significant mitral regurgitation.',
      '3': 'TRILUMINATE Pivotal demonstrated an exceptional safety profile (>98% freedom from major adverse events at 30 days, <1% 30-day mortality).'
    },
    pathophysiology: 'Long-standing atrial fibrillation dilates the right atrium and tricuspid annulus (atrial functional TR) with relatively preserved leaflet geometry and RV-PA coupling, creating ideal anatomy for transcatheter leaflet approximation before irreversible RV failure or cirrhosis develops.',
    clinicalReasoning: 'Symptomatic severe secondary TR despite diuretics + high surgical risk + RHC excludes severe pre-capillary PH (PVR 1.8 WU) + preserved RV function + small coaptation gap (6 mm) -> Heart Team T-TEER (TRILUMINATE Pivotal: very safe, 87% <=moderate TR, large KCCQ QoL gain!).',
    clinicalManagementImplications: 'Continue optimal diuretic therapy and anticoagulation for AF, confirm TOE imaging acoustic window quality prior to T-TEER (intracardiac echo [ICE] can supplement poor TOE windows), and evaluate transcatheter tricuspid valve replacement (EVOQUE / TRISCEND II) if coaptation gap is very wide (>8-10 mm) or severe leaflet tethering is present.',
    examinationPearl: 'T-TEER (TRILUMINATE Pivotal): High safety (>98% MAE-free), cuts TR to <=moderate in ~87%, significantly improves KCCQ QoL (neutral on 1-yr mortality alone). Always perform RHC FIRST to exclude severe pre-capillary PH (PVR >5 WU) and irreversible RV failure before tricuspid intervention!',
    commonExaminationTrap: 'Attempting tricuspid intervention without first performing right heart catheterisation to exclude severe pre-capillary pulmonary hypertension, or claiming TRILUMINATE Pivotal showed mortality reduction instead of KCCQ quality-of-life superiority.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'ase-2025-right-heart-ph', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'haemodynamics', 'qbank', 'guidelines']
  })
];
