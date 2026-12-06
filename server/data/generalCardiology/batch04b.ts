/**
 * Phase 7A General Cardiology Question Bank — Batch 4B (GC-0164 to GC-0175)
 * Categories: Arrhythmias (3), Electrophysiology & Cardiac Devices (3),
 * Valvular Heart Disease (4), Echocardiography Principles (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_04B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0164',
    batchId: 'phase-7a-batch-04',
    title: 'Anticoagulation trade-offs for device-detected subclinical atrial fibrillation (ARTESiA & NOAH-AFNET 6)',
    category: 'Arrhythmias',
    subcategory: 'Subclinical atrial fibrillation / AHRE — stroke vs bleeding balance',
    learningObjective: 'Synthesise ARTESiA and NOAH-AFNET 6 trial outcomes to guide individualised oral anticoagulation decisions for pacemaker-detected atrial high-rate episodes (AHRE / subclinical AF).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '76-year-old man attending routine dual-chamber pacemaker interrogation clinic with no history of clinical atrial fibrillation.',
    medicalHistory: 'Pacemaker implanted 3 years ago for sinus node dysfunction. Hypertension, diabetes, prior TIA 6 years ago (CHA2DS2-VA score 5). Low bleeding risk (no prior haemorrhage, normal renal function). Never documented AF on surface 12-lead ECG.',
    clinicalExamination: 'BP 126/74 mmHg, HR 64 bpm regular (sinus rhythm), normal cardiopulmonary examination.',
    clinicalVignette:
      'During routine pacemaker interrogation, a 76-year-old asymptomatic man (CHA2DS2-VA score 5, low bleeding risk, no surface ECG-documented AF) is found to have three device-detected atrial high-rate episodes (AHREs / subclinical AF) over the past 4 months, each verified on stored intracardiac electrograms as true atrial fibrillation lasting 6 to 14 hours. His surface 12-lead ECG today shows normal sinus rhythm. Based on the ARTESiA and NOAH-AFNET 6 randomised trials and the 2024 ESC AF Guidelines, what is the most accurate interpretation of the risk-benefit evidence for oral anticoagulation?',
    investigations: [
      { label: 'Pacemaker EGM interrogation', value: '3 verified episodes of subclinical AF (AHRE) lasting 6–14 hours; no surface ECG AF documented', abnormal: true },
      { label: 'Thromboembolic & bleeding profile', value: 'CHA2DS2-VA score 5 (prior TIA, age >=75, HTN, DM); low bleeding risk, normal renal function', abnormal: true },
    ],
    options: [
      'Subclinical device-detected AF carries an identical annual stroke rate (~5%/year) to clinical AF and mandates Class I universal anticoagulation for any episode >30 seconds',
      'Both ARTESiA and NOAH-AFNET 6 proved that DOACs reduce all-cause mortality by 35% with zero excess major bleeding in AHRE patients',
      'Oral anticoagulation is strictly Class III contraindicated in ALL device-detected subclinical AF regardless of CHA2DS2-VA score or episode duration until surface 12-lead ECG AF occurs',
      'Device-detected subclinical AF carries a lower baseline annual stroke rate (~1%/year) than clinical AF; across ARTESiA (apixaban vs aspirin: 37% lower stroke/SE [0.78% vs 1.24%/yr] with 80% higher major bleeding [1.71% vs 0.94%/yr]) and NOAH-AFNET 6 (edoxaban vs placebo: stopped early for futility with higher major bleeding), DOAC therapy may be considered (Class IIb in 2024 ESC AF) selectively in patients at HIGH thromboembolic risk (e.g., CHA2DS2-VA >=4 or prior stroke/TIA) and LOW bleeding risk after shared decision-making, while monitoring closely for progression to clinical AF',
      'Prescribe dual antiplatelet therapy (aspirin plus clopidogrel) instead of a DOAC because antiplatelets eliminate AHRE stroke risk without bleeding',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Two landmark RCTs clarified the long-debated management of device-detected subclinical AF / AHREs (lasting 6 min to 24 h, without surface ECG clinical AF): (1) NOAH-AFNET 6 (edoxaban vs placebo) was stopped early for futility on the primary composite (CV death/stroke/SE: HR 0.81, p = 0.15) with a significant 2-fold increase in major bleeding (HR 2.10), showing a surprisingly low ischaemic stroke rate (~1.0%/year without OAC); (2) ARTESiA (apixaban vs aspirin, n = 4,012) achieved statistical significance on stroke/systemic embolism (0.78% vs 1.24%/year; HR 0.63, p = 0.007; notably cutting disabling/fatal strokes nearly in half!) at the expense of significantly higher major bleeding (1.71% vs 0.94%/year; HR 1.80) with no mortality difference. Crucially, subgroup analyses show the net clinical benefit concentrates in patients at HIGH thromboembolic risk (CHA2DS2-VASc >4 / prior stroke or TIA) and LOW bleeding risk (or longer episodes >=24 h). Accordingly, 2024 ESC AF Guidelines give DOAC therapy a selective Class IIb, Level B recommendation in elevated thromboembolic risk + low bleeding risk subclinical AF after verifying true AF on stored EGMs (excluding noise/oversensing) and shared decision-making.',
    incorrectOptionExplanations: {
      '0': 'Untreated subclinical AHRE carries a much lower annual stroke rate (~1.0%/year) than clinical ECG-documented AF at equivalent CHA2DS2-VA scores, so routine universal Class I OAC for brief episodes is NOT recommended.',
      '1': 'Neither trial reduced all-cause mortality, and BOTH trials demonstrated an ~1.8-to-2.1-fold increase in major bleeding on DOACs.',
      '2': 'DOAC therapy is NOT Class III contraindicated — in high-stroke-risk (especially prior stroke/TIA or CHA2DS2-VA >=4) and low-bleeding-risk patients, apixaban prevented disabling/fatal strokes in ARTESiA (Class IIb ESC).',
      '4': 'Antiplatelet therapy is ineffective for AF-related cardioembolism and carries substantial bleeding risk.',
    },
    pathophysiology:
      'Brief intermittent subclinical atrial fibrillation episodes cause lower cumulative left atrial appendage stasis than sustained clinical AF, yielding lower baseline stroke rates (~1%/yr) and making the stroke-vs-bleeding margin substantially narrower.',
    clinicalReasoning:
      'Always verify stored intracardiac EGMs first (rule out far-field R-wave oversensing/lead noise!) -> then weigh ARTESiA + NOAH-AFNET 6: Baseline stroke ~1%/yr; DOAC cuts stroke ~35% (including disabling strokes) but doubles major bleeding -> favour OAC selectively when CHA2DS2-VA is high (>=4 / prior stroke-TIA) + low bleeding risk + longer episodes (>=24 h or rising burden), and check periodic 12-lead ECGs for overt clinical AF!',
    clinicalManagementImplications:
      'Review stored pacemaker EGMs to confirm true AF, discuss the small absolute stroke reduction (~0.46%/yr) vs absolute major bleeding increase (~0.77%/yr, mostly GI and non-fatal) transparently with the patient, and monitor remote transmissions for progression to >24 h or clinical AF.',
    examinationPearl:
      'Subclinical device-detected AF (AHRE): Baseline stroke ~1%/yr! ARTESiA (apixaban cut stroke 37%, doubled major bleeding) + NOAH-AFNET 6 (edoxaban futile + 2x bleeding) -> Selective Class IIb DOAC ONLY in high stroke risk (CHA2DS2-VA >=4 / prior stroke) + low bleed risk!',
    commonExaminationTrap:
      'Treating a brief 10-minute device AHRE identically to persistent clinical AF, or ignoring high bleeding risk when prescribing OAC.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    trialIds: ['trial-artesia', 'trial-noah-afnet-6'],
    relatedModuleLinks: ['ecg', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0165',
    batchId: 'phase-7a-batch-04',
    title: 'Catheter ablation of atrial fibrillation in patients with HFrEF (CASTLE-AF)',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation rhythm control — catheter ablation in heart failure',
    learningObjective: 'Apply CASTLE-AF and 2024 ESC / 2024 EHRA-HRS AF ablation guidelines recommending catheter ablation as Class I therapy in selected HFrEF patients with AF to improve LVEF, reduce HF hospitalisation, and improve survival.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '62-year-old man with symptomatic persistent atrial fibrillation and HFrEF (LVEF 31%) despite optimal heart failure therapy.',
    medicalHistory: 'Non-ischaemic dilated cardiomyopathy (no LGE scar on CMR), persistent AF for 7 months with suboptimal rate control despite bisoprolol 10 mg and digoxin; previously intolerant of amiodarone due to thyroid dysfunction. Optimised on ARNI, beta-blocker, MRA, SGLT2i, and apixaban.',
    clinicalExamination: 'BP 118/74 mmHg, HR 96 bpm irregularly irregular, NYHA class II–III dyspnoea, mild basal crackles.',
    clinicalVignette:
      'A 62-year-old man with HFrEF (LVEF 31%, NYHA class II–III, no myocardial scar on CMR, moderately dilated LA volume 42 mL/m^2) has symptomatic persistent atrial fibrillation that worsened his heart failure symptoms despite full four-pillar GDMT and anticoagulation. Amiodarone was discontinued previously due to hyperthyroidism. Under the CASTLE-AF trial, 2024 ESC AF Guidelines, and 2024 EHRA/HRS AF Ablation Consensus, what is the most appropriate rhythm-control intervention?',
    investigations: [
      { label: 'TTE & Cardiac MRI', value: 'LVEF 31%, moderate LA dilatation (LAVI 42 mL/m^2), zero LGE replacement scar (high probability of tachycardia/AF-induced component)', abnormal: true },
      { label: 'Rhythm & therapy status', value: 'Persistent AF 7 months, NYHA II–III, prior amiodarone-induced hyperthyroidism, on apixaban', abnormal: true },
    ],
    options: [
      'Initiate oral flecainide 100 mg twice daily plus verapamil because Class IC agents are first-line in HFrEF',
      'Initiate oral dronedarone 400 mg twice daily because ANDROMEDA proved dronedarone reduces mortality in HFrEF',
      'Discontinue apixaban after successful electrical cardioversion if sinus rhythm persists for 4 weeks',
      'Perform immediate surgical Maze ablation via median sternotomy as standalone first-line therapy',
      'Perform catheter ablation (pulmonary vein isolation) for atrial fibrillation (Class I in 2024 ESC AF & 2024 EHRA/HRS Consensus for HFrEF with high likelihood of AF-induced cardiomyopathy, and Class IIa for selected HFrEF to reduce HF hospitalisation and mortality per CASTLE-AF), continuing lifelong CHA2DS2-VA-guided oral anticoagulation regardless of ablation success',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Atrial fibrillation and HFrEF form a mutually reinforcing vicious cycle (loss of atrial kick, irregular RR intervals, tachycardia-induced myopathy), while almost all antiarrhythmic drugs EXCEPT amiodarone and dofetilide are CONTRAINDICATED in HFrEF! The landmark CASTLE-AF randomised trial (n = 363; LVEF <=35%, NYHA II–IV, symptomatic paroxysmal/persistent AF failing/intolerant of AADs) demonstrated that catheter ablation (PVI) significantly reduced the primary composite of all-cause mortality or HF hospitalisation by 38% (28.5% vs 44.6%; HR 0.62, p = 0.007), reduced all-cause death by 47% (HR 0.53), and improved LVEF by +8% compared with medical therapy — corroborated by AATAC, CAMERA-MRI (showing maximal LVEF recovery when CMR LGE scar is absent!), and CASTLE-HTx. Under the 2024 ESC AF Guidelines and 2024 EHRA/HRS Consensus, AF catheter ablation is Class I when AF-induced cardiomyopathy is suspected and Class IIa in selected HFrEF patients to reduce mortality and HF hospitalisation. Crucially, oral anticoagulation MUST continue long-term based on CHA2DS2-VA score (never stopped solely because ablation restored sinus rhythm!).',
    incorrectOptionExplanations: {
      '0': 'Class IC antiarrhythmics (flecainide, propafenone) and non-dihydropyridine CCBs (verapamil, diltiazem) are strictly Class III CONTRAINDICATED in structural heart disease / HFrEF (CAST excess mortality and negative inotropy).',
      '1': 'Dronedarone is strictly Class III CONTRAINDICATED in symptomatic HFrEF (NYHA III–IV or recent decompensation) because ANDROMEDA and PALLAS showed a doubling of mortality.',
      '2': 'Oral anticoagulation decisions after AF ablation or cardioversion are ALWAYS governed by stroke risk (CHA2DS2-VA), NEVER discontinued solely on perceived sinus rhythm maintenance (Class I).',
      '3': 'Standalone open sternotomy surgical Maze is never first-line over percutaneous catheter ablation.',
    },
    pathophysiology:
      'Restoring organised atrial systole and regular RR intervals via pulmonary vein isolation reverses calcium-handling downregulation and tachycardia/irregularity-mediated ventricular remodelling — especially robustly when cardiac MRI excludes dense ventricular LGE scar (CAMERA-MRI).',
    clinicalReasoning:
      'Remember two paired HFrEF + AF rules: (1) Almost all AADs are forbidden in HFrEF (flecainide, propafenone, sotalol, dronedarone = Class III; only amiodarone/dofetilide allowed); (2) Catheter ablation (PVI) is the standout rhythm-control intervention in selected HFrEF (CASTLE-AF: 38% drop in death/HF hosp; CAMERA-MRI: best LVEF recovery when CMR LGE is absent) — and NEVER stop OAC based on ablation success!',
    clinicalManagementImplications:
      'Continue uninterrupted periprocedural apixaban through PVI, optimise all four HF pillars alongside risk-factor modification (weight, OSA, alcohol), and reassess LVEF at 3–6 months post-ablation (often avoiding unnecessary ICD implantation if LVEF recovers >35%!).',
    examinationPearl:
      'AF + HFrEF (LVEF <=35%): Catheter ablation (CASTLE-AF: HR 0.62 death/HF hosp; CAMERA-MRI: no CMR LGE predicts big LVEF rebound) = Class I/IIa! NEVER use flecainide or dronedarone in HFrEF, and NEVER stop OAC after ablation!',
    commonExaminationTrap:
      'Prescribing flecainide or dronedarone in HFrEF, or stopping anticoagulation after successful AF catheter ablation.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ehra-hrs-2024-af-ablation', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-castle-af', 'trial-cabana'],
    relatedModuleLinks: ['ecg', 'cmr', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0166',
    batchId: 'phase-7a-batch-04',
    title: 'Risk stratification, ICD indication, and quinidine therapy in spontaneous Type 1 Brugada syndrome',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies — Brugada syndrome management',
    learningObjective: 'Distinguish spontaneous Type 1 Brugada ECG with arrhythmic syncope (Class IIa ICD) from asymptomatic drug-induced Brugada pattern, and apply fever antipyresis, sodium-blocker avoidance, and quinidine/isoproterenol for electrical storm.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '39-year-old man presenting after an unprovoked nocturnal syncopal episode preceded by brief agonal gasping noted by his partner.',
    medicalHistory: 'Healthy software engineer; his older brother died unexpectedly in his sleep at age 41. No structural heart disease on echocardiography or CMR.',
    clinicalExamination: 'Afebrile (36.7°C), BP 118/74 mmHg, HR 64 bpm regular, normal physical examination.',
    clinicalVignette:
      'A 39-year-old man presents after an unprovoked episode of nocturnal syncope accompanied by agonal breathing while resting in bed; his brother died suddenly in his sleep at age 41. Echocardiography and cardiac MRI show a completely normal heart. His baseline resting 12-lead ECG (with V1–V2 positioned in the standard and high 2nd/3rd intercostal spaces) displays a SPONTANEOUS Type 1 Brugada pattern (>=2 mm coved ST-segment elevation smoothly descending into a negative T wave in V1 and V2). Which risk stratification and management plan is most appropriate under the 2022 ESC VA/SCD Guidelines?',
    investigations: [
      { label: 'Baseline 12-lead ECG (high precordial leads)', value: 'Spontaneous Type 1 Brugada pattern (>=2 mm coved STE + negative T wave in V1–V2); normal QTc', abnormal: true },
      { label: 'Structural imaging & history', value: 'Normal TTE/CMR; unprovoked nocturnal arrhythmic syncope + brother with nocturnal SCD', abnormal: true },
    ],
    options: [
      'Recommend ICD implantation (Class IIa in 2022 ESC VA/SCD for spontaneous Type 1 Brugada pattern PLUS suspected arrhythmic syncope), combined with mandatory lifelong universal preventive measures: aggressive prompt antipyretic treatment of ALL fevers, strict avoidance of sodium-channel-blocking and Brugada-trigger drugs (brugadadrugs.org) and excessive alcohol/large meals — reserving oral quinidine (or RVOT epicardial ablation) for recurrent ICD shocks or ICD refusal, and IV isoproterenol acutely for electrical storm',
      'Perform an intravenous ajmaline or flecainide provocation test first to confirm Brugada syndrome before counselling him',
      'Reassure him and discharge with beta-blocker (nadolol) monotherapy because beta-blockers prevent nocturnal VF in Brugada syndrome',
      'Initiate oral flecainide or procainamide maintenance therapy to suppress right ventricular outflow tract J-point elevation',
      'Implant a dual-chamber permanent pacemaker alone because Brugada syndrome is strictly a benign sinus node conduction disorder',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Brugada syndrome (commonly linked to SCN5A loss-of-function reducing INa in the RVOT epicardium) is diagnosed by a spontaneous (or sodium-channel-blocker-induced + clinical/family criteria) Type 1 coved ST elevation >=2 mm with negative T wave in >=1 right precordial lead (V1–V2 in standard 4th or high 2nd/3rd ICS). Under the 2022 ESC VA/SCD Guidelines: (1) Universal Class I measures for ALL Brugada patients = strict avoidance of triggering drugs (brugadadrugs.org: flecainide, ajmaline, propafenone, tricyclics, propofol, local anaesthetics like bupivacaine), avoidance of excessive alcohol/cocaine, and IMMEDIATE aggressive antipyretics (paracetamol/acetaminophen) for ANY fever (fever accelerates Na+ channel inactivation and precipitates VF!); (2) ICD indications = Class I after aborted cardiac arrest or documented sustained VT, and Class IIa for SPONTANEOUS Type 1 ECG PLUS suspected arrhythmic syncope (as here — nocturnal syncope with agonal breathing is classic self-terminating VF!). Contrast: asymptomatic drug-induced Type 1 carries very low risk and does NOT get a routine ICD. For recurrent ICD shocks / electrical storm -> IV ISOPROTERENOL acutely (augments ICaL) + oral QUINIDINE (blocks Ito potassium current, Class IIa) or epicardial RVOT substrate catheter ablation (Class IIa).',
    incorrectOptionExplanations: {
      '1': 'Sodium-channel blocker provocation (ajmaline/flecainide) is STRICTLY CONTRAINDICATED (Class III) when a spontaneous Type 1 ECG is ALREADY present — it adds zero diagnostic value and can provoke lethal VF storm!',
      '2': 'Unlike LQT1/CPVT, Brugada VF occurs predominantly during high vagal tone/sleep, and beta-blockers are NOT protective in Brugada syndrome.',
      '3': 'Flecainide and procainamide are Class I sodium-channel blockers that directly EXACERBATE Brugada syndrome and trigger fatal VF (strictly contraindicated!).',
      '4': 'Brugada sudden death is caused by polymorphic VT/VF, which requires an ICD (not a simple pacemaker).',
    },
    pathophysiology:
      'Loss-of-function SCN5A mutations create an imbalance between reduced inward sodium current (INa) and prominent unopposed transient outward potassium current (Ito) in the RVOT epicardium, producing epicardial conduction delay, phase 2 re-entry, and nocturnal polymorphic VT/VF.',
    clinicalReasoning:
      'Keep the Brugada therapeutic map crisp: (1) Spontaneous Type 1 already present -> NEVER give ajmaline/flecainide! (2) Universal Class I -> Treat FEVER aggressively + avoid brugadadrugs.org; (3) Aborted arrest = Class I ICD; Spontaneous Type 1 + arrhythmic syncope = Class IIa ICD; Asymptomatic drug-induced = NO routine ICD; (4) Electrical storm -> IV ISOPROTERENOL acutely + oral QUINIDINE (Ito blocker) or epicardial RVOT ablation!',
    clinicalManagementImplications:
      'Provide the patient with a brugadadrugs.org alert card, screen first-degree relatives with standard + high-precordial-lead ECGs and SCN5A genetics, and implant an ICD (transvenous or S-ICD after sensing screening).',
    examinationPearl:
      'Brugada syndrome: NEVER ajmaline/flecainide if spontaneous Type 1 already present! Spontaneous Type 1 + arrhythmic syncope -> ICD (Class IIa); ALL patients -> aggressive FEVER treatment + brugadadrugs.org; Electrical storm -> IV ISOPROTERENOL + QUINIDINE (blocks Ito)!',
    commonExaminationTrap:
      'Ordering a flecainide/ajmaline challenge in a patient who ALREADY has a spontaneous Type 1 Brugada ECG, or prescribing beta-blockers/flecainide instead of quinidine/isoproterenol.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0167',
    batchId: 'phase-7a-batch-04',
    title: 'Class I cardiac resynchronisation therapy (CRT) criteria in HFrEF with LBBB',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Cardiac resynchronisation therapy — QRS morphology and duration thresholds',
    learningObjective: 'Identify Class I CRT eligibility (sinus rhythm, LVEF <=35%, LBBB, QRS >=150 ms on >=3 months OMT) and recognise why CRT is Class III contraindicated when QRS is <130 ms.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old woman with symptomatic non-ischaemic HFrEF (LVEF 27%) after 4 months of optimised four-pillar GDMT.',
    medicalHistory: 'Dilated cardiomyopathy treated for 4 months with target-dose sacubitril-valsartan, bisoprolol, eplerenone, and dapagliflozin. Remains NYHA class III with exertional breathlessness.',
    clinicalExamination: 'BP 114/70 mmHg, HR 64 bpm regular, euvolaemic, soft apical pansystolic murmur.',
    clinicalVignette:
      'A 64-year-old woman with non-ischaemic HFrEF remains NYHA class III with LVEF 27% despite 4 months of optimised quadruple GDMT (ARNI, beta-blocker, MRA, SGLT2i). Her 12-lead ECG demonstrates sinus rhythm at 64 bpm with a classic left bundle branch block (LBBB) morphology and a QRS duration of 164 ms. She has good functional life expectancy (>1 year). Based on COMPANION, CARE-HF, MADIT-CRT, RAFT, and the 2021 ESC Pacing & CRT Guidelines, what is the strongest Class I device recommendation?',
    investigations: [
      { label: '12-lead ECG', value: 'Sinus rhythm 64 bpm; true LBBB morphology with QRS duration 164 ms', abnormal: true },
      { label: 'Repeat TTE (after 4 months OMT)', value: 'Persistent LVEF 27%, LVEDD 64 mm, septal flash dyssynchrony', abnormal: true },
    ],
    options: [
      'Defer CRT indefinitely because non-ischaemic cardiomyopathy never responds to biventricular pacing',
      'Implant a cardiac resynchronisation therapy device (CRT, Class I, Level A in 2021 ESC Pacing & CRT Guidelines for symptomatic HFrEF in sinus rhythm with LVEF <=35%, LBBB morphology, and QRS duration >=150 ms despite >=3 months OMT)',
      'Implant a single-chamber right ventricular transvenous ICD (VVI-ICD) without LV resynchronisation lead because LBBB >=150 ms responds equally well to isolated RV pacing',
      'Withhold CRT until QRS widens above 200 ms and NYHA class IV refractory shock develops',
      'Perform routine echocardiographic tissue-Doppler dyssynchrony selection to implant CRT even if QRS were 110 ms',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Cardiac resynchronisation therapy (CRT) has its strongest, most indisputable mortality, HF hospitalisation, and reverse-remodelling benefit (proven across COMPANION, CARE-HF, MADIT-CRT, and RAFT) in symptomatic HFrEF patients in SINUS RHYTHM with LVEF <=35%, LBBB morphology, and QRS duration >=150 ms despite >=3 months of optimal medical therapy — carrying a Class I, Level A recommendation across ESC and AHA/ACC/HRS guidelines! Women and patients with non-ischaemic cardiomyopathy actually exhibit the HIGHEST "super-responder" rates to CRT! Contrast the full QRS hierarchy: (1) LBBB + QRS >=150 ms = Class I, Level A; (2) LBBB + QRS 130–149 ms = Class IIa; (3) Non-LBBB + QRS >=150 ms = Class IIa; (4) Non-LBBB + QRS 130–149 ms = Class IIb; (5) QRS <130 ms (without pacing indication) = Class III CONTRAINDICATED (EchoCRT proved CRT INCREASES mortality in narrow QRS <130 ms even when echocardiographic dyssynchrony is present!).',
    incorrectOptionExplanations: {
      '0': 'Non-ischaemic cardiomyopathy (especially in women with true LBBB >=150 ms) has an exceptionally high reverse-remodelling "super-responder" rate to CRT (absence of lateral LV scar allows optimal electrical resynchronisation).',
      '2': 'Isolated RV pacing worsens mechanical dyssynchrony and misses the profound mortality, NYHA, and LVEF recovery benefits of biventricular/conduction-system resynchronisation.',
      '3': 'CRT is indicated across NYHA II, III, and ambulatory IV at QRS >=150 ms (LBBB) — delaying until NYHA IV shock forfeits survival and reverse remodelling.',
      '4': 'EchoCRT definitively proved that implanting CRT in QRS <130 ms guided by echocardiographic dyssynchrony INCREASES mortality (Class III harmful!).',
    },
    pathophysiology:
      'True LBBB causes early septal activation followed by markedly delayed lateral LV free-wall contraction ("septal flash"), wasting systolic energy and aggravating functional MR; biventricular pacing restores synchronous septal-lateral activation, shrinking LV volumes and improving survival.',
    clinicalReasoning:
      'Memorise the exact 2021 ESC CRT matrix: Sinus rhythm + LVEF <=35% + OMT >=3 mo -> LBBB >=150 ms = Class I (A); LBBB 130–149 ms or Non-LBBB >=150 ms = Class IIa; Non-LBBB 130–149 ms = Class IIb; QRS <130 ms = Class III HARMFUL (EchoCRT)! (Individualise CRT-D vs CRT-P based on ischaemic vs non-ischaemic scar/age/comorbidities.)',
    clinicalManagementImplications:
      'Discuss CRT-D versus CRT-P individually (considering age, CMR LGE fibrosis, and DANISH nuances in NICM), target >98% biventricular pacing post-implant, and optimise AV/VV delays.',
    examinationPearl:
      'CRT Class I (Level A): Sinus rhythm + LVEF <=35% + LBBB + QRS >=150 ms after >=3 mo OMT (CARE-HF/COMPANION/MADIT-CRT/RAFT)! Narrow QRS <130 ms = Class III HARMFUL (EchoCRT) even if echo shows dyssynchrony!',
    commonExaminationTrap:
      'Recommending CRT for narrow QRS (<130 ms) based on echo dyssynchrony (EchoCRT harm!) or thinking NICM responds poorly to CRT.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'hrs-2023-physiologic-pacing', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-companion', 'trial-care-hf', 'trial-madit-crt', 'trial-raft'],
    relatedModuleLinks: ['ecg', 'echo', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0168',
    batchId: 'phase-7a-batch-04',
    title: 'Upgrade to CRT in pacing-induced cardiomyopathy with high RV pacing burden (BUDAPEST-CRT)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Pacing-induced cardiomyopathy — CRT upgrade vs de novo physiologic pacing',
    learningObjective: 'Diagnose right-ventricular pacing-induced cardiomyopathy and apply BUDAPEST-CRT Upgrade and BLOCK-HF evidence supporting upgrade from RV pacing to CRT.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '70-year-old man with a dual-chamber pacemaker implanted 4 years ago for complete heart block, presenting with worsening dyspnoea and declining LVEF.',
    medicalHistory: 'LVEF was 58% prior to DDD pacemaker implantation 4 years ago. Now NYHA class III with LVEF 30% despite 6 months of optimal quadruple HFrEF GDMT. Unobstructed coronary arteries on recent angiography.',
    clinicalExamination: 'BP 118/72 mmHg, HR 70 bpm regular (100% ventricular paced), mild bibasal rales, mild ankle oedema.',
    clinicalVignette:
      'A 70-year-old man who received a conventional right ventricular apical dual-chamber pacemaker 4 years ago for complete AV block (pre-implant LVEF 58%) presents with NYHA class III heart failure. Coronary angiography is unobstructed, yet his LVEF has declined to 30% despite 6 months of optimised quadruple HFrEF GDMT. Device interrogation demonstrates 98% right ventricular pacing with a paced QRS duration of 182 ms. Based on the BUDAPEST-CRT Upgrade trial, BLOCK-HF, and the 2021 ESC Pacing / 2023 HRS Physiologic Pacing Guidelines, what is the most appropriate next intervention?',
    investigations: [
      { label: 'Pacemaker interrogation & ECG', value: '98% RV apical pacing; paced QRS duration 182 ms; normal lead impedances', abnormal: true },
      { label: 'TTE & coronary angiography', value: 'LVEF declined from 58% to 30%; unobstructed coronary arteries', abnormal: true },
    ],
    options: [
      'Continue conventional RV apical pacing unchanged because patients with an existing pacemaker derive no survival or hospitalisation benefit from CRT upgrade',
      'Program the pacemaker down to VVI 40 bpm to eliminate RV pacing despite underlying complete heart block',
      'Upgrade the existing right ventricular pacing system to Cardiac Resynchronisation Therapy (CRT-D or CRT-P; supported by BUDAPEST-CRT Upgrade showing a 48% reduction in all-cause death, HF hospitalisation, or lack of reverse remodelling [OR 0.11] and 2021 ESC / 2023 HRS Guidelines), or alternatively left bundle branch area pacing upgrade',
      'Implant a leadless RV-only pacemaker (Micra VR) to replace the transvenous leads',
      'Perform AV nodal catheter ablation to reduce RV pacing burden',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Chronic high-burden right ventricular apical pacing (>=20–40%) induces iatrogenic LBBB-like electrical/mechanical dyssynchrony, triggering pacing-induced cardiomyopathy (PICM) in ~12–20% of patients. The landmark BUDAPEST-CRT Upgrade randomised trial (n = 360; existing pacemaker/ICD with >=20% RV pacing, paced QRS >=150 ms, LVEF <=35%, NYHA II–IV on OMT) proved that upgrading to CRT-D (vs ICD alone) dramatically reduced the primary composite of all-cause mortality, HF hospitalisation, or <15% LVESV reduction (32.4% vs 78.9%; OR 0.11, p < 0.001) and reduced the hard secondary endpoint of HF hospitalisation or all-cause death by 73% (HR 0.27, p < 0.001) with huge LVEF recovery (+9.8% difference)! Similarly, BLOCK-HF proved de novo biventricular pacing reduces death/HF hospitalisation/LV dilatation when LVEF <=50% and high-burden AV block pacing is anticipated. Under the 2021 ESC Pacing & 2023 HRS Physiologic Pacing Guidelines, upgrading to CRT (Class IIa/I; strengthened to Class I by BUDAPEST-CRT) or physiologic conduction-system pacing (LBBAP) is strongly indicated.',
    incorrectOptionExplanations: {
      '0': 'BUDAPEST-CRT Upgrade definitively proved massive reductions in HF hospitalisation, death, and LV volumes from upgrading high-burden RV pacing + HFrEF to CRT.',
      '1': 'Lowering the backup rate to 40 bpm in a patient with complete heart block risks severe symptomatic bradycardia, syncope, and pause-dependent torsades de pointes.',
      '3': 'A conventional RV leadless pacemaker still paces the right ventricle dyssynchronously and will NOT reverse pacing-induced cardiomyopathy.',
      '4': 'The patient already has complete AV block; AV nodal ablation would be redundant and would not reduce RV pacing burden.',
    },
    pathophysiology:
      'Right ventricular apical pacing bypasses the His-Purkinje network, causing slow cell-to-cell activation from apex to base and septum to lateral wall, producing regional workload redistribution, eccentric LV dilatation, and pacing-induced systolic failure.',
    clinicalReasoning:
      'Recognise Pacing-Induced Cardiomyopathy (PICM) whenever a patient with normal pre-implant LVEF develops HFrEF (LVEF <=35–40%) with >=20% RV pacing and wide paced QRS (>=150 ms) after excluding CAD -> Upgrade to CRT (BUDAPEST-CRT: HR 0.27 for death/HF hosp!) or conduction-system pacing (LBBAP)! And for de novo AV block with LVEF <=50% -> upfront BiV/CSP (BLOCK-HF)!',
    clinicalManagementImplications:
      'Check venography for subclavian/innominate vein patency before planning the transvenous LV coronary sinus lead upgrade (and discuss CRT-D vs CRT-P per ischaemic/scar risk).',
    examinationPearl:
      'Pacing-induced cardiomyopathy (>=20% RV pacing, paced QRS >=150 ms, LVEF <=35%): Upgrade to CRT! BUDAPEST-CRT Upgrade slashed HF hospitalisation/death by 73% (HR 0.27) and boosted LVEF ~10%! De novo AV block + LVEF <=50% -> BiV/CSP (BLOCK-HF)!',
    commonExaminationTrap:
      'Failing to check RV pacing percentage in a pacemaker patient presenting with new HFrEF, or hesitating to upgrade an existing RV pacemaker to CRT.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'hrs-2023-physiologic-pacing', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-budapest-crt', 'trial-block-hf'],
    relatedModuleLinks: ['ecg', 'echo', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0169',
    batchId: 'phase-7a-batch-04',
    title: 'MRI safety protocol for patients with non-MR-conditional (legacy) transvenous CIEDs',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'CIED safety — MRI scanning in MR-conditional and legacy systems',
    learningObjective: 'Apply the 2017 HRS CIED-MRI Expert Consensus to safely perform 1.5 T MRI in patients with both MR-conditional and legacy non-MR-conditional pacemakers/ICDs while recognising absolute lead exclusions.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '68-year-old man with a 7-year-old legacy (non-MR-conditional) dual-chamber ICD requiring an urgent brain MRI for progressive focal neurological deficits.',
    medicalHistory: 'Prior anterior MI with secondary-prevention transvenous dual-chamber ICD implanted 7 years ago (generator and leads from different manufacturers — therefore non-MR-conditional). He is NOT pacing-dependent (intrinsic sinus rhythm at 62 bpm). No abandoned, fractured, or epicardial leads.',
    clinicalExamination: 'BP 128/76 mmHg, HR 62 bpm regular, focal right-sided hemiparesis requiring urgent brain MRI to differentiate acute brainstem ischaemia from tumour.',
    clinicalVignette:
      'A 68-year-old man with a mixed-vendor legacy (non-MR-conditional) dual-chamber transvenous ICD implanted 7 years ago requires an urgent 1.5 Tesla brain MRI for progressive brainstem neurological deficits where CT is non-diagnostic. Chest radiograph confirms intact transvenous RA and RV leads with NO abandoned, fractured, or epicardial leads, and baseline interrogation shows normal impedances, stable capture thresholds, good battery longevity, and intrinsic sinus rhythm at 62 bpm (not pacing-dependent). Under the 2017 HRS Expert Consensus on MRI in Patients with CIEDs and 2021 ESC Pacing Guidelines, what is the most appropriate protocol?',
    investigations: [
      { label: 'Chest radiograph & device status', value: 'Intact 7-year-old mixed-vendor transvenous dual-chamber ICD; NO abandoned, fractured, or epicardial leads', abnormal: false },
      { label: 'Pre-MRI device interrogation', value: 'Intrinsic sinus rhythm 62 bpm (not pacing-dependent); normal lead impedances and battery', abnormal: false },
    ],
    options: [
      'Strictly forbid MRI permanently because ANY non-MR-conditional CIED is an absolute contraindication to MRI under all circumstances',
      'Perform the 1.5 T MRI immediately without interrogating or reprogramming the ICD because the brain is far from the chest generator',
      'Surgically extract the entire 7-year-old ICD system and re-implant an MR-conditional ICD solely to obtain a brain MRI',
      'Proceed safely with the 1.5 T brain MRI under a standardised institutional non-MR-conditional CIED protocol (Class IIa in 2017 HRS Consensus & 2021 ESC Guidelines): verify absence of abandoned/fractured/epicardial leads, reprogramme ICD tachyarrhythmia therapies OFF and pacing mode to non-tracking/inhibited ODO/DDI (or asynchronous DOO/VOO ONLY if pacing-dependent), maintain continuous ECG and pulse oximetry monitoring with external defibrillator and trained personnel present throughout the scan, and immediately re-interrogate and restore original ICD programming post-MRI',
      'Place a clinical magnet over the ICD generator during the MRI scan inside the bore instead of electronic reprogramming',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Historically, non-MR-conditional ("legacy") pacemakers and ICDs were treated as absolute MRI contraindications. However, large prospective registries (MagnaSafe, Johns Hopkins) and the 2017 HRS Expert Consensus / 2021 ESC Pacing Guidelines established that 1.5 T MRI is SAFE (Class IIa, Level B-NR) in patients with intact non-MR-conditional transvenous pacemakers and ICDs provided a strict institutional protocol is followed: (1) Confirm NO fractured, epicardial, or abandoned leads (which act as RF heating antennas and carry much higher risk); (2) Pre-MRI device interrogation verifying normal battery/impedances; (3) Programming: disable ICD antitachycardia therapies (ATP/shocks OFF — magnetic fields can trigger false EMI shocks or inhibit capacitor charging!), and set pacing to asynchronous DOO/VOO if pacing-dependent vs inhibited ODO/DDI/VVI (or pacing OFF) if NOT pacing-dependent; (4) Continuous ECG + pulse oximetry monitoring with external defibrillator/resuscitation team immediately available; (5) Mandatory immediate post-MRI interrogation to restore original settings and confirm stable thresholds/impedances.',
    incorrectOptionExplanations: {
      '0': 'Intact legacy non-MR-conditional transvenous CIEDs are NO LONGER an absolute contraindication to 1.5 T MRI when scanned under a formal institutional protocol (MagnaSafe; HRS 2017 Class IIa).',
      '1': 'Scanning an ICD without turning tachyarrhythmia detection/therapies OFF risks inappropriate shocks from RF/gradient electromagnetic interference or power-on reset — even during a brain MRI.',
      '2': 'Lead extraction of a 7-year-old ICD system carries substantial risk of fatal vascular tear (~1–2% major complication risk) and is completely unnecessary to perform a safe protocolised 1.5 T MRI.',
      '4': 'NEVER bring a loose ferromagnetic clinical magnet into the MRI bore — it becomes a lethal projectile inside the 1.5 T magnetic field!',
    },
    pathophysiology:
      'MRI radiofrequency (RF) pulses can induce lead-tip heating (especially in capped/abandoned or epicardial leads lacking blood-flow cooling), while pulsed magnetic gradients can cause oversensing (inhibiting pacing in dependent patients or triggering false ICD shocks).',
    clinicalReasoning:
      'Check the 4 pillars of safe CIED-MRI: (1) Leads intact & transvenous >6 weeks old? (Beware abandoned/fractured/epicardial leads!); (2) ICD tachy therapies -> OFF; (3) Pacing-dependent -> Asynchronous (DOO/VOO); NOT pacing-dependent -> Inhibited/Off (DDI/VVI/ODO); (4) Continuous ECG/SpO2 + external defib + mandatory immediate post-MRI re-programming!',
    clinicalManagementImplications:
      'Coordinate cardiology EP nurse/device specialist and MRI physics/radiology seamlessly so vital neurological or oncological MRI diagnoses are never unnecessarily denied to CIED patients.',
    examinationPearl:
      'Legacy non-MR-conditional CIED + 1.5 T MRI = SAFE (Class IIa, HRS 2017 / MagnaSafe) if NO abandoned/fractured/epicardial leads! Pre-scan: ICD tachy OFF; Pacing-dependent -> DOO/VOO; Non-dependent -> ODO/DDI; Continuous monitoring + immediate post-scan restore!',
    commonExaminationTrap:
      'Refusing a medically essential MRI solely because a transvenous ICD is legacy/mixed-vendor, or failing to turn ICD tachyarrhythmia therapies OFF before scanning.',
    guidelineIds: [
      { id: 'hrs-2017-cied-mri-consensus', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0170',
    batchId: 'phase-7a-batch-04',
    title: 'Surgical mitral valve repair triggers in asymptomatic severe primary mitral regurgitation',
    category: 'Valvular heart disease',
    subcategory: 'Primary (degenerative) mitral regurgitation — surgical timing thresholds',
    learningObjective: 'Apply Class I echocardiographic LV dysfunction/dilatation thresholds (LVEF <=60% or LVESD >=40 mm) and Class IIa early repair criteria in asymptomatic severe primary mitral regurgitation.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old asymptomatic man undergoing routine annual echocardiography for severe myxomatous mitral regurgitation.',
    medicalHistory: 'Posterior P2 mitral leaflet prolapse with chordal rupture followed for 4 years. Plays 18 holes of golf twice weekly with zero dyspnoea or fatigue (confirmed normal exercise tolerance on treadmill test). Normal sinus rhythm.',
    clinicalExamination: 'BP 124/76 mmHg, HR 64 bpm regular, grade 4/6 apical pansystolic murmur radiating to the axilla, no heart failure signs.',
    clinicalVignette:
      'A 58-year-old completely asymptomatic man with severe primary degenerative mitral regurgitation (posterior P2 flail leaflet, EROA 0.48 cm^2, regurgitant volume 74 mL) undergoes surveillance echocardiography. Over the past 12 months, his LVEF has declined from 66% to 58% and his left ventricular end-systolic diameter (LVESD) has increased from 36 mm to 42 mm. Coronary CT angiography shows normal coronary arteries, and a high-volume Heart Valve Centre estimates a >95% likelihood of durable surgical mitral valve repair. What is the Class I recommended management under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines?',
    investigations: [
      { label: 'Serial TTE quantification', value: 'Severe primary MR (P2 flail, EROA 0.48 cm^2, RVol 74 mL); LVEF dropped 66% -> 58% (<=60%), LVESD rose 36 -> 42 mm (>=40 mm)', abnormal: true },
      { label: 'Rhythm & coronary status', value: 'Normal sinus rhythm; normal coronary CT angiography', abnormal: false },
    ],
    options: [
      'Continue watchful waiting with annual echocardiography until LVEF falls below 50% or overt NYHA class II dyspnoea develops',
      'Start high-dose ramipril and bisoprolol to reverse posterior leaflet flail and prevent progressive LV dilatation',
      'Perform transcatheter edge-to-edge repair (M-TEER) as Class I first-line over surgical repair despite low surgical risk',
      'Implant a mechanical mitral valve replacement directly rather than attempting surgical leaflet repair to avoid future recurrence',
      'Refer for surgical mitral valve REPAIR (Class I, Level B in both ESC/EACTS and ACC/AHA VHD Guidelines) because asymptomatic severe primary MR has crossed BOTH Class I ventricular thresholds (LVEF <=60% and LVESD >=40 mm), where valve repair is strongly preferred over replacement',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Because severe mitral regurgitation offloads the left ventricle into the low-pressure left atrium, a "normal-looking" LVEF of 58% ALREADY represents overt left ventricular systolic dysfunction in severe primary MR! Waiting until LVEF drops below 50% results in irreversible post-operative LV failure and excess mortality. Therefore, BOTH ESC/EACTS (2025) and ACC/AHA (2020) Valvular Heart Disease Guidelines mandate Class I, Level B surgical mitral valve intervention (with mitral valve REPAIR strongly preferred over replacement — Class I — especially for isolated posterior P2 flail!) in ASYMPTOMATIC severe primary MR as soon as: (1) LVEF <=60% OR (2) LVESD >=40 mm! Even BEFORE crossing LVEF <=60% / LVESD >=40 mm, early surgical repair at an experienced Heart Valve Centre (>95% repair probability, <1% mortality) is Class IIa when new-onset AF, resting PASP >50 mmHg, or severe LA dilatation (>=60 mL/m^2 or >=55 mm) is present — or with flail leaflet in low-risk patients.',
    incorrectOptionExplanations: {
      '0': 'The LVEF cut-off in primary MR is <=60% (NOT <=50% as in AS/AR!) because unloading into the LA masks contractile dysfunction; waiting to LVEF <50% causes irreversible post-op LV impairment.',
      '1': 'Vasodilators/ACE inhibitors do NOT delay progression or reduce surgical need in normotensive chronic primary degenerative MR.',
      '2': 'In low-surgical-risk primary MR with durable repair anatomy (P2 flail), surgical mitral valve REPAIR is Class I superior; M-TEER is reserved for symptomatic severe primary MR at prohibitive/high surgical risk (Class IIa/IIb).',
      '3': 'Surgical mitral valve REPAIR preserves the subvalvular apparatus, avoids prosthetic anticoagulation/degeneration, and yields markedly superior survival compared with replacement (Class I preferred whenever feasible).',
    },
    pathophysiology:
      'Regurgitant ejection into the compliant low-pressure left atrium lowers LV systolic afterload and artificially inflates calculated LVEF; hence LVEF <=60% or LVESD >=40 mm signifies early intrinsic myocardial contractile failure.',
    clinicalReasoning:
      'Contrast the exact asymptomatic Class I LV thresholds across the 3 big regurgitant/stenotic valves: (1) Severe Primary MR -> LVEF <=60% OR LVESD >=40 mm ("60 / 40 rule" -> Surgical REPAIR!); (2) Severe Chronic AR -> LVEF <=50% (ACC <=55%) OR LVESD >50 mm (>25 mm/m^2) ("50 / 50 rule"); (3) Severe AS -> LVEF <50% (Class I) / <55% (Class IIa).',
    clinicalManagementImplications:
      'Refer directly to a dedicated Heart Valve Centre with proven >95% degenerative mitral repair durability and low operative mortality (<1%).',
    examinationPearl:
      'Asymptomatic severe PRIMARY MR Class I surgical REPAIR triggers: "60 / 40 rule" -> LVEF <=60% OR LVESD >=40 mm! (Never wait for LVEF <50%, and REPAIR always beats replacement for P2 flail!)',
    commonExaminationTrap:
      'Applying the 50% LVEF threshold (used for AS/AR) to severe primary MR and wrongly deferring surgery at LVEF 58% and LVESD 42 mm.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0171',
    batchId: 'phase-7a-batch-04',
    title: 'Surgical aortic valve replacement thresholds in asymptomatic severe chronic aortic regurgitation',
    category: 'Valvular heart disease',
    subcategory: 'Chronic aortic regurgitation — LV end-systolic dimension and LVEF triggers',
    learningObjective: 'Apply ESC/EACTS and ACC/AHA Class I surgical thresholds for asymptomatic severe chronic aortic regurgitation (LVEF <=50%/<=55% or LVESD >50 mm / >25 mm/m^2) and recognise the distinction from aortic root aneurysm thresholds.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '49-year-old asymptomatic man followed for severe chronic aortic regurgitation due to a congenital bicuspid aortic valve.',
    medicalHistory: 'Active marathon cyclist, completely asymptomatic (NYHA class I). BSA 1.88 m^2. No hypertension; ascending aorta diameter 41 mm (normal/mildly dilated).',
    clinicalExamination: 'BP 142/52 mmHg (wide pulse pressure 90 mmHg), bounding water-hammer pulse, displaced hyperdynamic apex beat, grade 3/6 decrescendo early diastolic murmur along the left sternal border.',
    clinicalVignette:
      'A 49-year-old asymptomatic man (BSA 1.88 m^2) with a bicuspid aortic valve and severe chronic aortic regurgitation (holodiastolic flow reversal in the descending thoracic aorta, vena contracta 7.5 mm, regurgitant fraction 58%, ascending aorta 41 mm) attends annual surveillance. His transthoracic echocardiogram shows LVEF 56% (down from 63% two years ago), LV end-diastolic diameter (LVEDD) 68 mm, and LV end-systolic diameter (LVESD) 52 mm (indexed LVESD = 27.7 mm/m^2, confirmed on cardiac MRI). What is the most appropriate management under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines?',
    investigations: [
      { label: 'TTE & CMR confirmation', value: 'Severe chronic AR (holodiastolic descending aortic reversal, RF 58%); LVEF 56%, LVESD 52 mm (indexed 27.7 mm/m^2), LVEDD 68 mm, ascending aorta 41 mm', abnormal: true },
      { label: 'Clinical status', value: 'Asymptomatic (NYHA class I), BP 142/52 mmHg, BSA 1.88 m^2', abnormal: false },
    ],
    options: [
      'Refer for surgical aortic valve intervention (AVR or valve-sparing repair at an experienced centre, Class I, Level B) because LVESD exceeds 50 mm AND indexed LVESD exceeds 25 mm/m^2 — even though he remains asymptomatic with LVEF 56%',
      'Defer surgery indefinitely until LVEF drops below 40% or angina/heart failure symptoms emerge',
      'Perform transcatheter aortic valve implantation (TAVI) using a standard balloon-expandable valve as Class I first-line therapy in a 49-year-old with pure non-calcific AR',
      'Prescribe high-dose oral beta-blockers to prolong diastole and reduce aortic regurgitant volume',
      'Perform isolated ascending aortic root replacement while leaving the regurgitant bicuspid valve untouched because ascending aorta is 41 mm',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Chronic severe aortic regurgitation imposes COMBINED volume AND pressure overload on the left ventricle, allowing patients to remain completely asymptomatic for years while eccentric LV dilatation silently progresses toward irreversible systolic failure. Under the 2025 ESC/EACTS VHD Guidelines, surgery is Class I, Level B in ASYMPTOMATIC severe AR when: (1) LVEF <=50% (2020 ACC/AHA uses <=55%) OR (2) LVESD >50 mm OR indexed LVESD >25 mm/m^2 BSA (particularly crucial in smaller-stature patients, and increasingly moving toward >20–22 mm/m^2 as Class IIa in low-risk patients!). Here, BOTH absolute LVESD (52 mm > 50 mm) AND indexed LVESD (27.7 mm/m^2 > 25 mm/m^2) have crossed the Class I threshold, mandating surgical intervention (AVR or expert bicuspid aortic valve repair). Note also: standard TAVI is NOT Class I for pure non-calcific native AR in a young operable 49-year-old due to lack of annular calcification for anchoring (valve embolisation/PVL risk), and beta-blockers prolong diastole and WORSEN regurgitant volume per beat in severe AR!',
    incorrectOptionExplanations: {
      '1': 'Waiting for LVEF <40% or overt symptoms leads to persistent post-operative LV dysfunction and markedly reduced long-term survival.',
      '2': 'Pure non-calcific bicuspid AR in a 49-year-old operable patient is a surgical indication (AVR/repair); non-dedicated TAVI valves risk migration and severe paravalvular leak due to absent annular calcification.',
      '3': 'Beta-blockers slow heart rate, PROLONGING diastole — the phase during which aortic regurgitation occurs — thereby increasing regurgitant volume per beat (avoid routine beta-blockers in pure severe AR unless Marfan/aortic dissection or other compelling indication).',
      '4': 'An ascending aorta of 41 mm does not meet the bicuspid surgical threshold (>=50–55 mm, or >=45 mm if already undergoing AVR), and leaving severe AR untreated violates Class I LVESD triggers.',
    },
    pathophysiology:
      'Diastolic regurgitant reflux elevates LV end-diastolic volume while high systolic stroke volume drives wide pulse pressure (systolic hypertension), creating combined eccentric volume and pressure overload that eventually exhausts myocardial preload reserve as LVESD crosses 50 mm (25 mm/m^2).',
    clinicalReasoning:
      'Memorise the Severe Chronic AR "50 / 50 / 25" Class I rule: Asymptomatic severe AR -> operate when LVEF <=50% (ACC <=55%) OR LVESD >50 mm OR LVESDi >25 mm/m^2 (Class IIa emerging at >20 mm/m^2 / LVEF <=55% in low risk)! Also avoid beta-blockers in pure severe AR (prolongs diastolic regurgitation!).',
    clinicalManagementImplications:
      'Verify LV dimensions on CMR when echo borders are borderline, discuss mechanical vs bioprosthetic vs Ross/valve-repair options with this 49-year-old at a Heart Valve Centre, and check if ascending aorta warrants concurrent intervention (threshold >=45 mm during primary AVR for bicuspid valve).',
    examinationPearl:
      'Asymptomatic severe chronic AR Class I surgery: LVEF <=50% (ACC <=55%) OR LVESD >50 mm OR LVESDi >25 mm/m^2! Avoid beta-blockers in pure AR (prolongs diastole -> more regurgitation!), and standard TAVI is unsuitable for operable non-calcific AR!',
    commonExaminationTrap:
      'Deferring surgery because LVEF is 56% while overlooking LVESD >50 mm / LVESDi >25 mm/m^2, or prescribing beta-blockers to "unload" chronic AR.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['echo', 'cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0172',
    batchId: 'phase-7a-batch-04',
    title: 'Transcatheter tricuspid edge-to-edge repair (TRILUMINATE) and pre-procedural haemodynamic screening',
    category: 'Valvular heart disease',
    subcategory: 'Tricuspid regurgitation — T-TEER evidence and right heart catheterisation workup',
    learningObjective: 'Interpret TRILUMINATE Pivotal outcomes (safe TR reduction and KCCQ quality-of-life improvement) and mandate pre-procedural right heart catheterisation to exclude severe pre-capillary pulmonary hypertension.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '77-year-old woman with severe symptomatic functional tricuspid regurgitation and persistent leg oedema/ascites despite high-dose loop diuretics.',
    medicalHistory: 'Long-standing persistent atrial fibrillation with biatrial enlargement (atrial functional TR), normal LVEF (60%), no left-sided valve disease, high surgical risk (TRI-SCORE 6, frailty). Evaluated by the Heart Team for tricuspid transcatheter edge-to-edge repair (T-TEER).',
    clinicalExamination: 'BP 122/74 mmHg, HR 72 bpm irregularly irregular, giant V waves in JVP, pulsatile hepatomegaly, persistent bilateral lower-limb oedema despite bumetanide 2 mg twice daily.',
    clinicalVignette:
      'A 77-year-old frail woman with severe atrial functional tricuspid regurgitation (massive TR, vena contracta 11 mm, normal LVEF 60%, preserved RV systolic function, no significant left-sided valve disease) remains severely symptomatic (KCCQ 44, refractory oedema and fatigue) despite optimised diuretic therapy. She is high risk for isolated tricuspid surgery and is evaluated by the Heart Valve Team for tricuspid transcatheter edge-to-edge repair (T-TEER). Based on the TRILUMINATE Pivotal trial and the 2025 ESC/EACTS VHD Guidelines, what is the mandatory invasive pre-procedural exclusion test and the true evidence-based clinical expectation of T-TEER?',
    investigations: [
      { label: 'TTE & TOE anatomy', value: 'Massive atrial functional TR (VC 11 mm, coaptation gap 6 mm, central jet), LVEF 60%, preserved RV function, no left-sided valve disease', abnormal: true },
      { label: 'Surgical risk & diuretic therapy', value: 'High isolated surgical risk (frail, TRI-SCORE 6); persistent symptoms on high-dose loop diuretic + MRA', abnormal: true },
    ],
    options: [
      'Skip right heart catheterisation because Doppler TR Vmax accurately measures pulmonary vascular resistance in massive tricuspid regurgitation, and counsel that TRILUMINATE proved a 40% reduction in 1-year all-cause mortality',
      'Perform mandatory pre-procedural right heart catheterisation to rule out severe pre-capillary pulmonary hypertension (e.g., PASP >=70 mmHg or PVR >5 Wood units, where closing TR can precipitate acute RV failure); if haemodynamics and leaflet anatomy are suitable, T-TEER is very safe, reliably reduces TR to <=moderate in ~85–87% of patients, and significantly improves KCCQ quality of life (TRILUMINATE Pivotal win ratio 1.48), though 1-year all-cause mortality and HF hospitalisation did NOT differ significantly from medical therapy',
      'Proceed directly to emergency isolated surgical tricuspid valve replacement because isolated surgical TVR has <1% operative mortality in frail elderly patients',
      'Implant a transvenous right ventricular pacemaker lead across the tricuspid valve to stent the leaflets closed',
      'Withhold diuretics and start bosentan and epoprostenol empirically for atrial functional TR',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Isolated severe tricuspid regurgitation carries dismal quality of life and high operative mortality (~8–10%+) for isolated surgery in frail elderly patients. The landmark TRILUMINATE Pivotal randomised trial (n = 350; severe symptomatic TR at intermediate/high surgical risk) established that tricuspid transcatheter edge-to-edge repair (T-TEER, TriClip) met its hierarchical primary composite endpoint (win ratio 1.48, p = 0.02) driven overwhelmingly by a large, durable improvement in Kansas City Cardiomyopathy Questionnaire (KCCQ) quality of life (+12.3 vs +0.6 points, tightly linked to achieving <=moderate TR in 87% of treated patients) with an outstanding 30-day safety profile (98.3% free of major adverse events) — while 1-year all-cause mortality and HF hospitalisation did NOT differ between groups! Crucially, before ANY tricuspid intervention (surgical or transcatheter), RIGHT HEART CATHETERISATION IS MANDATORY (Class I) because in torrential/massive TR, rapid pressure equalisation between RV and RA causes Doppler TR Vmax to severely UNDERESTIMATE true pulmonary artery pressure! Excluding severe pre-capillary PH (sPAP >=70 mmHg / PVR >5 WU) prevents precipitating fatal acute RV afterload mismatch upon abolishing the regurgitant "pop-off" leak.',
    incorrectOptionExplanations: {
      '0': 'In massive/torrential TR, laminarised RV-RA pressure equalisation makes Doppler TR Vmax falsely LOW (underestimating true PA pressures!), so RHC is mandatory; and TRILUMINATE did NOT show a 1-year mortality reduction (its win ratio was driven by KCCQ QoL improvement).',
      '2': 'Isolated tricuspid surgery in frail elderly patients with advanced TRI-SCORE carries high perioperative mortality (~8–15%), making Heart Team evaluation for transcatheter therapy (T-TEER / TTVR) preferable.',
      '3': 'Crossing the tricuspid valve with a pacing lead actually CAUSES or WORSENS tricuspid regurgitation (CIED-related TR).',
      '4': 'PAH vasodilators are ineffective and potentially harmful in atrial functional TR without proven Group 1 PAH.',
    },
    pathophysiology:
      'Long-standing atrial fibrillation dilates the right atrium and tricuspid annulus (atrial functional TR), causing severe venous congestion, hepatic/renal dysfunction, and low forward cardiac output; T-TEER restores leaflet coaptation and reduces regurgitant volume without open cardiopulmonary bypass.',
    clinicalReasoning:
      'Remember two exam gems for severe TR: (1) ALWAYS do Right Heart Catheterisation before TV intervention — Doppler TR Vmax UNDERESTIMATES PA pressure in massive/torrential TR (rapid RV-RA equalisation!), and severe fixed pre-capillary PH (PVR >5 WU) contraindicates TR closure! (2) TRILUMINATE Pivotal = Safe + 87% <=moderate TR + big KCCQ QoL win (WR 1.48), NO 1-year mortality difference!',
    clinicalManagementImplications:
      'Optimise volume status pre-procedure (shrinking the coaptation gap improves T-TEER clip graspability!), verify absence of severe pre-capillary PH on RHC, and confirm favourable septal-anterior leaflet anatomy on 3D TOE.',
    examinationPearl:
      'TRILUMINATE Pivotal (T-TEER): Very safe + cuts TR <=moderate (87%) + big KCCQ QoL gain (win ratio 1.48), NO 1-yr mortality difference! MANDATORY pre-procedure RHC because Doppler TR Vmax FALSELY UNDERESTIMATES PA pressure in massive/torrential TR!',
    commonExaminationTrap:
      'Trusting a low Doppler TR Vmax to exclude pulmonary hypertension in torrential TR, or claiming TRILUMINATE proved a 1-year mortality reduction.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'ase-2025-right-heart-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-triluminate'],
    relatedModuleLinks: ['echo', 'haemodynamics', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0173',
    batchId: 'phase-7a-batch-04',
    title: 'Low-dose dobutamine stress echocardiography in classical low-flow low-gradient aortic stenosis',
    category: 'Valvular heart disease',
    subcategory: 'Low-flow, low-gradient aortic stenosis — true severe vs pseudo-severe vs no reserve',
    learningObjective: 'Interpret low-dose dobutamine stress echocardiography in classical LFLG-AS (LVEF <40%) to distinguish true severe AS, pseudo-severe AS, and lack of contractile reserve requiring CT aortic valve calcium scoring.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '73-year-old man with NYHA class III heart failure, LVEF 30%, and discordant low-gradient aortic valve haemodynamics.',
    medicalHistory: 'Prior inferior MI 8 years ago, HFrEF on GDMT. Resting TTE demonstrates calcified aortic valve with continuity-equation AVA 0.78 cm^2, peak velocity 3.0 m/s, mean gradient 22 mmHg, and stroke volume index 26 mL/m^2.',
    clinicalExamination: 'BP 110/70 mmHg, HR 72 bpm, soft grade 2/6 ejection systolic murmur, bibasal lung crackles.',
    clinicalVignette:
      'A 73-year-old man with symptomatic HFrEF (LVEF 30%, stroke volume index 26 mL/m^2) has a calcified aortic valve with resting AVA 0.78 cm^2, peak velocity 3.0 m/s, and mean gradient 22 mmHg (classical low-flow, low-gradient aortic stenosis). Low-dose dobutamine stress echocardiography (up to 20 mcg/kg/min) is performed: stroke volume rises by ONLY 9% (from 48 to 52 mL), LVEF rises minimally from 30% to 32%, AVA remains 0.80 cm^2, and peak aortic velocity reaches 3.3 m/s (mean gradient 26 mmHg). Under the ASE/EACVI Aortic Stenosis Guidelines and 2025 ESC/EACTS VHD Guidelines, how is this DSE result classified, and what is the most appropriate next diagnostic step?',
    investigations: [
      { label: 'Baseline TTE (classical LFLG-AS)', value: 'LVEF 30%, SVI 26 mL/m^2, AVA 0.78 cm^2, Vmax 3.0 m/s, mean gradient 22 mmHg', abnormal: true },
      { label: 'Low-dose DSE (20 mcg/kg/min)', value: 'Stroke volume rose only +9% (<20% = absent flow/contractile reserve); AVA 0.80 cm^2, Vmax 3.3 m/s, MG 26 mmHg', abnormal: true },
    ],
    options: [
      'Pseudo-severe aortic stenosis definitively confirmed; exclude aortic valve replacement and treat solely with heart failure medications',
      'True severe aortic stenosis definitively excluded because mean gradient failed to reach >=40 mmHg on dobutamine',
      'Indeterminate DSE due to ABSENCE of left ventricular flow/contractile reserve (stroke volume rise <20%); perform non-contrast ECG-gated cardiac CT aortic valve calcium (AVC) scoring (severe AS very likely if >=2,000 Agatston units in men or >=1,200 AU in women) to confirm true severe calcific AS and guide Heart Team consideration of TAVI/SAVR (absence of contractile reserve increases operative risk but does NOT preclude benefit from TAVI!)',
      'Escalate dobutamine to 60 mcg/kg/min plus atropine until heart rate exceeds 160 bpm to force the mean gradient above 40 mmHg',
      'Proceed directly to emergency balloon aortic valvuloplasty without CT calcium scoring because DSE has zero utility in LFLG-AS',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In classical low-flow, low-gradient AS (LVEF <40–50%, AVA <=1.0 cm^2, MG <40 mmHg, SVI <=35 mL/m^2), low-dose dobutamine stress echocardiography (max 20 mcg/kg/min — NEVER high-dose ischaemia protocol!) yields THREE possible outcomes: (1) TRUE SEVERE AS = contractile/flow reserve present (SV rises >=20%) AND AVA stays <=1.0 cm^2 while Vmax rises >=4.0 m/s / MG >=40 mmHg -> Class I AVR/TAVI; (2) PSEUDO-SEVERE AS = flow reserve present (SV rises >=20%) AND valve opens up so AVA increases >1.0 cm^2 with MG staying <40 mmHg -> primary cardiomyopathy, manage with HF GDMT (NOT AVR); (3) ABSENT FLOW/CONTRACTILE RESERVE = stroke volume increases <20% -> DSE CANNOT distinguish true from pseudo-severe AS! In this indeterminate scenario, non-contrast CT Aortic Valve Calcium (AVC) scoring is Class I/IIa recommended to quantify anatomic stenosis severity directly (likely severe: men >=2,000 AU, women >=1,200 AU; very likely severe: men >=3,000 AU, women >=1,600 AU). Crucially, although absent flow reserve increases surgical mortality, TOPAS-TAVI proved these patients STILL derive substantial survival and LVEF benefit from TAVI!',
    incorrectOptionExplanations: {
      '0': 'Pseudo-severe AS requires stroke volume augmentation (>=20%) demonstrating that the valve leaflets actually open to AVA >1.0 cm^2 — here stroke volume failed to rise (+9%), so stenosis severity remains unassessed without CT calcium scoring.',
      '1': 'Mean gradient failed to hit 40 mmHg ONLY because stroke volume did not increase (+9%); true severe AS is NOT excluded.',
      '3': 'Aortic stenosis DSE is strictly LOW-DOSE (5 -> 10 -> 15 -> max 20 mcg/kg/min without atropine); pushing high doses to HR 160 bpm provokes lethal ischaemia, arrhythmia, and haemodynamic collapse.',
      '4': 'CT AVC scoring is rapid, non-invasive, flow-independent, and directly answers whether true severe calcific AS exists before invasive intervention.',
    },
    pathophysiology:
      'Because transvalvular pressure gradient varies with the square of flow, a severely failing LV generates low gradients even across a rigid calcific orifice; when inotropic reserve is exhausted (<20% SV rise), flow-independent CT quantification of leaflet calcium burden resolves anatomical severity.',
    clinicalReasoning:
      'Map all 3 outcomes of Low-Dose DSE (max 20 mcg/kg/min) in classical LFLG-AS: (1) SV +>=20%, AVA <=1.0, MG >=40 -> True Severe AS (Class I AVR/TAVI); (2) SV +>=20%, AVA >1.0, MG <40 -> Pseudo-severe AS (GDMT); (3) SV <+20% (NO flow reserve!) -> Get CT Aortic Valve Calcium score (Men >=2,000 / Women >=1,200 AU) -> if severe, TAVI still improves survival!',
    clinicalManagementImplications:
      'Order non-contrast ECG-gated CT AVC scoring (and TAVI-planning CT angiogram if severe) and present to the multidisciplinary Heart Team favouring transfemoral TAVI over high-risk SAVR if true severe calcific AS is confirmed.',
    examinationPearl:
      'Classical LFLG-AS low-dose DSE (max 20 mcg/kg/min): SV <+20% = NO flow reserve (indeterminate!) -> order CT Aortic Valve Calcium score (Men >=2,000 / Women >=1,200 AU); absence of reserve does NOT preclude TAVI benefit!',
    commonExaminationTrap:
      'Misdiagnosing lack of contractile reserve (SV +9%, MG 26 mmHg) as pseudo-severe AS and wrongly withholding CT calcium scoring and life-saving TAVI.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-2020-stress-echo', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0174',
    batchId: 'phase-7a-batch-04',
    title: 'Pitfalls of PISA quantification and multiparametric grading in eccentric late-systolic mitral regurgitation',
    category: 'Echocardiography principles',
    subcategory: 'Native mitral regurgitation — PISA assumptions, Coanda effect, and holosystolic vs late-systolic pitfalls',
    learningObjective: 'Recognise how single-frame PISA overestimates non-holosystolic late-systolic mitral valve prolapse regurgitation and how the Coanda effect underestimates eccentric wall-hugging jets, requiring multiparametric integrative grading.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '46-year-old woman referred for mitral valve surgery after an outside echocardiogram reported "severe MR with EROA 0.45 cm^2".',
    medicalHistory: 'Completely asymptomatic, normal exercise tolerance, mitral valve prolapse noted 10 years ago. Outside echo measured a single late-systolic PISA radius yielding EROA 0.45 cm^2.',
    clinicalExamination: 'BP 116/70 mmHg, HR 66 bpm, mid-systolic click followed by a soft late-systolic murmur (not holosystolic).',
    clinicalVignette:
      'A 46-year-old asymptomatic woman with bileaflet mitral valve prolapse is referred for surgery after an outside report calculated a PISA EROA of 0.45 cm^2 ("severe MR"). On careful review of her repeat transthoracic echocardiogram, continuous-wave Doppler and colour M-mode show that regurgitation occurs ONLY during the final 30% of systole (strictly late-systolic MR, completely absent in early and mid-systole). The left atrium is normal in size (LAVI 24 mL/m^2), the left ventricle is completely normal (LVEDD 45 mm, LVEF 62%), mitral inflow shows an A-wave dominant pattern (E velocity 0.65 m/s), pulmonary venous Doppler shows normal systolic predominance (S > D), and volumetric/CMR regurgitant volume is only 24 mL (regurgitant fraction 26%). Why did single-frame PISA misclassify her MR as severe, and what is the true severity?',
    investigations: [
      { label: 'Doppler timing & single-frame PISA', value: 'Strictly late-systolic MR (last 30% of systole only); instantaneous late-systolic PISA EROA 0.45 cm^2', abnormal: true },
      { label: 'Chamber remodelling & volumetric MR', value: 'Normal LA (LAVI 24 mL/m^2), normal LV (LVEDD 45 mm), mitral E 0.65 m/s (E<A), normal pulmonary vein S>D, CMR RVol 24 mL (RF 26%)', abnormal: false },
    ],
    options: [
      'The MR is genuinely severe because any instantaneous PISA EROA >=0.40 cm^2 automatically overrides normal LA/LV size, pulmonary vein flow, and CMR regurgitant volume',
      'Single-frame PISA always UNDERESTIMATES non-holosystolic late-systolic mitral regurgitation, meaning her true MR is torrential',
      'The normal E-wave velocity (0.65 m/s) and normal pulmonary vein S>D pattern are classic markers of severe chronic primary MR',
      'Standard single-frame PISA assumes a fixed holosystolic orifice and multiplies instantaneous peak EROA by the full holosystolic MR VTI — thereby severely OVERESTIMATING regurgitant volume in strictly late-systolic MVP; integrating normal chamber dimensions, normal pulmonary vein S>D, E<A inflow, and volumetric/CMR RVol 24 mL (RF 26%) confirms only MILD-TO-MODERATE MR requiring conservative surveillance rather than valve surgery',
      'Colour Doppler jet area alone should replace volumetric and CMR assessment for eccentric mitral regurgitation jets',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Per the 2017 ASE Guidelines for Noninvasive Evaluation of Native Valvular Regurgitation, NO single echocardiographic parameter should grade MR in isolation — especially PISA! Single-frame PISA relies on geometric and temporal assumptions that break down in two high-yield ways: (1) Non-holosystolic (strictly mid-to-late systolic) MR in mitral valve prolapse: measuring the peak instantaneous late-systolic PISA radius produces a large apparent EROA (>=0.40 cm^2), yet because regurgitation lasts only a fraction of systole, total regurgitant volume (24 mL) and regurgitant fraction (26%) are only MILD-TO-MODERATE — completely consistent with normal LA/LV size, normal mitral E velocity (<1.2 m/s, E<A), and normal systolic-dominant pulmonary vein flow (S > D, whereas severe MR causes systolic blunting or reversal)! (2) Conversely, eccentric wall-hugging jets adhere to the LA wall (Coanda effect), making colour jet area visually appear ~40% SMALLER than a central jet of identical volume (underestimating severity if relying on colour area!). When echo markers are discordant, cardiac MRI volumetric quantification (RVol >=60 mL, RF >=50% for severe) is the ideal tie-breaker.',
    incorrectOptionExplanations: {
      '0': 'Severe chronic primary MR virtually NEVER coexists with a completely normal LA (24 mL/m^2), normal LV (45 mm), low E velocity (0.65 m/s), normal PV S>D, and CMR RVol 24 mL; relying blindly on a single late-systolic PISA frame causes unnecessary valve surgery!',
      '1': 'Single-frame peak PISA markedly OVERESTIMATES (never underestimates) strictly late-systolic MR because the orifice is closed during early/mid systole.',
      '2': 'Severe MR produces high transmitral E-wave dominance (>1.2–1.5 m/s) and systolic blunting or systolic flow REVERSAL in the pulmonary veins (S < D or reversed S).',
      '4': 'Colour jet area is notoriously unreliable — especially for eccentric wall-hugging jets where the Coanda effect artificially shrinks visual colour area by up to 40%.',
    },
    pathophysiology:
      'In mild-to-moderate mitral valve prolapse, leaflet coaptation remains competent during early systole and separates only as LV cavity shrinks in late systole; thus brief late-systolic orifice opening transfers a small total regurgitant volume insufficient to drive LA/LV volume overload.',
    clinicalReasoning:
      'Always cross-check MR severity multiparametrically against the physiological "footprint" of severe chronic MR: (1) Dilated LA & LV? (2) Mitral inflow E-dominant (>1.2 m/s)? (3) Pulmonary vein systolic blunting/reversal? (4) Holosystolic on colour M-mode/CW? If late-systolic only -> single-frame PISA OVERESTIMATES MR (use RVol/RF or CMR!). If eccentric wall-hugging jet -> colour area UNDERESTIMATES MR (Coanda effect!).',
    clinicalManagementImplications:
      'Cancel unnecessary mitral valve surgery, reassure the patient, and arrange routine periodic clinical and echocardiographic surveillance.',
    examinationPearl:
      'MR echo pitfalls (ASE 2017): Strictly LATE-SYSTOLIC MVP -> single-frame PISA OVERESTIMATES MR (check colour M-mode, LA/LV size, PV S>D, and CMR RVol/RF)! Eccentric wall-hugging jet -> colour area UNDERESTIMATES MR (Coanda effect)!',
    commonExaminationTrap:
      'Referring an asymptomatic patient with strictly late-systolic MVP for valve surgery based solely on a single-frame PISA EROA >=0.40 cm^2 despite normal LA/LV size and low regurgitant volume.',
    guidelineIds: [
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0175',
    batchId: 'phase-7a-batch-04',
    title: 'Global longitudinal strain (GLS) relative decline threshold and vendor standardisation in surveillance',
    category: 'Echocardiography principles',
    subcategory: 'Speckle-tracking deformation imaging — GLS reproducibility and cardiotoxicity',
    learningObjective: 'Calculate relative percentage decline in global longitudinal strain (GLS), apply the >15% relative reduction threshold for subclinical myocardial dysfunction, and enforce consistent vendor-platform serial tracking.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '51-year-old woman undergoing serial echocardiographic surveillance during adjuvant anthracycline plus trastuzumab therapy for HER2-positive breast cancer.',
    medicalHistory: 'Completed epirubicin-cyclophosphamide and 3 months of trastuzumab. Completely asymptomatic (NYHA class I), BP 122/74 mmHg, normal baseline cardiac function (LVEF 62%, GLS -21.0%).',
    clinicalExamination: 'BP 122/74 mmHg, HR 72 bpm regular, normal heart sounds, clear lung fields.',
    clinicalVignette:
      'A 51-year-old asymptomatic woman receiving HER2-targeted therapy after anthracyclines undergoes 3-month surveillance echocardiography on the SAME ultrasound vendor platform as her baseline study. Her baseline study showed 3D LVEF 62% and global longitudinal strain (GLS) -21.0%. Today her 3D LVEF remains normal at 57%, her hs-cTnI has risen modestly above the 99th percentile, and her GLS is now -17.0%. Calculate the relative percentage change in GLS and determine the clinical classification and management under the 2022 ESC Cardio-Oncology Guidelines and EACVI/ASE Strain Standardisation Consensus.',
    investigations: [
      { label: 'Baseline TTE (same vendor platform)', value: '3D LVEF 62%, GLS -21.0%, normal hs-cTnI', abnormal: false },
      { label: '3-month surveillance TTE (same vendor)', value: '3D LVEF 57% (preserved >=50%), GLS -17.0%, mildly elevated hs-cTnI', abnormal: true },
    ],
    options: [
      'The relative GLS change is only -4.0% (absolute difference), which is clinically insignificant and requires no cardioprotective therapy',
      'Because 3D LVEF remains 57% (>=50%), subclinical cancer therapy-related cardiac dysfunction is definitively excluded regardless of GLS',
      'Immediately and permanently discontinue curative HER2-targeted cancer therapy because any GLS worse than -18% is an absolute contraindication to trastuzumab',
      'Switch to a different ultrasound machine vendor on the next visit to verify whether GLS normalises',
      'The relative GLS reduction is 19.0% ([-21.0 - (-17.0)] / -21.0 = 4.0 / 21.0 = 19.0%, exceeding the >15% relative reduction threshold), meeting 2022 ESC criteria for mild asymptomatic cancer therapy-related cardiac dysfunction (CTRCD); CONTINUE curative HER2-targeted therapy without interruption while initiating cardioprotective ACEi/ARB and/or beta-blocker (Class IIa) and performing closer serial LVEF/GLS/biomarker monitoring',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Speckle-tracking Global Longitudinal Strain (GLS) interrogates the vulnerable subendocardial longitudinal fibres and detects subtle myocardial injury WELL BEFORE global radial/circumferential compensation fails and LVEF drops! Crucially, GLS thresholds use RELATIVE percentage decline — NOT absolute percentage-point drop: Relative change = |Baseline GLS - Current GLS| / |Baseline GLS| = |21.0 - 17.0| / 21.0 = 4.0 / 21.0 = 19.0%! Under the 2022 ESC Cardio-Oncology Guidelines, a >15% RELATIVE reduction in GLS from baseline (even while LVEF stays >=50%) — and/or new biomarker rise — defines MILD ASYMPTOMATIC CTRCD. Management (supported by SUCCOUR and ESC 2022): DO NOT unnecessarily interrupt curative trastuzumab for mild asymptomatic CTRCD (LVEF >=50%); instead, CONTINUE anti-HER2 therapy while initiating cardioprotective neurohormonal therapy (ACEi/ARB and/or beta-blocker, Class IIa) and intensifying echo/troponin surveillance! Finally, per the EACVI/ASE Strain Standardisation Task Force, inter-vendor differences in GLS algorithms can shift values by 2–3 percentage points, so serial surveillance MUST ALWAYS be performed on the SAME ultrasound vendor/software platform.',
    incorrectOptionExplanations: {
      '0': '4.0 percentage points is the ABSOLUTE change; the RELATIVE decline is 4.0 / 21.0 = 19.0%, which clearly crosses the >15% relative decline threshold for mild asymptomatic CTRCD.',
      '1': 'The entire diagnostic value of GLS is detecting subclinical myocardial toxicity BEFORE LVEF drops below 50% (mild asymptomatic CTRCD is specifically defined by LVEF >=50% + >15% relative GLS drop and/or biomarker rise).',
      '2': 'Permanently stopping curative HER2 therapy for mild asymptomatic CTRCD (LVEF 57%) worsens oncological survival unnecessarily; therapy is continued with cardioprotection and closer surveillance (interruption is reserved for moderate LVEF 40–49% with >=10% drop or severe LVEF <40% / symptomatic HF).',
      '3': 'Changing ultrasound vendors mid-surveillance introduces systematic inter-vendor bias (2–3% shift) and invalidates serial GLS tracking (EACVI/ASE mandates using the SAME vendor platform).',
    },
    pathophysiology:
      'Longitudinal myofibres reside predominantly in the metabolically demanding subendocardium and suffer oxidative/mitochondrial anthracycline or ErbB2-blockade stress earliest, depressing longitudinal shortening (GLS) while mid-wall circumferential fibres preserve LVEF.',
    clinicalReasoning:
      'Keep 3 high-yield GLS rules razor-sharp: (1) Always compute RELATIVE % change = (|Baseline| - |Current|) / |Baseline| (>15% relative drop = mild asymptomatic CTRCD even when LVEF >=50%!; e.g., -21% -> -17% is 19% relative drop!); (2) Mild asymptomatic CTRCD on HER2 therapy -> CONTINUE cancer drug + start ACEi/ARB &/or beta-blocker + close monitoring; (3) ALWAYS use the SAME vendor/software platform for serial GLS!',
    clinicalManagementImplications:
      'Initiate an ACEi/ARB (e.g., ramipril/candesartan) and/or carvedilol/bisoprolol, continue trastuzumab per cardio-oncology MDT plan, and repeat 3D LVEF + same-vendor GLS in 4–6 weeks.',
    examinationPearl:
      'GLS relative decline formula = (|Baseline| - |Current|) / |Baseline|! >15% relative drop (e.g., -21% -> -17% = 19%) with LVEF >=50% = MILD asymptomatic CTRCD -> CONTINUE HER2 therapy + start ACEi/ARB &/or beta-blocker + ALWAYS track on SAME vendor!',
    commonExaminationTrap:
      'Confusing absolute GLS point difference (4%) with relative percentage decline (19%), or prematurely stopping curative trastuzumab when LVEF is still 57%.',
    guidelineIds: [
      { id: 'eacvi-ase-2015-strain-standardization', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),
];
