/**
 * Phase 7A General Cardiology Question Bank — Batch 10B (GC-0464 to GC-0475)
 * Categories: Arrhythmias (4), Electrophysiology and cardiac devices (3),
 * Valvular heart disease (3), Echocardiography principles (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_10B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0464',
    batchId: 'phase-7a-batch-10',
    title: 'Pre-excited atrial fibrillation (WPW) — absolute avoidance of AV nodal blockers and acute procainamide / cardioversion',
    category: 'Arrhythmias',
    subcategory: 'Wolff-Parkinson-White syndrome — pre-excited atrial fibrillation emergency',
    learningObjective: 'Recognise pre-excited atrial fibrillation (irregularly irregular, very rapid wide-complex tachycardia with beat-to-beat varying QRS width/morphology), strictly avoid AV nodal blockers (adenosine, verapamil, diltiazem, digoxin, beta-blockers, amiodarone — which precipitate VF), and treat with immediate synchronised DC cardioversion (or IV procainamide/ibutilide if completely stable) followed by Class I accessory pathway ablation.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '29-year-old man presenting with sudden palpitations, dizziness, and diaphoresis.',
    medicalHistory: 'Known asymptomatic delta waves on an earlier sports physical ECG; no structural heart disease.',
    clinicalExamination: 'BP 86/54 mmHg, HR 210–250 bpm irregularly irregular, diaphoretic, presyncopal.',
    clinicalVignette:
      'A 29-year-old man with known WPW syndrome arrives dizzy and hypotensive (BP 86/54 mmHg) with an irregularly irregular wide-complex tachycardia at 220–250 bpm showing beat-to-beat variation in QRS width and morphology (classic pre-excited atrial fibrillation conducting rapidly down an accessory pathway). What is the immediate life-saving intervention — and which drug class is strictly CONTRAINDICATED (Class III Harm)?',
    investigations: [
      { label: '12-Lead ECG', value: 'Irregularly irregular wide-complex tachycardia at 220–250 bpm with beat-to-beat varying QRS morphology (shortest pre-excited R-R 220 ms)', abnormal: true },
    ],
    options: [
      'Immediate synchronised DC cardioversion (given hypotension; IV procainamide or ibutilide only if completely haemodynamically stable), followed by Class I definitive catheter ablation of the accessory pathway — strictly AVOIDING AV nodal blocking drugs (verapamil, diltiazem, adenosine, digoxin, beta-blockers, and IV amiodarone), which can precipitate ventricular fibrillation',
      'Rapid intravenous adenosine 12 mg followed by intravenous verapamil 10 mg to slow ventricular response',
      'Intravenous digoxin 500 mcg loading bolus plus oral metoprolol',
      'Intravenous amiodarone 300 mg as first-line drug of choice in haemodynamically unstable pre-excited AF',
      'Carotid sinus massage and observe on telemetry for 24 hours',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Irregularly irregular, very rapid (>200 bpm) wide-complex tachycardia with beat-to-beat QRS width variation ("FBI" — Fast, Broad, Irregular) is pathognomonic of pre-excited atrial fibrillation conducting anterogradely down an accessory pathway (WPW). AV nodal blocking agents (verapamil, diltiazem, digoxin, adenosine, beta-blockers, and IV amiodarone — which also slows AV nodal conduction and can trigger VF!) block the competing AV node or shorten accessory pathway refractoriness, channelling unopposed 300+ bpm atrial impulses directly down the accessory pathway into VENTRICULAR FIBRILLATION (Class III Harm in 2019 ESC SVT & 2024 ESC AF guidelines!). Immediate synchronised DC cardioversion is Class I in any unstable patient (or IV procainamide/ibutilide/flecainide in stable patients without structural disease), followed by Class I curative catheter ablation of the accessory pathway.',
    incorrectOptionExplanations: {
      '1': 'Adenosine and verapamil are strictly contraindicated (Class III Harm) in pre-excited AF and can precipitate fatal VF.',
      '2': 'Digoxin shortens the accessory pathway refractory period and is classically associated with triggering VF in WPW.',
      '3': 'IV amiodarone is Class III (Harm) in pre-excited AF under 2019 ESC SVT guidelines due to documented VF precipitation and slow onset, and this patient is hypotensive requiring immediate DC cardioversion.',
      '4': 'Vagal manoeuvres increase vagal tone on the AV node without blocking the accessory pathway and delay urgent cardioversion in an unstable patient.',
    },
    pathophysiology:
      'Blocking the AV node eliminates concealed retrograde invasion into the accessory pathway and (for digoxin/verapamil) shortens pathway ERP or triggers sympathetic surge, accelerating ventricular rate into VF.',
    clinicalReasoning:
      'Fast, Broad, Irregular (FBI) tachycardia with varying QRS width = Pre-excited AF (WPW) + BP 86/54 -> IMMEDIATE synchronised DC cardioversion (stable: IV procainamide/ibutilide) -> NEVER give AV nodal blockers/amiodarone -> EP catheter ablation.',
    clinicalManagementImplications:
      'Cardiovert immediately, document baseline WPW delta wave, and refer before discharge for curative accessory pathway catheter ablation.',
    examinationPearl:
      'Pre-excited AF ("FBI": Fast, Broad, Irregular!): Unstable -> immediate SYNCHRONISED DC cardioversion; Stable -> IV procainamide/ibutilide! CLASS III HARM (NEVER GIVE): Adenosine, Verapamil, Diltiazem, Digoxin, Beta-blockers, IV Amiodarone!',
    commonExaminationTrap:
      'Giving IV amiodarone, adenosine, or diltiazem to a wide-complex irregular tachycardia in WPW.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-af', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0465',
    batchId: 'phase-7a-batch-10',
    title: 'Subclinical device-detected atrial fibrillation (AHRE) — ARTESIA and NOAH-AFNET 6 trials',
    category: 'Arrhythmias',
    subcategory: 'Device-detected subclinical AF — anticoagulation risk-benefit balance',
    learningObjective: 'Synthesise ARTESIA (apixaban vs aspirin: 37% lower stroke/SE, higher major bleeding, lower fatal/disabling stroke) and NOAH-AFNET 6 (edoxaban vs placebo: neutral primary composite, higher bleeding) to guide nuanced OAC decision-making in high-stroke-risk (>24 h episodes / CHA2DS2-VA >=4) device-detected subclinical AF.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '78-year-old woman with a dual-chamber pacemaker implanted for sick sinus syndrome showing device-detected atrial high-rate episodes (AHRE).',
    medicalHistory: 'Prior ischaemic stroke 4 years ago, hypertension, diabetes (CHA2DS2-VA = 5); NO clinical surface-ECG AF ever documented; pacemaker interrogation shows two asymptomatic AHRE episodes lasting 8 hours and 14 hours; low bleeding risk.',
    clinicalExamination: 'BP 128/74 mmHg, HR 64 bpm sinus rhythm.',
    clinicalVignette:
      'A 78-year-old woman with a dual-chamber pacemaker and prior ischaemic stroke (CHA2DS2-VA = 5, low bleeding risk) has asymptomatic device-detected subclinical atrial fibrillation (AHRE lasting 8–14 hours, never captured on a 12-lead ECG). Integrating the landmark ARTESIA (apixaban) and NOAH-AFNET 6 (edoxaban) trials with the 2024 ESC AF guidelines, which clinical summary is most accurate?',
    investigations: [
      { label: 'Pacemaker Interrogation', value: 'Asymptomatic AHRE lasting 8 h and 14 h; no surface-ECG clinical AF; CHA2DS2-VA = 5', abnormal: true },
    ],
    options: [
      'Subclinical device-detected AF carries an identical 10% annual stroke risk to permanent clinical AF, making DOAC strictly Class I mandatory for every 1-minute AHRE',
      'DOAC therapy completely eliminated major bleeding in both ARTESIA and NOAH-AFNET 6',
      'Device-detected subclinical AF carries a LOWER absolute stroke rate (~1%/year) than clinical AF; across ARTESIA (apixaban reduced stroke/SE by 37% including disabling/fatal stroke, HR 0.63) and NOAH-AFNET 6 (edoxaban neutral for composite CV death/stroke/SE, stopped early), DOAC therapy significantly increases major bleeding (~1.7–2x) — so the 2024 ESC AF guidelines recommend CONSIDERING OAC (Class IIb) specifically in patients with HIGH stroke risk (such as prior stroke / CHA2DS2-VA >=4) and LOW bleeding risk after shared decision-making',
      'Aspirin 300 mg daily is superior to apixaban for stroke prevention in subclinical AF',
      'Pacemaker removal is required to prevent further AHRE episodes',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Two landmark RCTs defined management of device-detected subclinical AF (AHRE lasting 6 min to 24 h without surface-ECG clinical AF): (1) NOAH-AFNET 6 (edoxaban vs placebo) was stopped early for futility/safety — low baseline stroke rate (~1%/yr), neutral primary composite (HR 0.81, p=0.15), and doubled major bleeding (HR 2.10); (2) ARTESIA (apixaban vs aspirin, n=4,012) proved apixaban significantly lowered stroke or systemic embolism by 37% (0.78% vs 1.24%/yr, HR 0.63, p=0.007) — cutting disabling/fatal stroke nearly in half — at the cost of increased major bleeding (1.71% vs 0.94%/yr, HR 1.80, without excess fatal/ICH bleeding). A pooled meta-analysis confirms ~32% stroke reduction and ~62% major bleeding rise. Therefore, the 2024 ESC AF guidelines assign OAC a Class IIb recommendation selectively for high-stroke-risk (especially prior stroke or CHA2DS2-VA >=4, where ARTESIA subgroup showed strongest absolute net benefit!) and low-bleeding-risk patients.',
    incorrectOptionExplanations: {
      '0': 'Subclinical AHRE carries a much lower annual stroke rate (~1%/yr) than clinical AF, and short episodes (<6 min) do not warrant routine OAC.',
      '1': 'Both ARTESIA (HR 1.80) and NOAH-AFNET 6 (HR 2.10) showed significantly higher major bleeding with DOACs.',
      '3': 'ARTESIA directly compared apixaban AGAINST aspirin and proved apixaban superior for stroke prevention.',
      '4': 'Pacemakers detect AHRE and treat sick sinus syndrome; removing the device is inappropriate.',
    },
    pathophysiology:
      'Short intermittent subclinical atrial arrhythmias produce lower cumulative left atrial stasis/thrombus burden than sustained clinical AF, shifting the stroke-vs-bleeding threshold toward patients with high baseline thromboembolic risk (CHA2DS2-VA >=4 / prior stroke).',
    clinicalReasoning:
      'Subclinical pacemaker AHRE (8–14 h) + prior stroke (CHA2DS2-VA 5) + low bleeding risk -> ARTESIA + NOAH-AFNET 6 -> 2024 ESC Class IIb consider DOAC (apixaban) via shared decision-making because absolute benefit is largest when CHA2DS2-VA >=4!',
    clinicalManagementImplications:
      'Discuss the trade-off (~0.5–1%/yr fewer disabling strokes vs ~0.8%/yr more non-fatal major bleeding) and monitor closely for progression to >=24 h AHRE or clinical surface-ECG AF.',
    examinationPearl:
      'Subclinical device-detected AF (AHRE): ARTESIA (apixaban cut stroke 37%, HR 0.63, higher major bleeding) + NOAH-AFNET 6 (edoxaban neutral, higher bleeding) -> 2024 ESC Class IIb OAC selectively for high stroke risk (prior stroke / CHA2DS2-VA >=4) & low bleeding risk!',
    commonExaminationTrap:
      'Treating brief device-detected AHRE as identical to clinical surface-ECG AF, or dismissing OAC completely in a high-risk patient with prior stroke (CHA2DS2-VA 5).',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-artesia', 'trial-noah-afnet-6'],
    relatedModuleLinks: ['ecg', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0466',
    batchId: 'phase-7a-batch-10',
    title: 'AF catheter ablation in HFrEF — CASTLE-AF trial and 2024 ESC Class I recommendation',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation catheter ablation in heart failure with reduced ejection fraction',
    learningObjective: 'Apply CASTLE-AF and the 2024 ESC AF / 2023 ACC/AHA AF guidelines endorsing catheter ablation (Class I) to reverse suspected tachycardia-induced cardiomyopathy and reduce all-cause mortality and HF hospitalisations in selected HFrEF patients with AF.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '62-year-old man with symptomatic paroxysmal/persistent AF and HFrEF (LVEF 31%, NYHA II–III) on four-pillar GDMT.',
    medicalHistory: 'Already has an ICD; AF recurs frequently with poor rate control despite bisoprolol and digoxin; non-ischaemic cardiomyopathy, LA diameter 44 mm.',
    clinicalExamination: 'BP 118/72 mmHg, HR 96 bpm irregularly irregular, euvolaemic.',
    clinicalVignette:
      'A 62-year-old man with HFrEF (LVEF 31%, NYHA class II–III, non-ischaemic, LA 44 mm) has recurrent symptomatic AF despite maximally tolerated four-pillar GDMT and an ICD. Based on the CASTLE-AF trial and 2024 ESC / 2023 ACC/AHA AF guidelines, which rhythm-control strategy has demonstrated significant reductions in BOTH all-cause mortality and HF hospitalisation as well as substantial LVEF improvement?',
    investigations: [
      { label: 'Echo & AF Burden', value: 'LVEF 31%, LA 44 mm, recurrent symptomatic AF on beta-blocker + digoxin', abnormal: true },
    ],
    options: [
      'Oral flecainide 100 mg twice daily',
      'Oral dronedarone 400 mg twice daily',
      'Catheter ablation (pulmonary vein isolation) — demonstrated a 38% reduction in all-cause mortality or HF hospitalisation (HR 0.62) and +8% LVEF improvement in CASTLE-AF (Class I in 2023 ACC/AHA AF and Class I in 2024 ESC AF for suspected tachycardia-induced cardiomyopathy / Class IIa for selected HFrEF)',
      'Permanent cessation of oral anticoagulation after electrical cardioversion',
      'Oral verapamil 240 mg daily for rate control',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In the landmark CASTLE-AF RCT (NEJM 2018, n=363 HFrEF patients with LVEF <=35% and ICD/CRT-D), catheter ablation of AF reduced the primary composite of all-cause death or worsening HF hospitalisation by 38% (28.5% vs 44.6%, HR 0.62, p=0.007), lowered all-cause mortality (HR 0.53), lowered CV death (HR 0.49), and improved LVEF by ~8% compared with medical rate/rhythm control. (By contrast, flecainide, dronedarone, and verapamil are ALL Class III contraindicated in HFrEF!). Both the 2023 ACC/AHA AF guidelines (Class I, Level A in selected HFrEF on GDMT) and 2024 ESC AF guidelines (Class I when tachycardia-induced cardiomyopathy is suspected; Class IIa in selected HFrEF to reduce death/HFH) strongly endorse AF catheter ablation.',
    incorrectOptionExplanations: {
      '0': 'Class IC antiarrhythmics (flecainide/propafenone) are strictly contraindicated (Class III Harm) in structural heart disease and HFrEF (CAST trial).',
      '1': 'Dronedarone increased mortality in symptomatic HFrEF (ANDROMEDA) and permanent AF (PALLAS) and is Class III contraindicated.',
      '3': 'Oral anticoagulation must continue uninterrupted based on CHA2DS2-VA regardless of cardioversion or ablation.',
      '4': 'Verapamil is a negative inotrope and Class III contraindicated in HFrEF.',
    },
    pathophysiology:
      'Loss of atrial kick and irregular rapid ventricular rates worsen LV filling, trigger calcium-handling abnormalities, and drive adverse remodelling in HFrEF; catheter PVI restores durable sinus rhythm without negative-inotropic or toxic AAD side effects.',
    clinicalReasoning:
      'HFrEF (LVEF 31%) + recurrent AF on GDMT -> CASTLE-AF -> Catheter ablation (PVI) cuts death/HF hospitalisation by 38% and boosts LVEF (flecainide, dronedarone, verapamil all contraindicated!).',
    clinicalManagementImplications:
      'Refer to electrophysiology for AF catheter ablation while continuing uninterrupted DOAC and four-pillar HFrEF GDMT.',
    examinationPearl:
      'CASTLE-AF (AF + HFrEF <=35%): Catheter ablation cuts death/HFH by 38% (HR 0.62) & raises LVEF! NEVER give flecainide, dronedarone, or verapamil/diltiazem in HFrEF!',
    commonExaminationTrap:
      'Choosing flecainide or dronedarone for rhythm control in HFrEF.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-castle-af', 'trial-cabana'],
    relatedModuleLinks: ['ecg', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0467',
    batchId: 'phase-7a-batch-10',
    title: 'Congenital Long QT Syndrome (LQTS) — genotype-specific triggers (LQT1 swimming, LQT2 auditory/postpartum) and nadolol',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies — Long QT syndrome management',
    learningObjective: 'Differentiate LQT1 (KCNQ1, exercise/swimming triggers), LQT2 (KCNH2, sudden auditory alarms & postpartum risk), and LQT3 (SCN5A, sleep/bradycardia triggers), and select non-selective beta-blockers (nadolol or propranolol — NEVER metoprolol, which has higher breakthrough events) plus mexiletine in LQT3.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '19-year-old woman presenting with syncope triggered by her bedside alarm clock ringing while 2 months postpartum.',
    medicalHistory: 'Baseline 12-lead ECG shows QTc 508 ms with notched bifid T waves in V2–V4; genetic panel confirms pathogenic KCNH2 (LQT2) loss-of-function variant; normal electrolytes.',
    clinicalExamination: 'BP 112/68 mmHg, HR 68 bpm, normal physical exam.',
    clinicalVignette:
      'A 19-year-old woman 2 months postpartum suffers syncope triggered by a loud alarm clock ringing. Her resting ECG shows QTc 508 ms with low-amplitude notched T waves, and genetic testing confirms Type 2 Long QT syndrome (KCNH2 / hERG loss-of-function). Under the 2022 ESC VA/SCD guidelines, which first-line pharmacological therapy is MOST effective for reducing arrhythmic events in LQT1/LQT2?',
    investigations: [
      { label: 'ECG & Genetics', value: 'QTc 508 ms, notched T waves; pathogenic KCNH2 (LQT2) mutation; normal K+/Mg2+', abnormal: true },
    ],
    options: [
      'Metoprolol succinate because beta-1 selective agents outperform non-selective beta-blockers in LQTS',
      'Oral amiodarone 200 mg daily to stabilise ventricular repolarisation',
      'Oral sotalol 160 mg twice daily',
      'Non-selective beta-blocker — specifically NADOLOL (preferred, or propranolol) (Class I, Level B) alongside strict avoidance of all QT-prolonging drugs (CredibleMeds), aggressive potassium/magnesium repletion (especially vital in LQT2), and avoidance of loud auditory alarms (with heightened vigilance during the high-risk 9-month postpartum period)',
      'Oral verapamil monotherapy without beta-blockade',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In congenital LQTS (LQT1 = KCNQ1, swimming/exercise; LQT2 = KCNH2, sudden auditory startle and HIGH 9-month postpartum risk; LQT3 = SCN5A, sleep/rest), non-selective beta-blockers — specifically NADOLOL (first choice due to long half-life and superior efficacy in LQT2) or PROPRANOLOL — are Class I, Level B recommended under the 2022 ESC VA/SCD guidelines. Crucially, beta-1 selective METOPROLOL is significantly LESS effective with higher breakthrough cardiac arrest rates and should NOT be used for LQTS! All patients must strictly avoid QT-prolonging medications (CredibleMeds list) and prevent hypokalaemia/hypomagnesaemia (KCNH2 hERG channels are exquisitely sensitive to extracellular K+!). In LQT3 (gain-of-function sodium channel), mexiletine is added (Class I) to directly shorten QTc.',
    incorrectOptionExplanations: {
      '0': 'Metoprolol has inferior protection and higher breakthrough arrhythmic events in LQTS compared with nadolol or propranolol.',
      '1': 'Amiodarone markedly prolongs the QT interval and is contraindicated in LQTS.',
      '2': 'Sotalol blocks IKr (hERG) — the exact channel already defective in LQT2 — provoking lethal Torsades de Pointes!',
      '4': 'Verapamil is not guideline first-line protection in LQTS.',
    },
    pathophysiology:
      'Loss-of-function KCNH2 mutations impair rapid delayed rectifier potassium current (IKr), prolonging phase 3 action potential repolarisation and predisposing to early afterdepolarisations and Torsades de Pointes upon adrenergic startle surges.',
    clinicalReasoning:
      'Postpartum + alarm-clock syncope + notched T waves + QTc 508 ms + KCNH2 = LQT2 -> NADOLOL (or propranolol; NEVER metoprolol!) + avoid QT drugs + keep K+/Mg2+ replete + remove loud alarms.',
    clinicalManagementImplications:
      'Start nadolol, provide written CredibleMeds drug-avoidance list, maintain high-normal K+/Mg2+, evaluate ICD/left cardiac sympathetic denervation if syncope recurs on nadolol, and cascade-screen relatives.',
    examinationPearl:
      'LQTS genotypes & drugs (2022 ESC VA/SCD): LQT1 (KCNQ1) = swimming/exercise; LQT2 (KCNH2) = alarm clock/startle + POSTPARTUM; LQT3 (SCN5A) = sleep (+ mexiletine Class I!). Preferred beta-blocker = NADOLOL (or propranolol) — AVOID metoprolol!',
    commonExaminationTrap:
      'Prescribing metoprolol instead of nadolol/propranolol in congenital LQTS, or missing the high-risk postpartum window in LQT2.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0468',
    batchId: 'phase-7a-batch-10',
    title: 'Primary-prevention ICD in non-ischaemic dilated cardiomyopathy — DANISH trial and age/LGE stratification',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Primary-prevention ICD — ischaemic versus non-ischaemic cardiomyopathy',
    learningObjective: 'Interpret the DANISH trial (overall neutral all-cause mortality in NICM, significant 50% SCD reduction and strong age interaction favouring survival benefit in younger patients <=70 years) and apply the 2022 ESC VA/SCD Class IIa recommendation incorporating CMR LGE and high-risk genetics.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '54-year-old man with idiopathic non-ischaemic DCM (LVEF 28%, NYHA II, narrow QRS 96 ms) after 6 months of optimal four-pillar GDMT.',
    medicalHistory: 'Normal coronary arteries; CMR demonstrates prominent mid-wall septal LGE; no comorbidities, expected survival >15 years.',
    clinicalExamination: 'BP 116/72 mmHg, HR 62 bpm, euvolaemic.',
    clinicalVignette:
      'A 54-year-old man with non-ischaemic dilated cardiomyopathy has persistent LVEF 28% (NYHA class II, narrow QRS 96 ms) after 6 months of optimal four-pillar GDMT, with mid-wall septal late gadolinium enhancement (LGE) on CMR. Comparing SCD-HeFT, DANISH, and the 2022 ESC VA/SCD guidelines, how should primary-prevention ICD implantation be counselled here?',
    investigations: [
      { label: 'Echo, CMR & ECG', value: 'LVEF 28% after 6 mo GDMT; mid-wall septal LGE on CMR; narrow QRS 96 ms; age 54', abnormal: true },
    ],
    options: [
      'DANISH proved ICDs increase mortality in all non-ischaemic DCM patients regardless of age',
      'Implant a CRT-D despite narrow QRS 96 ms because CRT is Class I for narrow QRS DCM',
      'Primary-prevention ICD should be considered (Class IIa in 2022 ESC VA/SCD; Class I in AHA/ACC) — while DANISH showed neutral overall all-cause mortality in NICM (largely due to competing non-sudden deaths in older patients >70 years and high CRT background), ICDs halved sudden cardiac death overall (HR 0.50) and significantly reduced all-cause mortality in younger patients (<=70 years, especially with CMR mid-wall LGE risk markers!)',
      'Defer ICD forever unless he survives a cardiac arrest first',
      'Implant a dual-chamber pacemaker to prevent sudden arrhythmic death',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In the landmark DANISH RCT (NEJM 2016, n=1,116 non-ischaemic systolic HF patients, 58% already receiving CRT), primary-prevention ICD did NOT reduce overall all-cause mortality (HR 0.87, p=0.28), but HALVED sudden cardiac death (4.3% vs 8.2%, HR 0.50, p=0.005) and showed a strong interaction with AGE: patients <=70 years (and especially <60) experienced a significant reduction in all-cause mortality, whereas patients >70 years had high competing non-sudden mortality. Additionally, Gulati et al. (JAMA 2013) proved mid-wall LGE on CMR independently predicts sudden arrhythmic death in DCM. Consequently, the 2022 ESC VA/SCD guidelines give primary-prevention ICD in symptomatic NICM (LVEF <=35% after >=3 mo OMT) a Class IIa recommendation (vs Class I in ischaemic cardiomyopathy), integrating age, competing comorbidities, CMR LGE, and genetic profile.',
    incorrectOptionExplanations: {
      '0': 'DANISH halved sudden cardiac death (HR 0.50) and improved all-cause survival in younger patients (<=70 years).',
      '1': 'CRT in narrow QRS (<130 ms) without pacing indication is Class III (Harm — EchoCRT trial)!',
      '3': 'Waiting for cardiac arrest in a 54-year-old with LVEF 28% and septal LGE misses preventable primary-prevention SCD protection.',
      '4': 'A pacemaker treats bradycardia only and cannot terminate VT/VF.',
    },
    pathophysiology:
      'Mid-wall replacement fibrosis (LGE) creates slow-conduction re-entrant circuits in DCM; younger patients with fewer competing non-cardiac comorbidities derive the greatest long-term survival gain from ICD protection.',
    clinicalReasoning:
      'Age 54 + NICM + LVEF 28% after 6 mo GDMT + mid-wall LGE + narrow QRS 96 ms -> DANISH (benefit in <=70 yr + halved SCD) + Gulati LGE risk -> Class IIa (ESC) / Class I (ACC/AHA) single-chamber ICD (NOT CRT!).',
    clinicalManagementImplications:
      'Offer shared decision-making for primary-prevention ICD implantation and perform genetic panel testing for DCM.',
    examinationPearl:
      'DANISH trial (NICM <=35%): Overall all-cause death neutral (HR 0.87), BUT SCD cut by 50% (HR 0.50) and survival benefit in age <=70! 2022 ESC VA/SCD = Class I ICD in ischaemic <=35%, Class IIa in NICM <=35% (guided by age, CMR LGE, genetics)!',
    commonExaminationTrap:
      'Implanting CRT in a patient with narrow QRS <130 ms (Class III Harm!) or claiming DANISH banned ICDs in young NICM patients.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-danish', 'trial-scd-heft', 'study-gulati-2013-dcm-lge'],
    relatedModuleLinks: ['cmr', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0469',
    batchId: 'phase-7a-batch-10',
    title: 'Cardiac resynchronisation therapy (CRT) upgrade for pacing-induced cardiomyopathy — BUDAPEST-CRT Upgrade trial',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Pacing-induced cardiomyopathy — CRT upgrade indications',
    learningObjective: 'Apply the BUDAPEST-CRT Upgrade trial and 2021 ESC Pacing & CRT / 2023 HRS Physiologic Pacing guidelines proving that upgrading patients with HFrEF (LVEF <=35%) and >=20% RV pacing burden (paced QRS >=150 ms) from a standard pacemaker/ICD to CRT-D significantly reduces death, HF hospitalisation, and adverse LV remodelling.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '71-year-old man with a dual-chamber pacemaker implanted 4 years ago for complete AV block who now has worsening HFrEF (LVEF 30%, NYHA III).',
    medicalHistory: 'Device check shows 98% right ventricular apical pacing with paced QRS duration 176 ms; optimal four-pillar GDMT for 6 months; coronaries unobstructed.',
    clinicalExamination: 'BP 114/70 mmHg, HR 68 bpm paced, mild ankle oedema.',
    clinicalVignette:
      'A 71-year-old man with a dual-chamber pacemaker for complete heart block (98% RV pacing, paced QRS 176 ms) develops progressive HFrEF (LVEF 30%, NYHA class III) despite 6 months of optimal four-pillar GDMT and unobstructed coronary arteries. Based on the BUDAPEST-CRT Upgrade trial and 2021 ESC Pacing & CRT guidelines, what is the recommended device intervention?',
    investigations: [
      { label: 'Device Interrogation & Echo', value: '98% RV pacing; paced QRS 176 ms; LVEF 30% (fell from 58% pre-implant); NYHA III', abnormal: true },
    ],
    options: [
      'Leave the RV pacemaker unchanged because CRT only works for intrinsic native LBBB and never for RV pacing',
      'Upgrade to cardiac resynchronisation therapy (CRT-D, or CRT-P depending on clinical profile) — proven in BUDAPEST-CRT Upgrade to reduce the composite of all-cause mortality, HF hospitalisation, or <15% LVESV reduction by ~89% odds reduction (OR 0.11) and significantly cut death/HFH (HR 0.27) in HFrEF with >=20% RV pacing and wide paced QRS >=150 ms',
      'Reprogram the pacemaker lower rate limit to 40 bpm to eliminate pacing in complete heart block',
      'Switch to a single-chamber leadless RV apical pacemaker',
      'Perform AV node ablation without adding LV or conduction system pacing',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Chronic high-burden right ventricular apical pacing (>20–40%) produces iatrogenic electrical and mechanical dyssynchrony mimicking LBBB, driving pacing-induced cardiomyopathy (PICM). In the landmark BUDAPEST-CRT Upgrade RCT (EHJ 2023, n=360 HFrEF patients with LVEF <=35%, NYHA II–IVa, >=20% RV pacing, and paced QRS >=150 ms), upgrading to CRT-D versus ICD alone produced an extraordinary reduction in the primary composite of HF hospitalisation, all-cause death, or lack of reverse remodelling (32.4% vs 78.9%, OR 0.11, p<0.001) and cut HF hospitalisation or all-cause death by 73% (HR 0.27)! The 2021 ESC Pacing & CRT guidelines recommend CRT upgrade (Class IIa — strongly reinforced by BUDAPEST-CRT) in HFrEF <=35% with high RV pacing burden (and conduction system pacing such as LBBAP is an emerging physiologic alternative per 2023 HRS guidelines).',
    incorrectOptionExplanations: {
      '0': 'BUDAPEST-CRT Upgrade definitively proved massive clinical and reverse-remodelling benefit from CRT upgrade in high-burden RV-paced HFrEF.',
      '2': 'He has complete AV block; lowering the rate to 40 bpm causes severe symptomatic bradycardia without restoring intrinsic conduction.',
      '3': 'Another RV apical pacing lead perpetuates the exact same ventricular dyssynchrony causing his cardiomyopathy.',
      '4': 'He already has complete AV block; AV node ablation does not resynchronise the ventricles.',
    },
    pathophysiology:
      'RV apical pacing activates the septum early and the lateral LV wall late via slow cell-to-cell myocardial conduction, causing mechanical dyssynchrony, asymmetric wall stress, functional MR, and progressive LV systolic failure.',
    clinicalReasoning:
      'Complete AV block + 98% RV pacing + paced QRS 176 ms + LVEF fell 58%->30% = pacing-induced cardiomyopathy -> BUDAPEST-CRT Upgrade -> upgrade to CRT-D (or conduction system pacing)!',
    clinicalManagementImplications:
      'Perform venous patency assessment and refer to EP for CRT-D upgrade (or LBBAP/CSP if CS anatomy unfavourable) while maintaining GDMT.',
    examinationPearl:
      'BUDAPEST-CRT Upgrade: HFrEF (LVEF <=35%) + >=20% RV pacing + paced QRS >=150 ms -> CRT-D upgrade slashes death/HF hospitalisation (HR 0.27) and drives massive reverse LV remodelling!',
    commonExaminationTrap:
      'Assuming CRT only benefits intrinsic LBBB and overlooking high-burden RV pacing as a reversible cause of HFrEF.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'hrs-2023-physiologic-pacing', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-budapest-crt', 'trial-block-hf'],
    relatedModuleLinks: ['ecg', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0470',
    batchId: 'phase-7a-batch-10',
    title: 'MRI safety in patients with cardiac implantable electronic devices (CIEDs) — MR-conditional versus legacy non-conditional systems',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'CIED MRI safety protocols and contraindicated abandoned leads',
    learningObjective: 'Apply the HRS 2017 CIED MRI Consensus distinguishing MR-conditional systems, safe protocolised MRI of legacy non-conditional intact systems (Class IIa), and the specific hazard of ABANDONED/FRACTURED epicardial or endocardial leads (heating risk requiring specialised risk-benefit protocol).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '68-year-old man with a 2016 non-MR-conditional dual-chamber pacemaker (intact transvenous leads, no abandoned leads) requiring urgent brain/cardiac MRI.',
    medicalHistory: 'Not pacemaker-dependent (underlying sinus rhythm 56 bpm); stable lead impedances and capture thresholds.',
    clinicalExamination: 'BP 126/74 mmHg, HR 60 bpm, intact generator pocket.',
    clinicalVignette:
      'A 68-year-old man with an intact, legacy non-MR-conditional dual-chamber transvenous pacemaker (implanted 2016; normal lead impedances/thresholds; NO abandoned, fractured, or epicardial leads) requires an urgent 1.5 T MRI scan to evaluate suspected brainstem pathology. Under the HRS 2017 CIED MRI Consensus and 2021 ESC Pacing guidelines, what is the correct guidance?',
    investigations: [
      { label: 'Device Status', value: 'Intact legacy non-MR-conditional dual-chamber pacemaker; normal parameters; ZERO abandoned/epicardial leads', abnormal: false },
    ],
    options: [
      'MRI is strictly prohibited forever in every patient with a non-MR-conditional pacemaker',
      'Perform the 1.5 T MRI immediately without interrogating or reprogramming the pacemaker',
      'Surgically extract the working pacemaker and leads prior to performing a single brain MRI',
      'A 1.5 T MRI can be performed safely (Class IIa) under an institutional CIED-MRI protocol (pre- and post-MRI interrogation, programming to ODO/OVO or asynchronous DOO/VOO if dependent, disabling tachy-therapies if ICD, continuous ECG/pulse oximetry monitoring, and resuscitation backup) because he has intact transvenous leads and NO abandoned, fractured, or epicardial leads',
      'Substitute a 7.0 T ultra-high-field MRI scanner to reduce RF lead heating',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The landmark MagnaSafe Registry and HRS 2017 CIED MRI Consensus (endorsed by 2021 ESC Pacing guidelines) overturned the historical blanket ban on MRI for legacy non-MR-conditional pacemakers/ICDs. In patients with INTACT transvenous non-MR-conditional systems (implanted >6 weeks ago, normal thresholds/impedances, NO abandoned/capped leads, NO fractured leads, NO epicardial leads), 1.5 T MRI is Class IIa safe when performed under a standardised multidisciplinary protocol: pre-scan device check, programming asynchronous pacing (DOO/VOO) if pacemaker-dependent or inhibited/off (ODO/DDI) if non-dependent, turning off ICD tachy-therapies, continuous ECG + SpO2 monitoring, and immediate post-scan interrogation/reprogramming. By contrast, abandoned/fractured or epicardial leads carry heightened RF tip-heating risk.',
    incorrectOptionExplanations: {
      '0': 'Intact non-MR-conditional transvenous CIEDs can safely undergo 1.5 T MRI under protocol (Class IIa, MagnaSafe/HRS 2017).',
      '1': 'Scanning without pre/post interrogation and appropriate MRI-mode programming risks inappropriate inhibition, oversensing, or inappropriate ICD shocks.',
      '2': 'Extracting functional leads carries serious procedural risk (SVC tear/tamponade) and is wholly unnecessary for intact non-conditional devices.',
      '4': 'Standard 1.5 T is the validated field strength for non-conditional CIEDs; 7.0 T is contraindicated.',
    },
    pathophysiology:
      'Strong RF fields can induce lead-tip heating or EMI oversensing (inhibiting pacing or triggering inappropriate ICD shocks); asynchronous/MRI-safe programming eliminates EMI sensing hazards while intact generator-connected transvenous leads dissipate RF energy safely at 1.5 T.',
    clinicalReasoning:
      'Intact legacy non-MR-conditional pacemaker (no abandoned/fractured/epicardial leads) -> 1.5 T MRI SAFE (Class IIa, HRS 2017) under strict pre/post interrogation + monitoring protocol.',
    clinicalManagementImplications:
      'Coordinate cardiology electrophysiology and radiology using the institutional CIED-MRI checklist; always inspect chest X-ray to exclude abandoned leads.',
    examinationPearl:
      'HRS 2017 CIED MRI rule: Intact non-MR-conditional transvenous PM/ICD -> 1.5 T MRI SAFE under protocol (Class IIa)! Red flags requiring special caution/avoidance: ABANDONED leads, FRACTURED leads, EPICARDIAL leads, or fresh implant (<6 weeks)!',
    commonExaminationTrap:
      'Refusing a clinically essential 1.5 T MRI solely because a transvenous pacemaker is non-MR-conditional, or failing to screen for abandoned leads on chest X-ray.',
    guidelineIds: [
      { id: 'hrs-2017-cied-mri-consensus', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0471',
    batchId: 'phase-7a-batch-10',
    title: 'Asymptomatic severe calcific aortic stenosis — EARLY TAVR, RECOVERY, and AVATAR trials',
    category: 'Valvular heart disease',
    subcategory: 'Asymptomatic severe aortic stenosis — early intervention versus surveillance',
    learningObjective: 'Synthesise RECOVERY, AVATAR, and EARLY TAVR (NEJM 2024) showing that early aortic valve intervention in asymptomatic severe high-gradient AS with preserved LVEF significantly reduces death, stroke, or unplanned cardiovascular hospitalisation compared with clinical surveillance, informing the 2025 ESC/EACTS VHD update.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '75-year-old active man with asymptomatic severe calcific aortic stenosis and preserved LVEF 62%.',
    medicalHistory: 'Normal treadmill exercise test (no symptoms or BP drop); AV Vmax 4.4 m/s, mean gradient 48 mmHg, AVA 0.78 cm²; anatomy ideal for transfemoral TAVI; low procedural risk.',
    clinicalExamination: 'BP 132/76 mmHg, HR 68 bpm, late-peaking ejection systolic murmur, soft A2.',
    clinicalVignette:
      'A 75-year-old active man with truly asymptomatic severe high-gradient aortic stenosis (Vmax 4.4 m/s, mean gradient 48 mmHg, AVA 0.78 cm², LVEF 62%, normal exercise test) and favourable transfemoral anatomy asks whether early valve intervention offers any advantage over watchful waiting. Based on RECOVERY, AVATAR, EARLY TAVR (NEJM 2024), and the 2025 ESC/EACTS VHD Guidelines, what is the accurate contemporary evidence?',
    investigations: [
      { label: 'Echo & Exercise Test', value: 'AV Vmax 4.4 m/s, mean gradient 48 mmHg, AVA 0.78 cm², LVEF 62%; negative treadmill stress test', abnormal: true },
    ],
    options: [
      'Early intervention in asymptomatic severe AS increased 2-year mortality in EARLY TAVR, RECOVERY, and AVATAR',
      'Watchful waiting is strictly mandatory until LVEF drops below 40% or syncope occurs',
      'In EARLY TAVR (transfemoral TAVI vs surveillance in age >=65 with asymptomatic severe AS), early TAVI significantly reduced the composite of death, stroke, or unplanned CV hospitalisation by 50% (26.8% vs 45.3%, HR 0.50, p<0.001 — with >70% of surveillance patients requiring TAVI within 2 years!), complementing RECOVERY and AVATAR (early SAVR) and supporting Heart Team consideration of early intervention in low-procedural-risk patients with severe high-gradient AS',
      'Start high-dose atorvastatin 80 mg to regress severe calcific aortic stenosis by 50%',
      'Balloon aortic valvuloplasty alone provides durable 10-year cure in calcific AS',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Three landmark randomised trials transformed management of asymptomatic severe high-gradient aortic stenosis with preserved LVEF: RECOVERY (early SAVR in very severe AS >=4.5 m/s reduced operative/CV death, HR 0.09), AVATAR (early SAVR in negative-stress-test severe AS cut death/MI/stroke/HFH, HR 0.46), and EARLY TAVR (NEJM 2024, n=901 patients >=65 yrs with asymptomatic severe AS, negative stress test in most, randomised to early balloon-expandable TAVI vs clinical surveillance), which demonstrated a 50% reduction in the primary endpoint of death, stroke, or unplanned CV hospitalisation (26.8% vs 45.3%, HR 0.50, p<0.001), with 71% of surveillance patients converting to TAVI within 2 years (often acutely/unplanned with worse LVEF/QoL). The 2025 ESC/EACTS VHD guidelines accordingly support considering early AVR (SAVR or TAVI per age/anatomy/Heart Team) in low-risk asymptomatic severe high-gradient AS rather than waiting for irreversible myocardial damage.',
    incorrectOptionExplanations: {
      '0': 'All three RCTs (RECOVERY, AVATAR, EARLY TAVR) showed major reductions in primary clinical endpoints with early intervention and NO excess procedural mortality.',
      '1': 'Waiting for LVEF <50% or syncope allows irreversible myocardial fibrosis and increases acute hospitalisation/death risk.',
      '3': 'Statins (SEAS, SALTIRE) do NOT halt or regress calcific aortic stenosis progression.',
      '4': 'Balloon aortic valvuloplasty restenoses within months and is strictly a temporary palliative bridge.',
    },
    pathophysiology:
      'Even before symptoms manifest, severe chronic pressure overload drives concentric remodelling, subendocardial ischaemia, and irreversible replacement myocardial fibrosis.',
    clinicalReasoning:
      'Age 75 + asymptomatic severe high-gradient AS (Vmax 4.4 m/s, MG 48, AVA 0.78) + low procedural risk -> EARLY TAVR (HR 0.50), RECOVERY, AVATAR -> discuss early AVR (TAVI/SAVR via Heart Team) per 2025 ESC/EACTS VHD!',
    clinicalManagementImplications:
      'Present the case to the Heart Team and perform shared decision-making weighing early TAVI/SAVR against close 6-month surveillance.',
    examinationPearl:
      'Asymptomatic severe AS trial triad: RECOVERY (early SAVR, Vmax >=4.5 m/s) + AVATAR (early SAVR, negative stress test) + EARLY TAVR (early TAVI cut death/stroke/unplanned CV hosp by 50%, HR 0.50; >70% of surveillance converted within 2 yr)!',
    commonExaminationTrap:
      'Insisting on strict watchful waiting in every asymptomatic severe AS patient despite EARLY TAVR/RECOVERY/AVATAR, or prescribing statins to reverse AS.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-early-tavr', 'trial-recovery', 'trial-avatar'],
    relatedModuleLinks: ['echo', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0472',
    batchId: 'phase-7a-batch-10',
    title: 'Severe secondary (functional) mitral regurgitation — COAPT vs MITRA-FR vs RESHAPE-HF2 criteria for M-TEER',
    category: 'Valvular heart disease',
    subcategory: 'Secondary mitral regurgitation — transcatheter edge-to-edge repair (M-TEER)',
    learningObjective: 'Reconcile COAPT (positive mortality/HFH benefit in disproportionate severe SMR on max GDMT), MITRA-FR (neutral in severely dilated LV with lower EROA), and RESHAPE-HF2 (positive HFH/QoL benefit extending into moderate-to-severe SMR) to select optimal M-TEER candidates.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '69-year-old man with HFrEF (LVEF 32%, LVEDD 62 mm) and persistent NYHA class III dyspnoea despite maximal 4-pillar GDMT + CRT.',
    medicalHistory: 'EROA 0.42 cm², regurgitant volume 64 mL, PASP 52 mmHg, no severe RV failure or severe TR.',
    clinicalExamination: 'BP 114/68 mmHg, HR 66 bpm, apical pansystolic murmur, mild bibasal crackles.',
    clinicalVignette:
      'A 69-year-old man with ischaemic HFrEF (LVEF 32%, LVEDD 62 mm) remains NYHA class III with recurrent HF hospitalisations despite 6 months of maximally tolerated four-pillar GDMT and CRT. Echocardiography confirms severe ventricular secondary mitral regurgitation (EROA 0.42 cm², regurgitant volume 64 mL, PASP 52 mmHg) with suitable leaflet anatomy and preserved RV function. Based on COAPT, RESHAPE-HF2, and the 2025 ESC/EACTS VHD guidelines, what is the recommended intervention?',
    investigations: [
      { label: 'Echo (COAPT Criteria)', value: 'LVEF 32%, LVEDD 62 mm (<=70 mm), EROA 0.42 cm², RVol 64 mL, PASP 52 mmHg (<70 mmHg), suitable anatomy', abnormal: true },
    ],
    options: [
      'Transcatheter mitral edge-to-edge repair (M-TEER / MitraClip) — Class I/IIa in patients meeting COAPT criteria (persistent symptoms on maximal GDMT/CRT, severe SMR disproportionate to LV size with LVEF 20–50%, LVESD <=70 mm, PASP <=70 mmHg, no severe RV failure), reducing HF hospitalisations and all-cause mortality in COAPT (and confirmed for HFH/QoL in RESHAPE-HF2)',
      'Isolated surgical mitral valve replacement is Class I first-line over M-TEER for secondary MR without a CABG indication',
      'Withhold M-TEER because MITRA-FR proved edge-to-edge repair never helps secondary MR',
      'Stop sacubitril/valsartan and beta-blocker prior to M-TEER',
      'Perform percutaneous balloon mitral commissurotomy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In patients with severe ventricular secondary (functional) MR who remain symptomatic despite maximally optimised four-pillar GDMT and CRT (if indicated), patient selection explains the divergence between COAPT and MITRA-FR: COAPT enrolled patients with truly severe MR (mean EROA 0.41 cm²) relative to moderately dilated LVs (mean LVEDVi 101 mL/m², LVESD <=70 mm, LVEF 20–50%, PASP <=70 mmHg) on strict maximal GDMT, demonstrating dramatic reductions in HF hospitalisations (HR 0.53) AND all-cause mortality (HR 0.62, NNT ~6) sustained at 5 years! MITRA-FR enrolled patients with much larger, end-stage LVs (mean LVEDVi 135 mL/m²) and milder MR (mean EROA 0.31 cm²). Subsequently, RESHAPE-HF2 (NEJM 2024) confirmed M-TEER significantly reduces HF hospitalisations/CV death and improves KCCQ QoL in symptomatic moderate-to-severe functional MR on GDMT. Under the 2025 ESC/EACTS VHD guidelines, M-TEER is strongly recommended (Class I/IIa) in COAPT-like eligible patients.',
    incorrectOptionExplanations: {
      '1': 'Isolated mitral valve surgery for ventricular secondary MR carries high operative mortality without proven survival benefit (reserved mainly for concomitant CABG).',
      '2': 'COAPT (5-year survival & HFH benefit) and RESHAPE-HF2 (HFH/CV death & QoL benefit) established clear efficacy in properly selected patients on maximal GDMT.',
      '3': 'Maximal GDMT must be optimised BEFORE and continued AFTER M-TEER.',
      '4': 'Balloon mitral commissurotomy treats rheumatic mitral STENOSIS, not mitral regurgitation.',
    },
    pathophysiology:
      'When severe MR volume overload is disproportionate to LV dilatation, clipping the regurgitant orifice eliminates regurgitant volume, lowers LA/pulmonary pressure, and halts progressive LV remodelling.',
    clinicalReasoning:
      'Symptomatic HFrEF + max 4-pillar GDMT + CRT + severe SMR (EROA 0.42, LVEDD 62, LVEF 32%, PASP 52) = classic COAPT phenotype -> M-TEER!',
    clinicalManagementImplications:
      'Refer to the multidisciplinary Heart Team for TOE anatomical suitability confirmation and M-TEER while continuing all four GDMT pillars.',
    examinationPearl:
      'COAPT eligibility checklist for M-TEER in ventricular SMR: (1) Max GDMT + CRT first; (2) LVEF 20–50%; (3) LVESD <=70 mm; (4) PASP <=70 mmHg; (5) No severe RV dysfunction/severe TR; (6) Disproportionately severe MR (EROA >=0.30–0.40 cm²)! Reinforced by RESHAPE-HF2!',
    commonExaminationTrap:
      'Performing M-TEER before optimising GDMT/CRT, or choosing isolated mitral surgery over M-TEER for secondary MR.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-coapt', 'trial-mitra-fr', 'trial-reshape-hf2'],
    relatedModuleLinks: ['echo', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0473',
    batchId: 'phase-7a-batch-10',
    title: 'Severe symptomatic tricuspid regurgitation — transcatheter tricuspid edge-to-edge repair (T-TEER) in TRILUMINATE Pivotal',
    category: 'Valvular heart disease',
    subcategory: 'Tricuspid regurgitation — transcatheter intervention and TRILUMINATE',
    learningObjective: 'Interpret the TRILUMINATE Pivotal trial showing that tricuspid TEER (TriClip) is very safe, markedly reduces TR severity to <=moderate in ~87%, and significantly improves Kansas City Cardiomyopathy Questionnaire (KCCQ) quality of life proportional to TR reduction, though without 1-year mortality/HFH reduction.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '78-year-old woman with severe symptomatic atrial functional tricuspid regurgitation despite high-dose loop diuretics and spironolactone.',
    medicalHistory: 'Long-standing AF, LVEF 58%, preserved RV systolic function, normal pulmonary vascular resistance (PVR 1.8 WU), high surgical risk (TRI-SCORE elevated).',
    clinicalExamination: 'BP 122/72 mmHg, HR 72 bpm AF, massive CV waves in JVP, hepatomegaly, refractory lower-limb oedema.',
    clinicalVignette:
      'A 78-year-old high-surgical-risk woman with severe symptomatic atrial functional tricuspid regurgitation (preserved LVEF 58%, PVR 1.8 WU, suitable tricuspid leaflet coaptation gap <=7 mm) remains limited by fatigue and oedema despite loop diuretics and spironolactone. Based on the landmark TRILUMINATE Pivotal trial and 2025 ESC/EACTS VHD guidelines, which clinical outcome was specifically driven by tricuspid TEER (T-TEER) compared with medical therapy alone?',
    investigations: [
      { label: 'Echo & RHC', value: 'Severe functional TR (EROA 0.55 cm², VC 9 mm), coaptation gap 6 mm, preserved RV function, PVR 1.8 WU', abnormal: true },
    ],
    options: [
      'A 60% reduction in 1-year all-cause mortality with no change in quality of life',
      'High procedural safety (>98% freedom from major adverse events), durable reduction of TR to <=moderate in ~87% of patients, and a significant, clinically meaningful improvement in KCCQ quality-of-life score tightly correlated with the degree of TR reduction — without a statistically significant difference in 1-year all-cause mortality or HF hospitalisation',
      'Mandatory permanent pacemaker implantation in >50% of patients following T-TEER',
      'Complete contraindication to T-TEER whenever atrial fibrillation is present',
      'Routine replacement of diuretics with sildenafil in atrial functional TR with normal PVR',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the landmark TRILUMINATE Pivotal RCT (NEJM 2023, n=350 symptomatic severe TR patients at intermediate/high surgical risk), transcatheter tricuspid edge-to-edge repair (T-TEER / TriClip) met its hierarchical primary composite endpoint (win ratio 1.48, p=0.02), driven almost entirely by a substantial, durable improvement in KCCQ quality-of-life score (+12.3 vs +0.6 points, tightly proportional to TR reduction) alongside excellent procedural safety (98.3% free of MAE at 30 days) and reduction of TR to <=moderate in 87% of treated patients — while 1-year all-cause mortality and HF hospitalisations did not differ significantly between groups. Pre-procedural RHC is crucial to exclude severe pre-capillary PH (PVR >5 WU) where eliminating the TR pop-off risks RV failure.',
    incorrectOptionExplanations: {
      '0': 'TRILUMINATE Pivotal showed NO difference in 1-year all-cause mortality or HF hospitalisation; the win-ratio benefit was driven by major KCCQ quality-of-life gains.',
      '2': 'Unlike transcatheter tricuspid valve replacement (TTVR, e.g., EVOQUE, which has ~15% pacemaker rate), T-TEER has a very low (<1–2%) pacemaker rate.',
      '3': 'Atrial fibrillation is the #1 driver of atrial functional TR (~90% of TRILUMINATE patients had AF) and is not a contraindication.',
      '4': 'Pulmonary vasodilators (sildenafil) are not indicated in atrial functional TR with normal PVR (1.8 WU).',
    },
    pathophysiology:
      'Annular dilatation from chronic AF pulls tricuspid leaflets apart, causing massive regurgitant volume into the venae cavae and hepatic/renal congestion; edge-to-edge leaflet approximation restores coaptation and relieves venous congestion.',
    clinicalReasoning:
      'High-surgical-risk severe symptomatic TR + normal PVR + suitable gap -> TRILUMINATE Pivotal -> T-TEER is safe, cuts TR to <=moderate in ~87%, and drives major KCCQ QoL improvement (no 1-yr mortality difference).',
    clinicalManagementImplications:
      'Evaluate via Heart Team with 3D TOE and RHC (confirming absence of severe pre-capillary PH) before referring for T-TEER.',
    examinationPearl:
      'TRILUMINATE Pivotal (T-TEER for severe TR): Very safe (98% MAE-free, minimal pacemaker risk), reduces TR to <=moderate in 87%, drives large KCCQ QoL improvement (win ratio 1.48), NO 1-year mortality/HFH difference!',
    commonExaminationTrap:
      'Claiming TRILUMINATE Pivotal proved a 1-year all-cause mortality reduction, or skipping right heart catheterisation to rule out severe pre-capillary PH before tricuspid intervention.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-triluminate'],
    relatedModuleLinks: ['echo', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0474',
    batchId: 'phase-7a-batch-10',
    title: 'Low-dose dobutamine stress echocardiography (DSE) in classical low-flow, low-gradient aortic stenosis',
    category: 'Echocardiography principles',
    subcategory: 'Stress echocardiography — true-severe vs pseudo-severe AS and flow reserve',
    learningObjective: 'Interpret low-dose dobutamine stress echocardiography (up to 20 mcg/kg/min) in classical LFLG AS (LVEF <50%, AVA <=1.0 cm², MG <40 mmHg): flow reserve = >=20% stroke volume increase; true-severe AS = MG rises >=40 mmHg (or Vmax >=4.0 m/s) while AVA stays <=1.0 cm²; pseudo-severe AS = AVA opens >1.0 cm² with MG <40 mmHg; no flow reserve -> CT aortic valve calcium score!',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '74-year-old man with HFrEF (LVEF 34%) and suspected severe aortic stenosis with a low resting gradient.',
    medicalHistory: 'Prior anterior MI; resting TTE shows LVEF 34%, SVi 28 mL/m², AVA 0.82 cm², mean gradient 24 mmHg.',
    clinicalExamination: 'BP 110/70 mmHg, HR 72 bpm, soft ejection systolic murmur, bibasal crackles.',
    clinicalVignette:
      'A 74-year-old man with classical low-flow, low-gradient aortic stenosis (LVEF 34%, SVi 28 mL/m², AVA 0.82 cm², mean gradient 24 mmHg) undergoes low-dose dobutamine stress echocardiography (up to 20 mcg/kg/min). At peak low-dose dobutamine, stroke volume increases by 28%, mean transaortic gradient rises to 46 mmHg (Vmax 4.3 m/s), and calculated AVA remains fixed at 0.86 cm². How should this DSE result be classified and managed?',
    investigations: [
      { label: 'Low-Dose DSE Peak', value: 'SV increased +28% (>=20% flow reserve); AV MG rose 24 -> 46 mmHg (Vmax 4.3 m/s); AVA remained 0.86 cm² (<=1.0)', abnormal: true },
    ],
    options: [
      'Pseudo-severe aortic stenosis — defer valve intervention and treat cardiomyopathy medically only',
      'Absent contractile/flow reserve — DSE is non-diagnostic so no decision can be made',
      'True-severe classical low-flow, low-gradient aortic stenosis WITH intact contractile/flow reserve (SV increase >=20%, MG >=40 mmHg, AVA <=1.0 cm²) — Class I indication for aortic valve intervention (TAVI or SAVR via Heart Team)',
      'Dynamic LVOT obstruction unrelated to the aortic valve — start high-dose beta-blockers and avoid AVR',
      'Normal valve function — repeat TTE in 5 years',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In classical low-flow, low-gradient AS (LVEF <50%, AVA <=1.0 cm², MG <40 mmHg, SVi <=35 mL/m²), low-dose dobutamine stress echocardiography (5 -> 10 -> 15 -> 20 mcg/kg/min; NEVER full-dose 40 mcg/kg/min ischaemia protocol!) differentiates true-severe AS from pseudo-severe AS (primary cardiomyopathy unable to push open a moderately diseased valve): (1) Contractile/flow reserve is present if stroke volume rises >=20% (+28% here); (2) TRUE-SEVERE AS: mean gradient rises >=40 mmHg (or Vmax >=4.0 m/s) while AVA remains <=1.0 cm² -> Class I, Level B indication for AVR (SAVR or TAVI); (3) PSEUDO-SEVERE AS: AVA opens to >1.0 cm² while MG stays <40 mmHg -> treat with HFrEF GDMT, NOT AVR; (4) NO FLOW RESERVE (SV rise <20%): calculate projected AVA or perform non-contrast CT aortic valve calcium scoring (severe >=2,000 AU men / >=1,200 AU women).',
    incorrectOptionExplanations: {
      '0': 'In pseudo-severe AS, AVA opens >1.0 cm² while mean gradient stays <40 mmHg; here AVA stayed fixed at 0.86 cm² and MG surged to 46 mmHg.',
      '1': 'Stroke volume rose by 28% (>=20%), proving intact contractile/flow reserve.',
      '3': 'The gradient is fixed across the calcified aortic valve (AVA 0.86 cm²), not dynamic LVOT SAM.',
      '4': 'True-severe symptomatic AS with LVEF 34% carries dismal prognosis without AVR.',
    },
    pathophysiology:
      'Increased transvalvular flow under low-dose dobutamine reveals the fixed rigid anatomic orifice of true-severe calcific AS (rising gradient with static AVA <=1.0 cm²), whereas pliable mildly stenotic cusps open further (>1.0 cm²) in pseudo-severe AS.',
    clinicalReasoning:
      'Classical LFLG AS + low-dose DSE -> SV +28% (flow reserve present) + MG 46 (>=40) + AVA 0.86 (<=1.0) = TRUE-SEVERE AS -> Class I aortic valve intervention (TAVI or SAVR)!',
    clinicalManagementImplications:
      'Refer to Heart Team for timely TAVI or SAVR alongside guideline-directed HFrEF pharmacotherapy.',
    examinationPearl:
      'Low-dose DSE in classical LFLG AS: Flow reserve = SV rise >=20%. True-severe AS = MG >=40 mmHg & AVA <=1.0 cm² (Class I AVR!). Pseudo-severe = AVA >1.0 cm² & MG <40 (GDMT only!). No flow reserve -> CT AV calcium score (>=2,000 M / >=1,200 F)!',
    commonExaminationTrap:
      'Misclassifying fixed AVA <=1.0 cm² with MG >=40 mmHg as pseudo-severe AS, or forgetting CT calcium scoring when contractile reserve is absent.',
    guidelineIds: [
      { id: 'ase-2020-stress-echo', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0475',
    batchId: 'phase-7a-batch-10',
    title: 'Echocardiographic distinction of constrictive pericarditis from restrictive cardiomyopathy — annulus reversus and hepatic vein expiratory reversal',
    category: 'Echocardiography principles',
    subcategory: 'Constrictive pericarditis versus restrictive cardiomyopathy Doppler criteria',
    learningObjective: 'Apply the Mayo Clinic / ASE echocardiographic diagnostic triad for constrictive pericarditis: ventricular septal bounce/respirophasic shift, preserved/elevated medial e\' >=9 cm/s with annulus reversus (medial e\' > lateral e\'), and hepatic vein expiratory diastolic flow reversal (ratio >=0.8).',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '59-year-old man with prior cardiac surgery 3 years ago presenting with ascites, peripheral oedema, and Kussmaul sign.',
    medicalHistory: 'CABG 3 years ago; normal LVEF 60%, normal wall thickness, no severe valve disease.',
    clinicalExamination: 'BP 112/72 mmHg, JVP markedly elevated with steep Y descent and Kussmaul sign, hepatomegaly, ascites.',
    clinicalVignette:
      'A 59-year-old man 3 years post-CABG presents with refractory right heart failure, ascites, and Kussmaul sign. Transthoracic echocardiography reveals respirophasic interventricular septal bounce, mitral inflow E velocity decreasing by 32% on inspiration, septal (medial) tissue Doppler e\' 13 cm/s, lateral e\' 8 cm/s ("annulus reversus"), and prominent EXPIRATORY diastolic flow reversal in the hepatic veins. Which diagnosis is established by these Doppler hallmarks?',
    investigations: [
      { label: 'Tissue Doppler & Septum', value: 'Respirophasic septal bounce; medial e\' 13 cm/s > lateral e\' 8 cm/s (annulus reversus)', abnormal: true },
      { label: 'Mitral & Hepatic Doppler', value: '32% inspiratory mitral E drop; prominent EXPIRATORY hepatic vein diastolic reversal', abnormal: true },
    ],
    options: [
      'Infiltrative restrictive cardiomyopathy (cardiac amyloidosis)',
      'Severe acute cardiac tamponade requiring immediate needle pericardiocentesis',
      'Right ventricular outflow tract obstruction',
      'Chronic constrictive pericarditis — distinguished from restrictive cardiomyopathy by preserved/high medial e\' (>=9 cm/s), annulus reversus (medial e\' > lateral e\' due to lateral pericardial tethering), septal bounce, and expiratory hepatic vein diastolic flow reversal',
      'Severe primary tricuspid stenosis',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Distinguishing constrictive pericarditis (potentially curable via anti-inflammatory therapy if transient/inflamed or surgical pericardiectomy if chronic/calcific) from restrictive cardiomyopathy is a classic echocardiography board staple. In restrictive cardiomyopathy, intrinsic myocardial stiffness depresses BOTH medial and lateral e\' (<7–8 cm/s) and lateral e\' remains > medial e\'. In CONSTRICTIVE PERICARDITIS, intrinsic septal myocardium is healthy while the rigid pericardial shell tethers the lateral annulus — creating preserved/augmented medial e\' (>=9 cm/s) that EXCEEDS lateral e\' ("ANNULUS REVERSUS")! Combined with respirophasic septal shift (ventricular interdependence) and prominent EXPIRATORY hepatic vein diastolic flow reversal (sensitivity/specificity >85–90% in the Mayo Clinic criteria), constrictive pericarditis is definitively diagnosed.',
    incorrectOptionExplanations: {
      '0': 'Restrictive cardiomyopathy reduces both medial and lateral e\' (<7–8 cm/s), lacks annulus reversus, and shows inspiratory (not expiratory) hepatic reversal or minimal respiratory inflow variation.',
      '1': 'Tamponade demonstrates a significant pericardial effusion with chamber collapse, not chronic post-CABG pericardial tethering with annulus reversus.',
      '2': 'RVOT obstruction causes high systolic RVOT Doppler velocity, not annulus reversus and expiratory hepatic reversal.',
      '4': 'Tricuspid stenosis produces a high diastolic transtricuspid gradient with doming thickened tricuspid leaflets.',
    },
    pathophysiology:
      'The rigid pericardium isolates intracardiac chambers from intrathoracic pressure drops during inspiration (causing ventricular interdependence) and physically tethers the lateral mitral annulus while sparing longitudinal septal motion (medial e\' > lateral e\').',
    clinicalReasoning:
      'Post-CABG + ascites/Kussmaul + septal bounce + medial e\' 13 > lateral e\' 8 (annulus reversus) + EXPIRATORY hepatic vein reversal = Constrictive Pericarditis (Mayo Clinic criteria)!',
    clinicalManagementImplications:
      'Perform cardiac MRI/CT to evaluate pericardial inflammation (transient constriction responsive to NSAIDs/colchicine/steroids) versus chronic calcific constriction requiring pericardiectomy.',
    examinationPearl:
      'Constrictive Pericarditis Echo Triad (Mayo): (1) Respirophasic septal bounce; (2) Medial e\' >=9 cm/s AND medial e\' > lateral e\' (ANNULUS REVERSUS!); (3) EXPIRATORY hepatic vein diastolic reversal! (Restrictive CMP has LOW medial & lateral e\' <7 cm/s!)',
    commonExaminationTrap:
      'Confusing expiratory hepatic vein reversal (constriction) with inspiratory reversal, or misinterpreting high medial e\' as "normal" rather than recognising annulus reversus.',
    guidelineIds: [
      { id: 'ase-2025-diastolic-function', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'cmr', 'haemodynamics'],
  }),
];
