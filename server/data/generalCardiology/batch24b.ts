import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';
import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';

export const GENERAL_CARDIOLOGY_BATCH_24B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1164',
    batchId: 'phase-7a-batch-24',
    title: 'Typical Cavotricuspid Isthmus-Dependent Atrial Flutter Ablation and Anticoagulation',
    category: 'Arrhythmias',
    subcategory: 'Atrial flutter',
    learningObjective: 'Recognise typical counterclockwise atrial flutter on the 12-lead ECG and select definitive catheter ablation and stroke prevention therapy.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Hypertension and Type 2 diabetes mellitus (CHA2DS2-VA score 2). Third symptomatic episode in 6 months of persistent palpitations and reduced exercise tolerance despite bisoprolol 10 mg daily.',
    clinicalExamination: 'BP 132/80 mmHg, HR 148 bpm regular. Mild tachypnoea, clear lungs, no peripheral oedema.',
    clinicalVignette: 'A 64-year-old man with hypertension and diabetes presents with his third recurrent symptomatic episode of regular narrow-complex tachycardia at 148 bpm poorly controlled on bisoprolol. A 12-lead ECG shows regular negatively directed sawtooth flutter waves at 296 bpm in leads II, III, and aVF with positive flutter waves in lead V1 and 2:1 AV conduction. Echocardiography shows normal LVEF (60%) and mild right atrial dilatation. What is the most appropriate long-term management?',
    investigations: [
      { label: '12-Lead ECG', value: 'Regular narrow-complex tachycardia at 148 bpm; negative sawtooth flutter waves at ~300 bpm in II, III, aVF and positive in V1 (2:1 conduction)', abnormal: true },
      { label: 'Transthoracic Echo', value: 'LVEF 60%, mild right atrial enlargement, no valvular stenosis', abnormal: false },
      { label: 'Stroke Risk Score', value: 'CHA2DS2-VA = 2 (hypertension, diabetes)', abnormal: true }
    ],
    options: [
      'Start flecainide monotherapy without an AV nodal blocker and stop anticoagulation after sinus rhythm returns',
      'Prescribe aspirin 75 mg daily alone because atrial flutter carries no thromboembolic stroke risk',
      'Perform immediate AV node ablation and permanent single-chamber ventricular pacemaker implantation',
      'Maintain oral anticoagulation per atrial fibrillation risk criteria and perform cavotricuspid isthmus catheter ablation',
      'Start lifelong oral amiodarone as first-line definitive therapy before considering catheter ablation'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Negative sawtooth flutter waves in the inferior leads (II, III, aVF) and positive flutter waves in V1 at ~300 bpm define typical counterclockwise cavotricuspid isthmus (CTI)-dependent atrial flutter. Radiofrequency CTI catheter ablation has >95% procedural cure rate with low complication risk and is a Class I definitive therapy for symptomatic recurrent typical flutter. Because typical atrial flutter carries stroke risk comparable to AF—and >30-50% of patients subsequently develop AF—oral anticoagulation is governed by the exact same CHA2DS2-VA/CHA2DS2-VASc thresholds (here score 2 -> Class I long-term OAC).',
    incorrectOptionExplanations: {
      '0': 'Class IC monotherapy (flecainide) without an AV nodal blocker can slow the atrial flutter cycle length from 300 to 200 bpm, enabling catastrophic 1:1 AV nodal conduction with haemodynamic collapse and aberrant wide-complex tachycardia.',
      '1': 'Atrial flutter carries significant thromboembolic risk and requires oral anticoagulation identically to AF; aspirin is ineffective for stroke prevention.',
      '2': 'AV node ablation renders the patient permanently pacemaker-dependent and is inappropriate when simple curative CTI ablation achieves >95% success.',
      '4': 'Long-term amiodarone carries substantial thyroid, pulmonary, hepatic, and corneal toxicity and is inferior to curative CTI ablation for typical atrial flutter.'
    },
    pathophysiology: 'Typical atrial flutter is a macro-reentrant circuit circulating counterclockwise around the tricuspid annulus through the slow-conducting cavotricuspid isthmus (between the inferior vena cava and tricuspid valve); creating a linear bidirectional conduction block across the CTI permanently interrupts the circuit.',
    clinicalReasoning: 'Always remember the two golden rules of typical atrial flutter: (1) Rate control is notoriously difficult (often stuck at 2:1 = 150 bpm), making CTI ablation Class I curative therapy; (2) Anticoagulation follows identical AF rules, AND long-term anticoagulation should generally continue after successful CTI ablation if CHA2DS2-VA >=2 because silent/incident AF frequently coexists.',
    clinicalManagementImplications: 'Ensure >=3 weeks of uninterrupted therapeutic OAC (or TOE exclusion of LAA thrombus) before restoring sinus rhythm/ablating flutter lasting >48 hours, and continue post-ablation rhythm surveillance and OAC according to stroke risk score.',
    examinationPearl: 'Regular narrow-complex tachycardia at ~150 bpm -> ALWAYS look for 2:1 typical atrial flutter (negative sawtooth in II/III/aVF, positive V1); treat with CTI ablation (Class I, >95% cure) and AF-identical oral anticoagulation.',
    commonExaminationTrap: 'Starting flecainide without AV nodal blockade (precipitating 1:1 atrial flutter at 220 bpm) or discontinuing anticoagulation in a CHA2DS2-VA >=2 patient after flutter ablation.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1165',
    batchId: 'phase-7a-batch-24',
    title: 'Early Rhythm-Control Therapy in Newly Diagnosed Atrial Fibrillation (EAST-AFNET 4)',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation rhythm versus rate control',
    learningObjective: 'Apply EAST-AFNET 4 trial evidence to guide early rhythm-control therapy in patients with recently diagnosed atrial fibrillation and cardiovascular comorbidities.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '71-year-old woman',
    medicalHistory: 'Newly diagnosed paroxysmal atrial fibrillation detected 6 weeks ago during an outpatient clinic visit. Also has hypertension, Type 2 diabetes mellitus, and prior ischaemic stroke 3 years ago (CHA2DS2-VA score 4). She reports only minimal fatigue (EHRA Class I-IIa). Taking apixaban 5 mg twice daily and bisoprolol 2.5 mg daily.',
    clinicalExamination: 'BP 130/76 mmHg, HR 68 bpm irregularly irregular. Normal cardiac exam, LVEF 58%.',
    clinicalVignette: 'A 71-year-old woman with AF diagnosed 6 weeks ago, hypertension, diabetes, and prior stroke is taking therapeutic apixaban and has minimal symptoms. Based on the EAST-AFNET 4 trial and contemporary ESC 2024 / ACC-AHA 2023 AF guidelines, which statement accurately reflects the impact of an early rhythm-control strategy compared with usual rate-control care?',
    investigations: [
      { label: 'ECG', value: 'Atrial fibrillation at 68 bpm, normal QRS and QTc', abnormal: true },
      { label: 'Transthoracic Echo', value: 'LVEF 58%, left atrial volume index 34 mL/m2, no significant structural heart disease', abnormal: false },
      { label: 'AF Duration', value: 'Diagnosed 6 weeks ago (<12 months)', abnormal: false }
    ],
    options: [
      'Early rhythm control increases all-cause mortality and should be strictly avoided unless symptoms are severe (EHRA Class IV)',
      'Early rhythm control allows immediate cessation of apixaban once sinus rhythm is restored on antiarrhythmic therapy',
      'Early rhythm control benefits only patients younger than 55 years with lone AF and zero comorbidities',
      'Early rhythm control showed no difference in cardiovascular outcomes compared with usual care because AFFIRM previously proved rate and rhythm control are permanently equivalent',
      'Early rhythm control (antiarrhythmic drugs or catheter ablation within 12 months of AF diagnosis) significantly reduces the composite of cardiovascular death, stroke, and hospitalisation for heart failure or acute coronary syndrome—including in asymptomatic patients—while continuing anticoagulation'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In EAST-AFNET 4 (2,789 patients with AF diagnosed <=12 months and cardiovascular comorbidities/age >75 or CHA2DS2-VASc >=2), early systematic rhythm control (using safe contemporary antiarrhythmic drug selection or catheter ablation alongside uninterrupted anticoagulation) significantly reduced the primary composite of cardiovascular death, stroke, or hospitalisation for worsening heart failure or ACS by 21% (HR 0.79, P=0.005), with consistent benefit even in asymptomatic patients.',
    incorrectOptionExplanations: {
      '0': 'EAST-AFNET 4 was stopped early for efficacy because early rhythm control REDUCED cardiovascular death and stroke without excess safety events.',
      '1': 'A major reason EAST-AFNET 4 succeeded where older trials (AFFIRM) failed is that oral anticoagulation was strictly CONTINUED based on stroke risk regardless of apparent sinus rhythm.',
      '2': 'EAST-AFNET 4 specifically enrolled older patients with cardiovascular comorbidities (mean age 70, CHA2DS2-VASc ~3.4) and showed greatest absolute benefit in higher-risk patients.',
      '3': 'AFFIRM enrolled longstanding AF in an era before AF ablation and frequently stopped warfarin once sinus rhythm was achieved; EAST-AFNET 4 overturned the assumption that early rhythm control offers no prognostic advantage.'
    },
    pathophysiology: 'Early restoration and maintenance of sinus rhythm within the first year of AF prevents progressive atrial electrical and structural remodelling ("AF begets AF"), preserves atrial transport, and reduces thromboembolic and heart failure progression.',
    clinicalReasoning: 'Contemporary AF management (ACC/AHA 2023 Class IIa and ESC 2024 AF guidelines) integrates EAST-AFNET 4 by recommending consideration of early rhythm control within 12 months of diagnosis in patients with cardiovascular risk factors to reduce CV death and stroke—always paired with uninterrupted guideline-indicated oral anticoagulation and AF-CARE comorbidity management.',
    clinicalManagementImplications: 'Continue apixaban indefinitely regardless of rhythm outcome, discuss safe antiarrhythmic options (e.g., flecainide/propafenone with AV nodal blocker if no structural CAD/LVH, dronedarone, or first-line pulmonary vein isolation catheter ablation), and aggressively manage hypertension and diabetes.',
    examinationPearl: 'EAST-AFNET 4: Early rhythm control within 12 months of AF diagnosis in patients with CV comorbidities reduces CV death, stroke, and HF/ACS hospitalisation by 21% (even if asymptomatic)—provided OAC is NEVER stopped.',
    commonExaminationTrap: 'Citing the historical AFFIRM trial to claim rhythm control has no prognostic benefit in newly diagnosed AF with comorbidities, or stopping anticoagulation after rhythm restoration.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' }
    ],
    trialIds: ['trial-east-afnet-4'],
    relatedModuleLinks: ['qbank', 'trials', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1166',
    batchId: 'phase-7a-batch-24',
    title: 'Risk Stratification and Management of Symptomatic Spontaneous Type 1 Brugada Syndrome',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies and Brugada syndrome',
    learningObjective: 'Recognise spontaneous Type 1 Brugada ECG pattern with arrhythmic syncope and apply Class I ICD and lifestyle/fever-management recommendations.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '39-year-old man',
    medicalHistory: 'Awakened from sleep with sudden agonal breathing followed by unprovoked syncope while standing in the bathroom 1 week ago; no prodrome or postural trigger. Paternal uncle died suddenly in his sleep at age 41.',
    clinicalExamination: 'BP 120/74 mmHg, HR 64 bpm, afebrile. Completely normal cardiovascular and neurological examination.',
    clinicalVignette: 'A 39-year-old man presents after an unprovoked arrhythmic syncopal episode and nocturnal agonal respirations. His baseline 12-lead ECG (with V1-V2 in standard 4th intercostal space) demonstrates spontaneous >=2 mm coved ST-segment elevation followed by a negative T wave in leads V1 and V2 (Type 1 Brugada pattern). Echocardiogram and cardiac MRI show a structurally normal heart. What is the most appropriate management?',
    investigations: [
      { label: '12-Lead ECG', value: 'Sinus rhythm 64 bpm; spontaneous 2.5 mm coved ST-segment elevation with inverted T waves in V1-V2 (Type 1 Brugada pattern)', abnormal: true },
      { label: 'Cardiac MRI', value: 'Structurally normal LV and RV, normal LVEF 62% and RVEF 58%, no LGE', abnormal: false },
      { label: 'Family History', value: 'Paternal uncle sudden nocturnal death at age 41', abnormal: true }
    ],
    options: [
      'Implantable cardioverter-defibrillator (ICD) implantation, aggressive antipyretic treatment of any fever, avoidance of culprit sodium-channel blocking drugs and excessive alcohol, and first-degree family screening',
      'Reassure and observe with annual ECGs because beta-blocker therapy alone fully prevents sudden death in Brugada syndrome',
      'Perform an intravenous ajmaline provocation test immediately to confirm the diagnosis before taking further action',
      'Commence oral flecainide 100 mg twice daily to suppress ventricular ectopy',
      'Advise permanent beta-blocker monotherapy without an ICD because his cardiac MRI is structurally normal'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'A spontaneous Type 1 coved Brugada ECG pattern (>=2 mm J-point elevation with coved ST segment and negative T wave in >=1 right precordial lead V1-V2) combined with presumed arrhythmic syncope confers high risk of sudden cardiac death and is a Class IIa (ESC 2022) / Class I (AHA/ACC/HRS 2017) strong indication for ICD implantation, alongside mandatory universal lifestyle precautions: prompt paracetamol/antipyretics for fever (heat unmasks SCN5A channel dysfunction), strict avoidance of culprit drugs (BrugadaDrugs.org: Class IA/IC antiarrhythmics, tricyclics, propofol, cocaine) and heavy alcohol meals, and clinical/genetic screening of first-degree relatives.',
    incorrectOptionExplanations: {
      '1': 'Beta-blockers do NOT prevent ventricular fibrillation in Brugada syndrome (unlike LQTS and CPVT) and can theoretically worsen vagally mediated nocturnal arrhythmias.',
      '2': 'Sodium-channel blocker provocation (ajmaline/flecainide) is ONLY indicated when Type 1 pattern is NOT already present spontaneously; giving ajmaline to a patient with spontaneous Type 1 Brugada ECG is unnecessary and risks incessant VF.',
      '3': 'Flecainide is a potent sodium-channel blocker that precipitates lethal polymorphic VT/VF in Brugada syndrome and is strictly contraindicated.',
      '4': 'Brugada syndrome is a primary electrical channelopathy (most commonly SCN5A loss-of-function) with a structurally normal heart on CMR; normal MRI does not exclude high SCD risk.'
    },
    pathophysiology: 'Loss-of-function mutations in cardiac sodium channels (SCN5A in ~20-25%) create transmural voltage gradients and epicardial conduction delay in the right ventricular outflow tract (amplified by fever, high vagal tone, and sodium blockers), triggering phase-2 reentry and polymorphic VT/VF.',
    clinicalReasoning: 'Spontaneous Type 1 ECG + arrhythmic syncope (or nocturnal agonal respiration) is a decisive high-risk combination requiring ICD protection. Remember that if recurrent ICD shocks or electrical storm occur in Brugada syndrome, acute therapy is intravenous ISOPROTERENOL infusion and chronic oral therapy is QUINIDINE (which blocks the Ito current) or RVOT epicardial catheter ablation.',
    clinicalManagementImplications: 'Provide the patient with a written BrugadaDrugs.org avoidance list, instruct immediate antipyretic therapy and ECG assessment during febrile illness, offer SCN5A genetic counselling and high-precordial-lead ECG screening (2nd/3rd/4th intercostal spaces) for first-degree relatives.',
    examinationPearl: 'Spontaneous Type 1 Brugada + arrhythmic syncope -> ICD + aggressive fever treatment + avoid Class IC/TCAs/alcohol; NEVER give ajmaline if Type 1 is already spontaneous; treat Brugada VF storm with ISOPROTERENOL (acute) and QUINIDINE (chronic).',
    commonExaminationTrap: 'Ordering an ajmaline/flecainide challenge when a spontaneous Type 1 Brugada pattern is already diagnostic, or prescribing beta-blockers thinking all channelopathies respond like LQTS.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1167',
    batchId: 'phase-7a-batch-24',
    title: 'Diagnosis and Pharmacological Management of Catecholaminergic Polymorphic Ventricular Tachycardia',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies and CPVT',
    learningObjective: 'Diagnose CPVT from exercise-induced bidirectional ventricular tachycardia and select nadolol, flecainide, and sympathetic denervation while understanding ICD hazards.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '16-year-old boy',
    medicalHistory: 'Collapsed during a competitive football match after emotional exertion. Completely normal baseline resting 12-lead ECG (QTc 408 ms) and structurally normal echocardiogram. No family history of cardiomyopathy.',
    clinicalExamination: 'BP 112/68 mmHg, HR 62 bpm. Normal physical examination.',
    clinicalVignette: 'A 16-year-old boy with a normal resting ECG (QTc 408 ms) and normal echocardiogram undergoes a supervised treadmill exercise stress test after exertional syncope. At heart rate 132 bpm, he develops isolated PVCs progressing to ventricular bigeminy and a brief run of polymorphic and beat-to-beat alternating-axis bidirectional ventricular tachycardia that resolves promptly upon stopping exercise. Genetic testing is sent for RYR2 and CASQ2. What is the cornerstone first-line treatment?',
    investigations: [
      { label: 'Resting 12-Lead ECG', value: 'Sinus rhythm 62 bpm, QTc 408 ms, no Brugada pattern, no epsilon waves', abnormal: false },
      { label: 'Exercise Stress Test', value: 'At HR >130 bpm, progressively complex PVCs culminating in non-sustained bidirectional VT; resolves in recovery', abnormal: true },
      { label: 'Transthoracic Echo', value: 'Structurally normal heart, normal coronary origins, LVEF 64%', abnormal: false }
    ],
    options: [
      'Immediate ICD implantation as monotherapy without beta-blocker therapy',
      'Strict restriction of competitive/strenuous exercise plus maximal tolerated non-selective beta-blocker (nadolol), adding flecainide (and considering left cardiac sympathetic denervation) if exercise-induced arrhythmias persist',
      'Oral amiodarone monotherapy with unrestricted return to competitive sports',
      'Catheter ablation of the right ventricular outflow tract as definitive curative therapy',
      'Calcium channel blocker (amlodipine) monotherapy because CPVT is caused by coronary vasospasm'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Exercise- or emotion-induced bidirectional or polymorphic VT in a young individual with a normal resting ECG and structurally normal heart is pathognomonic for catecholaminergic polymorphic ventricular tachycardia (CPVT, most commonly autosomal dominant RYR2 or autosomal recessive CASQ2 mutations). Cornerstone therapy is strict avoidance of competitive/strenuous exercise and maximally tolerated non-selective beta-blocker therapy—specifically NADOLOL (superior to beta-1-selective agents like metoprolol)—with FLECAINIDE added (Class IIa/I, directly inhibiting RyR2 diastolic calcium leak) if complex ectopy/syncope persists, and left cardiac sympathetic denervation (LCSD) for refractory cases.',
    incorrectOptionExplanations: {
      '0': 'ICD therapy in CPVT is uniquely hazardous and NEVER used as standalone therapy without maximal beta-blockade/flecainide: painful ICD shocks trigger massive adrenaline surges that provoke lethal, refractory catecholamine electrical storm and are reserved only for aborted cardiac arrest or recurrent syncope/VT despite optimal nadolol + flecainide.',
      '2': 'Amiodarone is ineffective in CPVT and carries severe long-term organ toxicity in adolescents, and competitive strenuous sports are strictly prohibited.',
      '3': 'CPVT originates from diffuse Purkinje/ventricular delayed afterdepolarisations driven by diastolic Ca2+ leak—it is NOT cured by focal RVOT ablation.',
      '4': 'Amlodipine has zero antiarrhythmic efficacy in CPVT; the mechanism is RyR2 sarcoplasmic reticulum calcium leak, not coronary vasospasm.'
    },
    pathophysiology: 'Gain-of-function mutations in cardiac ryanodine receptor (RYR2) or calsequestrin (CASQ2) cause adrenergically triggered spontaneous diastolic calcium release from the sarcoplasmic reticulum, generating Na+/Ca2+ exchanger-mediated delayed afterdepolarisations (DADs) and bidirectional/polymorphic VT.',
    clinicalReasoning: 'Notice the remarkable pharmacology contrast: FLECAINIDE is strictly CONTRAINDICATED in Brugada syndrome and ischaemic structural heart disease (CAST), yet is a LIFE-SAVING add-on therapy in CPVT because it directly blocks RyR2 channels and open sodium channels to suppress DADs! Meanwhile, NADOLOL is the preferred non-selective beta-blocker for both LQTS and CPVT.',
    clinicalManagementImplications: 'Verify suppression of complex PVCs on repeat exercise testing on nadolol (+/- flecainide), counsel strictly on medication adherence (even a single missed beta-blocker dose can be fatal), and screen all first-degree relatives with exercise testing and cascade genetics.',
    examinationPearl: 'Normal resting ECG + exercise/emotion-induced bidirectional VT = CPVT (RYR2/CASQ2) -> treat with NADOLOL + FLECAINIDE (+ LCSD if refractory); AVOID standalone ICD because painful shocks trigger fatal catecholamine storm.',
    commonExaminationTrap: 'Implanting an ICD as first-line monotherapy in CPVT without nadolol/flecainide, or confusing CPVT with digoxin toxicity (the other classic cause of bidirectional VT).',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1168',
    batchId: 'phase-7a-batch-24',
    title: 'Pacemaker Indication in Asymptomatic Mobitz Type II Second-Degree AV Block',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Bradyarrhythmias and atrioventricular block',
    learningObjective: 'Distinguish infranodal Mobitz Type II second-degree AV block from nodal Mobitz Type I block and recognise the Class I indication for permanent pacing regardless of symptoms.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '75-year-old man',
    medicalHistory: 'Hypertension treated with amlodipine 5 mg daily (no beta-blockers, digoxin, or rate-limiting drugs). Attended for a routine preoperative ECG ahead of elective cataract surgery. Reports no syncope, presyncope, or dyspnoea.',
    clinicalExamination: 'BP 134/76 mmHg, HR 54 bpm with occasional pauses. Normal cardiovascular examination.',
    clinicalVignette: 'A 75-year-old completely asymptomatic man taking only amlodipine has a routine preoperative ECG showing sinus rhythm with constant PR intervals of 168 ms before and after intermittent non-conducted P waves, together with a wide QRS duration of 138 ms (right bundle branch block pattern). Electrolytes, thyroid function, and troponin are normal. What is the most appropriate management?',
    investigations: [
      { label: '12-Lead ECG', value: 'Sinus rhythm, constant PR interval 168 ms with intermittent abrupt non-conducted P waves (Mobitz Type II), QRS 138 ms (RBBB)', abnormal: true },
      { label: 'Electrolytes & Thyroid', value: 'Potassium 4.4 mmol/L, TSH 2.1 mIU/L, hs-cTnI normal', abnormal: false },
      { label: 'Transthoracic Echo', value: 'LVEF 58%, mild aortic sclerosis, no structural cardiomyopathy', abnormal: false }
    ],
    options: [
      'Reassure and proceed directly with surgery without pacing because he is asymptomatic',
      'Prescribe oral theophylline and repeat a 12-lead ECG in 12 months',
      'Implant a permanent pacemaker (Class I indication) because Mobitz Type II block localises to the infranodal His-Purkinje system with high risk of sudden progression to complete heart block and Stokes-Adams arrest',
      'Implant an implantable loop recorder to wait for a documented syncopal event before pacing',
      'Administer intravenous atropine 500 ug daily as definitive long-term therapy'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Mobitz Type II second-degree AV block (constant PR intervals before and after a non-conducted P wave, classically associated with a wide QRS) almost always localises below the AV node within the His-Purkinje system. Because progression to unpredictable complete AV block with slow/unreliable ventricular escape and sudden syncope or asystole is high, permanent pacemaker implantation is a Class I indication under both ESC 2021 and ACC/AHA/HRS 2018 guidelines EVEN IN COMPLETELY ASYMPTOMATIC PATIENTS (once reversible causes such as acute MI, hyperkalaemia, or Lyme disease are excluded).',
    incorrectOptionExplanations: {
      '0': 'Unlike asymptomatic benign supra-Hisian Mobitz Type I (Wenckebach) block, Mobitz Type II block carries an unpredictable, life-threatening risk of abrupt complete heart block and mandates permanent pacing regardless of symptoms.',
      '1': 'Oral theophylline has no role in permanent chronic infranodal His-Purkinje disease.',
      '3': 'Waiting for syncope with an ILR exposes the patient to catastrophic trauma or fatal ventricular standstill; the ECG already satisfies a Class I pacing indication.',
      '4': 'Atropine acts on vagal tone at the AV node and is ineffective (or can paradoxically worsen block by increasing sinus rate!) in infranodal His-Purkinje Mobitz II block.'
    },
    pathophysiology: 'Fibrodegenerative sclerosis of the His bundle and bundle branches (Lenegre-Lev disease) causes all-or-none intermittent conduction failure without decremental PR prolongation, leaving unreliable distal ventricular escape foci if complete block ensues.',
    clinicalReasoning: 'Compare the two key 2nd-degree AV block rules: (1) Mobitz Type I (Wenckebach, progressive PR prolongation, narrow QRS) = AV nodal -> pace ONLY if symptomatic or intra-/infra-Hisian on EPS; (2) Mobitz Type II (constant PR, sudden dropped QRS, wide QRS) or 2:1 / high-grade / complete AV block = infranodal -> Class I permanent pacemaker regardless of symptoms!',
    clinicalManagementImplications: 'Exclude reversible causes (drugs, hyperkalaemia, acute ischaemia, Lyme/sarcoidosis/endocarditis), evaluate LVEF for physiological conduction system pacing (LBBAP/CRT if LVEF <=40% or high anticipated RV pacing burden), and implant a dual-chamber pacemaker.',
    examinationPearl: 'Mobitz Type II second-degree AV block (constant PR + sudden dropped P wave + wide QRS) = infranodal His-Purkinje disease -> Class I permanent pacemaker EVEN IF ASYMPTOMATIC (and beware: atropine can worsen infranodal block!).',
    commonExaminationTrap: 'Deferring permanent pacing in Mobitz Type II AV block because the patient has no symptoms, confusing it with asymptomatic Mobitz Type I Wenckebach.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-hrs-2018-bradycardia', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1169',
    batchId: 'phase-7a-batch-24',
    title: 'Primary Prevention ICD in Non-Ischaemic Cardiomyopathy (DANISH and ESC vs AHA/ACC Guidelines)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Implantable cardioverter-defibrillators and sudden cardiac death prevention',
    learningObjective: 'Compare ESC 2022 and AHA/ACC/HRS 2017 primary prevention ICD recommendations in non-ischaemic dilated cardiomyopathy in light of the DANISH trial.',
    difficulty: 'Advanced',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '76-year-old man',
    medicalHistory: 'Idiopathic non-ischaemic dilated cardiomyopathy (coronaries normal) with LVEF 30%, NYHA Class II symptoms, and narrow QRS (104 ms) after 6 months of optimal quadruple GDMT. No syncope, no high-risk genetic mutation (negative panel), and cardiac MRI shows ZERO late gadolinium enhancement.',
    clinicalExamination: 'BP 118/72 mmHg, HR 60 bpm. Euvolaemic, comfortable at rest.',
    clinicalVignette: 'A 76-year-old man with non-ischaemic dilated cardiomyopathy (LVEF 30%, NYHA Class II, narrow QRS) on optimal quadruple GDMT undergoes risk stratification for primary prevention ICD implantation. Cardiac MRI demonstrates no myocardial fibrosis (0% LGE) and genetic testing is negative for high-risk genes (LMNA, FLNC, DSP, PLN, RBM20). Which statement accurately reflects the DANISH trial and the divergence between ESC 2022 and AHA/ACC/HRS 2017 guidelines?',
    investigations: [
      { label: 'Cardiac MRI', value: 'LVEF 30%, dilated LV, complete absence of late gadolinium enhancement (0% scar)', abnormal: true },
      { label: 'Genetic Panel', value: 'Negative for LMNA, FLNC, DSP, PLN, RBM20, and TTN truncating variants', abnormal: false },
      { label: 'ECG', value: 'Sinus rhythm 60 bpm, QRS 104 ms', abnormal: false }
    ],
    options: [
      'Both ESC 2022 and AHA/ACC/HRS 2017 classify primary prevention ICD as Class III (Harm) in all non-ischaemic cardiomyopathy',
      'DANISH proved a 45% reduction in all-cause mortality in patients aged >70 years with non-ischaemic cardiomyopathy',
      'Absence of mid-wall LGE on cardiac MRI increases sudden cardiac death risk 5-fold in non-ischaemic cardiomyopathy',
      'DANISH showed a halving of sudden cardiac death but NO overall all-cause mortality benefit in unselected NICM (with significant age interaction favouring patients <=70 years); accordingly, ESC 2022 downgraded unselected NICM primary prevention ICD to Class IIa (integrating age, CMR LGE, and genetics), whereas AHA/ACC/HRS 2017 retains Class I',
      'Because his QRS is 104 ms, a CRT-P pacemaker without defibrillator should be implanted instead'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In the DANISH trial (1,116 patients with symptomatic non-ischaemic HFrEF LVEF <=35% on modern therapy including 58% CRT), prophylactic ICD implantation halved sudden cardiac death (HR 0.50) but did NOT reduce all-cause mortality overall (HR 0.87, P=0.28), with a significant age interaction showing survival benefit in younger patients (<=70 years) and attenuation in older patients with higher competing non-sudden mortality. Consequently, ESC 2022 VA-SCD guidelines downgraded primary prevention ICD in unselected NICM (LVEF <=35%) to Class IIa (emphasising individualised risk stratification incorporating age, CMR mid-wall LGE per Gulati 2013, and high-risk genotypes), while AHA/ACC/HRS 2017 maintains Class I for LVEF <=35% and NYHA II-III with >1 year expected survival.',
    incorrectOptionExplanations: {
      '0': 'Neither guideline classifies primary prevention ICD as Class III in NICM; ESC 2022 assigns Class IIa and AHA/ACC/HRS 2017 assigns Class I.',
      '1': 'In DANISH, older patients (>70 years) derived NO all-cause mortality benefit because competing non-arrhythmic deaths predominated; benefit was concentrated in younger patients (<=70 years).',
      '2': 'The exact opposite is true: PRESENCE of mid-wall LGE on CMR (Gulati 2013) predicts a ~4-5-fold higher risk of SCD/ventricular arrhythmia, whereas absence of LGE confers a low arrhythmic risk.',
      '4': 'CRT is contraindicated (Class III) when QRS duration is <130 ms (EchoCRT); his QRS is 104 ms.'
    },
    pathophysiology: 'In non-ischaemic cardiomyopathy, competing risks of progressive pump failure and non-cardiac death rise steeply with advancing age, while ventricular arrhythmic risk tracks closely with myocardial replacement fibrosis (mid-wall LGE) and arrhythmogenic genotypes.',
    clinicalReasoning: 'This 76-year-old patient exemplifies modern personalised shared decision-making: age >70, zero LGE on CMR, negative high-risk genetics, and optimal quadruple GDMT all indicate low arrhythmic-to-competing-mortality ratio—making careful discussion of modest absolute ICD benefit versus device infection/inappropriate shock risks essential under ESC 2022 Class IIa guidance.',
    clinicalManagementImplications: 'Continue quadruple GDMT, conduct transparent shared decision-making regarding ICD benefit versus procedural/lead morbidity at age 76 with zero LGE, and re-evaluate if syncope, NSVT, or worsening LVEF develops.',
    examinationPearl: 'DANISH trial: ICD in non-ischaemic HFrEF cut SCD by 50% but was NEUTRAL for all-cause death overall (benefit mainly in <=70 yr) -> ESC 2022 = Class IIa (weigh age + CMR mid-wall LGE + genetics), AHA/ACC/HRS 2017 = Class I.',
    commonExaminationTrap: 'Stating that ESC 2022 still gives a blanket Class I recommendation for primary prevention ICD in all non-ischaemic cardiomyopathy, or forgetting that absence of CMR LGE lowers SCD risk.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-danish', 'study-gulati-2013-dcm-lge'],
    relatedModuleLinks: ['qbank', 'cmr', 'trials', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1170',
    batchId: 'phase-7a-batch-24',
    title: 'Clinical Selection and Limitations of Leadless Pacemaker Therapy',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Leadless pacing and complex device infection prevention',
    learningObjective: 'Identify high-priority clinical indications for leadless pacemaker implantation and recognise its physiological limitations compared with transvenous systems.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '68-year-old woman',
    medicalHistory: 'End-stage kidney disease on chronic haemodialysis via a left brachiocephalic arteriovenous fistula, permanent atrial fibrillation, and prior transvenous pacemaker extraction 10 months ago following methicillin-resistant Staphylococcus aureus (MRSA) pocket and lead endocarditis. Right subclavian vein is chronically occluded.',
    clinicalExamination: 'BP 138/76 mmHg, HR 34 bpm irregularly irregular. Dizzy on standing, clear chest, patent left arm AV fistula with strong thrill.',
    clinicalVignette: 'A 68-year-old woman on chronic haemodialysis with permanent atrial fibrillation, occluded right subclavian vein, patent left arm dialysis fistula, and prior MRSA transvenous CIED endocarditis presents with recurrent symptomatic slow AF (ventricular rate 32-38 bpm, 4.5-second pauses) and presyncope. LVEF is preserved at 58%. What is the most appropriate pacing strategy?',
    investigations: [
      { label: 'ECG / Telemetry', value: 'Permanent atrial fibrillation with slow ventricular response 32-38 bpm and 4.5-second symptomatic pauses', abnormal: true },
      { label: 'Upper Limb Venogram', value: 'Chronic occlusion of right subclavian vein; active left brachiocephalic haemodialysis AV fistula', abnormal: true },
      { label: 'Transthoracic Echo', value: 'LVEF 58%, no residual vegetations, mild tricuspid regurgitation', abnormal: false }
    ],
    options: [
      'Implant a standard transvenous dual-chamber pacemaker via the left subclavian vein ipsilateral to her haemodialysis fistula',
      'Implant a subcutaneous ICD (S-ICD) to provide backup bradycardia pacing',
      'Implant a biventricular transvenous CRT-D via right internal jugular vein puncture',
      'Avoid all pacing and treat permanent slow AF with oral isoproterenol',
      'Implant a femoral-access transcatheter leadless right ventricular pacemaker (VVI-R)'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'A femoral-access transcatheter leadless pacemaker eliminates the subcutaneous generator pocket and transvenous leads—drastically reducing recurrent CIED infection risk (<0.1-0.5%) and preserving upper-extremity central venous patency for haemodialysis access. In a patient with permanent atrial fibrillation (where atrial pacing is unnecessary), preserved LVEF (58%), occluded right subclavian vein, left arm dialysis fistula, and prior MRSA CIED endocarditis, a leadless RV pacemaker is a Class IIa ESC 2021 guideline-recommended solution.',
    incorrectOptionExplanations: {
      '0': 'Transvenous leads placed ipsilateral to a haemodialysis AV fistula cause high rates of central venous stenosis/occlusion, severe arm swelling, fistula failure, and recurrent bloodstream device infection—and an atrial lead is useless in permanent AF.',
      '1': 'Subcutaneous ICDs (S-ICDs) cannot provide chronic anti-bradycardia pacing (only brief 30-second post-shock transthoracic pacing).',
      '2': 'She has preserved LVEF (58%) without indication for defibrillation or CRT, and transvenous leads carry extreme re-infection risk in chronic haemodialysis with prior MRSA CIED endocarditis.',
      '3': 'Chronic oral chronotropic therapy is unsafe and ineffective for symptomatic high-grade bradycardia with 4.5-second pauses.'
    },
    pathophysiology: 'Transvenous leads traverse the subclavian/brachiocephalic veins and tricuspid valve, promoting venous thrombosis, tricuspid regurgitation, and biofilm colonisation during recurrent haemodialysis bacteraemia; endocardial miniaturised leadless capsules rapidly endothelialise inside the RV septum, conferring remarkable resistance to haematogenous infection.',
    clinicalReasoning: 'ESC 2021 Pacing guidelines endorse leadless pacemakers (Class IIa) when no upper-extremity venous access exists or when infection risk is exceptionally high (prior CIED infection, haemodialysis). Always verify the patient does NOT require CRT (LVEF <=40% with high pacing burden) or defibrillation before choosing a leadless VVI system.',
    clinicalManagementImplications: 'Confirm sterile blood cultures prior to implantation, implant via femoral venous sheath onto the mid-interventricular RV septum (reducing perforation/tamponade risk compared with the RV apex), and schedule routine device checks for pacing thresholds and LVEF surveillance.',
    examinationPearl: 'Ideal leadless pacemaker patient: permanent AF + preserved LVEF + high infection risk (haemodialysis, prior CIED endocarditis) or absent upper-limb venous access (remember: S-ICD cannot pace bradycardia!).',
    commonExaminationTrap: 'Placing transvenous leads through the subclavian vein ipsilateral to a haemodialysis AV fistula or assuming an S-ICD can treat symptomatic bradycardia.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1171',
    batchId: 'phase-7a-batch-24',
    title: 'Lifetime Management and SAVR Versus TAVI Selection in Low-Risk Severe Aortic Stenosis',
    category: 'Valvular heart disease',
    subcategory: 'Aortic stenosis intervention selection',
    learningObjective: 'Compare ESC/EACTS 2025 and ACC/AHA 2020 Heart Team recommendations for surgical versus transcatheter aortic valve replacement in low-surgical-risk severe aortic stenosis.',
    difficulty: 'Advanced',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '73-year-old man',
    medicalHistory: 'Symptomatic severe calcific tricuspid aortic stenosis (NYHA Class II exertional dyspnoea) with STS-PROM score 1.8% (low surgical risk). No obstructive coronary disease, favourable transfemoral iliofemoral anatomy (minimal diameter 7.8 mm), normal aortic root (36 mm), no concomitant severe mitral/tricuspid valve disease.',
    clinicalExamination: 'BP 126/74 mmHg, HR 70 bpm. Slow-rising carotid pulse, soft A2, grade 4/6 late-peaking crescendo-decrescendo systolic murmur radiating to carotids.',
    clinicalVignette: 'A 73-year-old man with symptomatic severe tricuspid aortic stenosis, low surgical risk (STS 1.8%), normal coronaries, and ideal transfemoral anatomy is evaluated by the Heart Team. Based on PARTNER 3, Evolut Low Risk, and the updated 2025 ESC/EACTS VHD guidelines compared with 2020 ACC/AHA VHD guidelines, which statement is most accurate?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'Tricuspid calcific AV, Vmax 4.5 m/s, mean gradient 50 mmHg, AVA 0.72 cm2, LVEF 62%', abnormal: true },
      { label: 'TAVI Planning CT', value: 'Tricuspid valve, mild symmetric calcification, coronary heights 14/16 mm, iliofemoral arteries >=7.8 mm, ascending aorta 36 mm', abnormal: false },
      { label: 'Surgical Risk Score', value: 'STS-PROM 1.8%, EuroSCORE II 1.5% (low surgical risk)', abnormal: false }
    ],
    options: [
      'Transfemoral TAVI is recommended as a Class I option at age >=70 years in suitable tricuspid anatomy under the 2025 ESC/EACTS VHD guidelines (lowered from 75 years in 2021), while 2020 ACC/AHA recommends shared Heart Team decision-making between SAVR and TAVI for ages 65-80 years',
      'TAVI is strictly contraindicated in all patients with STS-PROM <4% regardless of age',
      'Both ESC/EACTS 2025 and ACC/AHA 2020 mandate mechanical SAVR for all patients aged 70-75 years',
      'Balloon aortic valvuloplasty alone is the preferred definitive Class I therapy for low-risk symptomatic severe AS',
      'PARTNER 3 proved that SAVR is superior to transfemoral TAVI for 1-year death, stroke, or rehospitalisation in low-risk patients'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Reflecting long-term data from low-risk trials (PARTNER 3, Evolut Low Risk, NOTION, DEDICATE), the updated 2025 ESC/EACTS VHD guidelines lowered the age threshold for Class I transfemoral TAVI in symptomatic severe tricuspid AS with suitable anatomy to >=70 years (with SAVR Class I preferred in <70 years and low surgical risk). The 2020 ACC/AHA VHD guidelines recommend SAVR for <65 years, transfemoral TAVI for >80 years, and shared Heart Team decision-making between SAVR and TAVI for ages 65-80 years, always considering lifetime valve durability, coronary access, and pacing risk.',
    incorrectOptionExplanations: {
      '1': 'Low surgical risk (STS <4%) is NOT a contraindication to TAVI; PARTNER 3 and Evolut Low Risk specifically demonstrated non-inferiority/early superiority of TAVI in low-risk older adults.',
      '2': 'Mechanical SAVR is generally reserved for younger patients (<50-60 years) without anticoagulation contraindications, not routinely mandated at age 73.',
      '3': 'Balloon aortic valvuloplasty has very high early restenosis and provides only palliative or bridge utility, never definitive Class I treatment.',
      '4': 'PARTNER 3 showed a significantly LOWER 1-year composite of death, stroke, or rehospitalisation with balloon-expandable TAVI compared with SAVR (8.5% vs 15.1%), with equivalent hard outcomes at 5 years.'
    },
    pathophysiology: 'Calcific aortic stenosis causes progressive concentric LV hypertrophy, impaired diastolic compliance, and subendocardial ischaemia; once symptoms (dyspnoea, angina, syncope) appear, untreated survival declines steeply, making timely valve replacement life-saving.',
    clinicalReasoning: 'Always evaluate the full lifetime Heart Team checklist before picking TAVI vs SAVR: age/life expectancy, tricuspid vs heavily calcified bicuspid anatomy, ascending aorta size (>=45 mm favours SAVR), concomitant multivessel CAD/MVD, coronary ostial height/future redo-TAVI feasibility, and transfemoral vascular access.',
    clinicalManagementImplications: 'Discuss pacemaker risk (~7-15%), mild paravalvular leak, prosthetic durability, and single antiplatelet therapy post-TAVI (aspirin alone if no OAC indication) versus sternotomy recovery and lower pacemaker/PVL rates with SAVR.',
    examinationPearl: 'Age thresholds for severe tricuspid AS: 2025 ESC/EACTS VHD -> <70 yr low-risk SAVR, >=70 yr suitable anatomy TF-TAVI (Class I); 2020 ACC/AHA -> <65 yr SAVR, 65-80 yr shared decision, >80 yr TAVI.',
    commonExaminationTrap: 'Quoting the outdated 2021 ESC threshold (>=75 years) instead of the updated 2025 ESC/EACTS threshold (>=70 years) or claiming TAVI is restricted to high-risk patients.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-partner-3'],
    relatedModuleLinks: ['qbank', 'echo', 'ct', 'trials']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1172',
    batchId: 'phase-7a-batch-24',
    title: 'Low-Dose Dobutamine Stress Echocardiography in Classical Low-Flow Low-Gradient Aortic Stenosis',
    category: 'Valvular heart disease',
    subcategory: 'Low-flow low-gradient aortic stenosis',
    learningObjective: 'Use low-dose dobutamine stress echocardiography and CT aortic valve calcium scoring to differentiate true-severe from pseudo-severe classical low-flow low-gradient aortic stenosis.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '74-year-old man',
    medicalHistory: 'Prior non-ST-elevation MI 5 years ago, NYHA Class III exertional dyspnoea and fatigue. Taking sacubitril/valsartan, bisoprolol, eplerenone, empagliflozin, and furosemide.',
    clinicalExamination: 'BP 108/68 mmHg, HR 72 bpm. Quiet grade 2/6 systolic ejection murmur at the aortic area, elevated JVP, bibasal crackles.',
    clinicalVignette: 'A 74-year-old man with HFrEF (LVEF 32%) and NYHA Class III dyspnoea has a resting echocardiogram showing a calcified aortic valve with AVA 0.78 cm2, mean transvalvular gradient 26 mmHg, Vmax 3.2 m/s, and stroke volume index 26 mL/m2. He undergoes low-dose dobutamine stress echocardiography (up to 20 ug/kg/min): stroke volume increases by 28% (to 33 mL/m2), LVEF improves to 42%, mean gradient rises to 45 mmHg, Vmax increases to 4.2 m/s, and AVA remains 0.81 cm2. What is the correct diagnosis and management?',
    investigations: [
      { label: 'Resting Echo', value: 'LVEF 32%, SVi 26 mL/m2, AVA 0.78 cm2, mean gradient 26 mmHg, Vmax 3.2 m/s', abnormal: true },
      { label: 'Low-Dose Dobutamine Echo (20 ug/kg/min)', value: 'SVi increased +28% (contractile reserve present), mean gradient 45 mmHg, Vmax 4.2 m/s, AVA 0.81 cm2', abnormal: true },
      { label: 'Coronary Angiogram', value: 'Non-obstructive mild plaques only', abnormal: false }
    ],
    options: [
      'Pseudo-severe aortic stenosis; defer aortic valve intervention and continue heart failure pharmacotherapy alone',
      'True-severe classical low-flow low-gradient aortic stenosis with flow (contractile) reserve; Class I indication for aortic valve intervention (TAVI or SAVR)',
      'Indeterminate study because stroke volume increased by less than 50%; proceed to palliative care',
      'Moderate aortic stenosis because resting mean gradient is below 40 mmHg',
      'Paradoxical low-flow low-gradient aortic stenosis because resting LVEF is below 50%'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'This patient has classical low-flow, low-gradient aortic stenosis (LVEF <50%, SVi <=35 mL/m2, AVA <=1.0 cm2, mean gradient <40 mmHg). On low-dose dobutamine stress echocardiography, stroke volume rose by >=20% (here +28%, confirming preserved flow/contractile reserve), mean gradient rose >=40 mmHg (45 mmHg) and Vmax >=4.0 m/s (4.2 m/s) while AVA remained fixed <=1.0 cm2 (0.81 cm2)—proving TRUE-SEVERE aortic stenosis, which carries a Class I recommendation for aortic valve replacement (SAVR or TAVI).',
    incorrectOptionExplanations: {
      '0': 'In pseudo-severe AS, augmenting forward flow pushes open a only moderately diseased valve so that AVA increases >1.0 cm2 while mean gradient stays <40 mmHg; here AVA stayed fixed at 0.81 cm2 and mean gradient surged to 45 mmHg.',
      '2': 'Contractile/flow reserve on DSE is defined as a >=20% increase in stroke volume (not 50%); even when flow reserve IS absent (<20%), valve severity is adjudicated using non-contrast CT aortic valve calcium scoring (men >=2,000 AU, women >=1,200 AU) rather than withholding evaluation.',
      '3': 'A resting mean gradient <40 mmHg does NOT rule out severe AS when transvalvular flow (SVi 26 mL/m2) is severely depressed because pressure gradient is proportional to flow squared.',
      '4': 'Paradoxical LFLG AS occurs with PRESERVED LVEF (>=50%) and small concentric LV cavities, whereas reduced LVEF (<50%) defines CLASSICAL LFLG AS.'
    },
    pathophysiology: 'Because transvalvular pressure gradient varies with the square of transvalvular flow (Delta-P ~ Q^2 / AVA^2), severe LV systolic dysfunction markedly reduces the resting pressure gradient even across a critically narrowed rigid valve; low-dose dobutamine restores flow to unmask either a fixed rigid orifice (true-severe AS) or a pliable moderately stenotic valve (pseudo-severe AS).',
    clinicalReasoning: 'Master the 3 possible DSE outcomes in classical LFLG AS: (1) SV increases >=20%, MG >=40 / Vmax >=4.0, AVA stays <=1.0 -> TRUE-SEVERE AS -> Class I AVR; (2) SV increases >=20%, AVA widens >1.0, MG stays <40 -> PSEUDO-SEVERE AS -> GDMT only; (3) SV increases <20% (NO flow reserve) -> obtain CT aortic valve calcium score (>=2,000 men / >=1,200 women) and consider TAVI (Class IIa) since LVEF often improves even without DSE flow reserve!',
    clinicalManagementImplications: 'Refer to the Heart Team for timely TAVI or SAVR (TAVI often favoured in low-LVEF classical LFLG AS due to lower perioperative mortality and favourable early LV recovery) while continuing quadruple HFrEF GDMT.',
    examinationPearl: 'Classical LFLG AS (LVEF <50%, SVi <=35, AVA <=1.0, MG <40) -> Low-dose Dobutamine Echo: SV >=20% + MG >=40 + AVA <=1.0 = True-Severe AS (Class I AVR); AVA >1.0 = Pseudo-Severe (GDMT); SV <20% (no reserve) -> CT AVC score!',
    commonExaminationTrap: 'Misdiagnosing true-severe classical LFLG AS as moderate AS because resting mean gradient is 26 mmHg, or confusing classical (LVEF <50%) with paradoxical (LVEF >=50%) LFLG AS.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'ct', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1173',
    batchId: 'phase-7a-batch-24',
    title: 'Surgical Thresholds for Bicuspid Aortic Valve Aortopathy',
    category: 'Valvular heart disease',
    subcategory: 'Bicuspid aortic valve and thoracic aortopathy',
    learningObjective: 'Apply ESC/EACTS and ACC/AHA diameter thresholds for prophylactic ascending aortic replacement in patients with bicuspid aortic valve aortopathy.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '47-year-old man',
    medicalHistory: 'Congenital bicuspid aortic valve (Sievers Type 1, right-left cusp fusion) with moderate-to-severe symptomatic aortic stenosis (AVA 0.88 cm2, mean gradient 44 mmHg). No Marfan or Loeys-Dietz syndrome, no family history of aortic dissection, no coarctation.',
    clinicalExamination: 'BP 128/76 mmHg, HR 68 bpm. Ejection click and harsh systolic ejection murmur radiating to carotids.',
    clinicalVignette: 'A 47-year-old man with a bicuspid aortic valve is scheduled for surgical aortic valve replacement for symptomatic severe aortic stenosis. ECG-gated CT aortography shows a normal aortic root (38 mm) and a mid-ascending tubular aorta measuring 47 mm (unchanged over 2 years). He has no coarctation or family history of dissection. What is the most appropriate surgical recommendation regarding his 47 mm ascending aorta?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'Bicuspid AV (R-L fusion), severe AS (AVA 0.88 cm2, mean gradient 44 mmHg), LVEF 62%', abnormal: true },
      { label: 'ECG-Gated CT Aortography', value: 'Aortic root (sinuses of Valsalva) 38 mm; mid-ascending tubular aorta 47 mm (stable over 24 months); normal arch/descending aorta', abnormal: true }
    ],
    options: [
      'Leave the 47 mm ascending aorta untouched during SAVR because replacement is only indicated above 60 mm',
      'Cancel SAVR and perform transfemoral TAVI with surveillance of the 47 mm ascending aorta',
      'Perform concomitant replacement of the ascending aorta during SAVR because ascending aortic diameter is >=45 mm in a patient already undergoing aortic valve surgery',
      'Perform isolated ascending aortic replacement while leaving the severely stenotic bicuspid valve untouched',
      'Delay surgery until the ascending aorta reaches 55 mm regardless of severe symptomatic AS'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'When a patient with a bicuspid aortic valve is ALREADY undergoing surgical aortic valve replacement for severe aortic stenosis or regurgitation, concomitant replacement of the ascending aorta is recommended (Class IIa in both ESC/EACTS VHD / ESC 2024 PAAD and ACC/AHA VHD guidelines) once the ascending aortic diameter reaches >=45 mm (in experienced centres with low added risk), preventing progressive late aneurysmal dilatation and high-risk redo sternotomy.',
    incorrectOptionExplanations: {
      '0': 'For isolated BAV aortopathy without valve surgery, the threshold is >=55 mm (or >=50 mm with risk factors such as coarctation, family history of dissection, rapid growth >=3 mm/yr, or root phenotype), NOT 60 mm—and drops to >=45 mm when undergoing concomitant valve surgery.',
      '1': 'At age 47 with bicuspid severe AS and a 47 mm ascending aorta requiring concomitant aortic replacement, SAVR + ascending aortic replacement is definitively superior to TAVI (which cannot address the aortopathy and has uncertain 30+ year durability).',
      '3': 'Leaving symptomatic severe aortic stenosis uncorrected during open aortic surgery is completely inappropriate.',
      '4': 'Symptomatic severe aortic stenosis carries a Class I indication for immediate valve intervention regardless of whether the aorta has reached 55 mm.'
    },
    pathophysiology: 'Bicuspid aortic valve aortopathy results from the synergistic interaction of intrinsic genetic medial degeneration (smooth muscle apoptosis and fibrillin-1 fragmentation) and eccentric high-velocity helical systolic wall shear stress impinging on the greater curvature of the ascending aorta.',
    clinicalReasoning: 'Memorise the exact three-tier BAV aortopathy surgical thresholds: (1) >=55 mm -> isolated BAV ascending aneurysm without risk factors; (2) >=50 mm -> isolated BAV with risk factors (family history of dissection, coarctation, growth >=3 mm/yr, root phenotype/severe AR, uncontrolled HTN); (3) >=45 mm -> concomitant with SAVR for severe BAV stenosis/regurgitation!',
    clinicalManagementImplications: 'Screen all first-degree relatives with transthoracic echocardiography for BAV and thoracic aortopathy (Class I), control blood pressure tightly, and continue periodic postoperative imaging of the remaining aortic root and arch.',
    examinationPearl: 'Bicuspid Aortic Valve aortopathy thresholds: >=55 mm isolated, >=50 mm with risk factors (coarctation, family Hx dissection, growth >=3 mm/yr, root phenotype), and >=45 mm when ALREADY undergoing SAVR!',
    commonExaminationTrap: 'Applying the isolated 55 mm threshold to a patient already going to theatre for bicuspid SAVR (where the threshold drops to >=45 mm).',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C-LD' }
    ],
    relatedModuleLinks: ['qbank', 'ct', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1174',
    batchId: 'phase-7a-batch-24',
    title: 'Diagnosis and Anticoagulation of Bioprosthetic Valve Leaflet Thrombosis Post-TAVI',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic valve dysfunction and leaflet thrombosis',
    learningObjective: 'Identify bioprosthetic valve leaflet thrombosis (HALT/RELM) using echocardiography and 4D cardiac CT and initiate effective oral anticoagulation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '78-year-old woman',
    medicalHistory: 'Underwent uncomplicated transfemoral balloon-expandable TAVI 8 months ago for severe aortic stenosis. Discharged on aspirin 75 mg daily (no atrial fibrillation). Post-implant discharge echo mean gradient was 9 mmHg. Now presents with recurrent exertional dyspnoea over 3 weeks.',
    clinicalExamination: 'BP 128/74 mmHg, HR 76 bpm, afebrile. New grade 3/6 systolic ejection murmur at the right upper sternal border; no fever or peripheral embolic stigmata.',
    clinicalVignette: 'Eight months after uncomplicated TAVI (post-procedure mean gradient 9 mmHg), a 78-year-old afebrile woman on aspirin monotherapy presents with recurrent dyspnoea. Transthoracic echocardiography shows the prosthetic aortic mean gradient has surged to 34 mmHg with reduced leaflet excursion, prolonged acceleration time (118 ms), and reduced Doppler Velocity Index (0.21). Blood cultures are sterile. Retrospective 4D ECG-gated cardiac CT reveals hypo-attenuated leaflet thickening (HALT) involving two leaflets with >50% reduced leaflet motion (RELM) and no pannus or calcification. What is the most appropriate treatment?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'Prosthetic mean gradient 34 mmHg (baseline 9 mmHg), AT 118 ms, DVI 0.21, thickened immobile leaflets', abnormal: true },
      { label: '4D Cardiac CT', value: 'Hypo-attenuated leaflet thickening (HALT) affecting 2 of 3 cusps with >50% reduced leaflet motion (RELM); no valve calcification or pannus', abnormal: true },
      { label: 'Blood Cultures & CRP', value: 'Sterile x3 sets, CRP 4 mg/L (normal)', abnormal: false }
    ],
    options: [
      'Immediate emergency open surgical explantation of the TAVI prosthesis',
      'Perform urgent balloon aortic valvuloplasty inside the TAVI stent frame',
      'Add clopidogrel to aspirin (dual antiplatelet therapy) without anticoagulation',
      'Initiate therapeutic oral anticoagulation (VKA or DOAC) and repeat echocardiography (and CT if needed) to confirm gradient and leaflet motion resolution',
      'Perform immediate valve-in-valve redo TAVI without a trial of anticoagulation'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'A significant increase in bioprosthetic mean gradient (>10-20 mmHg above baseline, or >20 mmHg absolute with prolonged acceleration time >100 ms and DVI <0.25) within the first months to years after TAVI or surgical bioprosthesis implantation with confirmed HALT and RELM on 4D cardiac CT defines clinical bioprosthetic valve thrombosis (BPVT). First-line Class I treatment under ESC/EACTS 2025 VHD, ACC/AHA 2020 VHD, and ASE 2024 Prosthetic Valve guidelines is therapeutic oral anticoagulation (VKA or DOAC), which resolves leaflet thrombosis and normalises transvalvular gradients in >80-90% of cases.',
    incorrectOptionExplanations: {
      '0': 'Open surgical explantation of a TAVI valve carries very high morbidity/mortality and is unnecessary when anticoagulation effectively dissolves leaflet thrombus.',
      '1': 'Balloon dilation inside a thrombosed bioprosthesis risks catastrophic cerebral thrombus embolisation without treating the underlying fibrin thrombus.',
      '2': 'Antiplatelet therapy (aspirin or DAPT) is ineffective for resolving established fibrin-rich bioprosthetic leaflet thrombosis.',
      '4': 'Deploying a second valve inside a thrombosed valve without attempting anticoagulation risks thrombus embolisation, coronary obstruction, and recurrent thrombosis.'
    },
    pathophysiology: 'Stagnant blood flow in the neo-sinuses created between the TAVI stent frame and native calcified cusps predisposes to fibrin-rich leaflet thrombosis (HALT), restricting leaflet opening (RELM) and mimicking early structural valve deterioration.',
    clinicalReasoning: 'Distinguish the three causes of high prosthetic gradient: (1) Valve-patient mismatch (PPM) = HIGH from DAY 1, normal leaflet motion, normal AT <100 ms; (2) Bioprosthetic leaflet thrombosis (HALT/RELM) = ACUTE/SUBACUTE RISE >10-20 mmHg months-years later, AT >100 ms, low-attenuation HALT on 4D CT -> responds dramatically to OAC!; (3) Structural valve deterioration / pannus = late (>5-10 yr) calcific degeneration/high-attenuation subvalvular tissue -> requires redo intervention.',
    clinicalManagementImplications: 'Rule out infective endocarditis first, initiate VKA (INR 2.0-3.0) or DOAC, repeat TTE at 4-12 weeks to verify gradient normalisation, and monitor closely if OAC is subsequently stopped because recurrence can occur (note: routine prophylactic OAC in TAVI patients WITHOUT AF or HALT is harmful per GALILEO!).',
    examinationPearl: 'Sudden prosthetic gradient jump post-TAVI + prolonged AT (>100 ms) + 4D CT showing HALT & RELM = Clinical Bioprosthetic Valve Thrombosis -> First-line treatment is therapeutic ORAL ANTICOAGULATION (VKA or DOAC), NOT surgery or DAPT.',
    commonExaminationTrap: 'Sending a patient with reversible bioprosthetic leaflet thrombosis directly for redo TAVI or surgical explantation without a trial of oral anticoagulation, or giving DAPT instead of OAC.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'eacvi-scct-2020-structural-ct', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'ct', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1175',
    batchId: 'phase-7a-batch-24',
    title: 'Pathophysiology and Procedural Contraindication in Degenerative Calcific Mitral Stenosis (Severe MAC)',
    category: 'Valvular heart disease',
    subcategory: 'Degenerative calcific mitral stenosis and severe MAC',
    learningObjective: 'Distinguish degenerative calcific mitral stenosis due to severe mitral annular calcification from rheumatic mitral stenosis and recognise why percutaneous balloon mitral commissurotomy is contraindicated.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '81-year-old woman',
    medicalHistory: 'Hypertension, Stage 3b CKD (eGFR 36 mL/min/1.73m2), severe aortic stenosis treated with TAVI 2 years ago, and progressive NYHA Class III exertional dyspnoea. No history of childhood rheumatic fever.',
    clinicalExamination: 'BP 142/76 mmHg, HR 88 bpm regular. Soft mid-diastolic rumble at the apex without an opening snap, bibasal crackles, mild ankle oedema.',
    clinicalVignette: 'An 81-year-old woman with CKD and prior TAVI presents with NYHA Class III dyspnoea. Echocardiography and cardiac CT reveal circumferential heavy mitral annular calcification (MAC) extending into the base of both mitral leaflets, producing severe degenerative calcific mitral stenosis (mean transmitral gradient 11 mmHg at HR 84 bpm, MVA 1.1 cm2) with mild-to-moderate mitral regurgitation, completely OPEN non-fused commissures, and normal leaflet tip mobility. Her STS surgical risk score is 11%. Why is percutaneous mitral balloon commissurotomy (PMC) contraindicated here, and what is the most appropriate initial management?',
    investigations: [
      { label: 'Transthoracic & 3D TOE', value: 'Dense circumferential MAC invading leaflet bases, mean gradient 11 mmHg at HR 84 bpm, MVA 1.1 cm2, NO commissural fusion, mild-moderate MR', abnormal: true },
      { label: 'Cardiac CT', value: 'Circumferential MAC score 9/10 involving anterior and posterior annulus extending into trigones', abnormal: true },
      { label: 'Surgical Risk', value: 'STS-PROM 11% (high/prohibitive risk for extensive MAC debridement)', abnormal: true }
    ],
    options: [
      'PMC is contraindicated only because she has Stage 3b CKD; surgical MAC debridement and mechanical MVR is Class I first-line',
      'PMC is the Class I treatment of choice because any mitral valve area <=1.5 cm2 responds identically to balloon dilation',
      'Immediate systemic vasodilator therapy with high-dose hydralazine cures calcific mitral stenosis',
      'PMC should be combined with simultaneous oral warfarin targeting INR 3.5-4.5 to dissolve annular calcium',
      'PMC is contraindicated because degenerative MAC lacks commissural fusion (balloon inflation tears calcified leaflet bases/annulus causing lethal acute severe MR and AV groove rupture); initial therapy is diuretics and heart rate control (beta-blocker/ivabradine/CCB), reserving specialist Heart Team structural intervention only for truly refractory symptoms'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Unlike rheumatic mitral stenosis (which fuses the medial and lateral commissures so balloon inflation splits the fused commissures safely), degenerative calcific mitral stenosis from severe MAC narrows the mitral inflow at the annulus and leaflet BASES while leaving the commissures UNFUSED. Balloon commissurotomy (PMC) is therefore strictly contraindicated because it cannot split fused commissures and instead fractures the calcified base/annulus, causing catastrophic acute severe mitral regurgitation or fatal atrioventricular groove rupture. Because surgical MAC debridement also carries extreme mortality in elderly comorbid patients, initial therapy is medical optimisation (loop diuretics + strict heart rate control to prolong diastolic filling time), with highly selective Heart Team evaluation (e.g., dedicated transcatheter valve-in-MAC if neo-LVOT anatomy permits) only if symptoms remain refractory.',
    incorrectOptionExplanations: {
      '0': 'The fundamental contraindication to PMC is anatomical absence of commissural fusion (and heavy basal/annular calcium), NOT CKD; surgical MAC debridement in an 81-year-old with STS 11% carries prohibitive mortality (AV groove disruption, circumflex artery injury).',
      '1': 'Applying rheumatic PMC criteria (MVA <=1.5 cm2) to degenerative non-rheumatic calcific MAC stenosis is a classic lethal error.',
      '2': 'Arterial vasodilators do not relieve fixed mechanical mitral inflow obstruction and can worsen hypotension and reflex tachycardia, shortening diastolic filling time.',
      '3': 'Warfarin has zero ability to dissolve mitral annular calcium (and actually accelerates vascular calcification via matrix Gla protein inhibition) and is only indicated if AF or thromboembolism coexists.'
    },
    pathophysiology: 'Age-, hypertension-, and CKD-driven dystrophic calcification of the mitral annulus extends into the basal leaflets, creating a rigid tubular inflow obstruction without commissural fusion (explaining the absence of an opening snap and failure of balloon commissurotomy).',
    clinicalReasoning: 'Contrast Rheumatic MS vs Degenerative MAC MS cleanly: Rheumatic = commissural fusion + hockey-stick leaflet tips + opening snap -> PMC works when Wilkins <=8; Degenerative MAC = basal/annular calcium + NO commissural fusion + NO opening snap -> PMC is CONTRAINDICATED -> medical rate control + diuretics first, then expert Heart Team evaluation (and always assess neo-LVOT risk before any transcatheter valve-in-MAC!).',
    clinicalManagementImplications: 'Target resting heart rate 60-65 bpm (beta-blocker or non-DHP CCB) to lengthen diastolic emptying across the calcified orifice, titrate loop diuretics carefully without excessive preload depletion, and screen for concurrent HFpEF/pulmonary hypertension.',
    examinationPearl: 'Degenerative calcific MS (severe MAC) has NO commissural fusion -> Percutaneous balloon mitral commissurotomy (PMC) is CONTRAINDICATED (causes leaflet tear/AV groove rupture); manage initially with HR control and diuretics.',
    commonExaminationTrap: 'Recommending percutaneous balloon mitral commissurotomy (PMC) for degenerative calcific mitral stenosis simply because the mitral valve area is <1.5 cm2.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class III', levelOfEvidence: 'Level C-EO' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'ct', 'guidelines']
  })
];
