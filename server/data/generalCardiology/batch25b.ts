import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';
import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';

export const GENERAL_CARDIOLOGY_BATCH_25B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1214',
    batchId: 'phase-7a-batch-25',
    title: 'Diagnosis and Management of Multifocal Atrial Tachycardia in Acute COPD Exacerbation',
    category: 'Arrhythmias',
    subcategory: 'Supraventricular tachycardias and automatic atrial arrhythmias',
    learningObjective: 'Differentiate multifocal atrial tachycardia from atrial fibrillation on the 12-lead ECG and prioritise treatment of the underlying pulmonary/metabolic trigger while avoiding futile cardioversion.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old man',
    medicalHistory: 'Severe GOLD Stage IV COPD admitted with an infective exacerbation receiving frequent nebulised salbutamol. No known coronary artery disease or structural left heart failure.',
    clinicalExamination: 'BP 118/72 mmHg, HR 136 bpm irregularly irregular, RR 26/min, SpO2 87% on room air. Diffuse expiratory wheeze, alert and cooperative.',
    clinicalVignette: 'A 74-year-old man admitted with an acute COPD exacerbation has an irregularly irregular narrow-complex tachycardia at 136 bpm. A 12-lead ECG demonstrates distinct, discrete P waves preceding every QRS complex with at least three different P-wave morphologies in lead II, varying PR and PP intervals, and an isoelectric baseline between P waves. Serum potassium is 3.1 mmol/L and serum magnesium is 0.62 mmol/L. What is the diagnosis and most appropriate initial management?',
    investigations: [
      { label: '12-Lead ECG', value: 'Irregular narrow-complex tachycardia at 136 bpm with >=3 distinct P-wave morphologies in a single lead, varying PR intervals, and isoelectric baseline', abnormal: true },
      { label: 'Arterial Blood Gas & Electrolytes', value: 'PaO2 7.1 kPa, PaCO2 6.8 kPa, K+ 3.1 mmol/L, Mg2+ 0.62 mmol/L', abnormal: true }
    ],
    options: [
      'Atrial fibrillation; perform immediate synchronised 200 J DC cardioversion',
      'Atrial fibrillation; administer immediate intravenous adenosine 12 mg to restore sinus rhythm',
      'Multifocal atrial tachycardia; administer intravenous digoxin loading as first-line curative therapy',
      'Multifocal atrial tachycardia; aggressively treat underlying hypoxia, bronchospasm, and hypokalaemia/hypomagnesaemia (including IV magnesium), reduce excessive beta-agonist load if possible, and consider verapamil/diltiazem or cardioselective metoprolol if persistent rapid rate compromises haemodynamics',
      'Typical atrial flutter; perform immediate emergency cavotricuspid isthmus catheter ablation'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'An irregularly irregular narrow-complex tachycardia (>100 bpm) displaying >=3 distinct P-wave morphologies within the same lead, varying PR/PP/RR intervals, and an isoelectric baseline defines multifocal atrial tachycardia (MAT)—classically driven by severe pulmonary disease (COPD/hypoxia), right atrial stretch, beta-agonist/theophylline excess, and hypokalaemia/hypomagnesaemia. Because MAT arises from multiple ectopic automatic/triggered atrial foci rather than reentry, synchronised DC cardioversion and adenosine are INEFFECTIVE! First-line ESC 2019 SVT management is correcting hypoxia, acute lung disease, and electrolytes (K+ >4.0 and IV Mg2+), followed by verapamil/diltiazem or cautious beta-1-selective metoprolol (if no severe active bronchospasm) for persistent symptomatic rapid rate.',
    incorrectOptionExplanations: {
      '0': 'Discrete P waves with an isoelectric baseline distinguish MAT from AF (chaotic fibrillatory baseline), and DC cardioversion is ineffective for automatic/triggered MAT.',
      '1': 'Adenosine only causes transient AV block without terminating multifocal automatic atrial foci—and is contraindicated in acute bronchospastic COPD!',
      '2': 'Digoxin is largely ineffective in MAT and carries high risk of severe toxicity (especially in hypokalaemic, hypoxaemic COPD patients).',
      '4': 'MAT has >=3 varying discrete P waves and isoelectric baselines, not uniform sawtooth macro-reentrant flutter waves amenable to CTI ablation.'
    },
    pathophysiology: 'Hypoxaemia, hypercapnia, right atrial hypertension, sympathetic surge, and electrolyte depletion promote intracellular calcium overload and delayed afterdepolarisations across multiple ectopic atrial foci.',
    clinicalReasoning: 'Always inspect the baseline of an "irregularly irregular" tachycardia carefully—if discrete P waves of >=3 shapes precede each QRS, it is MAT, NOT AF! Treat the lungs and electrolytes first (IV magnesium often slows/converts MAT even in mild deficiency), avoid DC cardioversion and adenosine, and use verapamil/diltiazem (preferred in active bronchospasm) or metoprolol if rate control is still required.',
    clinicalManagementImplications: 'Administer controlled oxygen (target SpO2 88-92% in COPD), systemic steroids/antibiotics, IV K+ and Mg2+ repletion, switch excessive beta-agonists toward anticholinergics (ipratropium) when safe, and monitor for transition to true AF.',
    examinationPearl: 'Irregular narrow-complex tachycardia >100 bpm with >=3 distinct P-wave morphologies = Multifocal Atrial Tachycardia (MAT) -> Treat hypoxia/COPD + K+/IV Mg2+ (+/- verapamil/diltiazem); DC cardioversion and adenosine DO NOT WORK!',
    commonExaminationTrap: 'Shocking multifocal atrial tachycardia with DC cardioversion or administering adenosine (causing severe bronchospasm) after misreading MAT as atrial fibrillation.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1215',
    batchId: 'phase-7a-batch-25',
    title: 'Catheter Ablation for Atrial Fibrillation in Heart Failure With Reduced Ejection Fraction (CASTLE-AF)',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation ablation in heart failure',
    learningObjective: 'Apply CASTLE-AF, CASTLE-HTx, and updated 2024 ESC / 2023 ACC-AHA AF guidelines elevating catheter ablation to Class I in selected HFrEF patients with atrial fibrillation.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Non-ischaemic HFrEF (LVEF 31%, NYHA Class II-III) on optimal quadruple GDMT and apixaban. Developed symptomatic persistent atrial fibrillation 5 months ago with worsening dyspnoea and reduced exercise capacity despite rate control (mean HR 76 bpm on bisoprolol). Moderate left atrial enlargement (LAVI 40 mL/m2).',
    clinicalExamination: 'BP 118/72 mmHg, HR 76 bpm irregularly irregular. Euvolaemic, mild exertional breathlessness.',
    clinicalVignette: 'A 62-year-old man with HFrEF (LVEF 31%, NYHA Class II-III) on optimal quadruple GDMT and apixaban has persistent symptomatic atrial fibrillation for 5 months with worsening functional status despite controlled ventricular rate (76 bpm). Based on CASTLE-AF, CASTLE-HTx, and the 2023 ACC/AHA and 2024 ESC Atrial Fibrillation guidelines, what is the strongest evidence-based rhythm management option to improve survival, LVEF, and heart failure hospitalisations?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'LVEF 31%, LAVI 40 mL/m2, mild functional MR', abnormal: true },
      { label: 'ECG / Holter', value: 'Persistent AF, average ventricular rate 76 bpm, QRS 104 ms', abnormal: true }
    ],
    options: [
      'Oral flecainide 100 mg twice daily to restore and maintain sinus rhythm',
      'Oral dronedarone 400 mg twice daily because dronedarone reduces mortality in HFrEF',
      'Permanent rate control with digoxin alone because AF ablation has never shown survival benefit in HFrEF',
      'Surgical Cox-Maze open thoracotomy as mandatory first-line procedure over catheter ablation',
      'Catheter ablation (pulmonary vein isolation) of atrial fibrillation—upgraded to a Class I recommendation in both 2023 ACC/AHA and 2024 ESC AF guidelines for selected HFrEF patients to reduce mortality, HF hospitalisation, and improve LVEF—while continuing anticoagulation and GDMT'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In CASTLE-AF (363 patients with symptomatic AF and HFrEF LVEF <=35% with ICD/CRT-D), catheter ablation reduced the primary composite of all-cause mortality or worsening HF hospitalisation by 38% (HR 0.62, P=0.007), reduced all-cause mortality alone by 47%, and improved LVEF by +8% compared with medical rate/rhythm therapy—reinforced further in end-stage HFrEF by CASTLE-HTx. Reflecting this compelling trial evidence, BOTH the 2023 ACC/AHA AF guidelines (Class I, Level A) and 2024 ESC AF guidelines (Class I for tachycardia-induced CM and Class IIa/I for selected HFrEF patients with high probability of rhythm-control benefit) recommend catheter ablation over antiarrhythmic drugs to improve symptoms, LVEF, HF hospitalisation, and survival.',
    incorrectOptionExplanations: {
      '0': 'Flecainide (Class IC) is strictly CONTRAINDICATED (Class III: Harm) in structural heart disease and HFrEF (LVEF 31%) due to lethal proarrhythmia (CAST).',
      '1': 'Dronedarone is strictly CONTRAINDICATED (Class III: Harm) in decompensated/symptomatic HFrEF (ANDROMEDA trial stopped early for doubled mortality!) and permanent AF (PALLAS).',
      '2': 'CASTLE-AF and CASTLE-HTx both demonstrated significant reductions in all-cause mortality and HF hospitalisations with AF catheter ablation in HFrEF.',
      '3': 'Endovascular catheter ablation (PVI) is minimally invasive and far preferred over standalone open surgical Cox-Maze when no concomitant cardiac surgery is planned.'
    },
    pathophysiology: 'Loss of atrial kick and beat-to-beat irregular R-R intervals impair LV diastolic filling and trigger neurohormonal activation even when average heart rate appears controlled; durable restoration of sinus rhythm via PVI avoids antiarrhythmic drug toxicity and allows reverse LV remodelling.',
    clinicalReasoning: 'Remember the HFrEF AF drug safety traps alongside the Class I ablation upgrade: In HFrEF (LVEF <=35-40%), Class IC drugs (flecainide/propafenone), dronedarone (ANDROMEDA), and sotalol (SWORD/proarrhythmia) are CONTRAINDICATED—leaving only amiodarone (or dofetilide in the US) among drugs, which is why CATHETER ABLATION has become the premier Class I rhythm-control therapy in suitable HFrEF patients!',
    clinicalManagementImplications: 'Ensure uninterrupted therapeutic anticoagulation (>=3 weeks pre-ablation and continued indefinitely post-ablation per CHA2DS2-VA score), optimise volume status prior to ablation, and maintain full quadruple HFrEF GDMT.',
    examinationPearl: 'AF in HFrEF (CASTLE-AF / CASTLE-HTx): Catheter ablation is Class I (ACC/AHA 2023) / Class I-IIa (ESC 2024) to cut mortality & HF hospitalisation and boost LVEF; NEVER give flecainide or dronedarone (ANDROMEDA = Class III Harm) in HFrEF!',
    commonExaminationTrap: 'Prescribing flecainide or dronedarone in a patient with LVEF 31%, or claiming catheter ablation only improves symptoms without mortality/HF benefit in HFrEF.',
    guidelineIds: [
      { id: 'acc-aha-2023-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1216',
    batchId: 'phase-7a-batch-25',
    title: 'Acute Management of Antidromic Atrioventricular Reentrant Tachycardia in WPW',
    category: 'Arrhythmias',
    subcategory: 'Pre-excitation syndromes and accessory pathways',
    learningObjective: 'Manage acute regular wide-complex antidromic AVRT safely while recognising the risk of AV nodal blockade if atrial fibrillation coexists or develops.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '24-year-old man',
    medicalHistory: 'Known Wolff-Parkinson-White ECG pattern (baseline short PR 104 ms and delta waves) awaiting outpatient electrophysiology consultation. Presents with 40 minutes of sudden palpitations and mild lightheadedness.',
    clinicalExamination: 'BP 112/70 mmHg, HR 196 bpm regular, SpO2 99% on air. Alert, warm, mild chest discomfort, no pulmonary oedema.',
    clinicalVignette: 'A 24-year-old man with known WPW presents haemodynamically stable (BP 112/70 mmHg) with a regular maximally pre-excited wide-complex tachycardia at 196 bpm (QRS 156 ms), consistent with antidromic AVRT (anterograde conduction down the accessory pathway and retrograde conduction up the AV node). Vagal manoeuvres fail to terminate the tachycardia. What is the safest acute pharmacological or electrical management?',
    investigations: [
      { label: '12-Lead ECG (Tachycardia)', value: 'Regular wide-complex tachycardia at 196 bpm, QRS 156 ms, concordant slurred initial forces matching known baseline delta-wave polarity (antidromic AVRT)', abnormal: true },
      { label: 'Baseline Sinus ECG (Prior)', value: 'Short PR 104 ms with manifest delta waves (WPW pattern)', abnormal: true }
    ],
    options: [
      'Intravenous procainamide (or ibutilide/flecainide in a structurally normal heart) to directly slow accessory pathway conduction—or immediate synchronised DC cardioversion—followed by definitive catheter ablation of the accessory pathway',
      'Intravenous verapamil 5 mg slow bolus as safest first-line agent for all pre-excited wide-complex tachycardias',
      'Intravenous digoxin 500 ug loading dose to block the accessory pathway',
      'Oral diltiazem 120 mg and discharge home once rate slows below 150 bpm',
      'Unsynchronised 360 J defibrillation without sedation in a fully conscious, stable patient'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Antidromic AVRT conducts ANTEROGRADELY down the accessory pathway and retrogradely up the AV node, generating a regular maximally pre-excited wide-complex tachycardia that is often indistinguishable on the surface ECG from ventricular tachycardia or pre-excited flutter. Under ESC 2019 SVT and ACC/AHA/HRS 2015 SVT guidelines, intravenous agents that directly prolong the accessory pathway refractory period—IV procainamide or ibutilide (or IV flecainide/propafenone in structurally normal hearts)—or synchronised DC cardioversion are safe and effective (Class IIa/I), followed by curative Class I catheter ablation of the accessory pathway.',
    incorrectOptionExplanations: {
      '1': 'Intravenous verapamil (and diltiazem/digoxin) is strictly CONTRAINDICATED (Class III) in pre-excited wide-complex tachycardia because it can shorten accessory pathway refractoriness, cause severe hypotension, and precipitate lethal ventricular fibrillation if the rhythm degenerates into pre-excited AF or is actually VT!',
      '2': 'Digoxin directly SHORTENS the anterograde refractory period of accessory pathways and is strictly contraindicated (Class III) in manifest WPW.',
      '3': 'Discharging a patient in pre-excited tachycardia at 196 bpm on oral diltiazem risks sudden death from pre-excited AF degenerating into VF.',
      '4': 'In an awake stable patient, cardioversion must be SYNCHRONISED under procedural sedation (unsynchronised shock risks R-on-T ventricular fibrillation!).'
    },
    pathophysiology: 'In antidromic AVRT (~5% of AVRT cases), the reentrant impulse descends the non-decremental accessory pathway directly into ventricular myocardium (creating a wide maximally pre-excited QRS) and returns to the atrium via the AV node or a second accessory pathway.',
    clinicalReasoning: 'Remember the clean WPW acute rule: (1) Narrow-complex regular ORTHODROMIC AVRT (down AV node, up accessory pathway) -> Vagal manoeuvres -> IV Adenosine (have defibrillator ready because adenosine can briefly trigger AF in ~1-10%!); (2) Wide-complex ANTIDROMIC AVRT or Irregular Wide PRE-EXCITED AF -> IV Procainamide or Ibutilide (or Synchronised DC Cardioversion) — NEVER Verapamil, Diltiazem, Digoxin, or Amiodarone in pre-excited AF!',
    clinicalManagementImplications: 'Have a defibrillator attached at the bedside during any acute WPW tachycardia management, arrange inpatient or expedited electrophysiology study and curative catheter ablation (Class I for symptomatic WPW), and avoid AV nodal blockers in the interim.',
    examinationPearl: 'Pre-excited wide-complex tachycardia (antidromic AVRT or pre-excited AF): use IV Procainamide / Ibutilide or Synchronised DC Cardioversion — NEVER verapamil, diltiazem, or digoxin; cure definitively with catheter ablation!',
    commonExaminationTrap: 'Giving IV verapamil or digoxin for a wide-complex tachycardia in WPW, or forgetting to synchronise cardioversion in a stable conscious patient.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C-LD' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1217',
    batchId: 'phase-7a-batch-25',
    title: 'Diagnosis and Quinidine Therapy in Congenital Short QT Syndrome',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies (Short QT syndrome)',
    learningObjective: 'Recognise congenital short QT syndrome on the 12-lead ECG and identify the Class I ICD indication after cardiac arrest plus the unique QT-prolonging role of quinidine.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '22-year-old man',
    medicalHistory: 'Resuscitated from out-of-hospital ventricular fibrillation arrest at rest 5 days ago with full neurological recovery. History of lone paroxysmal atrial fibrillation at age 19. Brother died suddenly at age 25.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm. Normal cardiac and neurological examination.',
    clinicalVignette: 'A 22-year-old man survives an unprovoked ventricular fibrillation cardiac arrest. Coronary angiography, echocardiography, cardiac MRI, and serum electrolytes (calcium 2.34 mmol/L, potassium 4.3 mmol/L) are completely normal. His 12-lead ECG demonstrates sinus rhythm at 64 bpm with an absent ST segment, tall peaked narrow symmetrical T waves in the precordial leads, and a markedly shortened QTc interval of 316 ms (reproducible across serial ECGs). What is the diagnosis and most appropriate management?',
    investigations: [
      { label: '12-Lead ECG', value: 'Sinus rhythm 64 bpm, QTc 316 ms (<=340 ms), virtually absent ST segment, tall narrow peaked precordial T waves', abnormal: true },
      { label: 'Electrolytes & Structural Workup', value: 'Normal serum Ca2+ 2.34 mmol/L, K+ 4.3 mmol/L, normal CMR and coronaries', abnormal: false },
      { label: 'Prior History', value: 'Lone paroxysmal AF at age 19; brother SCD at age 25', abnormal: true }
    ],
    options: [
      'Hypercalcaemia-induced QT shortening; treat with intravenous bisphosphonates alone',
      'Congenital Short QT Syndrome (gain-of-function potassium channelopathy such as KCNH2/KCNQ1); implant a secondary-prevention ICD (Class I) and consider oral quinidine (Class IIa) to prolong the QT interval and suppress recurrent AF/VF',
      'Congenital Long QT Syndrome Type 3; treat with oral mexiletine to shorten the QT interval further',
      'Benign early repolarisation; reassure and discharge without device therapy',
      'Brugada syndrome; treat with oral flecainide monotherapy'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'A QTc <=340 ms (or <=360 ms with pathogenic mutation, family history of SQTS/SCD <40 yr, or aborted cardiac arrest) with virtually absent ST segment, tall peaked precordial T waves, early-onset lone AF, and normal serum calcium/potassium diagnoses congenital Short QT Syndrome (SQTS)—most commonly caused by gain-of-function mutations in repolarising potassium channels (KCNH2/SQT1, KCNQ1/SQT2, KCNJ2/SQT3) or loss-of-function in L-type calcium channels (CACNA1C/CACNB2). Under ESC 2022 VA-SCD and AHA/ACC/HRS 2017 guidelines, an ICD is Class I recommended after aborted cardiac arrest (watch for T-wave oversensing from tall peaked T waves!), and oral QUINIDINE is the unique drug of choice (Class IIa) because it blocks IKr/Ito potassium currents, normalises (lengthens) the QT interval, and reduces both AF and VF storms.',
    incorrectOptionExplanations: {
      '0': 'Serum calcium is completely normal (2.34 mmol/L), excluding hypercalcaemia (the main secondary cause of short QT alongside digoxin and acidosis).',
      '2': 'Mexiletine SHORTENS the QT interval (used in LQT3) and would be completely wrong and dangerous in Short QT Syndrome!',
      '3': 'Aborted VF arrest with QTc 316 ms and family SCD at age 25 is a lethal primary inherited channelopathy, not benign early repolarisation.',
      '4': 'Brugada syndrome manifests with coved ST elevation in V1-V2 (and flecainide is strictly contraindicated in Brugada anyway!).'
    },
    pathophysiology: 'Gain-of-function mutations in cardiac potassium channels accelerate phase-3 repolarisation, dramatically shortening atrial and ventricular effective refractory periods (explaining BOTH lone juvenile AF and lethal ventricular fibrillation) and amplifying transmural dispersion of repolarisation.',
    clinicalReasoning: 'Note the two clever specialist exam subtleties of SQTS: (1) QUINIDINE is the hero drug in BOTH Brugada syndrome VF storm AND Short QT Syndrome (where its QT-prolonging IKr/Ito blockade directly corrects the shortened refractory period!); (2) Tall narrow peaked T waves in SQTS cause a notoriously high rate of INAPPROPRIATE ICD SHOCKS from T-wave oversensing—requiring dedicated ICD sensing programming!',
    clinicalManagementImplications: 'Implant an ICD with tailored sensing algorithms to avoid T-wave oversensing, initiate oral hydroquinidine/quinidine if recurrent arrhythmias/AF occur or ICD is declined, order channelopathy genetic testing (KCNH2, KCNQ1, KCNJ2), and screen all first-degree relatives.',
    examinationPearl: 'Short QT Syndrome (QTc <=340 ms + absent ST segment + tall peaked T waves + lone juvenile AF + VF arrest): Secondary prevention ICD (watch T-wave oversensing!) + Oral QUINIDINE to lengthen QT and prevent AF/VF!',
    commonExaminationTrap: 'Prescribing mexiletine (which shortens QT!) or failing to exclude hypercalcaemia/digoxin before diagnosing congenital SQTS.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1218',
    batchId: 'phase-7a-batch-25',
    title: 'Dual-Chamber Pacemaker Programming in Tachycardia-Bradycardia Sinus Node Dysfunction',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Sinus node dysfunction and pacing mode selection',
    learningObjective: 'Recognise the Class I pacing indication in symptomatic tachycardia-bradycardia syndrome and select physiological dual-chamber pacing programmed to minimise unnecessary right ventricular pacing.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '76-year-old woman',
    medicalHistory: 'Paroxysmal atrial fibrillation with rapid ventricular rates (140 bpm) alternating with symptomatic presyncope and syncope upon spontaneous termination of AF episodes. Normal LVEF (60%) and normal QRS (88 ms). Taking apixaban 5 mg twice daily and bisoprolol 2.5 mg daily.',
    clinicalExamination: 'BP 130/76 mmHg, HR 52 bpm regular. Normal cardiac exam.',
    clinicalVignette: 'A 76-year-old woman with paroxysmal AF experiences recurrent syncope immediately after palpitations stop. Ambulatory Holter monitoring captures rapid AF at 142 bpm spontaneously terminating into a 4.6-second sinus arrest pause coinciding directly with dizziness and presyncope. Even low-dose bisoprolol (2.5 mg) worsens her pauses, yet stopping bisoprolol causes intolerable rapid AF. Her LVEF is 60% and PR/QRS are normal. What is the most appropriate device and programming strategy?',
    investigations: [
      { label: '48-Hour Holter Monitor', value: 'Paroxysmal AF at 142 bpm terminating abruptly with a 4.6-second symptomatic sinus pause (tachy-brady syndrome)', abnormal: true },
      { label: 'Transthoracic Echo', value: 'LVEF 60%, normal valves, mild biatrial enlargement', abnormal: false }
    ],
    options: [
      'Single-chamber VVI pacemaker programmed to 70 bpm to pace the right ventricle continuously',
      'Stop apixaban and start oral amiodarone 400 mg daily without pacing',
      'Dual-chamber pacemaker (DDDR) programmed with an algorithm to minimise unnecessary right ventricular pacing (preserving intrinsic AV conduction), enabling safe rate/rhythm pharmacotherapy—or consider AF catheter ablation as an alternative to pacing if AF conversion pauses are the sole mechanism',
      'Implant a dual-chamber ICD for primary prevention of sudden cardiac death',
      'Implant an implantable loop recorder for another 12 months before treating'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Symptomatic sinus node dysfunction—specifically tachycardia-bradycardia syndrome with documented symptom-correlated 4.6-second post-conversion sinus pauses that prevent needed rate/rhythm drug therapy—is a Class I indication for permanent pacing under ESC 2021 and ACC/AHA/HRS 2018 guidelines. A DUAL-CHAMBER pacemaker (DDD/DDDR) programmed with RV-pacing minimisation algorithms (e.g., managed ventricular pacing / extended AV delay) is Class I preferred over VVI (which causes pacemaker syndrome and MORE atrial fibrillation!) and over standalone AAI (due to ~1-2%/year future risk of AV block, DANPACE trial). Note also that in selected younger/fit patients whose pauses occur EXCLUSIVELY upon AF termination, catheter ablation of AF can sometimes eliminate conversion pauses and avoid pacing.',
    incorrectOptionExplanations: {
      '0': 'Single-chamber VVI pacing in a patient with sinus rhythm causes loss of AV synchrony (pacemaker syndrome), increases AF burden, and increases pacing-induced cardiomyopathy risk (MOST/CTOPP trials).',
      '1': 'Amiodarone profoundly suppresses sinus node automaticity, causing even longer, potentially fatal asystolic pauses without pacemaker backup—and stopping apixaban risks stroke.',
      '3': 'She has LVEF 60% and symptomatic bradycardia, not malignant ventricular arrhythmia; an ICD is completely unindicated.',
      '4': 'Symptom-rhythm correlation (4.6-second sinus pause matching presyncope) is already definitively documented on Holter—further delay risks serious syncopal injury.'
    },
    pathophysiology: 'Fibrotic sinoatrial node degeneration combined with rapid atrial electrical remodelling during AF causes exaggerated overdrive suppression of the sinus node when AF terminates abruptly, yielding prolonged asystolic conversion pauses.',
    clinicalReasoning: 'Remember the exact DANPACE / ESC 2021 pacing-mode rule for Sinus Node Dysfunction: Choose DDDR with RV-pacing minimisation (Class I) — superior to VVI (prevents pacemaker syndrome and reduces AF!) and preferred over single-lead AAIR (DANPACE showed AAIR had MORE paroxysmal AF and double the reoperation rate for later AV block!).',
    clinicalManagementImplications: 'Continue apixaban per CHA2DS2-VA score, programme RV-pacing minimisation to keep ventricular pacing <10-20% (preserving intrinsic narrow QRS), and safely up-titrate beta-blocker or antiarrhythmic therapy once backup atrial pacing is in place.',
    examinationPearl: 'Symptomatic Tachy-Brady Sinus Node Dysfunction -> Dual-chamber pacemaker (DDDR) programmed to MINIMISE RV pacing (beats VVI [pacemaker syndrome/more AF] and AAIR [DANPACE reoperation for AV block])!',
    commonExaminationTrap: 'Implanting a single-chamber VVI pacemaker in a patient who spends most of her time in sinus rhythm, or starting amiodarone before pacemaker backup.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-hrs-2018-bradycardia', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1219',
    batchId: 'phase-7a-batch-25',
    title: 'Perioperative Magnet Response Difference Between Pacemakers and ICDs',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Perioperative CIED management and magnet physics',
    learningObjective: 'Distinguish the exact effect of clinical magnet application on pacemakers versus implantable cardioverter-defibrillators during non-cardiac surgery with monopolar electrocautery.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 100,
    patientDemographics: '72-year-old man',
    medicalHistory: 'Ischaemic cardiomyopathy (LVEF 28%) AND complete heart block (100% pacemaker-dependent with NO underlying ventricular escape rhythm) with a dual-chamber transvenous ICD (DDD mode, programmed lower rate 60 bpm) implanted in the left pectoral pocket. Scheduled for urgent open right hemicolectomy using monopolar surgical electrocautery above the umbilicus.',
    clinicalExamination: 'BP 120/74 mmHg, HR 60 bpm (100% atrial-sensed, ventricular-paced).',
    clinicalVignette: 'A 72-year-old man who is 100% PACEMAKER-DEPENDENT (complete heart block, no escape rhythm) with a dual-chamber ICD requires urgent abdominal surgery involving monopolar electrocautery near the upper abdomen/thorax. The surgical resident suggests simply taping a standard clinical magnet over the ICD generator throughout the operation so that it will both disable shocks AND switch pacing to asynchronous VOO/DOO mode. Why is this plan DANGEROUS, and what is the correct perioperative management?',
    investigations: [
      { label: 'Preoperative ICD Interrogation', value: 'Complete heart block with 0 bpm underlying escape (100% ventricular pacing-dependent); intact battery and lead impedances', abnormal: true },
      { label: 'Surgical Procedure', value: 'Monopolar electrocautery within 15 cm of generator / upper abdomen', abnormal: true }
    ],
    options: [
      'A magnet permanently disables an ICD forever, requiring immediate surgical generator replacement after surgery',
      'A magnet over an ICD triggers immediate maximum-energy 40 J defibrillation shocks during surgery',
      'Taping a magnet over the ICD is completely sufficient because magnets always force ICDs into asynchronous DOO pacing mode',
      'A magnet placed over an ICD ONLY suspends tachyarrhythmia detection/shocks and DOES NOT alter bradycardia pacing mode—so monopolar cautery electromagnetic interference can still be oversensed and inhibit pacing, causing fatal asystole! Because he is pacing-dependent, formal preoperative programmer reprogramming to asynchronous pacing (DOO/VOO) with tachy-therapies OFF is mandatory',
      'No device precaution is needed because modern ICDs are completely immune to monopolar electrocautery'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'This is one of the highest-yield practical safety distinctions in all of electrophysiology: (1) Placing a magnet over a PACEMAKER switches it to asynchronous fixed-rate pacing (DOO/VOO/AOO), preventing cautery oversensing and pacing inhibition; (2) Placing a magnet over an ICD ONLY SUSPENDS TACHYARRHYTHMIA THERAPIES (ATP and shocks) — IT DOES NOT CHANGE THE BRADYCARDIA PACING MODE TO ASYNCHRONOUS! Therefore, in a PACEMAKER-DEPENDENT patient with an ICD undergoing monopolar cautery above the umbilicus, relying solely on a magnet leaves him completely unprotected from EMI oversensing -> pacing inhibition -> sudden intraoperative asystole! He MUST undergo preoperative device reprogramming (by cardiac physiology/EP) to disable tachy-therapies AND switch bradycardia pacing to asynchronous DOO/VOO, with continuous pulse-oximetry/arterial waveform monitoring and external defibrillator pads in place, followed by postoperative restoration of normal settings.',
    incorrectOptionExplanations: {
      '0': 'Magnet suspension of ICD tachyarrhythmia therapy is strictly temporary—removing the magnet immediately restores normal ICD shock detection and therapy.',
      '1': 'Magnets INHIBIT (suspend) ICD shock delivery; they never trigger shocks.',
      '2': 'That describes PACEMAKERS, NOT ICDs! ICDs do NOT switch to asynchronous pacing when a magnet is applied.',
      '4': 'Monopolar electrocautery above the umbilicus frequently generates high-frequency EMI that mimics VF (causing inappropriate shocks) or inhibits demand pacing (causing asystole in pacing-dependent patients).'
    },
    pathophysiology: 'Electromagnetic interference (EMI) from monopolar cautery is sensed by the RV lead as rapid intrinsic electrical activity; in demand pacing modes (DDD/VVI), this inhibits pacemaker output (fatal asystole in complete heart block), while in active ICD tachycardia zones it triggers inappropriate painful/proarrhythmic shocks.',
    clinicalReasoning: 'Memorise the golden perioperative CIED matrix: (1) Non-pacing-dependent ICD -> Magnet OK (suspends shocks; pacing inhibition harmless) OR programmer tachy OFF; (2) Pacing-dependent PACEMAKER -> Magnet OK (forces DOO/VOO asynchronous pacing) OR programmer DOO/VOO; (3) Pacing-dependent ICD -> MAGNET ALONE IS UNSAFE -> MUST formally reprogramme with programmer to Tachy OFF + Asynchronous DOO/VOO! Also prefer bipolar cautery, short bursts (<5 s), and place grounding pad far from the generator so current path never crosses the thorax.',
    clinicalManagementImplications: 'Apply external adhesive defibrillation/pacing pads (anterior-posterior, >=8 cm from generator), monitor arterial line or plethysmography waveform (not ECG alone, which distorts during cautery), and NEVER transfer the patient out of monitored recovery until formal postoperative ICD re-interrogation confirms tachy-therapies are turned back ON!',
    examinationPearl: 'Magnet over PACEMAKER = Asynchronous pacing (DOO/VOO); Magnet over ICD = ONLY turns OFF shocks (does NOT change pacing mode!) -> A PACEMAKER-DEPENDENT ICD patient MUST be formally reprogrammed preoperatively!',
    commonExaminationTrap: 'Assuming a magnet switches an ICD into asynchronous pacing mode in a pacing-dependent patient undergoing monopolar electrocautery.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-hrs-2018-bradycardia', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1220',
    batchId: 'phase-7a-batch-25',
    title: 'Upgrade to Biventricular CRT in Pacing-Induced Cardiomyopathy (BUDAPEST-CRT)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Pacing-induced cardiomyopathy and CRT upgrade',
    learningObjective: 'Diagnose pacing-induced cardiomyopathy in patients with high chronic right ventricular pacing burden and apply BUDAPEST-CRT and ESC 2021 Class I/IIa CRT-upgrade guidance.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '69-year-old man',
    medicalHistory: 'Underwent dual-chamber right ventricular apical pacemaker implantation 3 years ago for complete AV block (baseline pre-implant LVEF was 58%). Over the past 9 months he has developed progressive NYHA Class III exertional dyspnoea and ankle oedema despite initiating quadruple HFrEF GDMT for 4 months.',
    clinicalExamination: 'BP 116/70 mmHg, HR 68 bpm regular. Mildly elevated JVP, basal crackles, bilateral ankle oedema.',
    clinicalVignette: 'A 69-year-old man with a dual-chamber RV apical pacemaker implanted 3 years ago for complete AV block (pre-implant LVEF 58%) now has NYHA Class III heart failure with LVEF fallen to 31%, normal coronary arteries on angiography, and no other cardiomyopathy aetiology. Device interrogation reveals 98% right ventricular apical pacing with a paced QRS duration of 176 ms. He has already been optimised on quadruple HFrEF GDMT for 4 months. Based on the BUDAPEST-CRT Upgrade trial and ESC 2021 Pacing guidelines, what is the most appropriate next intervention?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'LVEF 31% (down from 58% pre-pacemaker), new LV dilation, pronounced septal flash and mechanical dyssynchrony', abnormal: true },
      { label: 'Pacemaker Interrogation', value: '98% RV apical pacing, paced QRS duration 176 ms (LBBB-like morphology)', abnormal: true },
      { label: 'Coronary Angiogram', value: 'Normal coronary arteries', abnormal: false }
    ],
    options: [
      'Continue existing RV apical pacemaker unchanged and increase furosemide indefinitely',
      'Turn off ventricular pacing completely to see if LVEF recovers',
      'Switch to a single-chamber leadless RV apical pacemaker',
      'Perform urgent catheter ablation of the AV node',
      'Upgrade the dual-chamber RV pacemaker to cardiac resynchronisation therapy (CRT-D or CRT-P; or physiological conduction system pacing / LBBAP), which significantly reduces all-cause mortality, HF hospitalisation, and restores reverse LV remodelling'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Pacing-induced cardiomyopathy (PICM)—defined as a >=10% absolute fall in LVEF to <50% in a patient with high chronic RV pacing burden (>=20-40%, here 98%) after excluding ischaemia and other causes—occurs in ~10-20% of chronically RV-paced patients due to electrical and mechanical interventricular/intraventricular dyssynchrony. In the landmark BUDAPEST-CRT Upgrade randomised trial (360 patients with LVEF <=35%, >=20% RV pacing, paced QRS >=150 ms), upgrading to CRT-D slashed the primary composite of all-cause death, HF hospitalisation, or lack of reverse remodelling by 89% (OR 0.11, P<0.001) and reduced death/HF hospitalisation by 73% (HR 0.27)! Both ESC 2021 (Class IIa—now strongly reinforced by BUDAPEST-CRT) and HRS 2023 guidelines strongly recommend CRT upgrade (or physiological conduction system pacing such as LBBAP where appropriate).',
    incorrectOptionExplanations: {
      '0': 'Medical therapy alone rarely corrects severe electromechanical dyssynchrony driven by 98% RV apical pacing (paced QRS 176 ms); electrical resynchronisation is causal and dramatically effective.',
      '1': 'He has complete AV block; turning off ventricular pacing causes fatal asystole.',
      '2': 'A leadless RV pacemaker still delivers 98% dyssynchronous right ventricular pacing and does NOT provide biventricular resynchronisation.',
      '3': 'He already has complete AV block with 98% RV pacing—AV node ablation achieves nothing here.'
    },
    pathophysiology: 'Right ventricular apical pacing bypasses the His-Purkinje network, activating the septum early and the LV lateral wall late (iatrogenic LBBB, QRS 176 ms), inducing regional wall-stress mismatch, microvascular perfusion defects, adverse eccentric LV remodelling, and functional mitral regurgitation.',
    clinicalReasoning: 'Remember both prevention AND treatment of PICM: (1) PREVENTION (BLOCK-HF): in patients with LVEF <=40% (ESC 2021 Class I!) who require ventricular pacing for AV block, implant de novo CRT (or LBBAP) upfront rather than RV pacing!; (2) TREATMENT (BUDAPEST-CRT): if a patient with an existing RV pacemaker develops HFrEF (LVEF <=35%) with >=20% RV pacing and wide paced QRS >=150 ms -> UPGRADE to CRT (dramatic 73% drop in death/HF hospitalisation and often near-complete LVEF recovery!).',
    clinicalManagementImplications: 'Perform upper-limb venography prior to upgrade to verify subclavian/innominate vein patency, discuss CRT-D versus CRT-P based on patient age/comorbidities/scar, maintain full quadruple GDMT, and confirm >98% biventricular pacing post-upgrade.',
    examinationPearl: 'Pacing-Induced Cardiomyopathy (high RV pacing >=20% + LVEF <=35% + wide paced QRS >=150 ms) -> Upgrade to CRT (BUDAPEST-CRT cut death/HF hospitalisation by 73%!) — and prevent it upfront by giving CRT/LBBAP to AV-block patients with LVEF <=40% (BLOCK-HF)!',
    commonExaminationTrap: 'Failing to recognise 98% RV apical pacing as the reversible cause of new HFrEF (LVEF 31%) in a patient with normal coronaries, or replacing it with a leadless RV pacemaker.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1221',
    batchId: 'phase-7a-batch-25',
    title: 'Anticoagulation Targets and DOAC Contraindication in Mechanical Heart Valves',
    category: 'Valvular heart disease',
    subcategory: 'Mechanical prosthetic valve anticoagulation',
    learningObjective: 'Select appropriate INR targets based on mechanical prosthesis position and thrombogenicity and recognise the Class III contraindication to direct oral anticoagulants.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '52-year-old man',
    medicalHistory: 'Underwent surgical mechanical bileaflet mitral valve replacement (St Jude Medical) 2 years ago for severe rheumatic mitral disease. In sinus rhythm with preserved LVEF (60%) and no prior thromboembolism. Expresses frustration with frequent INR clinic blood tests and asks to switch from warfarin to apixaban 5 mg twice daily.',
    clinicalExamination: 'BP 122/74 mmHg, HR 66 bpm. Crisp mechanical prosthetic closing click, normal examination.',
    clinicalVignette: 'A 52-year-old man with a bileaflet mechanical mitral valve implanted 2 years ago asks to switch from warfarin to apixaban because of frequent INR monitoring. Based on the RE-ALIGN and PROACT Xa trials and the 2025 ESC/EACTS and 2020 ACC/AHA VHD guidelines, what is the correct anticoagulation guidance and target INR?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'Well-functioning bileaflet mechanical MVR, mean gradient 4 mmHg, LVEF 60%', abnormal: false },
      { label: 'Recent INR Values', value: '2.9, 3.1, 2.8 (time in therapeutic range 78%)', abnormal: false }
    ],
    options: [
      'Direct oral anticoagulants (dabigatran, apixaban, rivaroxaban, edoxaban) are strictly CONTRAINDICATED (Class III: Harm) in ALL mechanical heart valves; continue lifelong vitamin K antagonist (warfarin) targeting an INR of 3.0 (range 2.5-3.5) for a mechanical mitral prosthesis, and offer validated patient INR self-monitoring to reduce clinic burden',
      'Switch safely to apixaban 5 mg twice daily because PROACT Xa proved non-inferiority of apixaban in mechanical valves',
      'Switch to dabigatran 150 mg twice daily because RE-ALIGN proved superiority over warfarin',
      'Continue warfarin but lower the target INR to 1.5-2.0 plus aspirin because mechanical mitral valves have lower thrombotic risk than aortic valves',
      'Stop warfarin completely and switch to dual antiplatelet therapy (aspirin plus clopidogrel) after 2 years'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Vitamin K antagonists (warfarin/acenocoumarol) remain the ONLY safe and effective oral anticoagulants for mechanical heart valves (Class I, Level A). Both dabigatran (RE-ALIGN trial—excess valve thrombosis, stroke, and major bleeding) AND apixaban (PROACT Xa trial—stopped early for excess thromboembolism even in the low-thrombogenicity On-X aortic valve!) FAILED against warfarin, making ALL DOACs strictly Class III (Harm) in mechanical valves! Because lower blood flow velocity across the mitral orifice confers higher thrombogenicity than the aortic position, a mechanical MITRAL valve requires a target INR of 3.0 (range 2.5-3.5; ESC/EACTS 2025 & ACC/AHA 2020 Class I), whereas a low-thrombogenicity bileaflet mechanical AORTIC valve without risk factors targets INR 2.5 (range 2.0-3.0; or 1.5-2.0 + low-dose aspirin ONLY for an On-X mechanical aortic valve >3 months post-implant per PROACT!). Patient INR self-monitoring/self-management is Class I recommended to improve TTR and convenience.',
    incorrectOptionExplanations: {
      '1': 'PROACT Xa (2023) was stopped prematurely because apixaban caused significantly MORE valve thrombosis and thromboembolic events than warfarin even in On-X aortic valves—confirming DOACs are contraindicated in ALL mechanical prostheses.',
      '2': 'RE-ALIGN (2013) was stopped early for BOTH higher thromboembolism AND higher major bleeding with dabigatran compared with warfarin.',
      '3': 'Mechanical MITRAL valves carry HIGHER (not lower) thrombotic risk than aortic valves and require INR 3.0 (2.5-3.5); the lower 1.5-2.0 + aspirin target applies ONLY to an On-X mechanical AORTIC valve (>3 months post-op, no extra risk factors).',
      '4': 'Antiplatelet therapy alone cannot prevent catastrophic mechanical valve thrombosis.'
    },
    pathophysiology: 'Mechanical valve carbon/titanium surfaces directly activate the intrinsic contact coagulation pathway (Factors XII -> XI -> IX), generating explosive local thrombin that overwhelms single-target Factor Xa or thrombin inhibitors (DOACs) whereas warfarin simultaneously depletes Factors II, VII, IX, and X.',
    clinicalReasoning: 'Remember all three mechanical-valve INR anchors cleanly: (1) Bileaflet mechanical AORTIC valve, NO risk factors -> INR 2.5 (2.0-3.0) [On-X AVR >3 mo -> INR 1.5-2.0 + low-dose aspirin optional Class IIb]; (2) Bileaflet mechanical AORTIC valve WITH risk factors (AF, LVEF <35%, prior VTE, hypercoagulable) OR mechanical MITRAL valve -> INR 3.0 (2.5-3.5); (3) ALL DOACs -> Class III HARM (RE-ALIGN, PROACT Xa)!',
    clinicalManagementImplications: 'Support patient home INR self-monitoring (Class I ESC/EACTS 2025 to maintain high TTR and reduce clinic visits), counsel on consistent dietary vitamin K intake, and educate on bridging rules for invasive procedures (high-risk mechanical MVR typically requires bridging!).',
    examinationPearl: 'Mechanical heart valves: ALL DOACs are Class III HARM (RE-ALIGN & PROACT Xa failed!); Target INR = 2.5 (2.0-3.0) for low-risk mechanical AVR, INR 3.0 (2.5-3.5) for mechanical MVR (or AVR + risk factors), and home INR self-monitoring is Class I!',
    commonExaminationTrap: 'Switching a mechanical valve patient to apixaban/rivaroxaban or applying the lower On-X aortic valve INR (1.5-2.0) to a mechanical mitral valve.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class III', levelOfEvidence: 'Level B-R' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1222',
    batchId: 'phase-7a-batch-25',
    title: 'Haemodynamic Pitfalls and Contraindications in Acute Severe Aortic Regurgitation',
    category: 'Valvular heart disease',
    subcategory: 'Acute severe aortic regurgitation emergency management',
    learningObjective: 'Recognise the unique haemodynamic presentation of acute severe aortic regurgitation and identify critical treatment contraindications including intra-aortic balloon pump and beta-blockade.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '51-year-old man',
    medicalHistory: 'Admitted with Staphylococcus aureus native-valve infective endocarditis complicated by abrupt leaflet perforation of the non-coronary aortic cusp. Develops sudden severe pulmonary oedema and hypotension over 4 hours.',
    clinicalExamination: 'BP 86/52 mmHg (narrowed pulse pressure—NOT wide!), HR 126 bpm, SpO2 89% on high-flow oxygen. Soft S1, VERY SHORT soft early diastolic murmur at the left sternal border, diffuse bilateral pulmonary crackles, cool mottled extremities.',
    clinicalVignette: 'A 51-year-old man with S. aureus endocarditis develops acute leaflet perforation causing severe acute aortic regurgitation and cardiogenic shock (BP 86/52 mmHg, HR 126 bpm, florid pulmonary oedema). Bedside echocardiography confirms a normal-sized non-dilated LV (LVEDD 49 mm) with torrential AR, steep pressure half-time (140 ms), premature diastolic closure of the mitral valve, and diastolic mitral regurgitation. Urgent surgical AVR is being mobilised. Which bridging intervention is STRICTLY CONTRAINDICATED?',
    investigations: [
      { label: 'Bedside Echo', value: 'Flail perforated non-coronary aortic cusp, severe AR with PHT 140 ms, normal LV size (49 mm), premature mitral valve closure, diastolic MR', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 86/52 mmHg, HR 126 bpm, lactate 4.2 mmol/L', abnormal: true }
    ],
    options: [
      'Cautious intravenous vasodilator (sodium nitroprusside if BP permits) to reduce LV afterload as a bridge to theatre',
      'Intra-aortic balloon pump (IABP) counterpulsation AND aggressive beta-blockade—IABP inflates during diastole to dramatically worsen aortic regurgitation into the LV, while beta-blockers abolish compensatory tachycardia and lengthen diastole, precipitating rapid fatal cardiac arrest',
      'Intravenous inotropic support (dobutamine) to preserve forward cardiac output and maintain mild compensatory tachycardia',
      'Emergency surgical aortic valve replacement as soon as the operating theatre is ready',
      'Endotracheal intubation and mechanical ventilation for refractory hypoxic pulmonary oedema'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In acute severe aortic regurgitation, an unprepared, small, non-compliant left ventricle is suddenly flooded with massive diastolic regurgitant volume, driving LVEDP catastrophically upward (>40-50 mmHg) until it exceeds left atrial pressure in mid-diastole—causing PREMATURE MITRAL VALVE CLOSURE (soft S1), DIASTOLIC MITRAL REGURGITATION, rapid equilibration of aortic and LV diastolic pressures (short soft murmur, narrow pulse pressure, PHT <200 ms!), and fulminant pulmonary oedema/shock. An INTRA-AORTIC BALLOON PUMP (IABP) is ABSOLUTELY CONTRAINDICATED (Class III) because diastolic balloon inflation raises aortic diastolic pressure and blasts even MORE blood backward into the LV! Likewise, BETA-BLOCKERS are avoided because compensatory tachycardia is essential to shorten diastole and limit regurgitant volume; bridge briefly with afterload reduction (nitroprusside if BP allows) and/or inotropes (dobutamine) straight to EMERGENCY SURGERY!',
    incorrectOptionExplanations: {
      '0': 'When systemic blood pressure permits, intravenous nitroprusside reduces LV afterload and forward resistance, decreasing the regurgitant fraction as a temporary bridge to urgent surgery.',
      '2': 'Inotropes (dobutamine/dopamine) augment forward stroke volume and maintain compensatory tachycardia to keep diastolic regurgitant duration short while transferring to theatre.',
      '3': 'Emergency surgical AVR is the ONLY definitive life-saving Class I treatment for acute severe AR with cardiogenic shock/pulmonary oedema.',
      '4': 'Positive-pressure ventilation supports oxygenation and reduces LV transmural afterload in fulminant cardiogenic pulmonary oedema.'
    },
    pathophysiology: 'Unlike chronic AR (which has years to undergo eccentric LV dilation and produce a wide pulse pressure, Quincke/Corrigan signs, and loud long murmur), acute AR strikes a small stiff LV, causing instantaneous LVEDP-aortic equilibration, premature mitral valve closure, low forward output, and shock.',
    clinicalReasoning: 'Memorise the classic Acute vs Chronic Severe AR contrast: Acute AR has (1) NORMAL LV size; (2) NARROW (normal) pulse pressure (no bounding Corrigan pulse!); (3) SHORT, SOFT diastolic murmur & soft S1 (premature mitral closure!); (4) Steep AR pressure half-time (<200 ms) + diastolic MR; (5) TWO STRICT CONTRAINDICATIONS: NO IABP (inflates in diastole -> kills the patient!) and NO BETA-BLOCKERS (slows protective tachycardia -> kills the patient! Except in Type A dissection where cautious anti-impulse HR control balances dissection vs AR under immediate surgical transfer)!',
    clinicalManagementImplications: 'Expedite immediate emergency cardiac surgical AVR without waiting for antibiotic course completion in endocarditis with acute AR shock (Class I ESC 2023 IE & ESC/EACTS 2025 VHD), maintain sinus tachycardia ~100-110 bpm, and strictly avoid IABP.',
    examinationPearl: 'Acute Severe AR (small LV, soft S1/premature MV closure, short soft murmur, PHT <200 ms, diastolic MR) -> EMERGENCY AVR; STRICTLY CONTRAINDICATED: Intra-Aortic Balloon Pump (diastolic inflation worsens AR!) and Beta-Blockers (prolong diastole)!',
    commonExaminationTrap: 'Inserting an IABP for cardiogenic shock in acute severe aortic regurgitation (fatal mistake!) or dismissing severe AR because the diastolic murmur is short and pulse pressure is not wide.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'haemodynamics', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1223',
    batchId: 'phase-7a-batch-25',
    title: 'Early Intervention Triggers in Asymptomatic Very Severe Aortic Stenosis (RECOVERY and AVATAR)',
    category: 'Valvular heart disease',
    subcategory: 'Asymptomatic severe aortic stenosis risk stratification',
    learningObjective: 'Identify high-risk echocardiographic and biomarker triggers for early aortic valve replacement in asymptomatic severe aortic stenosis based on RECOVERY, AVATAR, and 2025 ESC/EACTS VHD guidelines.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old woman',
    medicalHistory: 'Followed in valve clinic for calcific tricuspid aortic stenosis. Completely asymptomatic on brisk daily walking; passed a supervised exercise treadmill test without angina, dyspnoea, or BP drop. Low surgical risk (STS 1.3%).',
    clinicalExamination: 'BP 126/76 mmHg, HR 68 bpm. Slow-rising pulse, absent A2, grade 4/6 late-peaking aortic systolic murmur.',
    clinicalVignette: 'A 64-year-old completely asymptomatic low-surgical-risk woman (negative supervised exercise stress test) undergoes routine annual surveillance echocardiography for calcific aortic stenosis. Her aortic jet velocity (Vmax) has increased from 4.4 m/s last year to 5.2 m/s today (progression +0.8 m/s/year), mean gradient is 64 mmHg, AVA is 0.62 cm2, LVEF is 62%, and serum BNP is 4.2 times the upper limit of normal. Based on RECOVERY, AVATAR, and the 2025 ESC/EACTS VHD guidelines, what is the most appropriate management?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'Vmax 5.2 m/s (4.4 m/s 12 months ago -> +0.8 m/s/yr), mean gradient 64 mmHg, AVA 0.62 cm2, LVEF 62%, heavy valve calcification', abnormal: true },
      { label: 'Biomarker', value: 'BNP 4.2x upper limit of normal (persistently confirmed on repeat testing)', abnormal: true },
      { label: 'Exercise Treadmill Test', value: 'Negative for symptoms and normal BP rise (+22 mmHg)', abnormal: false }
    ],
    options: [
      'Continue 6-monthly watchful waiting indefinitely until syncope or NYHA Class III heart failure develops',
      'Prescribe high-dose atorvastatin 80 mg daily specifically to reverse calcific aortic stenosis progression',
      'Refer for early elective surgical aortic valve replacement (Class IIa) because she meets multiple high-risk asymptomatic triggers (very severe AS Vmax >5.0 m/s / mean gradient >=60 mmHg, rapid progression >=0.3 m/s/yr with severe calcification, and BNP >3x normal) at low procedural risk',
      'Perform urgent balloon aortic valvuloplasty alone',
      'Start high-dose beta-blocker and ACE inhibitor to delay valve replacement by 5 years'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Even with preserved LVEF (62%) and a negative exercise test, this low-risk patient meets THREE independent high-risk asymptomatic triggers recognised by ESC/EACTS VHD and ACC/AHA 2020 guidelines for early elective AVR (Class IIa): (1) Very severe AS (Vmax >5.0 m/s [mean gradient >=60 mmHg]); (2) Rapid haemodynamic progression (>=0.3 m/s/year) with severe calcification; and (3) Persistently markedly elevated BNP (>3x age/sex-corrected normal without other cause). Furthermore, randomised trials—RECOVERY (Vmax >=4.5 m/s, AVA <=0.75 cm2), AVATAR (exercise-test-negative severe AS), and EARLY TAVR—all demonstrated significantly lower cardiovascular death, heart failure hospitalisation, and stroke with early elective AVR compared with conservative watchful waiting.',
    incorrectOptionExplanations: {
      '0': 'Waiting until overt heart failure or syncope in very severe rapidly progressing AS (Vmax 5.2 m/s, +0.8 m/s/yr, BNP 4.2x ULN) exposes the patient to irreversible myocardial fibrosis, sudden cardiac death (~1-2%/yr), and emergency hospitalisation.',
      '1': 'SEAS, SALTIRE, and ASTRONOMER conclusively proved that statins do NOT slow or reverse calcific aortic stenosis progression (though indicated for concurrent ASCVD/dyslipidaemia).',
      '3': 'Balloon aortic valvuloplasty has near-universal restenosis within 6-12 months and is never definitive therapy for low-risk severe AS.',
      '4': 'No pharmacotherapy reverses or significantly delays mechanical progression of severe calcific aortic stenosis.'
    },
    pathophysiology: 'Extreme chronic pressure overload (mean gradient 64 mmHg) induces progressive subendocardial cardiomyocyte apoptosis and irreversible replacement myocardial fibrosis (heralded by BNP >3x ULN and rapid Vmax acceleration) well before overt symptoms or LVEF <50% emerge.',
    clinicalReasoning: 'Know ALL asymptomatic severe AS intervention triggers cold: Class I = LVEF <50% OR abnormal exercise test (symptoms or sustained BP drop >20 mmHg); Class IIa (low procedural risk) = LVEF <55% (ESC/EACTS!), Very severe AS (Vmax >5.0 m/s or MG >=60 mmHg), Rapid progression (>=0.3 m/s/yr + severe calcification), BNP >3x ULN, OR increasingly early intervention in low-risk asymptomatic high-gradient severe AS informed by AVATAR/RECOVERY/EARLY TAVR! At age 64 and low surgical risk, SAVR is preferred over TAVI.',
    clinicalManagementImplications: 'Refer to the Heart Valve Team for timely elective SAVR (discussing mechanical vs durable bioprosthetic valve choice at age 64), complete pre-op coronary imaging (CCTA/ICA), and avoid delaying until irreversible LV fibrosis develops.',
    examinationPearl: 'Asymptomatic severe AS early AVR triggers (low risk): Class I = LVEF <50% or abnormal exercise test; Class IIa = LVEF <55%, Very severe AS (Vmax >5.0 m/s / MG >=60 mmHg), progression >=0.3 m/s/yr + heavy calcification, or BNP >3x ULN (supported by RECOVERY, AVATAR, EARLY TAVR)!',
    commonExaminationTrap: 'Recommending watchful waiting despite Vmax 5.2 m/s, +0.8 m/s/yr progression, and BNP >3x normal solely because the patient passed an exercise test, or prescribing statins to slow AS progression.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' }
    ],
    trialIds: ['trial-early-tavr'],
    relatedModuleLinks: ['qbank', 'echo', 'trials', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1224',
    batchId: 'phase-7a-batch-25',
    title: 'Carcinoid Heart Disease Right-Sided Valvulopathy and Valve Replacement Timing',
    category: 'Valvular heart disease',
    subcategory: 'Carcinoid heart disease and right-sided valvulopathy',
    learningObjective: 'Diagnose carcinoid heart disease from right-sided fixed leaflet thickening and elevated 5-HIAA, explain left-heart sparing, and select appropriate endocrine and surgical valve management.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '61-year-old woman',
    medicalHistory: 'Metastatic ileal neuroendocrine tumour with hepatic metastases diagnosed 3 years ago. Reports episodic facial flushing, watery diarrhoea, and progressive ankle swelling, abdominal distension, and exertional fatigue over 6 months.',
    clinicalExamination: 'BP 112/68 mmHg, HR 82 bpm. Markedly elevated JVP with giant systolic c-V waves, pulsatile hepatomegaly, pansystolic murmur at the left lower sternal edge louder on inspiration (Carvallo sign), and an early diastolic pulmonary murmur.',
    clinicalVignette: 'A 61-year-old woman with metastatic neuroendocrine tumour and hepatic metastases has progressive right heart failure. Urinary 24-hour 5-hydroxyindoleacetic acid (5-HIAA) is 6-fold elevated. Echocardiography shows severely thickened, immobile, retracted tricuspid valve leaflets fixed in a semi-open position causing torrential wide-open tricuspid regurgitation (dagger-shaped CW Doppler envelope) and severe pulmonary regurgitation with moderate RV dilatation and preserved RV systolic function; the mitral and aortic valves are completely normal (and bubble study shows no PFO). Her oncological prognosis is >3 years. What is the most appropriate comprehensive management?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'Thickened, retracted, fixed immobile tricuspid and pulmonary leaflets -> torrential TR (dagger-shaped CW Doppler) + severe PR; normal mitral and aortic valves; negative agitated saline bubble study (no PFO)', abnormal: true },
      { label: '24-Hour Urine 5-HIAA', value: '285 umol/24 h (6x upper limit of normal)', abnormal: true },
      { label: 'Oncological Status', value: 'Well-differentiated Grade 1 ileal NET with stable liver metastases, expected oncological survival >3 years', abnormal: false }
    ],
    options: [
      'Surgical valve replacement is contraindicated in all patients with hepatic metastases',
      'Perform percutaneous balloon tricuspid valvuloplasty alone',
      'Implant mechanical tricuspid and pulmonary prostheses as preferred first-line devices',
      'Optimise somatostatin analogue therapy (octreotide/lanreotide, plus telotristat if needed) to suppress serotonin/5-HIAA, treat volume overload with loop diuretics, and refer early for surgical bioprosthetic tricuspid (and concomitant pulmonary) valve replacement under perioperative IV octreotide infusion BEFORE irreversible RV failure develops',
      'Initiate oral anticoagulation alone because carcinoid plaques are purely thrombotic and dissolve on warfarin'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Carcinoid heart disease (Hedinger syndrome) develops when serotonin and vasoactive peptides released by hepatic neuroendocrine metastases escape hepatic metabolism and reach the right heart via the inferior vena cava, inducing fibrous endocardial plaques that thicken, retract, and freeze the tricuspid and pulmonary valves in a semi-open position (causing torrential TR and PR/PS). The left heart is spared because pulmonary vascular monoamine oxidase (MAO) inactivates serotonin as blood crosses the lungs (unless a PFO/ASD, bronchial NET, or massive serotonin overload exists!). In patients with controlled/indolent NET (>12 months expected oncological survival) and severe symptomatic right-sided valvulopathy (or progressive RV dilatation), EARLY SURGICAL BIOPROSTHETIC tricuspid and pulmonary valve replacement—covered by perioperative continuous IV octreotide infusion to prevent fatal intraoperative carcinoid crisis—dramatically improves symptoms and survival (bioprostheses are strongly preferred over mechanical valves in the right heart to avoid high right-sided prosthetic thrombosis and allow future liver-directed interventions/biopsies without lifelong warfarin!).',
    incorrectOptionExplanations: {
      '0': 'Well-differentiated metastatic NETs often have multi-year survival; right heart failure—not tumour burden—is the main killer in carcinoid heart disease, making early valve surgery strongly indicated when oncological prognosis exceeds ~1 year.',
      '1': 'Balloon valvuloplasty worsens torrential tricuspid regurgitation and fails in fibrotic retracted carcinoid plaques.',
      '2': 'Bioprosthetic valves are strongly preferred over mechanical valves in carcinoid heart disease due to very high thrombosis rates of right-sided mechanical valves AND frequent need for hepatic embolisation/biopsies/anticoagulation interruptions.',
      '4': 'Carcinoid plaques consist of myofibroblasts, collagen, and mucopolysaccharide matrix—NOT thrombus—and do not dissolve with anticoagulation.'
    },
    pathophysiology: 'Serotonin stimulates 5-HT2B receptors on right-sided valvular interstitial cells (identical mechanism to fenfluramine/ergot/pergolide valvulopathy!), promoting fibrous plaque deposition on the ventricular side of tricuspid leaflets and arterial side of pulmonary cusps, whereas pulmonary endothelial MAO protects the left-sided valves.',
    clinicalReasoning: 'Remember all five high-yield carcinoid heart disease facts: (1) Requires liver metastases (or ovarian/retroperitoneal NET bypassing portal vein); (2) Left heart spared because lung MAO degrades serotonin (ALWAYS do an agitated saline bubble study to exclude PFO—if PFO present, close it at surgery!); (3) Echo hallmark = thickened, frozen semi-open TV/PV leaflets + "dagger-shaped" triangular CW Doppler TR signal (rapid RA-RV pressure equalisation); (4) Choose BIOPROSTHETIC TVR + PVR (not mechanical!); (5) MANDATORY perioperative IV OCTREOTIDE infusion to prevent lethal carcinoid crisis (hypotension/bronchospasm/flushing)!',
    clinicalManagementImplications: 'Coordinate a joint Cardiology-Cardiothoracic-Oncology-Anaesthesia MDT, check NT-proBNP and serial echoes every 6 months in carcinoid syndrome, verify PFO closure if present, and maintain somatostatin analogue control postoperatively to slow bioprosthetic plaque deposition.',
    examinationPearl: 'Carcinoid heart disease: fixed semi-open TV/PV leaflets + dagger-shaped TR Doppler (left valves spared by lung MAO unless PFO present!) -> Somatostatin analogue + EARLY BIOPROSTHETIC TVR/PVR under mandatory perioperative IV OCTREOTIDE cover!',
    commonExaminationTrap: 'Choosing mechanical right-sided valves in carcinoid heart disease, forgetting perioperative IV octreotide prophylaxis, or failing to check for a PFO when left-sided valves are involved.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1225',
    batchId: 'phase-7a-batch-25',
    title: 'Mitral Paravalvular Leak Causing Mechanical Haemolysis and Transcatheter Closure',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic paravalvular regurgitation and haemolysis',
    learningObjective: 'Diagnose symptomatic prosthetic paravalvular leak complicated by mechanical haemolytic anaemia and select surgical versus transcatheter closure based on surgical risk and endocarditis exclusion.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '73-year-old man',
    medicalHistory: 'Two prior sternotomies—most recently a surgical bioprosthetic mitral valve replacement 18 months ago. Presents with NYHA Class III exertional dyspnoea, dark tea-coloured urine, and recurrent severe anaemia requiring 6 units of packed red blood cells over the past 3 months despite normal upper/lower GI endoscopy.',
    clinicalExamination: 'BP 118/68 mmHg, HR 84 bpm, afebrile, mild scleral icterus. Holosystolic apical murmur radiating to axilla, bibasal crackles.',
    clinicalVignette: 'A 73-year-old afebrile man with two prior sternotomies (high redo surgical risk, STS 10%) presents with NYHA Class III heart failure and transfusion-dependent intravascular haemolytic anaemia (Hb 76 g/L, LDH 1,640 U/L, undetectable haptoglobin, 6% reticulocytes, schistocytes on blood smear, negative Coombs test). Three sets of blood cultures and 18F-FDG PET/CT rigorously exclude infective endocarditis. 3D transoesophageal echocardiography demonstrates a stable, non-rocking mitral bioprosthesis with a single well-defined 9 x 4 mm crescentic posteromedial paravalvular leak causing severe paravalvular regurgitation. What is the most appropriate definitive management?',
    investigations: [
      { label: 'Haemolysis Panel', value: 'Hb 76 g/L, LDH 1,640 U/L, haptoglobin <0.08 g/L, reticulocytes 6.2%, schistocytes present, direct antiglobulin (Coombs) negative', abnormal: true },
      { label: '3D Transoesophageal Echo', value: 'Well-seated non-rocking mitral bioprosthesis; single 9 x 4 mm posteromedial paravalvular defect with severe eccentric high-velocity regurgitant jet', abnormal: true },
      { label: 'Infection Workup', value: '3/3 blood cultures sterile, CRP normal, 18F-FDG PET/CT negative for prosthetic endocarditis', abnormal: false }
    ],
    options: [
      'Conservative management with lifelong weekly blood transfusions and oral prednisolone for autoimmune haemolysis',
      'Immediate systemic intravenous alteplase to dissolve paravalvular pannus',
      'Mandatory third high-risk open sternotomy regardless of surgical risk because transcatheter closure is contraindicated for haemolysis',
      'Stop all heart failure medications and initiate erythropoietin monotherapy as definitive cure',
      'Heart Team referral for percutaneous transcatheter paravalvular leak closure (using dedicated vascular/PVL occluder plugs under 3D TOE guidance) in an experienced structural heart centre'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Clinically significant prosthetic paravalvular leak (PVL) causing NYHA III-IV heart failure and/or intractable transfusion-dependent intravascular mechanical haemolytic anaemia (high LDH, undetectable haptoglobin, schistocytes, negative Coombs test) is a Class I indication for intervention under ESC/EACTS 2025 and ACC/AHA 2020 VHD guidelines. While redo surgery is Class I when active infective endocarditis, extensive dehiscence (>30% circumference / rocking prosthesis), or low surgical risk is present, PERCUTANEOUS TRANSCATHETER PVL CLOSURE (Class IIa) in an experienced Heart Valve Centre is the preferred strategy in HIGH-SURGICAL-RISK patients (here 2 prior sternotomies, STS 10%) with an anatomically suitable focal non-rocking defect and rigorously excluded endocarditis!',
    incorrectOptionExplanations: {
      '0': 'Negative Coombs test with schistocytes and prosthetic regurgitation proves mechanical shearing haemolysis (NOT autoimmune haemolysis—steroids are useless!), and chronic transfusions cause iron overload without correcting severe heart failure.',
      '1': 'Thrombolysis treats acute obstructive mechanical valve thrombosis, not an anatomical suture-ring paravalvular dehiscence.',
      '2': 'Transcatheter PVL closure is specifically Class IIa endorsed for BOTH heart failure AND intractable mechanical haemolysis in high-surgical-risk patients with anatomically suitable, infection-free defects.',
      '3': 'Iron/folate/erythropoietin provide only temporary supportive adjuncts and cannot resolve severe mechanical shearing haemolysis or severe paravalvular MR.'
    },
    pathophysiology: 'High-velocity systolic blood jets forced through a narrow rigid calcified suture-ring dehiscence generate intense fluid shear stress that mechanically fractures red blood cells (intravascular microangiopathic haemolysis) while overloading the left atrium and pulmonary vasculature.',
    clinicalReasoning: 'Always run through the exact 3-item PVL decision checklist before choosing transcatheter closure vs redo surgery: (1) RULE OUT INFECTIVE ENDOCARDITIS FIRST (active IE = strict contraindication to transcatheter plug -> must do surgery!); (2) CHECK VALVE STABILITY (rocking prosthesis / >25-30% circumferential dehiscence = surgery!); (3) ASSESS SURGICAL RISK & DEFECT ANATOMY (high surgical risk + focal discrete defect on 3D TOE -> Transcatheter PVL closure under 3D TOE/fluoroscopic fusion guidance!).',
    clinicalManagementImplications: 'Provide folate and iron supplementation while expediting structural Heart Team intervention, verify zero interference of the occluder disc with prosthetic leaflet motion on real-time 3D TOE before final release, and follow serial LDH/Hb post-closure.',
    examinationPearl: 'Prosthetic valve + severe anaemia + high LDH + undetectable haptoglobin + schistocytes + negative Coombs = Mechanical Haemolysis from Paravalvular Leak -> Exclude IE & rocking valve first, then Transcatheter PVL closure (Class IIa) if high surgical risk!',
    commonExaminationTrap: 'Performing transcatheter PVL closure without first ruling out active infective endocarditis or a rocking unstable valve, or treating mechanical haemolysis with steroids.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'guidelines']
  })
];
