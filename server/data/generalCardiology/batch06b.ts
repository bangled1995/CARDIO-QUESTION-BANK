/**
 * Phase 7A General Cardiology Question Bank — Batch 6B (GC-0264 to GC-0275)
 * Categories: Arrhythmias (4), Electrophysiology and Cardiac Devices (3),
 * Valvular Heart Disease (5).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_06B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0264',
    batchId: 'phase-7a-batch-06',
    title: 'Multifocal atrial tachycardia ECG recognition and COPD-directed management',
    category: 'Arrhythmias',
    subcategory: 'Supraventricular arrhythmias — multifocal atrial tachycardia (MAT)',
    learningObjective: 'Distinguish multifocal atrial tachycardia (>=3 distinct P-wave morphologies with isoelectric baseline and irregular rate >100 bpm) from atrial fibrillation and prioritise treating underlying pulmonary/metabolic triggers over DC cardioversion.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '72-year-old man admitted with an acute infective exacerbation of severe COPD and irregular narrow-complex tachycardia at 134 bpm.',
    medicalHistory: 'GOLD Stage IV COPD on home oxygen and frequent nebulised salbutamol/theophylline; preserved LVEF 58%.',
    clinicalExamination: 'Tachypnoeic (RR 26/min), diffuse expiratory wheeze, SpO2 89% on 2 L O2, BP 126/74 mmHg, HR 134 bpm irregularly irregular.',
    clinicalVignette:
      'A 72-year-old man admitted with an acute exacerbation of severe COPD has an irregularly irregular narrow-complex tachycardia at 134 bpm. Close inspection of the 12-lead ECG rhythm strip shows a distinct visible P wave preceding EVERY QRS complex, an isoelectric baseline between P waves, variable PR and R-R intervals, and FOUR clearly distinct P-wave morphologies within lead II. Serum potassium is 3.1 mmol/L and serum magnesium is 0.58 mmol/L. What is the rhythm diagnosis and most appropriate management?',
    investigations: [
      { label: '12-lead ECG', value: 'Irregularly irregular narrow QRS at 134 bpm with >=3 distinct P-wave morphologies, variable PR intervals, isoelectric baseline', abnormal: true },
      { label: 'Electrolytes & ABG', value: 'K+ 3.1 mmol/L, Mg2+ 0.58 mmol/L, PaO2 58 mmHg, PaCO2 56 mmHg', abnormal: true },
    ],
    options: [
      'Atrial fibrillation; perform immediate synchronised 150 J direct-current cardioversion',
      'Typical cavotricuspid isthmus atrial flutter; refer urgently for emergency catheter ablation',
      'Atrioventricular nodal re-entrant tachycardia; administer rapid intravenous adenosine 12 mg',
      'Multifocal atrial tachycardia (MAT); treat the underlying COPD exacerbation (oxygen, bronchodilator rationalisation, stopping theophylline), replete K+ and Mg2+ (IV magnesium often slows/converts MAT), and use cautious IV/oral verapamil or cardioselective beta-1 blocker (metoprolol) if symptomatic rate control is needed — avoiding DC cardioversion',
      'Digoxin toxicity; load immediately with intravenous digoxin 1,000 micrograms',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Multifocal atrial tachycardia (MAT) is defined by: (1) Heart rate >100 bpm; (2) >=3 DISTINCT P-wave morphologies in the same ECG lead (reflecting multiple ectopic automatic atrial foci); (3) Irregularly irregular R-R and variable PR intervals; and (4) Clear ISOELECTRIC baseline between P waves (distinguishing it from atrial fibrillation, which has NO discrete P waves and an undulating fibrillatory baseline!). MAT is classically triggered by severe acute COPD exacerbations, hypoxia, hypercapnia, right atrial stretch, hypokalaemia/hypomagnesaemia, and beta-agonist/theophylline excess. Because MAT is an AUTOMATIC (non-re-entrant) arrhythmia, direct-current cardioversion and adenosine are INEFFECTIVE (Class III/futile)! Management centres on: (1) Treating the underlying respiratory illness and weaning theophylline/excess beta-agonists; (2) Aggressive IV magnesium and potassium repletion; and (3) Rate control with verapamil/diltiazem or cautious beta-1 selective metoprolol (if LVEF preserved and severe bronchospasm controlled).',
    incorrectOptionExplanations: {
      '0': 'Discrete P waves with >=3 distinct morphologies and an isoelectric baseline exclude AF, and DC cardioversion DOES NOT WORK in automatic rhythms like MAT.',
      '1': 'Atrial flutter shows uniform regular sawtooth flutter waves with zero isoelectric baseline.',
      '2': 'Adenosine is ineffective in MAT and strictly contraindicated in severe bronchospastic COPD.',
      '4': 'Digoxin is ineffective for MAT and carries a high risk of toxicity in hypoxic, hypokalaemic COPD patients.',
    },
    pathophysiology:
      'Hypoxia, acidosis, right atrial pressure overload, and sympathomimetic/theophylline-driven intracellular calcium overload trigger enhanced automaticity and triggered activity simultaneously across multiple ectopic atrial foci.',
    clinicalReasoning:
      'MAT ECG rule: Irregularly irregular + rate >100 + >=3 P-wave shapes + flat baseline = MAT (severe COPD). Never shock MAT — fix hypoxia, stop theophylline, give IV Mg2+/K+, and use verapamil or beta-1 selective metoprolol if needed!',
    clinicalManagementImplications:
      'Optimise COPD oxygen/steroid/antibiotic therapy, discontinue theophylline, infuse IV magnesium sulfate and potassium, and add verapamil/diltiazem if rapid ventricular rate persists.',
    examinationPearl:
      'MAT (>=3 distinct P-wave shapes, irregular rate >100, flat baseline, classic COPD) is an AUTOMATIC rhythm -> DC cardioversion and adenosine DO NOT WORK; treat hypoxia/COPD + replete Mg2+/K+ + verapamil/metoprolol.',
    commonExaminationTrap:
      'Misdiagnosing MAT as atrial fibrillation and attempting futile DC cardioversion or prescribing digoxin.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0265',
    batchId: 'phase-7a-batch-06',
    title: 'Wide-complex tachycardia differentiation using AV dissociation and capture/fusion beats',
    category: 'Arrhythmias',
    subcategory: 'Ventricular tachycardia ECG diagnosis — Brugada and Vereckei criteria',
    learningObjective: 'Diagnose sustained monomorphic ventricular tachycardia from classic 12-lead ECG criteria (AV dissociation, capture/fusion beats, extreme northwest axis, dominant R in aVR, precordial concordance) and avoid calcium channel blockers.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '68-year-old man with prior anterior myocardial infarction presenting with palpitations and mild light-headedness.',
    medicalHistory: 'Prior anterior STEMI 6 years ago (LVEF 36%), no prior bundle branch block on baseline ECG.',
    clinicalExamination: 'Awake and talking, BP 108/68 mmHg, HR 164 bpm regular, intermittent loud cannon A waves in the jugular veins.',
    clinicalVignette:
      'A 68-year-old man with a prior anterior myocardial infarction (LVEF 36%) presents alert with BP 108/68 mmHg and a regular wide-complex tachycardia at 164 bpm (QRS duration 176 ms). His 12-lead ECG shows an extreme "northwest" QRS axis (-130°), positive concordance across all precordial leads V1–V6, an initial dominant R wave in lead aVR, independent P waves marching through at 84 bpm (AV dissociation), and an occasional sudden narrow QRS beat (capture beat). What is the rhythm diagnosis and safe acute management?',
    investigations: [
      { label: '12-lead ECG', value: 'Regular WCT 164 bpm (QRS 176 ms), AV dissociation, capture beats, positive concordance V1–V6, initial R in aVR, axis -130°', abnormal: true },
      { label: 'Clinical status', value: 'Conscious, BP 108/68 mmHg, prior anterior MI (LVEF 36%)', abnormal: true },
    ],
    options: [
      'Supraventricular tachycardia with RBBB aberrancy because the patient is conscious with BP 108/68 mmHg; administer slow IV verapamil 5 mg',
      'Sinus tachycardia with pre-existing LBBB; administer oral beta-blocker and discharge',
      'Atrial flutter with 2:1 conduction; give rapid IV adenosine 18 mg',
      'Accelerated idioventricular rhythm (AIVR); observe without treatment',
      'Sustained monomorphic ventricular tachycardia (diagnostic AV dissociation, capture beats, positive precordial concordance, initial R in aVR, prior MI); treat with synchronised electrical cardioversion under brief sedation (first-line ESC 2022 Class I even if tolerated) or IV procainamide/amiodarone — strictly AVOIDING verapamil/diltiazem',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In a patient with structural heart disease (prior MI), >80–90% of regular wide-complex tachycardias are VENTRICULAR TACHYCARDIA (VT) — and haemodynamic stability NEVER rules out VT! This ECG displays virtually EVERY pathognomonic ECG hallmark of VT: (1) AV dissociation (100% specific for VT; also explains the bedside cannon A waves!); (2) Capture / fusion beats (diagnostic of VT); (3) Positive (or negative) precordial concordance across V1–V6; (4) Extreme "northwest" axis (-90° to ±180°); and (5) Initial dominant R wave in lead aVR (Vereckei Step 1). Under the 2022 ESC VA/SCD Guidelines, synchronised electrical cardioversion (under sedation if low anaesthetic risk) is Class I even for haemodynamically tolerated sustained VT; IV procainamide (Class IIa — preferred over amiodarone when no severe HF/acute MI per PROCAMIO) or IV amiodarone (Class IIb — preferred in severe HFrEF/ischaemia) are pharmacological alternatives. NEVER give IV verapamil/diltiazem for undifferentiated WCT or scar-related VT — it precipitates catastrophic cardiovascular collapse and VF!',
    incorrectOptionExplanations: {
      '0': 'Haemodynamic stability NEVER excludes VT! Giving IV verapamil to a patient with post-MI VT causes lethal hypotension and ventricular fibrillation.',
      '1': 'Rate 164 bpm with AV dissociation and capture beats is VT, not sinus tachycardia.',
      '2': 'Adenosine does not terminate scar-related monomorphic VT.',
      '3': 'AIVR has a slow rate of 60–110 bpm (usually benign reperfusion rhythm), NOT 164 bpm.',
    },
    pathophysiology:
      'Macro-re-entrant activation around surviving myocyte channels within an old anterior infarct scar depolarises the ventricles directly (slow cell-to-cell conduction -> wide QRS 176 ms) completely independent of the sinus node (AV dissociation).',
    clinicalReasoning:
      'Golden board rule: Regular wide-complex tachycardia + prior MI/structural heart disease = VT until proven otherwise, REGARDLESS of normal blood pressure! Never administer verapamil to an undifferentiated WCT.',
    clinicalManagementImplications:
      'Perform sedated synchronised electrical cardioversion (or IV amiodarone given LVEF 36%), correct K+/Mg2+, evaluate for ischaemia, and refer for secondary-prevention ICD + VT ablation evaluation.',
    examinationPearl:
      'AV dissociation, capture/fusion beats, precordial concordance, extreme axis, and initial R in aVR = VT! Haemodynamic stability NEVER rules out VT, and IV verapamil in VT causes lethal collapse.',
    commonExaminationTrap:
      'Assuming a regular wide-complex tachycardia must be SVT with aberrancy because the patient is awake with BP 108/68 mmHg, and giving verapamil.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'cases', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0266',
    batchId: 'phase-7a-batch-06',
    title: 'Typical cavotricuspid isthmus atrial flutter anticoagulation and Class I ablation',
    category: 'Arrhythmias',
    subcategory: 'Atrial flutter — stroke prophylaxis and curative CTI ablation',
    learningObjective: 'Apply identical stroke-risk anticoagulation rules (CHA2DS2-VA) to atrial flutter as atrial fibrillation and offer high-efficacy (>95%) cavotricuspid isthmus catheter ablation as Class I definitive therapy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '66-year-old man with recurrent symptomatic typical counter-clockwise atrial flutter (2:1 AV conduction at 150 bpm) and hypertension + diabetes.',
    medicalHistory: 'Hypertension, type 2 diabetes mellitus (CHA2DS2-VA score = 3), normal LVEF 60%; poor rate control on bisoprolol.',
    clinicalExamination: 'BP 134/82 mmHg, HR 150 bpm regular, clear chest.',
    clinicalVignette:
      'A 66-year-old man with hypertension and diabetes (CHA2DS2-VA score = 3) experiences recurrent symptomatic typical atrial flutter (negative sawtooth flutter waves at 300/min in II, III, aVF and upright in V1, conducting 2:1 at 150 bpm) with difficult rate control despite beta-blocker uptitration. He asks both about definitive rhythm cure and whether he can stop anticoagulation permanently once the atrial flutter is ablated. What is the correct guideline advice?',
    investigations: [
      { label: '12-lead ECG', value: 'Typical counter-clockwise CTI atrial flutter (negative sawtooth F waves in II/III/aVF at 300/min, positive in V1, 2:1 block at 150 bpm)', abnormal: true },
      { label: 'Stroke risk score', value: 'CHA2DS2-VA = 3 (Age 66, HTN, Diabetes)', abnormal: true },
    ],
    options: [
      'Recommend cavotricuspid isthmus (CTI) catheter ablation as Class I first-line definitive rhythm therapy (>95% procedural cure rate) AND continue long-term oral anticoagulation guided strictly by his CHA2DS2-VA score (=3) rather than stopping OAC post-ablation, because patients with typical atrial flutter carry a very high risk of coexisting or future silent atrial fibrillation',
      'Withhold oral anticoagulation because atrial flutter has regular atrial contraction and carries zero stroke risk',
      'Start flecainide monotherapy without any AV nodal blocking drug because flecainide never causes 1:1 atrial flutter conduction',
      'Perform CTI ablation and discontinue oral anticoagulation permanently the day after the procedure regardless of CHA2DS2-VA score',
      'Treat exclusively with digoxin monotherapy because catheter ablation has a <40% success rate in typical atrial flutter',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Typical (counter-clockwise) atrial flutter is a right atrial macro-re-entrant circuit passing through the narrow cavotricuspid isthmus (CTI — between the tricuspid annulus and inferior vena cava). Two vital exam principles govern management: (1) DEFINITIVE RHYTHM CURE: CTI linear radiofrequency catheter ablation achieves a >95% acute and long-term cure rate with minimal procedural risk and is a Class I (Level A/B) first-line option for symptomatic recurrent typical atrial flutter (2019 ESC SVT & 2023 ACC/AHA AF Guidelines); (2) ANTICOAGULATION: Thromboembolic stroke prophylaxis in atrial flutter follows the EXACT SAME CHA2DS2-VA criteria as atrial fibrillation (Class I), AND because 30–50% of patients with isolated typical flutter subsequently develop atrial fibrillation (often asymptomatic!), long-term OAC is CONTINUED after successful ablation in patients with elevated CHA2DS2-VA (>=2)! Also, NEVER give Class IC agents (flecainide/propafenone) without concurrent AV nodal blockade (beta-blocker/verapamil) in atrial flutter, because slowing the flutter cycle from 300 to 200 bpm enables catastrophic 1:1 AV conduction at 200 bpm!',
    incorrectOptionExplanations: {
      '1': 'Atrial flutter carries significant thromboembolic stroke risk and requires identical anticoagulation thresholds to AF.',
      '2': 'Class IC monotherapy without AV nodal blockade is a classic fatal trap — slowing the atrial rate facilitates rapid 1:1 ventricular conduction (often mimicking wide-complex VT).',
      '3': 'Discontinuing OAC after flutter ablation in a patient with CHA2DS2-VA 3 leaves him unprotected against frequent incident silent AF and stroke.',
      '4': 'CTI ablation has >95% success (among the highest cure rates in electrophysiology), whereas digoxin provides poor exertional rate control.',
    },
    pathophysiology:
      'Macro-re-entry travels cranially up the interatrial septum and caudally down the right atrial free wall through the slow-conducting cavotricuspid isthmus; a linear ablation lesion creating bidirectional CTI block permanently interrupts the circuit.',
    clinicalReasoning:
      'Typical atrial flutter 3-point checklist: (1) Classic ECG: negative sawtooth II/III/aVF, positive V1, rate ~150 (2:1); (2) Cure: CTI ablation (Class I, >95% cure); (3) Safety: Anticoagulate identically to AF (continue post-ablation if high CHA2DS2-VA!) and NEVER give flecainide without AV nodal blockade.',
    clinicalManagementImplications:
      'Maintain uninterrupted DOAC therapy (CHA2DS2-VA = 3), refer for elective CTI catheter ablation, and continue long-term OAC with periodic monitoring for future atrial fibrillation.',
    examinationPearl:
      'Typical CTI atrial flutter: >95% cure with CTI ablation (Class I), anticoagulate identically to AF (do NOT stop OAC post-ablation if CHA2DS2-VA >=2 because silent AF frequently emerges), and NEVER give flecainide without AV nodal blockade (1:1 conduction risk).',
    commonExaminationTrap:
      'Stopping anticoagulation permanently after CTI ablation in a high-CHA2DS2-VA patient, or starting flecainide monotherapy without a beta-blocker.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0267',
    batchId: 'phase-7a-batch-06',
    title: 'First-line catheter ablation in symptomatic paroxysmal atrial fibrillation (EARLY-AF)',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation rhythm control — first-line PVI ablation',
    learningObjective: 'Recognise the Class I guideline upgrade recommending catheter ablation (pulmonary vein isolation) as a first-line rhythm-control option before antiarrhythmic drug trial in selected symptomatic paroxysmal AF patients.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '54-year-old previously healthy woman with frequent highly symptomatic episodes of paroxysmal atrial fibrillation (2–3 episodes/month) who has never taken an antiarrhythmic drug.',
    medicalHistory: 'No structural heart disease, normal left atrial volume index (26 mL/m2), LVEF 62%, CHA2DS2-VA = 0.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm in sinus rhythm today, normal examination.',
    clinicalVignette:
      'A 54-year-old woman with structurally normal heart (normal LA volume, LVEF 62%) experiences highly symptomatic paroxysmal atrial fibrillation 2–3 times per month causing severe fatigue and exercise intolerance. She has not yet tried a Class I or Class III antiarrhythmic drug and asks whether she must fail antiarrhythmic medications first before being offered pulmonary vein isolation (PVI) catheter ablation. Under the 2024 ESC AF Guidelines and 2023 ACC/AHA AF Guidelines (incorporating EARLY-AF and STOP-AF First), what is the correct recommendation?',
    investigations: [
      { label: 'Transthoracic echo', value: 'Normal LV/LA size (LAVI 26 mL/m2), LVEF 62%, no structural heart disease', abnormal: false },
      { label: 'Rhythm profile', value: 'Symptomatic recurrent paroxysmal AF (2–3 episodes/month); AAD-naive', abnormal: true },
    ],
    options: [
      'Catheter ablation is strictly contraindicated until a patient fails at least two Class I or III antiarrhythmic drugs including amiodarone',
      'Catheter ablation (pulmonary vein isolation) is recommended as a CLASS I (Level A) FIRST-LINE rhythm-control option within shared decision-making in selected patients with symptomatic paroxysmal AF — superior to antiarrhythmic drugs for preventing AF recurrence and slowing progression to persistent AF (EARLY-AF / STOP-AF First)',
      'AV node ablation followed by permanent pacemaker implantation is Class I first-line therapy in 54-year-old paroxysmal AF patients',
      'First-line catheter ablation cures stroke risk completely so oral anticoagulation is never required even in CHA2DS2-VA >=2 patients',
      'Amiodarone is Class I first-line rhythm control before considering catheter ablation in young structurally normal paroxysmal AF patients',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Both the 2024 ESC Atrial Fibrillation Guidelines and 2023 ACC/AHA Atrial Fibrillation Guidelines upgraded catheter ablation (pulmonary vein isolation — PVI) to a CLASS I (Level A) FIRST-LINE rhythm-control option (within shared decision-making) in symptomatic PAROXYSMAL AF patients (especially younger patients with few comorbidities and minimally remodelled left atria), without requiring prior failure of an antiarrhythmic drug! This upgrade was driven by EARLY-AF (and its 3-year follow-up showing 75% lower progression to persistent AF with initial cryoablation vs AADs), STOP-AF First, and MANTRA-PAF. (Note: For persistent AF, first-line ablation before AADs remains Class IIb in ESC 2024 / Class IIa in select young patients; and amiodarone is reserved as last-resort due to extracardiac organ toxicity in young patients with structurally normal hearts).',
    incorrectOptionExplanations: {
      '0': 'Requiring failure of two drugs (especially amiodarone) is outdated — both 2024 ESC and 2023 ACC/AHA guidelines make first-line PVI ablation Class I in selected symptomatic paroxysmal AF.',
      '2': 'AV node ablation ("pace and ablate") causes lifelong pacemaker dependence and is reserved for elderly refractory rate-control failures, NOT a healthy 54-year-old with paroxysmal AF.',
      '3': 'Post-ablation long-term anticoagulation is ALWAYS governed by CHA2DS2-VA risk score, NOT perceived ablation success (Class I).',
      '4': 'Amiodarone carries high cumulative thyroid, pulmonary, hepatic, and corneal toxicity and is avoided as first-line therapy in young patients with structurally normal hearts.',
    },
    pathophysiology:
      'Over 90% of paroxysmal AF triggers originate from ectopic muscular sleeves inside the four pulmonary veins; early electrical isolation prevents electrical and structural atrial remodelling ("AF begets AF") and markedly reduces progression to persistent AF.',
    clinicalReasoning:
      'Know the 2024 ESC / 2023 ACC/AHA Class I AF ablation indications: (1) First-line in selected symptomatic PAROXYSMAL AF (Class I, Level A); (2) Second-line after AAD failure/intolerance in paroxysmal or persistent AF (Class I, Level A); (3) AF with HFrEF suspected of tachycardia-induced cardiomyopathy / selected HFrEF (CASTLE-AF — Class I/IIa).',
    clinicalManagementImplications:
      'Discuss shared decision-making between first-line PVI catheter ablation (radiofrequency, cryoballoon, or pulsed-field ablation) and Class IC AAD (flecainide + beta-blocker), ensure minimum 3 weeks pre- and 2 months post-ablation peri-procedural OAC, and address modifiable risk factors (weight, BP, alcohol, sleep apnoea).',
    examinationPearl:
      '2024 ESC & 2023 ACC/AHA AF Guidelines: First-line PVI catheter ablation is CLASS I (Level A) in selected symptomatic PAROXYSMAL AF without requiring prior antiarrhythmic drug failure (EARLY-AF).',
    commonExaminationTrap:
      'Insisting a symptomatic young paroxysmal AF patient must fail flecainide or amiodarone before catheter ablation, or choosing amiodarone first-line in a 54-year-old with a normal heart.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-cabana', 'trial-east-afnet-4'],
    relatedModuleLinks: ['trials', 'guidelines', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0268',
    batchId: 'phase-7a-batch-06',
    title: 'Implantable loop recorder indication in recurrent unexplained syncope',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Syncope diagnostic evaluation — prolonged ambulatory rhythm monitoring',
    learningObjective: 'Select an implantable loop recorder (ILR) as Class I diagnostic evaluation for infrequent recurrent unexplained syncope after negative non-invasive cardiac workup, rather than repeating short 24-hour Holter monitors.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old woman with three sudden unexplained syncopal episodes over the past 10 months resulting in facial bruising, with no prodrome.',
    medicalHistory: 'Mild hypertension; no known coronary disease or structural heart disease.',
    clinicalExamination: 'BP 128/76 mmHg (no orthostatic drop), HR 66 bpm, normal heart sounds, normal neurological exam.',
    clinicalVignette:
      'A 64-year-old woman has experienced three abrupt, unheralded episodes of loss of consciousness over 10 months without vasovagal prodrome, causing a nasal fracture on the most recent fall. Her 12-lead ECG (normal PR/QRS/QT), transthoracic echocardiogram (LVEF 62%, no valve disease), orthostatic vitals, carotid sinus massage, and a 72-hour Holter monitor are all completely normal. Because episodes occur only every 3–4 months, what is the Class I next diagnostic investigation under the 2018 ESC Syncope Guidelines?',
    investigations: [
      { label: 'Initial syncope workup', value: 'Normal 12-lead ECG, normal TTE (LVEF 62%), normal orthostatic BP, negative CSM, normal 72-h Holter', abnormal: false },
      { label: 'Event frequency', value: '3 abrupt unheralded traumatic syncopal episodes over 10 months (every 3–4 months)', abnormal: true },
    ],
    options: [
      'Repeat a 24-hour Holter monitor every month for a year',
      'Perform routine brain MRI, carotid Doppler ultrasound, and EEG because syncope is primarily neurological',
      'Implant a subcutaneous implantable loop recorder (ILR — Class I, Level A) for continuous multi-year ECG symptom-rhythm correlation',
      'Implant a dual-chamber permanent pacemaker empirically without documenting any bradyarrhythmia',
      'Start empirical oral amiodarone without establishing a rhythm diagnosis',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'The diagnostic yield of ECG monitoring depends strictly on EVENT FREQUENCY: 24–72 hour Holter monitors have <5% yield when syncope occurs only every few months! Under the 2018 ESC Guidelines for the Diagnosis and Management of Syncope, an IMPLANTABLE LOOP RECORDER (ILR — battery life 3–4 years) carries a CLASS I (Level A) recommendation in patients with recurrent unexplained syncope at high risk (unheralded, traumatic, no prodrome) or recurrent uncertain syncope when comprehensive initial evaluation (ECG, TTE, orthostatics, CSM) fails to reveal a cause and there is no immediate indication for ICD or pacemaker. Achieving definitive ECG symptom-rhythm correlation guides targeted therapy (e.g., pacemaker ONLY if paroxysmal AV block or asystolic pause is documented).',
    incorrectOptionExplanations: {
      '0': 'Repeating 24-hour Holters has dismal diagnostic yield (<2–5%) when syncope occurs once every 3–4 months.',
      '1': 'In true transient global cerebral hypoperfusion (syncope) without focal neurological deficits or seizure features, routine brain MRI, EEG, and carotid duplex are Class III (NOT recommended — near-zero yield).',
      '3': 'Empirical pacing without documented bradycardia or bifascicular block/HV prolongation is inappropriate (Class III).',
      '4': 'Empirical amiodarone without documented arrhythmia risks severe toxicity and can actually worsen occult sinus node/AV block.',
    },
    pathophysiology:
      'Infrequent paroxysmal complete AV block, sinus arrest, or paroxysmal ventricular arrhythmias appear completely normal between attacks; continuous subcutaneous multi-year monitoring captures the exact rhythm during spontaneous syncope.',
    clinicalReasoning:
      'Match syncope monitor to episode frequency: Daily -> 24–48 h Holter; Weekly -> 7–14 day ECG patch / external loop recorder; Monthly or rarer (unexplained/traumatic) -> Implantable Loop Recorder (Class I, Level A)! Never order routine head CT/MRI/carotid duplex/EEG in uncomplicated syncope (Class III).',
    clinicalManagementImplications:
      'Implant an ILR with remote home-monitoring alerts, advise temporary driving restrictions per local transport authority regulations for unexplained syncope, and review immediately upon any symptom transmission.',
    examinationPearl:
      'Infrequent recurrent unexplained/traumatic syncope with normal ECG, TTE, and short Holter -> Implantable Loop Recorder (ILR, Class I, Level A). Avoid low-yield brain MRI/EEG/carotid duplex (Class III).',
    commonExaminationTrap:
      'Ordering brain MRI/carotid ultrasound or repeating a 24-hour Holter monitor for syncope occurring every 3–4 months.',
    guidelineIds: [
      { id: 'esc-2018-syncope', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-hrs-2017-syncope', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0269',
    batchId: 'phase-7a-batch-06',
    title: 'Carotid sinus syndrome diagnostic criteria and dual-chamber pacing indication',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Reflex syncope — cardioinhibitory carotid sinus syndrome',
    learningObjective: 'Distinguish asymptomatic carotid sinus hypersensitivity from true carotid sinus syndrome (reproduction of spontaneous syncope with >=3-second ventricular pause) and apply dual-chamber pacing criteria.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old man presenting with recurrent sudden syncope triggered while shaving or turning his head in a tight shirt collar.',
    medicalHistory: 'Hypertension; no history of TIA, stroke, or carotid bruit.',
    clinicalExamination: 'BP 134/78 mmHg, HR 64 bpm, no carotid bruits, normal cardiac and neurological exam.',
    clinicalVignette:
      'A 74-year-old man experiences recurrent sudden unheralded syncope while shaving or turning his neck. Carotid bruits and prior TIA/stroke are absent. Under continuous ECG and beat-to-beat blood pressure monitoring, gentle right carotid sinus massage for 5 seconds reproduces his exact spontaneous syncope alongside a 4.6-second ventricular asystolic pause without a primary isolated vasodepressor drop. According to the 2018 ESC Syncope and 2021 ESC Pacing Guidelines, what is the diagnosis and preferred definitive therapy?',
    investigations: [
      { label: 'Carotid sinus massage', value: '4.6-second ventricular asystolic pause (>=3 s) with exact reproduction of spontaneous syncope', abnormal: true },
      { label: 'Vascular safety screen', value: 'No carotid bruit, no TIA/stroke within past 3 months', abnormal: false },
    ],
    options: [
      'Asymptomatic carotid sinus hypersensitivity; reassure only and avoid pacing',
      'Vasodepressor reflex syncope; implant a single-chamber VVI pacemaker',
      'Severe carotid artery stenosis; perform urgent carotid endarterectomy',
      'Cardioinhibitory carotid sinus syndrome (asystole >=3 s reproducing spontaneous syncope in a patient >40 years with recurrent unpredictable syncope); implant a dual-chamber (DDD) permanent pacemaker (Class I, Level A)',
      'Start oral midodrine alone and avoid pacemaker implantation permanently',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Carotid sinus massage (CSM — performed strictly in patients >40 years WITHOUT TIA/stroke in the past 3 months and WITHOUT clinically significant carotid stenosis/bruit) distinguishes two distinct entities: (1) Asymptomatic carotid sinus HYPERSENSITIVITY (pause >=3 s or SBP fall >=50 mmHg WITHOUT reproducing symptoms -> common in elderly, NO pacing!); versus (2) CAROTID SINUS SYNDROME (pause >=3 s and/or SBP drop >=50 mmHg WITH EXACT REPRODUCTION of spontaneous syncope!). In patients >40 years with severe, recurrent, unpredictable syncope and documented CARDIOINHIBITORY carotid sinus syndrome (asystolic pause >=3 s), dual-chamber (DDD) cardiac pacing carries a CLASS I (Level A) recommendation in the 2021 ESC Pacing Guidelines (dual-chamber DDD is preferred over VVI to preserve AV synchrony and prevent pacemaker syndrome/vasodepressor drop).',
    incorrectOptionExplanations: {
      '0': 'Because his exact spontaneous syncope was REPRODUCED during the 4.6-second pause, this is true Carotid Sinus Syndrome (NOT asymptomatic hypersensitivity).',
      '1': 'Single-chamber VVI pacing loses AV synchrony and frequently worsens hypotension ("pacemaker syndrome") in reflex syncope; DDD pacing is preferred.',
      '2': 'Carotid sinus syndrome is a hyperactive baroreceptor reflex, not ischaemic carotid thromboembolism.',
      '4': 'Midodrine has limited efficacy for severe recurrent asystolic pauses of 4.6 seconds; DDD pacing dramatically reduces recurrent traumatic syncope.',
    },
    pathophysiology:
      'Mechanical stretching of hypersensitive carotid sinus baroreceptors sends exaggerated glossopharyngeal afferent signals to the medullary nucleus tractus solitarius, triggering intense vagal efferent sinus arrest/AV block.',
    clinicalReasoning:
      'Two strict rules for Carotid Sinus Syndrome: (1) Diagnosis requires BOTH a pause >=3 s (or SBP drop >=50 mmHg) AND reproduction of spontaneous syncope; (2) Only perform CSM if NO stroke/TIA in last 3 months and NO carotid bruit/high-grade stenosis -> treat cardioinhibitory CSS (>40 yrs, recurrent syncope) with DDD pacing (Class I)!',
    clinicalManagementImplications:
      'Implant a dual-chamber DDD pacemaker (often with rate-drop response programming) and advise avoiding tight collars and abrupt neck compression.',
    examinationPearl:
      'Carotid Sinus Syndrome requires >=3 s pause + EXACT symptom reproduction (not asymptomatic pause alone!). Cardioinhibitory CSS (>40 yrs, recurrent syncope) -> Dual-chamber DDD pacemaker (Class I, Level A).',
    commonExaminationTrap:
      'Implanting a pacemaker for asymptomatic carotid sinus hypersensitivity, or choosing VVI instead of DDD pacing.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2018-syncope', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0270',
    batchId: 'phase-7a-batch-06',
    title: 'Physiological pacing (CRT or LBBAP) for AV block with mildly reduced LVEF (BLOCK-HF)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Cardiac physiologic pacing — biventricular CRT and conduction system pacing',
    learningObjective: 'Recommend physiological pacing (biventricular CRT [Class I] or left bundle branch area pacing [Class IIa]) rather than conventional right ventricular apical pacing in patients with high-grade AV block and LVEF 36–50% anticipating >20–40% ventricular pacing.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '69-year-old man with newly diagnosed complete atrioventricular block and mildly reduced LVEF (42%) requiring permanent pacing (>95% expected ventricular pacing burden).',
    medicalHistory: 'Hypertension, mild non-ischaemic LV systolic dysfunction (LVEF 42%, NYHA class II); no prior sustained ventricular arrhythmias.',
    clinicalExamination: 'BP 118/72 mmHg, HR 38 bpm escape rhythm, mild bibasal crackles.',
    clinicalVignette:
      'A 69-year-old man presents with complete atrioventricular block (escape rate 38 bpm) and will require near-100% ventricular pacing. Echocardiography reveals mildly reduced left ventricular systolic function with LVEF 42% (mildly dilated LV, NYHA class II). Based on the BLOCK-HF trial, 2021 ESC Pacing Guidelines, and 2023 HRS Physiologic Pacing Guidelines, which permanent pacing strategy is MOST APPROPRIATE?',
    investigations: [
      { label: '12-lead ECG', value: 'Complete (3rd-degree) AV block with escape rate 38 bpm (>95% anticipated pacing)', abnormal: true },
      { label: 'Transthoracic echo', value: 'LVEF 42% (mildly reduced), mild LV dilatation', abnormal: true },
    ],
    options: [
      'Standard dual-chamber right ventricular apical DDD pacemaker because LVEF is >35%',
      'Single-chamber leadless VVIR pacemaker placed at the right ventricular apex',
      'Subcutaneous ICD without pacing capability',
      'Temporary transvenous pacing indefinitely until LVEF recovers above 50%',
      'Cardiac physiologic pacing — upfront biventricular CRT (Class I in 2021 ESC Pacing for AV block with HFrEF <=40% / Class IIa in 2023 HRS for LVEF 36–50% with substantial anticipated pacing >20–40%, per BLOCK-HF) OR conduction system pacing (left bundle branch area pacing [LBBAP] / His-bundle pacing, Class IIa) — to prevent RV pacing-induced dyssynchrony and heart failure progression',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Chronic right ventricular (RV) apical pacing forces slow, dyssynchronous LBBB-like electrical activation across the left ventricle, markedly accelerating heart failure hospitalisation and death in patients who ALREADY have impaired systolic function (LVEF <=50%). In the landmark BLOCK-HF trial (NEJM 2013, patients with AV block and LVEF <=50%), upfront biventricular CRT reduced the composite of all-cause death, urgent HF care, and >=15% LVESVI increase by 26% (HR 0.74) compared with conventional RV pacing! Consequently, the 2021 ESC Pacing Guidelines assign Class I (Level A) to CRT over RV pacing in HFrEF (LVEF <=40%) needing high-burden pacing, and the 2023 HRS/APHRS/LAHRS Cardiac Physiologic Pacing Guidelines recommend cardiac physiologic pacing — either biventricular CRT (Class IIa, Level B-R) OR conduction system pacing (left bundle branch area pacing [LBBAP] / His-bundle pacing, Class IIa, Level C-LD) — in patients with LVEF 36–50% anticipating substantial (>20–40%) ventricular pacing!',
    incorrectOptionExplanations: {
      '0': 'Standard RV apical pacing in a patient with LVEF 42% and 100% pacing dependence induces severe dyssynchrony and accelerates overt HFrEF (BLOCK-HF).',
      '1': 'RV apical leadless VVIR pacing sacrifices BOTH AV synchrony AND ventricular synchrony in a patient with LVEF 42%.',
      '2': 'S-ICD cannot pace bradycardia/complete heart block.',
      '3': 'Permanent complete AV block requires permanent physiologic device implantation, not indefinite temporary wire risk.',
    },
    pathophysiology:
      'Conventional RV apical pacing delays lateral LV free-wall activation, creating mechanical dyssynchrony, functional mitral regurgitation, and adverse remodelling; biventricular CRT or direct capture of the native left bundle branch (LBBAP) preserves narrow, physiological synchronous LV activation.',
    clinicalReasoning:
      'Know the LVEF cut-offs for AV block requiring substantial ventricular pacing (>20–40%): (1) LVEF <=35–40% -> CRT is Class I (ESC 2021 / HRS 2023); (2) LVEF 36–50% -> Cardiac physiologic pacing (BiV CRT or LBBAP/His pacing) is Class IIa (BLOCK-HF / 2023 HRS); (3) LVEF >50% -> Standard DDD or LBBAP.',
    clinicalManagementImplications:
      'Implant a biventricular CRT-P or conduction-system LBBAP dual-chamber pacemaker, initiate HFmrEF GDMT (SGLT2i, beta-blocker once paced, ARNI/ACEi, MRA), and monitor LVEF at 6 months.',
    examinationPearl:
      'Complete AV block + LVEF <=50% (especially 36–50% with >20–40% pacing) -> DO NOT place a standard RV apical pacemaker! Use physiologic pacing: BiV CRT (BLOCK-HF) or Left Bundle Branch Area Pacing (2023 HRS Class IIa).',
    commonExaminationTrap:
      'Assuming CRT/physiologic pacing only applies when LVEF <=35% and implanting a standard RV apical pacemaker in complete heart block with LVEF 42%.',
    guidelineIds: [
      { id: 'hrs-2023-physiologic-pacing', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-block-hf'],
    relatedModuleLinks: ['ecg', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0271',
    batchId: 'phase-7a-batch-06',
    title: 'Physical examination severity signs and Gallavardin phenomenon in severe AS',
    category: 'Valvular heart disease',
    subcategory: 'Aortic stenosis — classic physical examination severity markers',
    learningObjective: 'Recognise physical exam predictors of severe aortic stenosis (delayed slow-rising pulse, late-peaking murmur, soft/single S2) and distinguish the apical musical Gallavardin radiation from mitral regurgitation.',
    difficulty: 'Foundation',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 75,
    patientDemographics: '77-year-old man presenting with exertional presyncope and a systolic murmur heard both at the right upper sternal border and cardiac apex.',
    medicalHistory: 'Hypertension, hyperlipidaemia; no known mitral valve disease.',
    clinicalExamination: 'BP 118/78 mmHg, slow-rising delayed carotid pulse (pulsus parvus et tardus), absent/inaudible A2 component of S2, harsh late-peaking ejection systolic murmur at RUSB radiating to carotids, plus a higher-pitched musical systolic murmur at the apex that does NOT radiate to the axilla and increases markedly on the beat following a premature ventricular contraction.',
    clinicalVignette:
      'A 77-year-old man with exertional presyncope has a slow-rising delayed carotid upstroke (pulsus parvus et tardus), an inaudible A2 component of S2, a harsh late-peaking systolic murmur at the right upper sternal border, AND a separate-sounding high-pitched musical systolic murmur at the cardiac apex that does not radiate to the axilla. On auscultation, the apical musical murmur becomes distinctly LOUDER on the beat immediately following a premature ventricular contraction (post-extrasystolic pause). Which physical sign best explains this apical murmur and which finding is the strongest bedside marker of SEVERE aortic stenosis?',
    investigations: [
      { label: 'Bedside examination', value: 'Pulsus parvus et tardus, absent A2, late-peaking RUSB murmur, apical musical murmur louder after PVC pause', abnormal: true },
    ],
    options: [
      'Gallavardin phenomenon (high-frequency musical radiation of calcific aortic stenosis to the apex, distinguished from MR by post-PVC augmentation), with delayed carotid upstroke (pulsus parvus et tardus), late-peaking murmur, and soft/absent A2 serving as the strongest bedside indicators of severe AS',
      'Concomitant severe organic mitral regurgitation, because aortic stenosis murmurs never radiate to the apex and never augment after a PVC pause',
      'Mild innocent aortic sclerosis, because a loud murmur intensity alone guarantees severe stenosis whereas an absent A2 excludes it',
      'Hypertrophic obstructive cardiomyopathy, because HOCM causes pulsus parvus et tardus and absent A2',
      'Severe chronic aortic regurgitation, because chronic AR produces a narrow pulse pressure and slow-rising carotid pulse',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In older adults with heavily calcified aortic valves, the high-frequency periodic vibrations of the stenotic cusps often radiate selectively downward to the cardiac apex as a high-pitched musical/cooing systolic murmur — the GALLAVARDIN PHENOMENON — frequently misdiagnosed as mitral regurgitation! Two dynamic bedside clues distinguish Gallavardin AS radiation from true MR: (1) Post-PVC pause (longer diastolic filling -> greater LV stroke volume -> AS murmur gets LOUDER on the post-PVC beat, whereas MR intensity stays UNCHANGED!); (2) Handgrip (increases SVR -> MR gets LOUDER, whereas AS gets SOFTER!). Furthermore, remember that murmur LOUDNESS does NOT reliably correlate with AS severity (a failing low-output LV with critical AS can have a quiet grade 2/6 murmur!); the three strongest bedside signs of SEVERE AS are: (1) Pulsus parvus et tardus (delayed weak carotid upstroke), (2) LATE-PEAKING systolic murmur, and (3) Soft/absent A2 (single or paradoxically split S2).',
    incorrectOptionExplanations: {
      '1': 'True MR intensity remains CONSTANT after a PVC pause (whereas AS/Gallavardin murmur augments markedly after a post-PVC pause) and MR typically radiates to the axilla.',
      '2': 'Murmur loudness is an unreliable severity marker (low-flow critical AS is soft!), whereas absent A2 and late peaking strongly signify severe AS.',
      '3': 'HOCM produces a BRISK bifid ("spike-and-dome") carotid pulse and preserved A2, the exact opposite of pulsus parvus et tardus.',
      '4': 'Chronic AR produces a WIDE pulse pressure and brisk collapsing ("water-hammer" Corrigan) pulse.',
    },
    pathophysiology:
      'High-frequency vibrations from stiff calcific aortic cusps transmit selectively through solid myocardial/annular tissue toward the apex, while prolonged systolic ejection delays both the peak murmur intensity and the carotid upstroke.',
    clinicalReasoning:
      'Bedside dynamic auscultation triad for AS vs MR: Post-PVC beat -> AS LOUDER, MR UNCHANGED; Handgrip (high afterload) -> MR LOUDER, AS SOFTER; Severity of AS = Late peak + Absent A2 + Pulsus parvus et tardus (NOT loudness!).',
    clinicalManagementImplications:
      'Obtain prompt comprehensive transthoracic echocardiography to quantify AVA, Vmax, mean gradient, and LVEF, and refer to the Heart Team for symptomatic severe AS.',
    examinationPearl:
      'Gallavardin phenomenon = high-pitched musical apical radiation of calcific AS mimicking MR -> gets LOUDER after a PVC pause (MR stays unchanged). Strongest bedside signs of severe AS: delayed carotid upstroke, late-peaking murmur, soft/absent A2.',
    commonExaminationTrap:
      'Assuming a soft murmur rules out severe AS, or diagnosing separate MR from the apical Gallavardin murmur.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0272',
    batchId: 'phase-7a-batch-06',
    title: 'Degenerative calcific mitral stenosis from severe mitral annular calcification (MAC)',
    category: 'Valvular heart disease',
    subcategory: 'Non-rheumatic mitral stenosis — severe MAC management and PMBC contraindication',
    learningObjective: 'Distinguish degenerative calcific mitral stenosis (MAC) from rheumatic mitral stenosis, recognise why PMBC is contraindicated (no commissural fusion), and prioritise medical rate/volume control with cautious Heart Team evaluation.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '81-year-old woman on chronic dialysis with exertional dyspnoea, circumferential severe mitral annular calcification (MAC), and a mean transmitral gradient of 11 mmHg.',
    medicalHistory: 'End-stage kidney disease on haemodialysis, hypertension, diabetes, high surgical risk (STS 11%); no history of rheumatic fever.',
    clinicalExamination: 'BP 144/78 mmHg, HR 92 bpm, mild bibasal crackles, soft mid-diastolic murmur without an opening snap.',
    clinicalVignette:
      'An 81-year-old woman on haemodialysis (STS surgical mortality risk 11%) presents with exertional dyspnoea. Echocardiography reveals extensive circumferential horseshoe-shaped mitral annular calcification (MAC) extending into the base of both mitral leaflets with a mean transmitral gradient of 11 mmHg at HR 92 bpm, mobile thin leaflet tips, NO commissural fusion, and mild mitral regurgitation. Which interventional procedure is INEFFECTIVE and CONTRAINDICATED in degenerative calcific MAC mitral stenosis, and what is the primary first-line management strategy?',
    investigations: [
      { label: 'Transthoracic echo', value: 'Severe circumferential MAC extending into leaflet bases, mean MV gradient 11 mmHg at HR 92 bpm, NO commissural fusion, mobile leaflet tips', abnormal: true },
      { label: 'Surgical risk', value: 'STS predicted mortality 11% (high/prohibitive risk)', abnormal: true },
    ],
    options: [
      'Perform urgent percutaneous mitral balloon commissurotomy (PMBC) to split the calcified annulus',
      'Percutaneous mitral balloon commissurotomy (PMBC) is CONTRAINDICATED/ineffective because degenerative MAC lacks commissural fusion (ballooning risks catastrophic annular rupture/severe MR); manage first-line medically with heart-rate slowing (beta-blocker/ivabradine to prolong diastolic filling) and meticulous volume control, reserving surgical or transcatheter valve-in-MAC intervention strictly for refractory NYHA III–IV symptoms at highly experienced Heart Valve Centres after cardiac CT LVOT neo-tract screening',
      'Perform immediate surgical decalcification and mechanical MVR as a low-risk Class I procedure',
      'Perform transcatheter mitral edge-to-edge repair (M-TEER) to widen the mitral orifice',
      'Start high-dose vitamin K antagonist anticoagulation to decalcify the mitral annulus',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Degenerative calcific mitral stenosis caused by severe MITRAL ANNULAR CALCIFICATION (MAC — common in elderly, CKD/dialysis, and prior chest radiation patients) is pathophysiologically completely distinct from rheumatic mitral stenosis: calcification narrows the mitral ANNULUS and stiffens the leaflet BASES while sparing the leaflet tips, with ZERO COMMISSURAL FUSION! Consequently: (1) Percutaneous mitral balloon commissurotomy (PMBC) DOES NOT WORK and is DANGEROUS (causes lethal annular/leaflet tearing and torrential MR); (2) Both surgical MVR (risk of fatal atrioventricular groove disruption during decalcification) and transcatheter Valve-in-MAC (high risk of catastrophic LVOT obstruction by the displaced anterior mitral leaflet and paravalvular leak) carry very high procedural mortality (>15–25%)! Therefore, under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, conservative MEDICAL MANAGEMENT (heart rate reduction with beta-blockers/non-DHP CCBs to lengthen diastole and cut the squared transmitral gradient + careful diuresis/ultrafiltration) is the cornerstone first-line strategy, reserving intervention only for severely symptomatic refractory patients at specialised centres with cardiac CT neo-LVOT modelling.',
    incorrectOptionExplanations: {
      '0': 'PMBC works solely by splitting fused rheumatic commissures; in calcific MAC with zero commissural fusion, balloon dilation causes catastrophic rupture and severe MR.',
      '2': 'Surgical MVR in circumferential severe MAC carries very high perioperative mortality (AV groove rupture, circumflex injury), especially with STS 11% on dialysis.',
      '3': 'M-TEER clips leaflets together, critically WORSENING mitral stenosis.',
      '4': 'Warfarin actually accelerates vascular/valvular calcification (via Matrix Gla Protein inhibition) and never decalcifies MAC.',
    },
    pathophysiology:
      'Dystrophic calcium-phosphate deposition in the fibrous mitral annulus narrows the diastolic inflow orifice from the base inward without fusing commissural margins; because transmitral gradient scales with the square of flow rate, slowing heart rate dramatically lowers LA pressure.',
    clinicalReasoning:
      'Rheumatic MS vs Calcific MAC MS: Rheumatic = leaflet tips thickened/doming ("hockey-stick") + COMMISSURAL FUSION -> PMBC is Class I; Calcific MAC = annular/basal calcium + mobile tips + NO commissural fusion -> PMBC is CONTRAINDICATED -> medical rate/volume control first!',
    clinicalManagementImplications:
      'Slow resting heart rate toward 60–65 bpm with a beta-blocker, optimise dialysis dry weight, and refer to an expert Structural Heart Valve Centre for CT neo-LVOT evaluation only if severe NYHA III–IV symptoms persist despite optimal medical therapy.',
    examinationPearl:
      'Severe calcific MAC mitral stenosis has NO commissural fusion -> PMBC is CONTRAINDICATED (annular rupture/severe MR)! First-line therapy = medical heart-rate slowing (lengthens diastole) + volume optimisation.',
    commonExaminationTrap:
      'Referring degenerative calcific MAC mitral stenosis for percutaneous balloon commissurotomy (PMBC) as if it were rheumatic MS.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' },
    ],
    relatedModuleLinks: ['echo', 'ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0273',
    batchId: 'phase-7a-batch-06',
    title: 'Clinical bioprosthetic valve thrombosis (HALT/RELM) diagnosis on 4D CT and VKA therapy',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic valve dysfunction — bioprosthetic leaflet thrombosis vs degeneration',
    learningObjective: 'Diagnose bioprosthetic valve thrombosis by rapid early gradient rise plus 4D cardiac CT HALT/RELM findings and treat first-line with VKA anticoagulation rather than immediate redo surgery.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '74-year-old man presenting 9 months after uncomplicated surgical aortic bioprosthetic replacement with progressive dyspnoea and a steep jump in prosthetic valve gradient.',
    medicalHistory: 'Bioprosthetic SAVR 9 months ago (baseline post-op mean gradient 10 mmHg), currently taking aspirin 75 mg daily only; afebrile, negative inflammatory markers and blood cultures.',
    clinicalExamination: 'BP 126/74 mmHg, HR 76 bpm, afebrile, new loud systolic murmur, clear lungs.',
    clinicalVignette:
      'Nine months after uncomplicated surgical aortic bioprosthetic valve replacement (post-operative baseline mean gradient 10 mmHg), a 74-year-old afebrile man taking aspirin alone develops NYHA class II–III dyspnoea. Repeat echocardiography shows a sharp rise in mean transprosthetic gradient from 10 mmHg to 34 mmHg (increase of 24 mmHg) with thickened, poorly mobile cusps. Three sets of blood cultures and CRP are completely normal. High-resolution 4D ECG-gated cardiac CT demonstrates classic hypo-attenuated leaflet thickening (HALT) involving two cusps with reduced leaflet motion (RELM) and NO calcification. What is the most appropriate first-line treatment?',
    investigations: [
      { label: 'Serial TTE', value: 'Mean aortic bioprosthetic gradient jumped from 10 to 34 mmHg within 9 months; thickened restricted cusps', abnormal: true },
      { label: '4D Cardiac CT & Cultures', value: 'HALT + RELM on two cusps, zero calcification; 3x blood cultures and CRP negative', abnormal: true },
    ],
    options: [
      'Perform immediate emergency redo surgical aortic valve replacement tomorrow morning',
      'Treat empirically with 6 weeks of intravenous vancomycin and gentamicin for culture-negative endocarditis',
      'Initiate therapeutic vitamin K antagonist (warfarin, target INR 2.0–3.0) — or UFH/VKA — as first-line therapy for clinical bioprosthetic valve thrombosis (Class I, Level B/C), which resolves thrombus and normalises transvalvular gradients in >80% of haemodynamically stable patients within 1–3 months',
      'Perform immediate percutaneous balloon valvuloplasty of the bioprosthesis',
      'Reassure and observe without therapy because bioprosthetic valve thrombosis never requires anticoagulation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A rapid early rise in bioprosthetic mean gradient (>10–20 mmHg within the first 1–2 years post-implantation, far too early for calcific structural degeneration!) with thickened restricted leaflets and negative infective workup strongly indicates CLINICAL BIOPROSTHETIC VALVE THROMBOSIS. High-resolution 4D cardiac CT is the gold-standard confirmatory test showing Hypo-Attenuated Leaflet Thickening (HALT) and Reduced Leaflet Motion (RELM). Crucially, unlike irreversible calcific structural degeneration, clinical bioprosthetic valve thrombosis is REVERSIBLE with ANTICOAGULATION! Both the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines issue a CLASS I recommendation to treat haemodynamically stable clinical bioprosthetic valve thrombosis first-line with VKA (warfarin, INR 2.0–3.0 — or UFH/LMWH bridge -> VKA; note VKA has the strongest evidence over DOACs here), which restores normal leaflet mobility and gradients in >80–85% of cases on repeat TTE/4D CT at 1–3 months, sparing the patient high-risk redo surgery!',
    incorrectOptionExplanations: {
      '0': 'Immediate redo surgery is unnecessary in a haemodynamically stable patient when VKA anticoagulation dissolves bioprosthetic leaflet thrombus in >80% of cases (surgery/fibrinolysis is reserved for cardiogenic shock or VKA failure).',
      '1': 'Afebrile presentation, normal CRP, negative blood cultures, and smooth HALT without vegetations/abscess point to valve thrombosis, not endocarditis.',
      '3': 'Balloon valvuloplasty on a thrombosed bioprosthesis causes catastrophic cerebral thromboembolism and leaflet tearing.',
      '4': 'While asymptomatic SUBCLINICAL HALT with normal gradients does not mandate routine OAC, CLINICAL symptomatic valve thrombosis with a 24 mmHg gradient jump mandates therapeutic VKA anticoagulation (Class I).',
    },
    pathophysiology:
      'Local flow stasis in the neo-sinuses behind bioprosthetic cusps promotes fibrin-rich leaflet thrombosis (HALT), restricting systolic leaflet excursion (RELM) and elevating transprosthetic gradients; therapeutic VKA halts fibrin propagation and enables endogenous fibrinolysis.',
    clinicalReasoning:
      'Always differentiate early (<2 yr) rapid bioprosthetic gradient rise (Thrombosis — HALT on 4D CT -> reversible with VKA!) from late (>7–10 yr) calcific structural degeneration (requires ViV-TAVI or redo-SAVR) and immediate post-op high gradient with normal leaflets (Patient-Prosthesis Mismatch).',
    clinicalManagementImplications:
      'Initiate therapeutic warfarin (INR 2.0–3.0), repeat TTE/4D CT at 4–12 weeks to document gradient normalisation, and continue OAC for at least 3–6 months (or longer if recurrent risk factors).',
    examinationPearl:
      'Rapid early bioprosthetic gradient jump + HALT/RELM on 4D CT + afebrile/negative cultures = Clinical Bioprosthetic Valve Thrombosis -> Treat FIRST-LINE with VKA (warfarin, Class I) — resolves >80% without redo surgery!',
    commonExaminationTrap:
      'Sending a stable patient with reversible bioprosthetic leaflet thrombosis straight to redo sternotomy.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0274',
    batchId: 'phase-7a-batch-06',
    title: 'High-risk intervention triggers in asymptomatic severe aortic stenosis (RECOVERY/AVATAR)',
    category: 'Valvular heart disease',
    subcategory: 'Asymptomatic severe aortic stenosis — risk-stratified early intervention',
    learningObjective: 'Identify Class I and Class IIa intervention triggers in truly asymptomatic severe aortic stenosis with preserved LVEF (very severe Vmax >=5.0 m/s, rapid progression >=0.3 m/s/yr, markedly elevated BNP >3x ULN, LVEF <55%, or abnormal exercise test).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old physically active man with asymptomatic severe calcific aortic stenosis (LVEF 62%) returning for 6-month surveillance TTE.',
    medicalHistory: 'Trileaflet calcific aortic stenosis, low surgical risk (STS 1.1%), completely asymptomatic on daily brisk walking.',
    clinicalExamination: 'BP 128/74 mmHg, HR 66 bpm, delayed carotid upstroke, absent A2, late-peaking ejection systolic murmur.',
    clinicalVignette:
      'A 64-year-old low-surgical-risk man (STS 1.1%) with severe calcific aortic stenosis remains completely asymptomatic during daily brisk walks and completes a symptom-limited exercise treadmill test without symptoms or hypotension. However, his echocardiographic peak aortic jet velocity (Vmax) has accelerated from 4.6 m/s one year ago to 5.2 m/s today (mean gradient 64 mmHg, AVA 0.65 cm2, LVEF 62%), and his serum BNP is 4.2x the upper limit of normal on repeat testing. Under the 2025 ESC/EACTS VHD Guidelines, 2020 ACC/AHA VHD Guidelines, and RECOVERY/AVATAR trials, what is the most appropriate management?',
    investigations: [
      { label: 'Serial TTE', value: 'Vmax increased from 4.6 to 5.2 m/s over 12 months (+0.6 m/s/yr), mean gradient 64 mmHg, AVA 0.65 cm2, LVEF 62%', abnormal: true },
      { label: 'Biomarker', value: 'Repeatedly elevated BNP at 4.2x upper limit of normal (>3x threshold)', abnormal: true },
    ],
    options: [
      'Continue watchful waiting every 12 months because asymptomatic patients with normal LVEF and negative exercise test NEVER qualify for aortic valve intervention',
      'Prescribe high-dose atorvastatin 80 mg to regress calcific aortic valve stenosis',
      'Start high-dose ACE inhibitor and beta-blocker to reduce Vmax below 4.0 m/s',
      'Recommend early elective aortic valve intervention (SAVR preferred at age 64 with low surgical risk in 2025 ESC/EACTS, Class IIa/I) because he meets MULTIPLE high-risk asymptomatic triggers: very severe AS (Vmax >=5.0 m/s / mean gradient >=60 mmHg), rapid haemodynamic progression (>=0.3 m/s/year), and markedly elevated BNP (>3x normal) — supported by RECOVERY and AVATAR',
      'Perform isolated balloon aortic valvuloplasty as definitive lifelong therapy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In truly asymptomatic severe aortic stenosis with preserved LVEF (>=55%) and low procedural risk, early intervention is recommended (Class IIa in ESC/EACTS & ACC/AHA; upgraded further following RECOVERY, AVATAR, and EARLY TAVR!) when high-risk predictors of rapid decompensation or sudden death are present: (1) VERY SEVERE AS: Vmax >=5.0 m/s or mean gradient >=60 mmHg (Class IIa, Level B — RECOVERY trial showed markedly lower CV mortality with early SAVR in Vmax >=4.5 m/s / AVA <=0.75 cm2!); (2) RAPID PROGRESSION: Vmax increase >=0.3 m/s per year with severe valve calcification (Class IIa); (3) MARKEDLY ELEVATED NATRIURETIC PEPTIDES: BNP >3x age/sex-corrected normal confirmed on repeat measurement (Class IIa); (4) Subclinical LV dysfunction: LVEF <55% (Class IIa; LVEF <50% is Class I!); or (5) Positive exercise test (symptoms or BP drop >=20 mmHg — Class I!). At age 64 with low surgical risk (STS 1.1%), SAVR is preferred over TAVI under the 2025 ESC/EACTS (<70 years) and 2020 ACC/AHA (<65 years) age frameworks.',
    incorrectOptionExplanations: {
      '0': 'Waiting for overt symptoms in very severe AS (Vmax 5.2 m/s), rapid progression (+0.6 m/s/yr), and BNP >4x normal exposes the patient to sudden cardiac death and irreversible myocardial fibrosis (RECOVERY/AVATAR).',
      '1': 'SEAS, SALTIRE, and ASTRONOMER proved statins do NOT slow progression of calcific aortic stenosis.',
      '2': 'No medical therapy reverses fixed calcific valvular obstruction.',
      '4': 'Balloon aortic valvuloplasty has near-100% restenosis within 6–12 months and is only a temporary bridge or palliative tool.',
    },
    pathophysiology:
      'Extreme chronic pressure overload (mean gradient 64 mmHg) triggers subendocardial microvascular ischaemia, myocyte apoptosis, and diffuse replacement fibrosis (signalled by rising BNP >3x ULN) even before overt exertional symptoms or LVEF drop occur.',
    clinicalReasoning:
      'Memorise the asymptomatic severe AS intervention triggers: Class I = LVEF <50% OR abnormal exercise test (symptoms/BP fall) OR concomitant cardiac surgery; Class IIa = Very severe AS (Vmax >=5.0 m/s / MG >=60), Rapid progression (>=0.3 m/s/yr), BNP >3x ULN, LVEF <55% (plus EARLY TAVR evidence in older TAVI-eligible patients).',
    clinicalManagementImplications:
      'Present to the Heart Team for early elective surgical aortic valve replacement (SAVR preferred at age 64 with low STS risk 1.1%) after preoperative coronary assessment.',
    examinationPearl:
      'Asymptomatic severe AS + low surgical risk -> Refer for early AVR (Class IIa; RECOVERY/AVATAR) if Vmax >=5.0 m/s (MG >=60), Vmax rise >=0.3 m/s/yr, BNP >3x normal, or LVEF <55% (LVEF <50% or +stress test = Class I).',
    commonExaminationTrap:
      'Insisting on watchful waiting in a 64-year-old with Vmax 5.2 m/s (+0.6 m/s/yr) and BNP 4.2x ULN simply because he denies symptoms.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    trialIds: ['trial-recovery', 'trial-avatar', 'trial-early-tavr'],
    relatedModuleLinks: ['trials', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0275',
    batchId: 'phase-7a-batch-06',
    title: 'Carcinoid heart disease right-sided valvulopathy screening and surgical timing',
    category: 'Valvular heart disease',
    subcategory: 'Right-sided valvular heart disease — carcinoid valvulopathy',
    learningObjective: 'Diagnose carcinoid heart disease (thickened, fixed, retracted tricuspid and pulmonary leaflets causing torrential TR and PR/PS while sparing left-sided valves), screen with NT-proBNP, and manage with somatostatin analogues plus timely bioprosthetic TVR/PVR.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '61-year-old man with metastatic midgut neuroendocrine tumour (hepatic metastases), facial flushing, watery diarrhoea, and worsening ankle oedema and ascites.',
    medicalHistory: 'Well-differentiated metastatic ileal neuroendocrine tumour (NET), markedly elevated 24-hour urinary 5-HIAA.',
    clinicalExamination: 'BP 116/72 mmHg, HR 82 bpm, massive jugular giant C-V waves, pulsatile hepatomegaly, loud pansystolic murmur increasing on inspiration (Carvallo sign), severe peripheral oedema.',
    clinicalVignette:
      'A 61-year-old man with metastatic ileal neuroendocrine tumour (hepatic metastases, 24-hour urine 5-HIAA 8x ULN) presents with progressive ascites, massive oedema, and giant jugular C-V waves. Transthoracic echocardiography demonstrates markedly thickened, immobile, retracted tricuspid valve leaflets fixed in a semi-open position causing wide-open ("dagger-shaped" CW Doppler) torrential tricuspid regurgitation, thickened stenotic/regurgitant pulmonary valve cusps, dilated right ventricle, and COMPLETELY NORMAL mitral and aortic valves (no PFO on bubble study). What explains the strict right-sided sparing of left-sided valves, and what is the optimal valve prosthesis choice if cardiac surgery is performed?',
    investigations: [
      { label: 'Transthoracic echo', value: 'Thickened fixed retracted tricuspid & pulmonary leaflets, torrential TR ("dagger-shaped" CW jet), moderate PR/PS; completely normal mitral & aortic valves', abnormal: true },
      { label: 'Biomarkers', value: '24-hour urine 5-HIAA 8x ULN, NT-proBNP 1,420 pg/mL', abnormal: true },
    ],
    options: [
      'Left-sided valves are spared because serotonin is cleared by the kidneys; mechanical tricuspid prostheses are mandatory to resist serotonin fibrosis',
      'Right-sided lesions represent metastatic tumour deposits directly invading the myocardium; surgical valve replacement is always futile',
      'Infective endocarditis from marantic vegetations; treat with 6 weeks of intravenous antibiotics',
      'Rheumatic tricuspid disease; perform percutaneous tricuspid balloon valvuloplasty',
      'Pulmonary capillary endothelial monoamine oxidase (MAO) inactivates circulating serotonin before blood reaches the left heart (sparing mitral/aortic valves unless a PFO or bronchial NET exists); manage with octreotide/lanreotide + telotristat and timely BIOPROSTHETIC tricuspid (and pulmonary) valve replacement (preferred over mechanical valves due to high thrombosis risk and bleeding risk during hepatic embolisation/procedures)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Carcinoid heart disease (Hedinger syndrome) develops in ~20–50% of patients with carcinoid syndrome when hepatic metastases release high levels of serotonin (5-HT) directly into the hepatic veins and inferior vena cava, bypassing first-pass hepatic metabolism. Serotonin stimulates 5-HT2B receptors on right-sided valve myofibroblasts, depositing glistening white fibrous plaques on the endocardial surfaces of the TRICUSPID (>95%) and PULMONARY (~80%) valves — fixing leaflets in a retracted, semi-open position (torrential TR with classic early-peaking "dagger-shaped" CW Doppler envelope!). The LEFT-sided mitral and aortic valves are typically SPARED because monoamine oxidase (MAO) in the pulmonary vascular bed metabolises serotonin into inactive 5-HIAA before reaching the left atrium (left-sided involvement occurs ONLY if a right-to-left shunt/PFO or primary bronchial carcinoid bypasses the lungs!). Screening uses NT-proBNP (>260 pg/mL prompts TTE). When surgery is indicated (symptomatic severe TR/PR with controlled NET prognosis >=12 months), BIOPROSTHETIC valves are strongly preferred over mechanical valves in the tricuspid position (much lower thrombosis risk and avoids lifelong warfarin complicating liver-directed embolisation/biopsies), with peri-operative IV octreotide infusion to prevent fatal carcinoid crisis!',
    incorrectOptionExplanations: {
      '0': 'Serotonin is inactivated by PULMONARY capillary MAO (not renal clearance), and BIOPROSTHETIC valves (NOT mechanical) are strongly favoured in the tricuspid position.',
      '1': 'Valvular plaques are serotonin-induced myofibroblast fibrosis (not direct tumour metastases), and timely TVR/PVR substantially improves symptoms and survival in controlled metastatic NETs.',
      '2': 'Thickened retracted immobile right-sided leaflets with high 5-HIAA are pathognomonic of carcinoid heart disease, not infective endocarditis.',
      '3': 'Rheumatic heart disease almost always involves the mitral valve first and does not spare left-sided valves.',
    },
    pathophysiology:
      'High circulating serotonin binds valvular 5-HT2B receptors, inducing TGF-beta-mediated myofibroblast proliferation and plaque fibrosis on right-sided valves; pulmonary capillary MAO breaks down serotonin before it reaches left-sided valves.',
    clinicalReasoning:
      'Carcinoid heart disease board triad: (1) Right-sided TV/PV fixed retracted leaflets + "dagger-shaped" TR jet (spares MV/AV unless PFO or bronchial NET); (2) Screen with NT-proBNP -> TTE; (3) Treat with somatostatin analogue (IV octreotide peri-op to prevent carcinoid crisis!) + BIOPROSTHETIC TVR/PVR.',
    clinicalManagementImplications:
      'Optimise octreotide/lanreotide (+ telotristat ethyl to cut serotonin synthesis), screen for PFO, and coordinate multidisciplinary cardio-oncology/NET surgical referral for bioprosthetic TVR/PVR with peri-operative IV octreotide infusion.',
    examinationPearl:
      'Carcinoid heart disease: fixed retracted tricuspid/pulmonary leaflets sparing MV/AV (pulmonary MAO degrades serotonin unless PFO/bronchial NET) -> screen with NT-proBNP; use BIOPROSTHETIC TVR/PVR + peri-op IV octreotide!',
    commonExaminationTrap:
      'Choosing a mechanical tricuspid valve (high thrombosis/bleeding hazard) or forgetting why left-sided valves are spared.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),
];
