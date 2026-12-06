import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 03 (15 questions: ECG-EXP-031 to ECG-EXP-045)
 * Cases covered: ECG_003 (6 questions -> 12/12) & ECG_004 (9 questions)
 * Difficulty balance: 3 Foundation, 7 Advanced, 5 Specialist
 * Option balance: [3, 3, 3, 3, 3] across indices 0–4
 */
export const ECG_EXPANSION_BATCH_03: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-031',
    caseKey: 'ECG_003',
    ecgDomain: 'management',
    title: 'Cardioversion Anticoagulation Window — 48-Hour vs 24-Hour Caution in ESC 2024 AF Guidelines',
    scenarioBody:
      'A 61-year-old man with hypertension and diabetes (CHA2DS2-VA = 2) presents with symptomatic palpitations and confirmed atrial fibrillation (linked ECG) that began 30 hours ago. He has NOT been taking oral anticoagulation and is haemodynamically stable (BP 132/78 mmHg, HR 116 bpm). According to the 2024 ESC AF Guidelines, what is the safest anticoagulation strategy before attempting elective pharmacological or electrical cardioversion?',
    patientDemographics: '61-year-old male with recent-onset AF (30 h duration), haemodynamically stable',
    medicalHistory: 'Hypertension, type 2 diabetes; no prior OAC; CHA2DS2-VA 2.',
    clinicalExamination: 'BP 132/78 mmHg, HR 116 bpm irregularly irregular, clear lungs.',
    investigations: [
      { parameter: 'AF symptom duration', siValue: '30 hours', referenceRange: 'Wait-and-see or TOE if >24 h', flag: 'High' },
    ],
    options: [
      'Perform immediate DC cardioversion without anticoagulation because AF duration is <48 hours',
      'Initiate therapeutic anticoagulation immediately and perform transoesophageal echocardiography (TOE) to exclude LAA thrombus before cardioversion (or complete >=3 weeks of effective OAC prior), because thromboembolic risk rises significantly beyond 24 hours of AF in patients with CHA2DS2-VA >=2',
      'Administer a single dose of aspirin 300 mg and perform immediate electrical cardioversion',
      'Cardiovert immediately and prescribe DOAC for 7 days only',
      'Give intravenous flecainide without anticoagulation and discharge once sinus rhythm returns',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'The 2024 ESC AF Guidelines tightened the "safe" un-anticoagulated cardioversion window from 48 hours down to 24 hours (especially when CHA2DS2-VA >=2), because observational registries demonstrated a marked rise in peri-cardioversion stroke between 24 and 48 hours. At 30 hours in an anticoagulation-naive patient with CHA2DS2-VA 2, start therapeutic anticoagulation immediately and either exclude LAA thrombus by TOE before cardioversion OR defer cardioversion until >=3 weeks of continuous therapeutic OAC, followed by lifelong OAC.',
    incorrectOptionExplanations: {
      '0': 'Uncovered cardioversion at 30 hours carries excess thromboembolic stroke risk, especially with CHA2DS2-VA = 2.',
      '1': 'Correct: ESC 2024 flags >24 h duration as requiring TOE exclusion or >=3 weeks effective OAC prior to elective cardioversion, plus continued post-cardioversion OAC.',
      '2': 'Aspirin offers no protection against left atrial appendage thromboembolism during cardioversion.',
      '3': 'Post-cardioversion anticoagulation is required for AT LEAST 4 weeks even in CHA2DS2-VA 0, and lifelong when CHA2DS2-VA >=2.',
      '4': 'Pharmacological cardioversion carries the exact same thromboembolic risk as electrical cardioversion.',
    },
    pathophysiology:
      'Left atrial appendage mechanical stunning persists for weeks after restoration of sinus rhythm ("atrial stunning"), allowing newly formed or pre-existing LAA thrombus to embolise during resumption of atrial contraction.',
    clinicalManagementImplications:
      'Remember that pharmacological and electrical cardioversion share identical anticoagulation rules; always maintain OAC for >=4 weeks post-cardioversion and indefinitely when CHA2DS2-VA >=2.',
    examinationPearl:
      'ESC 2024 AF update: Cardioversion safe window shortened from 48 h -> 24 h! For AF >24 h without >=3 weeks therapeutic OAC, perform TOE first (unless haemodynamically unstable).',
    commonExaminationTrap:
      'Assuming pharmacological cardioversion (flecainide/vernakalant) has lower thromboembolic risk than DC shock, or relying on the older 48-hour threshold in a CHA2DS2-VA >=2 patient.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'Cardioversion anticoagulation and 24-hour safety threshold' },
      { id: 'acc-aha-2023-af', section: 'Cardioversion thromboembolism prevention' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Start DOAC/heparin immediately; perform TOE to exclude LAA thrombus or defer cardioversion after >=3 weeks OAC.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-032',
    caseKey: 'ECG_003',
    ecgDomain: 'diagnosis',
    title: 'Pre-Excited Atrial Fibrillation (WPW + AF) — Distinguishing Irregular Wide-Complex Tachycardia',
    scenarioBody:
      'A 28-year-old man collapses with palpitations and dizziness. His 12-lead ECG shows an irregularly irregular WIDE-complex tachycardia (rates fluctuating up to 240 bpm, shortest pre-excited RR interval 210 ms) with beat-to-beat variation in QRS width and morphology ("FBI" — Fast, Broad, Irregular). Contrasting this dangerous variant against standard narrow-complex AF (linked recording), which acute medication is STRICTLY CONTRAINDICATED because it can precipitate ventricular fibrillation?',
    patientDemographics: '28-year-old male with fast, broad, irregular tachycardia',
    medicalHistory: 'Prior asymptomatic short PR interval noted on sports ECG.',
    clinicalExamination: 'BP 96/60 mmHg, HR ~210–240 bpm irregular, presyncopal, diaphoretic.',
    investigations: [
      { parameter: 'Shortest pre-excited RR (SPERRI)', siValue: '210 ms', referenceRange: '<250 ms = high SCD risk', flag: 'Critical' },
    ],
    options: [
      'Synchronised direct-current cardioversion',
      'Intravenous procainamide (or ibutilide) in haemodynamically stable patients',
      'Intravenous verapamil, diltiazem, digoxin, adenosine, or amiodarone (AV nodal blockers that accelerate anterograde accessory pathway conduction)',
      'Elective catheter ablation of the accessory pathway after stabilisation',
      '12-lead ECG acquisition to document accessory pathway localisation after cardioversion',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Pre-excited AF (WPW + AF) presents as a Fast, Broad, Irregular tachycardia with beat-to-beat QRS width variation (fusion beats). Blocking the AV node with verapamil, diltiazem, digoxin, adenosine, beta-blockers, or IV amiodarone removes concealed retrograde penetration into the accessory pathway and shortens pathway refractoriness (digoxin/verapamil), accelerating 1:1 atrial-to-ventricular conduction and precipitating VF (Class III: Harm). Synchronised DC cardioversion is first-line (mandatory if unstable); IV procainamide or ibutilide is used only if fully stable.',
    incorrectOptionExplanations: {
      '0': 'Synchronised DC cardioversion is the safest and Class I treatment of choice in pre-excited AF, especially with BP 96/60 mmHg and presyncope.',
      '1': 'IV procainamide or ibutilide slows accessory pathway conduction and is recommended (Class IIa) in haemodynamically stable pre-excited AF.',
      '2': 'Correct: AV nodal blockers (ABCD: Adenosine, Beta-blockers, Calcium channel blockers [verapamil/diltiazem], Digoxin, plus IV Amiodarone) are strictly Class III Harm in pre-excited AF.',
      '3': 'Catheter ablation of the accessory pathway is definitive Class I therapy after acute stabilisation (SPERRI <250 ms is high risk).',
      '4': 'Post-cardioversion sinus 12-lead ECG confirms manifest delta waves and aids ablation planning.',
    },
    pathophysiology:
      'An accessory pathway with a short anterograde effective refractory period (<250 ms) conducts rapid chaotic AF impulses directly to the ventricles; AV nodal blockade eliminates competing AV-nodal wavefronts and vasodilatory sympathetic surge further accelerates pathway conduction into VF.',
    clinicalManagementImplications:
      'Immediate synchronised DC cardioversion (BP 96/60 mmHg, presyncopal), followed by urgent electrophysiology referral for catheter ablation.',
    examinationPearl:
      'FBI tachycardia (Fast, Broad, Irregular) = Pre-excited AF (WPW)! NEVER give A-B-C-D-Amiodarone; shock immediately if unstable, or IV procainamide/ibutilide if rock-stable.',
    commonExaminationTrap:
      'Administering IV amiodarone or diltiazem to a young patient with an irregular wide-complex tachycardia at 220 bpm.',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'Pre-excited atrial fibrillation acute management' },
      { id: 'esc-2019-svt', section: 'Pre-excited AF contraindicated drugs' },
    ],
    structuredOverrides: {
      rhythm: 'Irregularly irregular polymorphic-width wide-complex tachycardia = pre-excited AF (WPW).',
      nextManagementStep: 'Immediate synchronised DC cardioversion; strictly avoid AV nodal blockers.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-033',
    caseKey: 'ECG_003',
    ecgDomain: 'management',
    title: 'Catheter Ablation as First-Line Therapy in Paroxysmal AF & HFrEF — ESC 2024 & CASTLE-AF',
    scenarioBody:
      'A 56-year-old man with symptomatic paroxysmal atrial fibrillation (linked ECG) and heart failure with reduced ejection fraction (LVEF 32%, NYHA II, non-ischaemic dilated cardiomyopathy) remains in frequent recurrent AF despite optimal four-pillar HF GDMT. According to the 2024 ESC AF Guidelines and 2024 EHRA/HRS AF Ablation Consensus, what is the class of recommendation for AF catheter ablation in this patient?',
    patientDemographics: '56-year-old male with AF and HFrEF (LVEF 32%)',
    medicalHistory: 'Non-ischaemic HFrEF (LVEF 32%) on sacubitril/valsartan, bisoprolol, eplerenone, dapagliflozin, and apixaban.',
    clinicalExamination: 'BP 112/70 mmHg, HR 84 bpm irregularly irregular, mild dyspnoea on stairs.',
    investigations: [
      { parameter: 'LVEF', siValue: '32%', referenceRange: '>=55%', flag: 'Low' },
      { parameter: 'LA volume index', siValue: '42 mL/m²', referenceRange: '<34 mL/m²', flag: 'High' },
    ],
    options: [
      'Class I recommendation to reverse suspected tachycardia-induced cardiomyopathy and reduce HF hospitalisation and mortality in selected HFrEF patients with AF',
      'Class III contraindicated until LVEF recovers above 50% on amiodarone',
      'Class IIb only after failing at least three different Class IC antiarrhythmic drugs',
      'AV node ablation + single-chamber RV pacemaker is superior as initial first-line therapy before pulmonary vein isolation',
      'Catheter ablation is only recommended in persistent AF >5 years duration with severe LA dilation (>65 mL/m²)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Based on CASTLE-AF, CASTLE-HTx, and AATAC, both the 2024 ESC AF Guidelines and 2023 ACC/AHA AF Guidelines assign a Class I recommendation for AF catheter ablation (pulmonary vein isolation) in patients with AF and HFrEF (particularly when arrhythmia-induced cardiomyopathy is suspected or in selected HFrEF patients) to improve LVEF, quality of life, HF hospitalisations, and survival.',
    incorrectOptionExplanations: {
      '0': 'Correct: Class I recommendation for catheter ablation in selected HFrEF patients with AF to improve LVEF, symptoms, HF hospitalisation, and survival.',
      '1': 'Waiting for LVEF recovery without restoring sinus rhythm misses the window to reverse arrhythmia-mediated systolic dysfunction.',
      '2': 'Class IC drugs (flecainide, propafenone) are strictly contraindicated in HFrEF (LVEF 32%).',
      '3': 'AV node ablation with RV pacing causes dyssynchrony and is reserved as last-line (paired with CRT/conduction system pacing) when rate/rhythm control fails.',
      '4': 'Severely dilated left atria and very longstanding persistent AF (>5 years) have lower ablation success rates; earlier intervention yields far better outcomes.',
    },
    pathophysiology:
      'Loss of atrial kick and beat-to-beat RR irregularity impair LV filling and promote tachycardia-mediated cardiomyopathy; restoring sinus rhythm via PVI improves LVEF by 8–15% on average.',
    clinicalManagementImplications:
      'Refer early for pulmonary vein isolation while maintaining uninterrupted DOAC therapy for at least 3 weeks prior and indefinitely thereafter according to CHA2DS2-VA.',
    examinationPearl:
      'AF + HFrEF = Catheter Ablation is Class I (CASTLE-AF / CASTLE-HTx) and is ALSO Class I first-line in symptomatic paroxysmal AF in ESC 2024!',
    commonExaminationTrap:
      'Requiring a failed trial of Class IC antiarrhythmics in an HFrEF patient before referring for AF ablation.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'Catheter ablation in HFrEF and first-line paroxysmal AF' },
      { id: 'ehra-hrs-2024-af-ablation', section: 'Indications for AF catheter ablation in heart failure' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Refer for pulmonary vein isolation (Class I in AF + HFrEF) with uninterrupted peri-procedural DOAC.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-034',
    caseKey: 'ECG_003',
    ecgDomain: 'diagnosis',
    title: 'Regularised Atrial Fibrillation — Recognising Complete AV Block with Junctional Escape (Digoxin Toxicity)',
    scenarioBody:
      'A 79-year-old woman with chronic permanent atrial fibrillation (compare linked irregular AF trace) treated with digoxin 250 µg daily presents with nausea, yellow-green visual halos, and mild confusion after developing acute kidney injury (eGFR fell from 58 to 26 mL/min/1.73m²). Her new 12-lead ECG shows ABSENT P waves (fine fibrillatory baseline) YET completely REGULAR narrow QRS complexes at a steady rate of 44 bpm. What is the precise rhythm diagnosis?',
    patientDemographics: '79-year-old female with chronic AF on digoxin and acute kidney injury',
    medicalHistory: 'Permanent AF, HFpEF, digoxin 250 µg daily, dehydration after gastroenteritis.',
    clinicalExamination: 'HR 44 bpm COMPLETELY REGULAR, BP 102/60 mmHg, mild lethargy.',
    investigations: [
      { parameter: 'Serum digoxin level', siValue: '3.8 nmol/L', conventionalValue: '3.0 ng/mL', referenceRange: '0.6–1.2 nmol/L', flag: 'Critical' },
      { parameter: 'Serum potassium', siValue: '5.6 mmol/L', referenceRange: '3.5–5.1 mmol/L', flag: 'High' },
    ],
    options: [
      'Spontaneous conversion to normal sinus bradycardia',
      'Atrial fibrillation with complete (third-degree) AV block and a regular junctional escape rhythm — classic ECG manifestation of digoxin toxicity',
      'Typical 4:1 atrial flutter with fixed AV nodal conduction',
      'Accelerated idioventricular rhythm with sinus capture beats',
      'Second-degree Mobitz Type I AV block in sinus rhythm',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'When a patient with chronic AF suddenly develops a COMPLETELY REGULAR ventricular rhythm with absent P waves ("regularised AF"), it indicates complete (third-degree) AV block with an independent regular junctional (narrow QRS, 40–60 bpm) or accelerated junctional/fascicular escape rhythm. Paired with nausea, xanthopsia, AKI, hyperkalaemia, and elevated digoxin level, this is classic digoxin toxicity.',
    incorrectOptionExplanations: {
      '0': 'Sinus bradycardia requires discrete upright sinus P waves preceding every QRS; here P waves are absent (fibrillatory baseline).',
      '1': 'Correct: "regularised AF" (no P waves + perfectly regular RR intervals) = AF with complete AV block and junctional escape, pathognomonic for digoxin toxicity.',
      '2': 'Typical flutter exhibits prominent regular sawtooth flutter waves at ~300/min, not an absent/fine fibrillatory baseline.',
      '3': 'AIVR has wide QRS complexes (>120 ms) at 50–110 bpm, not narrow complexes at 44 bpm.',
      '4': 'Mobitz I causes grouped beating with irregular RR intervals and visible sinus P waves.',
    },
    pathophysiology:
      'Digoxin inhibits Na+/K+-ATPase (causing hyperkalaemia in severe toxicity) and markedly enhances vagal tone at the AV node (producing complete AV block) while increasing intracellular Ca2+ automaticity in junctional/ectopic pacemakers.',
    clinicalManagementImplications:
      'Stop digoxin immediately, administer digoxin-specific antibody fragments (DigiFab — indicated for life-threatening arrhythmias, K+ >5.0–5.5 mmol/L, or severe end-organ toxicity), and avoid IV calcium administration.',
    examinationPearl:
      'AF that suddenly turns REGULAR ("regularised AF") = Complete AV block + Junctional escape rhythm -> Think DIGOXIN TOXICITY immediately! Hyperkalaemia (>5.0–5.5 mmol/L) in acute digoxin toxicity is an urgent indication for DigiFab.',
    commonExaminationTrap:
      'Assuming a patient with chronic AF who now has a regular pulse at 44 bpm has "spontaneously reverted to sinus bradycardia".',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ACC/AHA',
    guidelineIds: [
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Digoxin toxicity and AV block management' },
      { id: 'esc-2021-pacing-crt', section: 'Reversible drug-induced AV block' },
    ],
    structuredOverrides: {
      rhythm: 'Regularised AF (absent P waves + perfectly regular narrow escape at 44 bpm) = complete AV block due to digoxin toxicity.',
      nextManagementStep: 'Hold digoxin, check K+/Mg2+, administer DigiFab (digoxin-specific Fab fragments).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-035',
    caseKey: 'ECG_003',
    ecgDomain: 'measurement',
    title: 'AF Confirmation Criteria — Minimum ECG Duration & Single-Lead Wearable Strips',
    scenarioBody:
      'A 67-year-old man with hypertension brings a 30-second single-lead smartwatch ECG strip showing an irregularly irregular rhythm with absent P waves and fibrillatory oscillations (mirroring the linked 12-lead AF recording). According to the 2024 ESC AF Guidelines, what is required to formally establish a clinical diagnosis of atrial fibrillation from a single-lead ECG tracing?',
    patientDemographics: '67-year-old male presenting with smartwatch ECG strip',
    medicalHistory: 'Hypertension, occasional 20-minute episodes of palpitations.',
    clinicalExamination: 'Currently in sinus rhythm 66 bpm in clinic, BP 130/78 mmHg.',
    investigations: [
      { parameter: 'Smartwatch single-lead tracing', siValue: '30 seconds, clean baseline, absent P waves, irregularly irregular', flag: 'High' },
    ],
    options: [
      'A single-lead ECG tracing can NEVER diagnose clinical AF; a 12-lead ECG captured during an active episode is strictly mandatory in all cases',
      'Automated smartwatch "AFib detected" algorithm notification alone is sufficient without physician review',
      'Physician review of either a standard 12-lead ECG OR a single-lead ECG tracing of >=30 seconds showing heart rhythm with no discernible repeating P waves and irregular RR intervals establishes clinical AF',
      'Photoplethysmography (PPG) pulse-wave irregularity alone without an ECG trace establishes clinical AF',
      'At least 24 continuous hours of AF must be recorded before anticoagulation can ever be considered',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Both the 2024 ESC AF Guidelines and 2023 ACC/AHA AF Guidelines specify that clinical AF is confirmed by physician (trained healthcare professional) visual review of either a standard 12-lead ECG OR a >=30-second single-lead ECG tracing demonstrating absent repeating P waves and irregularly irregular RR intervals. Automated algorithm alerts or optical PPG signals alone are NOT diagnostic without ECG trace verification.',
    incorrectOptionExplanations: {
      '0': 'A clean >=30-second single-lead ECG reviewed and confirmed by a physician IS diagnostic of clinical AF.',
      '1': 'Automated wearable algorithms produce false positives from PACs/artefact; direct physician waveform verification is mandatory (Class I).',
      '2': 'Correct: physician-verified 12-lead ECG or >=30 s single-lead ECG with irregular RR and no repeating P waves establishes clinical AF.',
      '3': 'Optical PPG sensors detect pulse irregularity only and CANNOT formally diagnose AF without an accompanying ECG.',
      '4': 'Clinical ECG-documented AF of >=30 seconds (unlike device-detected subclinical AHREs on pacemakers) meets diagnostic criteria for clinical AF.',
    },
    pathophysiology:
      'Direct surface electrical recording distinguishes chaotic atrial fibrillation from irregular sinus arrhythmia, frequent PACs, or tremor artefact that can fool optical PPG algorithms.',
    clinicalManagementImplications:
      'Review the actual single-lead waveform strip personally, obtain a baseline 12-lead ECG and echocardiogram, assess CHA2DS2-VA, and initiate guideline-directed AF-CARE management.',
    examinationPearl:
      'Clinical AF diagnosis = Physician-verified 12-lead ECG OR >=30 s single-lead ECG! Optical PPG or automated smartwatch alerts ALONE never suffice.',
    commonExaminationTrap:
      'Starting lifelong anticoagulation solely on a smartwatch PPG "irregular rhythm notification" without inspecting an actual >=30-second ECG tracing.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'ECG confirmation of clinical AF (>=30 s single-lead or 12-lead)' },
      { id: 'acc-aha-2023-af', section: 'Wearable ECG confirmation criteria' },
    ],
    structuredOverrides: {
      rhythm: 'Clinical AF confirmed by physician review of >=30 s single-lead ECG or 12-lead ECG.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-036',
    caseKey: 'ECG_003',
    ecgDomain: 'management',
    title: 'AF + Recent ACS/PCI Antithrombotic Therapy — Duration of Triple Therapy (ESC 2023/2024)',
    scenarioBody:
      'A 69-year-old man with persistent atrial fibrillation (linked ECG, CHA2DS2-VA 4) undergoes uncomplicated primary PCI with a drug-eluting stent to the mid-LAD for an anterior NSTEMI. He has standard (not high) ischaemic risk and no prior stent thrombosis. According to the 2023 ESC ACS Guidelines and 2024 ESC AF Guidelines, what is the default recommended duration of triple antithrombotic therapy (DOAC + aspirin + clopidogrel) before stepping down to dual therapy (DOAC + clopidogrel)?',
    patientDemographics: '69-year-old male with AF undergoing uncomplicated PCI for NSTEMI',
    medicalHistory: 'Persistent AF, hypertension, hyperlipidaemia; uncomplicated single mid-LAD DES.',
    clinicalExamination: 'Stable post-PCI, radial access intact, no bleeding.',
    investigations: [
      { parameter: 'Haemoglobin / Platelets', siValue: '138 g/L / 245 x10^9/L', flag: 'Normal' },
      { parameter: 'CrCl', siValue: '72 mL/min', flag: 'Normal' },
    ],
    options: [
      'Up to 1 week (in-hospital / <=7 days) of triple therapy (DOAC + aspirin + clopidogrel), then dual therapy (DOAC + clopidogrel) up to 12 months (6 months if high bleeding risk), then DOAC monotherapy lifelong',
      '6 months of mandatory triple therapy (warfarin + aspirin + ticagrelor) in all AF-PCI patients',
      '12 months of triple therapy (DOAC + aspirin + prasugrel) to prevent stent thrombosis',
      'Discontinue DOAC for 12 months and treat solely with aspirin + ticagrelor',
      'DOAC monotherapy from day 1 post-PCI without any P2Y12 inhibitor',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Based on AUGUSTUS, PIONEER AF-PCI, RE-DUAL PCI, and ENTRUST-AF PCI, the 2023 ESC ACS and 2024 ESC AF Guidelines assign a Class I default strategy of short triple therapy (DOAC + aspirin + clopidogrel) for up to 1 week (in-hospital; extendable up to 1 month ONLY if high ischaemic/stent-thrombosis risk outweighs bleeding risk), followed by dual therapy (DOAC + clopidogrel) up to 12 months post-ACS (6 months if high bleeding risk or elective CCS PCI), and then lifelong DOAC monotherapy. Ticagrelor and prasugrel are avoided as part of triple therapy (Class III).',
    incorrectOptionExplanations: {
      '0': 'Correct: default <=1 week triple therapy (DOAC + aspirin + clopidogrel), then DOAC + clopidogrel up to 12 months post-ACS, then DOAC alone.',
      '1': 'Prolonged triple therapy dramatically increases major and intracranial haemorrhage, and ticagrelor is contraindicated in triple therapy.',
      '2': 'Prasugrel is contraindicated in triple therapy (Class III) due to excessive major bleeding.',
      '3': 'DAPT alone is inferior to oral anticoagulation for stroke prevention in AF (ACTIVE-W trial).',
      '4': 'P2Y12 inhibition (clopidogrel) is essential after fresh stent implantation to prevent acute/subacute stent thrombosis.',
    },
    pathophysiology:
      'Combining full anticoagulation with dual antiplatelet therapy triples major bleeding risk; early aspirin withdrawal (at <=1 week) paired with a DOAC and clopidogrel markedly reduces bleeding without significantly increasing ischaemic events (AUGUSTUS).',
    clinicalManagementImplications:
      'Use DOAC (preferred over VKA) + clopidogrel (preferred P2Y12) + PPI gastroprotection, stop aspirin at discharge (<=7 days) in standard-risk PCI, and transition to DOAC monotherapy at 12 months.',
    examinationPearl:
      'AF + PCI default rule (AUGUSTUS / ESC 2023–2024): Triple therapy (DOAC + Aspirin + Clopidogrel) for <=1 WEEK -> Dual (DOAC + Clopidogrel) to 12 months (ACS) or 6 months (CCS) -> DOAC alone! NEVER use prasugrel/ticagrelor in triple therapy.',
    commonExaminationTrap:
      'Continuing triple therapy for 6–12 months or pairing a DOAC with ticagrelor/prasugrel in triple therapy.',
    difficulty: 'Specialist',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Antithrombotic therapy in ACS patients with AF' },
      { id: 'esc-2024-af', section: 'AF with acute coronary syndrome and PCI' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Triple therapy (DOAC + aspirin + clopidogrel) <=1 week -> dual (DOAC + clopidogrel) to 12 m -> DOAC monotherapy + PPI.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-037',
    caseKey: 'ECG_004',
    ecgDomain: 'diagnosis',
    title: 'AF with Downsloping "Scooped" ST-Segment Depression — Digoxin Effect vs Digoxin Toxicity',
    scenarioBody:
      'A 73-year-old woman with permanent atrial fibrillation on digoxin 125 µg daily undergoes a routine outpatient 12-lead ECG (linked AF with repolarisation changes concept). Her trace shows AF at 76 bpm with smooth, concave, downsloping "hockey-stick" / "Salvador Dalí moustache" ST-segment depression in V4–V6, shortened QT interval, and flattened/biphasic T waves. She is completely asymptomatic with normal potassium (4.2 mmol/L) and serum digoxin level 0.9 nmol/L (0.7 ng/mL). How should these ST-segment changes be interpreted?',
    patientDemographics: '73-year-old female with permanent AF on maintenance digoxin',
    medicalHistory: 'Permanent AF, HFpEF, stable on digoxin 125 µg daily and apixaban.',
    clinicalExamination: 'Asymptomatic, BP 126/74 mmHg, HR 76 bpm irregularly irregular.',
    investigations: [
      { parameter: 'Serum digoxin (trough)', siValue: '0.9 nmol/L', conventionalValue: '0.7 ng/mL', referenceRange: '0.6–1.2 nmol/L', flag: 'Normal' },
      { parameter: 'Serum potassium', siValue: '4.2 mmol/L', referenceRange: '3.5–5.1 mmol/L', flag: 'Normal' },
    ],
    options: [
      'Diagnostic of acute digoxin toxicity requiring urgent DigiFab administration',
      'Diagnostic of acute left main coronary artery occlusion requiring emergency angiography',
      'Expected physiological "digoxin effect" reflecting therapeutic Na+/K+-ATPase modulation — NOT a sign of digoxin toxicity, though it confounds exercise ECG ischaemia testing',
      'Classic Wellens Type A biphasic T-wave syndrome requiring urgent LAD stenting',
      'Severe hypokalaemia requiring urgent central-line potassium replacement',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Concave, scooped ("Salvador Dalí moustache" / "reverse check mark") ST depression with shortened QT interval and diminished/biphasic T waves is the benign, expected "digoxin effect" seen at THERAPEUTIC digoxin levels. It does NOT signify toxicity (toxicity manifests with GI/visual symptoms and arrhythmias such as bidirectional VT, atrial tachycardia with block, frequent PVCs, or regularised AF). Importantly, baseline digoxin ST depression causes false-positive exercise ECG stress tests.',
    incorrectOptionExplanations: {
      '0': 'Scooped ST depression ("digoxin effect") occurs at normal therapeutic levels and is NOT an indication for DigiFab.',
      '1': 'Diffuse scooped ST depression with shortened QT in an asymptomatic patient on digoxin is classic drug effect, not left main occlusion (which shows horizontal/downsloping ST depression + aVR ST elevation + ischaemic chest pain).',
      '2': 'Correct: classic therapeutic digoxin effect; does not indicate toxicity, but precludes relying on standard exercise ECG alone for ischaemia detection.',
      '3': 'Wellens syndrome presents in pain-free patients post-angina with deep symmetric/biphasic T waves in V2–V3 and preserved R waves, not lateral scooped ST depression with short QT.',
      '4': 'Hypokalaemia lengthens the QU interval with prominent U waves (not shortened QT), and K+ here is normal (4.2 mmol/L).',
    },
    pathophysiology:
      'Digoxin accelerates phase 2/3 ventricular repolarisation (shortening action potential duration -> short QT) and alters transmural repolarisation gradients, creating scooped concave ST depression.',
    clinicalManagementImplications:
      'Continue therapeutic digoxin safely (maintaining serum level 0.6–1.0 nmol/L and normal K+/renal function); if CAD testing is ever needed, select stress imaging (stress echo/CMR/MPI) or CCTA rather than exercise ECG.',
    examinationPearl:
      'Digoxin EFFECT = Scooped ST depression + SHORT QT (therapeutic, benign, ruins exercise ECG!). Digoxin TOXICITY = Arrhythmias (PAT with block, bidirectional VT, regularised AF/AV block, PVCs) + nausea/xanthopsia.',
    commonExaminationTrap:
      'Withholding digoxin or administering DigiFab solely because of classic scooped ST depression in an asymptomatic patient with a normal digoxin level.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'Digoxin rate control and monitoring' },
      { id: 'esc-2024-ccs', section: 'Baseline ST abnormalities precluding exercise ECG' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Smooth concave scooped ST depression with shortened QT = therapeutic digoxin effect (not toxicity).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-038',
    caseKey: 'ECG_004',
    ecgDomain: 'diagnosis',
    title: 'AF with Rapid Ventricular Response & Rate-Related ST Depression — Type 2 MI vs Type 1 NSTEMI',
    scenarioBody:
      'A 68-year-old man with hypertension and paroxysmal atrial fibrillation presents with 2 hours of palpitations and mild chest tightness. His initial ECG shows AF at 154 bpm with 1.5 mm horizontal ST-segment depression in V4–V6 and II/aVF (similar to linked AF with repolarisation changes). After IV metoprolol slows his ventricular rate to 82 bpm, his chest discomfort resolves completely and the ST-segment depression resolves to baseline. His hs-cTnT rises mildly from 18 to 38 ng/L (URL 14 ng/L). How should this presentation be classified and managed initially?',
    patientDemographics: '68-year-old male with AF RVR, transient ST depression, and modest hs-cTnT rise',
    medicalHistory: 'Hypertension, paroxysmal AF; no prior CAD or angina at normal heart rates.',
    clinicalExamination: 'BP 134/82 mmHg, HR reduced from 154 to 82 bpm, now completely pain-free.',
    investigations: [
      { parameter: 'hs-cTnT (0 h -> 2 h)', siValue: '18 -> 38 ng/L', referenceRange: '<14 ng/L', flag: 'High' },
      { parameter: 'Repeat ECG at HR 82 bpm', siValue: 'Complete resolution of ST depression', flag: 'Normal' },
    ],
    options: [
      'Immediate emergency coronary angiography within 2 hours for all patients with AF RVR and troponin >14 ng/L',
      'Administer intravenous fibrinolysis immediately for subendocardial infarction',
      'Rate-related supply-demand mismatch (Type 2 myocardial infarction / tachyarrhythmia-induced ischaemia); stabilise rhythm/rate first, evaluate anticoagulation, and perform non-invasive ischaemia/anatomical CAD risk stratification (e.g. CCTA or stress imaging) rather than reflexive emergency PCI unless high-risk Type 1 ACS features persist',
      'Initiate triple antithrombotic therapy empirically for 12 months without coronary evaluation',
      'Reassure that hs-cTnT 38 ng/L with ST depression rules out underlying coronary artery disease completely',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Rapid AF (154 bpm) drastically shortens diastolic coronary perfusion time while raising myocardial oxygen demand, commonly producing rate-related ST depression and a modest Type 2 MI troponin rise that resolves once rate is controlled. Per the 2023 ESC ACS Guidelines and 4th Universal Definition of MI, priority is treating the trigger (rate/rhythm control + anticoagulation) and then performing structured non-invasive CAD assessment (or invasive angiography if angina/ST changes persist at controlled rates or high-risk features are present).',
    incorrectOptionExplanations: {
      '0': 'Immediate (<2 h) invasive angiography is reserved for very-high-risk NSTE-ACS (refractory angina, shock, lethal arrhythmia, mechanical complication, refractory ST changes), not resolved tachyarrhythmia-driven Type 2 MI.',
      '1': 'Fibrinolysis is strictly contraindicated (Class III) in ST depression / NSTE-ACS and Type 2 MI.',
      '2': 'Correct: rate-related Type 2 MI resolves with rate control; manage the AF trigger and assess for underlying bystander CAD appropriately without reflexive emergency PCI.',
      '3': 'Never start empirical triple therapy without confirmed coronary stenting/Type 1 ACS — it causes major bleeding.',
      '4': 'Rate-related ST depression can unmask underlying obstructive CAD ("physiological stress test"), so outpatient/inpatient CAD evaluation is still warranted.',
    },
    pathophysiology:
      'Tachycardia disproportionately compresses diastole (when ~80% of LV coronary perfusion occurs) while increasing LV wall tension and oxygen consumption, causing subendocardial demand ischaemia (Type 2 MI).',
    clinicalManagementImplications:
      'Control ventricular rate, anticoagulate per CHA2DS2-VA, check serial ECGs/troponin after rate control, and arrange echocardiography + targeted CAD evaluation (CCTA or functional imaging) once stable.',
    examinationPearl:
      'AF at 150+ bpm + ST depression that VANISHES once HR drops to 80 bpm + modest troponin rise = Classic Type 2 MI (supply-demand mismatch); treat the rate/AF first, then evaluate for underlying CAD!',
    commonExaminationTrap:
      'Reflexively loading prasugrel/ticagrelor and rushing to urgent PCI for resolved rate-related ST depression during AF RVR, causing bleeding complications when no culprit plaque exists.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Type 2 myocardial infarction vs Type 1 NSTE-ACS' },
      { id: 'esc-2024-af', section: 'Acute rate control in AF with ischaemic symptoms' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Rate-dependent horizontal ST depression during rapid AF resolving at controlled HR = supply-demand ischaemia.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-039',
    caseKey: 'ECG_004',
    ecgDomain: 'measurement',
    title: 'QTc Measurement in Atrial Fibrillation — Handling Variable RR Intervals',
    scenarioBody:
      'A 66-year-old man with persistent atrial fibrillation and baseline non-specific ST-T repolarisation changes (linked ECG) is being started on amiodarone for refractory symptomatic AF. Because his RR intervals fluctuate continuously between 580 ms and 960 ms, how should you measure and correct his QTc interval accurately on the 12-lead ECG?',
    patientDemographics: '66-year-old male initiating amiodarone for AF',
    medicalHistory: 'Persistent AF, LVEF 48%, non-specific lateral ST-T flattening.',
    clinicalExamination: 'HR ~78 bpm irregularly irregular, BP 124/76 mmHg.',
    investigations: [
      { parameter: 'RR interval range', siValue: '580–960 ms', flag: 'Normal' },
    ],
    options: [
      'Measure only the single beat following the shortest RR interval (580 ms) using Bazett formula',
      'Average QT and RR intervals across multiple beats (typically 5–10 consecutive beats, or average of shortest and longest RR cycles) in lead II or V5 using Fridericia QTcF',
      'QTc cannot be estimated in atrial fibrillation; ignore QT monitoring during class III antiarrhythmic initiation',
      'Subtract 50 ms from the automated machine QTc whenever AF is present',
      'Measure QT exclusively in lead V1 from the peak of the R wave to the peak of the T wave',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In atrial fibrillation, beat-to-beat RR variation makes single-beat Bazett QTc highly erratic. Standard cardiology practice (ESC/AHA/HRS consensus) is to measure and average QT and preceding RR across 5–10 consecutive beats (or average the shortest and longest RR intervals) in lead II or V5 using the tangent method and Fridericia correction (QTcF).',
    incorrectOptionExplanations: {
      '0': 'Using the single shortest RR interval with Bazett severely over-estimates QTc.',
      '1': 'Correct: average across 5–10 beats (or shortest + longest RR cycles) in lead II/V5 and apply Fridericia QTcF.',
      '2': 'Class III antiarrhythmics (sotalol, dofetilide, amiodarone) carry torsades risk in AF (especially immediately after cardioversion when heart rate slows); QTc monitoring is mandatory.',
      '3': 'There is no fixed 50 ms subtraction rule for AF.',
      '4': 'QT is measured from QRS ONSET to the END of the T wave (tangent intercept with TP baseline), typically in lead II or V5, never R-peak to T-peak in V1.',
    },
    pathophysiology:
      'Ventricular repolarisation adapts gradually over several cardiac cycles (QT hysteresis/memory), so a single preceding RR interval in AF does not accurately determine the steady-state QT duration.',
    clinicalManagementImplications:
      'Monitor averaged QTcF closely during antiarrhythmic loading — and remember torsades risk is HIGHEST in the first 24–72 hours AFTER restoration of sinus rhythm when heart rate drops and pauses occur.',
    examinationPearl:
      'QTc in AF: Average 5–10 beats (or shortest + longest RR) in lead II/V5 with Fridericia QTcF; watch closely for torsades RIGHT AFTER cardioversion to slow sinus rhythm!',
    commonExaminationTrap:
      'Stopping QT surveillance after cardioversion from AF to sinus rhythm, when abrupt bradycardia/pauses actually maximise torsades de pointes risk.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'Antiarrhythmic drug safety and QTc monitoring' },
      { id: 'esc-2022-va-scd', section: 'Drug-induced Long QT and QT measurement in AF' },
    ],
    structuredOverrides: {
      qtAndQtc: 'In AF, average QT and RR over 5–10 beats in lead II/V5 using Fridericia formula.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-040',
    caseKey: 'ECG_004',
    ecgDomain: 'diagnosis',
    title: 'AF with Diffuse ST Depression + ST Elevation in aVR — Left Main / Multivessel ACS Pattern',
    scenarioBody:
      'A 75-year-old man with chronic atrial fibrillation (compare linked AF with repolarisation changes) presents with severe crushing chest pain, diaphoresis, and hypotension (BP 86/54 mmHg). His 12-lead ECG shows AF at 104 bpm with >=2 mm horizontal ST-segment depression in EIGHT leads (I, II, aVF, V2–V6) accompanied by 1.5 mm ST-segment elevation in lead aVR and 1.0 mm ST elevation in V1. What is the single most critical anatomical correlate and urgent management action?',
    patientDemographics: '75-year-old male with AF, shock, and diffuse ST depression + aVR ST elevation',
    medicalHistory: 'Hypertension, diabetes, hyperlipidaemia, persistent AF.',
    clinicalExamination: 'BP 86/54 mmHg, HR 104 bpm irregular, cold clammy extremities, bibasal crackles.',
    investigations: [
      { parameter: 'ECG ST pattern', siValue: '>=2 mm ST depression in 8 leads + 1.5 mm STE in aVR & V1', flag: 'Critical' },
      { parameter: 'Arterial lactate', siValue: '3.6 mmol/L', referenceRange: '<2.0 mmol/L', flag: 'Critical' },
    ],
    options: [
      'Benign non-specific repolarisation changes of chronic AF; observe with serial troponins over 24 hours',
      'Severe diffuse subendocardial ischaemia strongly suggesting acute left main stem (LMS) or severe proximal three-vessel coronary disease — requires immediate (<2 h) invasive coronary angiography and avoid premature P2Y12 loading until anatomy is defined',
      'Acute pericarditis requiring high-dose ibuprofen and colchicine',
      'Isolated right ventricular infarction requiring aggressive IV fluid boluses alone',
      'Digoxin effect requiring no coronary investigation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Widespread horizontal/downsloping ST-segment depression (>=1 mm in >=6–8 leads) combined with reciprocal ST-segment elevation in lead aVR (>=1 mm, often aVR > V1) in a patient with ischaemic chest pain and haemodynamic instability indicates severe global subendocardial ischaemia from acute left main coronary artery occlusion/stenosis, proximal LAD occlusion, or severe three-vessel disease. Per 2023 ESC ACS Guidelines, this warrants IMMEDIATE (<2 hours) invasive angiography — AND P2Y12 pretreatment is withheld (Class III in NSTE-ACS with planned early angiography) in case emergency CABG is required.',
    incorrectOptionExplanations: {
      '0': 'Severe shock + 8-lead ST depression + aVR STE is a life-threatening coronary emergency, never benign AF repolarisation.',
      '1': 'Correct: diffuse ST depression + aVR STE + shock = LMS/3VD emergency -> immediate (<2 h) angiography without routine P2Y12 preloading before anatomy.',
      '2': 'Pericarditis shows diffuse concave ST ELEVATION with ST DEPRESSION in aVR (the exact opposite polarity!).',
      '3': 'RV infarction presents with inferior ST elevation (III > II) and V4R ST elevation.',
      '4': 'Digoxin effect does not cause cardiogenic shock, lactate 3.6 mmol/L, or aVR ST elevation.',
    },
    pathophysiology:
      'Global LV subendocardial ischaemia generates an injury vector directed from epicardium toward the LV cavity and base (pointing directly toward lead aVR), producing aVR ST elevation and diffuse precordial/limb ST depression.',
    clinicalManagementImplications:
      'Activate immediate (<2 h) catheterisation laboratory, give aspirin + IV unfractionated heparin, withhold P2Y12 pretreatment pending coronary anatomy (high likelihood of surgical LMS/3VD), and support haemodynamics.',
    examinationPearl:
      'Diffuse ST depression (>=6 leads) + ST elevation in aVR (+ V1) = Left Main / Proximal LAD / Severe 3VD (or severe shock/anaemia/AS). Immediate cath (<2 h) and HOLD P2Y12 loading until angiography!',
    commonExaminationTrap:
      'Giving routine prasugrel or ticagrelor in the ED to a suspected left main NSTE-ACS patient before angiography, delaying urgent CABG by 5–7 days due to bleeding risk.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Very-high-risk NSTE-ACS (aVR STE + multilead STD) and no routine P2Y12 pretreatment' },
      { id: 'acc-aha-2025-acs', section: 'Immediate invasive strategy in cardiogenic shock / LMS pattern' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Diffuse >=2 mm ST depression in 8 leads + 1.5 mm STE in aVR/V1 = global subendocardial ischaemia (LMS/3VD).',
      nextManagementStep: 'Immediate (<2 h) coronary angiography; hold P2Y12 loading until anatomy defined.',
    },
    categoryOverride: 'Acute coronary syndromes',
    subcategoryOverride: 'Left Main / Global Subendocardial Ischaemia ECG Pattern',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-041',
    caseKey: 'ECG_004',
    ecgDomain: 'management',
    title: 'Antiarrhythmic Drug Selection in AF with Structural Heart Disease / Non-Specific ST-T Changes',
    scenarioBody:
      'A 67-year-old man with symptomatic persistent atrial fibrillation and non-specific lateral ST-T repolarisation changes (linked ECG) has echocardiography showing concentric LV hypertrophy (IVS 16 mm, preserved LVEF 58%) and coronary CT angiography showing a non-obstructive 40% proximal LAD plaque. He desires rhythm control after recurrence following electrical cardioversion. Which antiarrhythmic drug is CONTRAINDICATED in this patient according to the 2024 ESC AF Guidelines?',
    patientDemographics: '67-year-old male with AF and severe LVH (wall thickness 16 mm)',
    medicalHistory: 'Hypertension with severe LVH (IVS 16 mm), persistent AF, normal renal function.',
    clinicalExamination: 'BP 134/80 mmHg, HR 82 bpm irregular.',
    investigations: [
      { parameter: 'IVS / PW thickness (echo)', siValue: '16 mm / 15 mm', referenceRange: '6–10 mm', flag: 'High' },
      { parameter: 'LVEF', siValue: '58%', flag: 'Normal' },
    ],
    options: [
      'Amiodarone',
      'Dronedarone (in non-permanent AF without NYHA III–IV / decompensated HF)',
      'Catheter ablation (pulmonary vein isolation)',
      'Flecainide (Class IC sodium-channel blocker) — contraindicated in significant LVH (wall thickness >14–15 mm) and coronary artery disease',
      'Bisoprolol for adjunctive rate control',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Class IC antiarrhythmics (flecainide and propafenone) are strictly contraindicated (Class III) in patients with ischaemic heart disease (prior MI or significant CAD), LV systolic dysfunction (HFrEF), or significant LV hypertrophy (typically LV wall thickness >=14–15 mm) due to increased proarrhythmic risk (monomorphic VT / ventricular fibrillation). Dronedarone, amiodarone, or catheter ablation are guideline-endorsed rhythm-control alternatives.',
    incorrectOptionExplanations: {
      '0': 'Amiodarone is safe from a proarrhythmic standpoint in LVH and structural heart disease (though carries long-term extracardiac toxicity).',
      '1': 'Dronedarone is permitted in paroxysmal/persistent AF with LVH or stable CAD (contraindicated only in permanent AF [PALLAS] or NYHA III–IV / recently decompensated HFrEF [ANDROMEDA]).',
      '2': 'Catheter ablation is a safe and effective rhythm-control option in AF with hypertensive LVH.',
      '3': 'Correct: flecainide is contraindicated in significant LVH (>=14–15 mm) and ischaemic heart disease.',
      '4': 'Beta-blockers are safe and effective for rate control and hypertension.',
    },
    pathophysiology:
      'Hypertrophied fibrotic myocardium exhibits slowed conduction and patchy heterogeneity; Class IC use-dependent Na+-channel blockade further slows conduction velocity, promoting sustained re-entrant ventricular arrhythmias.',
    clinicalManagementImplications:
      'Always check echocardiography (LVEF AND wall thickness) and exclude significant CAD before initiating flecainide or propafenone; note also that sotalol carries high torsades risk in significant LVH (ESC recommends avoiding sotalol when wall thickness >14 mm).',
    examinationPearl:
      'AF Antiarrhythmic Safety Map: No SHD = Flecainide/Propafenone/Dronedarone/Sotalol/Ablation; Significant LVH (>=14–15 mm) = Avoid Flecainide AND Sotalol (use Dronedarone, Amiodarone, or Ablation); HFrEF = Amiodarone or Ablation ONLY (Dofetilide in US).',
    commonExaminationTrap:
      'Prescribing flecainide or sotalol to an AF patient with preserved LVEF (58%) while ignoring severe concentric LVH (16 mm wall thickness).',
    difficulty: 'Specialist',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'Antiarrhythmic drug selection by structural heart disease and LVH' },
      { id: 'acc-aha-2023-af', section: 'Safety of Class IC agents and sotalol in LVH' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Avoid flecainide (and sotalol) in 16 mm LVH; consider catheter ablation, dronedarone, or amiodarone.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-042',
    caseKey: 'ECG_004',
    ecgDomain: 'diagnosis',
    title: 'AF with T-Wave Inversions & Prolonged QT — Differentiating Takotsubo Syndrome vs ACS',
    scenarioBody:
      'A 69-year-old woman presents 24 hours after the sudden bereavement of her spouse with acute dyspnoea and chest pain. Her ECG shows atrial fibrillation (compare linked AF repolarisation trace) with dramatic, deep, symmetric GIANT T-wave inversions across V2–V6, I, aVL, and inferior leads, plus a markedly prolonged QTcF of 545 ms. Urgent coronary angiography shows completely unobstructed epicardial coronary arteries, and left ventriculography reveals apical akinesia with hypercontractile basal segments (LVEF 36%). What is the major acute arrhythmic hazard associated with this ECG pattern?',
    patientDemographics: '69-year-old female with emotional stress, AF, deep diffuse TWI, and QTcF 545 ms',
    medicalHistory: 'Sudden emotional bereavement; unobstructed coronaries; apical ballooning on ventriculogram.',
    clinicalExamination: 'BP 110/68 mmHg, HR 96 bpm irregular, mild bibasal crackles.',
    investigations: [
      { parameter: 'QTcF', siValue: '545 ms', referenceRange: '<460 ms', flag: 'Critical' },
      { parameter: 'Coronary angiography', siValue: 'No obstructive stenosis; apical ballooning', flag: 'High' },
    ],
    options: [
      'Complete absence of arrhythmic risk because coronary arteries are unobstructed',
      'Pause-dependent torsades de pointes and polymorphic ventricular tachycardia driven by severe acquired QT prolongation (QTc >500 ms)',
      'Permanent complete AV block requiring immediate biventricular pacing on day 1',
      'Brugada-type monomorphic RVOT VT',
      'Immediate left ventricular free-wall rupture from transmural scar',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Takotsubo (stress) cardiomyopathy classically evolves over 24–72 hours into diffuse deep symmetric T-wave inversions and marked QT prolongation (frequently QTc >500 ms), reflecting widespread myocardial oedema and transmural dispersion of repolarisation. This creates a substantial acute risk (3–8%) of pause-dependent torsades de pointes / VF — especially when combined with AF pauses, hypokalaemia, or QT-prolonging drugs (amiodarone, sotalol, ondansetron).',
    incorrectOptionExplanations: {
      '0': 'Takotsubo carries substantial acute in-hospital mortality (~4%) driven by cardiogenic shock, LVOT obstruction, apical thrombus, and torsades de pointes.',
      '1': 'Correct: acquired severe QT prolongation (>500 ms) in Takotsubo predisposes to pause-dependent torsades de pointes.',
      '2': 'Takotsubo typically recovers LV function within weeks; prophylactic BiV pacing is not indicated.',
      '3': 'The primary lethal ventricular arrhythmia in Takotsubo with QTc 545 ms is torsades de pointes, not Brugada syndrome.',
      '4': 'Free-wall rupture is rare compared with arrhythmias, acute HF/LVOTO, and thromboembolism.',
    },
    pathophysiology:
      'Catecholamine-mediated microvascular stunning and apical myocardial oedema (seen on T2-weighted CMR without LGE) dramatically lengthen action potential duration and transmural dispersion of repolarisation.',
    clinicalManagementImplications:
      'Maintain continuous telemetry for >=48–72 h until QTc <500 ms, strictly avoid all QT-prolonging drugs (including amiodarone/sotalol!), replete K+ >4.0 mmol/L and Mg2+ >1.0 mmol/L, and screen for LVOTO and apical thrombus.',
    examinationPearl:
      'Takotsubo ECG evolution: Early ST elevation -> Day 1–3 GIANT diffuse T-wave inversions + QTc >500 ms -> High risk of Torsades de Pointes! Avoid amiodarone/QT-prolonging drugs and watch for LVOT obstruction before giving inotropes!',
    commonExaminationTrap:
      'Treating AF in Takotsubo syndrome with IV amiodarone or sotalol when QTcF is already 545 ms, precipitating torsades de pointes.',
    difficulty: 'Specialist',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'MINOCA and Takotsubo syndrome differentiation' },
      { id: 'esc-2022-va-scd', section: 'Acquired Long QT and torsades de pointes prevention' },
    ],
    structuredOverrides: {
      tWaveAbnormalities: 'Diffuse deep symmetric T-wave inversions with marked QTc prolongation (545 ms) in Takotsubo syndrome.',
      nextManagementStep: 'Continuous telemetry, K+/Mg2+ repletion, strict avoidance of QT-prolonging drugs (no amiodarone/sotalol), assess for LVOTO/apical thrombus.',
    },
    categoryOverride: 'Cardiomyopathies',
    subcategoryOverride: 'Takotsubo Syndrome ECG Evolution & Torsades Risk',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-043',
    caseKey: 'ECG_004',
    ecgDomain: 'measurement',
    title: 'ST-Segment Depression Thresholds & J-Point Reference — Horizontal vs Upsloping Depression',
    scenarioBody:
      'During systematic ECG interpretation of a 65-year-old man with atrial fibrillation and lateral repolarisation abnormalities (linked ECG), you measure ST-segment depression in leads V5 and V6. According to the 4th Universal Definition of Myocardial Infarction and ESC/AHA ECG standardisation guidelines, where is ST-segment depression measured and what morphology carries the highest specificity for myocardial ischaemia?',
    patientDemographics: '65-year-old male with AF and exertional chest discomfort',
    medicalHistory: 'Persistent AF, hyperlipidaemia, ex-smoker.',
    clinicalExamination: 'BP 134/82 mmHg, HR 86 bpm irregular.',
    investigations: [
      { parameter: 'Lead V5–V6 ST deviation', siValue: '1.2 mm depression measured 60–80 ms after J-point', flag: 'High' },
    ],
    options: [
      'Measured at the peak of the T wave relative to the P wave; steeply upsloping depression is most specific for ischaemia',
      'Measured at the J-point (and 60–80 ms after J-point) relative to the TP/PR baseline; >=0.5 mm (>=0.05 mV) horizontal or downsloping ST depression in two contiguous leads is the ischaemic threshold',
      'Measured strictly at 200 ms after the R-wave peak; only >=3 mm depression is considered ischaemic',
      'ST-segment depression is valid for ischaemia ONLY in lead aVR',
      'Any J-point depression during AF automatically confirms transmural STEMI',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Per the 4th Universal Definition of MI and ESC ACS Guidelines, ischaemic ST-segment depression is defined as new horizontal or downsloping ST depression >=0.05 mV (0.5 mm) in two contiguous leads (measured at the J-point / J+60–80 ms relative to the TP/PR baseline). Rapidly upsloping ST depression (J-junctional depression returning to baseline by J+80 ms) is typically physiological/tachycardia-related and non-specific.',
    incorrectOptionExplanations: {
      '0': 'Steeply upsloping J-junctional depression is usually benign/physiological, not specific for ischaemia.',
      '1': 'Correct: >=0.5 mm (0.05 mV) horizontal or downsloping ST depression in >=2 contiguous leads relative to TP/PR baseline defines ischaemic ST depression.',
      '2': '200 ms after the R peak lands inside the T wave during tachycardia, and 0.5 mm (not 3 mm) is the diagnostic threshold.',
      '3': 'Ischaemic ST depression is evaluated across all contiguous lead groups (lateral V4–V6/I/aVL, anterior V1–V4, inferior II/III/aVF).',
      '4': 'ST depression represents subendocardial ischaemia (NSTE-ACS or reciprocal change), not STEMI (except V1–V3 reciprocal depression of posterior OMI).',
    },
    pathophysiology:
      'Subendocardial ischaemia creates a systolic injury current directed away from overlying surface electrodes, depressing the flat/downsloping ST plateau relative to the diastolic TP isoelectric line.',
    clinicalManagementImplications:
      'Distinguish horizontal/downsloping ST depression (>=0.5 mm in >=2 contiguous leads) from benign upsloping J-point depression or digoxin scooping, and correlate with serial ECGs and hs-cTn.',
    examinationPearl:
      '4th Universal Definition threshold for ischaemic ST depression: >=0.5 mm (0.05 mV) HORIZONTAL or DOWNSLOPING in >=2 contiguous leads! (Rapidly upsloping J-depression is usually non-ischaemic.)',
    commonExaminationTrap:
      'Requiring >=1.0 mm or >=2.0 mm ST depression before recognising NSTE-ACS, or misinterpreting rapidly upsloping tachycardia J-depression as acute ischaemia.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'ECG diagnostic thresholds for NSTE-ACS' },
      { id: 'acc-aha-2025-acs', section: 'Ischaemic ST-segment depression criteria' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Horizontal/downsloping >=0.5 mm ST depression in >=2 contiguous leads defines ischaemic change.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-044',
    caseKey: 'ECG_004',
    ecgDomain: 'management',
    title: 'Rate Control in AF with HFrEF vs HFpEF — Avoiding Non-Dihydropyridine Calcium Channel Blockers in HFrEF',
    scenarioBody:
      'A 71-year-old man with persistent atrial fibrillation and non-specific ST-T changes (linked ECG) presents with worsening exertional dyspnoea and AF at 132 bpm. Bedside echocardiography reveals severe LV systolic dysfunction (LVEF 28%). Which rate-control agent is STRICTLY CONTRAINDICATED (Class III: Harm) in this patient?',
    patientDemographics: '71-year-old male with rapid AF and HFrEF (LVEF 28%)',
    medicalHistory: 'Ischaemic cardiomyopathy (LVEF 28%), persistent AF, mild ankle oedema.',
    clinicalExamination: 'BP 108/68 mmHg, HR 132 bpm irregularly irregular, JVP +5 cm, bibasal crackles.',
    investigations: [
      { parameter: 'LVEF', siValue: '28%', referenceRange: '>=55%', flag: 'Low' },
      { parameter: 'NT-proBNP', siValue: '4,850 ng/L', referenceRange: '<125 ng/L', flag: 'High' },
    ],
    options: [
      'Cautious titration of a beta-blocker (once euvolaemic) or low-dose digoxin',
      'Intravenous or oral diltiazem / verapamil (non-dihydropyridine calcium channel blockers)',
      'Intravenous amiodarone for acute rate control if haemodynamically compromised despite digoxin',
      'Oral anticoagulation with a DOAC (apixaban/rivaroxaban/edoxaban/dabigatran)',
      'Intravenous loop diuretic (furosemide) to relieve pulmonary congestion',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Non-dihydropyridine calcium channel blockers (verapamil and diltiazem) exert potent negative inotropic effects and worsen heart failure decompensation, hypotension, and mortality in patients with HFrEF (LVEF <=40%). Both the 2024 ESC AF Guidelines and 2023 ACC/AHA AF Guidelines list verapamil and diltiazem as Class III (Harm / Contraindicated) when LVEF <=40%. Preferred rate-control agents in HFrEF are beta-blockers (once acute congestion stabilises), digoxin, or IV amiodarone in acute haemodynamic instability.',
    incorrectOptionExplanations: {
      '0': 'Beta-blockers (carefully initiated once decongestion begins) and digoxin are Class I first-line rate-control therapies in AF with HFrEF.',
      '1': 'Correct: diltiazem and verapamil are Class III (Harm) in HFrEF (LVEF <=40%) due to negative inotropy.',
      '2': 'IV amiodarone is a guideline-recommended rescue option for acute rate control in unstable HFrEF with rapid AF.',
      '3': 'DOAC therapy is Class I indicated for stroke prevention in AF + HFrEF.',
      '4': 'IV loop diuretics relieve pulmonary congestion and lower sympathetic drive contributing to rapid AF.',
    },
    pathophysiology:
      'L-type calcium channel blockade in failing cardiomyocytes directly reduces systolic Ca2+ transient amplitude and myocardial contractility, precipitating cardiogenic shock in HFrEF.',
    clinicalManagementImplications:
      'Always check LVEF before administering IV diltiazem or verapamil for AF RVR! In LVEF <=40%, decongest with furosemide and control rate using digoxin, cautious beta-blocker, or IV amiodarone.',
    examinationPearl:
      'AF Rate Control by LVEF: LVEF >40% -> Beta-blocker OR Diltiazem/Verapamil OR Digoxin. LVEF <=40% (HFrEF) -> Beta-blocker + Digoxin (+ IV Amiodarone if acute/unstable); NEVER Diltiazem or Verapamil (Class III Harm)!',
    commonExaminationTrap:
      'Giving an IV diltiazem bolus in the ED to slow rapid AF in a patient with known LVEF 28% and bibasal crackles.',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'Rate control in AF with HFrEF (LVEF <=40%)' },
      { id: 'acc-aha-2023-af', section: 'Contraindication to non-DHP CCBs in HFrEF' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Avoid diltiazem/verapamil (LVEF 28%); decongest and use digoxin / cautious beta-blocker / IV amiodarone.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-045',
    caseKey: 'ECG_004',
    ecgDomain: 'measurement',
    title: 'ECG Findings in Hypokalaemia Complicating Diuretic-Treated AF — U Waves & QU Prolongation',
    scenarioBody:
      'A 76-year-old man with atrial fibrillation and heart failure on high-dose furosemide presents with muscle weakness and frequent ventricular ectopy. His 12-lead ECG shows AF with baseline repolarisation changes (linked ECG concept) now complicated by diffuse ST-segment depression, flattened T waves, and a prominent positive deflection immediately following the T wave in V2–V4 that merges with the T wave to give an apparent "QT" of 560 ms. Serum potassium is 2.5 mmol/L. What is the key measurement pitfall on this ECG?',
    patientDemographics: '76-year-old male on loop diuretics with severe hypokalaemia (K+ 2.5 mmol/L)',
    medicalHistory: 'Persistent AF, HFrEF, high-dose oral furosemide 80 mg BD without K+ supplementation.',
    clinicalExamination: 'BP 118/72 mmHg, HR 88 bpm irregular with frequent PVCs, proximal muscle weakness.',
    investigations: [
      { parameter: 'Serum potassium', siValue: '2.5 mmol/L', referenceRange: '3.5–5.1 mmol/L', flag: 'Critical' },
      { parameter: 'Serum magnesium', siValue: '0.58 mmol/L', referenceRange: '0.70–1.05 mmol/L', flag: 'Low' },
    ],
    options: [
      'The prominent wave in V2–V4 is a giant P wave from atrial hypertrophy',
      'The apparent 560 ms "QT" actually represents a fused T-U complex (QU interval) caused by hypokalaemia; while true QT changes modestly, severe hypokalaemia + hypomagnesaemia markedly elevates torsades de pointes risk and requires urgent IV K+ and Mg2+ replacement',
      'Prominent U waves are pathognomonic for hyperkalaemia (>6.5 mmol/L)',
      'Hypokalaemia shortens the action potential and protects against ventricular arrhythmias',
      'Oral potassium alone is sufficient while continuing furosemide 80 mg BD unchanged',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Hypokalaemia (especially <3.0 mmol/L) produces the classic triad of ST-segment depression, T-wave flattening/inversion, and prominent U waves (best seen in V2–V4). Fusion of the flattened T wave with the prominent U wave creates apparent extreme QT prolongation (really a QU interval), which — combined with concurrent hypomagnesaemia — strongly predisposes to early afterdepolarisations and torsades de pointes.',
    incorrectOptionExplanations: {
      '0': 'P waves are absent in AF; the post-T deflection in V2–V4 with K+ 2.5 mmol/L is a prominent U wave.',
      '1': 'Correct: fused T-U (QU) prolongation from severe hypokalaemia + hypomagnesaemia requires urgent repletion of BOTH K+ and Mg2+ under continuous telemetry.',
      '2': 'Hyperkalaemia produces peaked narrow tented T waves, PR prolongation, and QRS widening — NOT U waves.',
      '3': 'Hypokalaemia reduces IKr conductance, prolongs repolarisation, and strongly provokes PVCs and torsades de pointes.',
      '4': 'K+ 2.5 mmol/L with ventricular ectopy and marked ECG changes requires urgent IV K+ and IV Mg2+ replacement plus temporary loop diuretic adjustment.',
    },
    pathophysiology:
      'Extracellular hypokalaemia paradoxically reduces inward rectifier (IK1) and delayed rectifier (IKr) K+ channel conductance, delaying late phase 3 repolarisation in Purkinje/M-cells (prominent U waves) and triggering EADs.',
    clinicalManagementImplications:
      'Administer IV potassium AND IV magnesium sulfate (hypomagnesaemia causes refractory renal K+ wasting and independently drives torsades), monitor on continuous telemetry, and review loop diuretic/MRA dosing.',
    examinationPearl:
      'Hypokalaemia ECG: "No Pot, No T, but a big U!" (ST depression + flat T + prominent U wave in V2–V4 -> pseudo-long QT [QU interval]). Always replete Mg2+ alongside K+!',
    commonExaminationTrap:
      'Attempting to correct K+ 2.5 mmol/L without simultaneously correcting coexisting hypomagnesaemia (0.58 mmol/L), leading to refractory hypokalaemia and torsades.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Electrolyte abnormalities and acquired torsades de pointes' },
      { id: 'esc-2023-hf-update', section: 'Diuretic-induced hypokalaemia management' },
    ],
    structuredOverrides: {
      tWaveAbnormalities: 'Flattened T waves merging into prominent V2–V4 U waves (QU prolongation) in severe hypokalaemia.',
      nextManagementStep: 'Urgent IV K+ and IV Mg2+ repletion on continuous telemetry; adjust loop diuretic.',
    },
  }),
];
