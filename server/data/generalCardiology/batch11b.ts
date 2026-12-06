/**
 * Phase 7A General Cardiology Question Bank — Batch 11B (GC-0514 to GC-0525)
 * Categories: Arrhythmias (4), Electrophysiology and cardiac devices (3),
 * Valvular heart disease (3), Echocardiography principles (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_11B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0514',
    batchId: 'phase-7a-batch-11',
    title: 'CHA2DS2-VA score update in the 2024 ESC Atrial Fibrillation guidelines (removal of female sex criterion)',
    category: 'Arrhythmias',
    subcategory: 'Stroke risk stratification in atrial fibrillation',
    learningObjective: 'Apply the 2024 ESC AF guideline transition from CHA2DS2-VASc to CHA2DS2-VA (removing female sex as a standalone scoring criterion), initiating oral anticoagulation at CHA2DS2-VA ≥2 (Class I) and considering it at CHA2DS2-VA = 1 (Class IIa).',
    difficulty: 'Foundation',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '61-year-old woman with newly diagnosed paroxysmal atrial fibrillation.',
    medicalHistory: 'Well-controlled essential hypertension on amlodipine; no diabetes, no heart failure, no vascular disease, no prior stroke/TIA.',
    clinicalExamination: 'BP 126/76 mmHg, HR 72 bpm, normal cardiac exam.',
    clinicalVignette:
      'A 61-year-old woman with essential hypertension (no diabetes, heart failure, vascular disease, or prior thromboembolism) is diagnosed with paroxysmal atrial fibrillation on a 7-day ambulatory monitor. Her eGFR is 82 mL/min/1.73 m² and she has no bleeding history. Under the 2024 ESC Atrial Fibrillation guidelines (which replaced CHA2DS2-VASc with CHA2DS2-VA), what is her CHA2DS2-VA score and corresponding oral anticoagulation recommendation?',
    investigations: [
      { label: 'Risk Profile', value: 'Age 61 (0), Hypertension (+1), no HF/DM/stroke/vascular disease; female sex removed in CHA2DS2-VA', abnormal: true },
    ],
    options: [
      'CHA2DS2-VA score = 1 (hypertension only, as female sex was removed as a standalone score component in 2024 ESC AF guidelines); oral anticoagulation SHOULD BE CONSIDERED (Class IIa)',
      'CHA2DS2-VA score = 2 (hypertension + female sex); mandatory Class I oral anticoagulation',
      'CHA2DS2-VA score = 0; anticoagulation is contraindicated and aspirin 75 mg daily is Class I',
      'CHA2DS2-VA score = 3; warfarin is preferred over DOACs',
      'Oral anticoagulation is never indicated for paroxysmal AF until it becomes persistent',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A flagship change in the 2024 ESC Guidelines for Atrial Fibrillation is adopting the sex-neutral CHA2DS2-VA score (removing the "Sc" female sex category, since female sex acts as a risk modifier rather than an independent risk factor and complicated clinical decision-making). Under CHA2DS2-VA, score ≥2 is Class I for oral anticoagulation (DOAC preferred over VKA) and score = 1 is Class IIa ("should be considered"). This 61-year-old woman has hypertension alone -> CHA2DS2-VA = 1 -> OAC Class IIa.',
    incorrectOptionExplanations: {
      '1': 'Under the older CHA2DS2-VASc she scored 2 (1+1 for sex), which was still equivalent to male score 1; the 2024 ESC guidelines simplified this directly to CHA2DS2-VA = 1 (Class IIa).',
      '2': 'Hypertension adds 1 point, and antiplatelet monotherapy (aspirin) is strictly Class III (not recommended) for AF stroke prevention.',
      '3': 'DOACs are preferred over VKAs (Class I) in non-mechanical, non-moderate/severe mitral stenosis AF.',
      '4': 'AF pattern (paroxysmal vs persistent vs permanent) does NOT alter thromboembolic anticoagulation thresholds.',
    },
    pathophysiology:
      'Hypertension promotes atrial fibrosis, endothelial dysfunction, and left atrial appendage stasis, increasing cardioembolic stroke risk independent of AF episode frequency.',
    clinicalReasoning:
      '61F + HTN only -> 2024 ESC CHA2DS2-VA removes female sex -> score = 1 -> OAC Class IIa (score ≥2 is Class I).',
    clinicalManagementImplications:
      'Discuss modest net clinical benefit of DOAC therapy at CHA2DS2-VA = 1 alongside strict BP control and modifiable bleeding risk factor management.',
    examinationPearl:
      '2024 ESC AF Guideline Update: CHA2DS2-VA replaces CHA2DS2-VASc (female sex removed)! CHA2DS2-VA ≥2 = Class I OAC; CHA2DS2-VA = 1 = Class IIa OAC! Aspirin for AF stroke prevention = Class III!',
    commonExaminationTrap:
      'Adding 1 point for female sex under the 2024 ESC CHA2DS2-VA score and mistakenly calling it Class I (score 2).',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0515',
    batchId: 'phase-7a-batch-11',
    title: 'Subclinical device-detected atrial fibrillation (NOAH-AFNET 6 and ARTESiA trials)',
    category: 'Arrhythmias',
    subcategory: 'Subclinical atrial high-rate episodes (AHREs)',
    learningObjective: 'Synthesize NOAH-AFNET 6 and ARTESiA trial evidence and 2024 ESC AF guidelines regarding oral anticoagulation in pacemaker/ICD-detected subclinical atrial fibrillation (AHREs).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '76-year-old man with a dual-chamber pacemaker implanted for sick sinus syndrome.',
    medicalHistory: 'Hypertension, type 2 diabetes, prior transient ischaemic attack (CHA2DS2-VA = 5); no prior clinical ECG-documented AF; no history of bleeding.',
    clinicalExamination: 'BP 128/74 mmHg, HR 64 bpm regular, asymptomatic.',
    clinicalVignette:
      'Routine interrogation of a 76-year-old man’s dual-chamber pacemaker (CHA2DS2-VA score 5: age ≥75, hypertension, diabetes, prior TIA) reveals two asymptomatic atrial high-rate episodes (AHREs) lasting 14 hours and 18 hours over the past 3 months, visually confirmed as atrial fibrillation on stored atrial electrograms. He has never had surface 12-lead ECG-documented AF and has low bleeding risk. Based on the ARTESiA and NOAH-AFNET 6 trials and the 2024 ESC AF guidelines, how should his anticoagulation decision be framed?',
    investigations: [
      { label: 'Pacemaker Interrogation', value: 'Two confirmed AHREs lasting 14 h and 18 h; CHA2DS2-VA = 5; low bleeding risk', abnormal: true },
    ],
    options: [
      'Subclinical device-detected AF carries the exact same annual stroke rate as clinical AF (~4%/year), mandating Class I DOAC for every 6-minute episode',
      'Direct oral anticoagulant therapy may be considered (Class IIb) in high-stroke-risk patients without high bleeding risk (as ARTESiA showed apixaban lowered stroke/systemic embolism, especially disabling stroke, at the cost of increased major bleeding, while NOAH-AFNET 6 showed higher bleeding with edoxaban)',
      'Oral anticoagulation is strictly Class III contraindicated for all device-detected AF regardless of episode duration or prior stroke',
      'Switch to aspirin 300 mg daily as it outperformed apixaban in ARTESiA',
      'Implant a left atrial appendage occluder immediately as first-line therapy over DOAC',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In subclinical device-detected AF (AHREs ≥6 min up to 24 h), annual stroke rates are substantially lower (~1%/year) than in clinical AF of similar CHA2DS2-VA. In ARTESiA (4,012 patients), apixaban reduced stroke/systemic embolism by 37% (0.78% vs 1.24%/yr, HR 0.63) and cut fatal/disabling stroke by nearly half, while increasing major bleeding (HR 1.80). In NOAH-AFNET 6 (edoxaban vs placebo), the trial stopped early for futility with increased bleeding. Meta-analysis of both trials confirmed consistent ~32% ischaemic stroke reduction balanced against ~62% higher major bleeding. Consequently, the 2024 ESC AF guidelines give DOAC therapy a Class IIb ("may be considered") recommendation in patients with device-detected subclinical AF, elevated thromboembolic risk (especially CHA2DS2-VA ≥4 or prior stroke/longer episodes), and absence of high bleeding risk.',
    incorrectOptionExplanations: {
      '0': 'Subclinical AHREs have much lower absolute stroke rates (~1%/yr) than clinical AF, so universal Class I anticoagulation is NOT recommended.',
      '2': 'Anticoagulation is not contraindicated; high-stroke-risk patients (like CHA2DS2-VA 5 with prior TIA and 14–18 h episodes) derive meaningful net reduction in disabling stroke.',
      '3': 'In ARTESiA, apixaban significantly beat aspirin for preventing stroke and systemic embolism.',
      '4': 'LAAO is reserved for patients with contraindications to long-term anticoagulation, not as first-line for subclinical AF.',
    },
    pathophysiology:
      'Brief asymptomatic atrial tachyarrhythmias produce lower thromboembolic burden than sustained clinical AF, shifting the risk–benefit equilibrium toward careful individualized patient selection.',
    clinicalReasoning:
      'Device-detected subclinical AF (14–18 h) + high stroke risk (CHA2DS2-VA 5, prior TIA) + low bleeding risk -> ARTESiA/NOAH-AFNET 6 synthesis -> 2024 ESC Class IIb DOAC consideration after shared decision-making.',
    clinicalManagementImplications:
      'Confirm true AF on stored EGM (exclude far-field R-wave oversensing), monitor for progression to episodes >24 hours or clinical ECG-documented AF (which transitions to Class I OAC), and review bleeding risk regularly.',
    examinationPearl:
      'Subclinical Device-Detected AF (ARTESiA + NOAH-AFNET 6): Lower baseline stroke rate (~1%/yr) than clinical AF; DOAC cuts stroke (~32% RRR, esp. disabling stroke) but raises major bleeding (~62% RRI) -> 2024 ESC Class IIb in high stroke risk / low bleeding risk!',
    commonExaminationTrap:
      'Treating brief AHREs identically to clinical AF (Class I) or claiming NOAH-AFNET 6 proved anticoagulation is contraindicated in all subclinical AF.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0516',
    batchId: 'phase-7a-batch-11',
    title: 'Pre-excited atrial fibrillation (WPW): procainamide/cardioversion and strict avoidance of AV nodal blockers',
    category: 'Arrhythmias',
    subcategory: 'Pre-excitation syndromes and Wolff-Parkinson-White emergencies',
    learningObjective: 'Recognize pre-excited atrial fibrillation (rapid, irregular, wide-complex tachycardia with varying QRS morphology) and avoid AV nodal blockers (adenosine, verapamil, diltiazem, digoxin, beta-blockers, IV amiodarone) in favour of synchronized cardioversion or IV procainamide/ibutilide.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 70,
    patientDemographics: '26-year-old man presenting to the ED with sudden palpitations and presyncope.',
    medicalHistory: 'Known Wolff-Parkinson-White (WPW) pattern on a prior sports screening ECG.',
    clinicalExamination: 'BP 108/68 mmHg, HR 210 bpm, diaphoretic but alert and conversational.',
    clinicalVignette:
      'A 26-year-old man with known Wolff-Parkinson-White syndrome presents with sudden palpitations and lightheadedness. His BP is 108/68 mmHg and he is alert. The 12-lead ECG reveals a very rapid, irregularly irregular wide-complex tachycardia (ventricular rate 190–240 bpm, shortest pre-excited RR interval 230 ms) with beat-to-beat variation in QRS width and morphology. Which immediate therapy is both safe and guideline-recommended (while strictly avoiding AV nodal blocking agents)?',
    investigations: [
      { label: '12-Lead ECG', value: 'Irregularly irregular wide-complex tachycardia at 190–240 bpm, beat-to-beat QRS width variation, SPERRI 230 ms', abnormal: true },
    ],
    options: [
      'Intravenous verapamil 5 mg slow bolus',
      'Intravenous digoxin 500 µg loading dose',
      'Intravenous procainamide (or ibutilide) to slow accessory pathway conduction—or immediate synchronized DC cardioversion (mandatory if any instability)—followed by definitive catheter ablation of the accessory pathway',
      'Rapid intravenous adenosine 12 mg bolus followed by diltiazem infusion',
      'Intravenous amiodarone 300 mg bolus as safest first-line agent',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'An irregularly irregular, very rapid wide-complex tachycardia with varying QRS morphology ("FBI" — Fast, Broad, Irregular) is classic pre-excited atrial fibrillation conducting rapidly down an overt accessory pathway. All AV nodal blockers—verapamil, diltiazem, digoxin, adenosine, beta-blockers, and even IV amiodarone (ESC Class III)—can paradoxically accelerate conduction down the accessory pathway (via elimination of retrograde concealed conduction, vagolysis, or hypotension-induced sympathetic surge) and precipitate ventricular fibrillation! In a haemodynamically stable patient, IV procainamide or ibutilide (Class IIa) or immediate synchronized DC cardioversion (Class I) is indicated, followed by Class I catheter ablation.',
    incorrectOptionExplanations: {
      '0': 'Verapamil is strictly Class III contraindicated in pre-excited AF; it shortens accessory pathway refractoriness via reflex sympathetic surge and triggers VF.',
      '1': 'Digoxin directly shortens the accessory pathway effective refractory period and causes fatal VF.',
      '3': 'Adenosine and diltiazem block the AV node and facilitate unopposed accessory pathway conduction to VF.',
      '4': 'IV amiodarone is Class III (harm) for acute pre-excited AF in ESC SVT guidelines because acute β-blocking/AV-nodal-blocking effects can precipitate VF.',
    },
    pathophysiology:
      'An accessory pathway with a short antegrade refractory period (SPERRI ≤250 ms) conducts atrial fibrillatory impulses at >240–300 bpm directly into ventricular myocardium, risking R-on-T degeneration into VF.',
    clinicalReasoning:
      'WPW + Fast Broad Irregular ("FBI") tachycardia (SPERRI 230 ms) -> pre-excited AF -> synchronized DC cardioversion OR IV procainamide/ibutilide (NEVER ABCD/verapamil/amiodarone) -> catheter ablation.',
    clinicalManagementImplications:
      'Perform urgent electrophysiology study and radiofrequency catheter ablation of the accessory pathway prior to discharge, as SPERRI <250 ms indicates high sudden death risk.',
    examinationPearl:
      'Pre-Excited AF ("FBI" = Fast, Broad, Irregular): Synchronized DC Cardioversion (Class I) OR IV Procainamide/Ibutilide! NEVER give Adenosine, Beta-blockers, CCBs (Verapamil/Diltiazem), Digoxin, or IV Amiodarone (all risk VF)!',
    commonExaminationTrap:
      'Giving IV amiodarone or diltiazem to a stable patient with wide-complex irregular tachycardia.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0517',
    batchId: 'phase-7a-batch-11',
    title: 'Brugada syndrome risk stratification: spontaneous Type 1 ECG, syncope, and quinidine vs ICD',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies — Brugada syndrome',
    learningObjective: 'Differentiate high-risk Brugada syndrome (spontaneous Type 1 coved ST elevation ≥2 mm in V1–V2 + arrhythmic syncope -> Class IIa ICD) from drug-induced asymptomatic Type 1 pattern, and recognize quinidine for electrical storm and mandatory fever/drug triggers.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '38-year-old man presenting after an unheralded episode of syncope while resting on the sofa.',
    medicalHistory: 'No prodrome, rapid recovery, no structural heart disease on echo/CMR; paternal uncle died suddenly in his sleep at age 41.',
    clinicalExamination: 'BP 120/74 mmHg, HR 66 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 38-year-old man with a paternal uncle who died suddenly in his sleep presents after an unheralded syncopal episode while seated at rest (no vagal prodrome, rapid recovery). Baseline 12-lead ECG (standard and high right precordial leads V1–V2) reveals spontaneous coved-type ST-segment elevation of 3 mm followed by a negative T wave in V1 and V2 (spontaneous Type 1 Brugada pattern). Transthoracic echocardiography and cardiac MRI are completely normal. Under the 2022 ESC VA/SCD guidelines, what is the most appropriate management?',
    investigations: [
      { label: '12-Lead ECG', value: 'Spontaneous Type 1 Brugada pattern (coved 3 mm ST elevation + inverted T wave in V1–V2)', abnormal: true },
      { label: 'Cardiac MRI', value: 'Normal biventricular size/function, no LGE', abnormal: false },
    ],
    options: [
      'Reassure without device therapy and advise beta-blocker prophylaxis',
      'Prescribe flecainide 100 mg twice daily to suppress ventricular ectopy',
      'Perform routine surgical left cardiac sympathetic denervation as first-line therapy',
      'Implant a primary prevention ICD (Class IIa for spontaneous Type 1 Brugada ECG with arrhythmic syncope) alongside strict avoidance of Brugada-triggering drugs (brugadadrugs.org), aggressive antipyretic treatment of fever, and avoiding excessive alcohol',
      'Administer intravenous ajmaline challenge to confirm the diagnosis before considering any treatment',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'A spontaneous Type 1 Brugada ECG pattern (coved ST elevation ≥2 mm with negative T wave in ≥1 right precordial lead V1/V2 positioned in the 2nd–4th intercostal spaces) combined with probable arrhythmic syncope confers a substantial annual risk (~2–4%/year) of sudden cardiac arrest, making ICD implantation a Class IIa recommendation under the 2022 ESC VA/SCD guidelines (whereas aborted cardiac arrest or documented sustained VT is Class I). Universal Class I lifestyle measures include avoiding sodium-channel blocking/triggering drugs (brugadadrugs.org), treating any fever promptly with antipyretics, and avoiding binge alcohol/large meals. Quinidine (or epicardial RVOT ablation) is used for recurrent ICD shocks/electrical storm.',
    incorrectOptionExplanations: {
      '0': 'Beta-blockers do not protect against nocturnal vagally mediated VF in Brugada syndrome and are not first-line.',
      '1': 'Class IC sodium-channel blockers (flecainide, ajmaline, procainamide) UNMASK and PROVOKE lethal VF in Brugada syndrome and are strictly contraindicated.',
      '2': 'Left cardiac sympathetic denervation is used in LQTS and CPVT, NOT Brugada syndrome.',
      '4': 'Sodium-channel blocker provocation (ajmaline/flecainide) is unnecessary and dangerous when a spontaneous Type 1 ECG is already diagnostic.',
    },
    pathophysiology:
      'Loss-of-function SCN5A sodium channel variants (in ~20–25% of cases) and right ventricular outflow tract epicardial depolarization/repolarization heterogeneity create phase 2 re-entry and polymorphic VT/VF, especially during nocturnal high vagal tone or fever.',
    clinicalReasoning:
      'Spontaneous Type 1 Brugada ECG + unheralded arrhythmic syncope -> 2022 ESC Class IIa ICD + universal trigger avoidance (fever, alcohol, brugadadrugs.org); never flecainide/ajmaline.',
    clinicalManagementImplications:
      'Screen first-degree relatives with 12-lead ECGs (including high right precordial leads) and consider SCN5A genetic testing; treat electrical storm acutely with IV isoproterenol and chronically with quinidine or RVOT epicardial ablation.',
    examinationPearl:
      'Brugada Syndrome High-Yield: Spontaneous Type 1 + Cardiac Arrest = Class I ICD; Spontaneous Type 1 + Arrhythmic Syncope = Class IIa ICD! Acute VF storm = IV Isoproterenol! Chronic shock suppression = Oral Quinidine or RVOT Epicardial Ablation! NEVER give Flecainide/Ajmaline when spontaneous Type 1 is present!',
    commonExaminationTrap:
      'Performing a sodium-channel blocker challenge on a patient who already exhibits a spontaneous Type 1 Brugada ECG.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0518',
    batchId: 'phase-7a-batch-11',
    title: 'Cardiac resynchronisation therapy (CRT) Class I vs Class IIa/IIb indications by QRS morphology and width',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Cardiac resynchronisation therapy (CRT) selection',
    learningObjective: 'Apply the exact 2021 ESC Pacing/CRT QRS duration and morphology hierarchy (LBBB ≥150 ms = Class I; LBBB 130–149 ms or non-LBBB ≥150 ms = Class IIa; non-LBBB 130–149 ms = Class IIb; QRS <130 ms = Class III).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '66-year-old man with symptomatic HFrEF (LVEF 28%, NYHA class III) in sinus rhythm on 6 months of optimal quadruple GDMT.',
    medicalHistory: 'Non-ischaemic dilated cardiomyopathy; taking sacubitril/valsartan, bisoprolol, eplerenone, and dapagliflozin.',
    clinicalExamination: 'BP 112/68 mmHg, HR 62 bpm, euvolaemic.',
    clinicalVignette:
      'A 66-year-old man with symptomatic non-ischaemic HFrEF (LVEF 28%, NYHA class III) remains in sinus rhythm after 6 months of optimal quadruple GDMT. His 12-lead ECG demonstrates typical right bundle branch block (RBBB, non-LBBB morphology) with a QRS duration of 124 ms and normal PR interval (160 ms). Under the 2021 ESC Cardiac Pacing and CRT guidelines (informed by EchoCRT), what is the correct recommendation regarding cardiac resynchronisation therapy (CRT)?',
    investigations: [
      { label: '12-Lead ECG & Echo', value: 'Sinus rhythm, RBBB with QRS 124 ms (<130 ms), PR 160 ms; LVEF 28%', abnormal: true },
    ],
    options: [
      'CRT-D is Class I indicated because all HFrEF patients with LVEF ≤35% benefit from biventricular pacing',
      'CRT is Class IIa indicated provided echocardiographic dyssynchrony is demonstrated',
      'CRT is Class III (NOT recommended / harmful) when QRS duration is <130 ms without an independent high-degree AV block pacing indication; implant a standard primary prevention ICD instead',
      'Implant a single-chamber VVI pacemaker to induce ventricular dyssynchrony first',
      'Implant CRT-P without defibrillator backup as QRS <130 ms reduces SCD risk',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In the EchoCRT trial, implanting CRT in HFrEF patients with narrow QRS (<130 ms)—even with echocardiographic mechanical dyssynchrony—INCREASED all-cause and cardiovascular mortality! Therefore, the 2021 ESC Pacing/CRT Guidelines classify CRT as Class III, Level A (harm/not recommended) whenever QRS <130 ms in patients without an independent pacing indication for high-degree AV block. Because this patient has symptomatic HFrEF (LVEF 28%, NYHA III) on optimal GDMT, he meets criteria for a primary prevention ICD (not CRT-D).',
    incorrectOptionExplanations: {
      '0': 'CRT requires electrical dyssynchrony (QRS ≥130 ms, strongest benefit in LBBB ≥150 ms); it harms patients with QRS <130 ms.',
      '1': 'EchoCRT explicitly disproved echocardiographic dyssynchrony as a trigger for CRT when QRS <130 ms.',
      '3': 'Chronic RV apical pacing worsens LV function and is never deliberately induced.',
      '4': 'Narrow QRS does not eliminate SCD risk in LVEF 28% HFrEF, and CRT is contraindicated.',
    },
    pathophysiology:
      'In patients with intrinsic QRS <130 ms, biventricular pacing introduces non-physiological epicardial-to-endocardial activation that prolongs depolarization and worsens mechanical efficiency and proarrhythmia.',
    clinicalReasoning:
      'HFrEF (LVEF 28%, NYHA III) + sinus rhythm + RBBB QRS 124 ms (<130 ms) -> EchoCRT -> CRT is Class III! Offer standard primary prevention ICD.',
    clinicalManagementImplications:
      'Reserve CRT for QRS ≥130 ms (LBBB ≥150 ms = Class I; LBBB 130–149 ms or non-LBBB ≥150 ms = Class IIa; non-LBBB 130–149 ms = Class IIb) or when >40% RV pacing is required in HFrEF (BLOCK-HF).',
    examinationPearl:
      '2021 ESC CRT QRS Ladder (Sinus rhythm, LVEF ≤35%, symptomatic on GDMT): LBBB ≥150 ms = Class I; LBBB 130–149 ms = Class IIa; Non-LBBB ≥150 ms = Class IIa; Non-LBBB 130–149 ms = Class IIb; QRS <130 ms = CLASS III (EchoCRT increased mortality)!',
    commonExaminationTrap:
      'Recommending CRT-D based on echocardiographic dyssynchrony when the surface QRS is <130 ms.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0519',
    batchId: 'phase-7a-batch-11',
    title: 'Subcutaneous ICD (S-ICD) versus transvenous ICD: pacing limitations and selection',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Subcutaneous versus transvenous ICD selection',
    learningObjective: 'Identify ideal candidates for a subcutaneous ICD (young patients, high infection/vascular-access risk, no pacing or ATP needs) and absolute contraindications (bradycardia pacing need, CRT requirement, or frequent monomorphic VT responsive to antitachycardia pacing).',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old man with ischaemic cardiomyopathy (LVEF 29%) and recurrent tolerated monomorphic VT plus intermittent second-degree AV block.',
    medicalHistory: 'Prior anterior MI; recently had two episodes of haemodynamically tolerated monomorphic VT at 165 bpm terminated by overdrive pacing in CCU.',
    clinicalExamination: 'BP 114/70 mmHg, HR 50 bpm, sinus rhythm with intermittent Mobitz II AV block.',
    clinicalVignette:
      'A 62-year-old man with ischaemic cardiomyopathy (LVEF 29%, QRS 118 ms) is referred for secondary prevention ICD implantation after two episodes of sustained monomorphic VT (cycle length 360 ms) and documented intermittent Mobitz type II second-degree AV block. He asks whether he can receive a completely extravascular subcutaneous ICD (S-ICD) to avoid transvenous leads. Why is a standard S-ICD contraindicated in this patient?',
    investigations: [
      { label: 'Telemetry & Echo', value: 'Recurrent monomorphic VT (165 bpm) + intermittent Mobitz II AV block; LVEF 29%', abnormal: true },
    ],
    options: [
      'A subcutaneous ICD cannot reliably detect ventricular fibrillation above 200 bpm',
      'A subcutaneous ICD requires epicardial sternotomy for implantation',
      'A subcutaneous ICD cannot deliver chronic bradycardia pacing, cardiac resynchronisation therapy, or painless antitachycardia pacing (ATP) for recurrent monomorphic VT',
      'A subcutaneous ICD is contraindicated in all patients with ischaemic cardiomyopathy',
      'A subcutaneous ICD requires lifelong systemic anticoagulation to prevent lead thrombosis',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A standalone subcutaneous ICD (S-ICD) has an entirely extrathoracic presternal lead that avoids endovascular complications (lead endocarditis, venous occlusion, tricuspid regurgitation, extraction risk) and is a Class IIa option in young patients, channelopathies, or those with difficult venous access/prior CIED infection (PRAETORIAN trial). However, a standard S-ICD CANNOT provide chronic bradycardia pacing (only brief 30-second post-shock backup pacing), CANNOT deliver CRT, and CANNOT deliver antitachycardia pacing (ATP) to painlessly terminate recurrent monomorphic VT. Because this patient has both Mobitz II AV block (requiring pacing) and recurrent monomorphic VT (benefiting from ATP), a transvenous ICD (or CRT-D given LVEF 29% and anticipated high RV pacing burden) is required.',
    incorrectOptionExplanations: {
      '0': 'S-ICD accurately detects and defibrillates VF with an 80 J shock.',
      '1': 'S-ICD is implanted subcutaneously under the left axilla and along the sternum without sternotomy or thoracotomy.',
      '3': 'Ischaemic cardiomyopathy patients without pacing/CRT/ATP needs can safely receive an S-ICD (PRAETORIAN included ~70% ischaemic cardiomyopathy).',
      '4': 'Because the S-ICD is completely extravascular, it carries zero risk of intravascular lead thrombosis.',
    },
    pathophysiology:
      'Without direct endocardial contact, subcutaneous electrodes require high capture thresholds that cause painful skeletal muscle stimulation, precluding continuous bradycardia pacing or painless ventricular ATP.',
    clinicalReasoning:
      'Mobitz II AV block (needs chronic pacing) + recurrent monomorphic VT (benefits from ATP) + LVEF 29% -> standard S-ICD cannot deliver bradycardia pacing/CRT/ATP -> transvenous CRT-D indicated (BLOCK-HF + secondary prevention).',
    clinicalManagementImplications:
      'Given LVEF 29% and Mobitz II AV block (anticipated high ventricular pacing), implant a transvenous CRT-D (or conduction-system-pacing ICD where appropriate) to prevent pacing-induced LV deterioration.',
    examinationPearl:
      'S-ICD Golden Rule (2022 ESC VA/SCD Class IIa): Great for no-pacing/young/infection-risk/vascular-access patients, BUT CANNOT deliver (1) chronic bradycardia pacing, (2) CRT, or (3) painless ATP for monomorphic VT!',
    commonExaminationTrap:
      'Choosing an S-ICD for a patient with high-degree AV block, CRT indication, or recurrent ATP-amenable monomorphic VT.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0520',
    batchId: 'phase-7a-batch-11',
    title: 'CIED pocket infection management: complete system extraction versus antibiotics alone',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Cardiac implantable electronic device (CIED) infection',
    learningObjective: 'Mandate complete transvenous hardware extraction (generator AND all leads) plus targeted antimicrobial therapy for definite CIED pocket infection or generator erosion, even when blood cultures and TOE are negative.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '71-year-old man presenting 6 weeks after dual-chamber pacemaker generator change with erythema, fluctuance, and purulent sinus discharge at the left infraclavicular pocket.',
    medicalHistory: 'Complete heart block (pacemaker-dependent); afebrile, 3 sets of blood cultures negative, TOE shows no lead vegetations.',
    clinicalExamination: 'Temp 36.9°C, BP 128/74 mmHg, HR 60 bpm paced, fluctuant erythematous pacemaker pocket with exposed suture and purulent drainage.',
    clinicalVignette:
      'Six weeks after a routine pacemaker generator replacement, a pacemaker-dependent 71-year-old man presents with an erythematous, fluctuant pocket draining purulent fluid. He is afebrile, three sets of blood cultures are negative, and transoesophageal echocardiography shows no visible lead vegetations. Under the 2023 ESC Infective Endocarditis and 2021 ESC Pacing guidelines, what is the definitive management?',
    investigations: [
      { label: 'Blood Cultures & TOE', value: '3/3 blood cultures negative; TOE shows no lead or valve vegetation; purulent pocket exudate', abnormal: true },
    ],
    options: [
      'Complete removal of the ENTIRE CIED system (generator AND all transvenous leads) via transvenous lead extraction, combined with empirical (then culture-directed) IV antibiotics and temporary pacing bridge before delayed contralateral reimplantation',
      'Oral flucloxacillin for 14 days with daily sterile pocket dressings while leaving the generator and leads in situ',
      'Local surgical debridement and re-suturing of the same generator into a deeper subpectoral pocket on the same side',
      'Remove the generator only while capping and abandoning the transvenous leads inside the infected pocket',
      'Immediate contralateral pacemaker implantation before extracting the infected system',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Any definite CIED pocket infection (purulent drainage, sinus tract, generator/lead erosion, fluctuant abscess) requires COMPLETE removal of the entire system—generator AND ALL leads (Class I, Level B)—even if blood cultures and TOE are negative! Bacterial biofilm tracks rapidly along the intravascular silicone/polyurethane insulation; conservative antibiotics alone or generator-only removal with capped leads results in >70–100% relapse and high mortality. Because he is pacemaker-dependent, bridge with an active-fixation externalized temporary pacemaker (typically via contralateral jugular/subclavian access) and reimplant a new device on the contralateral side only after infection clears (≥72 h negative blood cultures if bacteraemic; ≥2 weeks if valvular vegetations).',
    incorrectOptionExplanations: {
      '1': 'Antibiotics alone cannot eradicate bacterial biofilm adherent to hardware; relapse approaches 100%.',
      '2': 'Pocket revision without complete extraction leaves colonized biofilm on leads and inevitably relapses.',
      '3': 'Abandoning capped leads inside an infected pocket leaves a persistent nidus for sepsis and endocarditis.',
      '4': 'Reimplanting a new contralateral device before extracting the infected system risks seeding the new hardware.',
    },
    pathophysiology:
      'Staphylococci form dense polysaccharide biofilms on polymer lead sheaths that resist host immunity and systemic antimicrobials, migrating silently down intravascular leads even when peripheral blood cultures are negative.',
    clinicalReasoning:
      'Purulent pocket infection + negative BC/TOE -> STILL requires Class I COMPLETE extraction of generator + ALL leads + antibiotics + temporary pacing bridge -> delayed contralateral reimplantation.',
    clinicalManagementImplications:
      'Obtain deep pocket tissue and lead-tip cultures at extraction to guide 10–14 days of targeted antimicrobial therapy (longer if bacteraemia/lead endocarditis is discovered).',
    examinationPearl:
      'Definite CIED Pocket Infection / Erosion Rule: COMPLETE Extraction (Generator + ALL Leads) = Class I, EVEN IF blood cultures and TOE are negative! Never cap/abandon infected leads or treat with antibiotics alone!',
    commonExaminationTrap:
      'Treating a localized purulent pocket infection conservatively because the patient is afebrile with negative blood cultures and a clean TOE.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0521',
    batchId: 'phase-7a-batch-11',
    title: 'Low-flow, low-gradient severe aortic stenosis with reduced LVEF: dobutamine stress echo differentiation',
    category: 'Valvular heart disease',
    subcategory: 'Classical low-flow, low-gradient aortic stenosis',
    learningObjective: 'Interpret low-dose dobutamine stress echocardiography in classical low-flow, low-gradient AS (LVEF <50%, AVA ≤1.0 cm², mean gradient <40 mmHg) to distinguish true-severe AS from pseudo-severe AS and assess contractile reserve (>20% stroke volume rise).',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old man with NYHA class III dyspnoea, LVEF 32%, and suspected classical low-flow, low-gradient aortic stenosis.',
    medicalHistory: 'Prior non-ST-elevation MI 5 years ago; severe calcific aortic valve on TTE.',
    clinicalExamination: 'BP 108/68 mmHg, HR 74 bpm, soft grade 2/6 systolic ejection murmur, mild bibasal crackles.',
    clinicalVignette:
      'A 74-year-old man with symptomatic heart failure (LVEF 32%) has a baseline transthoracic echocardiogram showing AVA 0.80 cm², mean aortic gradient 26 mmHg, and stroke volume index 28 mL/m². Low-dose dobutamine stress echocardiography (up to 20 µg/kg/min) is performed: stroke volume increases by 28% (to SVi 36 mL/m²), mean aortic gradient rises to 44 mmHg (Vmax 4.2 m/s), and calculated AVA remains 0.84 cm². How should this result be classified and managed?',
    investigations: [
      { label: 'Baseline TTE', value: 'LVEF 32%, SVi 28 mL/m², AVA 0.80 cm², mean gradient 26 mmHg', abnormal: true },
      { label: 'Low-Dose Dobutamine Echo', value: 'SV ↑28% (flow reserve present), mean gradient 44 mmHg (Vmax 4.2 m/s), AVA 0.84 cm²', abnormal: true },
    ],
    options: [
      'Pseudo-severe aortic stenosis; manage medically with GDMT and avoid valve intervention',
      'Indeterminate study lacking contractile reserve; order CT aortic valve calcium score before deciding',
      'True-severe classical low-flow, low-gradient aortic stenosis WITH preserved flow/contractile reserve (SV increase >20%, mean gradient ≥40 mmHg, AVA remaining ≤1.0 cm²); Class I indication for aortic valve intervention (TAVI or SAVR per Heart Team)',
      'Moderate aortic stenosis with reversible myocardial hibernation requiring PCI only',
      'Paradoxical low-flow, low-gradient aortic stenosis requiring diuretic escalation alone',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Low-dose dobutamine stress echocardiography (up to 20 µg/kg/min) differentiates true-severe AS from pseudo-severe AS when LVEF <50%, AVA ≤1.0 cm², and mean gradient <40 mmHg. Here, stroke volume rose >20% (confirming preserved flow/contractile reserve), mean gradient rose ≥40 mmHg (44 mmHg; Vmax ≥4.0 m/s), while AVA stayed ≤1.0 cm² (0.84 cm²)—confirming TRUE-SEVERE AS with contractile reserve, which is a Class I indication for aortic valve intervention (TAVI or SAVR by Heart Team). In pseudo-severe AS, AVA opens to >1.0 cm² while mean gradient remains <40 mmHg.',
    incorrectOptionExplanations: {
      '0': 'In pseudo-severe AS, increased flow pushes the leaflets open so AVA increases to >1.0 cm² while mean gradient stays <40 mmHg.',
      '1': 'Contractile/flow reserve IS present (stroke volume increased 28%, exceeding the >20% threshold); CT calcium scoring is specifically needed when flow reserve is ABSENT (<20% SV rise).',
      '3': 'AVA 0.84 cm² with mean gradient 44 mmHg at normalized flow proves fixed severe anatomic obstruction, not moderate AS.',
      '4': 'Paradoxical low-flow, low-gradient AS occurs with PRESERVED LVEF (≥50%), not LVEF 32%.',
    },
    pathophysiology:
      'Reduced LV systolic stroke volume lowers transvalvular velocity/gradient despite a critically narrowed fixed orifice; augmenting stroke volume with dobutamine unmasks the true severe haemodynamic gradient across a rigid calcified valve.',
    clinicalReasoning:
      'LVEF 32% + AVA 0.80 + MG 26 -> DSE: SV ↑28% (>20% reserve), MG 44 (≥40), AVA 0.84 (≤1.0) -> True-severe classical LFLG AS with flow reserve -> Class I AVR (TAVI/SAVR).',
    clinicalManagementImplications:
      'Evaluate surgical risk, vascular access, and coronary anatomy in the Heart Team to select TAVI versus SAVR, while continuing guideline-directed HFrEF therapy.',
    examinationPearl:
      'Classical LFLG AS (LVEF <50%) DSE Matrix: (1) SV ↑>20% + MG ≥40 + AVA ≤1.0 = True-Severe AS (Class I AVR); (2) SV ↑>20% + MG <40 + AVA >1.0 = Pseudo-Severe AS (GDMT, no AVR); (3) SV ↑<20% (No flow reserve) -> Order CT Aortic Valve Calcium Score (Men >2,000 AU, Women >1,200 AU)!',
    commonExaminationTrap:
      'Misclassifying true-severe AS as pseudo-severe when AVA nudges slightly from 0.80 to 0.84 cm² while mean gradient jumps ≥40 mmHg.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-2020-stress-echo', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0522',
    batchId: 'phase-7a-batch-11',
    title: 'Asymptomatic severe aortic regurgitation: LVESD >50 mm (or >25 mm/m²) and LVEF ≤50–55% surgical triggers',
    category: 'Valvular heart disease',
    subcategory: 'Chronic severe aortic regurgitation surgical timing',
    learningObjective: 'Apply the surgical intervention thresholds for asymptomatic chronic severe aortic regurgitation under ESC (LVESD >50 mm or >25 mm/m², or LVEF ≤50%; consider at LVESDi >20–22 mm/m² or LVEF ≤55%) and ACC/AHA (LVEF ≤55% Class I, LVESD >50 mm or >25 mm/m² Class IIa).',
    difficulty: 'Advanced',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '52-year-old asymptomatic man with a bicuspid aortic valve and chronic severe aortic regurgitation.',
    medicalHistory: 'BSA 2.0 m²; exercises 5 km daily without symptoms; aortic root diameter 42 mm.',
    clinicalExamination: 'BP 146/56 mmHg, HR 62 bpm, wide pulse pressure, grade 3/4 early diastolic decrescendo murmur.',
    clinicalVignette:
      'An asymptomatic 52-year-old man (BSA 2.0 m²) with a bicuspid aortic valve and chronic severe aortic regurgitation undergoes serial surveillance echocardiography. Over 12 months, his LVEF has declined from 62% to 52%, his LV end-systolic diameter (LVESD) has enlarged from 46 mm to 53 mm (indexed LVESDi 26.5 mm/m²), and his aortic root measures 42 mm. Exercise testing confirms normal functional capacity without symptoms. What is the most appropriate management recommendation?',
    investigations: [
      { label: 'Serial Echocardiography', value: 'Severe AR; LVEF fell 62% -> 52%; LVESD 53 mm (LVESDi 26.5 mm/m²); aortic root 42 mm', abnormal: true },
    ],
    options: [
      'Continue annual echocardiographic surveillance because he remains asymptomatic with LVEF >50%',
      'Initiate nifedipine 60 mg daily to permanently prevent the need for aortic valve surgery',
      'Perform transfemoral TAVI with a standard balloon-expandable valve as first-line therapy',
      'Refer for surgical aortic valve intervention (replacement or repair at an experienced centre) now, because LVESD >50 mm (>25 mm/m²) and declining LVEF (≤55%) exceed guideline surgical thresholds for asymptomatic severe AR',
      'Defer surgery until aortic root diameter exceeds 55 mm',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In asymptomatic chronic severe aortic regurgitation, waiting for symptoms or severe systolic dysfunction risks irreversible myocardial fibrosis and poor postoperative survival. Under ESC/EACTS VHD guidelines, surgery is Class I when LVESD >50 mm or LVESDi >25 mm/m² (or LVEF ≤50%), and Class IIa when LVEF ≤55% or LVESDi >20–22 mm/m² in low-risk patients; under 2020 ACC/AHA VHD guidelines, LVEF ≤55% is already Class I and LVESD >50 mm (>25 mm/m²) is Class IIa. With LVESD 53 mm (26.5 mm/m²) and LVEF declining from 62% to 52%, surgical aortic valve intervention is clearly indicated now.',
    incorrectOptionExplanations: {
      '0': 'LVESD 53 mm (>50 mm) and LVESDi 26.5 mm/m² (>25 mm/m²) already cross the Class I ESC surgical threshold regardless of symptoms.',
      '1': 'Vasodilators (nifedipine/ACEi) treat concurrent hypertension or non-surgical candidates but do NOT delay the need for surgery in asymptomatic severe AR once LV remodelling thresholds are reached.',
      '2': 'Standard TAVI valves lack anchoring calcification in pure native AR and carry high risk of embolization/paravalvular leak; surgery is the Class I treatment in a 52-year-old.',
      '4': 'He already meets primary valvular LV remodelling indications for surgery independent of the 42 mm root.',
    },
    pathophysiology:
      'Chronic severe AR imposes combined LV volume and pressure overload; once end-systolic dimension exceeds 50 mm (>25 mm/m²) or LVEF falls ≤55%, eccentric hypertrophy transitions toward irreversible interstitial fibrosis.',
    clinicalReasoning:
      'Asymptomatic severe AR + LVESD 53 mm (>50) + LVESDi 26.5 mm/m² (>25) + LVEF 52% (≤55%) -> exceeds ESC & ACC/AHA surgical triggers -> SAVR / surgical repair now.',
    clinicalManagementImplications:
      'Assess bicuspid valve leaflet morphology and aortic root/ascending aorta on CT/TOE to evaluate valve-sparing repair versus prosthetic valve selection (mechanical vs Ross/bioprosthesis discussion in a 52-year-old).',
    examinationPearl:
      'Asymptomatic Severe AR Surgical Thresholds: ESC Class I = LVEF ≤50% OR LVESD >50 mm (>25 mm/m²)! ACC/AHA Class I = LVEF ≤55%! Remember: Pure native AR is NOT treated with standard TAVI in surgical candidates!',
    commonExaminationTrap:
      'Waiting until LVEF drops below 50% or symptoms emerge when LVESD already exceeds 50 mm (or LVESDi >25 mm/m²).',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0523',
    batchId: 'phase-7a-batch-11',
    title: 'Severe tricuspid regurgitation: transcatheter edge-to-edge repair (TRILUMINATE) and isolated surgical timing',
    category: 'Valvular heart disease',
    subcategory: 'Secondary tricuspid regurgitation and transcatheter intervention',
    learningObjective: 'Evaluate symptomatic severe secondary tricuspid regurgitation, assessing pulmonary artery pressure/RV function before intervention and recognizing T-TEER (TRILUMINATE) quality-of-life benefit and ESC/EACTS VHD timing criteria.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '78-year-old woman with severe atrial functional tricuspid regurgitation and diuretic-requiring right heart failure.',
    medicalHistory: 'Longstanding persistent atrial fibrillation, preserved LVEF 60%, prior mitral valve repair 8 years ago (now competent); elevated surgical risk (TRI-SCORE 6).',
    clinicalExamination: 'BP 118/70 mmHg, HR 72 bpm, giant c-v waves in JVP, pulsatile hepatomegaly, persistent lower-limb oedema despite torasemide and spironolactone.',
    clinicalVignette:
      'A 78-year-old woman with permanent atrial fibrillation and preserved LVEF (60%) has persistent symptomatic right-sided heart failure (NYHA III, recurrent oedema and fatigue) due to severe atrial functional tricuspid regurgitation (VCW 10 mm, EROA 0.62 cm², coaptation gap 6 mm). Right heart catheterisation excludes severe pre-capillary pulmonary hypertension (mPAP 26 mmHg, PVR 1.8 WU), RV function is preserved (TAPSE 18 mm), and her surgical risk is high due to frailty and prior sternotomy. Under the 2025 ESC/EACTS VHD guidelines (informed by TRILUMINATE Pivotal), what is the most appropriate next step?',
    investigations: [
      { label: 'Echo & RHC', value: 'Severe TR (VCW 10 mm, EROA 0.62 cm², gap 6 mm), LVEF 60%, TAPSE 18 mm, mPAP 26 mmHg, PVR 1.8 WU', abnormal: true },
    ],
    options: [
      'Start intravenous epoprostenol for pulmonary arterial hypertension',
      'Perform high-risk redo sternotomy for mechanical tricuspid valve replacement as mandatory first choice',
      'Discontinue diuretics because severe tricuspid regurgitation is preload-dependent',
      'Proceed with percutaneous balloon tricuspid valvuloplasty',
      'Refer to a specialist Heart Valve Centre for Heart Team assessment of transcatheter tricuspid valve edge-to-edge repair (T-TEER) to reduce TR severity and improve quality of life and symptoms',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In symptomatic severe secondary tricuspid regurgitation at high/prohibitive surgical risk (without severe irreversible RV failure or severe pre-capillary PH, and with favourable coaptation gap/anatomy), transcatheter tricuspid edge-to-edge repair (T-TEER) demonstrated dramatic TR reduction and significant quality-of-life (KCCQ) improvement with a very favourable safety profile in the TRILUMINATE Pivotal trial, earning a Class IIa recommendation in the 2025 ESC/EACTS VHD guidelines (after optimizing medical/diuretic therapy and performing RHC to exclude severe pre-capillary PH).',
    incorrectOptionExplanations: {
      '0': 'RHC shows PVR 1.8 WU (<2 WU), excluding pre-capillary PAH.',
      '1': 'Isolated redo tricuspid valve surgery carries high perioperative mortality in frail elderly patients with elevated TRI-SCORE; mechanical TVR also carries high valve thrombosis risk.',
      '2': 'Loop diuretics plus MRAs remain cornerstone symptomatic therapy for systemic venous congestion in severe TR.',
      '3': 'Balloon valvuloplasty treats tricuspid STENOSIS, not regurgitation.',
    },
    pathophysiology:
      'Longstanding AF causes right atrial and tricuspid annular dilatation ("atrial functional TR"), separating leaflet tips and driving progressive RV volume overload and systemic venous congestion.',
    clinicalReasoning:
      'Symptomatic severe atrial functional TR + high redo surgical risk + favourable anatomy (6 mm gap) + preserved RV + normal PVR (1.8 WU) -> Heart Team referral for T-TEER (TRILUMINATE / 2025 ESC-EACTS VHD).',
    clinicalManagementImplications:
      'Always evaluate tricuspid anatomy on 3D TOE, verify pacemaker lead interactions if present, calculate TRI-SCORE, and confirm absence of severe pre-capillary PH on RHC before intervention.',
    examinationPearl:
      'Severe Secondary TR Work-up: Always do RHC (check PVR/mPAP) + 3D TOE + TRI-SCORE! High surgical risk + symptomatic + suitable gap + no severe PH/RV failure -> T-TEER (TRILUMINATE: proven KCCQ quality-of-life & TR reduction)!',
    commonExaminationTrap:
      'Referring an elderly frail redo-sternotomy patient with severe TR for high-risk isolated surgery without evaluating T-TEER, or skipping RHC to exclude severe PH.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0524',
    batchId: 'phase-7a-batch-11',
    title: '2025 ASE Diastolic Function update: LA reservoir strain and updated elevated LAP criteria',
    category: 'Echocardiography principles',
    subcategory: 'Left ventricular diastolic function and filling pressure estimation',
    learningObjective: 'Apply the 2025 ASE Diastolic Function guidelines for grading LV filling pressures, recognizing updated e\' cut-offs, E/e\', TR velocity, LAVI, and the integration of left atrial reservoir strain (LASr <18%) when standard parameters are indeterminate.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '69-year-old woman with exertional dyspnoea and preserved LVEF (60%) undergoing echocardiography.',
    medicalHistory: 'Hypertension and obesity; NT-proBNP mildly elevated at 260 pg/mL.',
    clinicalExamination: 'BP 138/82 mmHg, HR 72 bpm, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 69-year-old woman with exertional dyspnoea and LVEF 60% undergoes resting transthoracic echocardiography. Mitral inflow shows E = 0.78 m/s, A = 0.85 m/s (E/A = 0.92). Tissue Doppler shows septal e\' = 5.5 cm/s and lateral e\' = 7.5 cm/s (average E/e\' = 12.0). Left atrial volume index (LAVI) is 38 mL/m², while tricuspid regurgitation signal is trivial and unmeasurable. Speckle-tracking analysis reveals left atrial reservoir strain (LASr) of 14% (normal ≥23–24%, abnormal <18%) and pulmonary venous S/D ratio of 0.72. Under the 2025 ASE Diastolic Function guidelines, how does LASr <18% refine her left atrial pressure (LAP) assessment?',
    investigations: [
      { label: 'Diastolic Parameters', value: 'E/A 0.92, avg E/e\' 12.0, septal e\' 5.5, lateral e\' 7.5, LAVI 38 mL/m², TR unmeasurable', abnormal: true },
      { label: 'Supplemental Strain & PV Flow', value: 'LA reservoir strain (LASr) 14% (<18%), pulmonary vein S/D ratio 0.72 (<1.0)', abnormal: true },
    ],
    options: [
      'LA reservoir strain <18% combined with enlarged LAVI (>34 mL/m²) and reduced PV S/D ratio (<1.0) supports ELEVATED left atrial pressure (Grade II diastolic dysfunction), resolving an otherwise indeterminate standard echo assessment',
      'LA reservoir strain <18% proves completely normal left atrial filling pressure (<8 mmHg)',
      'Because E/A is <1.0, left atrial pressure is automatically normal regardless of E/e\', LAVI, or LA strain',
      'Missing TR jet automatically mandates diagnostic pericardiocentesis',
      'Pulmonary vein S/D ratio <1.0 excludes elevated left atrial pressure',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Under the 2025 ASE Diastolic Function Guidelines, when primary filling-pressure markers (E/e\', TR velocity, LAVI) are incomplete or discordant (e.g., absent TR jet and borderline average E/e\' 12), supplemental validated markers—specifically reduced left atrial reservoir strain (LASr <18%), pulmonary venous systolic blunting (S/D <1.0 in patients with reduced/impaired compliance or IVRT/Ar-A duration), or diastolic stress echocardiography—resolve indeterminate cases. Here, reduced e\' velocities, enlarged LAVI (38 mL/m²), depressed LASr (14%, <18%), and blunted PV S/D (0.72) all corroborate elevated LAP.',
    incorrectOptionExplanations: {
      '1': 'Depressed LASr (<18%) reflects elevated LA wall tension/stiffness and correlates closely with elevated PCWP (>12–15 mmHg).',
      '2': 'An E/A between 0.8 and 2.0 (or E/A ≤0.8 with E >0.5 m/s) can still coexist with elevated LAP when E/e\', LAVI, and LASr are abnormal.',
      '3': 'Absent TR velocity is common (~30–40% of studies) and is resolved using supplemental parameters (LASr, PV flow, IVRT) or exercise diastolic stress echo.',
      '4': 'In older adults (especially with diastolic dysfunction), blunting of the pulmonary venous systolic wave (S/D <1.0) indicates elevated LA pressure.',
    },
    pathophysiology:
      'Chronic elevation of left atrial filling pressure induces LA fibrosis and blunts passive atrial expansion during ventricular systole, reducing speckle-tracking LA reservoir strain (<18%) and attenuating pulmonary venous systolic inflow (S wave).',
    clinicalReasoning:
      'Preserved LVEF + E/A 0.92 + reduced e\' + LAVI 38 + missing TR -> indeterminate on 3 standard variables -> supplemental LASr 14% (<18%) + PV S/D 0.72 -> confirms elevated LAP (2025 ASE Diastolic Function).',
    clinicalManagementImplications:
      'Consider HFpEF diagnosis (HFA-PEFF / H2FPEF scoring), optimize blood pressure, and consider SGLT2 inhibitor/finerenone therapy; if still uncertain, perform exercise diastolic stress echocardiography.',
    examinationPearl:
      '2025 ASE Diastolic Function Update: When TR jet is absent or primary metrics are indeterminate, use Left Atrial Reservoir Strain (LASr <18% = elevated LAP!) and Pulmonary Vein S/D (<1.0) or Exercise Diastolic Stress Echo!',
    commonExaminationTrap:
      'Calling diastolic function "normal" solely because E/A is 0.92 or failing to use LA reservoir strain when TR velocity cannot be measured.',
    guidelineIds: [
      { id: 'ase-2025-diastolic-function', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0525',
    batchId: 'phase-7a-batch-11',
    title: 'Prosthetic valve patient–prosthesis mismatch (PPM) versus structural valve deterioration (2024 ASE guidelines)',
    category: 'Echocardiography principles',
    subcategory: 'Prosthetic heart valve haemodynamics (DVI, AT, indexed EOA)',
    learningObjective: 'Distinguish patient–prosthesis mismatch (PPM) from true prosthetic aortic valve stenosis/thrombosis using Doppler Velocity Index (DVI), acceleration time (AT), contour shape, and indexed EOA (EOAi) per 2024 ASE Prosthetic Valve guidelines.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 90,
    patientDemographics: '64-year-old man (BSA 2.15 m², BMI 27 kg/m²) 3 months after surgical 19 mm bioprosthetic aortic valve replacement.',
    medicalHistory: 'Routine baseline post-operative TTE; feels well, NYHA class I.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, grade 2/6 early-peaking systolic murmur, crisp valve closure.',
    clinicalVignette:
      'A 64-year-old man (BSA 2.15 m², BMI 27 kg/m²) undergoes baseline postoperative echocardiography 3 months after implantation of a 19 mm surgical aortic bioprosthesis. TTE demonstrates normal thin, mobile bioprosthetic leaflets, peak aortic velocity 3.3 m/s, mean gradient 24 mmHg, triangular early-peaking CW Doppler contour with acceleration time (AT) 72 ms (<100 ms), Doppler Velocity Index (DVI = VTI_LVOT / VTI_PrAV) of 0.36 (>0.35), EOA 1.25 cm², and indexed EOA (EOAi) of 0.58 cm²/m² (matching the manufacturer’s expected normal reference EOA for a 19 mm prosthesis). Under the 2024 ASE Prosthetic Valve guidelines, what is the most likely explanation?',
    investigations: [
      { label: 'Prosthetic Valve Echo', value: 'Thin mobile leaflets, MG 24 mmHg, AT 72 ms (<100 ms), DVI 0.36 (>0.35), EOA 1.25 cm² (EOAi 0.58 cm²/m²)', abnormal: true },
    ],
    options: [
      'Acute prosthetic leaflet thrombosis requiring immediate intravenous tenecteplase',
      'Early severe structural valve deterioration requiring urgent redo AVR',
      'Severe left ventricular outflow tract obstruction from septal hypertrophy',
      'Severe paravalvular aortic regurgitation causing high forward flow',
      'Severe patient–prosthesis mismatch (PPM: EOAi ≤0.65 cm²/m² in a non-obese patient) with a NORMALLY functioning 19 mm prosthesis (preserved DVI >0.35, rapid acceleration time <100 ms, triangular jet, normal leaflet mobility)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Under the 2024 ASE Prosthetic Valve Guidelines, differentiating true prosthetic valve obstruction (thrombosis, pannus, structural degeneration) from patient–prosthesis mismatch (PPM) relies on leaflet mobility, jet contour/acceleration time (AT), DVI, and comparing measured EOA against the valve’s normal reference EOA. In PPM, the prosthesis itself functions normally (mobile leaflets, triangular early-peaking jet with AT <100 ms, preserved DVI >0.35, measured EOA matches expected reference EOA), BUT the valve is too small for the patient’s BSA, producing an indexed EOA ≤0.65 cm²/m² (severe PPM in BMI <30 kg/m²; ≤0.55 cm²/m² if BMI ≥30 kg/m²). True prosthetic stenosis displays restricted/thickened leaflets, rounded late-peaking contour (AT ≥100 ms), and reduced DVI <0.25.',
    incorrectOptionExplanations: {
      '0': 'Prosthetic thrombosis restricts leaflet motion, rounds the jet (AT ≥100 ms), drops DVI (<0.25), and drops measured EOA well below manufacturer reference values.',
      '1': 'Structural valve deterioration does not occur at 3 months with thin mobile leaflets and normal DVI/AT.',
      '2': 'LVOT obstruction would produce a dagger-shaped late-peaking CW profile and elevated LVOT velocity (high DVI).',
      '3': 'High-flow states (like significant AR) yield normal/large EOAi (>0.85 cm²/m²), whereas here EOAi is 0.58 cm²/m².',
    },
    pathophysiology:
      'When a normally functioning small prosthesis has an orifice area disproportionately small relative to the patient’s body surface area and resting cardiac output, elevated transvalvular gradients arise immediately post-implantation without intrinsic leaflet pathology.',
    clinicalReasoning:
      'Post-op 19 mm AVR + BSA 2.15 + normal leaflets + AT 72 ms (<100) + DVI 0.36 (>0.35) + EOAi 0.58 (≤0.65 in BMI <30) -> severe PPM with normally functioning prosthesis (2024 ASE Prosthetic Valve).',
    clinicalManagementImplications:
      'Document baseline postoperative fingerprint carefully for future serial comparison, optimize BP and LV remodelling, and monitor for symptom development rather than prescribing thrombolysis.',
    examinationPearl:
      '2024 ASE Prosthetic Aortic Valve Key Cut-offs: True Obstruction = Restricted leaflets + Rounded jet (AT ≥100 ms) + DVI <0.25! PPM = Normal leaflets + Triangular jet (AT <100 ms) + Normal DVI + Low EOAi (Severe PPM ≤0.65 cm²/m² if BMI <30; ≤0.55 if BMI ≥30)!',
    commonExaminationTrap:
      'Misdiagnosing immediate post-operative PPM as prosthetic thrombosis because mean gradient is >20 mmHg, despite normal AT (<100 ms), normal DVI (>0.35), and mobile leaflets.',
    guidelineIds: [
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),
];
