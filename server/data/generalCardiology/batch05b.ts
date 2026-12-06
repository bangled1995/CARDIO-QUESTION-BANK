/**
 * Phase 7A General Cardiology Question Bank — Batch 5B (GC-0214 to GC-0225)
 * Categories: Arrhythmias (4), Electrophysiology and Cardiac Devices (3),
 * Valvular Heart Disease (5).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_05B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0214',
    batchId: 'phase-7a-batch-05',
    title: 'Acute termination of haemodynamically stable regular narrow-complex SVT (AVNRT)',
    category: 'Arrhythmias',
    subcategory: 'Supraventricular tachycardia — acute vagal and pharmacological cardioversion',
    learningObjective: 'Apply the modified Valsalva manoeuvre followed by rapid intravenous adenosine (or verapamil/diltiazem when adenosine is contraindicated in severe asthma) for regular narrow-complex SVT.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '31-year-old woman presenting with sudden-onset regular palpitations for 45 minutes.',
    medicalHistory: 'Severe brittle eosinophilic asthma requiring frequent nebulised bronchodilators and oral corticosteroids; prior episodes of brief self-terminating palpitations.',
    clinicalExamination: 'Alert and speaking in full sentences, BP 116/74 mmHg, HR 184 bpm regular, lungs clear without wheeze today.',
    clinicalVignette:
      'A 31-year-old woman with a history of severe brittle asthma presents with sudden-onset regular palpitations. She is haemodynamically stable (BP 116/74 mmHg, no chest pain or dyspnoea). Her 12-lead ECG reveals a regular narrow-complex tachycardia (QRS 84 ms) at 184 bpm with pseudo-r’ deflections in V1 and pseudo-S waves in the inferior leads, consistent with typical slow-fast AVNRT. A properly performed modified Valsalva manoeuvre fails to terminate the arrhythmia. What is the most appropriate next pharmacologic intervention?',
    investigations: [
      { label: '12-lead ECG', value: 'Regular narrow-complex tachycardia at 184 bpm (QRS 84 ms), pseudo-r’ in V1 (typical AVNRT)', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 116/74 mmHg, alert, asymptomatic apart from palpitations', abnormal: false },
    ],
    options: [
      'Rapid intravenous adenosine 18 mg initial bolus',
      'Oral digoxin 500 micrograms loading dose',
      'Immediate unsynchronised 200 J defibrillation without sedation',
      'Slow intravenous verapamil (or diltiazem) with continuous ECG monitoring, because adenosine is contraindicated in severe bronchospastic asthma',
      'Intravenous amiodarone 300 mg bolus over 3 minutes',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In haemodynamically stable regular narrow-complex SVT (AVNRT/orthodromic AVRT), first-line treatment is vagal manoeuvres (especially the modified Valsalva manoeuvre, which achieves ~43% conversion in REVERT). When vagal manoeuvres fail, rapid IV adenosine (6 mg -> 12 mg -> 18 mg) is first-line in most patients (Class I). HOWEVER, adenosine activates pulmonary A2B/A1 receptors and can provoke life-threatening bronchospasm in patients with severe asthma; in this setting, slow IV verapamil or diltiazem (Class IIa in ESC 2019 SVT Guidelines, provided LVEF is preserved and pre-excitation is absent) or IV esmolol (avoiding non-selective beta-blockers in asthma) is preferred.',
    incorrectOptionExplanations: {
      '0': 'Adenosine is contraindicated in severe bronchospastic asthma due to risk of severe acute bronchospasm, and even when used, starting dose is 6 mg (not 18 mg).',
      '1': 'Oral digoxin has a slow onset (hours) and is inappropriate for acute SVT termination.',
      '2': 'Unsynchronised shocks risk R-on-T ventricular fibrillation; synchronised cardioversion is reserved for haemodynamic instability or drug-refractory SVT under sedation.',
      '4': 'Amiodarone is unnecessary and carries excessive toxicity for uncomplicated narrow-complex AVNRT.',
    },
    pathophysiology:
      'Typical AVNRT utilises anterograde conduction down a slow AV nodal pathway and retrograde conduction up a fast pathway; transiently blocking AV nodal calcium channels (verapamil/diltiazem) or activating A1-mediated IK(Ado) potassium currents (adenosine) breaks the re-entrant loop.',
    clinicalReasoning:
      'Always screen for two critical adenosine caveats before administering it: (1) Severe asthma (risk of severe bronchospasm -> use IV verapamil/diltiazem if normal LVEF); (2) Heart transplant recipients (denervated hypersensitive AV node -> risk of prolonged asystole; use reduced dose or alternative).',
    clinicalManagementImplications:
      'Terminate acute AVNRT safely with IV verapamil (2.5–5 mg over 2 minutes), obtain a post-conversion 12-lead ECG to exclude pre-excitation, and offer curative slow-pathway catheter ablation (Class I, >95% success).',
    examinationPearl:
      'Modified Valsalva is first-line for stable AVNRT; if it fails, IV adenosine is standard EXCEPT in severe asthma, where slow IV verapamil/diltiazem (normal LVEF, narrow QRS) is preferred.',
    commonExaminationTrap:
      'Reflexively giving adenosine without noticing severe brittle asthma in the past medical history.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0215',
    batchId: 'phase-7a-batch-05',
    title: 'Peri-cardioversion anticoagulation mandates in atrial fibrillation lasting >=48 hours',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation — elective cardioversion thromboembolic prophylaxis',
    learningObjective: 'Enforce mandatory >=3 weeks of pre-cardioversion therapeutic anticoagulation (or TOE exclusion of LAA thrombus) plus >=4 weeks of post-cardioversion anticoagulation regardless of CHA2DS2-VA score.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '51-year-old previously healthy man with symptomatic persistent atrial fibrillation of 10 days’ duration scheduled for elective electrical cardioversion.',
    medicalHistory: 'No hypertension, diabetes, heart failure, vascular disease, or prior stroke (CHA2DS2-VA score = 0).',
    clinicalExamination: 'BP 122/76 mmHg, HR 96 bpm irregularly irregular, normal heart sounds.',
    clinicalVignette:
      'A 51-year-old man with no cardiovascular comorbidities (CHA2DS2-VA score = 0) presents with symptomatic atrial fibrillation that began 10 days ago. He wishes to undergo elective direct-current cardioversion as soon as possible and has not taken any anticoagulation yet. Transoesophageal echocardiography (TOE) is available tomorrow. What is the most appropriate peri-cardioversion anticoagulation plan?',
    investigations: [
      { label: '12-lead ECG', value: 'Atrial fibrillation, ventricular rate 96 bpm; duration 10 days', abnormal: true },
      { label: 'Stroke risk score', value: 'CHA2DS2-VA = 0 (age 51, no comorbidities)', abnormal: false },
    ],
    options: [
      'Proceed directly to electrical cardioversion today without TOE or anticoagulation because CHA2DS2-VA is 0',
      'Perform TOE tomorrow and, if no LAA thrombus is seen, cardiovert and discharge without any post-cardioversion anticoagulation because CHA2DS2-VA is 0',
      'Give a single 300 mg dose of aspirin prior to cardioversion and continue aspirin for 4 weeks',
      'Cardiovert after 1 week of apixaban because DOACs sterilise LAA thrombus faster than warfarin',
      'Initiate therapeutic anticoagulation immediately (e.g., DOAC), perform TOE to exclude LAA thrombus prior to expedited cardioversion (or wait >=3 weeks of uninterrupted therapeutic OAC), AND continue therapeutic anticoagulation for a mandatory minimum of 4 weeks after cardioversion even though CHA2DS2-VA is 0',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'When atrial fibrillation duration is >=48 hours (or >=24 hours in the stricter 2024 ESC AF Guidelines for unanticoagulated patients) or unknown, left atrial appendage (LAA) thrombus must be excluded before elective cardioversion via either (a) >=3 consecutive weeks of uninterrupted therapeutic anticoagulation (DOAC or VKA INR 2.0–3.0) OR (b) transoesophageal echocardiography (TOE) immediately prior to cardioversion after starting therapeutic anticoagulation. Crucially, restoration of sinus rhythm causes temporary "left atrial mechanical stunning" lasting up to 4 weeks during which de novo LAA thrombus can form and embolise; therefore, therapeutic anticoagulation is MANDATORY for at least 4 weeks post-cardioversion in ALL patients (Class I), regardless of a CHA2DS2-VA score of 0!',
    incorrectOptionExplanations: {
      '0': 'Cardioversion of AF >48 hours without 3 weeks OAC or TOE carries a 5–7% periprocedural thromboembolic stroke risk even in low-risk patients.',
      '1': 'Omitting the mandatory 4-week post-cardioversion anticoagulation leaves the stunned left atrium vulnerable to thromboembolism during mechanical recovery.',
      '2': 'Aspirin provides inadequate protection against atrial thromboembolism and is Class III for stroke prevention in AF.',
      '3': 'One week of DOAC without TOE does not meet the mandatory >=3-week pre-cardioversion threshold.',
    },
    pathophysiology:
      'Electrical or pharmacological restoration of organised atrial depolarisation precedes recovery of atrial mechanical contractility ("atrial stunning") by 2–4 weeks, promoting stasis and thrombosis in the LAA.',
    clinicalReasoning:
      'Separate two distinct anticoagulation decisions: (1) Peri-cardioversion (3 weeks pre OR TOE + mandatory 4 weeks post for AF >=24–48 h, irrespective of CHA2DS2-VA) vs (2) Long-term (>4 weeks, determined strictly by CHA2DS2-VA >=2 Class I / 1 Class IIa).',
    clinicalManagementImplications:
      'Start DOAC immediately, perform TOE to exclude LAA thrombus before cardioversion, continue DOAC for 4 full weeks post-cardioversion, then reassess long-term discontinuation since CHA2DS2-VA is 0.',
    examinationPearl:
      'Atrial stunning mandates >=4 weeks of therapeutic OAC AFTER cardioversion of AF (>24–48 h) even when CHA2DS2-VA is 0 and pre-cardioversion TOE was completely clear.',
    commonExaminationTrap:
      'Stopping anticoagulation immediately after a clean TOE-guided cardioversion because CHA2DS2-VA is 0.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0216',
    batchId: 'phase-7a-batch-05',
    title: 'PVC-induced cardiomyopathy threshold, cardiac MRI screening, and catheter ablation',
    category: 'Arrhythmias',
    subcategory: 'Ventricular ectopy — PVC-induced cardiomyopathy',
    learningObjective: 'Recognise high-burden monomorphic PVCs (>10–15%) as a reversible cause of LV systolic dysfunction and recommend catheter ablation as Class I therapy after excluding underlying structural scar.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '54-year-old woman referred for newly reduced LVEF (38%) and frequent monomorphic premature ventricular complexes on Holter monitoring.',
    medicalHistory: 'No coronary artery disease, no family history of cardiomyopathy, minimal alcohol intake.',
    clinicalExamination: 'BP 120/74 mmHg, HR 76 bpm with frequent premature beats, clear chest, no peripheral oedema.',
    clinicalVignette:
      'A 54-year-old woman presents with mild exertional fatigue and newly diagnosed LV systolic dysfunction (LVEF 38%). Coronary angiography is completely normal. A 7-day ambulatory ECG monitor shows a 24% burden of monomorphic PVCs with an LBBB morphology, inferior axis (positive in II, III, aVF), and precordial transition at V3–V4 (typical right ventricular outflow tract origin). Cardiac MRI shows mildly dilated LV, LVEF 38%, and ZERO late gadolinium enhancement (no scar). What is the most appropriate definitive rhythm intervention alongside GDMT?',
    investigations: [
      { label: '7-day Holter monitor', value: '24% monomorphic PVC burden (LBBB, inferior axis, RVOT origin)', abnormal: true },
      { label: 'Cardiac MRI', value: 'LVEF 38%, mild LV dilatation, NO late gadolinium enhancement', abnormal: true },
    ],
    options: [
      'Offer catheter ablation of the dominant monomorphic RVOT PVC focus (Class I recommendation in PVC-induced cardiomyopathy) to suppress ectopy and restore LV systolic function',
      'Implant a primary prevention subcutaneous ICD immediately without attempting PVC suppression',
      'Start flecainide 150 mg twice daily because monomorphic RVOT PVCs respond best to Class IC agents in LV dysfunction',
      'Reassure and observe without intervention because PVCs only cause cardiomyopathy when burden exceeds 50%',
      'Initiate digoxin monotherapy to slow the ventricular escape rate',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A high daily burden of premature ventricular complexes — typically >10% (and especially >15–20%) — can independently induce a reversible "PVC-induced cardiomyopathy" via electromechanical dyssynchrony and abnormal calcium handling. Absence of late gadolinium enhancement (LGE) on cardiac MRI strongly predicts complete LVEF recovery after PVC elimination. Under the 2022 ESC Ventricular Arrhythmias/SCD Guidelines, catheter ablation is a Class I (Level C/B) first-line definitive treatment for cardiomyopathy suspected to be caused by frequent, predominantly monomorphic PVCs (especially accessible outflow tract foci with >85–90% cure rates), alongside GDMT.',
    incorrectOptionExplanations: {
      '1': 'Premature ICD implantation before treating a reversible cause of LV dysfunction (LVEF 38%, no scar) is inappropriate.',
      '2': 'Class IC antiarrhythmics (flecainide/propafenone) are generally avoided/contraindicated in significant LV systolic dysfunction due to proarrhythmic risk; catheter ablation is safer and curative.',
      '3': 'PVC-induced cardiomyopathy occurs reliably at burdens >10–15% (not 50%).',
      '4': 'Digoxin does not suppress outflow tract PVCs and can increase triggered ectopy.',
    },
    pathophysiology:
      'Frequent ectopic ventricular activation creates chronic LV dyssynchrony, post-extrasystolic potentiation cycles, and impaired sarcoplasmic Ca2+ reuptake, leading to reversible eccentric remodelling when ectopic burden exceeds ~10–15%.',
    clinicalReasoning:
      'Workup of high-burden PVCs + reduced LVEF: (1) Quantify burden (>10% = risk threshold), (2) Perform CMR to distinguish pure PVC-induced cardiomyopathy (no LGE -> high ablation recovery) from underlying scarred cardiomyopathy aggravated by PVCs (LGE present), (3) Catheter ablation (Class I) for monomorphic dominant focus.',
    clinicalManagementImplications:
      'Refer for electrophysiology study and RVOT PVC ablation, initiate HFrEF GDMT, and reassess LVEF 3–6 months post-ablation.',
    examinationPearl:
      'Monomorphic PVC burden >10–15% + reduced LVEF + no CMR scar = PVC-induced cardiomyopathy -> Catheter ablation is Class I first-line curative therapy.',
    commonExaminationTrap:
      'Assuming a 24% PVC burden is too low to cause cardiomyopathy or prescribing flecainide despite LVEF 38%.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0217',
    batchId: 'phase-7a-batch-05',
    title: 'Acute management of pause-dependent drug-induced Torsades de Pointes',
    category: 'Arrhythmias',
    subcategory: 'Acquired long QT syndrome and polymorphic ventricular tachycardia',
    learningObjective: 'Execute the acute emergency management algorithm for acquired drug-induced Torsades de Pointes, including IV magnesium sulfate, potassium repletion, and rate acceleration to abolish pauses.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '73-year-old woman admitted with pneumonia who develops recurrent self-terminating runs of polymorphic VT after receiving sotalol and intravenous clarithromycin.',
    medicalHistory: 'Paroxysmal AF on sotalol 160 mg BD, mild renal impairment (eGFR 42), on loop diuretic.',
    clinicalExamination: 'Awake between runs, BP 112/66 mmHg, baseline sinus bradycardia 48 bpm with frequent long-short PVC pauses.',
    clinicalVignette:
      'A 73-year-old woman taking sotalol for atrial fibrillation was started on intravenous clarithromycin for community-acquired pneumonia. Telemetry shows sinus bradycardia at 48 bpm, markedly prolonged QTc of 590 ms, and recurrent 10-second polymorphic VT runs with classic twisting QRS axis triggered by "short-long-short" pause sequences (Torsades de Pointes). Serum potassium is 3.2 mmol/L and serum magnesium is 0.88 mmol/L (normal). Between runs she is conscious with BP 112/66 mmHg. After immediately discontinuing sotalol and clarithromycin, what is the most appropriate acute management?',
    investigations: [
      { label: 'Telemetry / 12-lead ECG', value: 'Sinus bradycardia 48 bpm, QTc 590 ms, short-long-short initiated Torsades de Pointes', abnormal: true },
      { label: 'Electrolytes', value: 'K+ 3.2 mmol/L (low), Mg2+ 0.88 mmol/L (normal)', abnormal: true },
    ],
    options: [
      'Administer intravenous amiodarone 300 mg bolus to suppress the recurrent polymorphic VT runs',
      'Administer intravenous magnesium sulfate 2 g bolus (even with a normal serum magnesium), replete serum potassium to >=4.5 mmol/L, and increase the resting heart rate (temporary transvenous overdrive pacing at 90–110 bpm or cautious IV isoprenaline infusion) to abolish bradycardia-dependent pauses',
      'Withhold intravenous magnesium because the serum magnesium concentration is already within the normal range',
      'Administer intravenous metoprolol to slow the heart rate and blunt sympathetic tone',
      'Start intravenous procainamide infusion to narrow the polymorphic QRS complexes',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Acquired (drug-induced) Torsades de Pointes (TdP) is classically PAUSE-DEPENDENT (short-long-short cycle initiation, worsened by bradycardia and hypokalaemia). First-line acute therapy (Class I) includes: (1) Immediate withdrawal of all QT-prolonging drugs (sotalol + macrolide); (2) Intravenous magnesium sulfate (2 g IV bolus over 5–10 minutes) REGARDLESS of baseline serum magnesium level (stabilises myocardial membrane and suppresses early afterdepolarisations without shortening QTc); (3) Aggressive IV potassium repletion targeting 4.5–5.0 mmol/L; and (4) Increasing heart rate to 90–110 bpm via temporary overdrive pacing (preferred) or cautious IV isoprenaline infusion (only in acquired — NEVER congenital — LQTS!) to shorten QT duration and eliminate pauses.',
    incorrectOptionExplanations: {
      '0': 'Amiodarone further prolongs QT/action potential duration and can worsen drug-induced Torsades de Pointes.',
      '2': 'IV magnesium sulfate is effective and Class I indicated in TdP EVEN WHEN serum magnesium is completely normal.',
      '3': 'Beta-blockers exacerbate bradycardia and prolong diastolic pauses, catastrophically worsening acquired pause-dependent TdP (contrast with congenital LQT1/LQT2 where beta-blockers are protective).',
      '4': 'Procainamide (Class IA) blocks IKr, prolongs QTc, and aggravates Torsades de Pointes.',
    },
    pathophysiology:
      'Dual IKr potassium channel blockade (sotalol + clarithromycin) plus hypokalaemia and bradycardia prolongs phase 2–3 repolarisation, allowing L-type calcium channels to reactivate and trigger early afterdepolarisations (EADs) that initiate re-entrant polymorphic VT.',
    clinicalReasoning:
      'Contrast acquired pause-dependent TdP (needs FASTER heart rate via overdrive pacing/isoprenaline + IV Mg2+ + K+ >=4.5) against congenital adrenergic LQTS (needs beta-blocker, NEVER isoprenaline).',
    clinicalManagementImplications:
      'Give 2 g IV MgSO4 immediately, replete K+ >4.5 mmol/L, stop sotalol/clarithromycin, keep defibrillator pads on for sustained haemodynamic collapse, and initiate temporary overdrive pacing if recurrent.',
    examinationPearl:
      'Acquired drug-induced TdP: stop offending drugs + IV MgSO4 2 g (even if serum Mg is normal!) + K+ >4.5 mmol/L + speed up HR (overdrive pacing or isoprenaline). NEVER give amiodarone or beta-blockers.',
    commonExaminationTrap:
      'Giving IV amiodarone for polymorphic VT with prolonged QT, or withholding IV magnesium because serum magnesium is normal.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' },
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'cases'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0218',
    batchId: 'phase-7a-batch-05',
    title: 'Pacemaker-mediated tachycardia (endless-loop tachycardia) recognition and termination',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Pacemaker troubleshooting — endless-loop tachycardia',
    learningObjective: 'Recognise pacemaker-mediated tachycardia at the upper tracking rate on ECG, terminate it acutely with a bedside magnet, and prevent recurrence by lengthening the PVARP.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '74-year-old man with a dual-chamber (DDD) pacemaker implanted for complete heart block presenting with sudden regular palpitations at 130 bpm.',
    medicalHistory: 'DDD pacemaker programmed to lower rate 60 bpm, upper tracking rate 130 bpm, post-ventricular atrial refractory period (PVARP) 225 ms.',
    clinicalExamination: 'BP 118/74 mmHg, HR 130 bpm regular, mild dyspnoea, alert.',
    clinicalVignette:
      'A 74-year-old man with a DDD pacemaker (programmed upper tracking rate 130 bpm) presents with sudden-onset regular palpitations triggered immediately after a premature ventricular beat. His 12-lead ECG shows a regular ventricular-paced wide-complex tachycardia locked exactly at 130 bpm, with every ventricular pacing spike preceded by a sensed retrograde P wave at a fixed AV interval. Applying a clinical magnet over the generator immediately slows the rhythm to asynchronous DOO pacing at 85 bpm and permanently terminates the tachycardia when removed. What is the mechanism and definitive programming adjustment?',
    investigations: [
      { label: '12-lead ECG', value: 'Regular ventricular-paced tachycardia exactly at upper tracking rate (130 bpm) after a PVC', abnormal: true },
      { label: 'Magnet response', value: 'Immediate conversion to asynchronous DOO 85 bpm with sustained termination upon magnet removal', abnormal: false },
    ],
    options: [
      'Atrial flutter with 2:1 ventricular tracking; treat with AV node ablation',
      'Lead dislodgement with loss of atrial capture; perform immediate surgical lead revision',
      'Pacemaker-mediated tachycardia (endless-loop tachycardia) via retrograde VA conduction sensed outside PVARP; definitively prevent recurrence by prolonging the post-ventricular atrial refractory period (PVARP) and enabling PMT intervention algorithms',
      'Electromagnetic oversensing of myopotentials; reprogram to VVI 40 bpm permanently',
      'Ventricular lead insulation breach causing runaway pacemaker; explant generator emergently',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Pacemaker-mediated tachycardia (PMT, or endless-loop tachycardia) occurs in atrial-tracking modes (DDD/VDD) when a PVC (or loss of atrial capture) conducts retrogradely up the AV node to depolarise the atrium AFTER the post-ventricular atrial refractory period (PVARP) has expired. The atrial lead senses this retrograde P wave and triggers another ventricular paced beat, which again conducts retrogradely — creating a continuous macro-re-entrant circuit locked at the pacemaker’s upper tracking rate (130 bpm). Placing a magnet switches the device to asynchronous pacing (DOO), stopping atrial sensing and instantly breaking the loop. Definitive programming correction is PROLONGING PVARP beyond the VA conduction time (and enabling automatic PMT termination algorithms / post-PVC PVARP extension).',
    incorrectOptionExplanations: {
      '0': 'Atrial flutter would resume tracking immediately upon magnet removal because the underlying atrial macro-re-entry persists.',
      '1': 'Stable ventricular pacing and sensing of retrograde P waves exclude lead dislodgement.',
      '3': 'Myopotential oversensing causes irregular inhibition or tracking, not a regular PVC-triggered loop terminated permanently by a brief magnet swipe.',
      '4': 'Runaway pacemaker is an archaic hardware failure and does not lock neatly at the programmed upper tracking rate or terminate cleanly with magnet removal.',
    },
    pathophysiology:
      'The pacemaker forms the anterograde limb (sensed atrial event -> paced ventricular event) while intact retrograde ventriculoatrial (VA) conduction forms the retrograde limb of an artificial macro-re-entrant loop.',
    clinicalReasoning:
      'Two diagnostic hallmarks of PMT: (1) Regular ventricular-paced tachycardia at or near the upper tracking rate initiated by a PVC; (2) Permanent termination after brief magnet application (switches to DOO, interrupting atrial tracking).',
    clinicalManagementImplications:
      'Use a clinical magnet for instant bedside termination, then interrogate the device to measure VA conduction time and extend PVARP (and activate post-PVC PVARP extension).',
    examinationPearl:
      'PMT (endless-loop tachycardia) = DDD pacing locked at upper tracking rate -> breaks cleanly with a magnet -> definitive fix is PROLONGING PVARP.',
    commonExaminationTrap:
      'Confusing PMT with tracked atrial flutter (atrial flutter immediately recurs when the magnet is lifted) or shortening PVARP instead of lengthening it.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-hrs-2018-bradycardia', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0219',
    batchId: 'phase-7a-batch-05',
    title: 'Subcutaneous ICD (S-ICD) selection criteria and absolute clinical contraindications',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Implantable cardioverter-defibrillator selection — S-ICD vs transvenous ICD',
    learningObjective: 'Select subcutaneous ICD appropriately in patients with high infection risk or difficult venous access while recognising pacing, CRT, and monomorphic VT ATP needs as strict contraindications.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man with ischaemic cardiomyopathy (LVEF 28%) evaluated for ICD implantation after a recent episode of haemodynamically tolerated sustained monomorphic ventricular tachycardia.',
    medicalHistory: 'Prior anterior STEMI 5 years ago, LVEF 28%, sinus bradycardia at 46 bpm on beta-blocker, QRS 156 ms with typical LBBB.',
    clinicalExamination: 'BP 116/70 mmHg, HR 46 bpm, NYHA class III exertional dyspnoea.',
    clinicalVignette:
      'A 64-year-old man with ischaemic cardiomyopathy (LVEF 28%, NYHA class III), LBBB (QRS 156 ms), resting sinus bradycardia (46 bpm), and recent recurrent sustained monomorphic VT is being assessed for an implantable defibrillator. He asks whether he can receive a totally subcutaneous ICD (S-ICD) to avoid transvenous leads. Why is a subcutaneous ICD CONTRAINDICATED in this patient?',
    investigations: [
      { label: '12-lead ECG', value: 'Sinus bradycardia 46 bpm, typical LBBB with QRS duration 156 ms', abnormal: true },
      { label: 'Rhythm history', value: 'Recurrent sustained monomorphic VT (168 bpm)', abnormal: true },
    ],
    options: [
      'Subcutaneous ICDs cannot deliver defibrillation shocks above 40 Joules',
      'Subcutaneous ICDs are strictly contraindicated in all patients over 60 years of age',
      'Subcutaneous ICDs cannot detect ventricular fibrillation in ischaemic cardiomyopathy',
      'Subcutaneous ICDs cannot provide bradycardia pacing, cardiac resynchronisation therapy (CRT), or painless antitachycardia pacing (ATP) for recurrent monomorphic VT — all three of which are clinically indicated here',
      'Subcutaneous ICDs require lifelong systemic warfarin anticoagulation',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'A subcutaneous ICD (S-ICD) eliminates intravascular leads and is an excellent Class IIa alternative to transvenous ICDs in young patients, those with difficult venous access, haemodialysis patients, or those with prior CIED infection/extraction who pass ECG vector screening. HOWEVER, because the S-ICD has NO intracardiac leads, it CANNOT provide: (1) continuous bradycardia pacing, (2) biventricular/conduction-system cardiac resynchronisation therapy (CRT), or (3) antitachycardia pacing (ATP) to painlessly terminate recurrent scar-related monomorphic VT. This patient needs CRT-D (LVEF <=35%, LBBB >=150 ms, NYHA III) plus bradycardia backup and ATP capability, making a transvenous CRT-D system mandatory.',
    incorrectOptionExplanations: {
      '0': 'S-ICDs deliver high-energy 80 Joule biphasic shocks (higher than transvenous ICDs because of the extrathoracic vector).',
      '1': 'Age >60 is not a contraindication; device selection depends on pacing/CRT/ATP needs and vector screening.',
      '2': 'S-ICDs reliably detect and defibrillate VF in both ischaemic and non-ischaemic cardiomyopathy (PRAETORIAN trial).',
      '4': 'S-ICDs have no intravascular hardware and never require anticoagulation.',
    },
    pathophysiology:
      'Extrathoracic parasternal sensing and defibrillation avoids endovascular thrombosis, tricuspid regurgitation, and lead endocarditis, at the cost of lacking direct myocardial capture for chronic pacing or overdrive ATP.',
    clinicalReasoning:
      'Apply the 3-question S-ICD checklist: Does the patient need (1) Bradycardia pacing? (2) CRT? (3) ATP for known monomorphic VT? If YES to any -> transvenous system (or emerging modular ATP-coupled systems where specifically approved), NOT standalone S-ICD.',
    clinicalManagementImplications:
      'Implant a transvenous CRT-D system (after confirming optimal GDMT) to deliver resynchronisation, bradycardia support, and painless ATP.',
    examinationPearl:
      'Standalone S-ICD is contraindicated whenever a patient needs (1) bradycardia pacing, (2) CRT, or (3) ATP for recurrent monomorphic VT.',
    commonExaminationTrap:
      'Recommending an S-ICD in a patient with LBBB >=150 ms and HFrEF who clearly meets Class I criteria for a transvenous CRT-D.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0220',
    batchId: 'phase-7a-batch-05',
    title: 'Leadless pacemaker selection in high-infection-risk permanent AF with bradycardia',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Leadless cardiac pacing — clinical indications and patient selection',
    learningObjective: 'Identify ideal candidates for transcatheter leadless pacing (permanent AF with slow ventricular response, obstructed upper-extremity venous access, or high CIED infection risk such as haemodialysis).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '78-year-old man on chronic haemodialysis with permanent atrial fibrillation and symptomatic 4.5-second ventricular pauses.',
    medicalHistory: 'End-stage kidney disease on haemodialysis via right internal jugular tunnelled catheter (prior left arteriovenous fistula), prior transvenous pacemaker extraction 1 year ago for Staphylococcus aureus bacteraemia, preserved LVEF 58%.',
    clinicalExamination: 'BP 132/76 mmHg, HR 44 bpm irregularly irregular, clear lungs, right chest catheter in situ.',
    clinicalVignette:
      'A 78-year-old man on haemodialysis with permanent atrial fibrillation (LVEF 58%) experiences recurrent presyncope from 4.5-second ventricular pauses. One year ago he underwent full transvenous pacemaker extraction for MRSA pocket infection and endocarditis; he has a left-arm dialysis AV fistula and a right tunnelled jugular dialysis catheter. According to the 2021 ESC Pacing Guidelines, which pacing modality is most strongly favoured?',
    investigations: [
      { label: 'Telemetry', value: 'Permanent atrial fibrillation with symptomatic 4.5-second daytime pauses', abnormal: true },
      { label: 'TTE', value: 'LVEF 58%, no residual vegetations', abnormal: false },
    ],
    options: [
      'Re-implant a standard dual-chamber transvenous DDD pacemaker via the left subclavian vein',
      'Implant a subcutaneous ICD because it eliminates transvenous leads',
      'Withhold pacing permanently and manage with oral theophylline',
      'Implant a transvenous biventricular CRT-P system via the right subclavian vein',
      'Implant a transcatheter femoral-access leadless VVI(R) pacemaker, which eliminates pocket and transvenous lead infection risk and preserves upper-extremity haemodialysis venous access',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Under the 2021 ESC Guidelines on Cardiac Pacing and CRT, leadless pacemakers carry a Class IIa (Level B) recommendation as an alternative to transvenous pacemakers when NO upper-extremity venous access exists or when the risk of device pocket infection is particularly high — classically patients on chronic haemodialysis or with a prior CIED infection/extraction. Because this patient has PERMANENT atrial fibrillation (requiring only single-chamber VVIR pacing, with no atrial contraction to synchronise) and preserved LVEF 58%, a transfemoral leadless VVIR pacemaker is the ideal evidence-based choice.',
    incorrectOptionExplanations: {
      '0': 'Dual-chamber pacing provides zero benefit in permanent AF, risks catastrophic recurrent MRSA bacteraemia, and threatens the left-arm dialysis fistula with central venous stenosis.',
      '1': 'An S-ICD cannot provide chronic bradycardia pacing.',
      '2': 'Oral theophylline is unreliable and unsafe for symptomatic 4.5-second pauses.',
      '3': 'Transvenous CRT-P is unnecessary (preserved LVEF 58%) and puts three transvenous leads into an active dialysis bloodstream.',
    },
    pathophysiology:
      'Self-contained endocardial leadless capsules undergo complete endothelialisation within months and lack a subcutaneous generator pocket or intravascular insulated leads, dramatically lowering bacterial seeding and venous thrombosis.',
    clinicalReasoning:
      'Match leadless VVIR pacing to its Class IIa sweet spot: permanent AF needing VVIR pacing + high infection risk (dialysis/prior extraction) or obstructed upper-extremity veins.',
    clinicalManagementImplications:
      'Deliver the leadless pacemaker via femoral venous access to the mid-right ventricular septum under fluoroscopic/contrast guidance, avoiding apical placement to minimise perforation risk.',
    examinationPearl:
      '2021 ESC Pacing Class IIa for leadless pacemakers: obstructed upper-extremity venous access or very high infection risk (haemodialysis, prior CIED infection) — ideal in permanent AF.',
    commonExaminationTrap:
      'Ordering a dual-chamber DDD transvenous system in a patient with permanent AF and dialysis fistulas.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'hrs-2023-physiologic-pacing', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0221',
    batchId: 'phase-7a-batch-05',
    title: 'Percutaneous mitral balloon commissurotomy eligibility and contraindications in rheumatic MS',
    category: 'Valvular heart disease',
    subcategory: 'Mitral stenosis — PMBC versus surgical valve replacement',
    learningObjective: 'Identify absolute contraindications to percutaneous mitral balloon commissurotomy (left atrial thrombus, >mild MR, severe bicommissural calcification) in severe rheumatic mitral stenosis.',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '44-year-old woman with symptomatic severe rheumatic mitral stenosis (NYHA class III) evaluated for percutaneous mitral balloon commissurotomy (PMBC).',
    medicalHistory: 'Childhood rheumatic fever, paroxysmal atrial fibrillation on warfarin.',
    clinicalExamination: 'BP 112/70 mmHg, HR 78 bpm, loud S1, opening snap, low-pitched mid-diastolic rumbling murmur at apex.',
    clinicalVignette:
      'A 44-year-old woman with severe symptomatic rheumatic mitral stenosis (MVA 0.9 cm2 by planimetry, mean transmitral gradient 12 mmHg, systolic PAP 54 mmHg) has a favourable Wilkins echocardiographic score of 7 (pliable leaflets, minimal subvalvular thickening, no commissural calcification) and mild (grade 1+) mitral regurgitation. Pre-procedural transoesophageal echocardiography (TOE) reveals a well-circumscribed 1.4 cm thrombus within the left atrial appendage despite a recent subtherapeutic INR of 1.6. What is the most appropriate immediate management?',
    investigations: [
      { label: 'Transthoracic echo', value: 'Rheumatic MS, MVA 0.9 cm2, mean gradient 12 mmHg, Wilkins score 7, mild (1+) MR', abnormal: true },
      { label: 'Pre-PMBC TOE', value: '1.4 cm mobile thrombus within the left atrial appendage; INR 1.6', abnormal: true },
    ],
    options: [
      'Defer PMBC immediately (LAA thrombus is an absolute contraindication due to embolic stroke risk), optimise therapeutic warfarin anticoagulation (INR 2.5–3.0) for 2–3 months, and repeat TOE to confirm complete thrombus resolution before proceeding with PMBC (or refer for surgical mitral valve intervention if thrombus persists)',
      'Proceed directly with PMBC tomorrow using a cerebral embolic protection device',
      'Switch from warfarin to apixaban 5 mg twice daily because DOACs dissolve LAA thrombus faster in rheumatic mitral stenosis',
      'Perform immediate transcatheter mitral edge-to-edge repair (M-TEER)',
      'Abandon anticoagulation and refer for percutaneous aortic balloon valvuloplasty',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In symptomatic severe rheumatic mitral stenosis (MVA <=1.5 cm2) with favourable valve anatomy (Wilkins <=8), percutaneous mitral balloon commissurotomy (PMBC) is Class I first-line therapy. HOWEVER, left atrial or left atrial appendage (LAA) thrombus is a STRICT CONTRAINDICATION to PMBC because transseptal guidewire and balloon manipulation can dislodge the thrombus and cause catastrophic embolic stroke. Other major contraindications include MORE THAN MILD (>1+/moderate) mitral regurgitation, severe bicommissural calcification, absence of commissural fusion, and severe concomitant valve/coronary disease requiring surgery. The correct action is to defer PMBC, intensify VKA anticoagulation (note: DOACs are CONTRAINDICATED in moderate-to-severe rheumatic mitral stenosis per INVICTUS!), and repeat TOE after 2–3 months.',
    incorrectOptionExplanations: {
      '1': 'Cerebral protection devices do not make transseptal PMBC safe in the presence of an active LAA thrombus.',
      '2': 'The INVICTUS trial confirmed that VKA (warfarin) is superior to rivaroxaban in rheumatic heart disease-associated AF/mitral stenosis; DOACs are Class III contraindicated in moderate-to-severe rheumatic MS.',
      '3': 'M-TEER treats mitral regurgitation and would critically worsen mitral stenosis.',
      '4': 'The pathology is rheumatic mitral stenosis, not aortic stenosis.',
    },
    pathophysiology:
      'Rheumatic commissural fusion elevates left atrial pressure and promotes LA dilatation and blood stasis, generating LAA thrombi that can embolise during transseptal catheterisation.',
    clinicalReasoning:
      'Remember two paired exam rules for rheumatic MS: (1) Always require VKA (never DOAC) for AF/thrombus in moderate-to-severe rheumatic MS; (2) Always perform TOE immediately before PMBC — LAA thrombus or >mild MR = contraindication to PMBC.',
    clinicalManagementImplications:
      'Maintain strict therapeutic VKA (INR 2.5–3.0), repeat TOE in 2–3 months, and proceed to PMBC only if LAA thrombus completely resolves (otherwise refer for surgical mitral valve replacement/commissurotomy with LAA excision).',
    examinationPearl:
      'PMBC contraindications: LAA thrombus, >mild (moderate/severe) MR, severe bicommissural calcification, or absent commissural fusion. And NEVER use DOACs in moderate-to-severe rheumatic MS (VKA only — INVICTUS).',
    commonExaminationTrap:
      'Switching to a DOAC for LAA thrombus in rheumatic mitral stenosis or proceeding with PMBC despite LAA thrombus.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0222',
    batchId: 'phase-7a-batch-05',
    title: 'Non-contrast CT aortic valve calcium scoring in paradoxical low-flow low-gradient AS',
    category: 'Valvular heart disease',
    subcategory: 'Aortic stenosis — paradoxical low-flow low-gradient evaluation',
    learningObjective: 'Use non-contrast ECG-gated cardiac CT aortic valve calcium (Agatston) sex-specific thresholds to confirm true severe paradoxical low-flow low-gradient aortic stenosis with preserved LVEF.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '79-year-old woman with exertional dyspnoea, long-standing hypertension, small hypertrophied LV, and discordant aortic stenosis gradients on TTE.',
    medicalHistory: 'Hypertension, concentric LVH, preserved LVEF 62%.',
    clinicalExamination: 'BP 134/78 mmHg, HR 68 bpm, late-peaking harsh ejection systolic murmur with soft A2.',
    clinicalVignette:
      'A 79-year-old woman presents with progressive exertional dyspnoea (NYHA class III). After blood pressure is optimised to 134/78 mmHg, transthoracic echocardiography shows concentric LV hypertrophy with a small cavity, LVEF 62%, calculated aortic valve area 0.78 cm2, dimensionless velocity index 0.22, mean transvalvular gradient 31 mmHg (peak velocity 3.5 m/s), and stroke volume index (SVi) 29 mL/m2. LVOT diameter measurement has been verified on 3D imaging. What is the most appropriate next diagnostic test to confirm whether her aortic stenosis is truly severe?',
    investigations: [
      { label: 'Transthoracic echo (normotensive)', value: 'LVEF 62%, AVA 0.78 cm2, mean gradient 31 mmHg, Vmax 3.5 m/s, SVi 29 mL/m2', abnormal: true },
      { label: 'Blood pressure at echo', value: '134/78 mmHg (well controlled)', abnormal: false },
    ],
    options: [
      'Low-dose dobutamine stress echocardiography to test contractile reserve',
      'Non-contrast ECG-gated cardiac CT for aortic valve calcium (Agatston) scoring — where severe AS is likely at >=1,200–1,300 AU in women (very likely >=1,600 AU) and >=2,000 AU in men (very likely >=3,000 AU)',
      'Exercise treadmill stress echocardiography to provoke a gradient >40 mmHg',
      'Cardiac MRI with T2* iron quantification',
      'Routine reassurance because a mean gradient <40 mmHg with preserved LVEF always excludes severe aortic stenosis',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'This patient exhibits classic PARADOXICAL low-flow, low-gradient aortic stenosis (LVEF >=50%, AVA <=1.0 cm2, mean gradient <40 mmHg, SVi <35 mL/m2), typically seen in older women with small concentric hypertrophied ventricles. Unlike classical low-flow low-gradient AS (LVEF <50%), low-dose dobutamine stress echo is generally NOT recommended in small stiff hypertrophied ventricles because it risks dynamic cavity obliteration/LVOTO and yields unreliable flow augmentation. After confirming normotension and accurate LVOT measurement, the 2025 ESC/EACTS VHD Guidelines and 2020 ACC/AHA VHD Guidelines recommend non-contrast ECG-gated cardiac CT aortic valve calcium (AVC) scoring (Class IIa): severe AS is likely at >=1,200–1,300 Agatston units (AU) in women and >=2,000 AU in men (very likely >=1,600 AU in women, >=3,000 AU in men).',
    incorrectOptionExplanations: {
      '0': 'Low-dose dobutamine stress echocardiography is reserved for CLASSICAL low-flow low-gradient AS with REDUCED LVEF (<50%), not small-cavity preserved-EF paradoxical AS.',
      '2': 'Exercise testing is contraindicated in overtly symptomatic (NYHA III) suspected severe aortic stenosis.',
      '3': 'T2* CMR assesses myocardial iron overload, not calcific aortic valve severity.',
      '4': 'A low stroke volume (<35 mL/m2) reduces transvalvular flow and generates a deceptively low gradient (<40 mmHg) despite a critically stenotic valve.',
    },
    pathophysiology:
      'Pronounced concentric LV remodelling, impaired diastolic filling, and arterial stiffening reduce forward stroke volume (SVi <35 mL/m2) despite normal LVEF, lowering the squared velocity-dependent transvalvular gradient.',
    clinicalReasoning:
      'Always differentiate the two low-flow low-gradient AS pathways: (1) LVEF <50% (Classical) -> Low-dose dobutamine stress echo (plus CT AVC if no flow reserve); (2) LVEF >=50% (Paradoxical) -> Control BP, verify LVOT, then Non-contrast CT Aortic Valve Calcium score (Women >=1,200–1,300 AU, Men >=2,000 AU).',
    clinicalManagementImplications:
      'Perform non-contrast cardiac CT AVC scoring; if >=1,200–1,300 AU (confirming true severe AS) in a symptomatic 79-year-old woman, refer to the Heart Team for TAVI.',
    examinationPearl:
      'Paradoxical low-flow low-gradient AS (LVEF >=50%, SVi <35 mL/m2) -> Non-contrast CT Aortic Valve Calcium score (Severe likely: Women >=1,200–1,300 AU, Men >=2,000 AU), NOT dobutamine stress echo.',
    commonExaminationTrap:
      'Ordering low-dose dobutamine stress echo in paradoxical (preserved EF) AS instead of CT aortic valve calcium scoring.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ct', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0223',
    batchId: 'phase-7a-batch-05',
    title: 'Acute severe aortic regurgitation haemodynamics and absolute IABP contraindication',
    category: 'Valvular heart disease',
    subcategory: 'Acute valvular emergencies — acute severe aortic regurgitation',
    learningObjective: 'Recognise the echocardiographic and physical signs of acute severe aortic regurgitation (short PHT <200 ms, premature mitral closure) and why IABP is strictly contraindicated.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '57-year-old man with Staphylococcus aureus aortic valve endocarditis who suddenly develops severe pulmonary oedema and hypotension.',
    medicalHistory: 'Native aortic valve IE on IV antibiotics day 4.',
    clinicalExamination: 'BP 86/54 mmHg (narrow pulse pressure), HR 124 bpm, quiet S1, short soft early diastolic decrescendo murmur, diffuse pulmonary crackles.',
    clinicalVignette:
      'A 57-year-old man on day 4 of intravenous flucloxacillin for native aortic valve endocarditis abruptly develops fulminant pulmonary oedema and cardiogenic shock (BP 86/54 mmHg, HR 124 bpm). Unlike chronic aortic regurgitation, his pulse pressure is narrow and the diastolic murmur is short and soft. Urgent echocardiography shows a torn flail non-coronary aortic cusp, holodiastolic flow reversal in the descending thoracic aorta, an aortic regurgitation pressure half-time (PHT) of 145 ms, and premature diastolic closure of the mitral valve. While arranging immediate emergency cardiac surgery, which temporising intervention is STRICTLY CONTRAINDICATED?',
    investigations: [
      { label: 'Bedside TTE', value: 'Flail aortic cusp, AR PHT 145 ms (<200 ms), premature mitral valve closure, normal-sized LV', abnormal: true },
      { label: 'Vital signs', value: 'BP 86/54 mmHg (narrow pulse pressure), HR 124 bpm, acute pulmonary oedema', abnormal: true },
    ],
    options: [
      'Urgent surgical consultation for immediate emergency aortic valve replacement',
      'Cautious intravenous vasodilator (sodium nitroprusside) if blood pressure tolerates to reduce systemic afterload',
      'Intra-aortic balloon pump (IABP) counterpulsation',
      'Intravenous inotropic support (e.g., dobutamine) to maintain mild tachycardia and shorten diastole',
      'Endotracheal intubation and positive-pressure ventilation for refractory hypoxic pulmonary oedema',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Acute severe aortic regurgitation (from infective endocarditis, Type A dissection, or blunt chest trauma) dumps massive regurgitant volume into a NORMAL-SIZED, NON-COMPLIANT left ventricle. LVEDP skyrockets rapidly, equalling aortic diastolic pressure in mid-diastole (explaining the narrow pulse pressure, short soft diastolic murmur, steep AR PHT <200 ms, and premature mitral valve closure that produces a soft S1). An intra-aortic balloon pump (IABP) inflates during DIASTOLE to boost aortic diastolic pressure — which catastrophically DRIVES EVEN MORE regurgitant blood backwards through the incompetent aortic valve into the LV, causing fatal cardiovascular collapse! Therefore, moderate-to-severe aortic regurgitation is an ABSOLUTE CONTRAINDICATION to IABP (and beta-blockers should also be avoided because slowing heart rate lengthens diastole and worsens regurgitation).',
    incorrectOptionExplanations: {
      '0': 'Immediate emergency cardiac surgery is the definitive life-saving Class I treatment for acute severe AR with heart failure/shock.',
      '1': 'Afterload reduction with nitroprusside (if BP allows) improves forward flow and lowers regurgitant fraction as a bridge to surgery.',
      '3': 'Mild compensatory tachycardia shortens diastolic regurgitant time and helps sustain forward output as a bridge to the operating room.',
      '4': 'Mechanical ventilation stabilises severe hypoxaemic pulmonary oedema en route to emergency surgery.',
    },
    pathophysiology:
      'Diastolic balloon inflation raises proximal aortic root pressure during diastole; across an incompetent aortic valve, this increases the aorta-to-LV diastolic pressure gradient and massively exacerbates regurgitant volume overload.',
    clinicalReasoning:
      'Contrast acute vs chronic severe AR: Chronic AR has wide pulse pressure, long murmur, and massive eccentric LV dilatation; Acute AR has NARROW pulse pressure, short soft murmur, normal LV size, PHT <200 ms, premature MV closure, and ABSOLUTE contraindication to IABP and beta-blockers.',
    clinicalManagementImplications:
      'Mobilise cardiac surgery immediately for emergency AVR; support bridge haemodynamics with inotropes/afterload reduction while strictly avoiding IABP and beta-blockers.',
    examinationPearl:
      'Acute severe AR = normal LV size + narrow pulse pressure + PHT <200 ms + premature mitral valve closure -> IABP (diastolic inflation) and beta-blockers (longer diastole) are STRICTLY CONTRAINDICATED; proceed to emergency AVR.',
    commonExaminationTrap:
      'Inserting an IABP for cardiogenic shock without checking for severe aortic regurgitation on bedside echocardiography.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'cases', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0224',
    batchId: 'phase-7a-batch-05',
    title: 'Post-TAVI antithrombotic therapy in patients without an indication for oral anticoagulation',
    category: 'Valvular heart disease',
    subcategory: 'Transcatheter aortic valve implantation — post-procedural antithrombotic strategy',
    learningObjective: 'Prescribe lifelong single antiplatelet therapy (SAPT) rather than DAPT or routine oral anticoagulation after uncomplicated TAVI in patients with no independent indication for OAC.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '77-year-old man who has just undergone uncomplicated transfemoral balloon-expandable TAVI for severe calcific aortic stenosis.',
    medicalHistory: 'Sinus rhythm (no history of AF or VTE), hypertension, no recent coronary stenting.',
    clinicalExamination: 'BP 128/74 mmHg, HR 70 bpm regular, well-seated valve with mean gradient 8 mmHg and no paravalvular leak.',
    clinicalVignette:
      'A 77-year-old man in sinus rhythm with no recent coronary PCI and no history of atrial fibrillation or venous thromboembolism undergoes an uncomplicated transfemoral TAVI for severe calcific aortic stenosis. Post-procedural echocardiography confirms a well-functioning bioprosthesis (mean gradient 8 mmHg, trace paravalvular leak). What is the most appropriate post-TAVI antithrombotic regimen under the 2025 ESC/EACTS VHD Guidelines?',
    investigations: [
      { label: 'Post-TAVI TTE', value: 'Mean aortic gradient 8 mmHg, trace PVL, LVEF 60%', abnormal: false },
      { label: '12-lead ECG', value: 'Normal sinus rhythm 70 bpm, no conduction block', abnormal: false },
    ],
    options: [
      'Dual antiplatelet therapy (aspirin + clopidogrel) for 12 months followed by aspirin alone',
      'Low-dose rivaroxaban 10 mg daily plus aspirin for 3 months followed by rivaroxaban monotherapy',
      'Warfarin (INR 2.0–3.0) plus aspirin for 6 months to prevent subclinical leaflet thrombosis',
      'Lifelong single antiplatelet therapy (low-dose aspirin 75–100 mg daily alone — Class I, Level A), avoiding routine DAPT or routine oral anticoagulation',
      'No antithrombotic therapy at all because bioprosthetic transcatheter valves require no antiplatelet prophylaxis',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Post-TAVI antithrombotic guidelines underwent a major evidence-based simplification following POPular TAVI (Cohort A) and GALILEO. In POPular TAVI, aspirin monotherapy (SAPT) significantly reduced bleeding (15.1% vs 26.6%) compared with 3 months of aspirin + clopidogrel (DAPT) with NO increase in ischaemic stroke or MI. In GALILEO, routine rivaroxaban in TAVI patients WITHOUT an OAC indication actually INCREASED death, thromboembolic events, and major bleeding (leading to Class III against routine OAC!). Therefore, in TAVI patients without an independent indication for OAC or recent coronary stenting, lifelong SINGLE antiplatelet therapy (SAPT, typically low-dose aspirin) is Class I (Level A). (Conversely, if the patient has an established OAC indication like AF, OAC ALONE without aspirin is Class I per POPular TAVI Cohort B).',
    incorrectOptionExplanations: {
      '0': 'Routine DAPT after uncomplicated TAVI nearly doubles major bleeding without reducing ischaemic complications (POPular TAVI).',
      '1': 'The GALILEO trial was terminated early for harm (higher mortality, thromboembolism, and bleeding with rivaroxaban 10 mg + aspirin); routine OAC without another indication is Class III.',
      '2': 'Routine VKA is unnecessary and increases major bleeding in elderly TAVI recipients without AF or clinical valve thrombosis.',
      '4': 'Lifelong SAPT (Class I) is recommended after TAVI unless contraindicated by prohibitive bleeding.',
    },
    pathophysiology:
      'Elderly TAVI patients carry high bleeding vulnerability (acquired von Willebrand normalisation, frailty, vascular access trauma); excessive antithrombotic intensity increases haemorrhagic mortality without improving valve durability.',
    clinicalReasoning:
      'Remember the clean binary rule for post-TAVI antithrombotics (assuming no recent PCI): (1) No OAC indication -> SAPT alone (Class I); (2) Established OAC indication (e.g., AF) -> OAC alone (Class I, no added aspirin).',
    clinicalManagementImplications:
      'Prescribe low-dose aspirin 75–100 mg once daily lifelong and monitor bioprosthetic gradients clinically and echocardiographically at baseline, 1 year, and annually thereafter.',
    examinationPearl:
      'Uncomplicated TAVI without AF/recent PCI -> Lifelong SAPT (aspirin alone, Class I per POPular TAVI). Routine OAC without an OAC indication is Class III (GALILEO harm).',
    commonExaminationTrap:
      'Prescribing 3–6 months of DAPT or routine rivaroxaban out of habit from earlier TAVI protocols.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0225',
    batchId: 'phase-7a-batch-05',
    title: 'Coronary obstruction risk assessment before valve-in-valve TAVI (VTC distance)',
    category: 'Valvular heart disease',
    subcategory: 'Structural bioprosthetic valve failure — valve-in-valve TAVI planning',
    learningObjective: 'Identify high-risk anatomical predictors of catastrophic coronary ostial obstruction during valve-in-valve TAVI (virtual transcatheter heart valve-to-coronary distance VTC <4 mm, externally mounted leaflets) and select mitigation or surgical redo-SAVR.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '74-year-old woman with severe structural degeneration of a 19 mm externally mounted surgical aortic bioprosthesis implanted 11 years ago.',
    medicalHistory: 'Prior SAVR (19 mm Trifecta bioprosthesis), NYHA class III dyspnoea, intermediate surgical risk (STS 4.2%).',
    clinicalExamination: 'BP 118/72 mmHg, HR 76 bpm, harsh systolic murmur, clear lungs.',
    clinicalVignette:
      'A 74-year-old woman presents with symptomatic severe prosthetic stenosis (mean gradient 48 mmHg, EOA 0.65 cm2) of a 19 mm surgical bioprosthesis with externally mounted leaflets implanted 11 years ago. Pre-procedural ECG-gated cardiac CT for potential valve-in-valve (ViV) TAVI shows shallow narrow sinuses of Valsalva (24 mm), low left main ostium (7 mm), and a virtual transcatheter heart valve-to-coronary (VTC) distance of 2.6 mm to the left main ostium. What is the critical procedural risk highlighted by these CT measurements and the most appropriate Heart Team recommendation?',
    investigations: [
      { label: 'Cardiac CT ViV planning', value: '19 mm externally mounted bioprosthesis, sinus width 24 mm, LM height 7 mm, VTC distance 2.6 mm (<4 mm)', abnormal: true },
      { label: 'Prosthetic TTE', value: 'Severe structural valve degeneration; mean gradient 48 mmHg, EOA 0.65 cm2', abnormal: true },
    ],
    options: [
      'Proceed with routine standard ViV-TAVI without modification because VTC <4 mm improves prosthesis anchoring',
      'Perform balloon aortic valvuloplasty alone because ViV-TAVI is never feasible in bioprostheses',
      'Switch to lifelong high-intensity warfarin to reverse structural leaflet calcification',
      'Abort intervention completely and offer palliative medical care because surgical redo-SAVR is impossible after prior sternotomy',
      'Recognise extreme risk of acute fatal left main coronary obstruction (VTC <4 mm + externally mounted leaflets + narrow sinuses) AND severe patient-prosthesis mismatch (19 mm valve); favour Heart Team surgical redo-SAVR with root enlargement if surgically acceptable, or specialised leaflet-modification (BASILICA) only if prohibitive surgical risk',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'During valve-in-valve (ViV) TAVI, the new transcatheter valve pins the degenerated surgical leaflets permanently open into a cylinder. If the virtual transcatheter valve-to-coronary (VTC) distance on cardiac CT is <4 mm (especially <3 mm) — particularly with externally mounted surgical leaflets (e.g., Trifecta/Mitroflow), stentless valves, or narrow sinuses of Valsalva — the displaced surgical leaflet can seal off the coronary ostium or sinotubular junction, causing catastrophic acute coronary obstruction (>50% mortality). Furthermore, placing a ViV-TAVI inside a very small 19 mm surgical valve risks severe residual patient-prosthesis mismatch. In a 74-year-old at intermediate risk (STS 4.2%), Heart Team surgical redo-SAVR (with aortic root enlargement) is strongly favoured; if prohibitive surgical risk, specialised electrosurgical leaflet laceration (BASILICA) ± bioprosthetic valve fracture is required.',
    incorrectOptionExplanations: {
      '0': 'A VTC <4 mm is the single strongest CT predictor of lethal coronary ostial obstruction during ViV-TAVI.',
      '1': 'Balloon valvuloplasty in a degenerated bioprosthesis risks catastrophic leaflet tearing and acute severe AR.',
      '2': 'Anticoagulation treats bioprosthetic valve thrombosis (HALT), NOT calcific structural leaflet degeneration after 11 years.',
      '3': 'Redo-SAVR is routinely performed with good outcomes in intermediate-risk patients when ViV-TAVI anatomy is unfavourable.',
    },
    pathophysiology:
      'Transcatheter frame expansion pushes the old surgical bioprosthetic leaflets radially outward against narrow sinuses, physically occluding the coronary ostium or sequestrating the sinus of Valsalva.',
    clinicalReasoning:
      'Two key ViV-TAVI Heart Team red flags on CT: (1) VTC <4 mm / narrow sinuses / externally mounted leaflets -> coronary obstruction risk; (2) Small surgical label size (<=21 mm, especially 19 mm) -> severe residual high-gradient patient-prosthesis mismatch.',
    clinicalManagementImplications:
      'Discuss redo-SAVR with root enlargement at the Heart Team; if inoperable, perform ViV-TAVI only at an experienced structural centre with BASILICA leaflet laceration and supra-annular self-expanding valve.',
    examinationPearl:
      'ViV-TAVI CT red flag: VTC distance <4 mm (especially with externally mounted leaflets + narrow sinuses) = high risk of lethal coronary ostial obstruction -> consider redo-SAVR or BASILICA.',
    commonExaminationTrap:
      'Ignoring a VTC <4 mm and 19 mm valve size and proceeding with routine ViV-TAVI.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'scct-2019-tavi-ct-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'echo', 'guidelines'],
  }),
];
