/**
 * Phase 7A General Cardiology Question Bank — Batch 3B (GC-0114 to GC-0125)
 * Categories: Arrhythmias (3), EP & Devices (3), Valvular Heart Disease (5), Echocardiography Principles (1).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_03B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0114',
    batchId: 'phase-7a-batch-03',
    title: 'Exertional syncope during swimming with broad-based QT prolongation in a teenager',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies — Long QT syndrome (LQT1)',
    learningObjective: 'Identify LQT1 genotype-phenotype triggers and select Class I non-selective beta-blocker therapy (nadolol or propranolol) with QT-drug avoidance.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '19-year-old woman brought to clinic after a near-drowning syncopal event while swimming.',
    medicalHistory: 'Healthy university student taking no regular medications. Suddenly lost consciousness while swimming laps and was pulled from the pool recovering quickly. Maternal aunt died suddenly aged 24.',
    clinicalExamination: 'Normal cardiovascular examination, BP 112/68 mmHg, HR 66 bpm regular, normal serum potassium (4.3 mmol/L) and magnesium (0.86 mmol/L).',
    clinicalVignette:
      'A 19-year-old woman experiences sudden syncope without prodrome while swimming in a pool. Echocardiography shows a structurally normal heart and electrolytes are normal. Her resting 12-lead ECG demonstrates sinus rhythm with broad-based prolonged T waves and a corrected QT interval (QTc, Bazett) of 512 ms. Genetic testing subsequently identifies a pathogenic loss-of-function variant in KCNQ1 (Long QT syndrome type 1, LQT1). What is the most appropriate first-line pharmacological and preventive therapy?',
    investigations: [
      { label: '12-lead ECG', value: 'Sinus rhythm 66 bpm; broad-based T waves; QTc 512 ms', abnormal: true },
      { label: 'Genetics & echo', value: 'Pathogenic KCNQ1 variant (LQT1); structurally normal heart', abnormal: true },
    ],
    options: [
      'Oral metoprolol succinate as preferred beta-blocker over non-selective agents',
      'Immediate prophylactic subcutaneous ICD implantation without beta-blocker therapy',
      'Oral mexiletine monotherapy because KCNQ1 responds selectively to late sodium blockade',
      'Non-selective beta-blocker therapy (nadolol or propranolol, Class I), strict avoidance of QT-prolonging drugs (crediblemeds.org), maintenance of normal K+/Mg2+, and avoidance of unsupervised swimming',
      'Oral amiodarone 200 mg daily to suppress torsades de pointes',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'LQT1 (KCNQ1 loss-of-function affecting slow delayed rectifier potassium current IKs) characteristically triggers adrenergic torsades de pointes during physical exertion and especially SWIMMING. Under the 2022 ESC VA/SCD Guidelines, NON-SELECTIVE beta-blockers — specifically NADOLOL (preferred) or PROPRANOLOL (Class I, Level B) — are far more effective than beta-1 selective agents (metoprolol/atenolol) in reducing arrhythmic events in LQT1/LQT2, alongside universal QT-drug avoidance, electrolyte repletion during diarrhoea/vomiting, avoidance of unsupervised swimming, and family cascade screening.',
    incorrectOptionExplanations: {
      '0': 'Beta-1 selective agents (metoprolol, atenolol) have significantly higher breakthrough cardiac event rates than non-selective nadolol or propranolol in congenital LQTS.',
      '1': 'ICD implantation in LQT1 is reserved for prior cardiac arrest or recurrent syncope/torsades DESPITE optimised non-selective beta-blocker therapy (not first-line without beta-blocker).',
      '2': 'Mexiletine (late INa blocker) is specifically genotype-targeted for LQT3 (SCN5A gain-of-function), not LQT1.',
      '4': 'Amiodarone markedly prolongs the QT interval and is contraindicated in congenital Long QT syndrome.',
    },
    pathophysiology:
      'Loss-of-function KCNQ1 variants impair adrenergic augmentation of IKs during tachycardia, preventing normal physiological QT shortening during exercise/swimming and provoking early afterdepolarisations and torsades de pointes.',
    clinicalReasoning:
      'Master the 3 classic LQTS genotypes: LQT1 (KCNQ1 -> exercise/swimming, broad T wave -> nadolol/propranolol); LQT2 (KCNH2 -> auditory startle/alarm clocks & postpartum, notched low-amplitude T wave -> nadolol/propranolol + strict K+ maintenance); LQT3 (SCN5A gain-of-function -> sleep/rest bradycardia, long flat ST segment with late peaked T wave -> mexiletine + beta-blocker).',
    clinicalManagementImplications:
      'Start nadolol (or propranolol), provide crediblemeds.org medication avoidance card, maintain K+ >4.0 mmol/L during intercurrent illness, advise against unsupervised swimming, and arrange first-degree family ECG + KCNQ1 testing.',
    examinationPearl:
      'Congenital LQTS first-line drug: NON-SELECTIVE beta-blocker (NADOLOL preferred over propranolol; avoid metoprolol!). LQT1 = KCNQ1/swimming; LQT2 = KCNH2/auditory & postpartum; LQT3 = SCN5A/sleep (responds to mexiletine).',
    commonExaminationTrap:
      'Prescribing metoprolol instead of nadolol/propranolol, or implanting an ICD before trialling non-selective beta-blocker therapy in LQT1.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0115',
    batchId: 'phase-7a-batch-03',
    title: 'Exercise-induced bidirectional ventricular tachycardia with a normal resting ECG',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies — CPVT',
    learningObjective: 'Diagnose catecholaminergic polymorphic ventricular tachycardia (CPVT) and apply nadolol plus flecainide escalation while recognising ICD shock-storm hazards.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '16-year-old boy referred after collapsing twice while sprinting during athletics.',
    medicalHistory: 'No structural heart disease; normal baseline QTc (402 ms). Both collapses occurred at peak exertion with rapid spontaneous recovery.',
    clinicalExamination: 'Normal physical examination; resting HR 64 bpm, BP 110/64 mmHg.',
    clinicalVignette:
      'A 16-year-old boy with two episodes of exertional syncope has a completely normal resting 12-lead ECG (QTc 402 ms, no Brugada pattern, no epsilon waves) and normal cardiac MRI. During a supervised exercise treadmill test, once heart rate crosses 130 bpm he develops progressively frequent monomorphic PVCs, polymorphic couplets, and a brief 8-beat run of bidirectional ventricular tachycardia (alternating QRS axis beat-to-beat), which resolves immediately upon stopping exercise. Genetic testing reveals a pathogenic RYR2 variant, confirming catecholaminergic polymorphic ventricular tachycardia (CPVT). Despite starting maximal tolerated nadolol, repeat exercise testing still induces polymorphic couplets and brief NSVT. What is the most appropriate next therapeutic escalation?',
    investigations: [
      { label: 'Resting ECG & CMR', value: 'Normal resting ECG (QTc 402 ms); structurally normal heart on CMR' },
      { label: 'Exercise stress test & genetics', value: 'Bidirectional VT at HR >130 bpm; pathogenic RYR2 mutation (CPVT); persistent couplets/NSVT on nadolol', abnormal: true },
    ],
    options: [
      'Stop nadolol and implant a single-chamber ICD as standalone monotherapy',
      'Switch nadolol to oral digoxin to suppress exercise-induced bidirectional VT',
      'Initiate oral amiodarone monotherapy and permit competitive sprinting',
      'Perform immediate endocardial radiofrequency catheter ablation of the RVOT',
      'Add oral flecainide on top of nadolol (Class IIa/I in ESC VA/SCD Guidelines) and restrict competitive/strenuous exercise, reserving left cardiac sympathetic denervation (LCSD) and carefully programmed ICD (with nadolol+flecainide) for refractory arrhythmic syncope or aborted arrest',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'CPVT (most commonly autosomal dominant RYR2 cardiac ryanodine receptor gain-of-function) causes adrenergic delayed afterdepolarisations and classic bidirectional/polymorphic VT during exercise despite a completely NORMAL resting ECG. First-line therapy is a non-selective beta-blocker (nadolol, Class I) plus strict avoidance of competitive/strenuous exercise. When exercise-induced arrhythmias persist on maximally tolerated nadolol, adding FLECAINIDE (which directly inhibits RyR2-mediated diastolic Ca2+ leak and Nav1.5 triggered activity) is strongly recommended (Class IIa in 2022 ESC VA/SCD Guidelines) — and left cardiac sympathetic denervation (LCSD) is added if refractory. Crucially, ICD shocks in CPVT are painful, trigger massive catecholamine surges, and can provoke FATAL electrical storm — so ICDs must NEVER replace maximal medical therapy and must be programmed with very high rate cut-offs and long detection delays.',
    incorrectOptionExplanations: {
      '0': 'An ICD without maximal beta-blocker (+ flecainide) in CPVT is notoriously dangerous because shocks trigger catecholamine surges that drive fatal incessant polymorphic VT/VF storm.',
      '1': 'Digoxin increases intracellular sarcoplasmic reticulum calcium overload (actually causing bidirectional VT itself!) and is strictly contraindicated in CPVT.',
      '2': 'Amiodarone is ineffective in CPVT and strenuous competitive sprinting is strictly prohibited.',
      '3': 'CPVT is a global cellular calcium-handling channelopathy, not a focal ablative substrate.',
    },
    pathophysiology:
      'RYR2 (or autosomal recessive CASQ2) mutations cause diastolic sarcoplasmic reticulum calcium leak during β-adrenergic stimulation, activating the Na+/Ca2+ exchanger (NCX) to generate delayed afterdepolarisations and bidirectional/polymorphic VT.',
    clinicalReasoning:
      'Think CPVT whenever a young patient has exertional syncope + completely NORMAL resting ECG/QTc/echo + exercise-induced escalating PVCs -> bidirectional VT at HR ~120–130 bpm. Stepwise CPVT ladder: (1) Nadolol + exercise restriction -> (2) Add Flecainide -> (3) Left cardiac sympathetic denervation (LCSD) -> (4) ICD only if aborted arrest or refractory syncope on optimal medical therapy + LCSD.',
    clinicalManagementImplications:
      'Continue maximal nadolol, add flecainide (confirm suppression on repeat exercise test), prohibit competitive/strenuous sports, consider LCSD if arrhythmia persists, and perform RYR2 cascade family screening.',
    examinationPearl:
      'CPVT = normal resting ECG + exercise bidirectional VT (RYR2) -> Nadolol first, then ADD FLECAINIDE (blocks RyR2 Ca2+ leak!), then LCSD; ICD shocks alone trigger fatal adrenergic storm!',
    commonExaminationTrap:
      'Relying on an ICD without nadolol/flecainide in CPVT or missing CPVT because the resting ECG and QTc are completely normal.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0116',
    batchId: 'phase-7a-batch-03',
    title: 'Recently diagnosed atrial fibrillation in an older adult with multiple cardiovascular comorbidities',
    category: 'Arrhythmias',
    subcategory: 'Early rhythm control in atrial fibrillation (EAST-AFNET 4)',
    learningObjective: 'Contrast EAST-AFNET 4 with historical AFFIRM findings to apply early rhythm control in newly diagnosed AF with cardiovascular comorbidities.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '71-year-old man diagnosed with persistent atrial fibrillation 6 weeks ago.',
    medicalHistory: 'Hypertension, type 2 diabetes mellitus, and prior transient ischaemic attack (CHA2DS2-VA 4). Currently anticoagulated on apixaban 5 mg BID and rate-controlled on bisoprolol 5 mg (HR 78 bpm); mildly symptomatic (EHRA Class IIa). Normal LVEF 58% and mild LA enlargement (LAVI 36 mL/m²).',
    clinicalExamination: 'BP 130/76 mmHg, HR 78 bpm irregularly irregular, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 71-year-old man with hypertension, type 2 diabetes, and prior TIA (CHA2DS2-VA 4) was diagnosed with atrial fibrillation 6 weeks ago. He is anticoagulated with apixaban 5 mg twice daily and well rate-controlled at 78 bpm with mild symptoms (EHRA IIa) and preserved LVEF (58%). A trainee suggests deferring rhythm control indefinitely based on the 2002 AFFIRM trial showing no survival benefit of rhythm over rate control. Based on the contemporary EAST-AFNET 4 trial and 2024 ESC / 2023 ACC-AHA AF Guidelines, what is the most accurate evidence-based response?',
    investigations: [
      { label: 'AF timeline & risk', value: 'Diagnosed 6 weeks ago (<1 year); CHA2DS2-VA 4; mild symptoms (EHRA IIa)' },
      { label: 'Transthoracic echo', value: 'LVEF 58%, mild LA dilatation (LAVI 36 mL/m²), no significant valve disease' },
    ],
    options: [
      'In EAST-AFNET 4, systematic early rhythm control (within 12 months of AF diagnosis) alongside uninterrupted anticoagulation significantly reduced cardiovascular death, stroke, and hospitalisation for HF or ACS (HR 0.79) compared with usual rate-control-first care',
      'EAST-AFNET 4 showed early rhythm control is beneficial ONLY in completely asymptomatic patients who discontinue oral anticoagulation once sinus rhythm is restored',
      'EAST-AFNET 4 confirmed AFFIRM by showing zero reduction in cardiovascular death or stroke with early rhythm control',
      'Early rhythm control in EAST-AFNET 4 required pulmonary vein isolation as mandatory first-line therapy in 100% of randomised patients',
      'Rhythm control is contraindicated in patients older than 70 years with hypertension and diabetes',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In EAST-AFNET 4 (n=2,789 patients diagnosed with AF ≤12 months earlier, age >75 or prior stroke/TIA or ≥2 CV comorbidities), systematic early rhythm control (antiarrhythmic drugs such as flecainide/dronedarone/amiodarone and/or catheter ablation) added to uninterrupted oral anticoagulation and comorbidity management significantly reduced the primary composite of cardiovascular death, stroke, or hospitalisation for worsening HF or ACS by 21% (HR 0.79, p=0.005) — including significant reductions in cardiovascular death and stroke — without excess safety events. Crucially, unlike AFFIRM (where many rhythm-arm patients inappropriately stopped warfarin and had older-era drugs without ablation), EAST-AFNET 4 kept >90% continuously anticoagulated and intervened early before irreversible atrial remodelling.',
    incorrectOptionExplanations: {
      '1': 'Continuous oral anticoagulation guided by stroke risk (CHA2DS2-VA) REGARDLESS of restored sinus rhythm was a foundational pillar of EAST-AFNET 4 — stopping anticoagulation was a major flaw of AFFIRM.',
      '2': 'EAST-AFNET 4 overturned the assumption that rhythm and rate control carry identical hard clinical outcomes when initiated EARLY (<12 months) with modern anticoagulation and rhythm strategies.',
      '3': 'In EAST-AFNET 4, initial rhythm control was predominantly antiarrhythmic drugs (~87% initially, with ~19% undergoing catheter ablation by 2 years), demonstrating benefit from an overall early rhythm strategy.',
      '4': 'Age >70 with comorbidities (CHA2DS2-VASc ≥4) actually derived the LARGEST absolute benefit from early rhythm control in EAST-AFNET 4 subgroup analyses.',
    },
    pathophysiology:
      'AF begets AF through rapid electrical and structural atrial fibrosis/remodelling; restoring sinus rhythm within the first year preserves atrial mechanical/electrical integrity and reduces thromboembolic and heart failure progression.',
    clinicalReasoning:
      'Compare AFFIRM (2002: long-standing AF, warfarin frequently stopped in sinus rhythm, no ablation -> neutral) vs EAST-AFNET 4 (2020: AF ≤12 months + CV comorbidities, continuous DOAC/VKA, modern AADs + ablation -> 21% reduction in CV death/stroke/HF/ACS). Both 2024 ESC and 2023 ACC/AHA AF Guidelines endorse considering early rhythm control (Class IIa) in eligible recently diagnosed AF patients.',
    clinicalManagementImplications:
      'Continue apixaban uninterrupted regardless of rhythm, optimise BP/diabetes/weight, and initiate an early rhythm control strategy (antiarrhythmic drug tailored to structural heart disease — e.g., flecainide/dronedarone if normal LV/no CAD — or catheter ablation).',
    examinationPearl:
      'EAST-AFNET 4 (AF diagnosed ≤12 months + CV risk factors): Early rhythm control + UNINTERRUPTED anticoagulation cut CV death, stroke, and HF/ACS hospitalisation by 21% (HR 0.79).',
    commonExaminationTrap:
      'Citing the 2002 AFFIRM trial to withhold early rhythm control in newly diagnosed (<1 year) AF with cardiovascular comorbidities, or stopping anticoagulation after sinus rhythm restoration.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-east-afnet-4', 'trial-affirm'],
    relatedModuleLinks: ['trials', 'guidelines', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0117',
    batchId: 'phase-7a-batch-03',
    title: 'Incidental Mobitz type II second-degree atrioventricular block on preoperative ECG',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Permanent pacemaker indications in bradyarrhythmias',
    learningObjective: 'Distinguish infranodal Mobitz type II AV block (Class I pacing regardless of symptoms) from benign nodal Mobitz type I Wenckebach block.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '72-year-old man undergoing routine preoperative assessment for elective hernia repair.',
    medicalHistory: 'Mild hypertension on amlodipine 5 mg; takes NO beta-blockers, calcium channel blockers (non-DHP), digoxin, or antiarrhythmics. Reports no syncope, dizziness, or dyspnoea.',
    clinicalExamination: 'BP 134/76 mmHg, pulse 54 bpm with regular dropped beats, normal cardiac examination, electrolytes normal.',
    clinicalVignette:
      'A completely asymptomatic 72-year-old man on amlodipine monotherapy undergoes a routine preoperative 12-lead ECG prior to elective inguinal hernia repair. The ECG demonstrates sinus rhythm with a constant PR interval of 180 ms before and after intermittent non-conducted P waves (3:2 and 4:3 conduction) accompanied by a wide QRS complex (138 ms, left bundle branch block morphology). Serum potassium, calcium, troponin, and thyroid function are normal, and echocardiography shows normal LVEF (60%) without structural heart disease. What is the most appropriate management?',
    investigations: [
      { label: '12-lead ECG', value: 'Constant PR 180 ms with sudden dropped QRS (Mobitz II AV block) + wide QRS (138 ms, LBBB)', abnormal: true },
      { label: 'Reversible causes screen', value: 'Normal K+, Ca2+, TSH, troponin; no AV-blocking medications; LVEF 60%' },
    ],
    options: [
      'Clear for surgery and observe conservatively because permanent pacing is never indicated in asymptomatic AV block',
      'Recommend permanent pacemaker implantation (Class I) despite absence of symptoms because acquired Mobitz type II AV block reflects unstable infranodal His–Purkinje disease with high risk of sudden progression to complete heart block and asystole',
      'Prescribe oral theophylline 200 mg twice daily as definitive long-term therapy',
      'Perform exercise stress testing because Mobitz type II reliably improves with sympathetic stimulation',
      'Cancel hernia repair permanently and implant an implantable loop recorder only',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Constant PR intervals surrounding abruptly dropped QRS complexes with a wide QRS (LBBB) define acquired MOBITZ TYPE II second-degree AV block, which almost universally localises below the AV node within the His–Purkinje system. Because infranodal disease progresses unpredictably to complete AV block with slow/unreliable ventricular escape or sudden ventricular asystole, BOTH the 2021 ESC Cardiac Pacing/CRT Guidelines and the 2018 ACC/AHA/HRS Bradycardia Guideline assign a Class I indication for PERMANENT PACEMAKER IMPLANTATION regardless of whether the patient currently has symptoms (once reversible causes are excluded).',
    incorrectOptionExplanations: {
      '0': 'While asymptomatic Mobitz type I (Wenckebach) AV block at the AV node is managed conservatively, acquired Mobitz type II, advanced (high-grade) 2nd-degree, and 3rd-degree AV block carry Class I pacing mandates EVEN WHEN ASYMPTOMATIC.',
      '2': 'Oral theophylline is not a safe or guideline-indicated substitute for permanent pacing in infranodal Mobitz type II AV block.',
      '3': 'Exercise increases sinus atrial rate and typically WORSENS (not improves) infranodal Mobitz type II AV block because His–Purkinje refractoriness fails to shorten with catecholamines.',
      '4': 'An implantable loop recorder only records rhythms and provides zero protection against sudden complete heart block and asystole.',
    },
    pathophysiology:
      'Infranodal conduction block occurs in diseased His–Purkinje fibres obeying "all-or-none" conduction (constant PR interval before sudden failure) rather than decremental AV nodal conduction (progressive PR lengthening in Mobitz I).',
    clinicalReasoning:
      'Memorise the Class I permanent pacing indications that apply REGARDLESS OF SYMPTOMS (no reversible cause): (1) Acquired complete (3rd-degree) AV block; (2) Acquired Mobitz type II 2nd-degree AV block; (3) High-grade/advanced AV block (≥2 consecutive non-conducted P waves); (4) Alternating bundle branch block (RBBB alternating with LBBB).',
    clinicalManagementImplications:
      'Defer elective hernia surgery briefly, implant a dual-chamber permanent pacemaker (or physiological conduction system pacing / CRT if high pacing burden with reduced LVEF), then clear safely for elective surgery.',
    examinationPearl:
      'Acquired Mobitz Type II, High-Grade/Complete AV block, and Alternating BBB are Class I indications for permanent pacing EVEN IF COMPLETELY ASYMPTOMATIC — and exercise WORSENS infranodal Mobitz II block!',
    commonExaminationTrap:
      'Withholding permanent pacing because the patient feels well, confusing infranodal Mobitz type II with benign AV-nodal Mobitz type I (Wenckebach).',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-hrs-2018-bradycardia', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0118',
    batchId: 'phase-7a-batch-03',
    title: 'Physiological pacing strategy for complete heart block with mildly reduced ejection fraction',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Conduction system pacing and biventricular pacing',
    learningObjective: 'Apply the 2023 HRS Physiologic Pacing and 2021 ESC Pacing/CRT Guidelines to prevent pacing-induced cardiomyopathy in patients needing >40% ventricular pacing with LVEF 36–50%.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '68-year-old man admitted with symptomatic complete atrioventricular block.',
    medicalHistory: 'Hypertension and mildly reduced LV systolic function (LVEF 42%) with non-obstructive coronary arteries. No prior sustained ventricular arrhythmia.',
    clinicalExamination: 'BP 118/66 mmHg, HR 38 bpm escape rhythm, mild dyspnoea, clear lungs.',
    clinicalVignette:
      'A 68-year-old man presents with symptomatic complete atrioventricular block (junctional escape 38 bpm) and is expected to require >90% ventricular pacing. Echocardiography reveals mildly reduced left ventricular systolic function (LVEF 42%) without obstructive coronary artery disease or scar on CMR. Under the 2023 HRS/APHRS/LAHRS Guideline on Cardiac Physiologic Pacing and the 2021 ESC Pacing/CRT Guidelines (BLOCK-HF), which ventricular pacing strategy is recommended over conventional right ventricular apical pacing?',
    investigations: [
      { label: 'ECG & pacing expectation', value: 'Complete AV block (escape 38 bpm); anticipated ventricular pacing burden >90%', abnormal: true },
      { label: 'Echocardiography', value: 'LVEF 42% (mildly reduced), normal valves, no focal wall motion defect', abnormal: true },
    ],
    options: [
      'Conventional single-chamber VVIR right ventricular apical pacemaker',
      'Standard dual-chamber DDD pacemaker with right ventricular apical lead only',
      'Cardiac physiologic pacing — either biventricular CRT pacing (Class I in ESC for LVEF <40% / Class IIa in HRS for LVEF 36–50% with >20–40% anticipated pacing) OR conduction system pacing (left bundle branch area pacing / His bundle pacing) to preserve physiological ventricular synchrony and prevent pacing-induced heart failure',
      'Subcutaneous ICD (S-ICD) implantation as standalone therapy',
      'Leadless right ventricular apical pacemaker only because leadless devices restore physiological synchrony',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In patients with AV block requiring substantial ventricular pacing (>20–40%) who already have reduced or mildly reduced LV systolic function (LVEF 36–50% in HRS 2023 / LVEF ≤50% in BLOCK-HF / LVEF <40% Class I in ESC 2021), conventional right ventricular apical pacing causes severe electrical dyssynchrony and accelerates heart failure progression. Both the 2023 HRS Physiologic Pacing Guideline (Class IIa for LVEF 36–50% with substantial anticipated RV pacing; Class I if LVEF ≤35%) and 2021 ESC Pacing/CRT Guidelines (BLOCK-HF) recommend CARDIAC PHYSIOLOGIC PACING — biventricular CRT or conduction system pacing (left bundle branch area pacing [LBBAP] or His-bundle pacing) — rather than conventional RV apical pacing.',
    incorrectOptionExplanations: {
      '0': 'Single-chamber VVIR RV apical pacing sacrifices both AV synchrony and interventricular synchrony, markedly increasing HF hospitalisations and AF.',
      '1': 'Standard DDD RV apical pacing preserves AV synchrony but imposes >90% dyssynchronous RV pacing on an already vulnerable LVEF 42% ventricle.',
      '3': 'A subcutaneous ICD (S-ICD) cannot provide chronic bradycardia antibradycardia pacing and is strictly contraindicated when permanent pacing is needed.',
      '4': 'Standard right ventricular leadless pacemakers still pace from the RV myocardium/apex and do not deliver physiological conduction system or biventricular synchrony.',
    },
    pathophysiology:
      'Direct capture of the left bundle branch area (LBBAP) or simultaneous biventricular pacing maintains rapid physiological Purkinje-mediated LV activation (narrow paced QRS and fast LV activation time), preventing the septal-to-lateral mechanical delay that causes pacing-induced cardiomyopathy.',
    clinicalReasoning:
      'Compare conduction system pacing options from the 2023 HRS Guideline: LBBAP has largely overtaken His-bundle pacing (HBP) for infranodal AV block because LBBAP achieves lower, more stable pacing thresholds, better R-wave sensing, and paces DISTAL to most His-bundle block sites while still maintaining physiological narrow LV activation.',
    clinicalManagementImplications:
      'Implant either biventricular CRT-P or left bundle branch area pacing (LBBAP) with atrial synchrony, optimise HFmrEF medical therapy (SGLT2i, ACEi/ARNI, beta-blocker, MRA), and follow LVEF serially.',
    examinationPearl:
      'High anticipated ventricular pacing (>20–40%) + LVEF ≤50% (BLOCK-HF / 2023 HRS Physiologic Pacing): use physiological pacing (BiV CRT or Left Bundle Branch Area Pacing) instead of RV apical pacing! Note S-ICDs provide NO chronic bradycardia pacing.',
    commonExaminationTrap:
      'Implanting a standard RV apical pacemaker in a complete heart block patient with LVEF 42% (who will be >90% RV-paced), or choosing an S-ICD when bradycardia pacing is needed.',
    guidelineIds: [
      { id: 'hrs-2023-physiologic-pacing', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-block-hf'],
    relatedModuleLinks: ['ecg', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0119',
    batchId: 'phase-7a-batch-03',
    title: 'Primary-prevention defibrillator decision in non-ischaemic dilated cardiomyopathy',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Primary-prevention ICD in NICM (DANISH & genotype risk)',
    learningObjective: 'Integrate DANISH trial results with 2022 ESC VA/SCD and 2023 ESC Cardiomyopathies genotype and CMR-LGE risk stratification for primary-prevention ICD in non-ischaemic DCM.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '74-year-old man with non-ischaemic dilated cardiomyopathy attending device clinic.',
    medicalHistory: 'Idiopathic non-ischaemic DCM diagnosed 18 months ago; LVEF remains 31% despite 12 months of optimal quadruple GDMT (ARNI, bisoprolol, eplerenone, dapagliflozin). Narrow QRS (104 ms), NYHA Class II, no syncope, no NSVT, normal coronary arteries. Significant comorbidities including moderate frailty and stage 3b CKD.',
    clinicalExamination: 'BP 118/72 mmHg, HR 62 bpm regular, euvolaemic.',
    clinicalVignette:
      'A 74-year-old man with idiopathic non-ischaemic dilated cardiomyopathy (LVEF 31%, NYHA Class II, narrow QRS 104 ms, no syncope) has completed 12 months of optimal quadruple HFrEF medical therapy. Cardiac MRI demonstrates NO myocardial late gadolinium enhancement (0% scar), and comprehensive cardiomyopathy genetic panel is negative for high-risk arrhythmic variants (LMNA, FLNC, DSP, PLN, TMEM43, RBM20). Comparing the DANISH trial with the 2022 ESC VA/SCD and 2023 ESC Cardiomyopathies Guidelines (versus ACC/AHA), which statement best frames his primary-prevention ICD decision?',
    investigations: [
      { label: 'CMR & genetics', value: 'LVEF 31%; ZERO late gadolinium enhancement; negative high-risk arrhythmia gene panel' },
      { label: 'ECG & clinical profile', value: 'Sinus rhythm, QRS 104 ms, NYHA II, age 74 years, no syncope or NSVT' },
    ],
    options: [
      'Primary-prevention ICD in non-ischaemic DCM reduced all-cause mortality across all age groups equally in DANISH and is universally Class I in both ESC and ACC/AHA guidelines',
      'Because he has narrow QRS, CRT-D is mandatory ahead of ICD evaluation',
      'Primary-prevention ICD is strictly contraindicated in all non-ischaemic DCM patients regardless of genetics or LGE',
      'In DANISH, ICD halved sudden cardiac death (HR 0.50) but did NOT significantly reduce overall all-cause mortality in the entire cohort (HR 0.87, p=0.28) — with survival benefit concentrated in younger patients (<70 years); accordingly, 2022 ESC VA/SCD downgraded NICM primary-prevention ICD to Class IIa (vs ACC/AHA Class I) and integrates age, competing comorbidities, CMR LGE, and high-risk genotypes (LMNA/FLNC/DSP/PLN/RBM20) into shared decision-making',
      'Amiodarone should be prescribed as a proven survival-equivalent alternative to primary-prevention ICD',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In the DANISH trial (n=1,116 non-ischaemic HFrEF LVEF ≤35%, ~58% receiving CRT), primary-prevention ICD halved sudden cardiac death (HR 0.50, p=0.005) yet did NOT achieve a statistically significant reduction in all-cause mortality overall (HR 0.87, p=0.28) because older patients (>70 years) died predominantly from non-sudden competing causes, whereas patients ≤70 years experienced a clear survival benefit. Reflecting DANISH and modern quadruple GDMT, the 2022 ESC VA/SCD Guidelines downgraded primary-prevention ICD in non-ischaemic DCM to Class IIa (whereas AHA/ACC/HFSA retained Class I), and the 2023 ESC Cardiomyopathies Guidelines emphasise individualised risk stratification incorporating age, comorbidities, CMR LGE scar burden (Gulati et al.), and high-risk arrhythmic genotypes (LMNA, FLNC, DSP, PLN, RBM20, TMEM43 — which warrant ICD even when LVEF is 36–50%!).',
    incorrectOptionExplanations: {
      '0': 'DANISH did NOT reduce all-cause mortality across all ages (neutral in >70 years), creating the famous ESC (Class IIa) versus ACC/AHA (Class I) guideline divergence for non-ischaemic primary-prevention ICD.',
      '1': 'CRT is Class III (HARM — EchoCRT) in narrow QRS (<130 ms) without a pacing indication.',
      '2': 'Primary-prevention ICD remains strongly beneficial in younger NICM patients, patients with CMR mid-wall LGE, and carriers of high-risk arrhythmic genes (LMNA, FLNC, DSP, PLN, RBM20).',
      '4': 'In SCD-HeFT, amiodarone provided ZERO mortality benefit compared with placebo and is never a substitute for ICD protection.',
    },
    pathophysiology:
      'Non-ischaemic DCM carries a lower ratio of sudden arrhythmic death to pump-failure/non-cardiac death than ischaemic scar cardiomyopathy, especially in older patients without CMR fibrosis or lamin/desmosomal mutations.',
    clinicalReasoning:
      'Contrast Ischaemic HFrEF LVEF ≤35% (MADIT-II / SCD-HeFT -> Class I ICD in BOTH ESC and ACC/AHA) vs Non-Ischaemic HFrEF LVEF ≤35% (DANISH -> Class IIa in ESC vs Class I in ACC/AHA, individualised by age <70, absence of competing frailty, CMR LGE presence, and high-risk genotype).',
    clinicalManagementImplications:
      'Conduct explicit shared decision-making weighing his age (74), absence of CMR LGE, negative high-risk genetics, and competing risks against device complications/inappropriate shocks; continue optimal quadruple GDMT.',
    examinationPearl:
      'DANISH trial in non-ischaemic DCM: halved SCD (HR 0.50) but neutral all-cause mortality overall (HR 0.87), with benefit in age ≤70 -> ESC downgraded NICM primary ICD to Class IIa (ACC/AHA remains Class I), emphasising CMR LGE and high-risk genotypes (LMNA/FLNC/DSP/PLN/RBM20).',
    commonExaminationTrap:
      'Assuming primary-prevention ICD carries identical Class I trial evidence in ischaemic and non-ischaemic cardiomyopathy, or forgetting that EchoCRT forbids CRT in narrow QRS (<130 ms).',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-danish', 'trial-scd-heft', 'study-gulati-2013-dcm-lge'],
    relatedModuleLinks: ['cmr', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0120',
    batchId: 'phase-7a-batch-03',
    title: 'Severe calcific aortic stenosis with unmasked exertional hypotension on stress testing',
    category: 'Valvular heart disease',
    subcategory: 'Asymptomatic severe aortic stenosis',
    learningObjective: 'Recognise exercise-induced symptoms or blood pressure drop as a Class I/IIa AVR trigger in apparently asymptomatic severe aortic stenosis and contextualise EARLY TAVR.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '71-year-old man reporting no symptoms during routine clinic review.',
    medicalHistory: 'Followed for calcific aortic stenosis; states he feels well but has gradually curtailed gardening and uphill walks over the past year. No coronary artery disease.',
    clinicalExamination: 'BP 134/78 mmHg, HR 68 bpm regular, harsh late-peaking ejection systolic murmur radiating to both carotids with soft A2.',
    clinicalVignette:
      'A 71-year-old man who denies overt symptoms undergoes echocardiography showing severe calcific aortic stenosis (AVA 0.78 cm², peak velocity 4.4 m/s, mean transaortic gradient 48 mmHg) with preserved LVEF (62%). Because he has quietly restricted his daily activities, a supervised low-level treadmill exercise test is performed. At stage 2 (4.5 METs), he develops dyspnoea and light-headedness while systolic blood pressure FALLS by 24 mmHg below baseline (from 134 to 110 mmHg). What is the most appropriate next management step?',
    investigations: [
      { label: 'Transthoracic echo', value: 'AVA 0.78 cm², Vmax 4.4 m/s, mean gradient 48 mmHg, LVEF 62%', abnormal: true },
      { label: 'Supervised exercise test', value: 'Exertional dyspnoea/dizziness + 24 mmHg drop in systolic BP below baseline', abnormal: true },
    ],
    options: [
      'Continue 6-monthly watchful waiting because he denied symptoms during history-taking',
      'Initiate ramipril and high-dose bisoprolol to prevent exertional blood pressure drops',
      'Repeat exercise testing in 12 months because a 24 mmHg systolic drop is physiologically normal',
      'Perform isolated balloon aortic valvuloplasty as definitive long-term therapy',
      'Refer promptly to the Heart Team for aortic valve intervention (SAVR or TAVI), as unmasked exertional symptoms (Class I) and ≥20 mmHg exercise BP fall (Class IIa) mandate intervention',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Up to one-third of patients with "asymptomatic" severe AS subconsciously limit their physical activity to avoid symptoms; supervised exercise testing safely unmasks true exertional symptoms (a Class I indication for AVR) and/or an abnormal haemodynamic response (systolic BP drop ≥20 mmHg below baseline — Class IIa in ESC / ACC-AHA). Furthermore, contemporary randomised trials (RECOVERY, AVATAR, and EARLY TAVR — where early TAVI in truly asymptomatic severe AS reduced death, stroke, or unplanned CV hospitalisation by 50% compared with clinical surveillance) strongly reinforce timely Heart Team valve intervention rather than prolonged observation.',
    incorrectOptionExplanations: {
      '0': 'Developing clear exertional symptoms and a 24 mmHg fall in systolic BP during low-level exercise confirms he is NO LONGER truly asymptomatic and carries high risk of sudden deterioration.',
      '1': 'Medical therapy cannot relieve fixed mechanical aortic valve obstruction and excessive vasodilation/beta-blockade worsens hypotension.',
      '2': 'A sustained ≥20 mmHg fall in systolic BP during exercise in severe AS reflects inability to augment cardiac output across a fixed critical orifice and signals imminent decompensation.',
      '3': 'Balloon aortic valvuloplasty alone carries very high early restenosis (~50% at 6 months) without survival benefit and is used only as a palliative bridge in unstable patients.',
    },
    pathophysiology:
      'In severe AS, fixed systolic outflow obstruction prevents stroke volume augmentation during peripheral exercise vasodilation; systemic vascular resistance falls while cardiac output plateaus, producing exertional hypotension and cerebral/myocardial hypoperfusion.',
    clinicalReasoning:
      'Remember that exercise stress testing is Class III CONTRAINDICATED in OVERTLY SYMPTOMATIC severe AS (risk of syncope/cardiac arrest), yet Class IIa RECOMMENDED in apparently asymptomatic severe AS to unmask occult symptoms or BP drop! Also note the 2025 ESC/EACTS VHD age threshold update (TAVI favoured ≥70 years vs SAVR <70 years in suitable tricuspid anatomy, integrated with Heart Team evaluation and EARLY TAVR evidence).',
    clinicalManagementImplications:
      'Refer to the multidisciplinary Heart Team for pre-procedural ECG-gated cardiac CT and coronary assessment to decide between TAVI and SAVR based on age (71), surgical risk, anatomical suitability, and lifetime valve management.',
    examinationPearl:
      'Exercise testing is CONTRAINDICATED in symptomatic severe AS, but invaluable in apparently asymptomatic severe AS: unmasked symptoms = Class I AVR; systolic BP fall ≥20 mmHg = Class IIa AVR; EARLY TAVR showed 50% lower death/stroke/unplanned CV hospitalisation with early TAVI vs surveillance.',
    commonExaminationTrap:
      'Confusing the contraindication to exercise testing in SYMPTOMATIC severe AS with its diagnostic utility in apparently ASYMPTOMATIC severe AS.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    trialIds: ['trial-early-tavr', 'trial-recovery', 'trial-avatar'],
    relatedModuleLinks: ['echo', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0121',
    batchId: 'phase-7a-batch-03',
    title: 'Acute dyspnoea and muffled mechanical valve clicks with subtherapeutic INR',
    category: 'Valvular heart disease',
    subcategory: 'Mechanical prosthetic valve thrombosis',
    learningObjective: 'Diagnose obstructive mechanical prosthetic valve thrombosis and choose urgent surgical intervention versus ultra-slow low-dose fibrinolysis while strictly avoiding DOACs.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '56-year-old woman presenting with rapid-onset orthopnoea and pulmonary oedema.',
    medicalHistory: 'Mechanical bileaflet mitral valve replacement 4 years ago for rheumatic mitral stenosis. Stopped taking warfarin 3 weeks ago due to minor dental bleeding and switched herself to a friend’s apixaban.',
    clinicalExamination: 'BP 92/60 mmHg, HR 118 bpm, SpO2 89% on air, previously crisp metallic prosthetic closing click is now muffled/inaudible, diffuse pulmonary crackles.',
    clinicalVignette:
      'A 56-year-old woman with a mechanical bileaflet mitral valve presents in acute pulmonary oedema (NYHA Class IV, BP 92/60 mmHg) after discontinuing warfarin and taking apixaban for 3 weeks. Her metallic valve click is muffled and INR is 1.1. Urgent transthoracic and transoesophageal echocardiography plus cinefluoroscopy reveal one immobilised mechanical disc, a 14 mm mobile echogenic thrombus on the atrial aspect of the valve, and a mean transmitral gradient of 24 mmHg (baseline 4 mmHg). What is the most appropriate immediate management?',
    investigations: [
      { label: 'INR & drug history', value: 'INR 1.1; switched warfarin to apixaban 3 weeks ago', abnormal: true },
      { label: 'TOE & cinefluoroscopy', value: 'One stuck mechanical leaflet; 14 mm mobile thrombus; mean transmitral gradient 24 mmHg (baseline 4)', abnormal: true },
    ],
    options: [
      'Start intravenous unfractionated heparin immediately, discontinue apixaban permanently, and arrange emergent cardiac surgery (Class I for critically ill/NYHA IV obstructive left-sided mechanical valve thrombosis or large mobile thrombus ≥10 mm), reserving slow low-dose fibrinolysis only if surgery is unavailable or prohibitive risk',
      'Increase apixaban to 10 mg twice daily plus aspirin to dissolve the thrombus',
      'Restart oral warfarin alone and recheck echocardiography in 6 weeks',
      'Perform immediate transcatheter balloon valvuloplasty across the mechanical mitral prosthesis',
      'Administer protamine sulfate and discharge with closer INR monitoring',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Subtherapeutic VKA (and especially inappropriate substitution with a DOAC — Class III: HARM in mechanical heart valves per RE-ALIGN and PROACT Xa!) led to acute obstructive left-sided mechanical mitral valve thrombosis. Immediate IV unfractionated heparin is started while activating the Heart Team for EMERGENT SURGERY (thrombectomy or valve replacement — Class I in ESC/EACTS for critically ill NYHA III–IV patients and strongly favoured with large mobile thrombus ≥0.8–1.0 cm²/≥10 mm due to high embolic stroke risk with lysis). Slow, low-dose tPA fibrinolysis (PROMETEE/TROIA protocol, 25 mg over 6–25 h without bolus) is an alternative when surgical risk is prohibitive or surgery is unavailable (especially smaller thrombus <0.8 cm²).',
    incorrectOptionExplanations: {
      '1': 'All direct oral anticoagulants (dabigatran in RE-ALIGN, apixaban in PROACT Xa) are strictly CONTRAINDICATED (Class III: HARM) in patients with mechanical heart valves due to markedly higher valve thrombosis and stroke rates.',
      '2': 'Simply restarting oral warfarin takes days to achieve therapeutic INR and fails to resolve acute obstructive leaflet immobilisation with NYHA IV pulmonary oedema.',
      '3': 'Balloon inflation inside a rigid mechanical bileaflet valve risks fracturing/embolising the mechanical pyrolytic carbon discs and catastrophic acute mitral regurgitation.',
      '4': 'Protamine reverses heparin and promotes further catastrophic valve thrombosis.',
    },
    pathophysiology:
      'Mechanical valve leaflets trigger contact-pathway Factor XII/XI activation; direct single-factor inhibitors (Factor Xa or thrombin inhibitors) fail to suppress overwhelming surface-generated thrombin spikes compared with multi-factor vitamin K antagonists (warfarin).',
    clinicalReasoning:
      'Remember both ESC/EACTS (2025) and ACC/AHA (2020) mechanical valve thrombosis rules: (1) Always verify leaflet motion with cinefluoroscopy/CT + thrombus size/pannus distinction on TOE; (2) Left-sided obstructive thrombosis with NYHA III–IV or large thrombus (≥0.8 cm² / ≥10 mm) -> emergent surgery (or slow low-dose fibrinolysis if surgery unavailable/prohibitive risk); (3) Never use DOACs in mechanical prostheses.',
    clinicalManagementImplications:
      'Stop apixaban permanently, start IV unfractionated heparin, stabilise pulmonary oedema, proceed urgently to surgical thrombectomy/re-replacement (or slow low-dose fibrinolysis protocol if inoperable), and re-establish lifelong therapeutic warfarin (target INR 3.0 for mechanical mitral valve) with structured adherence education.',
    examinationPearl:
      'DOACs are Class III CONTRAINDICATED in ALL mechanical heart valves (RE-ALIGN, PROACT Xa). Obstructive left-sided mechanical valve thrombosis with NYHA IV or large thrombus (≥10 mm) -> IV UFH + emergent surgery (or slow low-dose tPA if surgery unavailable/prohibitive).',
    commonExaminationTrap:
      'Thinking apixaban or rivaroxaban can substitute for warfarin in mechanical valves, or attempting standard stroke-bolus thrombolysis instead of emergent surgery / slow low-dose fibrinolysis.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0122',
    batchId: 'phase-7a-batch-03',
    title: 'Severe secondary mitral regurgitation in HFrEF on maximally tolerated quadruple therapy',
    category: 'Valvular heart disease',
    subcategory: 'Secondary mitral regurgitation and M-TEER (COAPT vs MITRA-FR)',
    learningObjective: 'Apply COAPT, MITRA-FR, and RESHAPE-HF2 criteria to identify HFrEF patients with severe secondary MR who derive mortality and HF hospitalisation benefit from M-TEER.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '68-year-old man with persistent NYHA Class III dyspnoea despite optimal HFrEF therapy.',
    medicalHistory: 'Ischaemic cardiomyopathy (LVEF 30%) treated for 6 months with maximally tolerated sacubitril/valsartan, carvedilol, eplerenone, empagliflozin, and CRT-D (narrowed QRS). Two HF hospitalisations in the past year.',
    clinicalExamination: 'BP 110/66 mmHg, HR 64 bpm regular, apical pansystolic murmur, mild basal crackles.',
    clinicalVignette:
      'A 68-year-old man with HFrEF (LVEF 30%) and CRT-D remains in NYHA Class III heart failure with two hospitalisations in the past year despite 6 months of maximally tolerated quadruple GDMT verified by a heart failure specialist. Echocardiography shows severe ventricular secondary mitral regurgitation with EROA 0.42 cm², regurgitant volume 62 mL, LV end-systolic diameter 56 mm (LVEDVi 98 mL/m²), preserved RV function (TAPSE 18 mm), and resting PASP 48 mmHg. Anatomical TOE confirms favourable central A2–P2 leaflet coaptation anatomy. Based on COAPT, MITRA-FR, and RESHAPE-HF2, what is the most appropriate Heart Team recommendation?',
    investigations: [
      { label: 'Mitral regurgitation & LV size', value: 'Secondary MR EROA 0.42 cm², RVol 62 mL; LVEF 30%, LVESD 56 mm (≤70 mm), LVEDVi 98 mL/m²', abnormal: true },
      { label: 'GDMT & RV/PH status', value: 'Maximally tolerated quadruple GDMT + CRT-D; PASP 48 mmHg (<70 mmHg), TAPSE 18 mm' },
    ],
    options: [
      'M-TEER should be withheld because MITRA-FR proved transcatheter repair never reduces mortality in any secondary MR patient',
      'Refer for mitral transcatheter edge-to-edge repair (M-TEER, Class I/IIa) because he meets COAPT-like criteria (severe disproportionate MR with EROA ≥0.30–0.40 cm², LV not end-stage dilated [LVESD ≤70 mm], PASP <70 mmHg, and persistent symptoms despite verified maximally tolerated GDMT + CRT)',
      'Perform immediate isolated surgical mechanical mitral valve replacement as first-line over M-TEER',
      'Discontinue sacubitril/valsartan and SGLT2 inhibitor once M-TEER is completed',
      'Proceed directly to LVAD implantation without considering mitral valve intervention',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'This patient squarely matches COAPT eligibility criteria: persistent symptomatic severe secondary MR (EROA 0.42 cm², RVol 62 mL) that is DISPROPORTIONATE to moderate LV dilatation (LVESD 56 mm ≤70 mm, LVEDVi ~98 mL/m²), with LVEF 20–50%, PASP <70 mmHg, preserved RV function, and verified maximal GDMT + CRT. In COAPT (n=614), M-TEER slashed 2-year HF hospitalisations by 47% (HR 0.53) and all-cause mortality by 38% (HR 0.62, sustained at 5 years), reinforced by RESHAPE-HF2 (showing lower HF hospitalisations/CV death and better KCCQ in moderate-to-severe functional MR). By contrast, MITRA-FR enrolled patients with less severe MR (mean EROA 0.31 cm²), much larger ventricles (mean LVEDVi 135 mL/m² — proportionate to severe cardiomyopathy), and non-optimised baseline GDMT, yielding neutral results.',
    incorrectOptionExplanations: {
      '0': 'MITRA-FR enrolled severely dilated ventricles with less severe proportionate MR and unoptimised medical therapy; COAPT and RESHAPE-HF2 proved major clinical and survival benefits in properly selected COAPT-like patients.',
      '2': 'Isolated mitral valve surgery for secondary MR without concomitant CABG carries high operative risk and lacks randomised survival benefit compared with M-TEER.',
      '3': 'Maximally tolerated quadruple HFrEF GDMT is the foundation BEFORE and AFTER M-TEER and must never be stopped.',
      '4': 'He is ambulatory NYHA III with preserved RV function and reversible severe secondary MR — M-TEER comes before durable LVAD consideration.',
    },
    pathophysiology:
      'In disproportionate secondary MR, papillary muscle tethering creates a large regurgitant orifice relative to LV cavity volume so MR itself drives progressive volume overload and pulmonary venous hypertension — making mechanical leaflet approximation highly impactful.',
    clinicalReasoning:
      'Always verify the mandatory pre-M-TEER checklist: (1) Heart failure specialist confirms maximally tolerated 4-pillar GDMT + CRT (if indicated) FIRST (many severe secondary MRs regress to mild/moderate on ARNI/SGLT2i/CRT!); (2) Confirm COAPT-like criteria: LVEF 20–50%, LVESD ≤70 mm, PASP ≤70 mmHg, no severe RV failure/haemodynamic instability, and suitable leaflet grasping anatomy.',
    clinicalManagementImplications:
      'Approve M-TEER via the multidisciplinary Heart Team, continue full quadruple GDMT + CRT-D uninterrupted, and monitor post-procedural transmitral gradient (<5 mmHg) and residual MR (target ≤1–2+).',
    examinationPearl:
      'COAPT vs MITRA-FR: COAPT succeeded (HR 0.62 mortality!) because patients had optimised GDMT FIRST, larger MR (EROA ~0.41 cm²), and LESS dilated LVs (LVESD ≤70 mm, LVEDVi ~101 vs 135 mL/m² in MITRA-FR). RESHAPE-HF2 further supported M-TEER in symptomatic HF with moderate-to-severe functional MR.',
    commonExaminationTrap:
      'Referring for M-TEER before optimising 4-pillar GDMT and CRT, or confusing MITRA-FR proportionate MR with COAPT disproportionate MR.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-coapt', 'trial-mitra-fr', 'trial-reshape-hf2'],
    relatedModuleLinks: ['echo', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0123',
    batchId: 'phase-7a-batch-03',
    title: 'Low-gradient calcific aortic stenosis with preserved ejection fraction and small hypertrophied ventricle',
    category: 'Valvular heart disease',
    subcategory: 'Paradoxical low-flow, low-gradient aortic stenosis',
    learningObjective: 'Diagnose paradoxical low-flow, low-gradient severe aortic stenosis using sex-specific non-contrast cardiac CT aortic valve calcium scoring.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '78-year-old woman with exertional dyspnoea and hypertension.',
    medicalHistory: 'Long-standing systemic hypertension (currently well controlled at 128/74 mmHg on amlodipine and indapamide). NYHA Class II–III dyspnoea.',
    clinicalExamination: 'BP 128/74 mmHg, HR 68 bpm regular, systolic ejection murmur at right upper sternal border, clear lungs.',
    clinicalVignette:
      'A 78-year-old woman with NYHA Class III exertional dyspnoea and well-controlled blood pressure (128/74 mmHg) undergoes transthoracic echocardiography. Measurements (verified carefully for accurate LVOT diameter and multi-window Doppler alignment) demonstrate preserved LVEF (62%), pronounced concentric LV hypertrophy with a small cavity, reduced stroke volume index of 29 mL/m² (<35 mL/m²), calculated aortic valve area 0.80 cm², peak aortic velocity 3.3 m/s, and mean transaortic gradient 28 mmHg. To confirm whether she truly has anatomically severe paradoxical low-flow, low-gradient aortic stenosis, what is the single best next diagnostic test and threshold?',
    investigations: [
      { label: 'Verified TTE measurements', value: 'LVEF 62%, concentric LVH, SVi 29 mL/m², AVA 0.80 cm², Vmax 3.3 m/s, mean gradient 28 mmHg', abnormal: true },
      { label: 'Blood pressure during echo', value: '128/74 mmHg (normotensive during study)' },
    ],
    options: [
      'High-dose dobutamine stress echocardiography (up to 40 µg/kg/min) as first-line confirmatory test',
      'Dismiss aortic stenosis as mild-to-moderate because mean gradient is under 40 mmHg with normal LVEF',
      'Non-contrast ECG-gated cardiac CT aortic valve calcium (Agatston) score, where ≥1,200 AU in women (and ≥2,000 AU in men) confirms likely severe calcific aortic stenosis',
      'Exercise treadmill testing to check whether mean gradient exceeds 60 mmHg',
      'Right heart catheterisation to calculate pulmonary vascular resistance',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Small concentric hypertrophied ventricles (typically older hypertensive women) can have preserved LVEF (≥50%) yet reduced forward stroke volume index (SVi <35 mL/m²), generating low transaortic gradients (<40 mmHg) despite a truly severe orifice (AVA ≤1.0 cm²) — termed PARADOXICAL low-flow, low-gradient AS. After excluding measurement errors (LVOT diameter underestimation) and active severe hypertension during echo, the Class IIa/I gold-standard confirmatory test under ESC/EACTS VHD and ASE/EACVI guidelines is NON-CONTRAST CARDIAC CT AORTIC VALVE CALCIUM SCORING: severe AS is very likely at ≥1,600 AU (women) / ≥3,000 AU (men) and likely at ≥1,200 AU (women) / ≥2,000 AU (men).',
    incorrectOptionExplanations: {
      '0': 'Dobutamine stress echo is first-line for CLASSICAL (reduced LVEF <50%) LFLG-AS; in paradoxical LFLG-AS with small hypertrophied LV and LVEF 62%, dobutamine often causes cavity obliteration/dynamic LVOT obstruction and is not preferred over CT calcium scoring.',
      '1': 'Up to 15–25% of truly severe AS cases present as paradoxical LFLG-AS with preserved LVEF and mean gradient <40 mmHg and carry poor prognosis without intervention.',
      '3': 'Exercise testing is contraindicated in overtly symptomatic (NYHA Class III) severe AS.',
      '4': 'RHC does not quantify anatomical aortic valve calcification or resolve discordant low-flow AS gradients.',
    },
    pathophysiology:
      'Pronounced concentric remodelling reduces LV end-diastolic volume and restricts diastolic filling, so despite a normal ejection fraction (>60%), absolute forward stroke volume index falls below 35 mL/m², lowering transvalvular velocity/gradient.',
    clinicalReasoning:
      'Always follow the 3-step discordant AS workup (AVA ≤1.0 cm² + mean gradient <40 mmHg): (1) Re-check LVOT diameter, multi-window CW Doppler (right parasternal!), and ensure BP <140/90 during scan; (2) If LVEF <50% (Classical LFLG-AS) -> low-dose dobutamine stress echo (and CT calcium if no flow reserve); (3) If LVEF ≥50% & SVi <35 mL/m² (Paradoxical LFLG-AS) -> Cardiac CT aortic valve calcium score (Women ≥1,200 AU; Men ≥2,000 AU).',
    clinicalManagementImplications:
      'Obtain non-contrast cardiac CT aortic valve calcium score; if ≥1,200 AU (likely severe) or ≥1,600 AU (very likely severe) in this symptomatic woman, refer to the Heart Team for TAVI/SAVR (Class IIa/I).',
    examinationPearl:
      'Paradoxical LFLG-AS (LVEF ≥50%, SVi <35 mL/m², AVA ≤1.0 cm², mean gradient <40 mmHg): confirm with non-contrast CT Aortic Valve Calcium Score -> Likely Severe: Women ≥1,200 AU, Men ≥2,000 AU (Very likely: Women ≥1,600, Men ≥3,000).',
    commonExaminationTrap:
      'Ordering dobutamine stress echo instead of CT aortic valve calcium scoring for paradoxical LFLG-AS with preserved LVEF (62%), or swapping male and female Agatston thresholds.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0124',
    batchId: 'phase-7a-batch-03',
    title: 'Pre-procedural transoesophageal echocardiography before percutaneous mitral commissurotomy',
    category: 'Valvular heart disease',
    subcategory: 'Rheumatic mitral stenosis intervention eligibility',
    learningObjective: 'Identify absolute contraindications to percutaneous mitral commissurotomy (PMC) in symptomatic severe rheumatic mitral stenosis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '48-year-old woman referred for percutaneous balloon mitral commissurotomy.',
    medicalHistory: 'Symptomatic severe rheumatic mitral stenosis (NYHA Class III dyspnoea, paroxysmal atrial fibrillation on apixaban 5 mg BID). Transthoracic planimetry MVA 1.05 cm², mean transmitral gradient 11 mmHg, Wilkins echocardiographic score 7/16 (pliable leaflets, minimal calcification).',
    clinicalExamination: 'BP 118/72 mmHg, HR 74 bpm regular, loud S1, opening snap, apical mid-diastolic rumble.',
    clinicalVignette:
      'A 48-year-old woman with symptomatic severe rheumatic mitral stenosis (MVA 1.05 cm², Wilkins score 7/16, mild mitral regurgitation only) and atrial fibrillation on apixaban is scheduled for percutaneous mitral commissurotomy (PMC). Pre-procedural transoesophageal echocardiography performed the morning of the procedure demonstrates a 14 mm well-formed thrombus inside the left atrial appendage (no thrombus on the interatrial septum) and confirms bicommissural fusion with mild MR. What is the single most appropriate management action?',
    investigations: [
      { label: 'Mitral stenosis severity & Wilkins', value: 'Planimetry MVA 1.05 cm², mean gradient 11 mmHg, Wilkins score 7/16, mild MR', abnormal: true },
      { label: 'Pre-procedural TOE', value: '14 mm thrombus in left atrial appendage; interatrial septum free', abnormal: true },
    ],
    options: [
      'Proceed directly with Inoue balloon percutaneous mitral commissurotomy today because the thrombus is confined to the left atrial appendage',
      'Switch from apixaban to rivaroxaban 20 mg daily for 4 weeks and proceed without repeating TOE',
      'Perform immediate percutaneous left atrial appendage occlusion during the same procedure before balloon commissurotomy',
      'CANCEL PMC today (LA/LAA thrombus is an absolute contraindication to PMC), switch apixaban to therapeutic vitamin K antagonist (warfarin, target INR 2.0–3.0 — as DOACs are contraindicated in moderate-to-severe rheumatic mitral stenosis per INVICTUS), and repeat TOE in 2–6 months to confirm complete thrombus resolution before reconsidering PMC (or proceed to surgical MVR + LAA ligation if thrombus persists)',
      'Treat with intravenous tenecteplase for 2 hours and perform PMC the same afternoon',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Two critical cardiology board principles converge here: (1) LEFT ATRIAL (OR LAA) THROMBUS is an ABSOLUTE contraindication to percutaneous mitral commissurotomy (PMC) due to catastrophic risk of wire/catheter thrombus dislodgement and massive embolic stroke; PMC must be cancelled immediately. (2) DOACs (apixaban/rivaroxaban) are CONTRAINDICATED in moderate-to-severe rheumatic mitral stenosis with AF — the INVICTUS trial proved vitamin K antagonist (warfarin) reduced composite stroke/MI/death compared with rivaroxaban in rheumatic heart disease AF! Switch immediately from apixaban to therapeutic warfarin (INR 2.0–3.0) and repeat TOE after 2–6 months of effective anticoagulation; if thrombus completely resolves, PMC can proceed (given favourable Wilkins 7/16 and ≤mild MR), otherwise refer for mitral valve surgery with thrombus removal.',
    incorrectOptionExplanations: {
      '0': 'Left atrial or LAA thrombus is an absolute contraindication to transseptal PMC because catheter manipulation and sudden LA flow changes risk devastating systemic embolisation.',
      '1': 'Rivaroxaban proved INFERIOR to warfarin in rheumatic mitral stenosis AF (INVICTUS trial), and TOE MUST be repeated to prove complete thrombus resolution before PMC.',
      '2': 'Deploying an LAA occluder into an appendage containing active thrombus risks immediate procedural stroke.',
      '4': 'Systemic thrombolysis is contraindicated for chronic LAA thrombus and risks fragmenting the clot into systemic emboli plus severe intracranial haemorrhage.',
    },
    pathophysiology:
      'Severe mitral inflow obstruction creates marked left atrial stasis ("spontaneous echo contrast") and thrombogenesis; catheter traversal across the interatrial septum and balloon inflation within a thrombus-bearing atrium triggers acute embolic stroke.',
    clinicalReasoning:
      'Memorise all contraindications to PMC (2025 ESC/EACTS VHD): (1) MVA >1.5 cm²; (2) Left atrial thrombus; (3) More than mild (>1+/4+) mitral regurgitation; (4) Severe or bicommissural calcification; (5) Absence of commissural fusion; (6) Severe concomitant aortic/tricuspid disease or CAD requiring cardiac surgery. Also remember the ONLY two valvular AF conditions where DOACs are strictly contraindicated in favour of VKA: Mechanical Heart Valves and Moderate-to-Severe Rheumatic Mitral Stenosis (INVICTUS)!',
    clinicalManagementImplications:
      'Postpone PMC, transition from apixaban to therapeutic warfarin (target INR 2.0–3.0, verifying high time in therapeutic range), control heart rate (beta-blocker/digoxin) to lengthen diastolic filling, and repeat TOE in 2–6 months.',
    examinationPearl:
      'Two critical rules in rheumatic MS: (1) LA/LAA thrombus or >mild MR = contraindication to PMC; (2) Moderate-to-severe rheumatic MS + AF requires WARFARIN (NOT DOACs — INVICTUS trial!).',
    commonExaminationTrap:
      'Leaving a patient with moderate-to-severe rheumatic mitral stenosis and AF on a DOAC, or proceeding with PMC despite an LAA thrombus.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0125',
    batchId: 'phase-7a-batch-03',
    title: 'Multiparametric echocardiographic assessment of left ventricular filling pressures with preserved ejection fraction',
    category: 'Echocardiography principles',
    subcategory: 'Diastolic function and filling pressure estimation',
    learningObjective: 'Apply contemporary ASE/EACVI diastolic dysfunction and elevated LV filling pressure criteria (e′, E/e′, LAVI, TR velocity, and LA reservoir strain).',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '70-year-old woman undergoing echocardiography for exertional dyspnoea.',
    medicalHistory: 'Hypertension and type 2 diabetes mellitus; sinus rhythm; no mitral valve stenosis, severe mitral regurgitation, or heavy mitral annular calcification.',
    clinicalExamination: 'BP 138/80 mmHg, HR 68 bpm regular, mild bilateral ankle oedema.',
    clinicalVignette:
      'A 70-year-old woman in sinus rhythm with LVEF 60% and no significant mitral valve disease undergoes comprehensive Doppler echocardiography for dyspnoea. Measurements show: transmitral E velocity 105 cm/s, A velocity 80 cm/s (E/A ratio 1.3), septal e′ velocity 5.2 cm/s, lateral e′ velocity 6.8 cm/s (average e′ 6.0 cm/s, average E/e′ ratio 17.5), left atrial volume index (LAVI) 42 mL/m², peak tricuspid regurgitation velocity 3.1 m/s, and left atrial reservoir strain 16% (reduced <18%). Which diastolic grade and haemodynamic conclusion is most accurate?',
    investigations: [
      { label: 'Mitral inflow & tissue Doppler', value: 'E 105 cm/s, A 80 cm/s (E/A 1.3); septal e′ 5.2, lateral e′ 6.8 cm/s; average E/e′ 17.5', abnormal: true },
      { label: 'LA size, strain & TR jet', value: 'LAVI 42 mL/m², LA reservoir strain 16%, peak TR velocity 3.1 m/s', abnormal: true },
    ],
    options: [
      'Normal diastolic function because E/A ratio (1.3) lies between 0.8 and 2.0',
      'Grade I diastolic dysfunction with normal left atrial filling pressure',
      'Indeterminate diastolic function requiring mandatory transseptal catheterisation before interpretation',
      'Grade III (restrictive) diastolic dysfunction because E/A ratio is >1.0',
      'Grade II (pseudonormal) diastolic dysfunction with ELEVATED left ventricular filling pressures (confirmed by reduced e′, average E/e′ >14, LAVI >34 mL/m², TR velocity >2.8 m/s, and reduced LA reservoir strain <18%)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'All four classic ASE/EACVI diastolic parameters are abnormal: reduced annular tissue Doppler velocities (septal e′ <7 cm/s, lateral e′ <10 cm/s), elevated average E/e′ >14 (17.5), dilated left atrium (LAVI >34 mL/m² at 42 mL/m²), and elevated peak TR velocity >2.8 m/s (3.1 m/s), reinforced by reduced left atrial reservoir strain (<18% per 2025 ASE Diastolic Function update). Because mitral inflow E/A is 1.3 (between 0.8 and 2.0) alongside clearly elevated filling pressures, this represents GRADE II (pseudonormal) diastolic dysfunction with elevated LAP/LVEDP.',
    incorrectOptionExplanations: {
      '0': 'An E/A ratio of 0.8–2.0 can be either truly normal OR Grade II pseudonormal — tissue Doppler e′ and E/e′, LAVI, TR velocity, and LA strain separate them.',
      '1': 'Grade I diastolic dysfunction features E/A ≤0.8 with E ≤50 cm/s and NORMAL left atrial pressure, whereas all filling-pressure indices here are markedly elevated.',
      '2': 'All 4 core parameters plus LA reservoir strain are concordantly abnormal, yielding a definitive Grade II classification without requiring invasive catheterisation.',
      '3': 'Grade III (restrictive) diastolic dysfunction requires an E/A ratio ≥2.0 (markedly elevated early transmitral filling with blunted late atrial filling).',
    },
    pathophysiology:
      'As impaired LV relaxation progresses and left atrial pressure rises to maintain filling, the higher LA–LV early diastolic pressure gradient pushes mitral E velocity back up ("pseudonormalising" E/A to 0.8–2.0) while intrinsic myocardial relaxation velocity (e′) remains persistently depressed (<7 septal / <10 lateral), driving average E/e′ >14.',
    clinicalReasoning:
      'Remember when E/e′ is UNRELIABLE and should NOT be used alone to estimate filling pressures: severe mitral annular calcification (MAC), mitral stenosis, significant mitral regurgitation, prosthetic mitral valves, LBBB/RV pacing, and constrictive pericarditis ("annulus paradoxus" where E/e′ correlates inversely with PAWP!).',
    clinicalManagementImplications:
      'Diagnose elevated LV filling pressures supporting HFpEF (integrate HFA-PEFF / H2FPEF scores), initiate SGLT2 inhibitor + loop diuretics for congestion + rigorous BP/metabolic control.',
    examinationPearl:
      'ASE diastolic cut-offs: septal e′ <7, lateral e′ <10, average E/e′ >14, LAVI >34 mL/m², TR Vmax >2.8 m/s, LA reservoir strain <18%. E/A 0.8–2.0 + ≥2/3 elevated LAP markers = Grade II (pseudonormal); E/A ≥2.0 = Grade III (restrictive).',
    commonExaminationTrap:
      'Calling an E/A ratio of 1.3 "normal" without inspecting e′, E/e′, LAVI, and TR velocity, or applying E/e′ blindly in heavy MAC or constrictive pericarditis.',
    guidelineIds: [
      { id: 'ase-2025-diastolic-function', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'calculators', 'guidelines'],
  }),
];
