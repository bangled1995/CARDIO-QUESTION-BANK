/**
 * Phase 7A General Cardiology Question Bank — Batch 8B (GC-0364 to GC-0375)
 * Categories: Arrhythmias (4), Electrophysiology and cardiac devices (3),
 * Valvular heart disease (5).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_08B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0364',
    batchId: 'phase-7a-batch-08',
    title: 'Multifocal atrial tachycardia (MAT) — ECG recognition in COPD and avoidance of electrical cardioversion',
    category: 'Arrhythmias',
    subcategory: 'Supraventricular arrhythmias — multifocal atrial tachycardia',
    learningObjective: 'Diagnose multifocal atrial tachycardia (>=3 distinct P-wave morphologies with variable PR/PP/RR intervals and rate >100 bpm in severe COPD/hypoxia) and manage by correcting the underlying pulmonary/electrolyte trigger plus IV magnesium and verapamil/cardioselective beta-blocker while avoiding ineffective electrical cardioversion and digoxin.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '74-year-old man with severe GOLD Stage IV COPD admitted with an acute infective exacerbation and worsening dyspnoea.',
    medicalHistory: 'Severe COPD on home oxygen and frequent nebulised salbutamol/theophylline; preserved LVEF 58%, no prior atrial fibrillation.',
    clinicalExamination: 'BP 118/72 mmHg, HR 136 bpm irregularly irregular, RR 28/min, SpO2 87% on air, bilateral expiratory wheeze, barrel chest.',
    clinicalVignette:
      'A 74-year-old man admitted with an acute COPD exacerbation (PaO2 54 mmHg, PaCO2 58 mmHg, K+ 3.1 mmol/L, Mg2+ 0.58 mmol/L) has a narrow-complex irregular tachycardia at 136 bpm. Careful inspection of his 12-lead ECG shows an isoelectric baseline between distinct, discrete P waves with FOUR different P-wave morphologies in lead II, variable PR intervals, and irregular R-R intervals. What is the rhythm diagnosis and the most appropriate management?',
    investigations: [
      { label: '12-Lead ECG', value: 'Irregular narrow-complex tachycardia at 136 bpm with >=3 (4) distinct P-wave morphologies, variable PR/PP intervals, and clear isoelectric baseline', abnormal: true },
      { label: 'ABG & Electrolytes', value: 'Hypoxaemia (SpO2 87%), hypercapnia, K+ 3.1 mmol/L, Mg2+ 0.58 mmol/L', abnormal: true },
    ],
    options: [
      'Synchronised biphasic DC electrical cardioversion at 150 J immediately to restore sinus rhythm',
      'Intravenous digoxin loading 500 mcg followed by maintenance digoxin as first-line rhythm conversion therapy',
      'Intravenous adenosine 6 mg -> 12 mg rapid bolus to permanently terminate the automatic atrial foci',
      'MULTIFOCAL ATRIAL TACHYCARDIA (MAT — >=3 distinct P-wave morphologies, irregular rate >100 bpm, isoelectric baseline); treat the UNDERLYING TRIGGER FIRST (controlled oxygen/bronchodilator optimisation/steroids/antibiotics, withdraw theophylline/excess beta-agonists, aggressively replete POTASSIUM and INTRAVENOUS MAGNESIUM SULPHATE!), and if persistent rapid rate requires slowing, use VERAPAMIL/DILTIAZEM or a cautious cardioselective BETA-1 BLOCKER (metoprolol) — AVOIDING DC electrical cardioversion (ineffective in enhanced automaticity!)',
      'Emergency catheter ablation of the cavotricuspid isthmus',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'MULTIFOCAL ATRIAL TACHYCARDIA (MAT) is frequently misdiagnosed as atrial fibrillation because both are irregularly irregular narrow-complex tachycardias! The decisive ECG distinction is: MAT displays DISCRETE P WAVES with an ISOELECTRIC BASELINE, >=3 DISTINCT P-WAVE MORPHOLOGIES in the same lead, variable PR/PP/RR intervals, and atrial/ventricular rate >100 bpm (if rate <100 bpm, it is "wandering atrial pacemaker"). MAT occurs classically in acute severe COPD exacerbations (~60% of cases!), hypoxia, hypercapnia, pulmonary hypertension, hypokalaemia, hypomagnesaemia, and theophylline/beta-agonist toxicity. Because MAT is driven by ENHANCED AUTOMATICITY / TRIGGERED ACTIVITY across multiple stressed atrial foci (NOT a single macro-re-entrant circuit!), SYNCHRONISED DC CARDIOVERSION IS COMPLETELY INEFFECTIVE (Class III!)! Management (2019 ESC SVT & 2015 ACC/AHA/HRS SVT Guidelines): (1) Treat the UNDERLYING PULMONARY/METABOLIC CAUSE (oxygen, COPD therapy, stop theophylline/excess beta-agonists); (2) Aggressively replete K+ and administer INTRAVENOUS MAGNESIUM SULPHATE (2 g IV — even in normomagnesaemic patients, Mg2+ suppresses triggered atrial foci and often restores sinus rhythm!); (3) For persistent rapid rate control: IV/oral VERAPAMIL or DILTIAZEM (Class IIa — preferred in active severe bronchospasm) or cautious cardioselective METOPROLOL (if bronchospasm controlled and LVEF preserved). Avoid digoxin (ineffective and high toxicity risk in hypoxaemic/hypokalaemic COPD)!',
    incorrectOptionExplanations: {
      '0': 'DC cardioversion terminates RE-ENTRANT arrhythmias (AF/flutter/AVNRT), NOT automatic/triggered multifocal atrial rhythms — shocking MAT fails immediately and risks sedation-induced respiratory arrest in hypercapnic COPD!',
      '1': 'Digoxin is ineffective for MAT and carries extreme risk of lethal digoxin-induced arrhythmias in hypoxaemic, hypokalaemic COPD patients!',
      '2': 'Adenosine transiently blocks the AV node for seconds without terminating automatic atrial foci.',
      '4': 'Cavotricuspid isthmus ablation cures typical macro-re-entrant atrial flutter, not multifocal automatic tachycardia.',
    },
    pathophysiology:
      'Hypoxia, hypercapnia, right atrial stretch, hypokalaemia/hypomagnesaemia, and excess catecholamines/theophylline induce intracellular calcium overload and delayed afterdepolarisations (triggered activity) across multiple ectopic atrial foci.',
    clinicalReasoning:
      'Irregular tachycardia >100 bpm + COPD + >=3 distinct P-wave shapes + isoelectric baseline = MAT -> Fix hypoxia/COPD/theophylline + replete K+/IV MgSO4 + Verapamil/Diltiazem (or cautious metoprolol). NEVER cardiovert (automatic mechanism) and avoid digoxin!',
    clinicalManagementImplications:
      'Always examine lead II closely before calling an irregular narrow-complex tachycardia "AF" in a COPD patient — misdiagnosing MAT as AF leads to futile DC cardioversion and inappropriate antiarrhythmics.',
    examinationPearl:
      'Multifocal Atrial Tachycardia (MAT = >=3 distinct P-wave morphologies, irregular HR >100 bpm, COPD): Driven by triggered/automatic foci -> DC CARDIOVERSION FAILS! Treat underlying COPD/hypoxia + IV MAGNESIUM + K+ repletion + Verapamil/Diltiazem (avoid digoxin)!',
    commonExaminationTrap:
      'Misdiagnosing MAT as atrial fibrillation and attempting DC electrical cardioversion or digoxin loading.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0365',
    batchId: 'phase-7a-batch-08',
    title: 'Brugada syndrome — fever-induced Type 1 coved ECG, drug avoidance, ICD indications, and quinidine/isoproterenol electrical storm therapy',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies — Brugada syndrome management and storm therapy',
    learningObjective: 'Manage Brugada syndrome (spontaneous or fever/sodium-blocker-induced Type 1 coved ST elevation >=2 mm in V1–V2): aggressive fever treatment, strict avoidance of BrugadaDrugs.org sodium-channel blockers, ICD for survived cardiac arrest or arrhythmic syncope, and isoproterenol (acute) plus quinidine (chronic) for recurrent VF/electrical storm.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '38-year-old Southeast Asian man with known Brugada syndrome (prior nocturnal arrhythmic syncope and an implanted ICD) admitted with influenza pneumonia and high fever (39.6°C).',
    medicalHistory: 'Spontaneous Type 1 Brugada ECG pattern (SCN5A loss-of-function sodium channel variant); dual-chamber ICD implanted 2 years ago; previously completely free of shocks.',
    clinicalExamination: 'Temp 39.6°C, BP 114/68 mmHg, HR 104 bpm, diaphoretic, receiving recurrent appropriate ICD shocks for polymorphic VT/VF triggered by short-coupled PVCs.',
    clinicalVignette:
      'A 38-year-old man with Brugada syndrome and an ICD develops a febrile viral pneumonia (39.6°C). His ECG shows dramatic accentuation of Type 1 coved ST elevation (4 mm) in leads V1–V2, and he experiences FOUR appropriate ICD shocks for recurrent polymorphic VT/VF within 2 hours (Brugada electrical storm). Under the 2022 ESC Ventricular Arrhythmias and SCD Guidelines, what is the specific life-saving acute pharmacological therapy (in addition to aggressive antipyretics/cooling)?',
    investigations: [
      { label: '12-Lead ECG (at 39.6°C)', value: 'Pronounced Type 1 coved ST elevation (4 mm) followed by negative T wave in V1–V2', abnormal: true },
      { label: 'ICD Telemetry', value: '4 appropriate ICD shocks in 2 hours for short-coupled PVC-triggered VF', abnormal: true },
    ],
    options: [
      'Intravenous flecainide or procainamide infusion to suppress the triggering premature ventricular complexes',
      'Intravenous propranolol infusion to maximise cardiac vagal tone and slow heart rate below 55 bpm',
      'Intravenous amiodarone loading followed by chronic oral amiodarone as the Class I specific Brugada storm antidote',
      'Intravenous lidocaine bolus and continuous infusion',
      'Aggressive ANTIPYRETICS / ACTIVE COOLING (fever accelerates inactivation of mutant SCN5A sodium channels!) PLUS continuous INTRAVENOUS ISOPROTERENOL INFUSION (Class IIa — beta-adrenergic stimulation augments I_Ca-L inward calcium current, restores the RV epicardial action potential dome, normalises ST elevation, and rapidly abolishes Brugada VF storm!), followed by oral QUINIDINE (Class IIa — potent I_to potassium channel blocker preventing recurrent VF!) and consideration of RV epicardial substrate catheter ablation if refractory!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Brugada syndrome (loss-of-function Na+ channel SCN5A in ~20–25% -> unopposed transient outward potassium current I_to in RV outflow tract epicardium -> loss of action potential dome -> phase 2 re-entry and VF!) has an EXACT OPPOSITE pharmacology to ischaemic VT/LQTS/CPVT — making it a favourite specialist board trap! High-yield 2022 ESC VA/SCD rules: (1) FEVER IS A LETHAL TRIGGER (high temperature accelerates premature inactivation of defective Nav1.5 sodium channels!) -> AGGRESSIVE PARACETAMOL/COOLING IS CLASS I! (2) STRICT AVOIDANCE of Class IA (procainamide/ajmaline), Class IC (flecainide/propafenone), tricyclic antidepressants, lithium, cocaine, excessive alcohol, and heavy meals (BrugadaDrugs.org — Class I!); (3) ACUTE ELECTRICAL STORM ANTIDOTE: INTRAVENOUS ISOPROTERENOL (Class IIa — increases heart rate and augments inward L-type calcium current I_Ca-L, restoring the epicardial dome and instantaneously extinguishing VF storm! Contrast: Beta-blockers and vagal surges WORSEN Brugada VF!); (4) CHRONIC ANTIARRHYTHMIC PREVENTION: Oral QUINIDINE (Class IIa — uniquely blocks the pathogenic I_to outward potassium current despite being Class IA!); (5) Refractory recurrent VF shocks -> RVOT EPICARDIAL CATHETER ABLATION (Class IIa)!',
    incorrectOptionExplanations: {
      '0': 'Flecainide and procainamide are potent SODIUM-CHANNEL BLOCKERS used to PROVOKE/unmask Brugada syndrome — giving them during a Brugada storm is LETHAL (precipitates incessant refractory VF)!',
      '1': 'High vagal tone and bradycardia (classically nocturnal sleep!) TRIGGER Brugada VF; beta-blockade with propranolol worsens ST elevation and Brugada storm!',
      '2': 'Amiodarone is NOT effective for Brugada VF storm (and its sodium-blocking/bradycardic effects can worsen it); ISOPROTERENOL (acute) and QUINIDINE (chronic) are the specific Brugada therapies!',
      '3': 'Lidocaine (Class IB sodium-channel blocker) does not abolish phase 2 re-entry in Brugada storm and is ineffective.',
    },
    pathophysiology:
      'Elevated body temperature accelerates defective SCN5A sodium-channel inactivation, leaving unopposed epicardial I_to potassium efflux that collapses the RVOT action potential dome; beta-agonist isoproterenol boosts inward I_Ca-L and quinidine blocks I_to to restore transmural repolarisation homogeneity.',
    clinicalReasoning:
      'Brugada VF storm (39.6°C + coved V1–V2 ST elevation): (1) Aggressive antipyretics/cooling; (2) IV ISOPROTERENOL (acute storm terminator — boosts I_Ca-L!); (3) Oral QUINIDINE (chronic — blocks I_to!); (4) RVOT epicardial ablation if refractory. NEVER give flecainide/procainamide or beta-blockers!',
    clinicalManagementImplications:
      'Educate every Brugada patient to treat ANY fever >38°C immediately with paracetamol and seek ECG monitoring if febrile, carry the BrugadaDrugs.org avoidance list, and screen first-degree relatives (high-intercostal-space V1–V2 ECGs).',
    examinationPearl:
      'Brugada VF Storm exact antidotes (2022 ESC): Aggressive COOLING/antipyretics + IV ISOPROTERENOL (acutely restores I_Ca-L!) + Oral QUINIDINE (chronically blocks I_to!) + RVOT epicardial ablation! NEVER give flecainide, procainamide, or propranolol!',
    commonExaminationTrap:
      'Treating Brugada VF storm like ischaemic VT storm with propranolol/amiodarone or giving sodium-channel blockers (flecainide/procainamide).',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0366',
    batchId: 'phase-7a-batch-08',
    title: 'Catecholaminergic polymorphic ventricular tachycardia (CPVT) — bidirectional VT, nadolol + flecainide, and ICD shock-storm danger',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies — CPVT (RYR2/CASQ2) management',
    learningObjective: 'Diagnose catecholaminergic polymorphic ventricular tachycardia (CPVT — normal resting ECG/QTc, reproducible exercise/emotion-triggered bidirectional or polymorphic VT, RYR2/CASQ2 mutations) and treat first-line with non-selective beta-blockers (nadolol), add flecainide (Class IIa) and left cardiac sympathetic denervation (LCSD) for breakthroughs, while recognising the extreme danger of catecholamine-driven ICD shock storms.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '15-year-old girl referred after two episodes of syncope triggered by swimming and sudden emotional fright.',
    medicalHistory: 'Completely normal baseline 12-lead ECG (QTc 405 ms) and normal transthoracic echocardiogram.',
    clinicalExamination: 'BP 108/66 mmHg, HR 68 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 15-year-old girl with a completely normal resting ECG (QTc 405 ms) and structurally normal heart undergoes exercise stress testing for swimming-triggered syncope. At heart rate 135 bpm, isolated monomorphic PVCs appear, progressing at 155 bpm to bigeminy and a 7-beat burst of BIDIRECTIONAL VENTRICULAR TACHYCARDIA (beat-to-beat 180° alternation of QRS axis) that resolves completely during recovery. Genetic testing identifies a pathogenic RYR2 (cardiac ryanodine receptor) mutation. Under the 2022 ESC VA/SCD Guidelines, what is the cornerstone medical regimen (and key escalation if arrhythmias persist on beta-blocker)?',
    investigations: [
      { label: 'Resting ECG & Echo', value: 'Normal sinus rhythm, QTc 405 ms; structurally normal heart', abnormal: false },
      { label: 'Exercise Stress Test', value: 'Reproducible adrenergic progression: PVCs (HR 135) -> bigeminy -> BIDIRECTIONAL VT (HR 155) -> resolves in recovery', abnormal: true },
      { label: 'Genetics', value: 'Pathogenic autosomal-dominant RYR2 gain-of-function variant', abnormal: true },
    ],
    options: [
      'Start a maximally tolerated NON-SELECTIVE BETA-BLOCKER (NADOLOL or PROPRANOLOL — Class I, Level C; superior to beta-1 selective agents!), enforce competitive/strenuous exercise avoidance (Class I), ADD FLECAINIDE (Class IIa — directly inhibits RYR2 spontaneous sarcoplasmic reticulum Ca2+ leak!) if exercise-induced arrhythmias or syncope persist on beta-blocker, and consider LEFT CARDIAC SYMPATHETIC DENERVATION (LCSD, Class IIa) — reserving ICD strictly for cardiac arrest survivors or syncope/VT refractory to beta-blocker + flecainide (because painful ICD shocks unleash catecholamine storms that can be LETHAL in CPVT!)',
      'Implant a primary prevention ICD immediately as standalone therapy without beta-blockers so she can continue competitive swimming',
      'Prescribe oral digoxin plus verapamil as first-line monotherapy',
      'Treat with oral quinidine and intravenous isoproterenol because bidirectional VT indicates Brugada syndrome',
      'Reassure her that exercise-induced bidirectional VT with a normal resting QTc is benign idiopathic RVOT tachycardia',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CATECHOLAMINERGIC POLYMORPHIC VENTRICULAR TACHYCARDIA (CPVT) is one of the deadliest inherited channelopathies in children/adolescents! Classic presentation: NORMAL resting ECG (normal QTc!), structurally normal heart, syncope/cardiac arrest during EXERCISE (classically SWIMMING!) or acute emotional stress, and reproducible progression during exercise testing (starting ~110–130 bpm) from PVCs -> bigeminy -> classic BIDIRECTIONAL VT (180° beat-to-beat axis flip!) -> polymorphic VT/VF. Caused by autosomal-dominant RYR2 (cardiac ryanodine receptor, ~60%) or autosomal-recessive CASQ2 (calsequestrin-2) mutations causing diastolic sarcoplasmic reticulum Ca2+ leak and delayed afterdepolarisations under adrenergic surge! Under 2022 ESC VA/SCD Guidelines: (1) NON-SELECTIVE BETA-BLOCKER (NADOLOL preferred, or propranolol — Class I; markedly superior to metoprolol/atenolol!) + avoidance of competitive/strenuous exercise (Class I); (2) ADD FLECAINIDE (Class IIa — uniquely blocks open RYR2 channels directly, suppressing Ca2+ sparks!) for persistent exercise arrhythmias/syncope despite beta-blocker; (3) LEFT CARDIAC SYMPATHETIC DENERVATION (LCSD, Class IIa) for refractory symptoms or beta-blocker intolerance; (4) CRITICAL ICD CAVEAT: ICDs in CPVT are a DOUBLE-EDGED SWORD — painful shocks trigger massive adrenaline surges -> incessant lethal VT/VF storms (and shocks often fail to terminate bidirectional VT!) -> reserve ICD ONLY for aborted cardiac arrest or syncope/VT refractory to beta-blocker + flecainide (and ALWAYS program very high VF-only detection zones with long delays)!',
    incorrectOptionExplanations: {
      '1': 'Implanting an ICD WITHOUT beta-blocker in CPVT is potentially LETHAL: the first shock provokes a massive adrenergic surge causing endless refractory VF shock storm!',
      '2': 'Digoxin CAUSES intracellular Ca2+ overload and bidirectional VT itself — giving digoxin in CPVT is dangerously counterproductive!',
      '3': 'Isoproterenol (a potent beta-agonist!) provokes fatal polymorphic VT/VF in CPVT! (Isoproterenol is for Brugada/pause-dependent torsades, NEVER CPVT!)',
      '4': 'Bidirectional/polymorphic VT during exercise in a child with swimming syncope is classic malignant CPVT, NEVER benign monomorphic idiopathic RVOT VT.',
    },
    pathophysiology:
      'Gain-of-function RYR2 mutations cause beta-adrenergic-stimulated diastolic Ca2+ release from the sarcoplasmic reticulum, activating the Na+/Ca2+ exchanger (NCX) to produce delayed afterdepolarisations and alternating Purkinje-origin bidirectional VT.',
    clinicalReasoning:
      'Normal resting ECG/QTc + swimming/exercise syncope + exercise-induced BIDIRECTIONAL VT + RYR2 = CPVT -> (1) NADOLOL (non-selective BB, Class I) + avoid competitive sports; (2) Add FLECAINIDE (direct RYR2 blocker, Class IIa); (3) LCSD (Class IIa); (4) ICD ONLY if arrest or refractory to BB+flecainide (danger of adrenergic shock storm!).',
    clinicalManagementImplications:
      'Perform exercise stress testing on therapy to verify complete suppression of couplets/VT, enforce strict 100% medication adherence (even a single missed nadolol dose can be fatal!), and offer cascade RYR2 testing to all first-degree relatives.',
    examinationPearl:
      'CPVT (normal resting ECG/QTc + exercise/swimming syncope + BIDIRECTIONAL VT + RYR2): 1st line = NADOLOL (non-selective BB) + no competitive sports; 2nd line = FLECAINIDE (blocks RYR2 Ca2+ leak!) -> LCSD! Beware ICD shock-induced catecholamine storm!',
    commonExaminationTrap:
      'Implanting an ICD as standalone first-line therapy without nadolol + flecainide, or giving digoxin/isoproterenol.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0367',
    batchId: 'phase-7a-batch-08',
    title: 'Device-detected subclinical atrial fibrillation (SCAF / AHRE) anticoagulation trade-off — NOAH-AFNET 6 and ARTESiA trials',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation — device-detected subclinical AF anticoagulation',
    learningObjective: 'Interpret NOAH-AFNET 6 (edoxaban) and ARTESiA (apixaban) for pacemaker/ICD-detected subclinical atrial fibrillation (SCAF / AHRE) without clinical ECG-documented AF, balancing the very low baseline stroke rate (~1%/year) and modest absolute ischaemic stroke reduction against a ~1.5–2x increase in major bleeding, reserving OAC primarily for high thromboembolic/low bleeding risk or longer (>=24 h) episodes (2024 ESC AF Guidelines).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '76-year-old man with a dual-chamber pacemaker implanted for complete heart block attending routine device interrogation.',
    medicalHistory: 'Hypertension, type 2 diabetes mellitus, prior lacunar stroke 4 years ago (CHA2DS2-VA = 5); no bleeding history, eGFR 72, no prior clinical ECG-documented AF.',
    clinicalExamination: 'BP 128/76 mmHg, HR 66 bpm regular, asymptomatic.',
    clinicalVignette:
      'A 76-year-old man with a dual-chamber pacemaker (CHA2DS2-VA = 5, prior stroke, low bleeding risk) has NEVER had clinical ECG-documented atrial fibrillation. Routine pacemaker interrogation detects three device-detected atrial high-rate episodes (AHREs / subclinical AF) over the past 6 months, the longest lasting 11 hours (verified as true atrial fibrillation on stored intracardiac electrograms). Based on the landmark NOAH-AFNET 6 and ARTESiA trials and the 2024 ESC AF Guidelines, what is the accurate interpretation of anticoagulation evidence in device-detected subclinical AF?',
    investigations: [
      { label: 'Pacemaker Interrogation', value: '3 verified AHRE / SCAF episodes over 6 months; longest episode 11 hours (between 6 min and 24 h); zero clinical 12-lead ECG AF', abnormal: true },
      { label: 'Stroke & Bleeding Risk', value: 'CHA2DS2-VA = 5 (prior ischaemic stroke); low bleeding risk', abnormal: true },
    ],
    options: [
      'Device-detected SCAF carries the exact same ~5–8%/year stroke risk as clinical AF, so anticoagulation is Class I mandatory for every episode >=6 minutes regardless of CHA2DS2-VA or bleeding risk',
      'In device-detected subclinical AF (NOAH-AFNET 6 & ARTESiA), the baseline ischaemic stroke rate is markedly LOWER (~1.0–1.2%/year) than in clinical AF: apixaban (ARTESiA) reduced stroke/systemic embolism by 37% (0.78% vs 1.24%/yr, HR 0.63 — including ~50% fewer disabling/fatal strokes!) at the cost of significantly HIGHER MAJOR BLEEDING (~1.5–1.7%/yr vs ~0.9–1.1%/yr, HR ~1.8–2.1 in both trials, with NOAH-AFNET 6 stopped early for bleeding/futility!); therefore, under the 2024 ESC AF Guidelines, DOAC therapy MAY BE CONSIDERED (Class IIb, Level B) specifically in patients with HIGH THROMBOEMBOLIC RISK (such as CHA2DS2-VA >=4 or prior stroke) AND LOW BLEEDING RISK (and closely monitor for progression to >=24 h or clinical AF!)',
      'Both NOAH-AFNET 6 and ARTESiA proved that oral anticoagulation increases ischaemic stroke rates and is Class III contraindicated in all SCAF patients',
      'Replace DOACs with daily aspirin 75 mg because aspirin proved superior to apixaban in ARTESiA',
      'Perform immediate catheter pulmonary vein isolation for asymptomatic 11-hour pacemaker-detected AHREs',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Device-detected SUBCLINICAL ATRIAL FIBRILLATION (SCAF / atrial high-rate episodes [AHRE] >=6 minutes detected by pacemakers/ICDs/ILRs WITHOUT surface ECG-documented clinical AF) was definitively clarified by two landmark 2023 NEJM trials! (1) NOAH-AFNET 6 (edoxaban vs placebo/aspirin, n=2,536, median AHRE 2.8 h): STOPPED EARLY for futility on primary composite (CV death/stroke/SE: 3.2% vs 4.0%/yr, HR 0.81, p=0.15) with a significant INCREASE in major bleeding/death (5.9% vs 4.5%/yr; major bleeding HR 2.10)! Crucially, ischaemic stroke rate in placebo was remarkably LOW (~1.1%/yr)! (2) ARTESiA (apixaban vs aspirin 81 mg, n=4,012, SCAF 6 min to 24 h): Apixaban SIGNIFICANTLY REDUCED stroke or systemic embolism by 37% (0.78% vs 1.24%/yr, HR 0.63, p=0.007 — and cut disabling/fatal Rankin 3–6 strokes by 49%!), while INCREASING major bleeding (1.71% vs 0.94%/yr, HR 1.80, p=0.001) without excess fatal/ICH bleeding! Pooled meta-analysis of BOTH trials shows completely consistent results: ~32% relative reduction in ischaemic stroke (~0.4%/yr ARR — much larger ARR in CHA2DS2-VASc >4 or prior stroke!) balanced against ~0.7%/yr increase in major bleeding! Therefore, 2024 ESC AF Guidelines give DOAC therapy a CLASS IIb (Level B) recommendation in selected SCAF patients with HIGH stroke risk (especially prior stroke or high CHA2DS2-VA) and LOW bleeding risk — while episodes >=24 hours (excluded from ARTESiA) carry higher stroke risk (~3%/yr, ASSERT) and stronger OAC consideration (ACC/AHA Class IIa)!',
    incorrectOptionExplanations: {
      '0': 'SCAF has less than ONE-THIRD the baseline stroke rate of clinical AF (~1%/yr vs ~3–5%/yr); blanket Class I OAC for brief 6-minute episodes causes net bleeding harm in moderate-risk patients!',
      '2': 'Apixaban in ARTESiA significantly REDUCED stroke/SE by 37% (and disabling/fatal strokes by 49%) — OAC is NOT Class III contraindicated, it requires careful risk-benefit targeting (Class IIb)!',
      '3': 'ARTESiA explicitly compared apixaban AGAINST aspirin 81 mg — apixaban beat aspirin on stroke/SE (HR 0.63)!',
      '4': 'Catheter ablation is for symptomatic clinical AF (or AF-induced HFrEF), NOT asymptomatic device-detected AHREs.',
    },
    pathophysiology:
      'Brief, low-burden device-detected atrial arrhythmias produce substantially less sustained left atrial appendage stasis than persistent clinical AF, explaining the low ~1%/yr untreated stroke rate and narrower net clinical benefit of systemic anticoagulation.',
    clinicalReasoning:
      'SCAF / AHRE (6 min–24 h, NO clinical ECG AF): Baseline stroke ~1%/yr. NOAH-AFNET 6 + ARTESiA meta-analysis = ~32–37% RRR in ischaemic stroke (and ~50% fewer disabling strokes!) vs ~1.8–2.1x higher major bleeding -> 2024 ESC Class IIb DOAC for HIGH stroke risk (e.g. CHA2DS2-VA >=4 / prior stroke) + LOW bleeding risk (and monitor closely for >=24 h or clinical AF!).',
    clinicalManagementImplications:
      'Always verify stored intracardiac electrograms first (excluding far-field oversensing/noise), engage in shared decision-making weighing disabling-stroke prevention vs GI bleeding risk (favouring apixaban here given CHA2DS2-VA 5 + prior stroke + low bleeding risk), and monitor for progression to >=24 h or clinical AF.',
    examinationPearl:
      'Device-detected SCAF (NOAH-AFNET 6 & ARTESiA): Baseline stroke rate is LOW (~1%/yr)! Apixaban cut stroke/SE by 37% (disabling stroke ~50%!) in ARTESiA, while both trials doubled major bleeding (~1.8–2.1x) -> 2024 ESC Class IIb DOAC specifically in HIGH stroke risk (prior stroke / CHA2DS2-VA >=4) + LOW bleeding risk!',
    commonExaminationTrap:
      'Treating a 6-minute pacemaker AHRE identically to clinical ECG-documented AF with automatic Class I OAC, or concluding OAC has zero stroke benefit in ARTESiA.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-artesia', 'trial-noah-afnet-6'],
    relatedModuleLinks: ['ecg', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0368',
    batchId: 'phase-7a-batch-08',
    title: 'Clinical magnet response — permanent pacemakers (asynchronous pacing) versus implantable cardioverter-defibrillators (tachytherapy suspension only)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'CIED perioperative and emergency management — clinical magnet physics',
    learningObjective: 'Distinguish the exact effect of placing a clinical magnet over a permanent pacemaker (switches to asynchronous pacing DOO/VOO at manufacturer magnet rate to prevent EMI oversensing inhibition) versus an ICD (suspends antitachycardia shocks/ATP ONLY without altering bradycardia pacing mode!).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '71-year-old man who is completely pacemaker-dependent (complete heart block, no underlying escape rhythm) with a dual-chamber ICD (for ischaemic cardiomyopathy) scheduled for urgent open laparotomy with monopolar electrocautery.',
    medicalHistory: 'Prior anterior MI (LVEF 30%), dual-chamber ICD implanted 3 years ago, complete AV block (100% RV-paced on recent check).',
    clinicalExamination: 'BP 122/74 mmHg, HR 60 bpm (dual-chamber paced), stable.',
    clinicalVignette:
      'A 71-year-old pacemaker-dependent man (complete heart block, zero escape rhythm) with a DUAL-CHAMBER ICD requires urgent open abdominal surgery using monopolar electrocautery above the umbilicus. A surgical resident suggests simply taping a standard clinical magnet over the ICD generator during the operation so that it will switch to asynchronous DOO pacing AND disable ICD shocks simultaneously. Why is this plan DANGEROUSLY WRONG?',
    investigations: [
      { label: 'Device & Dependency', value: 'Dual-chamber ICD; 100% pacemaker-dependent (complete heart block, no escape rhythm)', abnormal: true },
      { label: 'Planned Surgery', value: 'Urgent abdominal surgery with monopolar electrocautery within 15 cm of generator/leads', abnormal: true },
    ],
    options: [
      'A clinical magnet permanently erases all ICD programming and causes irreversible battery depletion',
      'A clinical magnet switches an ICD to asynchronous VOO pacing while leaving ventricular fibrillation shock therapies fully active',
      'Placing a clinical magnet over an ICD SUSPENDS TACHYARRHYTHMIA THERAPIES (ATP and shocks) ONLY — IT DOES NOT SWITCH THE ICD\'S BRADYCARDIA PACING MODE TO ASYNCHRONOUS (DOO/VOO)! Therefore, in a PACEMAKER-DEPENDENT patient with an ICD, monopolar electrocautery EMI would still be oversensed, causing CATASTROPHIC ASYSTOLE! The ICD MUST be formally REPROGRAMMED with a programmer pre-operatively to asynchronous pacing (DOO/VOO) + tachytherapies OFF (with external defibrillator pads placed on the chest)!',
      'A clinical magnet disables pacing completely in both pacemakers and ICDs, inducing immediate asystole',
      'Monopolar electrocautery never causes electromagnetic interference in modern dual-chamber ICDs',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Understanding the exact difference between clinical magnet behaviour on a PACEMAKER vs an ICD is one of the highest-yield, life-saving board questions in cardiology and perioperative medicine! (1) PERMANENT PACEMAKER + MAGNET: Switches pacing mode to ASYNCHRONOUS PACING (DOO, VOO, or AOO — ignoring all sensed signals/EMI so electrocautery CANNOT inhibit pacing!) at the manufacturer\'s specific magnet rate (e.g. 85–100 bpm; a drop in magnet rate signals elective replacement indicator [ERI] battery depletion!). (2) ICD (OR CRT-D) + MAGNET: SUSPENDS TACHYARRHYTHMIA DETECTION / THERAPIES (ATP and shocks) ONLY — IT NEVER CHANGES THE BRADYCARDIA PACING MODE TO ASYNCHRONOUS! Therefore: (a) For a NON-pacemaker-dependent ICD patient undergoing surgery with EMI (or experiencing inappropriate ICD shocks from lead fracture/AF!), a magnet works cleanly to block shocks; (b) For a PACEMAKER-DEPENDENT ICD patient undergoing monopolar cautery above the umbilicus, a magnet alone leaves demand pacing vulnerable to EMI oversensing -> FATAL INTRAOPERATIVE ASYSTOLE! Such patients MUST undergo formal pre-operative device REPROGRAMMING (tachytherapies OFF + asynchronous DOO/VOO pacing ON) with continuous ECG/pulse oximetry and external defibrillator pads attached!',
    incorrectOptionExplanations: {
      '0': 'Magnet effects are completely temporary and immediately reverse upon removing the magnet (without erasing memory or draining battery).',
      '1': 'This reverses the actual behaviour of an ICD magnet: an ICD magnet disables shocks/ATP ONLY and does NOT activate asynchronous pacing!',
      '3': 'A magnet NEVER disables pacing — in pacemakers it forces asynchronous pacing, and in ICDs it leaves baseline demand pacing active while suspending shocks.',
      '4': 'Monopolar electrocautery within 15 cm of leads/generator (above the umbilicus) frequently generates high-frequency EMI causing both pacing inhibition (asystole) and false VF detection (inappropriate shocks).',
    },
    pathophysiology:
      'Monopolar electrocautery emits radiofrequency electromagnetic interference (EMI) that cardiac device sense amplifiers can misinterpret as intrinsic R waves (inhibiting demand pacing -> asystole) or ventricular fibrillation (triggering inappropriate shocks).',
    clinicalReasoning:
      'Magnet Golden Rule: PACEMAKER + Magnet = Asynchronous pacing (DOO/VOO, prevents EMI asystole). ICD + Magnet = Tachytherapies (shocks/ATP) OFF ONLY, pacing stays DEMAND -> Pacemaker-dependent ICD patient + cautery = MUST formally REPROGRAM pre-op to DOO/VOO + tachy OFF!',
    clinicalManagementImplications:
      'Always verify whether a CIED is a pacemaker vs an ICD AND whether the patient is pacemaker-dependent prior to any surgery involving monopolar cautery above the umbilicus; prefer bipolar cautery and restore original ICD settings immediately post-op.',
    examinationPearl:
      'Magnet board classic: PACEMAKER + magnet = Asynchronous pacing (DOO/VOO). ICD + magnet = Suspends shocks/ATP ONLY (does NOT make pacing asynchronous!). So a PACEMAKER-DEPENDENT ICD patient undergoing cautery MUST be formally reprogrammed pre-op (magnet alone risks asystole)!',
    commonExaminationTrap:
      'Assuming a magnet puts an ICD into asynchronous DOO/VOO pacing mode just like a standard pacemaker.',
    guidelineIds: [
      { id: 'esc-2022-noncardiac-surgery', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2024-perioperative', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0369',
    batchId: 'phase-7a-batch-08',
    title: 'CRT upgrade for pacing-induced cardiomyopathy in patients with high RV pacing burden (BUDAPEST-CRT Upgrade trial)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Cardiac resynchronisation therapy — pacing-induced cardiomyopathy upgrade',
    learningObjective: 'Diagnose pacing-induced cardiomyopathy (LVEF decline to <=35% with >=20% RV pacing burden and wide paced QRS >=150 ms) and recommend upgrading an existing pacemaker/ICD to CRT-D/CRT-P based on the landmark BUDAPEST-CRT Upgrade trial (2023) showing major reductions in all-cause death, HF hospitalisation, and LV reverse remodelling.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '68-year-old man with a dual-chamber pacemaker implanted 4 years ago for complete heart block who presents with progressive NYHA Class III exertional dyspnoea.',
    medicalHistory: 'Normal pre-implant LVEF 60% four years ago; normal coronary angiogram excluded ischaemia; optimised on sacubitril/valsartan, bisoprolol, spironolactone, and dapagliflozin for 6 months.',
    clinicalExamination: 'BP 118/72 mmHg, HR 68 bpm, mild bilateral ankle oedema, displaced apex beat.',
    clinicalVignette:
      'A 68-year-old man with a dual-chamber pacemaker for complete heart block (normal pre-implant LVEF 60%) has developed non-ischaemic HFrEF (LVEF now 29%, NYHA Class III) despite 6 months of maximally tolerated quadruple GDMT. Device interrogation shows 96% right ventricular apical pacing with a paced QRS duration of 172 ms. Based on the 2021 ESC Pacing/CRT Guidelines and the landmark 2023 BUDAPEST-CRT Upgrade randomised trial, what is the optimal device intervention?',
    investigations: [
      { label: 'Device Interrogation & ECG', value: '96% RV apical pacing (>=20% high burden); paced QRS duration 172 ms (LBBB-like morphology)', abnormal: true },
      { label: 'Transthoracic Echo', value: 'LVEF declined from 60% -> 29%; dilated LV (LVEDV 215 mL); normal coronaries', abnormal: true },
    ],
    options: [
      'Continue existing RV-only dual-chamber pacing indefinitely because CRT upgrades offer no benefit over standard ICD therapy',
      'Replace the pacemaker with a single-chamber leadless RV apical pacemaker to improve ventricular synchrony',
      'Reprogramme the lower pacing rate to 40 bpm to eliminate RV pacing despite complete heart block',
      'UPGRADE TO CARDIAC RESYNCHRONISATION THERAPY (CRT-D or CRT-P; Class IIa in 2021 ESC Pacing Guidelines -> strongly reinforced to Class I-level evidence by the landmark 2023 BUDAPEST-CRT UPGRADE RCT!), which proved that upgrading patients with HFrEF (LVEF <=35%), >=20% RV pacing burden, and paced QRS >=150 ms to CRT-D dramatically reduced the composite of all-cause mortality, HF hospitalisation, or <15% LVESV reduction (OR 0.11, p<0.001!) and cut HF hospitalisation/death by 73% (HR 0.27)!',
      'Perform AV node catheter ablation to regularise ventricular rhythm',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'PACING-INDUCED CARDIOMYOPATHY (PICM) develops in ~10–20% of patients subjected to high-burden (>=20–40%) chronic right ventricular apical pacing, driven by iatrogenic electrical and mechanical dyssynchrony (wide LBBB-like paced QRS causing septal flash, lateral wall stretch, adverse remodelling, and falling LVEF)! While the 2021 ESC Pacing Guidelines gave CRT upgrade a Class IIa (Level B) recommendation for HFrEF (LVEF <=35%) with >=20% RV pacing despite GDMT, the landmark BUDAPEST-CRT UPGRADE randomised trial (EHJ 2023, n=360 patients with pacemaker/ICD, LVEF <=35%, >=20% RV pacing, paced QRS >=150 ms, NYHA II–IV on GDMT) provided definitive Grade A proof: upgrading to CRT-D vs ICD-only slashed the primary composite of HF hospitalisation, all-cause mortality, or lack of >=15% LV reverse remodelling (32.4% vs 78.9%, OR 0.11, p<0.001!) AND slashed the hard secondary endpoint of HF hospitalisation or all-cause death by 73% (12.3% vs 36.1%, HR 0.27, p<0.001!), with huge LVEF recovery (+10% difference!) and similar procedural complication rates! (Conduction system pacing / LBBAP is an emerging physiological alternative when coronary sinus LV lead placement fails.)',
    incorrectOptionExplanations: {
      '0': 'BUDAPEST-CRT Upgrade definitively proved CRT-D upgrade cuts HF hospitalisation/all-cause death by 73% (HR 0.27) compared with ICD/RV-only pacing!',
      '1': 'A leadless RV apical pacemaker still delivers dyssynchronous RV myocardial pacing and will perpetuate pacing-induced cardiomyopathy.',
      '2': 'Lowering the rate to 40 bpm in complete heart block causes severe symptomatic bradycardia and still results in nearly 100% RV pacing.',
      '4': 'He already has complete heart block (96% RV-paced) — AV node ablation is completely pointless and does not correct ventricular dyssynchrony.',
    },
    pathophysiology:
      'RV apical pacing bypasses the His-Purkinje system via slow cell-to-cell myocardial propagation (wide LBBB-like QRS), causing asynchronous early septal contraction and late lateral wall stretch that drives progressive LV dilatation and systolic dysfunction.',
    clinicalReasoning:
      'Chronically paced (>=20% RV pacing, wide paced QRS >=150 ms) + HFrEF (LVEF <=35%) despite GDMT = Pacing-Induced Cardiomyopathy -> UPGRADE TO CRT (CRT-D/CRT-P per BUDAPEST-CRT Upgrade: 73% reduction in death/HF hospitalisation, HR 0.27)!',
    clinicalManagementImplications:
      'Perform pre-upgrade upper-extremity venography to verify subclavian/innominate vein patency before adding an LV coronary sinus lead (or consider LBBAP bailout if CS anatomy is unsuitable).',
    examinationPearl:
      'Pacing-induced cardiomyopathy (LVEF <=35% + >=20% RV pacing + paced QRS >=150 ms): BUDAPEST-CRT Upgrade trial proved CRT-D upgrade vs ICD slashed HF hospitalisation or death by 73% (HR 0.27) and achieved massive reverse remodelling!',
    commonExaminationTrap:
      'Withholding CRT upgrade out of outdated fear of upgrade procedural complications despite BUDAPEST-CRT Upgrade showing massive mortality/HF reduction and low complication rates.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'hrs-2023-physiologic-pacing', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-budapest-crt', 'trial-block-hf'],
    relatedModuleLinks: ['ecg', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0370',
    batchId: 'phase-7a-batch-08',
    title: 'CIED pocket infection and lead-associated infective endocarditis — mandatory complete system extraction and reimplantation timing',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'CIED complications — pocket infection and lead endocarditis management',
    learningObjective: 'Mandate complete transvenous extraction of the entire CIED hardware (generator AND all leads — Class I) for pocket erosion/infection or CIED-related infective endocarditis rather than antibiotics alone or pocket revision, and time contralateral reimplantation only after negative blood cultures (>=72 hours for bacteraemia; >=14 days if valve vegetations).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '73-year-old man presenting 4 months after a dual-chamber pacemaker generator box change with a warm, erythematous, fluctuant pacemaker pocket and a small skin erosion.',
    medicalHistory: 'Sick sinus syndrome (not pacemaker-dependent; intrinsic junctional/sinus rhythm 54 bpm); type 2 diabetes mellitus.',
    clinicalExamination: 'Temp 37.8°C, BP 128/74 mmHg, HR 62 bpm, left pre-pectoral generator pocket is swollen, tender, erythematous, with 4 mm skin breakdown exposing the generator edge.',
    clinicalVignette:
      'A 73-year-old non-pacemaker-dependent man presents 4 months after a generator change with pre-pectoral pocket erythema, fluctuance, and 4 mm skin erosion exposing the metallic pacemaker corner. Blood cultures are drawn (two sets grow Staphylococcus epidermidis) and TOE shows a 7 mm mobile vegetation attached to the right atrial lead without native valve involvement. Under the 2023 ESC Infective Endocarditis and 2021 ESC Pacing Guidelines, what is the Class I definitive management?',
    investigations: [
      { label: 'Pocket Inspection & Cultures', value: 'Fluctuant erythematous pocket with generator erosion; 2/2 blood cultures positive for Staphylococcus epidermidis', abnormal: true },
      { label: 'Transoesophageal Echo', value: '7 mm mobile vegetation on right atrial lead; tricuspid/aortic/mitral valves spared', abnormal: true },
    ],
    options: [
      'Treat with 6 weeks of intravenous vancomycin alone without removing the pacemaker to avoid extraction risk',
      'Perform local incision and drainage of the pocket, scrub the generator with chlorhexidine, and re-bury it deeper under the pectoralis muscle while leaving the leads in place',
      'Remove only the pulse generator and cap/abandon the infected endocardial leads inside the subclavian vein',
      'Administer oral flucloxacillin for 14 days and observe outpatient',
      'Initiate targeted intravenous antibiotics AND perform COMPLETE HARDWARE EXTRACTION (removal of BOTH the pulse generator AND ALL transvenous leads — CLASS I, Level B, because bacterial biofilm on intravascular leads CANNOT be eradicated by antibiotics alone, and partial removal/antibiotics alone carries >50–100% relapse and ~30–60% mortality!), verify blood culture clearance (>=72 hours negative — or >=14 days if native valve vegetations exist!), reassess pacing need, and reimplant a new device on the CONTRALATERAL side (or consider a leadless pacemaker if appropriate)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'CIED infection (encompassing generator pocket infection/erosion — even WITH negative blood cultures! — and CIED-related infective endocarditis) is a STRICT CLASS I (Level B) INDICATION FOR COMPLETE SYSTEM REMOVAL (generator + ALL leads) within days! Why? Staphylococci (S. aureus and coagulase-negative S. epidermidis cause ~70–80% of CIED infections!) form an impermeable glycocalyx BIOFILM along the silicone/polyurethane insulation tracking straight from the infected pocket down the intravascular leads into the right heart! Key immutable rules (2023 ESC IE & 2021 ESC Pacing Guidelines): (1) Antibiotics alone or local pocket washout/re-burial or generator-only removal with capped abandoned leads ALL FAIL (~50–100% relapse and up to 50% mortality — CLASS III!); (2) NEVER needle-aspirate an erythematous pocket before extraction (risks introducing bacteria if superficial or misses lead biofilm); (3) Perform TOE in ALL definite CIED infections to detect lead/valve vegetations (transvenous extraction is preferred for lead vegetations <20 mm; consider surgical extraction/aspiration if >20 mm); (4) REIMPLANTATION TIMING: Always reassess whether a device is still truly needed! If required, implant on the CONTRALATERAL side (or epicardial/leadless/S-ICD to minimise intravascular hardware) ONLY after complete resolution of local pocket infection AND negative blood cultures for >=72 hours (or >=14 days if valve vegetations are present)!',
    incorrectOptionExplanations: {
      '0': 'Antibiotics alone CANNOT penetrate bacterial biofilm on endocardial leads — relapse approaches 100% and mortality is >30–60% without complete extraction!',
      '1': 'Pocket revision/re-burial leaves biofilm-coated hardware in situ and uniformly results in persistent systemic infection/sepsis.',
      '2': 'Capping and abandoning infected transvenous leads leaves an intravascular nidus of endocarditis and is strictly contraindicated — ALL leads must be extracted.',
      '3': 'Oral antibiotic therapy for exposed hardware with S. epidermidis bacteraemia and a 7 mm lead vegetation is wholly inadequate and dangerous.',
    },
    pathophysiology:
      'Staphylococcal biofilm adheres tenaciously to metallic generators and polymer lead sheaths, physically shielding bacteria from host phagocytes and systemic antibiotics so eradication is impossible without complete foreign-body removal.',
    clinicalReasoning:
      'Pocket erosion/infection OR lead vegetation = Definite CIED infection -> IV antibiotics + COMPLETE EXTRACTION (generator + ALL leads, Class I!) -> Reassess device need -> Contralateral reimplantation (or leadless) ONLY after >=72 h negative blood cultures (>=14 d if valve vegetation)!',
    clinicalManagementImplications:
      'Refer immediately to an experienced lead-extraction centre, bridge pacemaker-dependent patients during the antibiotic clearance window with an active-fixation externalised temporary pacemaker, and use an antibiotic-eluting envelope (WRAP-IT) at high-risk reimplantation.',
    examinationPearl:
      'CIED pocket erosion or lead endocarditis = MANDATORY COMPLETE SYSTEM EXTRACTION (generator + ALL leads, Class I)! Antibiotics alone or capping leads = >50–100% relapse! Reimplant on CONTRALATERAL side only after >=72 h negative blood cultures (>=14 days if valve vegetation)!',
    commonExaminationTrap:
      'Attempting antibiotic salvage or leaving capped leads behind after removing only the generator.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0371',
    batchId: 'phase-7a-batch-08',
    title: 'Asymptomatic severe aortic stenosis — Class I/IIa intervention triggers, RECOVERY/AVATAR, and EARLY TAVR trial',
    category: 'Valvular heart disease',
    subcategory: 'Aortic stenosis — asymptomatic severe AS risk stratification and timing',
    learningObjective: 'Apply guideline Class I/IIa intervention criteria for asymptomatic severe high-gradient aortic stenosis (LVEF <50%, abnormal exercise test unmasking symptoms or BP drop, very severe AS Vmax >5.0 m/s, rapid progression >=0.3 m/s/yr, markedly elevated BNP >3x ULN) and integrate RECOVERY, AVATAR, and EARLY TAVR evidence.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '71-year-old retired engineer with severe calcific aortic stenosis reporting no daily symptoms on routine clinic questioning.',
    medicalHistory: 'Severely calcified trileaflet aortic valve; normal BP 126/74 mmHg; active gardener who avoids steep hills "just because of my age"; low surgical/TAVI risk.',
    clinicalExamination: 'Slow-rising carotid pulse, absent A2, harsh late-peaking grade 4/6 ejection systolic murmur radiating to carotids.',
    clinicalVignette:
      'A 71-year-old man with severe calcific aortic stenosis (AVA 0.72 cm^2, Vmax 4.6 m/s, mean gradient 52 mmHg, LVEF 62%) denies spontaneous dyspnoea, angina, or syncope. Because many elderly patients subconsciously restrict activity, he undergoes a supervised low-level exercise treadmill test: at 4 minutes, he develops unequivocal exertional dyspnoea and a 15 mmHg DROP in systolic blood pressure (128 -> 113 mmHg). Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines (and reinforced by RECOVERY, AVATAR, and EARLY TAVR), what is the Class I recommendation?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'Severe calcific AS: AVA 0.72 cm^2, Vmax 4.6 m/s, mean gradient 52 mmHg, LVEF 62%', abnormal: true },
      { label: 'Supervised Exercise Stress Test', value: 'Unmasked clear exertional dyspnoea AND a 15 mmHg systolic BP drop below baseline at 4 min', abnormal: true },
    ],
    options: [
      'Recommend AORTIC VALVE INTERVENTION (SAVR or TAVI per Heart Team — CLASS I, Level B/C!), because unmasking unequivocal symptoms on exercise testing reclassifies him as SYMPTOMATIC SEVERE AS (Class I) — and a sustained systolic BP drop during exercise is itself a Class IIa trigger; moreover, in truly asymptomatic severe AS, early AVR/TAVI (RECOVERY, AVATAR, EARLY TAVR) reduces HF hospitalisation/unplanned cardiovascular admissions and mortality in high-risk subsets (Vmax >5.0 m/s, LVEF <50–55%, progression >=0.3 m/s/yr, BNP >3x normal)!',
      'Watchful waiting with repeat echocardiography in 12 months because he denied symptoms during clinic history',
      'Initiate oral sildenafil and high-dose ramipril to regress aortic valve leaflet calcification',
      'Exercise stress testing is absolutely contraindicated in ALL patients with severe aortic stenosis even when asymptomatic',
      'Perform isolated percutaneous balloon aortic valvuloplasty as definitive long-term therapy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Up to 30–40% of "asymptomatic" patients with severe aortic stenosis actually have COVERT SYMPTOMS masked by gradual sedentary adaptation! Crucially, supervised exercise testing is ABSOLUTELY CONTRAINDICATED in SYMPTOMATIC severe AS — but is SAFE and RECOMMENDED (Class IIa) in ASYMPTOMATIC severe AS specifically to unmask covert symptoms or an abnormal BP response! Under BOTH 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, intervention (SAVR or TAVI via Heart Team) in initially asymptomatic severe AS is indicated for: (1) CLASS I: Unmasked clear symptoms on exercise testing (reclassifies to symptomatic severe AS!), OR resting LVEF <50% (ESC Class I; LVEF <55% Class IIa!), OR undergoing other cardiac surgery; (2) CLASS IIa (low procedural risk): Sustained fall in SBP (>10–20 mmHg below baseline) on exercise testing; VERY SEVERE AS (Vmax >5.0 m/s or mean gradient >=60 mmHg — supported by RECOVERY & AVATAR surgical RCTs!); rapid Vmax progression >=0.3 m/s/year with severe calcification; OR markedly elevated BNP/NT-proBNP (>3x normal). Furthermore, the landmark EARLY TAVR trial (NEJM 2024, n=901 asymptomatic severe AS age >=65) proved upfront transfemoral TAVI significantly reduced death, stroke, or unplanned CV hospitalisation (26.8% vs 45.3%, HR 0.50, p<0.001!) compared with clinical surveillance!',
    incorrectOptionExplanations: {
      '1': 'He failed his exercise test with unequivocal dyspnoea AND a 15 mmHg systolic BP drop — continuing watchful waiting carries high risk of sudden death and acute decompensated HF!',
      '2': 'No medication (neither statins, ACEi, nor sildenafil) regresses calcific aortic stenosis.',
      '3': 'Exercise testing is strictly contraindicated in SYMPTOMATIC severe AS, NOT in ASYMPTOMATIC severe AS (where supervised low-level testing is safe and Class IIa recommended to unmask covert symptoms!).',
      '4': 'Balloon aortic valvuloplasty suffers ~80–100% restenosis within 6–12 months and is strictly a palliative/bridge procedure, never definitive therapy in a low-risk 71-year-old.',
    },
    pathophysiology:
      'Fixed critical left ventricular outflow obstruction prevents adequate cardiac output augmentation during exertion, triggering exertional hypotension, myocardial ischaemia, and rapid progression to irreversible myocardial fibrosis and sudden death once symptoms emerge.',
    clinicalReasoning:
      'Severe AS + "asymptomatic" -> Supervised exercise test SAFE & Class IIa -> Unmasked symptoms = CLASS I AVR/TAVI! Remember other early intervention triggers: LVEF <50% (Class I; <55% IIa), Vmax >5.0 m/s (RECOVERY/AVATAR), progression >=0.3 m/s/yr, BNP >3x ULN, and EARLY TAVR (HR 0.50)!',
    clinicalManagementImplications:
      'Present to the Heart Team for SAVR vs TAVI selection (weighing age 71, life expectancy, lifetime valve-in-valve management, annular CT anatomy, and patient preference per 2025 ESC/EACTS & 2020 ACC/AHA).',
    examinationPearl:
      'Asymptomatic Severe AS exam rules: Exercise testing is CONTRAINDICATED in symptomatic AS, but SAFE & Class IIa in ASYMPTOMATIC AS! Unmasked symptoms or LVEF <50% = CLASS I AVR/TAVI! Early triggers (Class IIa): Vmax >5.0 m/s (RECOVERY/AVATAR), BP drop on exercise, progression >=0.3 m/s/yr, BNP >3x ULN — plus EARLY TAVR (2024, HR 0.50)!',
    commonExaminationTrap:
      'Thinking exercise stress testing is contraindicated in asymptomatic severe AS, or leaving an exercise-positive patient on watchful waiting.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    trialIds: ['trial-early-tavr', 'trial-recovery', 'trial-avatar'],
    relatedModuleLinks: ['echo', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0372',
    batchId: 'phase-7a-batch-08',
    title: 'Acute severe aortic regurgitation haemodynamics — premature mitral valve closure, short diastolic murmur, and IABP contraindication',
    category: 'Valvular heart disease',
    subcategory: 'Aortic regurgitation — acute severe AR pathophysiology and emergency stabilisation',
    learningObjective: 'Recognise the unique haemodynamic and clinical signature of acute severe aortic regurgitation (non-dilated stiff LV -> abrupt explosive LVEDP rise -> premature mitral valve closure, soft S1, SHORT soft diastolic murmur, NARROW/normal pulse pressure without peripheral signs), immediately avoid intra-aortic balloon pump (Class III contraindicated!) and beta-blockers, and bridge with vasodilators/inotropes to emergency surgery.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '48-year-old man with Staphylococcus aureus native aortic valve infective endocarditis who deteriorates acutely into pulmonary oedema and cardiogenic shock.',
    medicalHistory: 'Day 3 of IV flucloxacillin for S. aureus bacteraemia; acute perforation of the non-coronary aortic cusp just discovered on bedside echo.',
    clinicalExamination: 'BP 86/62 mmHg (pulse pressure ONLY 24 mmHg!), HR 128 bpm, SpO2 86% on high-flow O2, cold clammy skin, soft S1, SHORT quiet early diastolic decrescendo murmur, florid bilateral alveolar crackles.',
    clinicalVignette:
      'A 48-year-old man with S. aureus aortic valve endocarditis suffers acute aortic leaflet perforation and crashes into flash pulmonary oedema and cardiogenic shock (BP 86/62 mmHg, HR 128 bpm). Bedside TTE shows a normal-sized (non-dilated) LV with torrential acute aortic regurgitation, steep CW Doppler AR pressure half-time (140 ms), and PREMATURE DIASTOLIC CLOSURE OF THE MITRAL VALVE (closing BEFORE the QRS complex!). Which haemodynamic intervention is ABSOLUTELY CONTRAINDICATED (CLASS III) — and what is the correct emergency bridge to immediate aortic valve surgery?',
    investigations: [
      { label: 'Haemodynamics', value: 'BP 86/62 mmHg (narrow pulse pressure 24 mmHg — NO wide pulse pressure!); HR 128 bpm', abnormal: true },
      { label: 'Bedside TTE', value: 'Normal-sized LV, torrential acute AR, steep PHT 140 ms, PREMATURE MITRAL VALVE CLOSURE prior to QRS', abnormal: true },
    ],
    options: [
      'Insert an immediate intra-aortic balloon pump (IABP) and give IV metoprolol to slow heart rate to 60 bpm before delaying surgery for 2 weeks of antibiotics',
      'INTRA-AORTIC BALLOON PUMP (IABP) IS ABSOLUTELY CONTRAINDICATED (CLASS III — diastolic balloon inflation spikes aortic diastolic pressure and forces massive regurgitant blood backward through the perforated aortic valve into the LV, causing catastrophic collapse!) AND AVOID BETA-BLOCKERS (prolonging diastole increases regurgitant time and abolishes compensatory tachycardia!); bridge immediately with careful IV VASODILATOR (nitroprusside if BP allows) / INOTROPE (dobutamine — preserves tachycardia + reduces SVR) directly to EMERGENCY AORTIC VALVE SURGERY (Class I)!',
      'Administer intravenous phenylephrine infusion to raise aortic diastolic pressure above 90 mmHg and treat medically for 6 weeks',
      'Exclude severe aortic regurgitation because the diastolic murmur is short and pulse pressure is narrow (24 mmHg)',
      'Perform urgent percutaneous transfemoral TAVI for active S. aureus aortic valve endocarditis',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'ACUTE SEVERE AORTIC REGURGITATION (classic causes: infective endocarditis leaflet perforation, Stanford Type A aortic dissection, blunt chest trauma) behaves COMPLETELY DIFFERENTLY from chronic severe AR! In chronic AR, the LV gradually dilates eccentrically over years to absorb huge regurgitant volumes at low LVEDP (producing huge stroke volume, wide pulse pressure, Corrigan/De Musset signs, and a long diastolic murmur). In ACUTE severe AR, a small, non-compliant normal-sized LV is hit suddenly by massive diastolic volume -> LVEDP EXPLODES to 40–60 mmHg almost instantly -> rapidly equalling aortic diastolic pressure -> causing: (1) SHORT, SOFT diastolic murmur (often barely audible!) and steep CW AR pressure half-time (<200 ms); (2) NO wide pulse pressure (forward stroke volume collapses -> BP 86/62!); (3) PREMATURE MITRAL VALVE CLOSURE (LVEDP exceeds LA pressure in mid-diastole -> slams mitral valve shut BEFORE QRS -> soft S1 and catastrophic pulmonary oedema!); (4) Compensatory tachycardia (shortens diastole!). CRITICAL MANAGEMENT RULES: (a) EMERGENCY SURGERY IS CLASS I (never wait for antibiotic completion in shock/premature MV closure!); (b) IABP IS CLASS III ABSOLUTELY CONTRAINDICATED (diastolic inflation drives torrential AR back into the LV!); (c) AVOID BETA-BLOCKERS (lengthening diastole + blocking compensatory tachycardia kills forward output!) and avoid pure vasoconstrictors (phenylephrine spikes afterload -> worsens AR!). Bridge with IV vasodilator (nitroprusside) / inotrope (dobutamine) straight to the operating room!',
    incorrectOptionExplanations: {
      '0': 'Both IABP (diastolic inflation worsens AR catastrophically!) and IV beta-blockers (prolong diastole and crush compensatory tachycardia!) are LETHAL errors in acute severe AR, and delaying surgery in shock with premature MV closure is fatal!',
      '2': 'Phenylephrine raises systemic vascular resistance and aortic diastolic pressure, driving even more regurgitant volume back across the incompetent aortic valve.',
      '3': 'A short soft murmur and narrow pulse pressure are the EXACT CLASSIC TRAPS of ACUTE severe AR (rapid LV-aortic diastolic pressure equalisation in a stiff non-dilated LV!).',
      '4': 'Active infective endocarditis with cusp perforation is an absolute contraindication to TAVI (infected necrotic tissue remains unexcised and cannot anchor a transcatheter valve).',
    },
    pathophysiology:
      'A non-dilated LV operates on the steep vertical segment of its diastolic pressure-volume curve; sudden torrential aortic regurgitant volume rockets LVEDP above LA pressure in mid-diastole (premature mitral closure), collapsing coronary perfusion pressure and forward cardiac output.',
    clinicalReasoning:
      'Acute severe AR (IE/Type A dissection) = Normal-sized LV + short soft murmur + NO wide pulse pressure + steep PHT (<200 ms) + PREMATURE MITRAL VALVE CLOSURE -> EMERGENCY SURGERY (Class I)! NO IABP (Class III)! NO beta-blockers! NO phenylephrine!',
    clinicalManagementImplications:
      'Recognise premature mitral valve closure on M-mode/2D echo as an unmistakable marker of extreme LVEDP and imminent cardiovascular collapse demanding immediate surgical intervention.',
    examinationPearl:
      'Acute Severe AR exam traps: (1) Short soft murmur + NARROW pulse pressure (stiff non-dilated LV!); (2) PREMATURE MITRAL VALVE CLOSURE (before QRS) = extreme LVEDP -> EMERGENCY SURGERY! (3) IABP IS CLASS III CONTRAINDICATED (diastolic inflation worsens AR!) & AVOID BETA-BLOCKERS!',
    commonExaminationTrap:
      'Inserting an IABP for cardiogenic shock in acute severe AR, or misinterpreting a short quiet murmur and narrow pulse pressure as mild AR.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0373',
    batchId: 'phase-7a-batch-08',
    title: 'Rheumatic mitral stenosis — percutaneous mitral commissurotomy (PMC) suitability, Wilkins score, and contraindications',
    category: 'Valvular heart disease',
    subcategory: 'Mitral stenosis — percutaneous mitral commissurotomy vs surgery selection',
    learningObjective: 'Select percutaneous mitral commissurotomy (PMC) as Class I first-line treatment for symptomatic severe rheumatic mitral stenosis (MVA <=1.5 cm^2) with favourable valve morphology (Wilkins score <=8, pliable non-calcified commissures) after excluding absolute contraindications (LA/LAA thrombus on TOE, >mild [>=moderate] mitral regurgitation, severe bicommissural calcification).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '39-year-old woman with rheumatic mitral stenosis presenting with progressive exertional dyspnoea (NYHA Class III) and recent paroxysmal atrial fibrillation.',
    medicalHistory: 'Childhood rheumatic fever; currently taking warfarin (therapeutic INR 2.6) and bisoprolol 5 mg daily.',
    clinicalExamination: 'BP 116/72 mmHg, HR 68 bpm, loud S1, crisp opening snap closely following S2, low-pitched mid-diastolic rumbling murmur at the apex.',
    clinicalVignette:
      'A 39-year-old woman with symptomatic severe rheumatic mitral stenosis (planimetry MVA 1.0 cm^2, mean transmitral gradient 12 mmHg, systolic PAP 54 mmHg) is evaluated for mechanical relief. TTE shows pliable anterior and posterior mitral leaflets with minimal leaflet thickening, no commissural calcium, mild subvalvular thickening (Wilkins score = 6/16), and only trivial (1+) mitral regurgitation. Pre-procedural TOE confirms ZERO left atrial or left atrial appendage thrombus. Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, what is the Class I treatment of choice?',
    investigations: [
      { label: 'TTE Quantification', value: 'Severe rheumatic MS: MVA 1.0 cm^2 (<=1.5 cm^2), mean gradient 12 mmHg, Wilkins score 6/16 (favourable <=8), trivial MR', abnormal: true },
      { label: 'Pre-Procedure TOE', value: 'No left atrial or LAA thrombus; no commissural calcification', abnormal: false },
    ],
    options: [
      'Surgical mechanical mitral valve replacement immediately as first-line treatment in all patients under age 50',
      'Switch warfarin to apixaban 5 mg twice daily and manage purely medically with loop diuretics',
      'PERCUTANEOUS MITRAL COMMISSUROTOMY (PMC / Inoue balloon valvuloplasty — CLASS I, Level B in BOTH ESC and ACC/AHA guidelines!), because she has symptomatic severe rheumatic MS (MVA <=1.5 cm^2) with FAVOURABLE VALVE MORPHOLOGY (Wilkins score <=8, pliable leaflets without commissural calcium) AND ZERO CONTRAINDICATIONS (no LA thrombus on TOE and <=mild MR!)',
      'Transcatheter edge-to-edge mitral valve repair (TEER / MitraClip)',
      'Transcatheter mitral valve-in-MAC implantation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In symptomatic SEVERE RHEUMATIC MITRAL STENOSIS (MVA <=1.5 cm^2), PERCUTANEOUS MITRAL COMMISSUROTOMY (PMC via transseptal Inoue balloon) is the CLASS I (Level B) FIRST-LINE INTERVENTION of choice whenever valve anatomy is favourable and no contraindications exist — preserving the native valve and avoiding prosthetic valve anticoagulation/complications (particularly valuable in young women of childbearing potential!). Favourable anatomy is classically graded by the WILKINS SCORE (0–4 points each for leaflet Mobility, Thickening, Calcification, and Subvalvular thickening -> total 4–16; score <=8 predicts excellent durable PMC results!). ABSOLUTE CONTRAINDICATIONS TO PMC (must ALWAYS screen with pre-procedural TOE!): (1) LEFT ATRIAL / LAA THROMBUS (high risk of catastrophic systemic embolism -> treat with therapeutic VKA for 2–3 months and repeat TOE; if thrombus persists -> surgery!); (2) GREATER THAN MILD (moderate-to-severe, >=2+) MITRAL REGURGITATION (balloon dilatation tears leaflets and causes acute severe MR!); (3) Severe or bicommissural calcification / absence of commissural fusion (as in degenerative calcific MAC MS — PMC only splits fused rheumatic commissures!); (4) Concomitant severe aortic/tricuspid/coronary disease requiring open surgery. Also remember: NEVER switch moderate-to-severe rheumatic MS with AF to a DOAC — INVICTUS proved warfarin is strictly superior (DOACs are Class III contraindicated)!',
    incorrectOptionExplanations: {
      '0': 'Surgical MVR is reserved for patients with unfavourable anatomy (high Wilkins score, severe bicommissural calcification) or contraindications to PMC (persistent LA thrombus, >=moderate MR); PMC is Class I first-line here!',
      '1': 'CRITICAL EXAM RULE: DOACs (apixaban/rivaroxaban/dabigatran) are CLASS III CONTRAINDICATED in moderate-to-severe rheumatic mitral stenosis (INVICTUS trial proved warfarin superiority!) — and medical therapy alone cannot relieve fixed severe MVA 1.0 cm^2!',
      '3': 'TEER (MitraClip) clips mitral leaflets together to treat MITRAL REGURGITATION — it would catastrophically WORSEN mitral stenosis!',
      '4': 'Valve-in-MAC is an off-label high-risk rescue procedure for elderly inoperable degenerative calcific MS, never for pliable rheumatic MS in a 39-year-old.',
    },
    pathophysiology:
      'Rheumatic fever causes progressive commissural fusion of otherwise initially pliable mitral leaflets; Inoue balloon inflation mechanically splits fused commissures, doubling valve area and immediately dropping LA and pulmonary arterial pressures.',
    clinicalReasoning:
      'Symptomatic severe rheumatic MS (MVA <=1.5 cm^2) -> Check TOE & Wilkins score -> Favourable (Wilkins <=8, no commissural Ca2+) + NO LA thrombus + <=mild MR = CLASS I Percutaneous Mitral Commissurotomy (PMC)! (And keep on WARFARIN — NEVER DOAC in rheumatic MS!)',
    clinicalManagementImplications:
      'Perform transseptal Inoue balloon PMC with continuous TOE/haemodynamic gradient monitoring to avoid creating >mild MR, and continue therapeutic VKA (INR 2.0–3.0) for AF.',
    examinationPearl:
      'Severe Rheumatic MS (MVA <=1.5 cm^2) PMC checklist (Class I): Favourable Wilkins score <=8 + NO LA thrombus on TOE + <=mild MR + NO bicommissural calcium! Contraindication present -> Surgery! And NEVER give DOACs in moderate-to-severe rheumatic MS (INVICTUS -> Warfarin only)!',
    commonExaminationTrap:
      'Switching a rheumatic MS + AF patient to a DOAC (Class III — INVICTUS!), or skipping mandatory pre-PMC TOE to rule out LAA thrombus.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0374',
    batchId: 'phase-7a-batch-08',
    title: 'Transcatheter edge-to-edge repair (TEER) in severe secondary mitral regurgitation — reconciling COAPT, MITRA-FR, and RESHAPE-HF2',
    category: 'Valvular heart disease',
    subcategory: 'Secondary mitral regurgitation — COAPT selection criteria for M-TEER',
    learningObjective: 'Select patients with severe ventricular secondary mitral regurgitation for mitral transcatheter edge-to-edge repair (M-TEER) using COAPT eligibility criteria (persistent symptoms despite maximally tolerated quadruple GDMT + CRT if indicated, LVEF 20–50%, LVESD <=70 mm, PASP <=70 mmHg, severe MR EROA >=0.30–0.40 cm^2 disproportionate to LV dilatation) and reconcile COAPT vs MITRA-FR and RESHAPE-HF2.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '70-year-old man with ischaemic HFrEF (LVEF 34%) and persistent NYHA Class III dyspnoea despite 6 months of maximally tolerated quadruple GDMT and a well-functioning CRT-D.',
    medicalHistory: 'Prior inferior-posterior MI; taking sacubitril/valsartan 97/103 mg BD, bisoprolol 10 mg, eplerenone 50 mg, empagliflozin 10 mg, and furosemide 80 mg; 99% biventricular pacing on CRT-D; no targetable coronary ischaemia.',
    clinicalExamination: 'BP 114/68 mmHg, HR 66 bpm, apical holosystolic murmur, mild basal rales.',
    clinicalVignette:
      'A 70-year-old man with ischaemic HFrEF remains in NYHA Class III with two HF hospitalisations in the past year despite maximally tolerated quadruple GDMT and optimised CRT-D. TTE demonstrates severe ventricular secondary mitral regurgitation (EROA 0.42 cm^2, regurgitant volume 62 mL), LVEF 34%, LV end-systolic diameter (LVESD) 56 mm (<=70 mm), LVEDVi 96 mL/m^2, systolic PAP 48 mmHg (<=70 mmHg), preserved RV function, and favourable leaflet coaptation anatomy without calcification. Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines (integrating COAPT, MITRA-FR, and RESHAPE-HF2), what is the optimal next step?',
    investigations: [
      { label: 'Pre-Intervention GDMT & CRT', value: 'Maximally tolerated quadruple GDMT + 99% biventricular CRT-D pacing for >6 months', abnormal: false },
      { label: 'TTE COAPT Profile', value: 'Severe SMR (EROA 0.42 cm^2, RVol 62 mL), LVEF 34% (20–50%), LVESD 56 mm (<=70 mm), PASP 48 mmHg (<=70 mmHg), good RV function', abnormal: true },
    ],
    options: [
      'Withhold mitral TEER because MITRA-FR proved transcatheter mitral repair never reduces HF hospitalisations or mortality in secondary MR',
      'Perform urgent isolated open surgical mitral valve replacement as Class I first-line therapy over M-TEER',
      'Double his loop diuretic dose indefinitely and avoid structural intervention because LVEF is <40%',
      'Recommend MITRAL TRANSCATHETER EDGE-TO-EDGE REPAIR (M-TEER — Class I/IIa in ESC 2025 & ACC/AHA 2020!), because he fulfils EVERY COAPT-LIKE ELIGIBILITY CRITERION (persistent symptoms despite fully optimised GDMT + CRT, severe "disproportionate" SMR with large EROA 0.42 cm^2 relative to moderate LV dilatation [LVESD 56 mm <=70 mm], LVEF 20–50%, PASP <=70 mmHg, preserved RV function) — where COAPT proved a 47% reduction in HF hospitalisations (NNT = 3.1!) and a 38% reduction in all-cause mortality (NNT = 5.9!), further reinforced by RESHAPE-HF2!',
      'Deactivate CRT-D pacing to allow spontaneous mitral leaflet remodelling',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Reconciling COAPT (NEJM 2018 — huge mortality & HF hospitalisation benefit!) vs MITRA-FR (NEJM 2018 — completely neutral!) — and the recent RESHAPE-HF2 trial (NEJM 2024 — positive!) — is a quintessential specialist cardiology topic! Why did COAPT show a massive 47% drop in HF hospitalisations (NNT = 3.1) and 38% drop in all-cause death (NNT = 5.9), whereas MITRA-FR was neutral? FOUR decisive differences: (1) GDMT OPTIMISATION FIRST: COAPT strictly mandated maximally tolerated GDMT + CRT verified by a central eligibility committee BEFORE enrolment (few changes post-randomisation), whereas MITRA-FR allowed ongoing post-randomisation medical titration; (2) "DISPROPORTIONATE" vs "PROPORTIONATE" MR: COAPT patients had MORE SEVERE MR (mean EROA 0.41 cm^2) in SMALLER LVs (mean LVEDVi 101 mL/m^2 — MR itself was driving the clinical decline!), whereas MITRA-FR patients had LESS severe MR (mean EROA 0.31 cm^2) in MASSIVELY DILATED end-stage LVs (mean LVEDVi 135 mL/m^2 — primary myocardial failure!); (3) COAPT excluded extreme LV dilatation (LVESD >70 mm), severe pulmonary hypertension (PASP >70 mmHg), and severe RV dysfunction; (4) Superior procedural durability in COAPT (less residual >=3+ MR). RESHAPE-HF2 (2024) confirmed M-TEER significantly reduces HF hospitalisations/CV death and improves KCCQ QoL even in moderate-to-severe SMR on contemporary GDMT! Crucially, isolated open surgery for secondary MR (without CABG indication) has NO proven survival benefit and high operative risk -> M-TEER is preferred!',
    incorrectOptionExplanations: {
      '0': 'MITRA-FR enrolled massively dilated end-stage LVs (mean LVEDVi 135 mL/m^2) with less severe MR and unoptimised GDMT; this patient squarely fits COAPT criteria where M-TEER reduces BOTH HF hospitalisations (NNT 3.1) and mortality (NNT 5.9)!',
      '1': 'Isolated mitral valve surgery for secondary MR (without concomitant CABG) carries high surgical risk and NO proven mortality reduction; M-TEER is clearly preferred in COAPT-eligible patients.',
      '2': 'Escalating loop diuretics alone fails to correct severe regurgitant volume overload (62 mL/beat) once quadruple GDMT and CRT are already maximised.',
      '4': 'CRT improves papillary muscle synchrony and REDUCES secondary MR; deactivating CRT would cause severe haemodynamic decompensation!',
    },
    pathophysiology:
      'In "disproportionate" secondary MR (large EROA relative to moderate LV dilatation), regurgitant volume overload directly drives LA hypertension, pulmonary congestion, and progressive remodelling — making mechanical leaflet approximation (M-TEER) highly effective once GDMT/CRT are optimised.',
    clinicalReasoning:
      'Secondary MR stepwise rule: (1) Maximise quadruple GDMT + CRT FIRST (Class I); (2) If still symptomatic + severe SMR -> Check COAPT criteria (LVEF 20–50%, LVESD <=70 mm, PASP <=70 mmHg, good RV, large EROA >=0.30–0.40 cm^2) -> M-TEER (COAPT + RESHAPE-HF2)!',
    clinicalManagementImplications:
      'Perform detailed 3D TOE anatomical screening (coaptation length/depth, mitral valve area >=4.0 cm^2 to avoid creating mitral stenosis, absence of leaflet calcification) via the multidisciplinary Heart Team prior to M-TEER.',
    examinationPearl:
      'COAPT vs MITRA-FR reconciliation: COAPT succeeded (death HR 0.62, NNT 5.9; HF hosp NNT 3.1!) because of (1) STRICT GDMT+CRT optimisation FIRST, (2) MORE severe MR (EROA 0.41 cm^2) in SMALLER LVs (LVESD <=70 mm, LVEDVi ~101 — "disproportionate MR"), and (3) PASP <=70 mmHg + good RV! Reinforced by RESHAPE-HF2 (2024)!',
    commonExaminationTrap:
      'Referring for M-TEER BEFORE optimising quadruple GDMT + CRT, or denying M-TEER to a textbook COAPT-eligible patient by misquoting MITRA-FR.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-coapt', 'trial-mitra-fr', 'trial-reshape-hf2'],
    relatedModuleLinks: ['echo', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0375',
    batchId: 'phase-7a-batch-08',
    title: 'Obstructive mechanical prosthetic heart valve thrombosis — differentiation from pannus, emergency surgery vs ultra-slow low-dose fibrinolysis, and DOAC prohibition',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic heart valves — obstructive mechanical valve thrombosis management',
    learningObjective: 'Diagnose acute obstructive mechanical heart valve thrombosis (subtherapeutic INR, muffled prosthetic click, elevated mean gradient, restricted disc mobility on cinefluoroscopy/TOE, low-attenuation mobile mass on 4D CT vs chronic fibrotic pannus), enforce strict prohibition of DOACs for mechanical valves (RE-ALIGN), and triage between emergency surgical valve replacement versus ultra-slow low-dose fibrinolysis (PROMETEE).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '56-year-old woman with a bileaflet mechanical mitral valve implanted 3 years ago presenting with 4 days of rapidly worsening orthopnoea and pulmonary oedema.',
    medicalHistory: 'Stopped taking warfarin 10 days earlier during a dental extraction and forgot to restart it; INR on admission is 1.1.',
    clinicalExamination: 'BP 96/62 mmHg, HR 116 bpm, SpO2 90% on 6 L/min O2, previously crisp metallic mitral closing click is now MUFFLED/ABSENT, bilateral basal pulmonary crackles.',
    clinicalVignette:
      'A 56-year-old woman with a bileaflet mechanical mitral valve (stopped warfarin 10 days ago; INR 1.1) presents in acute NYHA Class IV pulmonary oedema with a muffled metallic click. TTE shows a newly elevated mean transmitral gradient of 22 mmHg (baseline 4 mmHg), pressure half-time 260 ms, and cinefluoroscopy confirms ONE mechanical leaflet is completely FIXED in the closed position. TOE demonstrates a large (1.2 cm^2), mobile, soft echolucent thrombus obstructing the mitral hinge. She has NO prior stroke and is a low-to-moderate surgical risk candidate at a tertiary cardiac surgical centre. Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, what is the Class I management?',
    investigations: [
      { label: 'INR & Fluoroscopy', value: 'INR 1.1 (subtherapeutic); cinefluoroscopy confirms one immobile fixed mechanical mitral leaflet', abnormal: true },
      { label: 'TTE & TOE', value: 'Mean mitral gradient jumped 4 -> 22 mmHg; large 1.2 cm^2 mobile soft echolucent obstructive thrombus (distinct from chronic bright immobile pannus)', abnormal: true },
    ],
    options: [
      'Restart oral warfarin alone and discharge home with a repeat echocardiogram in 4 weeks',
      'Switch her permanently to apixaban 5 mg twice daily or dabigatran 150 mg twice daily to prevent future INR fluctuations',
      'Perform immediate percutaneous Inoue balloon dilatation across the mechanical mitral valve',
      'Administer oral aspirin 300 mg plus clopidogrel 300 mg without intravenous anticoagulation or urgent intervention',
      'Start immediate INTRAVENOUS UNFRACTIONATED HEPARIN and arrange EMERGENCY SURGICAL VALVE REPLACEMENT / THROMBECTOMY (Class I in ESC Guidelines for critically ill NYHA III–IV patients with large >=0.8 cm^2 obstructive left-sided mechanical valve thrombosis without prohibitive surgical risk! — reserving ULTRA-SLOW LOW-DOSE IV FIBRINOLYSIS [e.g. tPA 25 mg over 25 hours, PROMETEE protocol] for patients with prohibitive surgical risk, unavailable surgery, or smaller thrombus/stable NYHA I–II per ACC/AHA Class I equivalent option!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Obstructive LEFT-SIDED MECHANICAL PROSTHETIC VALVE THROMBOSIS is a cardiac emergency triggered classically by subtherapeutic VKA anticoagulation (here INR 1.1)! Classic diagnostic triad: (1) Subtherapeutic INR + acute/subacute dyspnoea/embolic event + MUFFLED/ABSENT metallic click; (2) TTE showing abrupt spike in transprosthetic gradient (mitral >8–10 mmHg, aortic >35–40 mmHg) + prolonged PHT/AT; (3) CINEFLUOROSCOPY (gold standard for leaflet motion!) showing a stuck/restricted disc + TOE/4D Cardiac CT differentiating THROMBUS (acute, subtherapeutic INR, larger mobile soft/low-attenuation <90–145 HU mass extending above the ring) from PANNUS (chronic fibrotic ingrowth >1–5 yrs post-op, therapeutic INR, small bright high-attenuation >145 HU immobile subvalvular rim — fibrinolysis FAILS completely in pannus!). Management (2025 ESC/EACTS vs 2020 ACC/AHA nuance!): (1) Start IV UFH immediately; (2) ESC Guidelines favour EMERGENCY SURGERY (Class I) for critically ill patients (NYHA III–IV, cardiogenic shock, large mobile thrombus >0.8 cm^2 / >10 mm) unless surgical risk is prohibitive; (3) ACC/AHA Guidelines give Class I to BOTH emergency surgery AND ULTRA-SLOW LOW-DOSE FIBRINOLYSIS (PROMETEE regimen: tPA 25 mg infused over 25 hours WITHOUT bolus — achieving ~90% success with dramatically lower ICH/bleeding than legacy high-dose 100 mg tPA!), favouring surgery when thrombus >0.8 cm^2 / NYHA IV / prior stroke / surgical availability, and ultra-slow fibrinolysis when surgical risk is high or NYHA I–II/small thrombus! (4) CRITICAL PHARMACOLOGY RULE: DOACs (dabigatran — RE-ALIGN trial; apixaban — PROACT Xa trial!) are STRICTLY CLASS III CONTRAINDICATED in ALL mechanical prosthetic heart valves (dramatically higher valve thrombosis, stroke, and bleeding vs warfarin)!',
    incorrectOptionExplanations: {
      '0': 'Warfarin alone takes days to act and CANNOT acutely lyse a large obstructive thrombus immobilising a mechanical leaflet in NYHA IV pulmonary oedema!',
      '1': 'DOACs (dabigatran in RE-ALIGN, apixaban in PROACT Xa) are CLASS III ABSOLUTELY CONTRAINDICATED in mechanical heart valves due to lethal valve thrombosis and stroke!',
      '2': 'Balloon dilatation across a mechanical bileaflet valve will fracture/dislodge the pyrolytic carbon leaflets and embolise massive thrombus!',
      '3': 'Antiplatelet therapy alone is completely ineffective for obstructive mechanical valve thrombosis.',
    },
    pathophysiology:
      'Subtherapeutic anticoagulation allows fibrin-rich thrombus formation at low-shear mechanical valve hinges, locking leaflet excursion, sharply reducing effective orifice area, and precipitating acute cardiogenic pulmonary oedema or systemic embolisation.',
    clinicalReasoning:
      'Mechanical valve + INR 1.1 + muffled click + jumped gradient + stuck disc on cinefluoroscopy + large soft mass on TOE = Obstructive Mechanical Valve Thrombosis (vs bright chronic pannus) -> IV UFH + EMERGENCY SURGERY (Class I in NYHA IV + thrombus >0.8 cm^2; ultra-slow 25 mg/25 h tPA if high surgical risk/no surgery). NEVER give DOACs (RE-ALIGN/PROACT Xa)!',
    clinicalManagementImplications:
      'Perform urgent cinefluoroscopy and TOE/4D CT to distinguish thrombus from pannus (pannus never responds to thrombolysis!), maintain lifelong therapeutic VKA (mitral mechanical INR target typically 3.0 [2.5–3.5]), and use bridging LMWH/UFH whenever interrupting warfarin for high-risk procedures in mechanical mitral valves.',
    examinationPearl:
      'Obstructive Mechanical Valve Thrombosis: Cinefluoroscopy (stuck disc!) + TOE/CT (soft low-HU thrombus vs bright high-HU chronic pannus!). Large thrombus (>0.8 cm^2) / NYHA IV = EMERGENCY SURGERY (Class I) — or ultra-slow low-dose tPA (25 mg over 25 h, PROMETEE) if high surgical risk! NEVER give DOACs for mechanical valves (RE-ALIGN / PROACT Xa Class III)!',
    commonExaminationTrap:
      'Prescribing a DOAC to avoid INR swings in a mechanical valve patient (Class III HARM!), or giving fibrinolysis for fibrotic pannus.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'ct', 'guidelines'],
  }),
];
